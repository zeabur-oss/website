# Fireplexity：AI 驅動搜尋的開源解答

> 使用 Fireplexity 和 Zeabur 部署並自訂您的 AI 驅動答案引擎。

### Fireplexity：AI 驅動搜尋的開源解答

厭倦了在無盡的連結中篩選，只為尋找一個簡單的答案嗎？Fireplexity 將改變這一切。作為一個開源的「答案引擎」，它能直接為您的問題提供附有來源引用的摘要式答案。它是 Perplexity AI 等工具的強大替代品，但有一個關鍵區別：您可以自行託管，讓您完全掌控自己的資料及其運作方式。

Fireplexity 由 Firecrawl 網路爬蟲服務背後的團隊打造，專為希望創建自訂 AI 搜尋體驗的開發者和任何人而設計。

**核心功能：**

- **開源與自行託管：** 您可以取得完整的程式碼庫，進行完全的客製化，並自由地在您自己的伺服器上運行。
- **即時網頁搜尋：** Fireplexity 使用 Firecrawl API 即時爬取網頁，以提供最新的可用資訊。
- **AI 綜合答案與引用：** 它使用像 GPT-4o-mini 這樣的 AI 模型來生成清晰的答案，並且每一條資訊都會連結回其原始來源以便輕鬆驗證。您甚至可以換成其他與 OpenAI 相容的模型。
- **快速且易於部署：** 憑藉現代化的技術堆疊，您可以在幾分鐘內啟動並運行您自己的答案引擎。

**您能用它做什麼？**

可能性是無窮的。您可以為公司的知識庫建立一個強大的內部搜尋引擎，為特定領域創建一個專門的研究工具，甚至為您的社群開發一個利基市場的搜尋引擎。簡而言之，Fireplexity 賦予您建立自己智慧化、客製化搜尋體驗的能力。

## 如何在 Zeabur 上部署 Fireplexity：完整指南

Zeabur 是一個對開發者友善的平台，讓您能以最少的力氣部署應用程式。在本指南中，我將引導您透過簡單的步驟在 Zeabur 上部署 Fireplexity 範本。

### 事前準備

- 一個 Zeabur 帳戶
- Groq API 金鑰
- Firecrawl API 金鑰

### 步驟一：開始使用 Zeabur

首先，如果您還沒有 Zeabur 帳戶，請先建立一個。Zeabur 提供了一個使用者友善的介面，您可以在其中部署各種應用程式，而無需處理複雜的設定。

### 步驟二：部署 Fireplexity 範本

- 在 Zeabur 的範本市集中找到 Fireplexity 範本
- 點擊「部署」按鈕開始部署流程
- 按照螢幕上的指示繼續進行部署

![](https://cdn-console.zeabur.com/f/MJgTx/Screenshot%202025-09-09%20at%209.09.55%E2%80%AFAM.png)

### 步驟三：設定 Groq API 金鑰

您需要設定您的 Groq API 金鑰才能讓 Fireplexity 正常運作：

- 前往 https://console.groq.com/home 並註冊一個帳戶

  ![](https://cdn-console.zeabur.com/f/qk3tW/Screenshot%202025-09-08%20at%203.36.46%E2%80%AFPM.png)

- 登入後，透過控制台建立您自己的 Groq API 金鑰

  ![](https://cdn-console.zeabur.com/f/40ETq/Screenshot%202025-09-08%20at%203.38.19%E2%80%AFPM.png)

- 複製該 API 金鑰，因為您在 Zeabur 上設定 Fireplexity 時會需要它

### 步驟四：設定 Firecrawl API 金鑰

同樣地，您也需要設定 Firecrawl API 金鑰：

- 透過 Firecrawl 的註冊頁面建立一個新帳戶

  ![](https://cdn-console.zeabur.com/f/xyrcy/Screenshot%202025-09-08%20at%203.32.57%E2%80%AFPM.png)

- 在您的使用者控制台左側面板中找到「API keys」按鈕

  ![](https://cdn-console.zeabur.com/f/5JWsW/Screenshot%202025-09-08%20at%203.33.13%E2%80%AFPM.png)

- 產生並複製您的 Firecrawl API 金鑰

![](https://cdn-console.zeabur.com/f/JYdhk/Screenshot%202025-09-08%20at%203.33.18%E2%80%AFPM.png)

### 步驟五：設定您的部署

取得兩個 API 金鑰後：

- 回到您的 Zeabur 部署設定頁面
- 在提示時輸入 Groq 和 Firecrawl API 金鑰
- 根據您的具體使用案例需要，設定任何額外的選項
  ![](https://cdn-console.zeabur.com/f/nRNCa/Screenshot%202025-09-08%20at%203.30.47%E2%80%AFPM.png)

### 步驟六：完成部署

所有設定完成後：

- 完成部署流程

  ![](https://cdn-console.zeabur.com/f/a5Kfp/Screenshot%202025-09-08%20at%203.41.29%E2%80%AFPM.png)

- Zeabur 將自動處理部署過程，包括建置和託管您的 Fireplexity 實例
- 等待部署完成——這通常只需要幾分鐘

![](https://cdn-console.zeabur.com/f/BkGUz/Screenshot%202025-09-08%20at%209.54.36%E2%80%AFPM.png)

### 步驟七：存取您的 Fireplexity 實例

成功部署後：

- Zeabur 將提供一個 URL 讓您存取您的 Fireplexity 實例

![](https://cdn-console.zeabur.com/f/gRbT3/Screenshot%202025-09-08%20at%209.54.28%E2%80%AFPM.png)

- 您可以選擇性地透過 Zeabur 的網域管理系統設定自訂網域

![](https://cdn-console.zeabur.com/f/7yDfG/Screenshot%202025-09-09%20at%209.20.20%E2%80%AFAM.png)

### 步驟八：開始使用 Fireplexity

- 現在您可以透過 [Zeabur.com](http://Zeabur.com) 存取 Fireplexity

![](https://cdn-console.zeabur.com/f/WrBTO/Screenshot%202025-09-08%20at%209.54.46%E2%80%AFPM.png)

- 您可以使用 Firecrawl API 進行網頁爬取搜尋內容，並查看由 Groq 生成的結果

![](https://cdn-console.zeabur.com/f/w6kC6/Screenshot%202025-09-08%20at%209.55.32%E2%80%AFPM.png)

### 在 Zeabur 上部署的優勢

Zeabur 為您的 Fireplexity 部署提供了多項優勢：

- 根據需求自動擴展
- 無需複雜設定的內建 CI/CD
- 按實際使用量付費的定價模型
- 簡易的網域管理
- 透過網頁主控台 GUI 進行檔案管理

**開發者體驗**

- 直觀的控制台，用於管理專案和服務
- 即時部署日誌和狀態監控
- 為 Web 應用程式自動生成網域
- 支援多種程式語言（Node.js、Python、Go、PHP、Rust、.NET 等）

**靈活的基礎設施**

- 採用按使用量付費模式的共享叢集
- 可選擇連接您自己的專用伺服器以獲得固定價格
- 提供全球區域以獲得最佳性能

**具成本效益的定價**

- 開發者計畫：每月 5 美元 + 共享資源的使用費
- 專用伺服器：固定的月度定價，成本可預測
- 只為您實際使用的部分付費

**豐富的範本庫**

- 為熱門服務（資料庫、自行託管工具）提供預先設定的範本
- 快速部署如 PostgreSQL、MySQL、n8n、Supabase 等服務
- 無需手動進行複雜的設定

**擴展性與可靠性**

- 根據需求自動擴展
- 內建監控和健康檢查
- 專業的基礎設施管理

**簡易性與速度**

- 直接從 GitHub 儲存庫或上傳的原始碼進行部署
- 自動偵測框架並生成 Dockerfile
- 只需最少的設定即可一鍵部署

無論您是部署一個簡單的靜態網站、一個複雜的全端應用程式，還是需要像資料庫這樣的支援服務，Zeabur 都能簡化整個部署流程，讓您可以專注於建置，而不是管理基礎設施。

透過這些步驟，您應該可以在 Zeabur 的平台上擁有一個功能齊全的 Fireplexity 實例。整個過程設計得非常直觀，讓您可以專注於使用 Fireplexity，而不是管理其部署基礎設施。
