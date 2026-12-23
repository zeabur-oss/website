---
title: 你应该将 Open Web UI 与 Zeabur AI Hub 搭配使用
description: 通过一键部署轻松管理本地 LLM 模型和聊天界面。
date: 2025-12-26
author: Kyle Chung
---

> [Zeabur AI Hub 已停止服务](/zh-CN/archive/changelog/aihub-shutdown)

Open Web UI 是一个强大且可自托管的网页界面，为您提供了一个统一的平台，通过简洁、类似 ChatGPT 的风格与多种 AI 模型（感谢 Zeabur AI Hub）进行互动。把它想象成您的个人 AI 指挥中心：它是一个界面，可以使用所有模型，让您完全掌控数据、成本和模型选择。

## TL;DR (太长不看)：
### 为什么要使用它？
- **隐私与数据所有权：** 这是最大的卖点。如果您运行本地模型，您的数据永远不会离开您的网络（完全在您的掌控之中）。如果您使用 API，您仍然可以在本地控制界面和对话历史数据库。
- **模型无关性 (All-in-One)：** 您不会被锁定在单一供应商。通过下拉菜单，您可以瞬间在 **GPT-5、Claude 4.5 Sonnet、Gemini 3 Pro** 和 DeepSeek 之间切换，无需切换浏览器标签页或登录不同的网站。
- **成本控制：** 您可以使用免费的开源模型（如 Llama 3 或 Mistral）处理简单任务，只在真正需要时才为“聪明”的 API 模型（如 GPT-4）付费。
- **强大功能：** 它包含通常锁定在其他平台企业方案中的高级功能，例如 **RAG**（上传文档以与其对话）、网页搜索能力以及图像生成集成。

---

几周前，我们推出了全新功能 [Zeabur AI Hub](/zh-CN/archive/changelog/aihub)，汇集了来自全球顶尖 AI 供应商的众多非凡模型。为了强化我们 Zeabur 的功能，Open Web UI 正好可以同时展示该功能。当你将 Open Web UI 与 Zeabur AI Hub 两者结合时，Open Web UI 将成为 AI 的“门面”，AI Hub 则是驱动超过 20 种 AI 模型的“引擎”，而 Zeabur 将成为支撑这一切的“骨干”。还听不过瘾吗？以下是这个技术堆栈的具体威力：

### 1. 多模型测试
虽然 Open Web UI 兼容各种不同的顶尖 AI 供应商，但如果您想要自行架设多家模型——需要前往不同的 AI API 平台、填写信用卡信息、获取 AI API 密钥、贴入 Open Web UI，并重复多次。
- **这时候有了 Zeabur AI Hub：** **Zeabur AI Hub** 即时为您提供超过 20 个顶级 AI 模型，可直接输入即用 Open Web UI。最棒的是，你不用再担心账单散落在各地，它将所有费用整合到您现有的 Zeabur 账单中。
- **感受 Open Web UI 的威力所在：同步模型比较**
    因为 Zeabur AI Hub 让您即时访问整个模型生态系统，您可以最大化 Open Web UI 的“模型无关性”优势。您可以在同一个聊天窗口中于 **GPT-5、Claude 4.5 Sonnet 和 Gemini 3 Pro** 之间切换，并排比较答案。您享受到 BYO（Bring Your Own，自带模型）的灵活性，再也不用烦恼管理多个 BYO 账号。

### 2. 隐私主权与“打不死”的冗余备份
在 Zeabur 上使用 Open Web UI 赋予您第二个关键优势：数据库的完全隔离。其他 AI 供应商无法像过去那样获取您的历史对话数据，您不会再觉得“为什么它这么了解我”。另一个问题是，如果主要云端供应商再次发生故障怎么办？就像我们之前报道过的 [Cloudflare](/zh-CN/archive/blog/what-is-cloudflare-and-why-it-broke) 和 [AWS](/zh-CN/archive/blog/aws-latest-outage) 宕机事件，这也导致了大量 AI 供应商的重大服务中断。别担心，我们也为您准备了解决方案。
- **隐私盾牌：** 与免费的公共网页界面（您的对话通常用于训练模型）不同，通过 **Zeabur AI Hub** 连接 API 可确保企业级的隐私。您的对话历史、敏感文件和上下文都安全地储存在您自己的 **Zeabur 项目数据库**中，而不是供应商的服务器上。您拥有自己的数据，并且它与 AI 供应商保持隔离。
- **使用情境：** 想象一下，您正使用 GPT-4o 赶着截止日期，结果 OpenAI 遭遇全球宕机。下一步除了干等，或许只能发个推特 (X) 或 Threads 抱怨一下。
- **我们提供一个解决方案：** 有了 **Zeabur AI Hub**，您别担心会陷入这种困境。我们提供**超过 20 种不同的 AI 模型**，如果一个巨头倒下，您还有其他大型模型随时待命。您可以简单地在 Open Web UI 中切换到 Claude 3.5、Gemini 或 Llama 3 并立即继续工作。您永远不必担心“没有 AI 可用”。

### 3. “分割视图”（同时与两个模型对话）
这是展示 Zeabur AI Hub 与 Open Web UI 结合威力的最佳单一功能。
![side by side comparison.png](/archive/images/aceda91d440a5292.avif)

- **这是什么：** 您可以分割屏幕，同时向几个不同的模型询问*同一个提示词*。
- **如何尝试：** 将左侧设置为 Gemini 3 Pro Preview，右侧设置为 GPT-5。要求它们写一段代码或一封营销邮件。它们会并行运作，您将立即看到哪个“大脑”更适合您的特定任务。这让您从用户变成了评委。

## 如何将 Open Web UI 设定连接至 Zeabur AI Hub
将 Open Web UI 与 Zeabur AI Hub 整合，让您能无缝管理本地 LLM 模型与聊天界面。请按照本指南操作，在几分钟内完成实例的运行与连接。

### 步骤 1：部署 Open Web UI
首先，您需要一个正在运行的 Open Web UI 服务。您可以使用 Zeabur 预先配置好的模板进行一键部署。
- 点击 [Open Web UI 模板页面](/zh-CN/catalog/templates/open-webui) 上的 **Deploy** 按钮。
- 等待部署完成，然后打开 Zeabur 提供的域名链接。

### 步骤 2：进入管理员面板 (Admin Panel)
网站上线后，请打开该网址。如果您是第一次访问该实例，系统会提示您建立管理员账号。
1. 注册/登录您的 Open Web UI 实例。
2. 点击左下角或右上角的 **个人头像 (Profile Icon)**（位置取决于版本）。
3. 从菜单中选择 **Admin Panel**。

### 步骤 3：进入设置 (Settings)
在管理员仪表板中：
- 在导航栏中找到 **Settings** 按钮（通常显示为齿轮图标）。
- 点击它以打开设置菜单。

### 步骤 4：配置连接 (Connections)
为了连接到 Zeabur AI Hub，我们需要修改外部连接设置。
1. 点击设置菜单内的 **Connections** 标签页。
2. 找到与 OpenAI 兼容 (OpenAI-compatible) 的区块。
3. 点击 **+ (加号)** 或切换开关以新增一个 API 连接来源。

### 步骤 5：生成 Zeabur AI Hub 凭证
您需要一组 API 密钥，让 Open Web UI 能与 Zeabur 的模型进行通讯。
1. 打开新的浏览器标签页并前往您的 **Zeabur Dashboard**。
2. 导航至 **AI Hub** 区块。
3. 建立一个新的 API Key（如果尚未建立），并复制 **API Key** 和 **API Endpoint (Base URL)**。

### 步骤 6：填入凭证
回到 Open Web UI 的 **Connections** 标签页，将刚才生成的凭证粘贴到对应的字段中：
- **Base URL:** 在此粘贴 Zeabur AI Hub 的 Endpoint URL（例如 `https://hnd1.aihub.zeabur.ai/`）。
- **API Key:** 在此粘贴您专属的 Zeabur AI Hub API Key。

### 步骤 7：保存并验证
1. 点击屏幕底部的 **Save** 按钮。
2. 若要验证连接，可点击 **Verify** 按钮（若有的话），或直接回到主聊天界面。
3. 从下拉菜单中选择模型；您现在应该能看到来自 Zeabur AI Hub 的可用模型了。

现在，您已经准备好使用由 Zeabur AI Hub 驱动的 Open Web UI 进行对话！

## 结论：两者结合技术大于一
- **Open Web UI** 提供 **体验**（聊天、RAG、历史记录、语音、图像生成）。
- **Zeabur AI Hub** 提供 **基础设施**（标准化、可靠性、成本控制、安全性）。

**简而言之：** 使用 Open Web UI 而不搭配 Zeabur AI Hub，就像缺条腿，走路总有些颠簸。将它们搭配使用，就像享用一块顶级牛排并配有多种佐料，随时随地自动切换口味，而且一切由您管理。

**Open Web UI** 是一个开源、可自托管的用户界面，旨在让您完全按照自己的方式与大型语言模型（LLM）互动。这正是 Zeabur 登场的时候，一键点击，Ready To Go。

---

### 比较：Open Web UI vs. ChatGPT/Claude 官方网页版

| 功能 | Open Web UI | 官方网页界面 (ChatGPT / Claude) |
| --- | --- | --- |
| **隐私** | **高。** 对话历史储存在您的本地设备上。 | **低/中。** 您的对话储存在他们的服务器上，且可能会被用于训练（除非选择退出）。 |
| **模型** | **无限。** 混合搭配本地模型 (Ollama) 和云端 API (OpenAI, Anthropic, Google)。 | **锁定。** 您只能使用该特定公司提供的模型。 |
| **成本** | **免费软件。** 您只需为自己的硬件或 API 使用 Token 付费。 | **订阅制。** 通常约 $20 美元/月才能使用最佳模型。 |
| **体验** | **可定制。** 感觉可能比较“硬核 (Techy)”。您需自行管理连接。非常适合高级用户。 | **精致。** “即开即用”。极度流畅，无需任何设置。 |
| **独特技术** | **流水线 (Pipelines)。** 您可以编写脚本来改变 AI 回应的方式（例如：“总是翻译成法文”）。 | **原生功能。** Claude 的“Artifacts”（即时代码预览）或 ChatGPT 的“语音模式”通常比开源替代品更流畅。 |

## 总结
如果您是开发者、隐私爱好者或希望拥有完全控制权的高级用户，请使用 **Open Web UI**。如果您想要零摩擦、简单的体验，且不介意订阅费用，请使用 **ChatGPT/Claude 网页版**。
