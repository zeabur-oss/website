import type { MarkdownHeading } from "astro"
import { getCollection } from "astro:content"
import type { SiteNav } from "../../scripts/sync-docs.ts"
import { readContent } from "../lib/content.ts"

export type Card = {
  icon: string
  title: string
  href: string
  body?: string
  links?: { label: string; href: string }[]
}

const icons: Record<string, string> = {
  "get-started": "rocket",
  install: "download_2",
  upgrade: "arrow_up_circle",
  deploy: "upload_3",
  configure: "settings_6",
  cluster: "server",
  reference: "book_6",
  leave: "exit_door",
  "github-sign-in": "si:github",
  "google-sign-in": "si:google",
  clients: "plugin_2",
  "managing-users": "group",
  "provisioning-users": "group_3",
  architecture: "sitemap",
  conformance: "list_check",
  releases: "tag",
  operations: "tool",
  "release-installation": "download_2",
  "deploy-a-template": "rocket",
  "template-standards": "ruler",
}
const iconFor = (slug: string) => icons[slug] ?? icons[slug.split("/").at(0) ?? slug] ?? "document"

/**
 * A product's first docs page has cards: the pages of the smaller repositories or the sections of
 * Builder's single page above the text, Zeabur's sidebar groups after its two ways to start.
 */
export async function startCards(
  locale: string,
  repo: string,
  headings: MarkdownHeading[],
): Promise<{ cards: Card[]; after: boolean }> {
  const groups = readContent<SiteNav>("nav.json")[locale]?.[repo] ?? []
  const grouped = groups.flatMap((g) => {
    const [first] = g.items
    if (!g.label || !first) return []
    const links = g.items.slice(0, 4).map(({ label, href }) => ({ label, href }))
    return [{ icon: iconFor(first.slug), title: g.label, href: first.href, links }]
  })
  if (grouped.length > 0) return { cards: grouped, after: true }
  const items = groups.flatMap((g) => g.items).filter((i) => i.slug !== "index")
  if (items.length > 0) {
    const docs = await getCollection("docs")
    const description = (href: string) =>
      docs.find((d) => `/${d.id}`.toLowerCase() === href.toLowerCase())?.data.description
    const cards = items.map((i) => ({
      icon: iconFor(i.slug),
      title: i.label,
      href: i.href,
      body: description(i.href),
    }))
    return { cards, after: false }
  }
  const cards = headings
    .filter((h) => h.depth === 2)
    .map((h) => ({ icon: "hashtag", title: h.text, href: `#${h.slug}` }))
  return { cards, after: false }
}
