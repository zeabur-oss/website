---
title: 拒絕月費綁架：用 Zeabur 實現 Claude Code「按量付費」
description: 免月費，透過 Zeabur AI Hub 按量付費執行 Claude Code CLI。
date: 2026-1-1
author: Kyle Chung
---

> [Zeabur AI Hub 已停止服務](/zh-TW/archive/changelog/aihub-shutdown)

Anthropic 推出了 **Claude Code 之後**。工程師社群共同認同他是最強的 AI 開發工具之一 ，讓你能直接在終端機 (Terminal) 中透過 AI 輔助來寫程式。然而，通常要使用Claude Code 並且搭配最強的模型（如新的 Sonnet 或 Haiku 4.5）是需要訂閱 **Claude Pro（每月 $20 美金）**。

但如果你只是想嚐鮮呢？或者你寫 Code 的頻率沒高到需要每個月繳這筆固定費用？

本篇教學透過將 Claude Code 串接到 **Zeabur AI Hub**，你可以使用 **「按量付費 (Pay-as-you-go)」** 的方式來使用同一套工具。沒有固定月費——你只需要為實際使用的 Token 付費。

以下是兩分鐘內的設定教學。

## 🧱 前置需求

1. **安裝 Claude Code**：

    ```bash
    npm install -g @anthropic-ai/claude-code

    ```

2. **索取 Zeabur AI Hub API Key**：
    - 前往你的 Zeabur Dashboard 取得你的 **AI Hub API Key**。
3. **選擇你的端點 (Endpoint)**：

    Zeabur 目前提供兩個端點。為了在 Terminal 獲得最快的回應速度，請選擇地理位置離你最近的一個：

    - **亞洲 (東京):** `https://hnd1.aihub.zeabur.ai/`
    - **美西 (舊金山):** `https://sfo1.aihub.zeabur.ai/`

---

## ⚙️ 快速設定指南

我們需要告訴 Claude CLI 改連線到 Zeabur 的伺服器，而非預設的 Anthropic 伺服器。

> **注意：** 請務必同時設定 `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1`。若缺少此變數，Claude Code 會送出 AI Hub gateway 尚未支援的實驗性 beta header，導致出現 `invalid beta flag` 錯誤。

### 選項 A：單次嚐鮮（暫時性）

如果你只是想在目前的視窗測試一下水溫，不想儲存任何設定：

```bash
# 選擇 hnd1 (亞洲) 或 sfo1 (美國)
export ANTHROPIC_BASE_URL="https://hnd1.aihub.zeabur.ai/"
export ANTHROPIC_AUTH_TOKEN="你的_Zeabur_AI_Hub_API_Key"
export CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1

```

### 選項 B：一勞永逸（永久設定）

如果你希望隨時都能使用，可以將設定加入你的 Shell 設定檔中。

1. 開啟你的 shell 設定檔（例如 `~/.zshrc`）：

    ```bash
    nano ~/.zshrc

    ```

2. 在檔案最下方貼上以下內容：

    ```bash
    # 選擇 hnd1 (亞洲) 或 sfo1 (美國)
    export ANTHROPIC_BASE_URL="https://hnd1.aihub.zeabur.ai/"
    export ANTHROPIC_AUTH_TOKEN="你的_Zeabur_AI_Hub_API_Key"
    export CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1

    ```

3. 存檔 (`Ctrl+O` -> `Enter`) 並離開 (`Ctrl+X`)。
4. 重新載入設定：`source ~/.zshrc`

---

## 💸 開始 Coding（並省荷包）

現在你可以執行 CLI 工具了。你將獲得 Claude 的完整火力，但無需被訂閱制綁住。

```bash
# 使用最新的模型執行
claude --model claude-sonnet-4-5

```

**為什麼這對輕量使用者更划算：**

- **官方訂閱：** $20 美金/月（不管用多少都是固定費率）。
- **Zeabur 方案：** 如果週末寫個小專案，可能只花 ~$0.50 美金。如果這個月沒寫 Code，就是 $0 元。

祝 開發愉快！
