// Reads the built site (bun run build first).
import { expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import worker from "../src/worker/worker.ts"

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
    const file = join(dist, path, "index.html")
    if (sources.has(path) || !existsSync(file)) return true
    return hash !== undefined && !readFileSync(file, "utf8").includes(`id="${hash}"`)
  })
  expect(wrong).toEqual([])
})

test("Cloudflare accepts the number and the order of the redirects", () => {
  const dynamic = rows.map(([from]) => /[:*]/.test(from))
  expect(dynamic.filter((d) => !d).length).toBeLessThanOrEqual(2000)
  expect(dynamic.filter(Boolean).length).toBeLessThanOrEqual(100)
  expect(dynamic.slice(dynamic.indexOf(true))).not.toContain(false)
})

/** Answers with the path of a file in dist/, as the assets binding would with its content. */
const ASSETS = {
  async fetch(request: Request | URL) {
    const { pathname } = new URL(request instanceof URL ? request : request.url)
    const found = existsSync(join(dist, pathname, "index.html"))
    return new Response(found ? pathname : "missing", { status: found ? 200 : 404 })
  },
}
const answer = async (path: string) => {
  const response = await worker.fetch(new Request(`https://example.com${path}`), { ASSETS })
  return [response.status, await response.text()]
}

test("a removed address answers 410 in its language, and only when the site has no page there", async () => {
  expect(await answer("/pricing")).toEqual([410, "/410"])
  expect(await answer("/zh-TW/templates/8MPTQU")).toEqual([410, "/zh-TW/410"])
  expect(await answer("/docs/deploy/nodejs")).toEqual([410, "/410"])
  expect(await answer("/docs/zeabur")).toEqual([200, "/docs/zeabur"])
  expect(await answer("/pricing-page")).toEqual([404, "missing"])
})
