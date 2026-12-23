---
title: Shared Cluster Pricing Update
date: 2024-11-20
---

Dear developers, after thorough evaluation, we will adjust the pricing structure of our AWS elastic shared clusters starting from December 1, 2024.

## New Pricing Structure

- CPU charges: Reduced from `$0.0003/vCPU-minute` to `$0/minute`, meaning no additional charges to users.
- Memory charges: Increased from `$0.0001/GB-minute` to `$0.00025/GB-minute`, which matches AWS EC2's official pricing, with no additional markup from Zeabur.
- Outbound traffic: Maintaining `$0.1/GB` (20% off AWS official pricing), but removing the existing 100GB free tier.
- Persistent storage: Maintaining $0.2/GB.
- Deprecating Serverless mode, standardizing on containerized deployment.

## Why the Change?

This pricing reflects our actual costs on AWS. To improve service quality and ensure sustainable operations, we must adjust shared cluster fees to a reasonable level.

## Cost Optimization Recommendations

To help optimize your operating costs, we recommend:

1. Evaluate your service's memory usage efficiency, adjust configurations appropriately, and reduce unnecessary memory usage.
2. Consider using our newly launched dedicated server feature to bind your own VPS to Zeabur.
3. If cost is your primary concern but you don't want to rent and manage VPS servers yourself, you can purchase with one click on Zeabur:

- Global users can choose VPS from Zeabur's strategic partners [Digital Ocean](https://www.digitalocean.com) or [Hetzner](https://www.hetzner.com), which are currently the most cost-effective computing resources in the market.
- Mainland China users can purchase VPS through our strategic partner [VKVM](https://www.vkvm.info) with one click, using high-quality China-optimized routes like `CN2/4837/CMI` for bilateral use, offering choices in Hong Kong, Tokyo, Singapore, Los Angeles, etc., with no ICP filing required.

We understand this adjustment may affect your budget planning. If you need help evaluating the best options or have any concerns, please contact our support team anytime, and we'll be happy to provide advice.

Thank you for your continued support and trust in Zeabur.
