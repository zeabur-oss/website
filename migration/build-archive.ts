import { marked } from "marked"
import sanitize from "sanitize-html"
import { stories } from "./stories.ts"

import { readFileSync } from "node:fs"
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
        article: { ...entry, body: articleBody(entry), section: group.id },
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

export function postMarkdown(lang: string, slug: string) {
  const base = prefix(lang) + "/archive"
  return (
    read("migration/archive/" + lang + "/" + slug + ".md")
      // The Flask tutorial names the CLI release as a blog post, but it was a changelog.
      .replaceAll(
        "https://zeabur.com/blogs/zeabur-cli",
        "https://zeabur.com" + base + "/changelog/zeabur-cli",
      )
      .replaceAll("https://oss.zeabur.com", "https://zeabur.com")
      .replaceAll("https://zeabur.com/blogs/", "https://zeabur.com/archive/blog/")
      .replaceAll("](/blogs/", "](" + base + "/blog/")
  )
}
