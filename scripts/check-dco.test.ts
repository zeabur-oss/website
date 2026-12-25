import { expect, test } from "bun:test"
import { mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { $ } from "bun"

const script = join(import.meta.dirname, "check-dco.sh")

async function repository() {
  const dir = mkdtempSync(join(tmpdir(), "check-dco-"))

  await $`git init -q && git config user.name A && git config user.email a@example.com`
    .cwd(dir)
    .quiet()
  const commit = (...flags: string[]) =>
    $`git commit -q --allow-empty --no-verify --no-gpg-sign -m change ${flags}`.cwd(dir).quiet()
  const check = async (base: string) =>
    (await $`${script} ${base} HEAD`.cwd(dir).quiet().nothrow()).exitCode
  await commit("-s")
  return { commit, check }
}

test("a signed-off range passes, and so does an empty one", async () => {
  const { commit, check } = await repository()
  await commit("-s")
  expect(await check("HEAD^")).toBe(0)
  expect(await check("HEAD")).toBe(0)
})

test("a commit without a sign-off fails", async () => {
  const { commit, check } = await repository()
  await commit()
  expect(await check("HEAD^")).toBe(1)
})

test("a range Git cannot read fails", async () => {
  const { check } = await repository()
  expect(await check("no-such-revision")).not.toBe(0)
})
