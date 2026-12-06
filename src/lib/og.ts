// Social images, in the style of the home page's first screen: a heavy heading on paper with its key
// phrase in violet. The card breaks the lines itself, from the fonts' own advance widths, so a title
// never overflows and Chinese breaks only between words. satori draws the text as outlines and resvg
// makes the PNG.
import { group } from "./capture.ts"
import { renderAsync } from "@resvg/resvg-js"
import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { brotliDecompressSync } from "node:zlib"
import satori from "satori"
import { chrome } from "./chrome.ts"
import { iconBody } from "./icons.ts"
import { OG_HEIGHT, OG_WIDTH } from "./seo.ts"
import { localeInfo, type SiteLocale } from "./urls.ts"

/** A part of the heading. `\n` breaks the line; an accent part is set in violet. */
export type TitlePart = { text: string; accent?: boolean }

/** A drawing beside the heading, in the style of the scenes on the site's pages. */
export type Scene =
  /** A screenshot of the product, as a PNG data URI, on a tilted card. */
  | { kind: "shot"; src: string; width: number; height: number }
  /** An agent connected to what it changes, as on the home page: a box with a title and items. */
  | { kind: "agent"; wire?: string; icon: string; title: string; items: string[] }
  /** Apps a person can pick, as tiles with their names. */
  | { kind: "apps"; apps: string[] }
  /** The steps of a product page's pipeline, top to bottom. */
  | { kind: "steps"; steps: { icon: string; name: string; sub?: string }[] }
  /** Three nodes; a node that is down hands its services to the others. */
  | {
      kind: "nodes"
      nodes: { name: string; role: string; services: string[]; moved: string[]; down?: boolean }[]
    }

export interface OgCard {
  locale: SiteLocale
  title: string | TitlePart[]
  scene?: Scene
  /** The lead under the heading. Only the whole sentences that fit are shown. */
  sub?: string
  /** Where the page sits on the site, at the top right: "Docs", a post's date. */
  label?: string
}

const require = createRequire(import.meta.url)

// The site's tokens in the light theme (src/styles/site.css): paper, ink, muted, faint, violet.
const paper = "rgb(245, 244, 245)"
const ink = "rgb(15, 14, 17)"
const muted = "rgb(101, 97, 107)"
const faint = "rgb(126, 122, 133)"
const violet = "rgb(99, 0, 255)"

type Weight = 400 | 800
type Face = { family: string; file: string; ranges: [number, number][] }

/** `U+0131` or `U+0000-00FF`. */
function unicodeRange(range: string): [number, number] {
  const match = /^U\+([0-9a-f]+)(?:-([0-9a-f]+))?$/i.exec(range.trim())
  if (!match) throw new Error(`unicode-range ${range}`)
  const from = parseInt(group(match), 16)
  return [from, match[2] === undefined ? from : parseInt(match[2], 16)]
}

const covers = (face: Face, code: number) => face.ranges.some(([a, b]) => code >= a && code <= b)

const lineSeedCss = join(process.cwd(), "src/fonts/line-seed/line-seed.css")
const faceCache = new Map<string, Promise<Face[]>>()

/** Which fonts a card uses: zh-TW, zh-CN, or English. */
type Script = "tc" | "sc" | "en"

/**
 * The slices of LINE Seed at one weight, as the site loads them: LINE Seed TW for zh-TW; only its
 * Latin (LINE Seed) for English and zh-CN. zh-CN Han comes from Noto Sans SC, and the Han of an
 * English card from LINE Seed TW.
 */
function faces(han: Script, weight: Weight): Promise<Face[]> {
  const key = `${han}:${weight}`
  const cached = faceCache.get(key)
  if (cached) return cached
  const families =
    han === "tc" ? ["LINE Seed TW"] : han === "sc" ? ["LINE Seed"] : ["LINE Seed", "LINE Seed TW"]
  const read = Promise.all([
    readFile(lineSeedCss, "utf8").then((text) =>
      [
        ...text.matchAll(
          /font-family:"([^"]+)";font-weight:(\d+);[^}]*?url\("\.\/([^"]+)"\)[^}]*?unicode-range:([^}]+)\}/g,
        ),
      ]
        .filter((m) => families.includes(group(m)) && m[2] === String(weight))
        .sort((a, b) => families.indexOf(group(a)) - families.indexOf(group(b)))
        .map((m) => ({
          family: `ls-${group(m, 3).replace(".woff2", "")}`,
          file: join(dirname(lineSeedCss), group(m, 3)),
          ranges: group(m, 4).split(",").map(unicodeRange),
        })),
    ),
    han === "sc" ? notoSc(weight) : Promise.resolve([]),
  ]).then(([line, noto]) => [...line, ...noto])
  faceCache.set(key, read)
  return read
}

/** Noto Sans SC from fontsource, for the Han of zh-CN cards. */
async function notoSc(weight: Weight): Promise<Face[]> {
  // Noto Sans SC at 800 looks lighter than LINE Seed at 800; 900 matches it.
  const css = require.resolve(`@fontsource/noto-sans-sc/${weight === 800 ? 900 : weight}.css`)
  const text = await readFile(css, "utf8")
  return [
    ...text.matchAll(
      /url\(\.\/(files\/[^)]+\.woff)\) format\('woff'\);\s*unicode-range: ([^;]+);/g,
    ),
  ].map((m) => ({
    family: group(m)
      .replace("files/", "")
      .replace(/-normal\.woff$/, ""),
    file: join(dirname(css), group(m)),
    ranges: group(m, 2).split(",").map(unicodeRange),
  }))
}

/** The code points of `text`. */
function codePoints(text: string): number[] {
  return [...text].map((c) => c.codePointAt(0) ?? 0)
}

/** The faces `text` needs, first match per character, in the order they are listed. */
async function facesFor(text: string, han: Script, weight: Weight) {
  const all = await faces(han, weight)
  const needed = new Set<Face>()
  for (const code of new Set(codePoints(text))) {
    const face = all.find((f) => covers(f, code))
    if (face) needed.add(face)
  }
  return all.filter((f) => needed.has(f))
}

type Metrics = { unitsPerEm: number; advance: Map<number, number> }
const metricsCache = new Map<string, Promise<Metrics>>()

/** The advance width of every character in a WOFF2 font, from its cmap and hmtx. */
function woff2Metrics(file: string): Promise<Metrics> {
  const cached = metricsCache.get(file)
  if (cached) return cached
  const read = readFile(file).then((data) => {
    const numTables = data.readUInt16BE(12)
    const compressedSize = data.readUInt32BE(20)
    let at = 48
    const base128 = () => {
      let value = 0
      for (let i = 0; i < 5; i++) {
        const byte = data.readUInt8(at++)
        value = value * 128 + (byte & 0x7f)
        if ((byte & 0x80) === 0) return value
      }
      throw new Error(`${file}: bad UIntBase128`)
    }
    // Known tag indices from the WOFF2 specification: cmap, head, hhea, hmtx, glyf, loca.
    const known: Record<number, string> = {
      0: "cmap",
      1: "head",
      2: "hhea",
      3: "hmtx",
      10: "glyf",
      11: "loca",
    }
    const tables = new Map<string, { offset: number; transformed: boolean }>()
    let offset = 0
    for (let i = 0; i < numTables; i++) {
      const flags = data.readUInt8(at++)
      const index = flags & 0x3f
      let tag = known[index] ?? `#${index}`
      if (index === 63) {
        tag = data.toString("latin1", at, at + 4)
        at += 4
      }
      const version = flags >> 6
      const length = base128()
      const glyfOrLoca = tag === "glyf" || tag === "loca"
      const transformed = glyfOrLoca ? version === 0 : version !== 0
      const stored = transformed ? base128() : length
      tables.set(tag, { offset, transformed })
      offset += stored
    }
    const stream = brotliDecompressSync(data.subarray(at, at + compressedSize))
    const table = (tag: string) => {
      const t = tables.get(tag)
      if (!t) throw new Error(`${file}: no ${tag}`)
      return t
    }
    const unitsPerEm = stream.readUInt16BE(table("head").offset + 18)
    const numberOfHMetrics = stream.readUInt16BE(table("hhea").offset + 34)
    const hmtx = table("hmtx")
    // A transformed hmtx starts with a flags byte; the advances come first either way.
    const advances = hmtx.offset + (hmtx.transformed ? 1 : 0)
    const width = (glyph: number) =>
      stream.readUInt16BE(
        advances + Math.min(glyph, numberOfHMetrics - 1) * (hmtx.transformed ? 2 : 4),
      )
    const advance = new Map<number, number>()
    const cmap = table("cmap").offset
    for (let i = 0; i < stream.readUInt16BE(cmap + 2); i++) {
      const sub = cmap + stream.readUInt32BE(cmap + 4 + i * 8 + 4)
      const format = stream.readUInt16BE(sub)
      if (format === 4) {
        const segs = stream.readUInt16BE(sub + 6) / 2
        const ends = sub + 14
        const starts = ends + segs * 2 + 2
        const deltas = starts + segs * 2
        const rangeOffsets = deltas + segs * 2
        for (let s = 0; s < segs; s++) {
          const end = stream.readUInt16BE(ends + s * 2)
          const start = stream.readUInt16BE(starts + s * 2)
          const delta = stream.readInt16BE(deltas + s * 2)
          const rangeOffset = stream.readUInt16BE(rangeOffsets + s * 2)
          for (let c = start; c <= end && c !== 0xffff; c++) {
            let glyph: number
            if (rangeOffset === 0) glyph = (c + delta) & 0xffff
            else {
              glyph = stream.readUInt16BE(rangeOffsets + s * 2 + rangeOffset + (c - start) * 2)
              if (glyph !== 0) glyph = (glyph + delta) & 0xffff
            }
            if (glyph !== 0) advance.set(c, width(glyph))
          }
        }
      } else if (format === 12) {
        const groups = stream.readUInt32BE(sub + 12)
        for (let g = 0; g < groups; g++) {
          const start = stream.readUInt32BE(sub + 16 + g * 12)
          const end = stream.readUInt32BE(sub + 20 + g * 12)
          const glyph = stream.readUInt32BE(sub + 24 + g * 12)
          for (let c = start; c <= end; c++) advance.set(c, width(glyph + c - start))
        }
      }
    }
    return { unitsPerEm, advance }
  })
  metricsCache.set(file, read)
  return read
}

/** A run of text set in one size and weight, measured in pixels. */
type Style = { size: number; weight: Weight; tracking: number; han: Script }

async function measurer(text: string, style: Style) {
  const all = await faces(style.han, style.weight)
  const widths = new Map<number, number>()
  for (const code of new Set(codePoints(text))) {
    const face = all.find((f) => covers(f, code))
    // Noto Sans SC sets every Han character and full-width mark one em wide.
    let em = 1
    if (face?.file.endsWith(".woff2")) {
      const m = await woff2Metrics(face.file)
      em = (m.advance.get(code) ?? m.unitsPerEm) / m.unitsPerEm
    }
    widths.set(code, em)
  }
  return (run: string) =>
    codePoints(run).reduce((sum, c) => sum + (widths.get(c) ?? 1) + style.tracking, 0) * style.size
}

type Token = { text: string; accent: boolean }
type Line = Token[]

/** Where a line may break: between words, and in Chinese between the words HeadingText keeps. */
const segmenters = new Map<string, Intl.Segmenter>()
const latinWord = /^[^\s\p{Script=Han}、。，：；？！（）「」『』]+$/u

/**
 * The words of a piece of text. In Chinese, a word of one Han character stays with the word
 * before it, so 服务 + 器 never break apart; Latin runs such as v0.1.0 stay whole.
 */
function words(text: string, locale: SiteLocale): string[] {
  const han = localeInfo(locale).han
  if (han === null || !/\p{Script=Han}/u.test(text)) return text.split(/(?<= )/)
  let segmenter = segmenters.get(han)
  if (!segmenter) {
    segmenter = new Intl.Segmenter(han === "sc" ? "zh-CN" : "zh-TW", { granularity: "word" })
    segmenters.set(han, segmenter)
  }
  const out: string[] = []
  for (const { segment } of segmenter.segment(text)) {
    const last = out.at(-1)
    const single = /^\p{Script=Han}$/u.test(segment)
    if (last !== undefined && single && /\p{Script=Han}$/u.test(last))
      out[out.length - 1] += segment
    else if (last !== undefined && latinWord.test(last) && latinWord.test(segment))
      out[out.length - 1] += segment
    else if (segment === " " && last !== undefined) out[out.length - 1] += segment
    else out.push(segment)
  }
  return out
}

function tokens(parts: TitlePart[], locale: SiteLocale): Token[][] {
  const paragraphs: Token[][] = [[]]
  for (const part of parts) {
    part.text.split("\n").forEach((piece, i) => {
      if (i > 0) paragraphs.push([])
      const pieceWords = words(piece, locale)
      paragraphs
        .at(-1)
        ?.push(...pieceWords.filter(Boolean).map((text) => ({ text, accent: !!part.accent })))
    })
  }
  // An opening quote or bracket never ends a line and a closing one never starts one: each goes
  // with the word beside it.
  return paragraphs.map((p) =>
    p.reduce<Token[]>((out, t) => {
      const last = out.at(-1)
      const glue =
        /[「『“‘（(]$/u.test(last?.text ?? "") || /^[」』”’）)，、。．：；！？…%]/u.test(t.text)
      if (last && last.accent === t.accent && glue) last.text += t.text
      else out.push({ ...t })
      return out
    }, []),
  )
}

/** A paragraph cut after each clause: a comma, colon or full stop, the last one aside. */
function clauses(paragraph: Token[]): Token[][] {
  const out: Token[][] = [[]]
  paragraph.forEach((token, i) => {
    out.at(-1)?.push(token)
    if (i < paragraph.length - 1 && /(?:[，、：；。？！]|[,:;.?!] )$/u.test(token.text))
      out.push([])
  })
  return out
}

/** Greedy lines no wider than `width`; a trailing space does not count. */
function wrap(paragraph: Token[], width: number, measure: (s: string) => number): Line[] {
  const lines: Line[] = [[]]
  let used = 0
  for (const token of paragraph) {
    const line = lines.at(-1) ?? []
    const w = measure(token.text)
    const trimmed = measure(token.text.trimEnd())
    if (line.length > 0 && used + trimmed > width) {
      if (token.text.trim() === "") continue
      lines.push([token])
      used = w
    } else {
      line.push(token)
      used += w
    }
  }
  return lines
}

/** The fewest lines, then as even as `text-wrap: balance` makes them. */
function balance(paragraph: Token[], width: number, measure: (s: string) => number): Line[] {
  const lines = wrap(paragraph, width, measure)
  if (lines.length < 2) return lines
  let lo = 0
  let hi = width
  while (hi - lo > 2) {
    const mid = (lo + hi) / 2
    if (wrap(paragraph, mid, measure).length <= lines.length) hi = mid
    else lo = mid
  }
  return wrap(paragraph, hi, measure)
}

const lineWidth = (line: Line, measure: (s: string) => number) =>
  measure(
    line
      .map((t) => t.text)
      .join("")
      .trimEnd(),
  )

/** The sentences of `text`, each with the space after it. */
export function sentences(text: string): string[] {
  return text.match(/.+?(?:[。！？]+|[.!?]+(?=\s|$)|$)\s*/gsu) ?? []
}

type Node = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra = {}): Node => ({
  type,
  props: { style, children, ...extra },
})

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`

// The wordmark as the site's header shows it on paper.
const logo = readFile(
  require.resolve("@zeabur-oss/design-system/vendor/zeabur/logo-with-text.svg"),
  "utf8",
).then((svg) => svgUri(svg.replaceAll('fill="white"', `fill="${ink}"`)))

const width = OG_WIDTH
const height = OG_HEIGHT
const padX = 80
const padY = 64
const inner = width - padX * 2
// With a scene the heading takes the left part and the scene the rest.
const sceneWidth = 460
const sceneGap = 40
const topRow = 30
const gap = 56
const subSize = 28

export async function renderOg(card: OgCard): Promise<Buffer> {
  const { locale } = card
  const column = card.scene ? inner - sceneWidth - sceneGap : inner
  const han: Script = localeInfo(locale).han ?? "en"
  const zh = localeInfo(locale).han !== null
  const parts = typeof card.title === "string" ? [{ text: card.title }] : card.title
  const titleText = parts.map((p) => p.text).join("")
  // A lead whose first sentence is the heading repeats it; only what follows is kept.
  const bare = (t: string) => t.replace(/[\s。！？.!?]+/gu, "")
  const leads = sentences(card.sub?.trim() ?? "")
  if (leads.length > 1 && bare(leads[0] ?? "") === bare(titleText)) leads.shift()
  const sub = leads.join("").trim()

  const titleStyle = (size: number): Style => ({
    size,
    weight: 800,
    tracking: zh ? (han === "tc" ? -0.02 : 0) : -0.04,
    han,
  })
  const subStyle: Style = { size: subSize, weight: 400, tracking: zh ? 0 : -0.015, han }
  const titleLeading = zh ? 1.25 : 1.16
  const subLeading = zh ? 1.7 : 1.5
  const room = height - padY * 2 - topRow - gap

  // The sub keeps two lines at most; it gives up sentences before the heading gives up size.
  const subMeasure = await measurer(sub, subStyle)
  const subLines = (text: string) =>
    tokens([{ text }], locale).flatMap((p) =>
      wrap(p, card.scene ? column : column * 0.86, subMeasure),
    )
  let subText = ""
  for (const s of sentences(sub)) {
    const next = subText + s
    if (subLines(next.trim()).length > 2) break
    subText = next
  }
  subText = subText.trim()
  const subHeight = subText ? subLines(subText).length * subSize * subLeading + 28 : 0

  const paragraphs = tokens(parts, locale)
  const most = Math.max(card.scene ? 4 : 3, paragraphs.length)
  /** The largest size, and its lines, at which `layout` fits the card. */
  const largest = async (
    layout: (p: Token[], m: (s: string) => number) => Line[],
    lineCount = most,
  ) => {
    for (let size = card.scene ? 88 : 104; size > 44; size -= 2) {
      const measure = await measurer(titleText, titleStyle(size))
      const lines = paragraphs.flatMap((p) => layout(p, measure))
      if (
        lines.length <= lineCount &&
        lines.length * size * titleLeading + subHeight <= room &&
        lines.every((l) => lineWidth(l, measure) <= column)
      )
        return { size, lines }
    }
    const measure = await measurer(titleText, titleStyle(44))
    return { size: 44, lines: paragraphs.flatMap((p) => layout(p, measure)) }
  }
  // A line ends after a comma or colon where it can, as the headings on the site do, and fewer
  // lines read better; each is worth some of the size.
  const layouts = [
    (p: Token[], m: (s: string) => number) => clauses(p).flatMap((c) => balance(c, column, m)),
    (p: Token[], m: (s: string) => number) => balance(p, column, m),
  ]
  const candidates = []
  for (const [i, layout] of layouts.entries())
    for (let n = paragraphs.length; n <= most; n++) {
      const c = await largest(layout, n)
      candidates.push({
        ...c,
        score: c.size * (i === 0 ? 1.12 : 1) * 1.06 ** (most - c.lines.length),
      })
    }
  const { size, lines } = candidates.reduce((a, b) => (b.score > a.score ? b : a))
  const tracking = titleStyle(size).tracking

  const label = card.label ?? ""
  const brand = chrome[locale].nav.openSource
  const words = card.scene ? sceneWords(card.scene) : { bold: "", plain: "" }
  const [heavy, regular] = await Promise.all([
    facesFor(`${titleText}${words.bold}`, han, 800),
    facesFor(`${subText}${label}${brand}${words.plain}`, han, 400),
  ])
  const fonts = await Promise.all(
    [
      { f: { family: "DM Mono", file: mono, ranges: [] }, weight: 400 as const },
      ...heavy.map((f) => ({ f, weight: 800 as const })),
      ...regular.map((f) => ({ f, weight: 400 as const })),
    ].map(async ({ f, weight }) => ({
      name: f.family,
      data: await readFile(f.file),
      weight,
      style: "normal" as const,
    })),
  )
  const family = (list: Face[]) => list.map((f) => f.family).join(", ")

  const small = { fontSize: 22, color: faint, fontFamily: family(regular), fontWeight: 400 }
  const tree = h(
    "div",
    { width, height, display: "flex", position: "relative", background: paper },
    [
      h(
        "div",
        {
          // satori sizes a box without its padding, so the column is placed and sized directly.
          position: "absolute",
          left: padX,
          top: padY,
          width: inner,
          height: height - padY * 2,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
        [
          h(
            "div",
            {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: topRow,
            },
            [
              h("div", { display: "flex", alignItems: "center", gap: 14 }, [
                h("img", {}, undefined, {
                  src: await logo,
                  width: Math.round((topRow * 563) / 107),
                  height: topRow,
                }),
                h("div", { ...small, marginTop: 2 }, brand),
              ]),
              h("div", { ...small, marginTop: 2 }, label),
            ],
          ),
          h("div", { display: "flex", flexDirection: "column", width: column }, [
            ...lines.map((line) =>
              h(
                "div",
                {
                  display: "flex",
                  whiteSpace: "pre",
                  fontFamily: family(heavy),
                  fontWeight: 800,
                  fontSize: size,
                  lineHeight: titleLeading,
                  letterSpacing: `${tracking}em`,
                  color: ink,
                },
                mergeRuns(line).map((run) =>
                  h("span", { color: run.accent ? violet : ink }, run.text),
                ),
              ),
            ),
            ...(subText
              ? [
                  h(
                    "div",
                    { display: "flex", flexDirection: "column", marginTop: 28 },
                    subLines(subText).map((line) =>
                      h(
                        "div",
                        {
                          display: "flex",
                          whiteSpace: "pre",
                          fontFamily: family(regular),
                          fontSize: subSize,
                          lineHeight: subLeading,
                          letterSpacing: `${subStyle.tracking}em`,
                          color: muted,
                        },
                        line
                          .map((t) => t.text)
                          .join("")
                          .trimEnd(),
                      ),
                    ),
                  ),
                ]
              : []),
          ]),
        ],
      ),
      ...(card.scene
        ? [
            h(
              "div",
              {
                position: "absolute",
                left: padX + column + sceneGap,
                top: padY + topRow + 24,
                width: sceneWidth,
                height: height - padY * 2 - topRow - 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              },
              sceneNode(card.scene, { bold: family(heavy), plain: family(regular) }),
            ),
          ]
        : []),
    ],
  )
  const svg = await satori(tree as Parameters<typeof satori>[0], { width, height, fonts })
  // satori has already turned the text into paths, so resvg needs no fonts; scanning the system's
  // takes it about 400ms per card.
  const png = await renderAsync(svg, {
    fitTo: { mode: "width", value: width },
    font: { loadSystemFonts: false },
  })
  return png.asPng()
}

/** Neighbouring tokens of one colour as one run, without the line's trailing space. */
function mergeRuns(line: Line): Token[] {
  const runs: Token[] = []
  for (const t of line) {
    const last = runs.at(-1)
    if (last && last.accent === t.accent) last.text += t.text
    else runs.push({ ...t })
  }
  const last = runs.at(-1)
  if (last) last.text = last.text.trimEnd()
  return runs
}

const mono = require.resolve("@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff")
const orange = "#ee430e"
const card_ = "#ffffff"
const line = "rgb(221, 220, 224)"
const soft = "rgb(234, 233, 236)"
const shadow = "0 18px 32px -18px rgba(0, 0, 0, 0.35)"

/** The text a scene sets in each weight, for the fonts it needs. */
function sceneWords(scene: Scene) {
  switch (scene.kind) {
    case "shot":
      return { bold: "", plain: "" }
    case "agent":
      return { bold: scene.title, plain: scene.wire ?? "" }
    case "apps":
      return { bold: scene.apps.join(""), plain: "" }
    case "steps":
      return { bold: scene.steps.map((s) => s.name).join(""), plain: "" }
    case "nodes":
      return {
        bold: scene.nodes.map((n) => n.name).join(""),
        plain: scene.nodes.map((n) => n.role).join(""),
      }
  }
}

const icon = (name: string, color: string, px: number, weight: "line" | "fill" = "line") =>
  h("img", { flexShrink: 0 }, undefined, {
    src: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" color="${color}">${iconBody(name, weight)}</svg>`,
    ),
    width: px,
    height: px,
  })

const chip = (text: string, accent = false, dashed = false) =>
  h(
    "div",
    {
      display: "flex",
      padding: "3px 12px",
      borderRadius: 10,
      background: dashed ? "transparent" : soft,
      border: dashed ? `2px dashed ${violet}` : "none",
      fontFamily: "DM Mono",
      fontSize: 22,
      color: accent || dashed ? violet : ink,
      whiteSpace: "pre",
    },
    text,
  )

const box = (rotate: number, children: Node[], extra: Record<string, unknown> = {}) =>
  h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "18px 22px",
      borderRadius: 22,
      background: card_,
      border: `1px solid ${line}`,
      boxShadow: shadow,
      transform: `rotate(${rotate}deg)`,
      ...extra,
    },
    children,
  )

/** A scene drawn as on the site: white boxes, a little tilted, on paper. */
function sceneNode(scene: Scene, font: { bold: string; plain: string }): Node[] {
  const name = (text: string, color = ink, size = 28) =>
    h(
      "div",
      { fontFamily: font.bold, fontWeight: 800, fontSize: size, color, whiteSpace: "pre" },
      text,
    )
  const row = (children: Node[]) =>
    h("div", { display: "flex", alignItems: "center", gap: 12 }, children)
  switch (scene.kind) {
    case "shot":
      return [
        box(
          2,
          [
            h("img", {}, undefined, {
              src: scene.src,
              width: sceneWidth,
              height: Math.round((sceneWidth * scene.height) / scene.width),
            }),
          ],
          { padding: 0, overflow: "hidden", width: sceneWidth },
        ),
      ]
    case "agent":
      // The agent on top, a dashed wire down, then what it changes.
      return [
        h(
          "div",
          {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 92,
            height: 92,
            marginLeft: 40,
            borderRadius: 26,
            background: orange,
            boxShadow: shadow,
            transform: "rotate(-8deg)",
          },
          icon("asterisk", "#ffffff", 50, "fill"),
        ),
        h("div", { display: "flex", alignItems: "center", height: 96, marginLeft: 84 }, [
          h("div", { height: 96, borderLeft: `3px dashed ${line}` }),
          ...(scene.wire
            ? [
                h(
                  "div",
                  {
                    display: "flex",
                    marginLeft: 18,
                    padding: "3px 14px",
                    borderRadius: 999,
                    background: "rgb(25, 24, 27)",
                    color: "#ffffff",
                    fontFamily: font.plain,
                    fontSize: 22,
                    transform: "rotate(-6deg)",
                  },
                  scene.wire,
                ),
              ]
            : []),
        ]),
        box(
          2,
          [
            row([icon(scene.icon, ink, 30), name(scene.title)]),
            ...scene.items.map((item) => h("div", { display: "flex" }, [chip(item)])),
            h(
              "div",
              {
                position: "absolute",
                top: -18,
                right: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 50,
                height: 50,
                borderRadius: 999,
                background: "#2bc46b",
                transform: "rotate(8deg)",
              },
              icon("check", "#ffffff", 30),
            ),
          ],
          { position: "relative", width: 400, marginLeft: 20 },
        ),
      ]
    case "apps": {
      // Two columns, a little tilted each way.
      const tilt = [-3, 2, 2, -2, -2, 3]
      const tile = (app: string, i: number) =>
        box(tilt[i % tilt.length] ?? 0, [name(app, ink, 22)], {
          width: (sceneWidth - 24) / 2,
          padding: "18px 18px",
        })
      const rows: Node[] = []
      for (let i = 0; i < scene.apps.length; i += 2)
        rows.push(
          h(
            "div",
            { display: "flex", gap: 24 },
            scene.apps.slice(i, i + 2).map((app, j) => tile(app, i + j)),
          ),
        )
      return [h("div", { display: "flex", flexDirection: "column", gap: 22 }, rows)]
    }
    case "steps": {
      const tilt = [-3, 2, -2]
      const out: Node[] = []
      scene.steps.forEach((step, i) => {
        if (i > 0)
          out.push(h("div", { height: 34, marginLeft: 60, borderLeft: `3px dashed ${line}` }))
        out.push(
          box(
            tilt[i % tilt.length] ?? 0,
            [
              row([
                icon(step.icon, i === scene.steps.length - 1 ? violet : ink, 30),
                name(step.name),
              ]),
              ...(step.sub ? [h("div", { display: "flex" }, [chip(step.sub)])] : []),
            ],
            { width: i % 2 ? 390 : 410, marginLeft: i % 2 ? 30 : 0 },
          ),
        )
      })
      return out
    }
    case "nodes": {
      const tilt = [-3, 2, -2]
      return scene.nodes.map((node, i) =>
        box(
          tilt[i] ?? 0,
          [
            row([
              icon(
                node.down ? "forbid_circle" : "server",
                node.down ? "#e5484d" : ink,
                28,
                node.down ? "fill" : "line",
              ),
              name(node.name, node.down ? faint : ink),
              h(
                "div",
                { fontFamily: font.plain, fontSize: 20, color: faint, whiteSpace: "pre" },
                node.role,
              ),
            ]),
            h("div", { display: "flex", gap: 8, minHeight: 34 }, [
              ...node.services.map((s) => chip(s)),
              ...node.moved.map((s) => chip(s, true, true)),
            ]),
          ],
          {
            marginTop: i ? 16 : 0,
            marginLeft: i === 1 ? 24 : 0,
            width: 400,
            opacity: node.down ? 0.6 : 1,
          },
        ),
      )
    }
  }
}
