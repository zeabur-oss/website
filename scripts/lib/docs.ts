import { readFileSync } from "node:fs"
import { join } from "node:path"
import { parse as parseYaml } from "yaml"
import { locales } from "../../src/lib/urls.ts"
import type { Snapshot } from "./repos.ts"
import { group } from "../../src/lib/capture.ts"

export type NavGroup = { group: string; label: string; pages: string[] }
export type NavLabels = { groups: Record<string, string>; pages: Record<string, string> }

export type Page = {
  /** `index`, or the path under docs/ without extension: `get-started/quickstart`. */
  slug: string
  group?: string
  /** Repository paths of the page, by the locale it is written in. */
  files: Partial<Record<string, string>>
}

export type RepoDocs = {
  groups: NavGroup[]
  labels: Record<string, NavLabels>
  /** Folders under docs/ that hold translations. */
  translations: string[]
  pages: Page[]
  /** Pages that nav.yaml lists but no file has. */
  missing: { slug: string; group: string }[]
  redirects: Record<string, string>
}

/** Names a page or folder may not take: translation folders, and docs/ folders that are not pages. */
export const reservedNames = ["internal", "images"]

export function isLocaleName(name: string) {
  return (locales as readonly string[]).includes(name) || /^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(name)
}

export function readText(snap: Snapshot, path: string) {
  return readFileSync(join(snap.dir, path), "utf8")
}

export function readYaml<T>(snap: Snapshot, path: string): T | undefined {
  if (!snap.files.has(path)) return undefined
  return parseYaml(readText(snap, path)) as T
}

export function splitFrontmatter(text: string): { data: Record<string, unknown>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) return { data: {}, body: text }
  return {
    data: (parseYaml(group(match)) as Record<string, unknown>) ?? {},
    body: text.slice(match[0].length),
  }
}

export function pageFile(snap: Snapshot, base: string): string | undefined {
  const path = `${base}.mdx`
  return snap.files.has(path) ? path : undefined
}

export function readRepoDocs(snap: Snapshot): RepoDocs {
  const nav = readYaml<NavGroup[]>(snap, "docs/nav.yaml")
  const translations = [
    ...new Set(
      [...snap.files]
        .map((f) => /^docs\/([^/]+)\//.exec(f)?.[1])
        .filter((d): d is string => !!d && isLocaleName(d)),
    ),
  ]
  const labels: Record<string, NavLabels> = {}
  for (const locale of translations) {
    const translated = readYaml<
      { group: string; label?: string; pages?: Record<string, string> }[]
    >(snap, `docs/${locale}/nav.yaml`)
    labels[locale] = { groups: {}, pages: {} }
    for (const entry of translated ?? []) {
      if (entry.label) labels[locale].groups[entry.group] = entry.label
      for (const [page, title] of Object.entries(entry.pages ?? {})) {
        labels[locale].pages[`${entry.group}/${page}`] = title
      }
    }
  }
  const groups = nav ?? []
  const filesOf = (slug: string) => {
    const files: Page["files"] = {}
    const original = pageFile(snap, `docs/${slug}`)
    if (original) files.en = original
    for (const locale of translations) {
      const translated = pageFile(snap, `docs/${locale}/${slug}`)
      if (translated) files[locale] = translated
    }
    return files
  }
  const pages: Page[] = []
  const missing: RepoDocs["missing"] = []
  const index = filesOf("index")
  if (Object.keys(index).length) pages.push({ slug: "index", files: index })
  for (const group of groups) {
    for (const name of group.pages) {
      const slug = `${group.group}/${name}`
      const files = filesOf(slug)
      if (Object.keys(files).length) pages.push({ slug, group: group.group, files })
      else missing.push({ slug, group: group.group })
    }
  }
  const redirects = readYaml<Record<string, string>>(snap, "docs/redirects.yaml") ?? {}
  return { groups, labels, translations, pages, missing, redirects }
}
