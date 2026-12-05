// Makes src/landing/fonts/line-seed-tw-800.woff2 from LINE Seed TW ExtraBold, with only the glyphs
// of the zh-TW home headings. Run it in the dev shell after a heading changes:
//   bun scripts/heading-font.ts <path to LINESeedTW_TTF_Eb.ttf>
import { $ } from "bun"
import { headingChars } from "./lib/heading-font.ts"

const source = process.argv[2]
if (!source) throw new Error("usage: bun scripts/heading-font.ts <LINESeedTW_TTF_Eb.ttf>")
const dir = new URL("../src/landing/fonts/", import.meta.url).pathname
const chars = headingChars()
await Bun.write(`${dir}line-seed-tw-800.txt`, `${chars}\n`)
await $`pyftsubset ${source} --text-file=${dir}line-seed-tw-800.txt --flavor=woff2 ${"--layout-features=*"} --no-hinting --name-IDs=${"*"} --desubroutinize --output-file=${dir}line-seed-tw-800.woff2`
console.log(`${[...chars].length} characters`)
