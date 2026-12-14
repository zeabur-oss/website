// Writes scripts/lib/catalog-api.generated.ts from the JSON Schema that the catalog's latest
// release publishes for API v3. `--check` fails when the checked-in file differs.
//   bun scripts/gen-catalog-api.ts [--check]
import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { latest, releaseAsset, root } from "./lib/repos.ts"
import { zodFromSchemas, type SchemaFiles } from "./lib/schema-to-zod.ts"

const output = join(root, "scripts/lib/catalog-api.generated.ts")
const files = ["catalog", "component", "component-file", "template", "template-file"]
const roots = ["catalog", "component-file", "template-file"]

const repo = (await latest()).find((l) => l.repo.name === "catalog")?.repo
if (!repo) throw new Error("no catalog release")
const dir = join(await releaseAsset(repo, "api-v3.tar.gz"), "v3/schema")
const schemas: SchemaFiles = Object.fromEntries(
  files.map((f) => [f, JSON.parse(readFileSync(join(dir, `${f}.schema.json`), "utf8"))]),
)
const text = zodFromSchemas(schemas, roots)

if (process.argv.includes("--check")) {
  if (readFileSync(output, "utf8") !== text) {
    console.error(
      `scripts/lib/catalog-api.generated.ts is out of date with the catalog's schema at ${repo.ref}: run bun scripts/gen-catalog-api.ts`,
    )
    process.exit(1)
  }
} else {
  writeFileSync(output, text)
}
