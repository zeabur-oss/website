// Run after the ordinary build. Keep dist/ deployable on the current OSS host.
import {
  existsSync,
  rmSync,
  cpSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  mkdirSync,
  unlinkSync,
} from "node:fs"
import { join } from "node:path"
import { postMarkdown } from "./build-archive.ts"
import { stories } from "./stories.ts"
import { router, type Manifest } from "./routes.ts"

const out = ".local/apex"
const read = (path: string) => readFileSync(path, "utf8")
const write = (path: string, body: string) => writeFileSync(join(out, path), body)
const move = (s: string) =>
  s
    .replaceAll("https://oss.zeabur.com", "https://zeabur.com")
    .replaceAll("https://zeabur.com/blogs/", "https://zeabur.com/archive/blog/")
rmSync(out, { recursive: true, force: true })
cpSync("dist", out, { recursive: true })
const manifest: Manifest = { aliases: {}, docs: [] }
for (const line of read(out + "/_redirects")
  .trim()
  .split("\n")) {
  const [from, to] = line.split(/\s+/)
  if (from && to && !from.endsWith("/")) manifest.aliases[from] = to
}
unlinkSync(out + "/_redirects")
for (const file of readdirSync(out, { recursive: true, encoding: "utf8" })) {
  if (!/\.(?:html|md|xml|txt|json)$/.test(file)) continue
  const path = "/" + file.replace(/\/index.html$/, "")
  if (/^\/(?:zh-(?:CN|TW)\/)?docs\//.test(path) && !manifest.aliases[path]) manifest.docs.push(path)
  let text = move(read(join(out, file)))
  if (path.endsWith("/archive/removed"))
    text = text.replaceAll('<a href="/', '<a href="https://zeabur.com/')
  write(file, text)
}
writeFileSync(".local/routes.json", JSON.stringify(manifest))
for (const name of readdirSync("migration/sitemaps")) {
  const key = name.split(".")[0]
  const path =
    key === "index" ? "sitemap_index.xml" : key === "home" ? "sitemap.xml" : key + "/sitemap.xml"
  mkdirSync(join(out, path, ".."), { recursive: true })
  write(path, read("migration/sitemaps/" + name))
}
for (const lang of Object.keys(stories)) {
  const base = lang === "en" ? "" : "/" + lang
  const path = base + "/archive"
  if (!existsSync(join(out, path, "index.html"))) throw Error("Build Astro with BUILD_APEX=true")
  for (const name of readdirSync("migration/archive/" + lang)) {
    const file = postMarkdown(lang, name.slice(0, -3))
    write(
      path + "/blog/" + name,
      file.replace(/^# .+$/m, (heading) => heading + "\n\n> " + stories[lang]?.note + "\n"),
    )
  }
  if (lang === "en" || lang.startsWith("zh-")) {
    const index = base + "/blog/index.html"
    write(
      index,
      read(join(out, index)).replace(
        "</h1>",
        `</h1><a class="more" href="${path}">Zeabur 2022 — 2026 ↗</a>`,
      ),
    )
  }
}

// Verify against the files that Cloudflare will serve, including all localized legacy URLs.
const route = router(manifest)
const files = new Set(readdirSync(out, { recursive: true, encoding: "utf8" }))
const indexed = new Set<string>()
const counts = new Map<number, number>()
for (const file of [
  ...readdirSync("migration/sitemaps")
    .filter((f) => f !== "index.xml")
    .map((f) => "migration/sitemaps/" + f),
  out + "/sitemap-0.xml",
]) {
  for (const [, href] of read(file).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!href) continue

    const url = new URL(href)
    if (file.startsWith(out)) indexed.add(url.pathname)
    const result = route(url)
    counts.set(result.status, (counts.get(result.status) ?? 0) + 1)
    if (file.startsWith(out) && (url.hostname !== "zeabur.com" || result.status !== 200))
      throw Error("Noncanonical " + href)
    if (result.status === 410) {
      if (!result.page || !files.has(join(result.page.slice(1), "index.html")))
        throw Error("Missing 410 page for " + href)
      continue
    }
    const target = new URL(result.location ?? href)
    const path = target.pathname.slice(1)
    if (
      ![200, 301].includes(result.status) ||
      route(target).status !== 200 ||
      !(files.has(join(path, "index.html")) || (files.has(path) && path.endsWith(".md")))
    )
      throw Error(href + " -> " + JSON.stringify(result))
  }
}
console.log("Sitemap status counts", Object.fromEntries(counts))

// Check links inside archived articles as well as the old URLs that lead to the index.
for (const file of files) {
  if (!/^(?:[^/]+\/)?archive\/(?:.*\/)?index\.html$/.test(file)) continue
  const html = read(join(out, file))
  const path = "/" + file.slice(0, -"/index.html".length)
  const blog = path.includes("/archive/blog/")
  if (indexed.has(path) !== blog || html.includes('name="robots" content="noindex"') === blog)
    throw Error("Incorrect archive indexing: " + path)
  if (blog) {
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
      if (id && !html.includes('id="' + decodeURIComponent(id) + '"'))
        throw Error(file + " has broken anchor " + id)
    }
  }

  for (const [, href] of html.matchAll(
    /href="(?:https:\/\/zeabur\.com)?(\/(?:[a-z]{2}-[A-Z]{2}\/)?archive\/[^"?#]+)"/g,
  )) {
    if (!href) continue
    const dest = href.slice(1)
    if (!files.has(dest) && !files.has(join(dest, "index.html")))
      throw Error(file + " links to " + href)
  }
}
