---
title: 你的 AI Agent 會管伺服器了嗎？Zeabur 四月份兩大更新
date: 2026-04-20
---

From Vibe Coding to Vibe Deploy

## **你的 Coding Agent 現在能幫你管伺服器了**

Dear Builder，

這封信給這個月還在 Zeabur 上部署的 14,000+ builder。我們這個月有兩個重大更新：

1. 全力推進 **Zeabur Agent Skills** 的迭代，同時邀請社群夥伴一起 shape
2. 本週三即將釋出的重大更新

今天這封信先講第一個。

更新 1 · 今天

Agent Skills 是我們往 Agentic DevOps 走的第一個具體產品——你的 agent 能寫完整個票務系統、卻開不了一台伺服器，Skills 補的就是這塊；裝上之後 Claude Code 就能直接租伺服器、部署、啟用 AI、管資料庫、買網域，全部在終端機完成。

## 一行指令裝好

打開終端機貼上這段：

`claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur`

裝完 Claude Code 立刻多出 **28 項可呼叫的 skill**——從租伺服器、部署、AI Hub、網域、資料庫到除錯。

## 從 Vibe Coding 到 Vibe Deploy 的差距有多大？

| 任務       | 傳統做法                      | Agent Skills |
| -------- | ------------------------- | ------------ |
| 租伺服器     | 5 個分頁比價，15 分鐘             | 一句話，30 秒     |
| 部署應用     | Dockerfile + CI/CD，30 分鐘起 | 一句話，38 秒     |
| 接 AI API | 註冊 + 綁卡 + 管 Key           | 一句話，自動設定     |
| 買網域 + 綁定 | 4 個介面，20 分鐘               | 一句話，2 分鐘     |
| 除錯       | SSH + 看 log + 改 config    | 一句話，自動診斷修復   |

## 一段對話從零到 production

把下面這段貼進 Claude Code：

`幫我在 Hetzner Helsinki 租一台 2 vCPU / 4 GB 的伺服器， 然後把我目前的專案部署上去。部署完成後， 啟用 AI Hub 接 API、加上寄信功能、 買 myapp.dev 並綁定到服務上，最後部署一個 PostgreSQL 資料庫並連結到應用程式。`

依序執行：租機 → 部署 → AI Hub → 寄信 → 買網域 → 資料庫連結 `DATABASE_URL`；成本 $9/月 + $8.99/年，零個 Dashboard。

Skills 還在每週迭代——我們邀請你[成為貢獻者](https://github.com/zeabur/agent-skills)，讓你的 Agent 變更聰明！想看完整的 28 項 skill 能力地圖：

更新 2 · 本週三

Agent Skills 每週都在迭代——當 agent 真的能接手部署、維運、資料庫跟除錯，「方案」本身也得跟著重新想一次。

我們花了一季想清楚怎麼分，順便推一批產品更新；重點不是加新功能，是重新想一遍你怎麼用 Zeabur。

四個等級，對應不同階段的 builder：

- **Free** — 剛起步、還在摸索的 builder
- **Dev** — 要穩定環境、監控、備份的獨立開發者
- **Pro** — 想把 AI agent 跟 Agentic DevOps 推到極致的人
- **Team** — 需要協作跟權限管理的團隊

每一層同步解鎖：更高階的部署能力、更完整的可觀測性跟除錯、更細的用量與成本控制。

為什麼要重新分？下一階段的 DevOps 不再是一個人跟 terminal 硬拼，而是 builder 一句話丟給 agent；方案分層就是讓你依照想把多少事丟給 agent，選對應的能力等級。

本週三釋出，升級按鈕還沒開，先讓你知道我們在想什麼；當天會有限時回饋活動，讓長期支持 Zeabur 的你用最划算的方式升級。

Keep building,

Yuanlin & Team Zeabur

Taipei · 下週活動

Deploy and Chill: Zeabur Hacknight

Zeabur 第一場 hacknight，專門做給 Zeabur power user 的開放式晚間聚會——舞台上 5 位講者各 5 分鐘分享自己在 build 什麼，舞台下是自由桌邊交流。想上台？自己填 lineup，由參加者決定。

**時間：**&#x34;/29（三）18:30 進場 · 19:00 開始 · 20:55 結束

**地點：**&#x5A;eabur Office · Taipei
