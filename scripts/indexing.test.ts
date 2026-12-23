import { expect, test } from "bun:test"
import { noindexArchive } from "../src/archive/indexing.ts"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { locales, localePrefix, siteOrigin } from "../src/lib/urls.ts"
import { postMetadata } from "../src/archive/build-archive.ts"
import { stories, timeline } from "../src/archive/stories.ts"

test("only archived blog HTML is eligible for indexing within the archive", () => {
  for (const prefix of ["", "/zh-TW", "/zh-CN"]) {
    const base = prefix + "/archive"
    expect(noindexArchive(base + "/blog/zeabur-is-shutting-down")).toBe(false)
    for (const path of [
      "",
      "/",
      "/changelog/aihub-shutdown",
      "/newsletter/2606",
      "/blog/migrate-from-zeabur.md",
      "/removed",
    ])
      expect(noindexArchive(base + path)).toBe(true)
    expect(noindexArchive(prefix + "/docs/builder/builds/archive-source")).toBe(false)
  }
})

test("the ordinary OSS build serves localized archive posts with local images and diagrams", () => {
  expect(Object.keys(stories).sort()).toEqual([...locales].sort())
  const sitemap = readFileSync("dist/sitemap-0.xml", "utf8")
  const images = new Set<string>()
  for (const lang of locales) {
    const base = localePrefix(lang) + "/archive"
    const memorial = readFileSync("dist" + base + "/index.html", "utf8")
    expect(memorial).toContain('href="mailto:contact@zeabur.com"')
    const removed = readFileSync("dist" + base + "/removed/index.html", "utf8")
    const home = localePrefix(lang) || "/"
    expect(removed).toContain('href="https://zeabur.com' + home + '" class="button primary large"')
    expect(removed).toContain('href="https://zeabur.com' + base + '" class="button large"')
    const index = readFileSync("dist" + localePrefix(lang) + "/blog/index.html", "utf8")
    const archiveLink = index.indexOf('href="' + base + '"')
    expect(archiveLink).toBeGreaterThan(index.indexOf('class="blog-cards"'))
    expect(archiveLink).toBeGreaterThan(index.indexOf('/rss.xml"'))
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
      const body = html.split('class="prose post-body">')[1]?.split("</article>")[0]
      if (/^(blog|newsletter|changelog)\//.test(file)) expect(body).toBeTruthy()
      for (const [, href] of (body ?? "").matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
        if (!href || href.startsWith("#")) continue
        expect(href).not.toMatch(/^https?:\/\/(?:(?:oss|dash)\.)?zeabur\.com(?:[/?#]|$)/i)
        if (!href.startsWith("/")) continue
        const dest = "dist" + new URL(href, siteOrigin).pathname
        expect(
          existsSync(dest + "/index.html") || (/\.\w+$/.test(dest) && existsSync(dest)),
          path + " → " + href,
        ).toBe(true)
      }
      if (file.endsWith("-2026-security-incident/index.html")) {
        const count = file.includes("august-") ? 3 : 2
        expect(body?.match(/<details>\s*<summary>/g)).toHaveLength(count)
        const diagrams = [
          ...(body ?? "").matchAll(
            /<a href="(\/archive\/figures\/[^"]+\.svg)"><img [^>]*src="\1"/g,
          ),
        ]
        expect(diagrams).toHaveLength(count)
        for (const [, src] of diagrams) {
          const svg = readFileSync("dist" + src, "utf8")
          expect(svg).toContain("<svg ")
          expect(svg).not.toMatch(/<(script|image|foreignObject)\b/i)
        }
      }
      for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
        if (src && !src.startsWith("/archive/") && src.startsWith("/")) continue
        if (src) images.add(src)
      }
    }
  }
  const files = readdirSync("public/archive", { recursive: true, encoding: "utf8" }).filter(
    (f) => f.endsWith(".avif") || (f.startsWith("figures/") && f.endsWith(".svg")),
  )
  expect(images).toEqual(new Set(files.map((f) => "/archive/" + f)))
  for (const src of images) expect(existsSync("dist" + src)).toBe(true)
})

test("timeline references and archived mail are available in every site language", () => {
  for (const locale of locales) {
    const base = localePrefix(locale) + "/archive"
    const home = readFileSync("dist" + base + "/index.html", "utf8")
    expect(home).not.toContain("歷史畫面重建")
    expect(home).toContain('href="' + localePrefix(locale) + '/blog/rebuilding-zeabur"')
    for (const { events } of timeline) {
      for (const event of events) {
        if (!event.source) continue
        expect(home).toContain('href="' + localePrefix(locale) + event.source + '"')
        expect(existsSync("dist" + localePrefix(locale) + event.source + "/index.html")).toBe(true)
      }
    }
    const editions = readdirSync("dist" + base + "/newsletter")
    expect(editions.length).toBeGreaterThan(0)
    for (const slug of editions) {
      const html = readFileSync("dist" + base + "/newsletter/" + slug + "/index.html", "utf8")
      expect(html).toContain('name="robots" content="noindex"')
      expect(html).not.toMatch(/UNSUBSCRIBE_URL|utm_campaign=|Sent by Zeabur/i)
    }
    for (const name of readdirSync("src/content/archive/blog/" + locale)) {
      const slug = name.slice(0, -3)
      const { author, date } = postMetadata(locale, slug)
      const html = readFileSync("dist" + base + "/blog/" + slug + "/index.html", "utf8")
      expect(html).toContain('class="post-head"')
      expect(html).toContain('class="post-byline"')
      expect(html).toContain('class="archive-notice"')
      const markdown = readFileSync("dist" + base + "/blog/" + name, "utf8")
      expect(markdown).not.toMatch(
        /^(?:import ChangelogLayout|<(?:TemplateCTA|BlogSignupCTA|AIHubShutdownNotice|Note|ActivityTimeline|ConvergingChain|NetworkPivot|NamespaceCrossing|EscalationLadder)\b)/m,
      )
      expect(html).not.toContain("**Zeabur：**")
      expect(html).not.toMatch(/<p><img [^>]*>\s*(?:第四步|Step 4)/)
      expect(html).toContain('datetime="' + date + '"')
      expect(html).toContain(">" + author + "</span>")
      expect(markdown).toContain(author + " · " + date)
    }
  }
  expect(postMetadata("zh-TW", "n8n-intro").date).toBe("2025-10-18")
  expect(postMetadata("en", "n8n-intro").date).toBe("2025-10-14")
})
