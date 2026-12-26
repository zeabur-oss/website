import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { avifFileSize } from "../lib/avif.ts"

// Screenshots on the landing and the product pages, from the docs images sync-docs.ts copies to
// public/docs-assets/, and the widths they are shown at.

export type ShotImage = { src: string; width: number; height: number }

function image(repo: string, ...paths: string[]): ShotImage {
  for (const path of paths) {
    const src = `/docs-assets/${repo}/docs/${path}`
    const file = join(process.cwd(), "public", src)
    if (!existsSync(file)) continue
    const [width, height] = avifFileSize(file)
    return { src, width, height }
  }
  throw new Error(`${repo} has no docs/${paths.at(-1)}; run bun scripts/sync-docs.ts`)
}

/** A screenshot from Zeabur's docs, in `locale` or else in English. */
export const shot = (locale: string, id: string) =>
  image("zeabur", `${locale}/images/shots/${id}.avif`, `images/shots/${id}.avif`)

/** Zeabur Identity's sign-in pages, from its docs. */
export const identityShot = (name: string, theme: "light" | "dark" = "light") =>
  image("identity", `images/${name}-${theme}.avif`)

/** A screen of Zeatend's terminal interface, 80 × 24, from its docs. */
function zeatendScreen(locale: string, name: string): ShotImage {
  const src = `/docs-assets/zeatend/docs/screens/80x24/${locale.replace("-", "_")}-${name}.svg`
  const svg = readFileSync(join(process.cwd(), "public", src), "utf8")
  const size = /<svg[^>]* width="(\d+)" height="(\d+)"/.exec(svg)
  if (!size) throw new Error(`${src}: no width and height`)
  return { src, width: Number(size[1]), height: Number(size[2]) }
}

// The container is 1440px wide at most, with 16px or 40px gutters and 24px between grid columns.
export const sizes = {
  full: "(min-width: 1440px) 1360px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)",
  wide: "(min-width: 1440px) 899px, (min-width: 1024px) calc(66.7vw - 61px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)",
  half: "(min-width: 1440px) 668px, (min-width: 768px) calc(50vw - 52px), calc(100vw - 32px)",
}

/** A screen of Zeabur Desktop's own window, from Zeabur's docs. */
const desktopShot = (locale: string, name: string) =>
  image(
    "zeabur",
    `${locale}/images/desktop/desktop-${name}-light.avif`,
    `images/desktop/desktop-${name}-light.avif`,
  )

/** A screenshot by id: `zeatend:<screen>`, `identity:<page>`, `desktop:<screen>` or a shot from Zeabur's docs. */
export function anyShot(locale: string, id: string): ShotImage {
  const [from, name] = id.split(":")
  if (name === undefined) return shot(locale, id)
  if (from === "zeatend") return zeatendScreen(locale, name)
  if (from === "identity") return identityShot(name)
  if (from === "desktop") return desktopShot(locale, name)
  throw new Error(`unknown screenshot source in ${id}`)
}

/** The part of a screenshot that a case shows, in CSS pixels of the screenshot. */
export const caseCrops: Partial<Record<string, { x: number; y: number; w: number; h: number }>> = {
  "service-networking": { x: 136, y: 180, w: 992, h: 414 },
  database: { x: 96, y: 472, w: 1072, h: 410 },
  diagnosis: { x: 136, y: 184, w: 992, h: 436 },
  "service-problem": { x: 136, y: 184, w: 992, h: 436 },
  cluster: { x: 40, y: 168, w: 1184, h: 426 },
  "project-services": { x: 40, y: 556, w: 850, h: 428 },
  "service-compute": { x: 0, y: 0, w: 1008, h: 472 },
  "cluster-nodes": { x: 0, y: 46, w: 1200, h: 520 },
}
