---
title: Introducing Gateway
date: 2026-05-12
---

**Gateway** is a new project-level add-on that routes traffic from multiple domains to multiple services through a single managed entry point — no reverse proxy to wire up, no per-service domain juggling.

## One-Click Enable

From your project's sidebar, go to **Add-ons** → **Gateway** → **Enable**. The Gateway service spins up and is ready for routes.

![Gateway](/archive/images/4997e4c07e713455.avif)

## Add Routes

On the **Networking** tab, point a domain to any service and port:

- **Generated domain** — a free `.zeabur.app` subdomain in seconds, no DNS setup.
- **Custom domain** — point a CNAME to Zeabur; TLS is handled automatically.

## Per-Route Access Control

Set an **IP allowlist** or **blocklist** on each route — keep `api.example.com` open to the world while locking `admin.example.com` down to your team. IPv4 only for now.

## Get Started

Read the full guide in the Gateway documentation, or open any project's **Add-ons** menu to enable it.

---

Questions or feedback? Visit the Zeabur Forum.
