// Reads the built site (bun run build first) against the catalog release it was built from.
import { expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { releaseTag } from "../src/lib/releases.ts"
import { readCatalog } from "./lib/catalog.ts"
import { root } from "./lib/repos.ts"

const dist = join(root, "dist")
const api = join(root, ".cache/assets", `catalog-${releaseTag("catalog")}-api-v3.tar.gz`)
const catalog = readCatalog(api)
const kinds = ["components", "templates"] as const

const page = (path: string) => readFileSync(join(dist, path, "index.html"), "utf8")

test("the browse page lists every component and template of the release", () => {
  expect(existsSync(dist), "run `bun run build` first").toBe(true)
  const browse = page("catalog/browse")
  const missing = kinds.flatMap((kind) =>
    catalog[kind]
      .map((e) => `/catalog/${kind}/${e.id}`)
      .filter((url) => !browse.includes(`"${url}"`)),
  )
  expect(missing).toEqual([])
})

test("every entry shows a test date exactly when the catalog counts it as tested", () => {
  const wrong = kinds.flatMap((kind) =>
    catalog[kind]
      .filter(({ id, tests }) => {
        const dated = /<time datetime="\d{4}-\d{2}-\d{2}">/.test(page(`catalog/${kind}/${id}`))
        return dated !== tests.length > 0
      })
      .map((e) => `catalog/${kind}/${e.id}`),
  )
  expect(wrong).toEqual([])
})
