import { expect, test } from "bun:test"
import { noindexArchive } from "../src/archive/indexing.ts"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { locales, localePrefix, siteOrigin } from "../src/lib/urls.ts"
import { stories } from "../src/archive/stories.ts"

test("only archived blog HTML is eligible for indexing within the archive", () => {
  for (const prefix of ["", "/zh-TW", "/zh-CN"]) {
    const base = prefix + "/archive"
    expect(noindexArchive(base + "/blog/zeabur-is-shutting-down")).toBe(false)
    for (const path of [
      "",
      "/",
      "/changelog/aihub-shutdown",
      "/blog/migrate-from-zeabur.md",
      "/removed",
    ])
      expect(noindexArchive(base + path)).toBe(true)
    expect(noindexArchive(prefix + "/docs/builder/builds/archive-source")).toBe(false)
  }
})

test("the ordinary OSS build serves localized archive posts with local AVIF images", () => {
  expect(Object.keys(stories).sort()).toEqual([...locales].sort())
  const sitemap = readFileSync("dist/sitemap-0.xml", "utf8")
  const images = new Set<string>()
  for (const lang of locales) {
    const base = localePrefix(lang) + "/archive"
    const index = readFileSync("dist" + localePrefix(lang) + "/blog/index.html", "utf8")
    expect(index).toContain('href="' + base + '"')
    for (const file of readdirSync("dist" + base, { recursive: true, encoding: "utf8" })) {
      if (!file.endsWith("index.html")) continue
      const html = readFileSync("dist" + base + "/" + file, "utf8")
      const path = base + "/" + file.slice(0, -"index.html".length).replace(/\/$/, "")
      if (file.startsWith("blog/")) {
        expect(existsSync("dist" + path + ".md")).toBe(true)
        expect(sitemap).not.toContain("<loc>" + siteOrigin + path + ".md</loc>")
        expect(sitemap).toContain("<loc>" + siteOrigin + path + "</loc>")
        expect(html).toContain('href="' + siteOrigin + path + '"')
      }
      for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
        if (src && !src.startsWith("/archive/") && src.startsWith("/")) continue
        if (src) images.add(src)
      }
    }
  }
  const files = readdirSync("public/archive", { recursive: true, encoding: "utf8" }).filter((f) =>
    f.endsWith(".avif"),
  )
  expect(images).toEqual(new Set(files.map((f) => "/archive/" + f)))
  for (const src of images) expect(existsSync("dist" + src)).toBe(true)
})
