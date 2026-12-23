// An archived entry's id is <section>/<locale>/<slug>.
import { getCollection, type CollectionEntry } from "astro:content"
import { localePrefix, type SiteLocale } from "../lib/urls.ts"

export type ArchiveEntry = CollectionEntry<"archive">

/** The archive's sections in the order it lists them. Names are not translated. */
export const sections = { blog: "Blog", newsletter: "Newsletter", changelog: "Changelog" } as const
export type Section = keyof typeof sections
export const sectionIds = Object.keys(sections) as Section[]

export const archiveUrl = (locale: SiteLocale) => `${localePrefix(locale)}/archive`

export const entrySlug = (entry: ArchiveEntry) => entry.id.split("/").slice(2).join("/")

/** The calendar date in the front matter, such as 2026-09-22. */
export const entryDate = (entry: ArchiveEntry) => entry.data.date.toISOString().slice(0, 10)

/** A section's entries in one language, newest first. */
export async function entriesOf(section: Section, locale: SiteLocale) {
  const entries = await getCollection("archive", ({ id }) => id.startsWith(`${section}/${locale}/`))
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}
