// Reads the built site (bun run build first).
import { expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { localePrefix, locales, siteOrigin } from "../src/lib/urls.ts"
import { endedPaths, shutdownAt, workerRules } from "../src/shutdown/ended.ts"
import { respond } from "../src/worker/worker.ts"

const dist = join(import.meta.dir, "..", "dist")

const assets = {
  fetch: (request: Request) => {
    const file = join(dist, new URL(request.url).pathname, "index.html")
    return Promise.resolve(
      existsSync(file)
        ? new Response(readFileSync(file, "utf8"))
        : new Response("no file", { status: 404 }),
    )
  },
}
const get = (path: string, language = "", now = shutdownAt) =>
  respond(new Request(siteOrigin + path, { headers: { "Accept-Language": language } }), assets, now)
const lang = async (response: Response) =>
  (await response.text()).match(/<html lang="([^"]+)"/)?.[1]

test("old addresses answer 410 with the next step for each", async () => {
  for (const [path, text] of [
    ["/projects", "cannot be recovered"],
    ["/projects/abc/services", "cannot be recovered"],
    ["/domains/", "December 31, 2026"],
    ["/en-US/support", "This page is no longer in use"],
    ["/pricing", "no longer sold"],
    ["/zh-TW/login", "無法復原"],
    ["/zh-CN/forum", "此页面已停止使用"],
  ] as const) {
    const response = await get(path)
    expect(response.status).toBe(410)
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex")
    expect(await response.text()).toContain(text)
  }
})

test("the language comes from the prefix, then from the browser", async () => {
  for (const [path, header, expected] of [
    ["/zh-TW/projects", "en", "zh-TW"],
    ["/en-US/projects", "zh-TW", "en"],
    ["/projects", "zh-HK,zh;q=0.9,en;q=0.8", "zh-TW"],
    ["/projects", "en;q=0.5, zh-Hans-CN", "zh-CN"],
    ["/projects", "fr, zh-TW;q=0, en;q=0.1", "en"],
    ["/ja-JP/projects", "ja, zh-TW;q=0.8", "zh-TW"],
    ["/projects", "", "en"],
  ] as const)
    expect(await lang(await get(path, header))).toBe(expected)
})

test("Cloudflare hands every old address to the Worker", () => {
  const reaches = (path: string) =>
    workerRules.some((rule) => new RegExp(`^${rule.replaceAll("*", ".*")}$`).test(path))
  const missed = ["", "/zh-TW", "/en-US", "/ja-JP"].flatMap((prefix) =>
    Object.values(endedPaths)
      .flat()
      .flatMap((path) => [`${prefix}/${path}`, `${prefix}/${path}/below`])
      .filter((path) => !reaches(path)),
  )
  expect(missed).toEqual([])
  expect(reaches("/docs/zeabur")).toBe(false)
})

test("nothing says the service has ended before the date", async () => {
  for (const path of ["/projects", "/zh-TW/domains", "/ended/account"])
    expect((await get(path, "", shutdownAt - 1)).status).toBe(404)
})

test("other addresses stay with the static files", async () => {
  expect((await get("/")).status).toBe(200)
  expect((await get("/projects-and-more")).status).toBe(404)
  expect((await get("/ended/unknown")).status).toBe(404)
})

test("no old address hides a page or a redirect of the site", () => {
  const redirects = readFileSync(join(dist, "_redirects"), "utf8")
  const taken = locales.flatMap((locale) =>
    Object.values(endedPaths)
      .flat()
      .map((path) => `${localePrefix(locale)}/${path}`)
      .filter((path) => existsSync(join(dist, path)) || redirects.includes(`\n${path} `)),
  )
  expect(taken).toEqual([])
})
