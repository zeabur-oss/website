---
title: 全新推出 Zeabur Email
date: 2026-02-05
---

我們很高興推出 **Zeabur Email** — 一個專為開發者打造的企業級郵件發送 API 服務，讓你無需處理複雜的郵件基礎設施，即可實現可靠的郵件投遞。

## 為什麼選擇 Zeabur Email？

從應用中發送郵件不應該需要你去設定 SMTP 伺服器、管理投遞信譽，或從頭搭建佇列系統。Zeabur Email 提供簡潔的 REST API，讓你專注於產品本身。

## 核心功能

### 簡潔的 REST API

只需幾行程式碼即可整合郵件發送功能。無需安裝 SDK，一個 HTTP 請求搞定一切。

```bash
curl -X POST https://api.zeabur.com/v1/zsend/emails \
  -H "Authorization: Bearer zs_your_api_key" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "hello@yourdomain.com",
    "to": ["user@example.com"],
    "subject": "歡迎！",
    "html": "<h1>歡迎使用我們的服務</h1>"
  }'
```

### 定時發送與批次發送

- **定時發送**：設定指定時間發送郵件，適合跨時區通知或行銷活動。
- **批次發送**：向數千名收件人發送郵件，內建自動佇列管理和速率控制。

### 附件支援

透過 API 上傳附件，我們自動處理 MIME 編碼，讓發送帶附件的郵件變得簡單。

### 即時 Webhook 通知

精確掌握每封郵件的投遞狀態。設定 Webhook 接收即時狀態更新：

- **已送達** — 郵件已到達收件人信箱
- **已退信** — 地址無效或信箱已滿
- **被投訴** — 收件人將郵件標記為垃圾郵件

### 自訂網域管理

使用你自己的網域發送郵件，支援完整的 DKIM 和 SPF 驗證。

### 彈性的 API Key 權限

建立多個 API Key，支援細粒度的權限控制：

- **完全存取** — 發送郵件、管理網域、設定 Webhook
- **僅發送** — 僅限發送郵件
- **唯讀** — 查詢郵件狀態

## 內建安全保障

- **HMAC-SHA256 Webhook 簽章驗證**，確保通知的真實性
- **DKIM/SPF 網域驗證**，保障郵件可投遞性和防偽
- **API Key 權限隔離**，降低金鑰洩露時的影響範圍

## 開始使用

Zeabur Email 目前處於 **Beta 測試** 階段，本次招募名額有限。申請加入 Beta 測試：

1. 前往 Zeabur Email 頁面 申請 Beta 測試資格
2. 通過審核後，新增並驗證你的發送網域
3. 建立 API Key
4. 透過 REST API 發送第一封郵件

查看文件了解完整的 API 參考和使用指南。

---

有問題或回饋？歡迎造訪我們的論壇與我們交流。
