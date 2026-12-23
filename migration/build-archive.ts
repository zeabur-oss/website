import { cpSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { join } from "node:path"
import { marked } from "marked"
import sanitize from "sanitize-html"
import { stories, photos } from "./stories.ts"

const read = (p: string) => readFileSync(p, "utf8")
const esc = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
const prefix = (lang: string) => (lang === "en" ? "" : "/" + lang)
type Entry = { date: string; slug: string; title: string; html?: string; md?: string }

function articleBody(entry: Entry) {
  const raw =
    entry.html ??
    marked.parse((entry.md ?? "").replace(/^---\n.*?\n---\n/s, "").replace(/^# .+$/m, ""), {
      async: false,
    })
  return sanitize(raw, {
    allowedTags: [...sanitize.defaults.allowedTags, "img"],
    allowedAttributes: { ...sanitize.defaults.allowedAttributes, "*": ["id"] },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: (_, attrs) =>
        /^(?:https:\/\/zeabur\.com)?\/(?:[^/]+\/)?(?:login|auth|templates\/[^/]+\/deploy)(?:[/?#]|$)/.test(
          attrs.href ?? "",
        )
          ? { tagName: "span", attribs: {} }
          : { tagName: "a", attribs: attrs },
    },
  })
}

export function buildArchive(out: string) {
  cpSync("migration/images", join(out, "images"), { recursive: true })
  cpSync("migration/photos", join(out, "archive/photos"), { recursive: true })
  cpSync("migration/memorial.css", join(out, "archive/style.css"))
  const posts = [
    ...read("migration/sitemaps/blogs.xml").matchAll(
      /zeabur\.com\/blogs\/([^<]+)<\/loc><lastmod>([^<]+)/g,
    ),
  ]
  for (const [lang, copy] of Object.entries(stories)) {
    const base = prefix(lang) + "/archive"
    const home = lang.startsWith("zh-") ? prefix(lang) : "/"
    function page(path: string, title: string, body: string) {
      const folder = join(out, path)
      mkdirSync(folder, { recursive: true })
      writeFileSync(
        join(folder, "index.html"),
        `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(title)} · Zeabur</title>
<link rel="canonical" href="https://zeabur.com${path}"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/archive/style.css"></head>
<body><header><a href="${home}"><img src="/favicon.svg" width="24" height="24" alt=""> Zeabur OSS ↗</a>
${
  path === base
    ? `<details class="languages"><summary>${copy.language}</summary><nav>${Object.entries(stories)
        .map(([id, c]) => `<a href="${prefix(id)}/archive" lang="${id}">${c.language}</a>`)
        .join("")}</nav></details>`
    : `<a href="${base}">2022 — 2026</a>`
}</header>
<main>${body}</main><footer>${copy.note}</footer></body></html>`,
      )
    }
    function collection(name: string, entries: Entry[]) {
      const id = name.toLowerCase()
      const groups = new Map<string, string[]>()
      for (const entry of entries) {
        const { slug, date, title } = entry
        const path = base + "/" + id + "/" + slug
        const anchor = id + "-" + slug
        const year = date.slice(0, 4)
        const rows = groups.get(year) ?? []
        rows.push(
          `<li id="${anchor}"><a href="${path}"><time datetime="${date}">${date.slice(5)}</time><span>${esc(title)}</span></a></li>`,
        )
        groups.set(year, rows)
        page(
          path,
          title,
          `<article><a href="${base}#${anchor}">← Archive / ${name}</a><p class="note">${copy.note}</p><time>${date}</time><h1>${esc(title)}</h1>${articleBody(entry)}</article>`,
        )
        if (entry.md) writeFileSync(join(out, path + ".md"), entry.md)
      }
      return `<section id="${id}"><h3>${name} <small>${entries.length}</small></h3>${[...groups].map(([year, rows]) => `<details><summary>${year} <small>${rows.length}</small></summary><ul>${rows.join("")}</ul></details>`).join("")}</section>`
    }
    const blog = posts.map(([, slug = "", date = ""]) => {
      const md = read("migration/archive/" + lang + "/" + slug + ".md")
        // The Flask tutorial names the CLI release as a blog post, but it was a changelog.
        .replaceAll(
          "https://zeabur.com/blogs/zeabur-cli",
          "https://zeabur.com" + base + "/changelog/zeabur-cli",
        )
        .replaceAll("https://oss.zeabur.com", "https://zeabur.com")
        .replaceAll("https://zeabur.com/blogs/", "https://zeabur.com/archive/blog/")
        .replaceAll("](/blogs/", "](" + base + "/blog/")
      return { slug, date, md, title: md.match(/^# (.+)$/m)?.[1] ?? slug }
    })
    const changes: Entry[] = JSON.parse(read("migration/changelogs/" + lang + ".json"))
    const timeline = copy.years
      .map(
        (story, i) => `<input type="radio" name="year" id="y${i}" ${i === 0 ? "checked" : ""}>
 <label for="y${i}">${2022 + i}</label><figure><figcaption>${story}</figcaption><a href="/archive/photos/${photos[i]}.webp"><img src="/archive/photos/${photos[i]}.webp" alt="Zeabur ${2022 + i}" width="1440" height="900"></a></figure>`,
      )
      .join("")
    page(
      base,
      "2022 — 2026",
      `<h1 class="title">Zeabur <span>2022 — 2026</span></h1><p class="thanks">${copy.thanks}</p>
 <h2>Timeline</h2><div class="timeline">${timeline}</div>
 <h2>Archive</h2><div class="lists">${collection("Blog", blog)}${collection("Changelog", changes)}</div>`,
    )
    if (lang === "en" || lang.startsWith("zh-")) {
      const file = join(out, prefix(lang), "blog/index.html")
      writeFileSync(
        file,
        read(file).replace("</h1>", `</h1><a href="${base}">Zeabur 2022 — 2026 ↗</a>`),
      )
    }
  }
}
