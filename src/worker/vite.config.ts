import { cloudflare } from "@cloudflare/vite-plugin"
import { defineConfig } from "vite"

export default defineConfig({
  publicDir: "../../dist",
  plugins: [cloudflare({ experimental: { headersAndRedirectsDevModeSupport: true } })],
  server: { port: 8792, strictPort: true, fs: { strict: false } },
})
