# Google Antigravity 是什麼？定義下一代 Agentic IDE 的 5 大核心功能

> 全面解析 Google 全新 AI 編輯器 Antigravity，利用 Gemini 3 與自主代理人大幅提升開發效率。

## TL;DR

### **它是什麼？**

Google Antigravity 是一款由 Gemini 3 驅動的 Agentic IDE。它不只是在編輯器裡「跟 AI 聊天寫程式」，而是把重點放在**編排與管理自主代理人（Agents）的工作流**。

### **優點：**

Open Agent Manager 能讓任務並行執行；Nano Banana 則是「即時生成 UI + 圖片素材」的關鍵武器。

### **缺點：**

目前 Git 分支協作支援還不夠成熟，對大型企業級 repo 來說仍有風險。

### **最適合：**

想快速 ship MVP 的 solo founder，以及希望把回歸測試自動化的資深工程師。

**總評：** 8.5/10

---

一個月前，Google DeepMind 在推出強大的 **Gemini 3** 模型家族同時，也發布了全新的 **Google Antigravity**——主打 **Agentic IDE（代理人 IDE）** 的開發工具。Google 也同步上線一個完整的開發者平台頁面，集中展示由 Google 最新 **autonomous coding（自主編程）** 技術驅動的功能。

我對平台做了大量實測，整理出最值得關注的 5 個功能，它們能顯著提升你的開發效率與交付速度。

本文會把讀者分成兩類：**「寫程式新手」**（想把想法快速變成可運行作品）與 **資深軟體工程師**（更重視可靠性、測試與可維護架構）。

## 1. Open Agent Manager：你的 AI 勞動力

![Open Agent Manager（editor）](https://antigravity.google/assets/image/docs/agent_manager_editor.png)

**Google Antigravity** 不再走 **Cursor** 或 **Windsurf** 那種單一 chat window 的路線。透過 **Open Agent Manager**，你可以在不同的 “Workspace” 中建立多個代理人，讓它們**並行處理任務**。你會有一種「俯瞰式管理數位員工」的體感。

**Antigravity 的 Workspace 是什麼？**
如果你熟悉 VS Code 的 workspace 概念，**Antigravity Workspaces** 可視為更進一步：每個 workspace 都能綁定一個明確職責的 **AI 代理人**。它們可以並行運作——能開多少取決於你的環境（先查看 **Google Antigravity 的系統需求**）。

- **For 新手：**
  - **「點子製造機」**：別為了做 app 就停掉正在做的 landing page。開一個代理人負責視覺/Logo，另一個寫後端，你甚至能同時推進多個想法而不跳出心流。
- **For 專業開發者：**
  - **好的那種微管理**：把繁瑣的 **重構**、依賴更新交給「Junior Agent」在背景跑；你則用「Senior Agent」結對處理複雜邏輯。

> 我的看法：7.5/10
>
> 我在開發與 hotfix 我們 blog 的部分功能時大量使用了它。並行代理人真的很爽——可以同時處理多張工單。但目前執行仍不完美：代理人很聰明，但還不足以應付所有情境，而且缺乏成熟的 Git 分支支援是明顯缺點。不過當它順利運作時，準確率確實令人驚艷。

## 2. Nano Banana：隨叫隨到的美學生成

沒有什麼比一堆灰色 placeholder 更毀 vibe。**Nano Banana** 的整合讓 **Google Antigravity** 能在編輯器內直接生成 UI 風格與圖片素材。

![Nano Banana Integration](https://cdn.zeabur.com/google%20antigravity/CleanShot%202025-12-01%20at%2016.16.12%402x.png)

*(這功能會「幹掉」 Lovable 嗎？至少它是很強的競爭者。)*

- **For 新手：**
  - **即時具象化**：你輸入 *「做一個 90 年代復古、偏 editorial 的攝影網站」*。AI 不只是寫 CSS，還能生成符合風格的照片素材。從空白到可部署原型只要幾秒。
- **For 專業開發者：**
  - **高保真 Mock**：不用再等設計團隊送素材。你可以生成符合情境的圖片來測 CLS、版面穩定與響應式，確保你的 **UI 邏輯** 在真實內容下依然可靠。

> 我的看法：10/10
>
> 老實說，你真的還需要懷疑 [Nano Banana](https://gemini.google/overview/image-generation/) 的實力嗎？它幾乎可以算是目前最先進的圖像生成模型之一。相較不少 “vibe coding” 平台（如 Lovable）常常像是把 Next.js + ShadCN 模板快速套一套，Antigravity 生成的素材更獨特。再加上 **Gemini 3 Pro** 的 coding 能力，結果更像是產出具體可用的客製化應用，而不是千篇一律的網站。對新手而言，這是最強功能，沒有之一。

## 3. 自動化瀏覽器測試：會「點擊」的代理人

這是 2025 年最亮眼的功能之一。**Google Antigravity** 會安裝一個代理人專用的 **Chrome 擴充功能**，讓它可以自動開視窗、捲動、輸入、點擊，並自主檢查 console logs。

![Automated browser testing](https://cdn.zeabur.com/google%20antigravity/automated%20browser%20testing.png)

依據官方 **Google Developers Antigravity** 文件：*「它能讓使用者在瀏覽器端取消當前對話、把焦點切回 Antigravity，並與瀏覽器代理人並行工作，進而改善體驗。」*

- **For 新手：**
  - **「先跑起來再說」**：你不想手動測 50 次註冊/登入。直接叫代理人 *「去檢查 login 有沒有成功」*。它負責點點點，你維持創作節奏。
- **For 專業開發者：**
  - **回歸測試與除錯**：對嚴謹工程很香。代理人可以跑 **自動化 UI 測試（E2E）**，抓到只有互動時才會出現的 console 錯誤，並依據瀏覽器 logs 進行自我定位/修復。就像把 QA 工程師內建進你的 **AI 程式碼編輯器**。

> 我的看法：N/A
>
> 這功能我還沒深入測試。我目前仍沿用傳統流程：看錯誤碼、手動修到最後。之後我會專門測一輪並更新心得。

## 4. 規劃模式 + 情境化批註（像 Google Docs 一樣留言）

在寫程式前，**Antigravity** 會產生 **Implementation Plan（實作計畫）**。真正的 killer feature 是：你可以像在 Google Docs 一樣，反白計畫（或程式碼）的一段文字並留下評論。

![Implementation Plan in Antigravity](https://cdn.zeabur.com/google%20antigravity/implementation_plan_antigravity.png)

- **For 新手：**
  - **藝術指導**：反白一段然後說 *「這段再更有張力一點」*、*「這感覺太企業風」*。你可以先把產品的“味道”調到位，再開始寫 code。
- **For 專業開發者：**
  - **架構約束**：這能避免「偷懶的 AI」。如果計畫寫 *「用基本 fetch」*，你可以直接評論 *「不行，用 TanStack Query + caching」*。在花 token 前就把架構偏差修正掉。

> 我的看法：9/10
>
> 這功能非常強。我直覺 **Antigravity Agent** 的能力明顯強於 [Gemini CLI](https://github.com/google-gemini/gemini-cli)。在推理與規劃層面，它幾乎能跟 **Cursor 的 agent** 打平，是目前市場最頂級的一檔。

## 5. Walkthrough + 截圖：可稽核的「視覺收據」

當代理人完成任務後，會提供一份 “Walkthrough”。這個 **Antigravity artifact** 會用簡潔方式總結改動：任務清單、修改檔案，以及應用程式運行中的截圖。

![Walkthrough in Antigravity](https://cdn.zeabur.com/google%20antigravity/antigravity-artifact-walkthrough.png)

- **For 新手：**
  - **即時反饋**：你能立刻看到視覺結果。快速掃一下截圖，就知道 AI 有沒有理解你的想法。看起來對，就往下一個點子前進。
- **For 專業開發者：**
  - **稽核軌跡（Audit Trail）**：你能清楚知道哪些檔案被動過，還有功能可運行的視覺證據。這讓 **code review** 更快：先看輸出，再看實作細節。

> 我的看法：9/10
>
> 我很喜歡 Walkthrough。它不只列出檔案變更，還會用容易理解的方式解釋高階實作思路，當作一次工作階段的摘要非常到位。

## 最後總結

**Google Antigravity** 正在用非常獨特的方式切入 **AI 開發者工具** 市場。

對 **新手** 而言，它降低了設計與測試的摩擦，讓你更快交付；對 **開發者** 而言，它提供控制、規劃與除錯能力，補齊了過往 AI 編輯器的短板。

---

## 🚀 準備好用代理人開發了嗎？

前往官方入口 **下載 Google Antigravity**，開始你的第一個 Agentic workflow：
[**Build with Google Antigravity**](https://antigravity.google/blog/introducing-google-antigravity)

**更多閱讀：**

另一篇指南，協助你把 vibe coding 平台產出的程式碼匯入 VS Code 替代方案（例如 Google Antigravity）：
[Zeabur 教學](https://zeabur.com/docs/zh-TW/tutorials/aistudio)
