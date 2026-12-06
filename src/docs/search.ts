import type { Options } from "minisearch"

/** One h2 section of a docs page (or the text above its first h2). */
export type SearchSection = {
  id: string
  url: string
  title: string
  heading: string
  /** The product and sidebar group, e.g. "Zeabur OSS / Configure". */
  section: string
  text: string
  /** The first words of the text, stored for the line under a result. */
  excerpt: string
}

const segmenters = new Map<string, Intl.Segmenter>()

/** Words by Intl.Segmenter, so Chinese splits into words as Latin does at spaces. */
function words(text: string, locale: string) {
  let segmenter = segmenters.get(locale)
  if (!segmenter) {
    segmenter = new Intl.Segmenter(locale, { granularity: "word" })
    segmenters.set(locale, segmenter)
  }
  return [...segmenter.segment(text)].filter((s) => s.isWordLike).map((s) => s.segment)
}

/** The same options build the index and load it, so both split words the same way. */
export function searchOptions(locale: string): Options<SearchSection> {
  return {
    fields: ["title", "heading", "text"],
    storeFields: ["url", "title", "heading", "section", "excerpt"],
    tokenize: (text) => words(text, locale),
    searchOptions: {
      boost: { title: 3, heading: 2 },
      prefix: true,
      fuzzy: (term) => (term.length > 4 ? 0.2 : false),
      combineWith: "AND",
    },
  }
}
