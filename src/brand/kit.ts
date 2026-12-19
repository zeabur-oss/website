// The brand kit, built from the design system's logo files and colour tokens. The Zeabur name, logo
// and mark are trademarks of Zeabur Inc., not covered by the Apache License.
import { renderAsync } from "@resvg/resvg-js"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { crc32 } from "node:zlib"

const require = createRequire(import.meta.url)
const designSystem = (path: string) => require.resolve(`@zeabur-oss/design-system/${path}`)
const vendor = (name: string) => readFileSync(designSystem(`vendor/zeabur/${name}`), "utf8")
const tokens = readFileSync(join(dirname(designSystem("tokens.css")), "src/tokens.css"), "utf8")

/** A colour token as `#RRGGBB`, written in tokens.css as a hex colour or an `r, g, b` triple. */
function token(name: string) {
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(tokens)?.[1]?.trim()
  if (value === undefined) throw new Error(`The design system has no token --${name}`)
  if (value.startsWith("#")) return value.toUpperCase()
  const hex = value.split(",").map((n) => Number(n).toString(16).padStart(2, "0"))
  return `#${hex.join("")}`.toUpperCase()
}

/** The logo's colours; `css` paints with the token itself. */
const colorTokens = [
  { id: "violet", token: "logo-violet", css: "var(--logo-violet)" },
  { id: "orangered", token: "logo-orangered", css: "var(--logo-orangered)" },
  { id: "markOrangered", token: "mark-orangered", css: "var(--mark-orangered)" },
  { id: "ink", token: "zGray-900", css: "rgb(var(--zGray-900))" },
  { id: "white", token: "white", css: "rgb(var(--white))" },
] as const
export type ColorId = (typeof colorTokens)[number]["id"]
export const colors = colorTokens.map((c) => ({ ...c, hex: token(c.token) }))

const ink = token("zGray-900")
const white = token("white")
/** The SVG with one fill swapped; fails the build if the design system's file no longer has it. */
function recolor(svg: string, from: string, to: string) {
  if (!svg.includes(`fill="${from}"`)) throw new Error(`The logo has no fill ${from}`)
  return svg.replaceAll(`fill="${from}"`, `fill="${to}"`)
}

// logo-with-text.svg has white text; logo.svg has ink text.
const logo = vendor("logo-with-text.svg")
const mark = vendor("logo.svg")

export const variants = [
  { id: "logo-light-bg", kind: "logo", bg: "light", svg: recolor(logo, "white", ink), png: 2048 },
  { id: "logo-dark-bg", kind: "logo", bg: "dark", svg: logo, png: 2048 },
  { id: "mark-light-bg", kind: "mark", bg: "light", svg: mark, png: 1024 },
  { id: "mark-dark-bg", kind: "mark", bg: "dark", svg: recolor(mark, ink, white), png: 1024 },
] as const
export type Variant = (typeof variants)[number]

export const fileName = (v: Variant, ext: "svg" | "png") => `zeabur-${v.id}.${ext}`
export const kitName = "zeabur-brand-kit.zip"
export const brandPath = (name: string) => `/brand/${name}`

async function png(v: Variant) {
  const image = await renderAsync(v.svg, {
    fitTo: { mode: "width", value: v.png },
    font: { loadSystemFonts: false },
  })
  return image.asPng()
}

/** Every file of the kit by name, the ZIP of the others last. */
export async function brandFiles() {
  const files = new Map<string, Uint8Array>()
  for (const v of variants) {
    files.set(fileName(v, "svg"), new TextEncoder().encode(v.svg))
    files.set(fileName(v, "png"), await png(v))
  }
  files.set(
    kitName,
    zip([...files].map(([name, data]) => ({ name: `zeabur-brand-kit/${name}`, data }))),
  )
  return files
}

/** A ZIP archive that stores its files uncompressed, dated 1980-01-01 so the build is reproducible. */
function zip(files: { name: string; data: Uint8Array }[]) {
  const dosDate = (0 << 9) | (1 << 5) | 1
  const parts: Uint8Array[] = []
  const central: Uint8Array[] = []
  let offset = 0
  for (const { name, data } of files) {
    const path = new TextEncoder().encode(name)
    const crc = crc32(data)
    const local = Buffer.alloc(30)
    local.writeUInt32LE(0x04034b50, 0)
    local.writeUInt16LE(20, 4)
    local.writeUInt16LE(dosDate, 12)
    local.writeUInt32LE(crc, 14)
    local.writeUInt32LE(data.length, 18)
    local.writeUInt32LE(data.length, 22)
    local.writeUInt16LE(path.length, 26)
    parts.push(local, path, data)
    const entry = Buffer.alloc(46)
    entry.writeUInt32LE(0x02014b50, 0)
    entry.writeUInt16LE(20, 4)
    entry.writeUInt16LE(20, 6)
    entry.writeUInt16LE(dosDate, 14)
    entry.writeUInt32LE(crc, 16)
    entry.writeUInt32LE(data.length, 20)
    entry.writeUInt32LE(data.length, 24)
    entry.writeUInt16LE(path.length, 28)
    entry.writeUInt32LE(offset, 42)
    central.push(entry, path)
    offset += local.length + path.length + data.length
  }
  const size = central.reduce((sum, part) => sum + part.length, 0)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0)
  end.writeUInt16LE(files.length, 8)
  end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(size, 12)
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...parts, ...central, end])
}
