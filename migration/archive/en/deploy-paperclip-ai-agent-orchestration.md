# Paperclip: Run a Zero-Human Company with AI Agent Teams

> How to deploy Paperclip on Zeabur and orchestrate autonomous AI agents that operate your business 24/7.

<AIHubShutdownNotice />

If OpenClaw is an employee, **Paperclip is the company**.

The [OpenClaw explosion](https://zeabur.com/templates/VTZ4FX) showed the world that a single AI agent can replace an entire personal assistant. But what happens when you need more than one agent? What if you need a team—a marketing writer, a code reviewer, an email manager, a data analyst—all working together, all aligned to your business goals, and all running autonomously?

That's exactly what **[Paperclip](https://github.com/paperclipai/paperclip)** does. It's an open-source orchestration platform for teams of AI agents that operate a business with zero human intervention. Think of it as the **CEO dashboard for your AI workforce**.

And the best part? You can deploy it on Zeabur in one click.

<TemplateCTA
  code="E6H44N"
  title="Deploy Paperclip Now"
  description="Launch your AI-powered company on Zeabur with one click."
  buttonText="One Click Deploy"
  note="Free forever tier available."
/>

## What is Paperclip?

Paperclip is an open-source **Node.js server and React UI** that lets you hire, manage, and govern teams of AI agents. It already has **31,000+ stars on GitHub** and a rapidly growing community.

Here is how it works:

1. **Define your business goals** — Set company missions and objectives. Every task traces back to a goal.
2. **Hire a team of agents** — From OpenClaw, Claude Code, Codex, Cursor, Bash scripts, or any HTTP-based agent. If it can receive a heartbeat, it's hired.
3. **Approve and monitor execution** — Govern what your agents do. Manage business goals, not pull requests.

Unlike single-agent tools, Paperclip provides the organizational layer: **org charts, reporting lines, cost budgets, audit trails, and governance controls** for your entire AI workforce.

## Why Paperclip Changes Everything

### From Single Agent to Agent Teams

If you've been running OpenClaw on Zeabur (and thousands of you are), you already know the power of a single autonomous agent. But real businesses don't run on one employee. They need coordination.

Paperclip solves the **multi-agent coordination problem**:

- **Agent Flexibility:** Hire agents from different providers. Your OpenClaw bot handles emails, Claude Code writes features, Codex reviews PRs—all managed from one dashboard.
- **Goal Alignment:** Every agent's work traces back to company missions. No rogue agents doing random tasks.
- **Heartbeat Scheduling:** Agents wake on a schedule, check their work queue, and act. No babysitting required.
- **Cost Budgeting:** Set per-agent monthly spending limits. No more surprise $500 API bills at 3 AM.

### Multi-Company Isolation

Running multiple businesses or projects? A single Paperclip deployment handles **multiple isolated companies**. Each company gets its own goals, agents, and audit trails. Perfect for agencies, freelancers, or anyone managing multiple ventures.

### Full Audit Trail and Governance

Every conversation, every decision, every action is logged. You get:

- **Immutable audit logs** for compliance and debugging
- **Governance controls** to approve hires, override strategies, and terminate agents
- **Ticket-based task tracking** with persistent state across sessions
- **Mobile-friendly management** from any device

## Why Deploy Paperclip on Zeabur?

You could run Paperclip on your laptop. But you already learned this lesson with OpenClaw: **local deployment means downtime, security risks, and hardware costs**.

Here is why Zeabur is the natural home for Paperclip:

### Always-On Agent Teams

Your AI company doesn't take lunch breaks. When Paperclip runs on Zeabur, your agents operate **24/7/365**. The marketing agent drafts content at 2 AM. The monitoring agent catches bugs at 4 AM. The email agent sends follow-ups at 7 AM. All while you sleep.

### Managed PostgreSQL Included

Paperclip needs a database for its audit trails, agent state, and task tracking. Our template bundles **PostgreSQL 17** automatically—no database setup, no connection string headaches. It just works.

### Isolated and Secure

Each agent operates in a containerized sandbox. If an agent goes haywire and tries to delete everything, it happens in an isolated container—**not on your production servers or personal machine**. Restart the service and you're back in business.

### One-Click Intelligence with AI Hub

Paperclip supports multiple AI providers. Instead of juggling API keys from Anthropic, OpenAI, and Google, connect to the **Zeabur AI Hub** and get a single key that unlocks all major models.

## How to Deploy Paperclip on Zeabur

### Step 1: One-Click Deploy

Skip the manual setup. Our pre-configured template handles Docker containers, PostgreSQL, networking, and environment variables automatically.

<TemplateCTA
  code="E6H44N"
  title="Deploy Paperclip Now"
  description="Launch your AI-powered company on Zeabur with one click."
  buttonText="One Click Deploy"
  note="Free forever tier available."
/>

### Step 2: Create Your Admin Account

Once deployed, open the **Terminal** in your Zeabur dashboard and run:

```bash
npx paperclipai admin create
```

Follow the prompts to set up your admin credentials. This gives you full control over your Paperclip instance.

### Step 3: Access the Dashboard

Navigate to the domain assigned to your Paperclip service. Log in with your admin credentials, and you'll see the Paperclip dashboard—your command center for managing AI agent teams.

### Step 4: Define Your First Company and Goals

From the dashboard:

1. **Create a company** — Give it a name and mission statement.
2. **Set business goals** — What should your agents work toward? "Respond to all customer emails within 1 hour." "Review every PR before merge." "Publish 3 blog posts per week."
3. **Hire agents** — Connect your OpenClaw instance, Claude Code, Codex, or any HTTP-based agent.

### Step 5: Connect AI Providers

Add your AI credentials as environment variables in the Zeabur dashboard:

- **`ANTHROPIC_API_KEY`** — For Claude-powered agents
- **`OPENAI_API_KEY`** — For GPT-powered agents
- Or use **`ZEABUR_AI_HUB_API_KEY`** for unified access to all providers

## Real-World Use Cases

### The AI-Powered Dev Shop

Hire a team of coding agents:

- **Agent 1 (OpenClaw):** Monitors GitHub issues and triages incoming bug reports.
- **Agent 2 (Claude Code):** Picks up high-priority bugs and writes fixes.
- **Agent 3 (Codex):** Reviews PRs and checks for security vulnerabilities.
- **Agent 4 (Bash):** Runs the test suite and reports results.

All coordinated through Paperclip, all tracing back to the goal: "Ship bug-free code faster."

### The Content Engine

Running a content-heavy business? Build an agent team that:

- **Researches trending topics** in your niche
- **Drafts blog posts and social media content** aligned to your brand voice
- **Schedules and publishes** across platforms
- **Monitors engagement** and adjusts strategy

### The Customer Support Team

Deploy agents that:

- **Triage incoming support tickets** by urgency and category
- **Draft responses** using your knowledge base and past conversations
- **Escalate edge cases** to human operators
- **Track resolution metrics** against SLA goals

## Paperclip vs. Running Multiple OpenClaw Instances

You might be thinking: "Can't I just run five OpenClaw instances?" Technically, yes. But here is what you'd be missing:

| Feature | Multiple OpenClaw Instances | Paperclip |
|---|---|---|
| Shared goals | No | Yes |
| Agent coordination | Manual | Automatic |
| Cost budgeting | Per-instance only | Centralized |
| Audit trail | Scattered logs | Unified |
| Org chart & roles | None | Built-in |
| Multi-company support | Separate deploys | Single deploy |

Paperclip is the **management layer** that turns independent agents into a coordinated team.

## From OpenClaw to Paperclip: The Natural Evolution

If you're already running OpenClaw on Zeabur, Paperclip is your next step. You've proven that a single AI agent can transform your productivity. Now imagine scaling that to an entire team—each agent specialized, all aligned to your goals, and all running autonomously on Zeabur's infrastructure.

The zero-human company isn't science fiction. It's an open-source project with 31,000 GitHub stars, a one-click Zeabur template, and a community that's growing every day.

<TemplateCTA
  code="E6H44N"
  title="Ready to Build Your AI Company?"
  description="Deploy Paperclip on Zeabur and start hiring your first agent team."
  buttonText="One Click Deploy"
  note="Free forever tier available."
/>

<BlogSignupCTA />
