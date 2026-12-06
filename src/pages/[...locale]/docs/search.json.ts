import type { APIRoute } from "astro"
import { getCollection, render } from "astro:content"
import MiniSearch from "minisearch"
import { pageSections } from "../../../docs/search-index.ts"
import { searchOptions, type SearchSection } from "../../../docs/search.ts"
import { entryPath } from "../../../docs/page-data.ts"
import { locales, localePrefix, type SiteLocale } from "../../../lib/urls.ts"

export function getStaticPaths() {
  return locales.map((locale) => ({
    params: { locale: localePrefix(locale).slice(1) || undefined },
    props: { locale },
  }))
}

/** The MiniSearch index of the docs in one language, loaded by the sidebar search. */
export const GET: APIRoute<{ locale: SiteLocale }> = async ({ props: { locale } }) => {
  const entries = (await getCollection("docs")).filter((e) => entryPath(e).locale === locale)
  const sections: SearchSection[] = []
  for (const entry of entries) {
    const { headings } = await render(entry)
    sections.push(...pageSections(entry, headings))
  }
  const index = new MiniSearch(searchOptions(locale))
  index.addAll(sections)
  return new Response(JSON.stringify(index), { headers: { "Content-Type": "application/json" } })
}
