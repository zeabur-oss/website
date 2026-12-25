import { createMarkdownProcessor } from "@astrojs/markdown-remark"
import type { CatalogData } from "../../scripts/sync-docs.ts"
import { readContent } from "../lib/content.ts"
import { localePrefix } from "../lib/urls.ts"

export const catalog = readContent<CatalogData>("catalog.json")

export type EntryKind = "templates" | "components"

/** The searchable list of every component and template. */
export const browseUrl = (locale: string) => `${localePrefix(locale)}/catalog/browse`

export const entryUrl = (locale: string, kind: EntryKind, id: string) =>
  `${localePrefix(locale)}/catalog/${kind}/${id}`

export const sourceUrl = (path: string) =>
  `https://github.com/${catalog.github}/blob/${catalog.ref}/${path}`

/** The newest passing run, which the list shows. */
export const lastTested = (tests: { date: string }[]) =>
  tests.reduce<string | undefined>((d, t) => (!d || t.date > d ? t.date : d), undefined)

/** The most memory any passing run used once ready, which is what to plan a server for. */
export function idleMemory(tests: { memoryMiB?: number }[]) {
  const measured = tests.flatMap((t) => t.memoryMiB ?? [])
  return measured.length ? Math.max(...measured) : undefined
}

export const formatMemory = (mib: number) =>
  mib < 1024 ? `${Math.max(10, Math.round(mib / 10) * 10)} MiB` : `${(mib / 1024).toFixed(1)} GiB`

/** CPU families the passing runs used, as a server's spec sheet names them. */
export const cpus = (tests: { platform: string }[]) =>
  (["amd64", "arm64"] as const).filter((arch) => tests.some((t) => t.platform.endsWith(`/${arch}`)))

/** A Kubernetes CPU quantity in cores: `250m` is 0.25. */
export const formatCpu = (quantity: string) =>
  quantity.endsWith("m") ? String(Number(quantity.slice(0, -1)) / 1000) : quantity

/** A Kubernetes memory quantity with its unit spelled out: `512Mi` is 512 MiB. */
export const formatBytes = (quantity: string) => {
  const [, value, unit = ""] = /^(\d+)([KMGT]i?)?$/.exec(quantity) ?? []
  return value === undefined ? quantity : `${value} ${unit}B`
}

/** Renders the Markdown of a README; code blocks stay plain so they follow the theme. */
export const markdown = createMarkdownProcessor({ syntaxHighlight: false })
