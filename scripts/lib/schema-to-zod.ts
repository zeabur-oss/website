// Turns the JSON Schema files the catalog publishes for API v4 (`v4/schema/*.schema.json`) into
// zod schemas, so the site reads the API through the catalog's own types. The generated file's
// types are `z.infer` of these.
//
// The output has the shape of each value: types, required keys, `default`, enums and `const`,
// `$ref`, `oneOf`/`anyOf`, and record-valued `additionalProperties`. A value with a key the
// schema does not list is accepted. Constraints on a value (`pattern`, `minimum`, `not`, `if`,
// and the like) stay with the catalog's own check. Any other keyword is an error, so a schema
// this generator cannot read fails the check instead of passing unread.

type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
type Schema = { [key: string]: Json }
export type SchemaFiles = Record<string, Schema>

/** Keywords that describe a value, or constrain it beyond its shape. */
const ignored = new Set([
  "$id",
  "$schema",
  "title",
  "description",
  "format",
  "pattern",
  "minimum",
  "maximum",
  "minLength",
  "maxLength",
  "minItems",
  "maxItems",
  "minProperties",
  "maxProperties",
  "uniqueItems",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
])

/** The keywords of a `oneOf` branch that only constrains the keys of an object. */
const constraintOnly = new Set(["required", "not"])

const isSchema = (value: Json | undefined): value is Schema =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const pascal = (name: string) =>
  name
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join("")

/** The zod source for every schema reachable from `roots`, the names of the files in `files`. */
export function zodFromSchemas(files: SchemaFiles, roots: string[]): string {
  const emitted = new Map<string, string>()
  const visiting = new Set<string>()

  function ref(file: string, target: string): string {
    const [path = "", pointer = ""] = target.split("#")
    const other = path === "" ? file : path.replace(/\.schema\.json$/, "")
    const name =
      pointer === "" ? pascal(other) : pascal(other) + pascal(pointer.replace("/$defs/", ""))
    if (emitted.has(name)) return name
    if (visiting.has(name)) throw new Error(`${name}: recursive schemas are not supported`)
    const schema = pointer === "" ? files[other] : files[other]?.$defs
    const found =
      pointer === ""
        ? schema
        : isSchema(schema)
          ? schema[pointer.replace("/$defs/", "")]
          : undefined
    if (!isSchema(found)) throw new Error(`${file}: cannot resolve ${target}`)
    visiting.add(name)
    const source = node(other, found, name)
    visiting.delete(name)
    emitted.set(name, source)
    return name
  }

  function node(file: string, schema: Schema, at: string): string {
    for (const key of Object.keys(schema)) {
      const known =
        ignored.has(key) ||
        [
          "$ref",
          "$defs",
          "allOf",
          "const",
          "enum",
          "oneOf",
          "anyOf",
          "type",
          "properties",
          "required",
          "additionalProperties",
          "items",
          "default",
        ].includes(key)
      if (!known) throw new Error(`${at}: the keyword "${key}" is not supported`)
    }
    if (typeof schema.$ref === "string") return ref(file, schema.$ref)
    if (Array.isArray(schema.allOf)) {
      // The one schema gives the shape; `properties` beside it only narrows its values.
      const [only, ...others] = schema.allOf
      if (!isSchema(only) || others.length > 0) throw new Error(`${at}: allOf needs one schema`)
      return node(file, only, `${at}/allOf`)
    }
    if ("const" in schema) return `z.literal(${JSON.stringify(schema.const)})`
    if (Array.isArray(schema.enum)) {
      const values = schema.enum
      return values.every((v) => typeof v === "string")
        ? `z.enum(${JSON.stringify(values)})`
        : `z.union([${values.map((v) => `z.literal(${JSON.stringify(v)})`).join(", ")}])`
    }
    const shaped = "type" in schema || "properties" in schema
    for (const key of ["oneOf", "anyOf"]) {
      const options = schema[key]
      if (Array.isArray(options) && shaped) {
        // Next to `type` or `properties`, the branches only constrain which keys go together.
        options.forEach((o, i) => {
          if (!isSchema(o) || Object.keys(o).some((k) => !constraintOnly.has(k)))
            throw new Error(`${at}: ${key}[${i}] next to type or properties is not a constraint`)
        })
      } else if (Array.isArray(options)) {
        const parts = options.map((o, i) => {
          if (!isSchema(o)) throw new Error(`${at}: ${key}[${i}] is not a schema`)
          return node(file, o, `${at}/${key}/${i}`)
        })
        return parts.length === 1 ? (parts[0] ?? "") : `z.union([${parts.join(", ")}])`
      }
    }
    const type = schema.type
    if (Array.isArray(type)) {
      const parts = type.map((t) => node(file, { ...schema, type: t }, at))
      return `z.union([${parts.join(", ")}])`
    }
    switch (type) {
      case "string":
        return "z.string()"
      case "number":
        return "z.number()"
      case "integer":
        return "z.number().int()"
      case "boolean":
        return "z.boolean()"
      case "null":
        return "z.null()"
      case "array": {
        if (!isSchema(schema.items)) throw new Error(`${at}: an array needs its items`)
        return `z.array(${node(file, schema.items, `${at}/items`)})`
      }
      case "object":
        return object(file, schema, at)
      case undefined:
        if (isSchema(schema.properties)) return object(file, schema, at)
        return "z.unknown()"
      default:
        throw new Error(`${at}: unknown type ${JSON.stringify(type)}`)
    }
  }

  function object(file: string, schema: Schema, at: string): string {
    const properties = isSchema(schema.properties) ? schema.properties : {}
    const required = Array.isArray(schema.required) ? schema.required : []
    const extra = schema.additionalProperties
    const rest = isSchema(extra) ? node(file, extra, `${at}/additionalProperties`) : undefined
    if (Object.keys(properties).length === 0)
      return `z.record(z.string(), ${rest ?? "z.unknown()"})`
    const fields = Object.entries(properties).map(([key, value]) => {
      if (!isSchema(value)) throw new Error(`${at}/${key} is not a schema`)
      let source = node(file, value, `${at}/${key}`)
      if (!required.includes(key)) {
        // `default: null` is an absent `Option`.
        const fallback = "default" in value && value.default !== null
        source += fallback ? `.default(${JSON.stringify(value.default)})` : ".optional()"
      }
      return `  ${JSON.stringify(key)}: ${source},`
    })
    const body = `z.object({\n${fields.join("\n")}\n})`
    return rest === undefined ? body : `${body}.catchall(${rest})`
  }

  const exported = roots.map((root) => ref(root, ""))
  const lines = [...emitted].map(
    ([name, source]) => `${exported.includes(name) ? "export " : ""}const ${name} = ${source}\n`,
  )
  const types = exported.map((name) => `export type ${name} = z.infer<typeof ${name}>\n`)
  return `// Generated by scripts/gen-catalog-api.ts from the JSON Schema of the catalog's API v4.
// Do not edit; run \`bun scripts/gen-catalog-api.ts\`. It holds no release tag, so a release
// whose schema is unchanged does not change it.
import { z } from "zod"\n\n${lines.join("\n")}\n${types.join("")}`
}
