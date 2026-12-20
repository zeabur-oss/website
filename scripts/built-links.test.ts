// Reads the built site (bun run build first): a link in a docs page's text must not send a page
// that the site serves to GitHub. Links to other files in a repository (CONTRIBUTING.md, source
// files) are fine.
import { expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { OG_HEIGHT, OG_WIDTH } from "../src/lib/seo.ts"
import { group } from "../src/lib/capture.ts"

const dist = join(import.meta.dir, "..", "dist")

function* pages(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* pages(path)
    else if (entry.name === "index.html") yield path
  }
}

test("docs text links stay on the site", () => {
  expect(existsSync(dist), "run `bun run build` first").toBe(true)
  const wrong: string[] = []
  for (const page of pages(join(dist))) {
    const html = readFileSync(page, "utf8")
    const start = html.indexOf('class="docs-prose')
    if (start < 0) continue
    // The text ends before the previous and next links.
    const end = html.indexOf('class="docs-pager', start)
    const text = html.slice(start, end < 0 ? undefined : end)
    for (const match of text.matchAll(/href="(https:\/\/github\.com\/[^"]+)"/g)) {
      const href = group(match)
      const path =
        /^\/[^/]+\/([^/]+)\/(?:blob|tree)\/[^/]+\/docs\/(?:zh-TW\/|zh-CN\/)?(.+?)(?:\.mdx?)?\/?$/.exec(
          new URL(href).pathname,
        )
      if (!path) continue
      const [, repo = "", slug = ""] = path
      const served = join(dist, "docs", repo, slug.replace(/(^|\/)index$/, ""), "index.html")
      if (existsSync(served)) {
        wrong.push(`${page.slice(dist.length)}: ${href}`)
      }
    }
  }
  expect(wrong).toEqual([])
})

test("every page's social image is a PNG with the advertised dimensions", () => {
  const missing: string[] = []
  for (const page of [...pages(dist), join(dist, "404.html")]) {
    const html = readFileSync(page, "utf8")
    // Redirects for moved pages have no head of their own.
    if (html.includes('http-equiv="refresh"')) continue
    const image = html.match(
      /<meta property="og:image" content="https:\/\/oss\.zeabur\.com([^"]+)"/,
    )
    if (!image) missing.push(`${page.slice(dist.length)}: no og:image`)
    else {
      const path = join(dist, group(image))
      if (!existsSync(path)) {
        missing.push(`${page.slice(dist.length)}: ${group(image)}`)
        continue
      }
      // PNG signature and IHDR width and height.
      const png = readFileSync(path)
      expect(png.toString("hex", 0, 8), path).toBe("89504e470d0a1a0a")
      expect(png.readUInt32BE(16), path).toBe(OG_WIDTH)
      expect(png.readUInt32BE(20), path).toBe(OG_HEIGHT)
    }
  }
  expect(missing).toEqual([])
})

test("local images and picture sources resolve on every built page", () => {
  const missing: string[] = []
  for (const page of [...pages(dist), join(dist, "404.html")]) {
    const html = readFileSync(page, "utf8")
    const base = new URL(page.slice(dist.length), "https://oss.zeabur.com")
    for (const [tag] of html.matchAll(/<(?:img|source)\b[^>]*>/g)) {
      for (const match of tag.matchAll(/\s(src|srcset)="([^"]*)"/g)) {
        const value = match[2] ?? ""
        if (value.startsWith("data:")) continue
        for (const candidate of match[1] === "srcset" ? value.split(",") : [value]) {
          const src = candidate.trim().split(/\s+/)[0] ?? ""
          const url = new URL(src, base)
          if (url.origin !== base.origin) continue
          const file = join(dist, decodeURIComponent(url.pathname))
          if (!src || !existsSync(file)) missing.push(`${base.pathname}: ${src}`)
        }
      }
    }
  }
  expect(missing).toEqual([])
})

test("language links and hreflang alternates go to built pages", () => {
  const built = (path: string) =>
    path === "/" || existsSync(join(dist, path, "index.html")) || existsSync(join(dist, path))
  const missing: string[] = []
  for (const page of [...pages(dist), join(dist, "404.html")]) {
    const html = readFileSync(page, "utf8")
    const links = [
      ...html.matchAll(/<a href="(\/[^"#]*)[^"]*" hreflang=/g),
      ...html.matchAll(
        /<link rel="alternate" hreflang="[^"]+" href="https:\/\/oss\.zeabur\.com(\/[^"#]*)/g,
      ),
    ]
    for (const link of links) {
      const path = group(link)
      if (!built(path)) missing.push(`${page.slice(dist.length)}: ${path}`)
    }
  }
  expect(missing).toEqual([])
})

test("every link in llms.txt is a built Markdown page", () => {
  const text = readFileSync(join(dist, "llms.txt"), "utf8")
  const missing = [...text.matchAll(/\]\(https:\/\/oss\.zeabur\.com(\/[^)]*)\)/g)]
    .map((match) => group(match))
    .filter((path) => !path.endsWith(".md") || !existsSync(join(dist, path)))
  expect(missing).toEqual([])
})

test("every docs page links to its built Markdown copy", () => {
  const missing: string[] = []
  for (const page of pages(join(dist, "docs"))) {
    const html = readFileSync(page, "utf8")
    if (html.includes('http-equiv="refresh"')) continue
    const link =
      /<link rel="alternate" type="text\/markdown" href="https:\/\/oss\.zeabur\.com([^"]+)"/.exec(
        html,
      )
    if (!link || !existsSync(join(dist, group(link)))) missing.push(page.slice(dist.length))
  }
  expect(missing).toEqual([])
})

test("every redirect in _redirects lands on a page in one hop", () => {
  const wrong: string[] = []
  for (const line of readFileSync(join(dist, "_redirects"), "utf8").trim().split("\n")) {
    const [from = "", to = "", status] = line.trim().split(/\s+/)
    const page = join(dist, to === "/" ? "" : to, "index.html")
    if (status !== "301" || !existsSync(page)) wrong.push(line)
    else if (readFileSync(page, "utf8").includes('http-equiv="refresh"')) wrong.push(line)
    else if (!existsSync(join(dist, from.replace(/\/$/, ""), "index.html"))) wrong.push(line)
  }
  expect(wrong).toEqual([])
})

test("blog diagrams survive removal of site styles in reader mode", () => {
  for (const prefix of ["", "zh-TW", "zh-CN"]) {
    for (const slug of ["kubernetes-object-projection", "zero-trust-platform"]) {
      const path = join(dist, prefix, "blog", slug, "index.html")
      const html = readFileSync(path, "utf8")
      let count = 0
      new HTMLRewriter()
        .on("figure.post-figure > img.blog-diagram", {
          element(image) {
            count++
            expect(image.getAttribute("alt")?.trim()).toBeTruthy()
            const src = image.getAttribute("src") ?? ""
            expect(src).toMatch(/^\/_astro\/diagram-\w+\.svg$/)
            const svg = readFileSync(join(dist, src), "utf8")
            expect(svg).toContain("<path")
            expect(svg).not.toMatch(/<image|<foreignObject/i)
          },
        })
        .on("figure.post-figure > .fig, figure.post-figure[data-mapping] > .canvas", {
          element() {
            throw new Error("Unrendered HTML diagram in " + path)
          },
        })
        .transform(html)
      expect(count, path).toBeGreaterThan(0)
    }
  }
})
