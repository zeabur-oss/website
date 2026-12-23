// Run after the ordinary build. Keep dist/ deployable on the current OSS host.
import {
  rmSync,
  cpSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  mkdirSync,
  unlinkSync,
} from "node:fs"
import { join } from "node:path"
import { buildArchive } from "./build-archive.ts"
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
  write(file, move(read(join(out, file))))
}
writeFileSync(".local/routes.json", JSON.stringify(manifest))
for (const name of readdirSync("migration/sitemaps")) {
  const key = name.split(".")[0]
  const path =
    key === "index" ? "sitemap_index.xml" : key === "home" ? "sitemap.xml" : key + "/sitemap.xml"
  mkdirSync(join(out, path, ".."), { recursive: true })
  write(path, read("migration/sitemaps/" + name))
}
buildArchive(out)

// Verify against the files that Cloudflare will serve, including all localized legacy URLs.
const route = router(manifest)
const files = new Set(readdirSync(out, { recursive: true, encoding: "utf8" }))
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
    const result = route(url)
    counts.set(result.status, (counts.get(result.status) ?? 0) + 1)
    if (file.startsWith(out) && (url.hostname !== "zeabur.com" || result.status !== 200))
      throw Error("Noncanonical " + href)
    if (result.status === 410) continue
    const target = new URL(result.location ?? href)
    const path = target.pathname.slice(1)
    if (target.hash) {
      const archive = read(join(out, path, "index.html"))
      if (
        !archive.includes('id="' + target.hash.slice(1) + '"') ||
        !archive.includes('name="robots" content="noindex"')
      )
        throw Error("Invalid archive destination for " + href)
    }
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
  if (!/^(?:[^/]+\/)?archive\/(?:blog|changelog)\/[^/]+\/index\.html$/.test(file)) continue
  for (const [, href] of read(join(out, file)).matchAll(
    /href="(?:https:\/\/zeabur\.com)?(\/(?:[a-z]{2}-[A-Z]{2}\/)?archive\/[^"?#]+)"/g,
  )) {
    if (!href) continue
    const dest = href.slice(1)
    if (!files.has(dest) && !files.has(join(dest, "index.html")))
      throw Error(file + " links to " + href)
  }
}
