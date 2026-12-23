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
import { marked } from "marked"
import sanitize from "sanitize-html"
import { router, type Manifest } from "./routes.ts"

const out = ".local/apex"
const read = (path: string) => readFileSync(path, "utf8")
const write = (path: string, body: string) => writeFileSync(join(out, path), body)
const move = (s: string) =>
  s
    .replaceAll("https://oss.zeabur.com", "https://zeabur.com")
    .replaceAll("https://zeabur.com/blogs/", "https://zeabur.com/blog/legacy/")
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
const banners: Record<string, string> = {
  en: "Archived Zeabur blog · These articles are no longer updated.",
  "zh-TW": "Zeabur 部落格典藏 · 這些文章已停止更新。",
  "zh-CN": "Zeabur 博客存档 · 这些文章已停止更新。",
  "ja-JP": "Zeabur ブログのアーカイブ · 更新は終了しました。",
  "es-ES": "Archivo del blog de Zeabur · Estos artículos ya no se actualizan.",
  "id-ID": "Arsip blog Zeabur · Artikel ini tidak lagi diperbarui.",
}
const esc = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
for (const [lang, banner] of Object.entries(banners)) {
  const base = (lang === "en" ? "" : "/" + lang) + "/blog/legacy"
  const archive = "migration/archive/" + lang
  mkdirSync(join(out, base), { recursive: true })
  const links: string[] = []
  function page(path: string, title: string, body: string) {
    mkdirSync(join(out, path), { recursive: true })
    write(
      path + "/index.html",
      '<html lang="' +
        lang +
        '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>' +
        esc(title) +
        '</title><link rel="canonical" href="https://zeabur.com' +
        path +
        '"><style>body{font:18px/1.65 system-ui;max-width:44rem;margin:3rem auto;padding:0 1rem;overflow-wrap:anywhere;color:#252331}aside{padding:1rem;background:#f1edff;border-left:4px solid #6536cf}a{color:#5921bd}img{max-width:100%}pre,table{display:block;overflow:auto}pre{padding:1rem;background:#f6f6fa}td,th{padding:.4rem;border-bottom:1px solid #ddd}</style></head><body><aside><a href="' +
        base +
        '">' +
        banner +
        "</a></aside><main>" +
        body +
        "</main></body></html>",
    )
  }
  for (const file of readdirSync(archive)) {
    const path = base + "/" + file.slice(0, -3)
    const md = move(read(join(archive, file))).replaceAll("](/blogs/", "](" + base + "/")
    const title = md.match(/^# (.+)$/m)?.[1] ?? file
    write(path + ".md", md)
    const html = marked.parse(md.replace(/^---\n.*?\n---\n/s, ""), { async: false })
    page(
      path,
      title,
      sanitize(html, {
        allowedTags: [...sanitize.defaults.allowedTags, "img"],
        allowedSchemes: ["http", "https", "mailto"],
        transformTags: {
          a: (_, attrs) =>
            /^(?:https:\/\/zeabur\.com)?\/(?:[^/]+\/)?(?:login|auth|templates\/[^/]+\/deploy)(?:[/?#]|$)/.test(
              attrs.href ?? "",
            )
              ? { tagName: "span", attribs: {} }
              : { tagName: "a", attribs: attrs },
        },
      }),
    )
    links.push('<li><a href="' + path + '">' + esc(title) + "</a></li>")
  }
  page(base, banner, "<h1>Zeabur</h1><ul>" + links.join("") + "</ul>")
  const blog = base.replace("/legacy", "/index.html")
  if (lang === "en" || lang.startsWith("zh-"))
    write(
      blog,
      read(join(out, blog)).replace("</h1>", '</h1><a href="' + base + '">' + banner + "</a>"),
    )
}

// Verify against the files that Cloudflare will serve, including all localized legacy URLs.
const route = router(manifest)
const files = new Set(readdirSync(out, { recursive: true, encoding: "utf8" }))
let count = 0
for (const file of [
  ...readdirSync("migration/sitemaps")
    .filter((f) => f !== "index.xml")
    .map((f) => "migration/sitemaps/" + f),
  out + "/sitemap-0.xml",
]) {
  for (const [, href] of read(file).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!href) continue
    count++
    const url = new URL(href)
    const result = route(url)
    if (file.startsWith(out) && (url.hostname !== "zeabur.com" || result.status !== 200))
      throw Error("Noncanonical " + href)
    if (result.status === 410) continue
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
console.log("Checked " + count + " sitemap URLs")
