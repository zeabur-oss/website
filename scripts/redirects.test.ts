// Reads the built site (bun run build first).
import { expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { discordInvite, localePrefix, locales } from "../src/lib/urls.ts"

const dist = join(import.meta.dir, "..", "dist")
const rows = readFileSync(join(dist, "_redirects"), "utf8")
  .trim()
  .split("\n")
  .map((line) => line.split(" ") as [from: string, to: string, status: string])

test("every redirect lands on a page in one hop", () => {
  const sources = new Set(rows.map(([from]) => from))
  const wrong = rows.filter(([, to]) => {
    if (to.includes(":")) return false
    const [path = "", hash] = to.split("#")
    const file = join(dist, path, path.endsWith(".md") ? "" : "index.html")
    if (sources.has(path) || !existsSync(file)) return true
    return hash !== undefined && !readFileSync(file, "utf8").includes(`id="${hash}"`)
  })
  expect(wrong).toEqual([])
})

test("/dc goes to the Discord server for now, in every language", () => {
  for (const locale of locales)
    expect(rows).toContainEqual([`${localePrefix(locale)}/dc`, discordInvite, "307"])
})

test("Cloudflare accepts the number and the order of the redirects", () => {
  const dynamic = rows.map(([from]) => /[:*]/.test(from))
  expect(dynamic.filter((d) => !d).length).toBeLessThanOrEqual(2000)
  expect(dynamic.filter(Boolean).length).toBeLessThanOrEqual(100)
  expect(dynamic.slice(dynamic.indexOf(true))).not.toContain(false)
})

test("each language has a page for missing addresses", () => {
  for (const [path, title] of [
    ["404.html", "Page not found"],
    ["zh-TW/404.html", "找不到這個頁面"],
    ["zh-CN/404.html", "找不到这个页面"],
  ] as const)
    expect(readFileSync(join(dist, path), "utf8")).toContain(title)
})

test("plain text files are sent with their encoding", () => {
  const headers = readFileSync(join(dist, "_headers"), "utf8")
  for (const ext of ["md", "txt"])
    expect(headers).toMatch(new RegExp(`^/\\*\\.${ext}\\n  Content-Type: .*charset=utf-8$`, "m"))
})
