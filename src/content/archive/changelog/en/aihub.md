---
title: Zeabur AI Hub Launch
date: 2025-11-12
---

Service ended

Zeabur AI Hub has been shut down. The AI Hub features and setup described in this post are no longer available. [Read the shutdown announcement →](/archive/changelog/aihub-shutdown)

![Zeabur AI Hub Overview](/archive/images/e87a9e5dce59272a.avif)

We're thrilled to introduce **Zeabur AI Hub**—a unified AI model access platform built specifically for developers! No need to register separate accounts and manage keys for different AI service providers. Now you can access the most popular AI models through a single, simple API.

## Why Choose Zeabur AI Hub?

### Support for Numerous Mainstream AI Models

We support the industry's most popular AI models, allowing you to choose the most suitable model for different use cases:

- **Claude Series**: Claude Sonnet 4.5, Claude Haiku 4.5, providing exceptional conversational and reasoning capabilities
- **GPT Series**: Including GPT-5, GPT-4.1, GPT-4o and other OpenAI models
- **Gemini**: Google's powerful multimodal models supporting text, vision, audio, and more
- **Grok (xAI)**: Innovative models from xAI
- **DeepSeek**: Excellent large language models from China
- **GLM (Zhipu)**: Zhipu AI's flagship models
- **Llama**: Meta's open-source model series
- **Qwen (Tongyi Qianwen)**: Alibaba Cloud's advanced language models

One API Key, access to all models! We continuously add more models based on user feedback, giving you even more choices.

Want to learn more about the detailed features and capabilities of each model? Visit zeabur.com/models to view the complete model list and detailed information.

### Highly Competitive Pricing

We offer **the most competitive pricing on the market**, reducing your AI application development costs. Transparent pricing, pay-as-you-go, with no hidden fees. You can view detailed usage records and cost breakdowns anytime in the console, with all pricing information clearly displayed in the AI Hub dashboard.

![AI Hub Transparent Pricing](/archive/images/2740c382ac651372.avif)

### Multi-Region Endpoints for Ultra-Low Latency

We've deployed API endpoints in multiple regions globally, ensuring your AI applications achieve optimal performance:

- **HNDI (Tokyo, Japan)**: `https://hnd1.aihub.zeabur.ai/`
- **SFO1 (San Francisco, USA)**: `https://sfo1.aihub.zeabur.ai/`

Choose the endpoint closest to you or your users to significantly reduce API request latency and enhance user experience. We plan to support more regions in the future—stay tuned!

### Clear Usage Tracking

In the AI Hub console, you can:

- View daily usage and cost statistics
- Track detailed information for each API request (time, model, token count, cost)
- Monitor account balance and consumption trends
- Auto-recharge feature coming soon

![Usage Tracking](/archive/images/b201a8ccc6f9174f.avif)

## Exciting Features Coming Soon

### Seamless API Key Integration

We're developing a revolutionary feature: **seamlessly integrating AI Hub API Keys into services deployed on Zeabur**!

Imagine simply enabling AI Hub integration in your project settings, and all services deployed on Zeabur automatically gain AI capabilities—no need to manually configure environment variables or manage keys. This will make your application development smoother and more secure.

Stay tuned for this feature!

## Getting Started

### Join the Beta Testing Program

Zeabur AI Hub is currently in **Beta testing phase**, and we warmly invite developers to join as early testers!

![AI Hub Beta Testing](/archive/images/e7e1a6edd647eac1.avif)

**How to get an invite code?**

1. Go to the Zeabur community (Discord, Twitter/X, or Threads)
2. Post mentioning **@zeaburapp** and express your interest in AI Hub
3. Wait for community members or team to reply with your invite code
4. Redeem the invite code on the Zeabur AI Hub page

**Beta Tester Benefits:**

- Register with an invite code and receive **$10 Credits reward**
- Each Beta tester receives **3 invite codes** to share with friends
- Successfully invite 3 users and receive an additional **$10 credit reward**
- Priority access to new features
- Directly influence the product's future direction

**50+ builders have already joined the AI Hub Beta testing**—be one of them!

### Quick Start

1. Visit zeabur.com/ai-hub
2. Complete registration with your invite code
3. Create your first API Key
4. Choose the nearest endpoint and start calling
5. View usage and costs in the console

```bash
# Example: Using Claude Haiku 4.5
curl https://hnd1.aihub.zeabur.ai/v1/chat/completions \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-haiku-4-5",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

## Take Action Now!

Don't miss the opportunity to become one of Zeabur AI Hub's first users!

**Head to the community now to get your invite code**:

- Discord Community
- [Twitter/X](https://x.com/zeaburapp)
- [Threads](https://www.threads.net/@zeaburapp)

Let's build smarter applications together and enjoy the infinite possibilities AI brings!

---

Have any questions or feedback? Join us on Discord, and we look forward to hearing from you!
