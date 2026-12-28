// Reads the site's own docs/ and each repository's docs/ at its latest full release, and writes
// what the site reads: src/content/docs/[<locale>/]docs/<repo>/…, content/site.json,
// content/nav.json (the sidebar), content/catalog.json (the catalog's components and templates)
// and the images under public/. For agents it writes a Markdown copy of each page at its URL
// plus `.md`, and /llms.txt.
//   bun scripts/sync-docs.ts
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { stringify as toYaml } from "yaml"
import { docsUrl, localePrefix, locales, markdownPath, siteOrigin } from "../src/lib/urls.ts"
import { moved, outside, retiredLocales } from "../src/redirects.ts"
import { isDocsAsset } from "../src/mdx/links.ts"
import { rewriteHref, rewriteSrc, type Context } from "../src/mdx/remark-docs.ts"
import { readRepoDocs, readText, splitFrontmatter, type RepoDocs } from "./lib/docs.ts"
import { llmsTxt } from "./lib/llms.ts"
import { toMarkdown } from "./lib/markdown.ts"
import {
  fromDirectory,
  guides,
  latest,
  releaseAsset,
  root,
  snapshot,
  type Latest,
  type Release,
  type Source,
  type Snapshot,
} from "./lib/repos.ts"
import { readCatalog, type CatalogComponent, type CatalogTemplate } from "./lib/catalog.ts"
import { exampleFiles, type ExampleFile } from "../src/catalog/examples.ts"

export type SitePage = {
  repo: string
  slug: string
  locale: string
  title: string
  description?: string
  /** The repository path the content comes from. */
  source: string
}

export type SiteData = {
  repos: Source[]
  /** The latest full release of each product, which the product pages show. */
  releases: Record<string, Release>
  pages: Record<string, SitePage>
  redirects: { from: string; to: string }[]
}

/** What the remark plugin needs to rewrite links in one repository's pages. */
export type RepoLinks = {
  name: string
  github: string
  ref: string
  translations: string[]
  /** The languages each published page is written in, by slug. */
  published: Record<string, string[]>
  files: string[]
}

/** The catalog's components and templates at its latest release. */
export type CatalogData = {
  github: string
  ref: string
  components: CatalogComponent[]
  templates: CatalogTemplate[]
  /** The text of each file the pages show. */
  files: Record<ExampleFile, string>
}

export type NavItem = { label: string; href: string; slug: string }
export type NavGroup = { label?: string; items: NavItem[] }
/** The sidebar of each repository in each locale: `nav[locale][repo]`. */
export type SiteNav = Record<string, Record<string, NavGroup[]>>

const content = join(root, "content")
const pagesDir = join(root, "src/content/docs")
const publicDir = join(root, "public")

function pagePath(locale: string, repo: string, slug: string) {
  return join(pagesDir, locale === "en" ? "" : locale, "docs", repo, `${slug}.mdx`)
}

function pageKey(locale: string, repo: string, slug: string) {
  return `${locale}/${repo}/${slug}`
}

function normalise(text: string, fallbackTitle: string) {
  const { data, body } = splitFrontmatter(text)
  const frontmatter: { title: string; description?: string } = {
    title: typeof data.title === "string" ? data.title : fallbackTitle,
  }
  if (typeof data.description === "string") frontmatter.description = data.description
  return { frontmatter, body: body.replace(/^\n+/, "") }
}

function writeFile(path: string, text: string) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}

function navOf(locale: string, repo: Source, docs: RepoDocs, titles: Record<string, string>) {
  const labels = docs.labels[locale]
  const item = (slug: string): NavItem => ({
    slug,
    label: titles[slug] ?? slug,
    href: docsUrl(locale, repo.name, slug),
  })
  const shown = docs.pages.filter((p) => p.slug in titles)
  const home: NavGroup = { items: "index" in titles ? [item("index")] : [] }
  const groups: NavGroup[] = [home]
  for (const group of docs.groups) {
    const slugs = shown.filter((p) => p.group === group.group).map((p) => p.slug)
    if (!slugs.length) continue
    groups.push({ label: labels?.groups[group.group] ?? group.label, items: slugs.map(item) })
  }
  return groups
}

/**
 * Copies the files pages refer to: everything under docs/ but pages, manifests and internal/, so
 * a link to an example file stays on the site.
 */
function copyAssets(snap: Snapshot) {
  const out = join(publicDir, "docs-assets", snap.repo.name)
  rmSync(out, { recursive: true, force: true })
  for (const path of snap.files) {
    if (!isDocsAsset(path)) continue
    const from = join(snap.dir, path)
    if (!existsSync(from)) continue
    mkdirSync(dirname(join(out, path)), { recursive: true })
    copyFileSync(from, join(out, path))
  }
}

/** The site's own docs/: the overview, at /docs/overview, read from the working tree. */
export const siteRepo: Source = {
  name: "overview",
  label: "Overview",
  github: "zeabur-oss/website",
  ref: "main",
}

async function siteDocs(): Promise<Snapshot> {
  return { ...(await fromDirectory(root, siteRepo.name)), repo: siteRepo }
}

/** The catalog pages always show the catalog's latest release. */
async function catalogData(repos: Latest[]): Promise<CatalogData> {
  const repo = repos.find((r) => r.repo.name === "catalog")?.repo
  if (!repo) throw new Error("the catalog pages need the catalog repository")
  const snap = await snapshot(repo)
  return {
    github: repo.github,
    ref: snap.repo.ref,
    ...readCatalog(await releaseAsset(snap.repo, "api-v4.tar.gz")),
    files: Object.fromEntries(
      exampleFiles.map((f) => [f, readFileSync(join(snap.dir, f), "utf8")]),
    ) as Record<ExampleFile, string>,
  }
}

export async function sync() {
  const repos = await latest()
  const sources = [...repos.map((r) => r.repo), ...(await guides())]
  rmSync(content, { recursive: true, force: true })
  rmSync(pagesDir, { recursive: true, force: true })
  for (const locale of locales) {
    rmSync(join(publicDir, localePrefix(locale), "docs"), { recursive: true, force: true })
  }
  const nav: SiteNav = {}
  const site: SiteData = {
    repos: [],
    releases: Object.fromEntries(repos.map((r) => [r.repo.name, r.release])),
    pages: {},
    redirects: [],
  }
  const links: Record<string, RepoLinks> = {}
  for (const next of [siteDocs, ...sources.map((repo) => () => snapshot(repo))]) {
    const snap = await next()
    const { repo } = snap
    const docs = readRepoDocs(snap)
    site.repos.push(repo)
    const titles: Record<string, Record<string, string>> = {}
    for (const page of docs.pages) {
      for (const locale of locales) {
        // A page without a translation is not published in that locale; docs-check warns about it.
        const source = page.files[locale]
        if (!source) continue
        const navTitle = docs.labels[locale]?.pages[page.slug]
        const { frontmatter, body } = normalise(readText(snap, source), navTitle ?? page.slug)
        const data = {
          ...frontmatter,
          repo: repo.name,
          sourcePath: source,
        }
        const path = pagePath(locale, repo.name, page.slug)
        writeFile(path, `---\n${toYaml(data).trimEnd()}\n---\n\n${body}`)
        ;(titles[locale] ??= {})[page.slug] = navTitle ?? frontmatter.title
        site.pages[pageKey(locale, repo.name, page.slug)] = {
          repo: repo.name,
          slug: page.slug,
          locale,
          title: frontmatter.title,
          description: frontmatter.description,
          source,
        }
      }
    }
    for (const locale of locales) {
      const shown = titles[locale] ?? {}
      ;(nav[locale] ??= {})[repo.name] = navOf(locale, repo, docs, shown)
    }
    for (const [from, to] of Object.entries(docs.redirects)) {
      for (const locale of locales) {
        site.redirects.push({
          from: `${localePrefix(locale)}/docs/${repo.name}/${from}`,
          to: docsUrl(locale, repo.name, to),
        })
      }
    }
    links[repo.name] = {
      name: repo.name,
      github: repo.github,
      ref: repo.ref,
      translations: docs.translations,
      published: Object.fromEntries(
        docs.pages.map((p) => [p.slug, locales.filter((locale) => p.files[locale])]),
      ),
      files: [...snap.files],
    }
    copyAssets(snap)
    console.log(
      `${repo.name}@${repo.ref}: ${docs.pages.length} pages` +
        (docs.missing.length ? `, ${docs.missing.length} listed without a file` : ""),
    )
  }
  for (const locale of locales) {
    site.redirects.push(
      { from: `${localePrefix(locale)}/docs`, to: docsUrl(locale, "zeabur") },
      // For people coming from zeabur.com.
      {
        from: `${localePrefix(locale)}/agent`,
        to: docsUrl(locale, "zeabur", "get-started/from-zeabur-com"),
      },
    )
  }
  writeFile(join(content, "site.json"), JSON.stringify(site, null, 2))
  // Cloudflare answers these before it serves a file. It wants rows with a placeholder last.
  const rows = [
    ...site.redirects,
    ...locales.flatMap((locale) =>
      Object.entries(moved).map(([from, to]) => ({
        from: localePrefix(locale) + from,
        to: localePrefix(locale) + to,
      })),
    ),
    ...retiredLocales.map((locale) => ({ from: `/${locale}`, to: "/" })),
  ].sort((a, b) => Number(a.from.includes(":")) - Number(b.from.includes(":")))
  writeFile(
    join(publicDir, "_redirects"),
    [
      ...locales.flatMap((locale) =>
        Object.entries(outside).flatMap(([path, to]) => {
          const from = localePrefix(locale) + path
          return [`${from} ${to} 307`, `${from}/ ${to} 307`]
        }),
      ),
      ...rows.flatMap(({ from, to }) => [`${from} ${to} 301`, `${from}/ ${to} 301`]),
      ...retiredLocales.map((locale) => `/${locale}/* /:splat 301`),
    ].join("\n") + "\n",
  )
  writeFile(join(content, "links.json"), JSON.stringify(links))
  writeFile(join(content, "nav.json"), JSON.stringify(nav, null, 2))
  writeFile(join(content, "catalog.json"), JSON.stringify(await catalogData(repos), null, 2))
  writeMarkdown(site, links)
  writeFile(join(publicDir, "llms.txt"), llmsTxt(nav.en ?? {}, site))
}

/** Each page in each locale as Markdown, at its URL plus `.md`, with absolute links. */
function writeMarkdown(site: SiteData, links: Record<string, RepoLinks>) {
  const files = new Map(
    Object.values(links).map((repo) => [
      repo.name,
      {
        files: new Set(repo.files),
        translations: repo.translations,
        published: new Set(Object.keys(repo.published)),
      },
    ]),
  )
  for (const page of Object.values(site.pages)) {
    const repo = links[page.repo]
    const repoFiles = files.get(page.repo)
    if (!repo || !repoFiles) continue
    const context: Context = { page, repo, files: repoFiles }
    const absolute = (url: string) => (url.startsWith("/") ? siteOrigin + url : url)
    const pageUrl = docsUrl(page.locale, page.repo, page.slug)
    const { body } = splitFrontmatter(
      readFileSync(pagePath(page.locale, page.repo, page.slug), "utf8"),
    )
    const markdown = toMarkdown({
      title: page.title,
      description: page.description,
      body,
      url: (href, image) =>
        href.startsWith("#")
          ? siteOrigin + pageUrl + href
          : absolute(image ? rewriteSrc(href, context) : rewriteHref(href, context)),
    })
    writeFile(join(publicDir, markdownPath(pageUrl).slice(1)), markdown)
  }
}

if (import.meta.main) await sync()
