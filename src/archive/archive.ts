// An archived entry's id is <section>/<locale>/<slug>.
import { getCollection, type CollectionEntry } from "astro:content"
import { localePrefix, type SiteLocale } from "../lib/urls.ts"

export type ArchiveEntry = CollectionEntry<"archive">

/** The archive's sections in the order it lists them. Names are not translated. */
export const sections = { blog: "Blog", changelog: "Changelog" } as const
export type Section = keyof typeof sections
export const sectionIds = Object.keys(sections) as Section[]

export const archiveUrl = (locale: SiteLocale) => `${localePrefix(locale)}/archive`

export const entrySlug = (entry: ArchiveEntry) => entry.id.split("/").slice(2).join("/")

export const entrySection = (entry: ArchiveEntry) => entry.id.split("/")[0] as Section

/** The calendar date in the front matter, such as 2026-09-22. */
export const entryDate = (entry: ArchiveEntry) => entry.data.date.toISOString().slice(0, 10)

const newestFirst = (a: ArchiveEntry, b: ArchiveEntry) =>
  b.data.date.valueOf() - a.data.date.valueOf()

/** A section's entries in one language, newest first. */
export async function entriesOf(section: Section, locale: SiteLocale) {
  const entries = await getCollection("archive", ({ id }) => id.startsWith(`${section}/${locale}/`))
  return entries.sort(newestFirst)
}

/** Every entry in one language by year, newest first in each. */
export async function entriesByYear(locale: SiteLocale) {
  const all = await Promise.all(sectionIds.map((id) => entriesOf(id, locale)))
  return Map.groupBy(all.flat().sort(newestFirst), (entry) => entryDate(entry).slice(0, 4))
}
