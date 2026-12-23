// Reads the built site (bun run build first).
import { expect, test } from "bun:test"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { localePrefix, locales, siteOrigin } from "../src/lib/urls.ts"

const dist = join(import.meta.dir, "..", "dist")
const pages = locales.flatMap((locale) => {
  const base = `${localePrefix(locale)}/archive`
  return readdirSync(join(dist, base), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith("index.html"))
    .map((file) => ({
      path: join(base, file, ".."),
      html: readFileSync(join(dist, base, file), "utf8"),
    }))
})

test("search engines get the archived blog posts and nothing else of the archive", () => {
  const sitemap = readFileSync(join(dist, "sitemap-0.xml"), "utf8")
  const wrong = pages.filter(({ path, html }) => {
    const listed = sitemap.includes(`<loc>${siteOrigin}${path}</loc>`)
    const noindex = html.includes('<meta name="robots" content="noindex"')
    const isPost = path.includes("/archive/blog/")
    return listed !== isPost || noindex === isPost
  })
  expect(wrong.map(({ path }) => path)).toEqual([])
  expect(sitemap).not.toContain("/410</loc>")
})

test("links in archived entries stay in the archive or go to a built page", () => {
  const missing: string[] = []
  for (const { path, html } of pages) {
    const body = html.split('class="prose post-body"')[1]?.split("</article>")[0] ?? ""
    for (const [, href = ""] of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      if (href.startsWith("#")) {
        if (!html.includes(`id="${decodeURIComponent(href.slice(1))}"`)) missing.push(path + href)
      } else if (href.startsWith("/")) {
        const target = join(dist, new URL(href, siteOrigin).pathname)
        if (!existsSync(join(target, "index.html")) && !/\.\w+$/.test(target))
          missing.push(`${path}: ${href}`)
        else if (!existsSync(target)) missing.push(`${path}: ${href}`)
      }
    }
  }
  expect(missing).toEqual([])
})
