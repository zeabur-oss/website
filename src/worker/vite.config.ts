// Bundles the Worker with the built site, for `cf build` in this folder.
import { cloudflare } from "@cloudflare/vite-plugin"
import { defineConfig } from "vite"

export default defineConfig({ publicDir: "../../dist", plugins: [cloudflare()] })
