import { expect, test } from "bun:test"
import { rewriteHref, type Context } from "../../src/mdx/remark-docs.ts"

const published = {
  "start/both": ["en", "zh-TW"],
  "start/english": ["en"],
  "start/chinese": ["zh-TW"],
}
const files = [
  "docs/nav.yaml",
  "docs/zh-TW/nav.yaml",
  "docs/start/both.mdx",
  "docs/start/english.mdx",
  "docs/zh-TW/start/both.mdx",
  "docs/zh-TW/start/chinese.mdx",
  "docs/examples/app.yaml",
]

const context = (locale: string, source: string): Context => ({
  page: { repo: "demo", slug: "start/both", locale, title: "Both", source },
  repo: {
    name: "demo",
    github: "zeabur-oss/demo",
    ref: "v1.0.0",
    translations: ["zh-TW"],
    published,
    files,
  },
  files: {
    files: new Set(files),
    translations: ["zh-TW"],
    published: new Set(Object.keys(published)),
  },
})
const chinese = context("zh-TW", "docs/zh-TW/start/both.mdx")
const english = context("en", "docs/start/both.mdx")

test("a link goes to the page in the reader's language", () => {
  expect(rewriteHref("both.mdx#a", chinese)).toBe("/zh-TW/docs/demo/start/both#a")
})

test("a link to a page without that translation goes to a language it is written in", () => {
  expect(rewriteHref("../../start/english.mdx#a", chinese)).toBe("/docs/demo/start/english#a")
  expect(rewriteHref("../zh-TW/start/chinese.mdx", english)).toBe("/zh-TW/docs/demo/start/chinese")
})

test("a file the site serves opens there, and a manifest it leaves out opens on GitHub", () => {
  expect(rewriteHref("../examples/app.yaml", english)).toBe(
    "/docs-assets/demo/docs/examples/app.yaml",
  )
  expect(rewriteHref("../nav.yaml", english)).toBe(
    "https://github.com/zeabur-oss/demo/blob/v1.0.0/docs/nav.yaml",
  )
})

test("a link to the site's current or former address stays on the site", () => {
  for (const origin of ["https://zeabur.com", "https://oss.zeabur.com"]) {
    expect(rewriteHref(`${origin}/catalog#a`, english)).toBe("/catalog#a")
    expect(rewriteHref(`${origin}/catalog#a`, chinese)).toBe("/zh-TW/catalog#a")
  }
  expect(rewriteHref("https://dash.zeabur.com/projects", english)).toBe(
    "https://dash.zeabur.com/projects",
  )
})
