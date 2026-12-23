---
title: 介紹 Gateway
date: 2026-05-12
---

**Gateway** 是全新的專案層級 Add-on——啟用後就能從單一入口，把多個網域的流量導到專案中不同的服務，不需要自己架反向代理，也不用一個服務綁一個網域。

## 一鍵啟用

在專案側邊欄選擇 **Add-ons** → **Gateway** → **Enable**，Gateway 服務就會自動建立，接著就可以開始新增路由。

![Gateway](/archive/images/4997e4c07e713455.avif)

## 新增路由

在 **Networking** 分頁，把網域指向任一服務與連接埠：

- **產生網域**——立即取得免費的 `.zeabur.app` 子網域，不必設定 DNS。
- **自訂網域**——把 CNAME 指向 Zeabur，TLS 憑證會自動處理。

## 每條路由獨立的存取控制

每一條路由都可以單獨設定 **IP 白名單**或**黑名單**——讓 `api.example.com` 對外公開，同時把 `admin.example.com` 鎖在團隊內部。目前僅支援 IPv4。

## 開始使用

完整使用方式可以參考 Gateway 文件，或直接從任一專案的 **Add-ons** 選單啟用。

---

有任何問題或回饋？歡迎到 Zeabur Forum 聊聊。
