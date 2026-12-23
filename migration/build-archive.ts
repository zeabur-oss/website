import { Marked } from "marked"
import { gfmHeadingId } from "marked-gfm-heading-id"
import sanitize from "sanitize-html"
import { stories } from "./stories.ts"

import { readFileSync } from "node:fs"
const marked = new Marked(gfmHeadingId())
const read = (p: string) => readFileSync(p, "utf8")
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

export function archivePaths() {
  if (process.env.BUILD_APEX !== "true") return []
  const posts: Record<string, string> = JSON.parse(read("migration/post-dates.json"))
  return Object.entries(stories).flatMap(([lang, copy]) => {
    const base = prefix(lang) + "/archive"
    const blog = Object.entries(posts).map(([slug, date]) => {
      const md = postMarkdown(lang, slug)
      return { slug, date, md, title: md.match(/^# (.+)$/m)?.[1] ?? slug }
    })
    const changes: Entry[] = JSON.parse(read("migration/changelogs/" + lang + ".json"))

    const groups = [
      { name: "Blog", id: "blog", entries: blog },
      { name: "Changelog", id: "changelog", entries: changes },
    ]
    const paths = groups.flatMap((group) =>
      group.entries.map((entry) => ({
        slug: group.id + "/" + entry.slug,
        article: { ...entry, body: archiveLinks(articleBody(entry), base), section: group.id },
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
      return start + base + "/" + folder + "/" + slug
    },
  )
}

export function postMarkdown(lang: string, slug: string) {
  const md = read("migration/archive/" + lang + "/" + slug + ".md")
  return archiveLinks(
    md.replaceAll("https://oss.zeabur.com", "https://zeabur.com"),
    prefix(lang) + "/archive",
  )
}
