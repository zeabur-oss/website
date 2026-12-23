import { Marked } from "marked"
import { gfmHeadingId, getHeadingList } from "marked-gfm-heading-id"
import sanitize from "sanitize-html"
import { siteOrigin } from "../lib/urls.ts"
import posts from "../content/archive/posts.json"
import { stories } from "./stories.ts"

import { readFileSync } from "node:fs"
const marked = new Marked(gfmHeadingId())
const read = (p: string) => readFileSync(p, "utf8")
const prefix = (lang: string) => (lang === "en" ? "" : "/" + lang)
type Entry = {
  date: string
  slug: string
  title: string
  author?: string
  html?: string
  description?: string
  md?: string
}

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

export function archivePaths() {
  return Object.entries(stories).flatMap(([lang, copy]) => {
    const base = prefix(lang) + "/archive"
    const blog: Entry[] = Object.keys(posts).map((slug) => {
      const md = postMarkdown(lang, slug)
      const lead = md.match(/^(# .+)\r?\n\s*> ([^\n]+)(?=\r?\n\s*\r?\n)/m)
      const description = lead?.[2]?.trim()
      return {
        slug,
        ...postMetadata(lang, slug),
        description,
        md: lead ? md.replace(lead[0], () => lead[1] ?? "") : md,
        title: md.match(/^# (.+)$/m)?.[1] ?? slug,
      }
    })
    blog.sort((a, b) => b.date.localeCompare(a.date))
    const newsletters: Entry[] = JSON.parse(
      read("src/content/archive/newsletters/" + lang + ".json"),
    )
    const changes: Entry[] = JSON.parse(read("src/content/archive/changelogs/" + lang + ".json"))

    const groups = [
      { name: "Blog", id: "blog", entries: blog },
      { name: "Newsletter", id: "newsletter", entries: newsletters },
      { name: "Changelog", id: "changelog", entries: changes },
    ]
    const paths = groups.flatMap((group) =>
      group.entries.map((entry) => ({
        slug: group.id + "/" + entry.slug,
        article: {
          ...entry,
          body: archiveLinks(articleBody(entry), base),
          headings: entry.md
            ? getHeadingList()
                .filter((h) => h.id)
                .map(({ id, level, raw }) => ({ slug: id, depth: level, text: raw }))
            : [],
          section: group.id,
        },
      })),
    )
    return [{ slug: undefined, article: null }, { slug: "removed", article: null }, ...paths].map(
      ({ slug, article }) => ({
        params: { locale: prefix(lang).slice(1) || undefined, slug },
        props: { lang, copy, base, groups, article, removed: slug === "removed" },
      }),
    )
  })
}

function archiveLinks(text: string, base: string) {
  return text.replace(
    /(https:\/\/zeabur\.com|[("])(?:\/(?:zh-TW|zh-CN|en-US|ja-JP|es-ES|id-ID))?\/(blogs|changelogs)\/([\w-]+)/g,
    (_, start: string, section: string, slug: string) => {
      // The Flask tutorial names the CLI release as a blog post, but it was a changelog.
      const folder = section === "changelogs" || slug === "zeabur-cli" ? "changelog" : "blog"
      return (start.startsWith("https:") ? siteOrigin : start) + base + "/" + folder + "/" + slug
    },
  )
}

export function postMarkdown(lang: string, slug: string) {
  const md = read("src/content/archive/blog/" + lang + "/" + slug + ".md")
  return archiveLinks(md, prefix(lang) + "/archive")
}

type Post = { date: string; author?: string; localizedDates?: Record<string, string> }
export function postMetadata(lang: string, slug: string) {
  const entries: Record<string, Post> = posts
  const post = entries[slug]
  if (!post) throw Error("Unknown archived post " + slug)
  return { date: post.localizedDates?.[lang] ?? post.date, author: post.author || "Zeabur Team" }
}
