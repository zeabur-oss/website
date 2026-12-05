import { expect, test } from "bun:test"
import { headingChars } from "./lib/heading-font.ts"

test("the heading font has every character of the zh-TW home headings", async () => {
  const subset = await Bun.file(
    new URL("../src/landing/fonts/line-seed-tw-800.txt", import.meta.url),
  ).text()
  const missing = [...headingChars()].filter((c) => !subset.includes(c))
  // Run `bun scripts/heading-font.ts <LINESeedTW_TTF_Eb.ttf>` in the dev shell to fix this.
  expect(missing).toEqual([])
})
