import { headings, landingCopy } from "../../src/landing/copy.ts"

/** The distinct characters of the zh-TW home headings, sorted, without spaces and line breaks. */
export const headingChars = () =>
  [...new Set(headings(landingCopy["zh-TW"]).join(""))]
    .filter((c) => c.trim())
    .sort()
    .join("")
