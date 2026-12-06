import type { CollectionEntry } from "astro:content"
import type { NavGroup, NavItem, SiteData, SiteNav } from "../../scripts/sync-docs.ts"
import { docsPages, readContent } from "../lib/content.ts"
import { isSiteLocale, localePrefix, locales, type SiteLocale } from "../lib/urls.ts"

const nav = readContent<SiteNav>("nav.json")
const site = readContent<SiteData>("site.json")

/** A docs entry's locale and its path, from its id (`zh-TW/docs/zeabur/install`). */
export function entryPath(entry: CollectionEntry<"docs">) {
  const [first = ""] = entry.id.split("/")
  const locale: SiteLocale = isSiteLocale(first) ? first : "en"
  const rest = locale === "en" ? entry.id : entry.id.slice(first.length + 1)
  return { locale, path: `${localePrefix(locale)}/${rest}`, slug: rest.replace(/^docs\//, "") }
}

export type DocsPageData = {
  groups: NavGroup[]
  /** The sidebar group the page is in, for the breadcrumb. */
  group?: string
  prev?: NavItem
  next?: NavItem
  editUrl?: string
  /** The locales the page is written in. */
  languages: SiteLocale[]
}

/**
 * Each repository is its own section: the sidebar and the previous and next links stay inside it,
 * and "Edit on GitHub" opens the page's source in its repository.
 */
export function docsPageData(entry: CollectionEntry<"docs">): DocsPageData {
  const { locale, path } = entryPath(entry)
  const groups = nav[locale]?.[entry.data.repo] ?? []
  const items = groups.flatMap((g) => g.items)
  const at = items.findIndex((i) => i.href === path)
  const repo = site.repos.find((r) => r.name === entry.data.repo)
  const bare = path.slice(localePrefix(locale).length)
  return {
    groups,
    group: groups.find((g) => g.items.some((i) => i.href === path))?.label,
    prev: at > 0 ? items[at - 1] : undefined,
    next: at >= 0 ? items[at + 1] : undefined,
    editUrl: repo && `https://github.com/${repo.github}/blob/main/${entry.data.sourcePath}`,
    languages: locales.filter((l) => docsPages().has(`${localePrefix(l)}${bare}`.toLowerCase())),
  }
}
