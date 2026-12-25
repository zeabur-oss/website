import { z } from "zod"
import { locales } from "../../src/lib/urls.ts"
import { slugOfPath, type RepoFiles } from "../../src/mdx/links.ts"
import { checkPage } from "./check-page.ts"
import { isLocaleName, readRepoDocs, readYaml, reservedNames } from "./docs.ts"
import type { Add, Finding } from "./findings.ts"
import type { Snapshot } from "./repos.ts"

const navSchema = z.array(
  z.strictObject({ group: z.string(), label: z.string(), pages: z.array(z.string()).min(1) }),
)
const translatedNavSchema = z.array(
  z.strictObject({
    group: z.string(),
    label: z.string().optional(),
    pages: z.record(z.string(), z.string()).optional(),
  }),
)

/** What is wrong with the form of docs/nav.yaml and of each docs/<locale>/nav.yaml. */
function navProblems(snap: Snapshot) {
  return [...snap.files].flatMap((path) => {
    const match = /^docs\/(?:([^/]+)\/)?nav\.yaml$/.exec(path)
    if (!match || (match[1] !== undefined && !isLocaleName(match[1]))) return []
    const schema = match[1] === undefined ? navSchema : translatedNavSchema
    try {
      const nav = schema.safeParse(readYaml(snap, path))
      return nav.success ? [] : [{ path, message: z.prettifyError(nav.error) }]
    } catch (error) {
      return [{ path, message: `does not parse: ${(error as Error).message}` }]
    }
  })
}

export type CheckOptions = {
  /** The same repository at an earlier ref: pages it published need a redirect if they are gone. */
  base?: Snapshot
}

export function checkRepo(snap: Snapshot, options: CheckOptions = {}): Finding[] {
  const findings: Finding[] = []
  const add: Add = (level, code, file, message, line) =>
    findings.push({ level, code, file, line, message })
  const navs = navProblems(snap)
  for (const { path, message } of navs) add("error", "nav-invalid", path, message)
  // Every other check reads the pages through nav.yaml.
  if (navs.length) return findings
  const docs = readRepoDocs(snap)
  const published = new Set(docs.pages.map((p) => p.slug))
  const repoFiles: RepoFiles = { files: snap.files, translations: docs.translations, published }

  // nav.yaml
  if (!snap.files.has("docs/nav.yaml")) {
    add("error", "nav-missing", "docs/nav.yaml", "missing: it lists the pages the site publishes")
  } else {
    for (const { slug } of docs.missing)
      add("error", "nav-page-missing", "docs/nav.yaml", `lists ${slug}, which has no file`)
  }
  for (const locale of docs.translations) {
    const path = `docs/${locale}/nav.yaml`
    if (!snap.files.has(path)) continue
    for (const entry of translatedNavSchema.parse(readYaml(snap, path))) {
      const group = docs.groups.find((g) => g.group === entry.group)
      if (!group) {
        add("error", "nav-group-unknown", path, `group ${entry.group} is not in docs/nav.yaml`)
        continue
      }
      for (const page of Object.keys(entry.pages ?? {})) {
        if (!group.pages.includes(page))
          add("error", "nav-page-unknown", path, `${entry.group}/${page} is not in docs/nav.yaml`)
      }
    }
  }

  // Reserved names
  for (const page of docs.pages) {
    for (const segment of page.slug.split("/")) {
      if (page.slug === "index") break
      if (reservedNames.includes(segment) || isLocaleName(segment)) {
        add(
          "error",
          "reserved-name",
          "docs/nav.yaml",
          `${page.slug}: "${segment}" is reserved for translations or docs/ folders`,
        )
      }
    }
  }

  // Redirects
  for (const [from, to] of Object.entries(docs.redirects)) {
    if (!published.has(to))
      add(
        "error",
        "redirect-target-unpublished",
        "docs/redirects.yaml",
        `${from} goes to ${to}, which is not published`,
      )
    if (published.has(from))
      add(
        "error",
        "redirect-hides-page",
        "docs/redirects.yaml",
        `${from} is a published page; its redirect hides it`,
      )
  }
  // A base with a broken nav.yaml published nothing to compare with.
  if (options.base && !navProblems(options.base).length) {
    for (const page of readRepoDocs(options.base).pages) {
      if (!published.has(page.slug) && !(page.slug in docs.redirects)) {
        add(
          "error",
          "redirect-needed",
          "docs/redirects.yaml",
          `${page.slug} was published at ${options.base.repo.ref} and is gone; add a redirect`,
        )
      }
    }
  }

  // Pages
  for (const page of docs.pages) {
    for (const path of Object.values(page.files)) {
      if (path) checkPage(snap, repoFiles, path, add)
    }
    const original = page.files.en
    // The site publishes a page only in the languages it is written in.
    for (const locale of locales) {
      if (original && !page.files[locale])
        add(
          "warning",
          "translation-missing",
          original,
          `no ${locale} translation, so not on the ${locale} site`,
        )
    }
  }

  // Pages that nothing publishes
  for (const path of snap.files) {
    if (!/^docs\/.+\.mdx?$/.test(path) || path.startsWith("docs/internal/")) continue
    if (path.endsWith(".md")) {
      add(
        "error",
        "markdown-page",
        path,
        "rename it to .mdx with title and description in frontmatter",
      )
      continue
    }
    const slug = slugOfPath(path, docs.translations)
    if (slug === undefined || !published.has(slug))
      add("warning", "unpublished-file", path, "not in nav.yaml, so not published")
  }
  return findings
}
