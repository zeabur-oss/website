---
title: 網域註冊
date: 2026-03-30
---

我們很高興宣布推出**網域註冊**功能 — 你現在可以直接在 Zeabur 上搜尋、購買和管理網域名稱，不再需要額外的網域註冊商。

過去在 Zeabur 上部署專案並綁定自訂網域，你需要在網域註冊商、DNS 供應商和 Zeabur Dashboard 之間來回切換。現在，整個流程都在同一個地方完成：找到網域、購買、綁定到你的服務 — 全部只需幾秒鐘。

## 新功能

### 搜尋與購買網域

支援 9 種熱門頂級網域 — `.com`、`.net`、`.org`、`.io`、`.dev`、`.app`、`.co`、`.me`、`.xyz` — 即搜即買。網域透過 OpenSRS 註冊，並自動配置 Cloudflare DNS，確保全球快速穩定的解析。

價格在購買前清楚顯示，無隱藏費用、無額外加價。

### 一鍵綁定，自動設定 DNS

購買的網域只需一鍵即可綁定到你的服務。Zeabur 會自動建立正確的 DNS 紀錄 — 不需要手動配置 CNAME 或 A 紀錄，你的服務會立即在自訂網域上線。

這也與 Zeabur 的自動 SSL 憑證配置無縫整合，你的網域從一開始就透過 HTTPS 提供服務。

### 完整 DNS 管理

完整的 DNS 紀錄管理功能內建於 Dashboard 和 CLI 中，支援以下紀錄類型的新增、修改和刪除：

- `A` / `AAAA` — IPv4 和 IPv6 位址紀錄
- `CNAME` — 別名紀錄
- `MX` — 郵件交換紀錄
- `TXT` — 文字紀錄（SPF、DKIM、驗證等）
- `SRV` — 服務定位紀錄
- `CAA` — 憑證授權機構授權
- `NS` — 名稱伺服器委派

這讓 Zeabur 成為完整的 DNS 管理方案 — 你可以將子網域指向外部服務、設定郵件路由，或進行任何進階 DNS 設定，無需離開平台。

### 自動續約

不再因為忘記續約而失去網域。啟用自動續約功能，無需手動操作即可保持網域有效。你也可以隨時手動續約或調整續約期限。

### 註冊人驗證

ICANN 要求所有新網域註冊都必須進行註冊人電子郵件驗證。Zeabur 會引導你完成這個流程，如果你錯過了驗證信，可以直接從 CLI 重新發送或更新聯絡資訊：

```bash
npx zeabur@latest domain verification resend --id <domain-id>
```

### 完整 CLI 支援

完整的網域生命週期都可以透過 Zeabur CLI 操作，方便自動化和腳本化網域管理：

- `zeabur domain search` — 查詢所有支援 TLD 的可用性和價格
- `zeabur domain purchase` — 購買網域
- `zeabur domain list` — 查看所有已註冊的網域
- `zeabur domain dns list/create/update/delete` — 管理 DNS 紀錄
- `zeabur domain renew` / `auto-renew` — 續約和自動續約管理
- `zeabur domain verification status/resend/update-contact` — ICANN 驗證流程

## 常見問題

### 我可以把外面買的網域轉入 Zeabur 嗎？

目前還不行 — 但這已經在我們的 roadmap 上了。網域轉移功能（轉入和轉出）預計在 2026 年第三季完成。屆時你可以把在其他註冊商購買的網域轉入 Zeabur，也可以把在 Zeabur 註冊的網域轉出到其他註冊商。

## 開始使用

1. **建立註冊人資料** — 前往 **Settings** → **Registrant Profiles**，填寫你的聯絡資訊（ICANN 網域註冊必填）
2. **搜尋網域** — 前往 **Domains** → **Register Domain**，輸入你想要的名稱，瀏覽可用的 TLD 和價格
3. **購買並綁定** — 購買網域後一鍵綁定到你專案中的任何服務

詳細指南請參考文件。
