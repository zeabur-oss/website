# Fireplexity：AI 驱动搜索的开源解答

> 使用 Fireplexity 和 Zeabur 部署并自定义您的 AI 驱动答案引擎。

### Fireplexity：AI 驱动搜索的开源解答

厌倦了在无尽的链接中筛选，只为寻找一个简单的答案吗？Fireplexity 将改变这一切。作为一个开源的“答案引擎”，它能直接为您的问题提供附有来源引用的摘要式答案。它是 Perplexity AI 等工具的强大替代品，但有一个关键区别：您可以自行托管，让您完全掌控自己的数据及其运作方式。

Fireplexity 由 Firecrawl 网络爬虫服务背后的团队打造，专为希望创建自定义 AI 搜索体验的开发者和任何人而设计。

**核心功能：**

- **开源与自行托管：** 您可以取得完整的代码库，进行完全的自定义，并自由地在您自己的服务器上运行。
- **实时网页搜索：** Fireplexity 使用 Firecrawl API 实时爬取网页，以提供最新的可用信息。
- **AI 综合答案与引用：** 它使用像 GPT-4o-mini 这样的 AI 模型来生成清晰的答案，并且每一条信息都会链接回其原始来源以便轻松验证。您甚至可以换成其他与 OpenAI 兼容的模型。
- **快速且易于部署：** 凭借现代化的技术栈，您可以在几分钟内启动并运行您自己的答案引擎。

**您能用它做什么？**

可能性是无穷的。您可以为公司的知识库建立一个强大的内部搜索引擎，为特定领域创建一个专门的研究工具，甚至为您的社区开发一个小众市场的搜索引擎。简而言之，Fireplexity 赋予您建立自己智能化、自定义搜索体验的能力。

## 如何在 Zeabur 上部署 Fireplexity：完整指南

Zeabur 是一个对开发者友好的平台，让您能以最少的力气部署应用程序。在本指南中，我将引导您通过简单的步骤在 Zeabur 上部署 Fireplexity 模板。

### 事前准备

- 一个 Zeabur 账户
- Groq API 密钥
- Firecrawl API 密钥

### 步骤一：开始使用 Zeabur

首先，如果您还没有 Zeabur 账户，请先建立一个。Zeabur 提供了一个用户友好的界面，您可以在其中部署各种应用程序，而无需处理复杂的配置。

### 步骤二：部署 Fireplexity 模板

- 在 Zeabur 的模板市场中找到 Fireplexity 模板
- 点击“部署”按钮开始部署流程
- 按照屏幕上的指示继续进行部署

![](https://cdn-console.zeabur.com/f/MJgTx/Screenshot%202025-09-09%20at%209.09.55%E2%80%AFAM.png)

### 步骤三：设置 Groq API 密钥

您需要设置您的 Groq API 密钥才能让 Fireplexity 正常运作：

- 前往 https://console.groq.com/home 并注册一个账户

  ![](https://cdn-console.zeabur.com/f/qk3tW/Screenshot%202025-09-08%20at%203.36.46%E2%80%AFPM.png)

- 登录后，通过仪表盘创建您自己的 Groq API 密钥

  ![](https://cdn-console.zeabur.com/f/40ETq/Screenshot%202025-09-08%20at%203.38.19%E2%80%AFPM.png)

- 复制该 API 密钥，因为您在 Zeabur 上设置 Fireplexity 时会需要它

### 步骤四：设置 Firecrawl API 密钥

同样地，您也需要设置 Firecrawl API 密钥：

- 通过 Firecrawl 的注册页面建立一个新账户

  ![](https://cdn-console.zeabur.com/f/xyrcy/Screenshot%202025-09-08%20at%203.32.57%E2%80%AFPM.png)

- 在您的用户仪表盘左侧面板中找到“API keys”按钮

  ![](https://cdn-console.zeabur.com/f/5JWsW/Screenshot%202025-09-08%20at%203.33.13%E2%80%AFPM.png)

- 生成并复制您的 Firecrawl API 密钥

![](https://cdn-console.zeabur.com/f/JYdhk/Screenshot%202025-09-08%20at%203.33.18%E2%80%AFPM.png)

### 步骤五：配置您的部署

取得两个 API 密钥后：

- 回到您的 Zeabur 部署设置页面
- 在提示时输入 Groq 和 Firecrawl API 密钥
- 根据您的具体使用案例需要，配置任何额外的选项
  ![](https://cdn-console.zeabur.com/f/nRNCa/Screenshot%202025-09-08%20at%203.30.47%E2%80%AFPM.png)

### 步骤六：完成部署

所有设置完成后：

- 完成部署流程

  ![](https://cdn-console.zeabur.com/f/a5Kfp/Screenshot%202025-09-08%20at%203.41.29%E2%80%AFPM.png)

- Zeabur 将自动处理部署过程，包括构建和托管您的 Fireplexity 实例
- 等待部署完成——这通常只需要几分钟

  ![](https://cdn-console.zeabur.com/f/BkGUz/Screenshot%202025-09-08%20at%209.54.36%E2%80%AFPM.png)

### 步骤七：访问您的 Fireplexity 实例

成功部署后：

- Zeabur 将提供一个 URL 让您访问您的 Fireplexity 实例

![](https://cdn-console.zeabur.com/f/gRbT3/Screenshot%202025-09-08%20at%209.54.28%E2%80%AFPM.png)

- 您可以选择性地通过 Zeabur 的域名管理系统设置自定义域名

![](https://cdn-console.zeabur.com/f/7yDfG/Screenshot%202025-09-09%20at%209.20.20%E2%80%AFAM.png)

### 步骤八：开始使用 Fireplexity

- 现在您可以通过 [Zeabur.com](http://Zeabur.com) 访问 Fireplexity

![](https://cdn-console.zeabur.com/f/WrBTO/Screenshot%202025-09-08%20at%209.54.46%E2%80%AFPM.png)

- 您可以使用 Firecrawl API 进行网页爬取搜索内容，并查看由 Groq 生成的结果

![](https://cdn-console.zeabur.com/f/w6kC6/Screenshot%202025-09-08%20at%209.55.32%E2%80%AFPM.png)

### 在 Zeabur 上部署的优势

Zeabur 为您的 Fireplexity 部署提供了多项优势：

- 根据需求自动扩展
- 无需复杂配置的内置 CI/CD
- 按实际使用量付费的定价模型
- 简易的域名管理
- 通过网页控制台 GUI 进行文件管理

**开发者体验**

- 直观的仪表盘，用于管理项目和服务
- 实时部署日志和状态监控
- 为 Web 应用程序自动生成域名
- 支持多种编程语言（Node.js、Python、Go、PHP、Rust、.NET 等）

**灵活的基础设施**

- 采用按使用量付费模式的共享集群
- 可选择连接您自己的专用服务器以获得固定价格
- 提供全球区域以获得最佳性能

**具成本效益的定价**

- 开发者计划：每月 5 美元 + 共享资源的使用费
- 专用服务器：固定的月度定价，成本可预测
- 只为您实际使用的部分付费

**丰富的模板库**

- 为热门服务（数据库、自行托管工具）提供预先配置的模板
- 快速部署如 PostgreSQL、MySQL、n8n、Supabase 等服务
- 无需手动进行复杂的配置

**扩展性与可靠性**

- 根据需求自动扩展
- 内置监控和健康检查
- 专业的基础设施管理

**简易性与速度**

- 直接从 GitHub 存储库或上传的源代码进行部署
- 自动检测框架并生成 Dockerfile
- 只需最少的配置即可一键部署

无论您是部署一个简单的静态网站、一个复杂的全栈应用程序，还是需要像数据库这样的支持服务，Zeabur 都能简化整个部署流程，让您可以专注于构建，而不是管理基础设施。

通过这些步骤，您应该可以在 Zeabur 的平台上拥有一个功能齐全的 Fireplexity 实例。整个过程设计得非常直观，让您可以专注于使用 Fireplexity，而不是管理其部署基础设施。
