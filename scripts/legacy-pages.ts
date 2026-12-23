// Public Next.js pages and redirects missing from the hosted sitemaps.
// Includes historical permalinks found in posts and the old docs app.
const retired = [
  "about",
  "pricing",
  "pricing/",
  "pricing/calculator",
  "pricing/server-price-update",
  "pricing/subscribe-server",
  "pricing/aws",
  "events",
  "events/aws-taipei",
  "product/domain",
  "product/email",
  "product/managed-clusters",
  "product/dedicated-server",
  "product/vps",
  "product/wonder-mesh",
  "careers",
  "careers/platform-engineer",
  "careers/support-engineer",
  "careers/design-engineer",
  "careers/technical-account-manager",
  "careers/sales-development-representative",
  "careers/customer-success-manager",
  "blogs",
  "changelogs",
  "providers",
  "skills",
  "claude-code",
  "forum",
  "signup",
  "canvas",
  "ai",
  "chat",
  "aws-byos",
  "create-template",
  "docs",
  "docs/marketplace/flowise",
  "templates/3WXYWU",
]
const moved: Record<string, string> = {
  templates: "catalog",
  "templates/search": "catalog/browse",
  "templates/RRSPSD": "catalog/templates/lobechat",
  "templates/N5LZEX": "catalog/templates/lobechat",
  "templates/C0HVBU": "catalog/templates/lobechat",
  "templates/W2H4RW": "catalog/templates/n8n",
  "docs/marketplace": "catalog",
  "docs/marketplace/n8n": "catalog/templates/n8n",
  "product/ai-hub": "archive/changelog/aihub-shutdown",
  models: "archive/changelog/aihub-shutdown",
  "models/gpt-4": "archive/changelog/aihub-shutdown",
  "changelog/phasing-out-shared-cluster": "archive/changelog/phasing-out-shared-cluster",
  "blogs/zeabur-cli": "archive/changelog/zeabur-cli",
  "blogs/clawdbot-with-zeabur-ai": "archive/blog/openclaw-moltbot-clawdbot-with-zeabur-ai",
  "blogs/moltbot-with-zeabur-ai": "archive/blog/openclaw-moltbot-clawdbot-with-zeabur-ai",
}
export function legacyPages() {
  const pages = new Map<string, string | null>()
  for (const locale of ["", "en-US", "zh-TW", "zh-CN", "ja-JP", "es-ES", "id-ID"]) {
    const prefix = locale ? "/" + locale : ""
    const target = locale.startsWith("zh-") ? prefix : ""
    for (const path of retired) pages.set(prefix + "/" + path, null)
    for (const [path, to] of Object.entries(moved))
      pages.set(prefix + "/" + path, target + "/" + to)
    pages.set("/docs" + prefix + "/marketplace/n8n", target + "/catalog/templates/n8n")
    pages.set("/docs" + prefix + "/pricing", null)
  }
  return pages
}
