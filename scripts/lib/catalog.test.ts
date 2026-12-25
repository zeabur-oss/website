import { expect, test } from "bun:test"
import { idleMemory } from "../../src/catalog/data.ts"
import { testsOf } from "./catalog.ts"

type Run = Parameters<typeof testsOf>[0][number]

const pod = (memory: string) => ({ workload: "app", kind: "Deployment", memory, cpu: "10m" })
const run = (measuredOn: string, more: Partial<Run> = {}): Run => ({
  distribution: "k3s",
  nodes: 1,
  platform: { os: "linux", architecture: "amd64" },
  kubernetesVersion: "v1.37.0",
  measuredOn,
  result: "passed",
  sourceDigest: "released",
  pods: [pod("100Mi"), pod("28Mi")],
  ...more,
})

test("a pass counts until a newer run of the same files fails", () => {
  const passed = run("2026-12-01")
  expect(testsOf([passed], "released").map((t) => t.date)).toEqual(["2026-12-01"])
  expect(testsOf([passed, run("2026-12-02", { result: "failed" })], "released")).toEqual([])
})

test("memory a run did not measure stays missing, not 0", () => {
  const [measured, none, absent] = [
    run("2026-12-01"),
    run("2026-12-01", { pods: [] }),
    run("2026-12-01", { pods: undefined }),
  ].map((r) => testsOf([r], "released")[0])
  expect(measured?.memoryMiB).toBe(128)
  expect(none).toBeDefined()
  expect(none?.memoryMiB).toBeUndefined()
  expect(absent?.memoryMiB).toBeUndefined()
})

test("the memory to plan for comes from the runs that measured it", () => {
  expect(idleMemory([{ memoryMiB: 128 }, {}, { memoryMiB: 256 }])).toBe(256)
  expect(idleMemory([{}])).toBeUndefined()
  expect(idleMemory([])).toBeUndefined()
})
