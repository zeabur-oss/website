import { expect, test } from "bun:test"
import { zodFromSchemas, type SchemaFiles } from "./lib/schema-to-zod.ts"

const one = (schema: SchemaFiles[string]) => zodFromSchemas({ file: schema }, ["file"])

test("a key is required when the schema lists it, a default fills an absent one, and null is absent", () => {
  const out = one({
    type: "object",
    required: ["a"],
    properties: {
      a: { type: "string" },
      b: { type: "array", items: { type: "string" }, default: [] },
      c: { type: "string", default: null },
    },
  })
  expect(out).toContain('"a": z.string(),')
  expect(out).toContain('"b": z.array(z.string()).default([]),')
  expect(out).toContain('"c": z.string().optional(),')
})

test("a $ref in the same file or in another file is generated once, before its user", () => {
  const files = {
    outer: {
      type: "object",
      required: ["inner", "other"],
      properties: { inner: { $ref: "#/$defs/Inner" }, other: { $ref: "other.schema.json" } },
      $defs: { Inner: { type: "string" } },
    },
    other: { type: "integer" },
  }
  const out = zodFromSchemas(files, ["outer"])
  expect(out.indexOf("const OuterInner")).toBeLessThan(out.indexOf("export const Outer "))
  expect(out).toContain("const Other = z.number().int()")
})

test("a oneOf next to properties only constrains the keys", () => {
  const out = one({
    type: "object",
    properties: { a: { type: "string" } },
    oneOf: [{ required: ["a"] }, { not: { required: ["a"] } }],
  })
  expect(out).toContain('"a": z.string().optional(),')
  expect(() =>
    one({ type: "object", properties: {}, oneOf: [{ properties: { x: { type: "string" } } }] }),
  ).toThrow("not a constraint")
})

test("a keyword the generator does not read is an error, not skipped", () => {
  expect(() => one({ type: "object", patternProperties: { "^a": { type: "string" } } })).toThrow(
    'the keyword "patternProperties" is not supported',
  )
})

test("allOf with one schema has the shape of that schema", () => {
  expect(one({ allOf: [{ type: "string" }], properties: { a: { required: ["b"] } } })).toContain(
    "const File = z.string()",
  )
  expect(() => one({ allOf: [{ type: "string" }, { type: "number" }] })).toThrow(
    "allOf needs one schema",
  )
})

test("an object without properties is a record, and an unknown reference is an error", () => {
  expect(one({ type: "object" })).toContain("z.record(z.string(), z.unknown())")
  expect(() => one({ $ref: "#/$defs/Missing" })).toThrow("cannot resolve")
})

test("the output depends on the schemas only, not on the release they come from", () => {
  const out = one({ type: "string" })
  expect(out).not.toMatch(/v\d+\.\d+\.\d+/)
  expect(one({ type: "string" })).toBe(out)
})
