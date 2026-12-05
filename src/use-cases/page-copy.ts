import { docsUrl, markdownPath, siteOrigin } from "../lib/urls.ts"

/** What every use-case page has: its title, the hero and the social card take these. */
export type PageBase = {
  meta: { title: string; description: string }
  label: string
  title: string
  accent: string
  lead: string
}

/** The Markdown copy of a Zeabur docs page, for a prompt that asks an agent to read it. */
export const docsMarkdown = (locale: string, slug: string) =>
  siteOrigin + markdownPath(docsUrl(locale, "zeabur", slug))

/** The three-node demo. */
export type NodesCopy = {
  up: string
  down: string
  breakIt: string
  fixIt: string
  node: string
  /** The role under each node's name, for nodes 1 to 3. */
  roles: [string, string, string]
  /** Node 2's role while it is offline. */
  isolated: string
}
