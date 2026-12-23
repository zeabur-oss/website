import { expect, test } from "bun:test"
import { router } from "./routes.ts"

const root = "/docs/zeabur"
const guide = root + "/get-started/from-zeabur-com"
const route = router({
  aliases: { "/docs": root, "/agent": guide, "/docs/old": root },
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
  check("www.zeabur.com/ja-JP/blogs/test.md", "/ja-JP/blog/legacy/test.md")
})
test("docs coexist with old locale prefixes", () => {
  check("docs.zeabur.com/", root)
  check("docs.zeabur.com/zh-TW/get-started/?utm_source=a", "/zh-TW" + guide + "?utm_source=a")
  check("zeabur.com/docs/es-ES/", root)
  check("zeabur.com/docs/zh-CN/deploy/nodejs", "/zh-CN" + guide)
  check("zeabur.com/docs/en-US/marketplace/JP88UN", "/catalog/templates/n8n")
  check("zeabur.com/zh-TW/docs/catalog/", "/zh-TW/docs/catalog")
  for (const path of [
    "docs.zeabur.com/zh-TW/legal/billing",
    "zeabur.com/docs/en-US/terms-of-service",
    "zeabur.com/zh-CN/docs/privacy-policy",
    "zeabur.com/pricing",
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
    status: 302,
    location: apex + "/blog/legacy/zeabur-is-shutting-down",
  })
  expect(route(new URL(apex + "/graphql"), "final").status).toBe(410)
  expect(route(new URL(apex + "/templates/JP88UN/deploy"), "closed").location).toBe(
    apex + "/catalog/templates/n8n",
  )
  expect(route(new URL(apex + "/docs/sitemap.xml"), "open", false).status).toBe(410)
  check("zeabur.com/templates/search?search=a", "/catalog/browse")
})
