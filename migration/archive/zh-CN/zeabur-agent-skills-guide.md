# 你的 Coding Agent 现在能帮你管服务器了——Zeabur Agent Skills 完整指南

> 从 Vibe Coding 到 Vibe Deploying——装一组 Claude Code skills，Claude Code 就能租机、部署、管数据库、绑域名，用自然语言搞定所有 AI DevOps 操作。

<AIHubShutdownNotice />

**TL;DR：** Zeabur Agent Skills 是一组 Claude Code skills（用 markdown 写的指示文件），装好之后你的 Claude Code 就能租服务器、部署项目、启用 AI 模型、管数据库、买域名——全部在终端里完成，不用打开任何 Dashboard。

**名词速查：**
- **Claude Code**：Anthropic 的 coding agent
- **Agent Skills**：Anthropic 的功能——用 markdown 指示文件教 Claude Code 新能力
- **Zeabur Agent Skills**：我们做的一组 Agent Skills，教 Claude Code 怎么操作 Zeabur

---

## 为什么你的 Coding Agent 还是没办法帮你部署？

Cursor、[Claude Code](https://www.anthropic.com/claude-code)、GitHub Copilot 这几年把写代码的门槛压得非常低。一个人配一个 coding agent，几小时就能产出过去一整个团队要花好几周才写得出来的代码。vibe coding 对很多开发者来说已经是日常。

但写完之后呢？**写代码越来越容易，跑起来却还是一样难**——截至 2026 年初，Zeabur 上已经有 10,000+ 名开发者用 AI agent 处理部署和运维，这个数字还在往上走。

你的 agent 能帮你写出整套票务系统，却开不了一台服务器，你还是得自己进 AWS Console 选机型、到 Dashboard 贴环境变量、去 DNS 面板设域名，再回到终端确认服务还活着。AI 的落差点不在写代码，**而在写代码之后的一切**。

Zeabur 不是另一个部署平台，而是你的 **AI DevOps Engineer**——团队里那个负责搞定基础设施、部署、日常运维的角色，只是这次换成 AI 在做。不是一颗部署按钮，是会判断、会排错、会决策、也能直接动手的自动化运维。

**Agent Skills** 是这个方向的第一步——一组基于 [Anthropic 的 Agent Skills 功能](https://www.anthropic.com/news/skills)做出来的 skill（用 markdown 写的指示文件），装在你的 Claude Code 里，教你的 coding agent 怎么操作 Zeabur CLI，租服务器、部署应用、管数据库、设域名，全部用自然语言对话搞定。

---

## 如何安装 Zeabur Agent Skills？

整个东西是一个 Claude Code plugin（用 `claude plugin` 命令装一次就好），里面封装了 30+ 个 skill——每个 skill 是一份 SKILL.md，教 Claude Code 怎么执行一项特定的 Zeabur 操作。不用申请 API key、不用维护配置文件，几秒钟就能让 Claude Code 多出操作 Zeabur 的能力。完整的 CLI 参数和 plugin 生态收在 [Zeabur Claude Code Skills 文档](https://zeabur.com/docs/developer/claude-code-skills)，下面列出日常会用到的几种安装方式：

**Claude Code（推荐）：**

```bash
claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur
```

也可以直接在 Claude Code 里用 `/plugin` slash command 安装。

> 已经装过？更新到最新版：`claude plugin update zeabur@zeabur`

装完之后你不用手动选择，Claude Code 会自动扫描 skills、遇到相关任务时加载对应的 SKILL.md。skills 只是知识层——告诉 Claude Code 什么时候该调用哪个 `npx zeabur` 命令，真正执行的还是你本地的 Zeabur CLI。

---

## Zeabur Agent Skills 能做什么？

装完之后 Claude Code 会多出 **30+ 个会在需要时自动读取的 skill**——vibe deploying（把 vibe coding 那种自然语言工作流延伸到部署、运维、排错）这件事就从这里开始。先看一张表，感受一下从 vibe coding 到 vibe deploying 的差距有多大：

| 任务 | 传统做法 | Agent Skills |
|------|---------|-------------|
| 租服务器 | 开 5 个标签页比价，手动开机，15 分钟 | 一句话，30 秒 |
| 部署应用 | 写 Dockerfile + CI/CD，30 分钟起 | 一句话，38 秒 |
| 接 AI API | 注册 OpenAI + 绑卡 + 管 Key | 一句话，自动配置 |
| 管数据库 | 开 pgAdmin 连接写查询 | 一句话，终端直接跑 |
| 买域名 + 绑定 | 4 个界面来回切，20 分钟 | 一句话，2 分钟 |
| 排错 | SSH + 看日志 + 改配置 + 重启 | 一句话，自动诊断修复 |

下面每个场景都是从 vibe coding 过渡到 vibe deploying 的一个切面——看 Claude Code 怎么从 coding agent 变成你的 AI DevOps Engineer。

### 怎么在终端里比较 + 租一台服务器？

传统做法是开五个标签页，AWS、Hetzner、Linode、DigitalOcean 各查一遍，比完配置还要手动开机设 SSH，整个流程至少十五分钟。

现在你只要说：
> 「帮我列出 Linode、GCP、Hetzner 的 2 vCPU / 4 GB 服务器选项，比一下价格和地区」

Claude Code 会实时查各家的方案、地区、价格、网络出站流量，整理成表格给你。看到合适的再补一句「帮我租 Helsinki 那台 Hetzner」就完成，整个过程不用离开终端，也不用打开任何 Dashboard。

![Claude Code 从终端比较 Hetzner、Linode、GCP 的服务器方案与地区](https://cdn.zeabur.com/blogs/zeabur-agent-skills-guide/1.png)

### 怎么一句话部署 Claude Code 刚写好的应用？

你花了一个下午用 Claude Code 写出一个完整的 Next.js 应用，到了部署这步，以前你得去学 Docker、配 CI/CD、搞懂构建命令，光前置准备就半小时起步。

现在你只要说：
> 「把这个项目部署到我的 Hetzner 服务器」

Claude Code 自动识别框架、处理构建和上传，**38 秒后应用就跑在 `https://my-app.zeabur.app`**，如果 Dockerfile 有问题，Agent Skills 还会帮你自动生成或修复。想看 vibe coding 一路做到 SEO 上线的进阶案例，[这篇 Next.js + Ghost 实战](https://zeabur.com/blogs/vibe-coding-ai-zeabur-nextjs-react-ghost-seo)从头跑过一遍。

### 怎么不申请 API Key 就用上 GPT-4o 和 Claude？

应用需要 AI 功能，但你不想再去 OpenAI 另外注册账号、绑信用卡、管多一组 Key，这些前置动作加起来又是一段被打断的工作流。

你只要说：
> 「我的 app 需要 AI 功能，帮我配置 API」

Claude Code 会启用 Zeabur AI Hub，自动配好 `OPENAI_API_KEY` 和 `OPENAI_BASE_URL` 环境变量，你的应用可以直接用标准 OpenAI SDK 调用 GPT-4o、Claude、[Gemini](https://deepmind.google/technologies/gemini/)、DeepSeek——**不用改一行代码，费用直接记在 Zeabur 账户上**。反过来也行，[直接让 Claude Code 本身跑在 AI Hub 上按量付费](https://zeabur.com/blogs/use-claude-code-with-ai-hub)，一个 token 都不浪费。

### 怎么在终端里直接查数据库、跑 SQL？

传统做法是先找到数据库的连接字符串，开 pgAdmin 或 DBeaver 连上去，然后才能开始写查询，光是「把环境准备好」这件事就要好几分钟。

现在你只要说：
> 「数据库里有什么？帮我新增一个测试账号」

Claude Code 直接进你的 PostgreSQL 容器、列出数据表、跑 INSERT、回报结果。更复杂的查询也能用自然语言下——「列出上周新注册但没付费的 user」、「把 event 表中 duration 超过 5 秒的记录捞出来分组」——Claude 会帮你拼 SQL、跑查询、把结果整成表。`mongosh`、`redis-cli`、`mysql` 全部一个模式走，**你的终端就是你的数据库管理工具**。

### 应用出错了，怎么让 agent 帮你排错？

半夜通知来了，应用一直回 500，传统做法是 SSH 进容器、看日志、找根本原因、改配置、重启，一套下来至少半小时，前提还得记得那些命令怎么敲。

你只要说：
> 「app 一直回 500，帮我查」

Claude Code 会自动拉运行日志、定位错误（比如 `JWT_SECRET` 环境变量是空的）、设好正确的值、重启服务、跑测试确认，**整个排错流程一段对话搞定**。

### 怎么买域名、配 DNS、绑定服务一次搞定？

传统做法是先去 Namecheap 买域名、再到 DNS 面板加 A record、回部署平台绑定、等 SSL 证书签发——四个步骤分散在至少四个不同界面。

你只要说：
> 「买 myapp.dev 并指向我的 app」

Claude Code 搜索可用域名、完成注册（$8.99/年）、配好 DNS record、绑到服务上、启用 SSL，**一段对话，四步全部完成**。

<BlogSignupCTA
  title="想第一时间收到新 skill 更新？"
  description="Agent Skills 每次推出新 skill、重要升级、或跟 Claude 的新整合时，留 email 的人第一批收到，除此之外不打扰你。"
  buttonText="订阅 skill 更新推送"
  note="一封确认信，之后只在有新东西时才寄。"
  surveyId="019da9c2-70d6-0000-a7aa-8afc367124a9"
/>

---

## 出错了怎么办？agent 的排错能力有多强？

上面的场景看起来都很顺，但现实中部署一定会踩坑，Agent Skills 真正的价值不只是顺利时帮你省时间——**是出问题时帮你找到答案**。

三个最常见的部署踩坑场景：

**Port Mismatch——部署成功但连不上**

应用跑在 8080，但代理默认转到 3000，结果就是 `dial tcp: connection refused`，这是部署新手最常踩的坑。Agent Skills 的 `port-mismatch` 诊断能力会自动比对应用监听的 port 和代理配置，找到不一致直接修，你只要说「服务连不上」就好。

**启动顺序问题——数据库还没好，应用先启动了**

应用启动时尝试连 PostgreSQL，但数据库容器还在初始化，于是报 `connection refused`，重启一次可能好了，但下次部署又会遇到。Agent Skills 的 `startup-order` 能力会识别这个模式，帮你配好正确的服务依赖顺序，从根本解决问题，而不只是绕过去。

**Migration 卡住——服务一直显示「等待中」**

应用预期另一个 migrator 服务先跑完数据库迁移才启动，但 Zeabur 不知道这个依赖关系，导致服务卡在等待状态。Agent Skills 识别到迁移等待的模式后，会引导你配好 migrator 服务，或直接在容器内跑迁移命令。

这些不是假设性的问题，是 Zeabur 支持团队每天在处理的真实案例，Agent Skills 做的就是把这些排错经验内建成自动化的诊断流程。

---

## Zeabur Agent Skills 完整能力一览：30+ 项 Skills

| 类别 | Skills | 说明 |
|------|--------|------|
| **部署** | deploy, dockerfile, template-deploy, deployment-logs, template-backup, database, object-storage | 部署本地项目或 GitHub repo、自动生成 Dockerfile、部署 marketplace 模板、部署数据库 / 对象存储、查日志 |
| **服务器** | server-catalog, server-rent, server-list | 浏览方案定价、租服务器、查状态 / 重启 / SSH |
| **服务管理** | service-list, service-delete, service-exec, service-metric, restart, update-service | 列服务、进容器跑命令、查 CPU / Memory、重启、更新配置 |
| **域名与 DNS** | domain-url, domain-register, domain-dns, email | 绑域名、注册域名、管 DNS record、配置 Zeabur Email (ZSend) |
| **环境变量** | variables | CRUD 环境变量 |
| **AI 服务** | ai-hub | 管 AI Hub 租户、API Key、充值、用量查询 |
| **项目管理** | project-create, project-delete | 创建或删除项目 |
| **模板** | template, template-publish | 编写验证模板 YAML、publish 到 marketplace |
| **排错** | port-mismatch, startup-order, migration, auth | 修 port 不匹配、启动顺序、migration 卡住、登录验证 |

这 30+ 个 skill 全部开源在 [github.com/zeabur/agent-skills](https://github.com/zeabur/agent-skills)（MIT license）——想加哪个 skill、或觉得某个 skill 的执行逻辑可以更好，欢迎发 PR 过来。

---

## Zeabur Agent Skills 对你意味着什么？

团队情况不一样，切入点也不一样——下面两条路是平行的，不是进阶关系。

### Self-Serve Builder：团队里有工程师，只想把部署搞定

你可能是一个人全栈的独立开发者，也可能是三五人的 AI 创业团队，共同点是**团队里有人能写代码，但没有人该把时间花在 DevOps 上**。

你同时在跑好几个项目，每个都要重复一遍「开机 → 配置 → 部署 → 绑域名」的循环，花在基础设施上的每一分钟都是没花在产品上的。Agent Skills 让你把这整块丢给 AI，每个项目只需要一段对话，订阅 Team Plan 就能把整个团队接进来。

成本算一下：Hetzner 服务器 $9/月、域名 $8.99/年、AI Hub 按量付费——一个 MVP 的基础设施压在 $15/月以内完全做得到。对比一下，请一个 junior DevOps 一个月要几千美金；你自己泡在 Dashboard 的时间更难算，但你知道那个数字不会小。

### Enterprise Client：痛点很清楚，但团队里没有工程师

你能一句话讲出想用 AI 解决什么问题——自动化客服分流、内部报表工具、业务数据分析——但团队里没有人懂 `npx`、看不懂终端。过去这类需求只有两条路：等 IT 排队，或花几十万做项目外包。

上面那 30+ 项 skill，你不用自己学。Agent Skills 改变的不只是工程师的工作流，也改变了 Zeabur 交付 Enterprise 客户的方式。每个月一次半天工作坊，由 Forward Deployed Engineer（FDE——源自 Palantir 的角色，工程师驻点在客户现场把东西跑起来）陪你跑。你提需求。FDE 在现场用这组 Agent Skills 操作。产品当天就跑在你的域名上。不是交规格等三个月回应，是半天之内看到第一版。

这不是项目外包——基础设施、repo、账号都在你这边，FDE 只是把 agent 跟你的业务语言接起来。做完一两轮，日常迭代你的运营同事自己跟 agent 对话就能推进，不再卡在「找不到人改」的循环。

---

## 如何靠 Zeabur Agent Skills 一段对话从零到 production？

把这段直接贴到你的 Claude Code 里：

```
帮我在 Hetzner Helsinki 租一台 2 vCPU / 4 GB 的服务器，然后把我当前的项目部署上去。
部署完成后，帮我启用 AI Hub 接 API、加上发信功能、买 myapp.dev 并绑定到服务上，
最后部署一个 PostgreSQL 数据库并连接到应用。
```

Claude Code 会依次执行：租机（$9/月）→ 识别框架并部署 → 启用 AI Hub 并配置环境变量 → 建 Zeabur Email 并注入 SMTP 凭证 → 注册域名、配 DNS 和 SSL → 部署数据库并连接 `DATABASE_URL`。

**总花费：** 服务器 $9/月 + 域名 $8.99/年。一段话，全程不开 Dashboard。

---

## 怎么开始用 Zeabur Agent Skills？

```bash
claude plugin marketplace add zeabur/agent-skills && claude plugin install zeabur@zeabur
```

装完打开 Claude Code，开始跟你的基础设施对话。完整功能展示和案例库看 [zeabur.com/skills](https://zeabur.com/skills)。

<BlogSignupCTA
  title="Skills 都装好了？准备上线服务"
  description="一段对话就能租服务器、部署、管数据库——Free Plan 起步够用，团队规模上来再订 Team Plan。"
  buttonText="免费开始使用"
  note="不需要信用卡。"
  secondaryHref="/pricing"
  secondaryText="想扩展到整个团队？看方案"
/>
