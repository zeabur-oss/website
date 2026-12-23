---
title: Zeabur AI Hub 发布
date: 2025-11-12
---

服务已终止

Zeabur AI Hub 已停止服务，本文提到的 AI Hub 功能与设置方式已无法使用。 [查看停止服务公告 →](/zh-CN/archive/changelog/aihub-shutdown)

![Zeabur AI Hub 概览](/archive/images/e87a9e5dce59272a.avif)

我们很荣幸地向您介绍 **Zeabur AI Hub**——一个专为开发者打造的统一 AI 模型访问平台！无需为不同的 AI 服务商分别注册账号和管理密钥，现在您可以通过一个简单的 API 访问市面上最受欢迎的 AI 模型。

## 为什么选择 Zeabur AI Hub？

### 支持众多主流 AI 模型

我们支持业界最流行的 AI 模型，让您可以根据不同的使用场景选择最合适的模型：

- **Claude 系列**：Claude Sonnet 4.5、Claude Haiku 4.5，提供卓越的对话和推理能力
- **GPT 系列**：包括 GPT-5、GPT-4.1、GPT-4o 等 OpenAI 模型
- **Gemini**：Google 的强大多模态模型，支持文本、视觉、音频等
- **Grok (xAI)**：来自 xAI 的创新模型
- **DeepSeek**：来自中国的优秀大模型
- **GLM (智谱)**：智谱 AI 的旗舰模型
- **Llama**：Meta 的开源模型系列
- **Qwen (通义千问)**：阿里云的先进语言模型

一个 API Key，畅享所有模型！我们会持续根据用户反馈增加更多模型，让您的选择更加丰富。

想了解每个模型的详细功能和特性？访问 zeabur.com/models 查看完整的模型列表和详细信息。

### 极具竞争力的价格

我们提供**市场上最具竞争力的价格**，让您的 AI 应用开发成本更低。透明定价，按使用量付费，无隐藏费用。您可以随时在控制台查看详细的使用记录和费用明细，所有价格信息都清晰展示在 AI Hub 控制台中。

![AI Hub 价格透明](/archive/images/2740c382ac651372.avif)

### 多地域端点，超低延迟

我们在全球多个地区部署了 API 端点，让您的 AI 应用获得最佳性能：

- **HNDI (东京，日本)**：`https://hnd1.aihub.zeabur.ai/`
- **SFO1 (旧金山，美国)**：`https://sfo1.aihub.zeabur.ai/`

选择距离您或您的用户最近的端点，显著降低 API 请求延迟，提升用户体验。我们计划在未来支持更多地区，敬请期待！

### 清晰的使用追踪

在 AI Hub 控制台，您可以：

- 查看每日使用量和费用统计
- 追踪每个 API 请求的详细信息（时间、模型、token 数、费用）
- 监控账户余额和消费趋势
- 自动储值余额功能即将推出

![使用记录追踪](/archive/images/b201a8ccc6f9174f.avif)

## 即将推出的激动人心的功能

### API Key 无缝整合

我们正在开发一项革命性的功能：**将 AI Hub API Key 无缝整合到您在 Zeabur 上部署的服务中**！

想象一下，您只需在项目设置中启用 AI Hub 集成，所有部署在 Zeabur 上的服务就能自动获得 AI 能力，无需手动配置环境变量或管理密钥。这将使您的应用开发更加流畅，安全性也更有保障。

敬请期待这一功能的到来！

## 如何开始使用

### 加入 Beta 测试计划

Zeabur AI Hub 目前正处于 **Beta 测试阶段**，我们诚邀广大开发者加入首批测试用户！

![AI Hub Beta 测试](/archive/images/e7e1a6edd647eac1.avif)

**如何获得邀请码？**

1. 前往 Zeabur 社区（Discord、Twitter/X 或 Threads）
2. 发帖提及 **@zeaburapp**，说明您对 AI Hub 的兴趣
3. 等待社区成员或团队回复您的邀请码
4. 在 Zeabur AI Hub 页面兑换邀请码

**Beta 测试用户福利：**

- 使用邀请码注册即可获得 **$10 Credits 奖励**
- 每位 Beta 测试者将获得 **3 个邀请码**，可以分享给朋友
- 成功邀请 3 位用户可再次获得 **$10 额度奖励**
- 优先体验新功能
- 直接影响产品未来发展方向

**目前已有 50+ 位建设者加入了 AI Hub Beta 测试**，快来成为其中的一员吧！

### 快速开始

1. 访问 zeabur.com/ai-hub
2. 使用邀请码完成注册
3. 创建您的第一个 API Key
4. 选择最近的端点开始调用
5. 在控制台查看使用情况和费用

```bash
# 示例：使用 Claude Haiku 4.5
curl https://hnd1.aihub.zeabur.ai/v1/chat/completions \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-haiku-4-5",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

## 立即行动！

不要错过成为 Zeabur AI Hub 首批用户的机会！

**立即前往社区发帖获取邀请码**：

- Discord 社区
- [Twitter/X](https://x.com/zeaburapp)
- [Threads](https://www.threads.net/@zeaburapp)

让我们一起构建更智能的应用，享受 AI 带来的无限可能！

---

有任何问题或反馈？欢迎在 Discord 与我们交流，我们期待听到您的声音！
