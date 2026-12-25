import { describe, expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { checkRepo } from "./check.ts"
import { fromDirectory } from "./repos.ts"

const nav = `- group: start\n  label: Start\n  pages: [quickstart, install]\n`
const page = (body: string, front = "title: T") => `---\n${front}\n---\n\n${body}\n`

async function findings(files: Record<string, string>, base?: Record<string, string>) {
  const make = async (tree: Record<string, string>) => {
    const dir = mkdtempSync(join(tmpdir(), "docs-check-"))
    for (const [path, text] of Object.entries(tree)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true })
      writeFileSync(join(dir, path), text)
    }
    return fromDirectory(dir, "demo")
  }
  return checkRepo(await make(files), { base: base ? await make(base) : undefined }).filter(
    (f) => f.level !== "warning",
  )
}

async function check(files: Record<string, string>, base?: Record<string, string>) {
  return (await findings(files, base)).map(
    (f) => `${f.level} ${f.code} ${f.file}${f.line === undefined ? "" : `:${f.line}`}`,
  )
}

const repo = {
  "docs/nav.yaml": nav,
  "docs/index.mdx": page("Home. [Start](start/quickstart.mdx)"),
  "docs/start/quickstart.mdx": page("[Install](install.mdx#ports)"),
  "docs/start/install.mdx": page("Install."),
}

describe("docs-check", () => {
  test("a correct repository has no findings", async () => {
    expect(await check(repo)).toEqual([])
  })

  test("nav.yaml lists a page without a file", async () => {
    const { "docs/start/install.mdx": _, ...rest } = repo
    const found = await check({ ...rest, "docs/start/quickstart.mdx": page("Hi.") })
    expect(found).toEqual(["error nav-page-missing docs/nav.yaml"])
  })

  test.each([
    ["docs/nav.yaml", "- group: start\n  label: Start\n"],
    ["docs/nav.yaml", "group: start\n"],
    ["docs/nav.yaml", "- group: [start\n"],
    ["docs/zh-TW/nav.yaml", "group: start\n"],
  ])("%s with the wrong form is a finding, not a crash: %j", async (path, text) => {
    expect(await check({ ...repo, [path]: text })).toEqual([`error nav-invalid ${path}`])
  })

  test("a pull request may repair nav.yaml of its base", async () => {
    expect(await check(repo, { ...repo, "docs/nav.yaml": "group: start\n" })).toEqual([])
  })

  test("reserved names", async () => {
    const found = await check({
      "docs/nav.yaml": `- group: images\n  label: I\n  pages: [zh-TW]\n`,
      "docs/images/zh-TW.mdx": page("x"),
    })
    expect(found).toContain("error reserved-name docs/nav.yaml")
  })

  test("relative links: missing files and unpublished pages", async () => {
    const found = await check({
      ...repo,
      "docs/start/install.mdx": page(
        "[a](../nope.mdx) [b](../internal/testing.md) ![c](../images/x.png)",
      ),
      "docs/internal/testing.md": "# Testing\n",
    })
    expect(found).toEqual([
      "error link-missing docs/start/install.mdx:5",
      "error link-unpublished docs/start/install.mdx:5",
      "error link-missing docs/start/install.mdx:5",
    ])
  })

  test("GitHub URLs of docs pages and of the repository's own files", async () => {
    const files = {
      ...repo,
      LICENSE: "Apache",
      "src/main.rs": "fn main() {}",
      "docs/start/install.mdx": page(
        "[a](https://github.com/zeabur-oss/demo/blob/main/docs/start/quickstart.mdx) " +
          "[b](https://github.com/zeabur-oss/identity/blob/main/docs/clients.md#cli) " +
          "[c](https://github.com/zeabur-oss/demo/blob/main/src/main.rs#L1) " +
          "[d](https://github.com/zeabur-oss/demo/tree/main/src) " +
          "[e](https://github.com/zeabur-oss/identity/blob/main/CONTRIBUTING.md)",
      ),
    }
    expect(await check(files)).toEqual([
      "error link-github-docs docs/start/install.mdx:5",
      "error link-github-docs-other docs/start/install.mdx:5",
      "error link-github-own docs/start/install.mdx:5",
      "error link-github-own docs/start/install.mdx:5",
    ])
  })

  test("an image outside docs/ or by reference is not served", async () => {
    const { "docs/index.mdx": _, ...rest } = repo
    const found = await check({
      ...rest,
      "assets/logo.png": "png",
      "docs/images/x.png": "png",
      "docs/start/install.mdx": page(
        "![a](../../assets/logo.png) ![b](../images/x.png) ![c][c]\n\n[c]: ../images/x.png",
      ),
    })
    expect(found).toEqual([
      "error image-outside-docs docs/start/install.mdx:5",
      "error image-reference docs/start/install.mdx:5",
    ])
  })

  test("pages link to the repository's files relatively", async () => {
    const found = await check({
      ...repo,
      LICENSE: "Apache",
      "src/main.rs": "fn main() {}",
      "docs/examples/a.yaml": "a: 1",
      "docs/start/install.mdx": page(
        "[a](../../LICENSE) [b](../../src) [c](../examples/a.yaml) [d](../../MISSING.md)",
      ),
    })
    expect(found).toEqual(["error link-missing docs/start/install.mdx:5"])
  })

  test("every repository lists its pages in nav.yaml, as .mdx", async () => {
    const { "docs/nav.yaml": _, ...rest } = repo
    const found = await check({ ...rest, "docs/start/old.md": "# Old\n" })
    expect(found).toContain("error nav-missing docs/nav.yaml")
    expect(found).toContain("error markdown-page docs/start/old.md")
  })

  test("a translation's image falls back to the original's", async () => {
    const found = await check({
      ...repo,
      "docs/images/x.png": "png",
      "docs/zh-TW/start/install.mdx": page("![x](../images/x.png)", "title: 安裝"),
    })
    expect(found).toEqual([])
  })

  test("removed pages need a redirect, and redirects go to published pages", async () => {
    const before = {
      ...repo,
      "docs/nav.yaml": nav.replace("install]", "install, old]"),
      "docs/start/old.mdx": page("x"),
    }
    expect(await check(repo, before)).toEqual(["error redirect-needed docs/redirects.yaml"])
    expect(
      await check({ ...repo, "docs/redirects.yaml": "start/old: start/gone\n" }, before),
    ).toEqual(["error redirect-target-unpublished docs/redirects.yaml"])
    expect(
      await check({ ...repo, "docs/redirects.yaml": "start/old: start/install\n" }, before),
    ).toEqual([])
  })

  test("frontmatter, imports and components", async () => {
    const found = await check({
      ...repo,
      "docs/start/install.mdx": page(
        [
          'import X from "./x"',
          '<Callout type="danger">Hi</Callout>',
          "<Fancy />",
          "<Tabs items={['a', 'b']}><Tab>a</Tab><Tab>b</Tab></Tabs>",
          "<Tabs items={list}><Tab>a</Tab></Tabs>",
        ].join("\n\n"),
        "title: T\nauthor: me",
      ),
    })
    expect(found).toEqual([
      "error frontmatter-field docs/start/install.mdx",
      "error import-export docs/start/install.mdx:6",
      "error component-props-invalid docs/start/install.mdx:8",
      "error component-unknown docs/start/install.mdx:10",
      "error component-props-literal docs/start/install.mdx:14",
    ])
  })

  test("a translation takes the same frontmatter fields", async () => {
    const found = await check({
      ...repo,
      "docs/zh-TW/start/install.mdx": page("安裝。", "title: 安裝\nsource: 000000000000"),
    })
    expect(found).toEqual(["error frontmatter-field docs/zh-TW/start/install.mdx"])
  })

  test("bold that CommonMark leaves as asterisks", async () => {
    const body = [
      "- **相同的區域。**所有節點都在同一區。",
      "- **相同的區域**。所有節點都在同一區。",
      "- 打開**「設定」**頁。",
      "- `**` and \\*\\* stay text on purpose.",
    ].join("\n")
    const found = await check({ ...repo, "docs/start/install.mdx": page(body) })
    expect(found).toEqual([
      "error bold-literal docs/start/install.mdx:5",
      "error bold-literal docs/start/install.mdx:7",
    ])
  })
})
