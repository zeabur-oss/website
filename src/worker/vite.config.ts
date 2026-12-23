import { cloudflare } from "@cloudflare/vite-plugin"
import { defineConfig } from "vite"

export default defineConfig({
  publicDir: "../../.local/apex",
  plugins: [cloudflare()],
  server: { port: 8792, strictPort: true },
})
