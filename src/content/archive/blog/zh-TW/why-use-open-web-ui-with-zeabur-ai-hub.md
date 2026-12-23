---
title: 你應該將 Open Web UI 與 Zeabur AI Hub 搭配使用
description: 透過一鍵部署輕鬆管理本地 LLM 模型和聊天介面。
date: 2025-12-26
author: Kyle Chung
---

> [Zeabur AI Hub 已停止服務](/zh-TW/archive/changelog/aihub-shutdown)

Open Web UI 是一個強大且可自行託管的網頁介面，為您提供了一個統一的平台，透過簡潔、類似 ChatGPT 的風格與多種 AI 模型（感謝 Zeabur AI Hub）進行互動。把它想像成您的個人 AI 指揮中心：想像他是個介面使用所有模型，讓您完全掌控數據、成本和模型選擇。

## TL;DR(Too Long; Don’t Read)：

### 為什麼要使用它？

- **隱私與數據所有權：** 這是最大的賣點。如果您運行本地模型，您的數據永遠不會離開您的網路（完全在您的掌控之中）。如果您使用 API，您仍然可以在本地控制介面和對話歷史資料庫。
- **模型無關性（All-in-One）：** 您不會被鎖定在單一供應商。透過下拉選單，您可以瞬間在 **GPT-5、Claude 4.5 Sonnet、 Gemini 3 Pro** 和 DeepSeek 之間切換，無需切換分頁或登入不同的網站。
- **成本控制：** 您可以使用免費的開源模型（如 Llama 3 或 Mistral）處理簡單任務，只在真正需要時才為「聰明」的 API 模型（如 GPT-4）付費。
- **強大功能：** 它包含通常鎖定在其他平台企業方案中的進階功能，例如 **RAG**（上傳文件以與其對話）、網頁搜尋能力以及圖像生成整合。

---

幾週前，我們推出了全新功能 [Zeabur AI Hub](/zh-TW/archive/changelog/aihub)，匯集了來自全球頂尖 AI 供應商的眾多非凡模型。為了強化我們 Zeabur 的功能，而 Open Web UI 正好可以同時展示該功能。當你將Open Web UI 與 Zeabur AI Hub 兩者結合時，Open Web UI 將成為 AI 的「門面」，AI Hub 則是驅動超過 20 種 AI 模型的「引擎」，而 Zeabur 將成為支撐這一切的「骨幹」。還聽不過癮嗎？以下是這個技術堆疊的具體威力：

### 1. 多模型測試

雖然 Open Web UI 相容於各種不同的頂尖 AI 供應商，但如果您想要自行架設多家模型——前往不同的 AI API 平台、填寫信用卡資訊、獲取 AI API 金鑰、貼入 Open Web UI，並重複多次。

- **這時候有了 Zeabur AI Hub：** **Zeabur AI Hub** 即時為您提供超過 20 個頂級 AI 模型，可直接輸入即用 Open Web UI。最棒的是，你不用再擔心帳單四處各地，它將所有費用整合到您現有的 Zeabur 帳單中。
- **去感受 Open Web UI 的威力所在：同步模型比較**

    因為 Zeabur AI Hub 讓您即時存取整個模型生態系統，您可以最大化 Open Web UI 的「模型無關性」優勢。您可以在同一個聊天視窗中於 **GPT-5、Claude 4.5 Sonnet 和 Gemini 3 Pro** 之間切換，並排比較答案。您享受到 BYO（Bring Your Own，自帶模型）的靈活性，再也不用管理多個 BYO 帳號的煩惱。


### 2. 隱私主權與「打不死」的冗餘備份

在 Zeabur 上使用 Open Web UI 賦予您第兩個關鍵優勢：資料庫的完全隔離。其他 AI 供應商無法像過去那樣獲取您的歷史對話數據，您不會再覺得「為什麼它這麼了解我」。另一個問題是，如果主要雲端供應商再次發生故障怎麼辦？就像我們之前報導過的 [Cloudflare](/zh-TW/archive/blog/what-is-cloudflare-and-why-it-broke) 和 [AWS](/zh-TW/archive/blog/aws-latest-outage) 當機事件，這也導致了大量 AI 供應商的重大服務中斷。別擔心，我們也為您準備了解決方案。

- **隱私盾牌：** 與免費的公共網頁介面（您的對話通常用於訓練模型）不同，透過 **Zeabur AI Hub** 連接 API 可確保企業級的隱私。您的對話歷史、敏感文件和上下文都安全地儲存在您自己的 **Zeabur 專案資料庫**中，而不是供應商的伺服器上。您擁有自己的數據，並且它與 AI 供應商保持隔離。
- **使用情境：** 想像一下，您正使用 GPT-4o 趕著截止日期，結果 OpenAI 遭遇全球當機。下一步除了乾等還或許發個 X、發個脆文抱怨一下。
- **我們提供一個解決方案：** 有了 **Zeabur AI Hub**，您別擔心會陷入這種困境。我們提供**超過 20 種不同的 AI 模型**，如果一個巨頭倒下，您還有其他大型模型隨時待命。您可以簡單地在 Open Web UI 中切換到 Claude 3.5、Gemini 或 Llama 3 並立即繼續工作。您永遠不必擔心「沒有 AI 可用」。

### 3. 「分割檢視」（同時與兩個模型對話）

這是展示 Zeabur AI Hub 與 Open Web UI 結合威力的最佳單一功能。

![side by side comparison.png](/archive/images/aceda91d440a5292.avif)

- **這是什麼：** 您可以分割螢幕，同時向幾個不同的模型詢問*同一個提示詞*。
- **如何嘗試：** 將左側設定為 Gemini 3 Pro Preview，右側設定為 GPT-5。要求它們寫一段程式碼或一封行銷郵件。它們會平行運作，您將立即看到哪個「大腦」更適合您的特定任務。這讓您從使用者變成了評審。

## 如何將 Open Web UI 設定連接至 Zeabur AI Hub

將 Open Web UI 與 Zeabur AI Hub 整合，讓您能無縫管理本地 LLM 模型與聊天介面。請按照本指南操作，在幾分鐘內完成實例的運行與連線。

### 步驟 1：部署 Open Web UI

首先，您需要一個正在運行的 Open Web UI 服務。您可以使用 Zeabur 預先配置好的模板進行一鍵部署。

- 點擊 [Open Web UI 模板頁面](/zh-TW/catalog/templates/open-webui) 上的 **Deploy** 按鈕。
- 等待部署完成，然後打開 Zeabur 提供的網域連結。

### 步驟 2：進入管理員面板 (Admin Panel)

網站上線後，請打開該網址。如果您是第一次訪問該實例，系統會提示您建立管理員帳號。

1. 註冊/登入您的 Open Web UI 實例。
2. 點擊左下角或右上角的 **個人頭像 (Profile Icon)**（位置取決於版本）。
3. 從選單中選擇 **Admin Panel**。

### 步驟 3：進入設定 (Settings)

在管理員儀表板中：

- 在導覽列中找到 **Settings** 按鈕（通常顯示為齒輪圖示）。
- 點擊它以打開設定選單。

### 步驟 4：配置連線 (Connections)

為了連線到 Zeabur AI Hub，我們需要修改外部連線設定。

1. 點擊設定選單內的 **Connections** 頁籤。
2. 找到與 OpenAI 相容 (OpenAI-compatible) 的區塊。
3. 點擊 **+ (加號)** 或切換開關以新增一個 API 連線來源。

### 步驟 5：產生 Zeabur AI Hub 憑證

您需要一組 API 金鑰，讓 Open Web UI 能與 Zeabur 的模型進行通訊。

1. 打開新的瀏覽器分頁並前往您的 **Zeabur Dashboard**。
2. 導航至 **AI Hub** 區塊。
3. 建立一個新的 API Key（如果尚未建立），並複製 **API Key** 和 **API Endpoint (Base URL)**。

### 步驟 6：填入憑證

回到 Open Web UI 的 **Connections** 頁籤，將剛才產生的憑證貼上到對應的欄位中：

- **Base URL:** 在此貼上 Zeabur AI Hub 的 Endpoint URL（例如：`https://hnd1.aihub.zeabur.ai/`）。
- **API Key:** 在此貼上您專屬的 Zeabur AI Hub API Key。

### 步驟 7：儲存並驗證

1. 點擊螢幕底部的 **Save** 按鈕。
2. 若要驗證連線，可點擊 **Verify** 按鈕（若有的話），或直接回到主聊天介面。
3. 從下拉選單中選擇模型；您現在應該能看到來自 Zeabur AI Hub 的可用模型了。

現在，您已經準備好使用由 Zeabur AI Hub 驅動的 Open Web UI 進行對話！

## 結論：兩者技術和而大於一

- **Open Web UI** 提供 **體驗**（聊天、RAG、歷史記錄、語音、圖像生成）。
- **Zeabur AI Hub** 提供 **基礎設施**（標準化、可靠性、成本控制、安全性）。

**簡而言之：** 使用 Open Web UI 而不搭配 Zeabur AI Hub，就像缺條腿，走路總有些顛波。將它們搭配使用，就像享用一塊頂級牛排並配有多種佐料，隨時隨地自動切換口味，而且一切由您管理。

**Open Web UI** 是一個開源、可自行託管的使用者介面，旨在讓您完全按照自己的方式與大型語言模型（LLM）互動。這正是 Zeabur 登場的時候，一鍵點擊，Ready To Go。

---

### 比較：Open Web UI vs. ChatGPT/Claude 官方網頁版

| 功能 | Open Web UI | 官方網頁介面 (ChatGPT / Claude) |
| --- | --- | --- |
| **隱私** | **高。** 對話歷史儲存在您的本地設備上。 | **低/中。** 您的對話儲存在他們的伺服器上，且可能會被用於訓練（除非選擇退出）。 |
| **模型** | **無限。** 混合搭配本地模型 (Ollama) 和雲端 API (OpenAI, Anthropic, Google)。 | **鎖定。** 您只能使用該特定公司提供的模型。 |
| **成本** | **免費軟體。** 您只需為自己的硬體或 API 使用代幣付費。 | **訂閱制。** 通常約 $20 美元/月才能使用最佳模型。 |
| **體驗** | **可客製化。** 感覺可能比較「硬核 (Techy)」。您需自行管理連線。非常適合進階使用者。 | **精緻。** 「即開即用」。極度流暢，無需任何設定。 |
| **獨特技術** | **管線 (Pipelines)。** 您可以編寫腳本來改變 AI 回應的方式（例如：「總是翻譯成法文」）。 | **原生功能。** Claude 的「Artifacts」（即時程式碼預覽）或 ChatGPT 的「語音模式」通常比開源替代品更流暢。 |

## 總結

如果您是開發者、隱私愛好者或希望擁有完全控制權的進階使用者，請使用 **Open Web UI**。如果您想要零摩擦、簡單的體驗，且不介意訂閱費用，請使用 **ChatGPT/Claude 網頁版**。
