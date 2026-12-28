// The addresses of the hosted Zeabur service, which src/worker/worker.ts answers with 410.

/** 2027-01-01 00:00 in Taipei. */
export const shutdownAt = Date.parse("2026-12-31T16:00:00Z")

/** Without a locale prefix. Each covers the addresses below it too. */
export const endedPaths = {
  account: [
    "about",
    "account",
    "ai-hub",
    "api",
    "auth",
    "banned",
    "careers",
    "claude-code",
    "email",
    "emails",
    "events",
    "fork-git-repo",
    "github-app",
    "graphql",
    "invites",
    "login",
    "new",
    "oauth",
    "omni",
    "payment-callback",
    "projects",
    "providers",
    "referral",
    "servers",
    "skills",
    "team",
    "teams",
    "unsubscribe",
    "uploads",
  ],
  domains: ["domains", "product/domain"],
  support: ["forum", "support"],
  pricing: [
    "checkout",
    "pricing",
    "product/dedicated-server",
    "product/email",
    "product/managed-clusters",
    "product/vps",
  ],
} as const satisfies Record<string, readonly string[]>

export type EndedTopic = keyof typeof endedPaths
export const endedTopics = Object.keys(endedPaths) as EndedTopic[]

/** The notice pages are at `/<locale>/ended/<topic>`. */
export const endedFolder = "ended"

/**
 * What Cloudflare hands to the Worker, any other address goes straight to the static files. The
 * wildcard in front takes every locale prefix, and Cloudflare allows 100 rules.
 */
export const workerRules = [endedFolder, ...Object.values(endedPaths).flat()]
  .filter((path, _, all) => !all.some((other) => other !== path && path.startsWith(other)))
  .map((path) => `/*${path}*`)

/** The notice for a path without its locale prefix and outer slashes. */
export function endedTopic(path: string) {
  return endedTopics.find(
    (topic) =>
      path === `${endedFolder}/${topic}` ||
      endedPaths[topic].some((ended) => path === ended || path.startsWith(`${ended}/`)),
  )
}
