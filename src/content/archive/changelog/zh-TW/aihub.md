---
title: Zeabur AI Hub 發佈
date: 2025-11-12
---

服務已終止

Zeabur AI Hub 已停止服務，本文提到的 AI Hub 功能與設定方式已無法使用。 [查看停止服務公告 →](/zh-TW/archive/changelog/aihub-shutdown)

![Zeabur AI Hub 概覽](/archive/images/e87a9e5dce59272a.avif)

我們很榮幸地向您介紹 **Zeabur AI Hub**——一個專為開發者打造的統一 AI 模型訪問平台！無需為不同的 AI 服務商分別註冊帳號和管理金鑰，現在您可以透過一個簡單的 API 訪問市面上最受歡迎的 AI 模型。

## 為什麼選擇 Zeabur AI Hub？

### 支援眾多主流 AI 模型

我們支援業界最流行的 AI 模型，讓您可以根據不同的使用場景選擇最合適的模型：

- **Claude 系列**：Claude Sonnet 4.5、Claude Haiku 4.5，提供卓越的對話和推理能力
- **GPT 系列**：包括 GPT-5、GPT-4.1、GPT-4o 等 OpenAI 模型
- **Gemini**：Google 的強大多模態模型，支援文字、視覺、音訊等
- **Grok (xAI)**：來自 xAI 的創新模型
- **DeepSeek**：來自中國的優秀大模型
- **GLM (智譜)**：智譜 AI 的旗艦模型
- **Llama**：Meta 的開源模型系列
- **Qwen (通義千問)**：阿里雲的先進語言模型

一個 API Key，暢享所有模型！我們會持續根據使用者回饋增加更多模型，讓您的選擇更加豐富。

想了解每個模型的詳細功能和特性？訪問 zeabur.com/models 查看完整的模型列表和詳細資訊。

### 極具競爭力的價格

我們提供**市場上最具競爭力的價格**，讓您的 AI 應用開發成本更低。透明定價，按使用量付費，無隱藏費用。您可以隨時在控制台查看詳細的使用記錄和費用明細，所有價格資訊都清晰展示在 AI Hub 控制台中。

![AI Hub 價格透明](/archive/images/2740c382ac651372.avif)

### 多地域端點，超低延遲

我們在全球多個地區部署了 API 端點，讓您的 AI 應用獲得最佳效能：

- **HNDI (東京，日本)**：`https://hnd1.aihub.zeabur.ai/`
- **SFO1 (舊金山，美國)**：`https://sfo1.aihub.zeabur.ai/`

選擇距離您或您的使用者最近的端點，顯著降低 API 請求延遲，提升使用者體驗。我們計畫在未來支援更多地區，敬請期待！

### 清晰的使用追蹤

在 AI Hub 控制台，您可以：

- 查看每日使用量和費用統計
- 追蹤每個 API 請求的詳細資訊（時間、模型、token 數、費用）
- 監控帳戶餘額和消費趨勢
- 自動儲值餘額功能即將推出

![使用記錄追蹤](/archive/images/b201a8ccc6f9174f.avif)

## 即將推出的激動人心的功能

### API Key 無縫整合

我們正在開發一項革命性的功能：**將 AI Hub API Key 無縫整合到您在 Zeabur 上部署的服務中**！

想像一下，您只需在專案設定中啟用 AI Hub 整合，所有部署在 Zeabur 上的服務就能自動獲得 AI 能力，無需手動設定環境變數或管理金鑰。這將使您的應用程式開發更加流暢，安全性也更有保障。

敬請期待這一功能的到來！

## 如何開始使用

### 加入 Beta 測試計畫

Zeabur AI Hub 目前正處於 **Beta 測試階段**，我們誠邀廣大開發者加入首批測試使用者！

![AI Hub Beta 測試](/archive/images/e7e1a6edd647eac1.avif)

**如何獲得邀請碼？**

1. 前往 Zeabur 社群（Discord、Twitter/X 或 Threads）
2. 發帖提及 **@zeaburapp**，說明您對 AI Hub 的興趣
3. 等待社群成員或團隊回覆您的邀請碼
4. 在 Zeabur AI Hub 頁面兌換邀請碼

**Beta 測試使用者福利：**

- 使用邀請碼註冊即可獲得 **$10 Credits 獎勵**
- 每位 Beta 測試者將獲得 **3 個邀請碼**，可以分享給朋友
- 成功邀請 3 位使用者可再次獲得 **$10 額度獎勵**
- 優先體驗新功能
- 直接影響產品未來發展方向

**目前已有 50+ 位建設者加入了 AI Hub Beta 測試**，快來成為其中的一員吧！

### 快速開始

1. 訪問 zeabur.com/ai-hub
2. 使用邀請碼完成註冊
3. 建立您的第一個 API Key
4. 選擇最近的端點開始呼叫
5. 在控制台查看使用情況和費用

```bash
# 範例：使用 Claude Haiku 4.5
curl https://hnd1.aihub.zeabur.ai/v1/chat/completions \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-haiku-4-5",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

## 立即行動！

不要錯過成為 Zeabur AI Hub 首批使用者的機會！

**立即前往社群發帖獲取邀請碼**：

- Discord 社群
- [Twitter/X](https://x.com/zeaburapp)
- [Threads](https://www.threads.net/@zeaburapp)

讓我們一起構建更智慧的應用程式，享受 AI 帶來的無限可能！

---

有任何問題或回饋？歡迎在 Discord 與我們交流，我們期待聽到您的聲音！
