---
title: 你的 AI Agent 会管服务器了吗？Zeabur 四月份两大更新
date: 2026-04-20
---

From Vibe Coding to Vibe Deploy

## **你的 Coding Agent 现在能帮你管服务器了**

Dear Builder，

这封信给这个月还在 Zeabur 上部署的 14,000+ builder。我们这个月有两个重大更新：

1. 全力推进 **Zeabur Agent Skills** 的迭代，同时邀请社群伙伴一起 shape
2. 本周三即将发布的重大更新

今天这封信先讲第一个。

更新 1 · 今天

Agent Skills 是我们往 Agentic DevOps 走的第一个具体产品——你的 agent 能写完整个工单系统、却开不了一台服务器，Skills 补的就是这块；装上之后 Claude Code 就能直接租服务器、部署、启用 AI、管数据库、买域名，全部在终端里完成。

## 一行命令装好

打开终端粘贴这段：

`claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur`

装完 Claude Code 立刻多出 **28 项可调用的 skill**——从租服务器、部署、AI Hub、域名、数据库到排错。

## 从 Vibe Coding 到 Vibe Deploy 的落差有多大？

| 任务       | 传统方式                      | Agent Skills |
| -------- | ------------------------- | ------------ |
| 租服务器     | 5 个标签页比价，15 分钟            | 一句话，30 秒     |
| 部署应用     | Dockerfile + CI/CD，30 分钟起 | 一句话，38 秒     |
| 接 AI API | 注册 + 绑卡 + 管 Key           | 一句话，自动配置     |
| 买域名 + 绑定 | 4 个界面切换，20 分钟             | 一句话，2 分钟     |
| 排错       | SSH + 看 log + 改 config    | 一句话，自动诊断修复   |

## 一段对话从零到 production

把下面这段粘进 Claude Code：

`帮我在 Hetzner Helsinki 租一台 2 vCPU / 4 GB 的服务器， 然后把我目前的项目部署上去。部署完成后， 启用 AI Hub 接 API、加上发邮件功能、 买 myapp.dev 并绑定到服务上，最后部署一个 PostgreSQL 数据库并连接到应用。`

依序执行:租机 → 部署 → AI Hub → 发信 → 买域名 → 数据库连接 `DATABASE_URL`;成本 $9/月 + $8.99/年,零个 Dashboard。

Skills 还在每周迭代——我们邀请你[成为贡献者](https://github.com/zeabur/agent-skills)，让你的 Agent 变更聪明！想看完整的 28 项 skill 能力图：

更新 2 · 本周三

Agent Skills 每周都在迭代——当 agent 真的能接手部署、维运、数据库跟排错，「方案」本身也得跟着重新想一次。

我们花了一季想清楚怎么分，顺便推一批产品更新；重点不是加新功能，是重新想一遍你怎么用 Zeabur。

四个等级，对应不同阶段的 builder：

- **Free** — 刚起步、正在探索的 builder
- **Dev** — 需要稳定环境、监控与备份的个人开发者
- **Pro** — 想把 AI Agent 与 Agentic DevOps 用到极致的使用者
- **Team** — 需要协作与权限管理的团队

每一层同时解锁：更高阶的部署能力、更完整的可观测性与排错、更细致的用量与成本控制。

为什么重新设计？下一阶段的 DevOps 不再是一个人跟 terminal 硬拼，而是 builder 一句话交给 agent。方案的分层就是让你依照想把多少事交给 agent，选择对应的能力等级。

本周三发布，升级按钮还没开，先让你知道我们在想什么。发布当天会有限时回馈活动，让长期支持 Zeabur 的你有最划算的方式升级。

Keep building,

Yuanlin & Team Zeabur
