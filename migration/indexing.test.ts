import { expect, test } from "bun:test"
import { noindexArchive } from "./indexing.ts"

test("only archived blog HTML is eligible for indexing within the archive", () => {
  for (const prefix of ["", "/zh-TW", "/zh-CN", "/ja-JP", "/es-ES", "/id-ID"]) {
    const base = prefix + "/archive"
    expect(noindexArchive(base + "/blog/zeabur-is-shutting-down")).toBe(false)
    for (const path of [
      "",
      "/",
      "/changelog/aihub-shutdown",
      "/blog/migrate-from-zeabur.md",
      "/removed",
    ])
      expect(noindexArchive(base + path)).toBe(true)
    expect(noindexArchive(prefix + "/docs/builder/builds/archive-source")).toBe(false)
  }
})
