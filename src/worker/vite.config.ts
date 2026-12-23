import { cloudflare } from "@cloudflare/vite-plugin"
import { defineConfig } from "vite"

export default defineConfig(({ mode }) => ({
  publicDir: mode === "oss" ? "../../dist" : "../../.local/apex",
  plugins: [cloudflare()],
  server: { port: 8792, strictPort: true },
}))
