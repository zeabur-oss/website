import { siteOrigin } from "../lib/urls.ts"

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap-index.xml\n`)
