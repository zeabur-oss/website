# 从 Cursor 一键部署项目到 Hetzner 云主机

> 用 Zeabur 的 Cursor 插件，一键部署 Vibe Coding 项目到欧洲最热门的 Hetzner 云主机！

如果你最近也沉迷用 AI 写程序，很可能已经听过 Cursor —— 这款针对开发者打造的 VS Code 替代品，不仅速度快、界面干净，更重要的是，它把 Copilot 和 GPT 模型深度整合到每一个编辑动作里，让你写程序时不再需要一直切来切去。Cursor 几乎成了 AI 时代的预设开发环境，尤其对于那些需要快速实验、部署模型、写 Server、写 Worker 的工程师来说，简直是神器。

但你写出来的 AI 项目，要怎么部署到云端呢？你可能试过 Vercel、Render，甚至是自己手动搞一台 VPS。但今天，我要介绍一种最简单、最稳定、最符合「自己掌握命运」的方式：

> **从 Cursor 一键部署项目到 Hetzner，完全由你控制，但简单到像开一个 Google 文件。**

## 为什么是 Cursor？AI 时代的开发入口

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/cursor.jpg)

Cursor 是基于 VS Code 打造的开发工具，但它的关键差异在于「AI first」设计：

- 你可以直接选一段代码，按下 ⌘K 请 AI 改写、优化、补测试
- Prompt 是第一公民：任何指令都能成为 prompt，串起你和 GPT 的合作
- 对于需要大量试错的 AI 项目（LLM App、Prompt Flow、自训模型）来说，Cursor 提供了一种**流畅又可编程的开发体验**

但开发完之后，怎么把这个项目部署到外部可以访问的服务器上？这时候，就轮到 Hetzner 出场了。

## 为什么选 Hetzner？自架的黄金选择

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/hetzner.jpg)

Hetzner 是一家位于德国的云主机提供商，以**超高性价比**着称。以下是几个特别适合做 AI 项目部署的特点：

- 💸 **价格实惠**：相比 AWS、GCP 等大型云服务，Hetzner 同规格的主机便宜至少一半以上
- 🚀 **性能稳定**：实体裸机或虚拟主机，CPU / RAM 配置清晰透明，不会忽高忽低
- 🔧 **适合长期运行**：不像一些 Serverless 方案会自动睡眠或重启，Hetzner 适合长时间跑数据库、后端 API、架 Bot 等用途
- 🛠️ **自由度高**：可以自己装 Docker、自定义网络、部署任何开源工具，不会受到限制

如果你开始想要「自己掌握部署权」，而不想再用别人家的限制平台，Hetzner 是最好的第一步。

## Zeabur：让 Cursor → Hetzner 部署变得像点餐一样简单

这时候你可能会想，Hetzner 虽好，但不是得自己装 Ubuntu、装 Docker、打 SSH 指令吗？

没错，但现在有更简单的方式 —— **Zeabur 提供了一键对接 Hetzner 的部署功能，搭配 Cursor Plugin，就像把 AI 项目直接按个按钮丢上去一样简单。**

你有两种方式可以部署到 Hetzner：
1. **在 Zeabur 上直接购买 Hetzner 主机**：我们会帮你一键建好机器、配置环境、设置 SSH 密钥和 Docker，你只要专心写程序。
2. **绑定你现有的 Hetzner 机器**：只要输入 IP 和 SSH 密码，我们就会帮你接上去、建立部署桥接器，完全不需要手动设置。

搭配 Zeabur 的 Cursor 插件，你只要在 Cursor 里写完程序、打开 Side Panel，点击「Deploy to Hetzner」，剩下的都交给我们处理。

## 教学步骤：从 Cursor 部署到 Hetzner 的完整流程

### Step 1：安装 Zeabur 的 Cursor 插件

在 Cursor 里打开 Plugin Marketplace，搜索 `Zeabur` 并安装。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/1.png)

安装完成后，你会发现你的 Cursor 侧边栏多了一个 Zeabur Logo 的按钮，里面有一个 Deploy 选项。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/2.png)

### Step 2：登录你的 Zeabur 账号

先在浏览器打开 [https://zeabur.com/login](https://zeabur.com/login)，使用 GitHub 或 Email 登录你的 Zeabur 账号。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/3.png)

### Step 3：购买或绑定 Hetzner 主机

前往 [https://zeabur.com/servers](https://zeabur.com/servers)，点击右上角的「新增」按钮，会出现两个选项：绑定我的服务器、从 Zeabur 购买服务器。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/5.png)

1. 如果你还没有 Hetzner 主机，可以点击「从 Zeabur 购买服务器」，然后选择 Hetzner 和想要的地区和规格：

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/7.png)

2. 如果你已经有 Hetzner 主机，则输入你的 IP、SSH 账号与密码即可绑定

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/6.png)

### Step 4：一键部署

当 Cursor 帮你完成项目开发以后，你只要在 Cursor 里打开 Zeabur 的 Deploy 按钮，它就会自动打开 Zeabur 的 AI Agent 页面：

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/4.png)

你只要很自然的和 AI Agent 对话，选择要部署到哪个项目、哪个服务，它就会帮你完成部署。

### Step 5：完成部署 🎉

部署完成后，你会看到外部网址、自动设置好的 SSL 证书、实时部署记录。项目更新也可以从 Cursor 里一键重新部署。

## 结语：这是 AI 开发者最推荐的部署方式

在 AI 时代，开发门槛降低了，但**部署的门槛依然很高**。尤其是那些需要长时间运作、能自由控制资源的项目，传统平台不是太贵就是太受限。

从 Cursor → Zeabur → Hetzner，这条路让你保有弹性、速度，又不失开发效率，是目前最符合 AI 开发者需求的一条路。
