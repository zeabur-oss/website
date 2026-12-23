import { expect, test } from "bun:test"
import { router } from "../src/worker/routes.ts"

const root = "/docs/zeabur"
const guide = root + "/get-started/from-zeabur-com"
const route = router({
  aliases: { "/docs": root, "/agent": guide, "/docs/old": root },
  changelogs: ["aihub-shutdown"],
  docs: [root, guide, "/zh-TW" + guide, "/zh-CN" + guide, root + ".md", "/zh-TW/docs/catalog"],
})
const apex = "https://zeabur.com"
const check = (source: string, target: string) => {
  const result = route(new URL("https://" + source))
  expect(result).toEqual({ status: 301, location: apex + target })
  expect(route(new URL(apex + target))).toEqual({ status: 200 })
}
test("OSS and www use the final URL, including aliases", () => {
  for (const [source, target] of Object.entries({
    "/": "/",
    "/docs": root,
    "/agent": guide,
    "/docs/old/": root,
    "/docs/zeabur?x=1": root + "?x=1",
    "/zh-TW/catalog/templates/n8n/": "/zh-TW/catalog/templates/n8n",
    "/blog/rss.xml": "/blog/rss.xml",
    "/docs/zeabur.md": root + ".md",
  }))
    check("oss.zeabur.com" + source, target)
  expect(route(new URL("https://oss.zeabur.com/robots.txt")).status).toBe(200)
  check("www.zeabur.com/en-US/templates/jp88un/", "/catalog/templates/n8n")
  check(
    "www.zeabur.com/ja-JP/blogs/zeabur-is-shutting-down.md",
    "/archive/blog/zeabur-is-shutting-down.md",
  )
})
test("retired archive languages fall back to the same English article", () => {
  for (const lang of ["ja-JP", "es-ES", "id-ID"]) {
    check(
      "zeabur.com/" + lang + "/blogs/zeabur-is-shutting-down",
      "/archive/blog/zeabur-is-shutting-down",
    )
    check("zeabur.com/" + lang + "/changelogs/aihub-shutdown", "/archive/changelog/aihub-shutdown")
    expect(route(new URL(apex + "/" + lang + "/pricing")).page).toBe("/archive/removed")
  }
  check("zeabur.com/zh-CN/changelogs/aihub-shutdown", "/zh-CN/archive/changelog/aihub-shutdown")
})
test("docs coexist with old locale prefixes", () => {
  check(
    "zeabur.com/zh-TW/blogs/zeabur-is-shutting-down/?utm_source=a",
    "/zh-TW/archive/blog/zeabur-is-shutting-down?utm_source=a",
  )
  expect(route(new URL(apex + "/docs/zh-TW/getting-started"))).toEqual({
    status: 410,
    page: "/zh-TW/archive/removed",
  })
  check("zeabur.com/zh-TW/docs/catalog/", "/zh-TW/docs/catalog")
  for (const path of [
    "docs.zeabur.com/zh-TW/legal/billing",
    "zeabur.com/docs/en-US/terms-of-service",
    "zeabur.com/zh-CN/docs/privacy-policy",
    "zeabur.com/docs",
    "zeabur.com/pricing",
    "zeabur.com/zh-TW/changelogs/test",
    "zeabur.com/blogs/missing",
    "zeabur.com/blogs",
    "zeabur.com/about",
    "docs.zeabur.com/",
    "zeabur.com/docs/en-US/deploy/nodejs",
    "zeabur.com/templates/8MPTQU",
  ])
    expect(route(new URL("https://" + path)).status).toBe(410)
})
test("origin routes take precedence until explicitly retired", () => {
  for (const path of [
    "/agent",
    "/auth/callback",
    "/zh-TW/projects/123",
    "/api/a",
    "/graphql",
    "/templates/JP88UN/deploy",
    "/_next/static/file",
    "/support",
    "/uploads/image",
  ])
    expect(route(new URL(apex + path)).status).toBe(0)
  expect(route(new URL(apex + "/projects?token=a"), "closed")).toEqual({
    status: 410,
    page: "/archive/removed",
  })
  expect(route(new URL(apex + "/graphql"), "closed").status).toBe(410)
  expect(route(new URL(apex + "/templates/JP88UN/deploy"), "closed").location).toBe(
    apex + "/catalog/templates/n8n",
  )
  expect(route(new URL(apex + "/docs/sitemap.xml"), "open", false).status).toBe(410)
  check("zeabur.com/templates/search?search=a", "/catalog/browse")
})
