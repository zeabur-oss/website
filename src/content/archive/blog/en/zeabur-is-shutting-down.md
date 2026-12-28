---
title: "Zeabur is shutting down: what happens next"
description: Some services will begin shutting down on December 1, 2026, and all dedicated servers and shared clusters will be shut down by December 31.
date: 2026-10-17
author: Yuanlin Lin
---

> **Key points**
>
> - **Effective immediately:** purchases of new dedicated servers and domains have stopped. Request account balance refunds, security incident compensation, and migration help through Zeabur Support. Balance refund requests made after November 30, 2026 must be handled by email at [contact@zeabur.com](mailto:contact@zeabur.com). Domains can be transferred out yourself from the Dashboard.
> - **Starting December 1:** dedicated server renewals are disabled and each server shuts down on its own expiration date. All running services on shared clusters are paused; you can restart them manually to back up your data.
> - **December 31:** all dedicated servers and shared clusters stop operating. Domains are no longer renewed, so request your transfers before the shutdown.
> - **After the shutdown on December 31 at 16:00 UTC:** all services and data on shared clusters, and all dedicated servers rented from Zeabur, will be deleted. They cannot be recovered.
> - **Migration guide:** now available. See [Migrating off Zeabur: hand this guide to your coding agent](/archive/blog/migrate-from-zeabur).
> - **Zeabur Support:** closes on December 31, 2026. After that, contact us at [contact@zeabur.com](mailto:contact@zeabur.com).

## Full announcement

Hi everyone,

I'm Yuanlin Lin, the founder of Zeabur.

Today, I have a difficult decision to share: **we will be winding down Zeabur. Some services will begin shutting down on December 1, 2026, and all dedicated servers and shared clusters will be shut down by December 31.**

I know that receiving this news so soon after a second security incident adds another burden. You may already be worried about your services and data, and now you also have to plan a migration.

We are responsible for the impact this has on you and the extra work it creates. Before explaining what happened, why we've decided to stop, and what comes next, I want to apologize to everyone affected.

## About the October 14 security incident

On October 14, 2026 (UTC), an external attacker gained unauthorized access to Zeabur's internal systems and some customer services. We began our emergency response as soon as we detected the unusual activity. We have confirmed that this incident affected a broader scope than the incident in late August.

So far, we have taken measures to contain all known attack paths and continue to monitor for unusual activity. The investigation is ongoing. We will share updates on the full scope of the impact and further actions as the investigation progresses, followed by a more complete report.

Having another security incident in such a short time has let down the people who trusted us. Protecting your services and data is our responsibility, and we have fallen short.

If you notice unusual behavior in your services or suspect they were affected, please contact Zeabur Support, or email [contact@zeabur.com](mailto:contact@zeabur.com) after December 31, 2026. We will also accept compensation claims through Zeabur Support from customers who suffered losses because of this incident.

## Why we've decided to stop

Zeabur has been around for about three and a half years. This past year brought our fastest growth, but it also brought underlying problems into clearer view.

From n8n and OpenClaw to vibe coding, AI has created unprecedented demand for cloud deployment. At the same time, we've seen AI rapidly make deployment itself easier. Our growth has started to run into limits, and we have had to rethink the lasting value Zeabur can offer its users.

Our system also began as a project built quickly three and a half years ago. As we adapted our architecture and changed direction to meet market needs, it became increasingly complex and difficult to maintain. The two security incidents in the second half of this year have made the shortcomings in our security and operations even clearer.

After the August incident, we spent a long time discussing and struggling with what to do next. Following this latest incident, we reassessed what it would take to keep operating and the responsibilities our team could carry. We ultimately decided to wind down.

Now that we've made that decision, we want to tell everyone affected as early as possible, so you have as much time as possible to arrange your migration.

I understand what this means for you: moving services, backing up data, and possibly changing plans you had already made. I'm sorry that you have to take on this work on top of everything else you're doing.

## Service shutdown timeline

The following arrangements are confirmed (updated December 25, 2026). All dates are in 2026:

- **Effective immediately:** We will stop accepting purchases of new dedicated servers and domains, and begin accepting requests for account balance refunds.
- **Starting December 1 — dedicated servers:** Renewals will be disabled. Existing dedicated servers will shut down on their respective expiration dates between December 1 and December 31. Please check your server's expiration date and complete your backup and migration before then.
- **Starting December 1 — shared clusters:** All running services will be paused. You will still be able to restart them manually to back up your data.
- **December 31:** All dedicated servers will be shut down, and all shared clusters will stop operating.
- **After the shutdown on December 31 at 16:00 UTC, shared clusters:** All services and their data will be deleted, including services that are paused. They cannot be recovered.
- **After the shutdown on December 31 at 16:00 UTC, dedicated servers:** All dedicated servers rented from Zeabur will be deleted and the data on their disks cannot be recovered, even if the dashboard shows a later expiration date. If a server expires after December 31, please use Zeabur Support to submit a ticket for the unused period by December 31, 2026. After that, please email [contact@zeabur.com](mailto:contact@zeabur.com). We will handle these requests individually. See the [refund details](/archive/blog/migration-refunds-and-security-claims).

A dedicated server that expires before December 31 shuts down on its expiration date, with no extension. Servers that have already expired cannot be renewed. After they stop, they are permanently deleted one by one, possibly before December 31. Once a server is deleted, its data cannot be recovered.

If you connected your own server to Zeabur, we will not delete it. After the shutdown, however, the dashboard, automatic deployments, image registry and zeabur.app domains will stop working, and your services may fail to start after a restart.

**December 31 is the final shutdown date. It does not mean that every service will keep running until that day.** Please plan your migration around the services you use and their individual expiration dates.

If your circumstances make it difficult to migrate within this timeline, please contact Zeabur Support as early as possible. We will discuss the available options with you individually.

## Data, domains, refunds, and compensation

Data will be deleted according to the timeline above. Please finish your backups and migration before then. Zeabur Support closes on December 31, 2026. After that, contact us at [contact@zeabur.com](mailto:contact@zeabur.com).

Renewals have ended for all domains purchased through Zeabur, and self-service transfers are available. A domain that is not transferred to another registrar will lapse after its expiration date and be released. Request the transfer before the shutdown on December 31. We will help you transfer your domains to another registrar. Please include domain transfers in your migration plans, and contact Zeabur Support if you run into any problems, or email [contact@zeabur.com](mailto:contact@zeabur.com) after December 31, 2026.

Account balance refunds and compensation for losses from the security incident are separate requests. For questions about either one, contact us through Zeabur Support until December 31, 2026, and by email at [contact@zeabur.com](mailto:contact@zeabur.com) after that. Balance refund requests made after November 30, 2026 must be handled by email; the November 30 deadline for security incident claims remains unchanged. When contacting us, please specify which you are requesting and include the relevant account and service details, along with a description of the issue.

We will also explain how unresolved cases will be handled in a follow-up announcement about support arrangements.

## How we'll help you migrate

Our team will focus on investigating this incident, handling compensation and refunds, and helping you move your services.

The [migration guide](/archive/blog/migrate-from-zeabur) is now available. It explains what Zeabur has been doing for you and what you need to replace after the move, and includes a Markdown version for coding agents such as Claude Code and Codex, so your agent can plan and carry out the migration for your situation. We will keep updating it to cover more commonly used services and migration scenarios.

Every service has different data, configuration, and deployment requirements. You will still need to check that your backups are complete and that everything works in the new environment. If you're unsure where to start or get stuck along the way, please tell us about your situation through Zeabur Support, or email [contact@zeabur.com](mailto:contact@zeabur.com) after December 31, 2026.

We expect a higher volume of support requests during this period, so replies may take longer than usual. We will do our best to help. When you contact us, please let us know whether your service is down, whether you can access your data, and when your server is due to expire, so we can understand the urgency.

Thank you to everyone who has supported Zeabur over the past three years, whether you used it in the past or still use it today. You trusted us with your projects, your products, and the work you put into them. That trust means a great deal to us.

I'm sorry we weren't able to prevent what happened, and that we won't be able to keep Zeabur going. We will put our efforts into addressing the aftermath of the incident and helping you migrate, and do our best to see this through properly.

If there's something you'd like to say to me directly, you can email me at [yuanlin@zeabur.com](mailto:yuanlin@zeabur.com). I may be slower to reply than Zeabur Support. For compensation claims, refunds, and technical help, please continue to use Zeabur Support until it closes on December 31, 2026, and [contact@zeabur.com](mailto:contact@zeabur.com) after that, so the team can assist you.

Yuanlin Lin<br />
Founder, Zeabur
