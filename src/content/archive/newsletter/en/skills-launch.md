---
title: Can your AI agent run your servers yet? Zeabur's two April updates
date: 2026-04-20
---

From Vibe Coding to Vibe Deploy

## **Your coding agent can now manage your servers**

Dear Builder,

This note goes to the 14,000+ builders shipping on Zeabur this month. Two major updates this month:

1. Pushing **Zeabur Agent Skills** iteration hard, with contributors helping shape it
2. A major release this Wednesday

Today's email covers the first.

Update 1 · Today

Agent Skills is the first concrete product in our Agentic DevOps direction — your agent can write an entire ticketing system but can't spin up a server, and Skills fills that gap; install it and Claude Code can rent servers, deploy, enable AI, manage databases, and register domains, all from the terminal.

## One command, installed

Open terminal, paste:

`claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur`

Claude Code immediately gains **28 callable skills** — servers, deployment, AI Hub, domains, databases, debugging.

## How big is the gap?

| Task              | Traditional                     | Agent Skills                  |
| ----------------- | ------------------------------- | ----------------------------- |
| Rent a server     | 5 tabs, 15 min                  | One sentence, 30 sec          |
| Deploy an app     | Dockerfile + CI/CD, 30+ min     | One sentence, 38 sec          |
| Connect AI API    | Register, add card, manage keys | One sentence, auto-configured |
| Buy + bind domain | 4 interfaces, 20 min            | One sentence, 2 min           |
| Debug             | SSH, read logs, edit config     | One sentence, auto-diagnose   |

## Zero to production in one message

Paste this into Claude Code:

`Rent me a 2 vCPU / 4 GB server on Hetzner Helsinki, then deploy my current project to it. After deployment, enable AI Hub, add email sending, buy myapp.dev and bind it, and finally deploy a PostgreSQL database linked to my app.`

Runs in order: server → deploy → AI Hub → email → domain → database linked via `DATABASE_URL`; $9/month + $8.99/year, zero dashboards.

Skills is iterating weekly — we invite you to [become a contributor](https://github.com/zeabur/agent-skills) and make your agent smarter. Want the full 28-skill capability map?

Update 2 · This Wednesday

Agent Skills ships weekly — when your agent actually takes over deploy, ops, databases, and debugging, the shape of "a plan" has to change too.

We spent a quarter rethinking how the tiers split and bundled a batch of product updates with it; this isn't one new feature, it's a rethink of how you actually use Zeabur.

Four tiers, four stages of builder:

- **Free** — builders just getting started, still exploring
- **Dev** — solo developers who need a stable env, monitoring, backups
- **Pro** — builders pushing AI agents and Agentic DevOps to the edge
- **Team** — teams that need collaboration and permission management

Each tier unlocks in sync: higher-tier deploy, fuller observability and debugging, finer usage and cost control.

Why redesign? The next phase of DevOps isn't one person grinding against a terminal, it's a builder handing a sentence to an agent; the tiering lets you pick your capability level by how much you want to delegate.

Dropping this Wednesday — the upgrade button isn't live yet, we wanted to tell you what we're thinking first; launch day will open a short window with the best upgrade path for long-time Zeabur users.

Keep building,

Yuanlin & Team Zeabur
