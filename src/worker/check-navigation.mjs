// Run from src/worker after cf build --mode oss. Use the built assets, not Vite's dev routes.
import assert from "node:assert/strict"
import { get } from "node:http"
import { once } from "node:events"
import { preview } from "vite"

const server = await preview({ mode: "oss", preview: { host: "127.0.0.1", port: 0 } })
try {
  const origin = server.resolvedUrls.local[0]
  for (const [path, status, location] of [
    ["/pricing", 410],
    ["/zh-TW/pricing", 410],
    ["/templates/JP88UN", 301, "https://oss.zeabur.com/catalog/templates/n8n"],
    ["/docs/zeabur", 200],
    ["/unknown-page", 404],
  ]) {
    // fetch sets Sec-Fetch-Mode to cors. Browser navigations use a different asset fallback.
    const request = get(new URL(path, origin), { headers: { "Sec-Fetch-Mode": "navigate" } })
    const [response] = await once(request, "response")
    response.resume()
    assert.equal(response.statusCode, status, path)
    assert.equal(response.headers.location, location, path)
    if (status === 410) assert.equal(response.headers["x-robots-tag"], "noindex", path)
  }
} finally {
  await server.close()
}
