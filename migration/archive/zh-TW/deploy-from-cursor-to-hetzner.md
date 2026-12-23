# 從 Cursor 一鍵部署專案到 Hetzner 雲主機

> 用 Zeabur 的 Cursor 插件，一鍵部署 Vibe Coding 專案到歐洲最熱門的 Hetzner 雲主機！

如果你最近也沉迷用 AI 寫程式，很可能已經聽過 Cursor —— 這款針對開發者打造的 VS Code 替代品，不僅速度快、介面乾淨，更重要的是，它把 Copilot 和 GPT 模型深度整合到每一個編輯動作裡，讓你寫程式時不再需要一直切來切去。Cursor 幾乎成了 AI 時代的預設開發環境，尤其對於那些需要快速實驗、部署模型、寫 Server、寫 Worker 的工程師來說，簡直是神器。

但你寫出來的 AI 專案，要怎麼部署到雲端呢？你可能試過 Vercel、Render、甚至是自己手動搞一台 VPS。但今天，我要介紹一種最簡單、最穩定、最符合「自己掌握命運」的方式：

> **從 Cursor 一鍵部署專案到 Hetzner，完全由你控制、但簡單到像開一個 Google 文件。**

## 為什麼是 Cursor？AI 時代的開發入口

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/cursor.jpg)

Cursor 是基於 VS Code 打造的開發工具，但它的關鍵差異在於「AI first」設計：

- 你可以直接選一段程式碼，按下 ⌘K 請 AI 改寫、優化、補測試
- Prompt 是第一級市民：任何指令都能成為 prompt，串起你和 GPT 的合作
- 對於需要大量試錯的 AI 專案（LLM App、Prompt Flow、自訓模型）來說，Cursor 提供了一種**流暢又可程式化的開發體驗**

但開發完之後，怎麼把這個專案部署到外部可以存取的伺服器上？這時候，就輪到 Hetzner 出場了。

## 為什麼選 Hetzner？自架的黃金選擇

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/hetzner.jpg)

Hetzner 是一家位於德國的雲端主機提供商，以**超高性價比**著稱。這邊幾個特點，特別適合做 AI 專案的部署：

- 💸 **價格實在**：相比 AWS、GCP 等大型雲端，Hetzner 的同規格主機便宜至少一半以上
- 🚀 **效能穩定**：實體裸機或虛擬主機，CPU / RAM 配置清楚透明，不會忽高忽低
- 🔧 **適合長期運行**：不像某些 Serverless 方案會自動睡眠或重啟，Hetzner 適合長時間跑資料庫、後端 API、架 Bot 等用途
- 🛠️ **自由度高**：可以自己裝 Docker、自定網路、佈署任何開源工具，不會被限制

如果你開始想要「自己掌握部署權」，而不想再用別人家的限制平台，Hetzner 是最好的第一步。

## Zeabur：讓 Cursor → Hetzner 部署變得像點餐一樣簡單

這時候你可能會想，Hetzner 雖好，但不是得自己裝 Ubuntu、裝 Docker、打 SSH 指令嗎？

沒錯，但現在有更簡單的方式 —— **Zeabur 提供了一鍵對接 Hetzner 的部署功能，搭配 Cursor Plugin，就像把 AI 專案直接按個按鈕丟上去一樣簡單。**

你有兩種方式可以部署到 Hetzner：
1. **在 Zeabur 上直接購買 Hetzner 主機**：我們會幫你一鍵建好機器、配置環境、設定 SSH 金鑰和 Docker，你只要專心寫程式。
2. **綁定你現有的 Hetzner 機器**：只要輸入 IP 和 SSH 密碼，我們就會幫你接上去、建立部署橋接器，完全不需要手動設定。

搭配 Zeabur 的 Cursor 插件，你只要在 Cursor 裡寫完程式、打開 Side Panel，點選「Deploy to Hetzner」，剩下的都交給我們處理。

## 教學步驟：從 Cursor 部署到 Hetzner 的完整流程

### Step 1：安裝 Zeabur 的 Cursor 插件

在 Cursor 裡打開 Plugin Marketplace，搜尋 `Zeabur` 並安裝。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/1.png)

安裝完成後，你會發現你的 Cursor 側邊欄多了一個 Zeabur Logo 的按鈕，裡面有一個 Deploy 選項。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/2.png)

### Step 2：登入你的 Zeabur 帳號

先在瀏覽器開啟 [https://zeabur.com/login](https://zeabur.com/login)，使用 GitHub 或 Email 登入你的 Zeabur 帳號。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/3.png)

### Step 3：購買或綁定 Hetzner 主機

前往 [https://zeabur.com/servers](https://zeabur.com/servers)，點擊右上角的「新增」按鈕，會出現兩個選項：綁定我的伺服器、從 Zeabur 購買伺服器。

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/5.png)

1. 如果你還沒有 Hetzner 主機，可以點擊「從 Zeabur 購買伺服器」，然後選擇 Hetzner 和想要的地區和規格：

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/7.png)

2. 如果你已經有 Hetzner 主機，則輸入你的 IP、SSH 帳號與密碼即可綁定

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/6.png)

### Step 4：一鍵部署

當 Cursor 幫你完成專案開發以後，你只要在 Cursor 裡打開 Zeabur 的 Deploy 按鈕，他就會自動打開 Zeabur 的 AI Agent 頁面：

![](https://cdn.zeabur.com/blogs/deploy-from-cursor-to-hetzner/4.png)

你只要很自然的和 AI Agent 對話，選擇要部署到哪個專案、哪個服務，他就會幫你完成部署。

### Step 5：完成部署 🎉

部署完成後，你會看到外部網址、自動設定好的 SSL 憑證、即時部署紀錄。專案更新也可以從 Cursor 裡一鍵重新部署。

## 結語：這是 AI 開發者最推薦的部署方式

在 AI 時代，開發門檻降低了，但**部署的門檻依然很高**。尤其是那些需要長時間運作、能自由控制資源的專案，傳統平台不是太貴就是太受限。

從 Cursor → Zeabur → Hetzner，這條路讓你保有彈性、速度，又不失開發效率，是目前最符合 AI 開發者需求的一條路。
