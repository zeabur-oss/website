# 在 Zeabur 上使用 Silly Tavern 打造個人化 AI 機器人

> 一步步教你零維護自託管屬於你的 AI 角色扮演伴侶。

> [Zeabur AI Hub 已停止服務](/zh-TW/archive/changelog/aihub-shutdown)

## 打造您的 AI 聊天機器人社群：在 Zeabur 上部署 Silly Tavern 的逐步指南

您是否曾經夢想過擁有一個充滿獨特 AI 角色的私人聊天伺服器？幻想一下，精心編排複雜的故事線、參與動態的群組對話，或者只是與您親手創造的機器人閒聊。借助 Silly Tavern 的強大功能和 **Zeabur** 的便利性，幾秒鐘內即可從想像中實現。

本指南將帶您完成整個流程，從在 [Zeabur AI Hub](https://zeabur.com/ai-hub) 建立 AI API Key 到建立熱鬧的群組聊天。我們將透過一個實際案例來說明每個步驟。

### **步驟 1：在 Zeabur 上部署您的 Silly Tavern 實例**

第一步是讓您的 Silly Tavern 實例運作起來。

1. 前往 [Zeabur 模版頁面](https://zeabur.com/templates)。
2. 搜尋 "Silly Tavern" 並點擊部署（Deploy）。
3. 在設定過程中，選擇一個網域名稱（例如：`my-tavern.zeabur.app`）。
4. 當部署狀態顯示為 "Running"（運行中）時，點擊您的網域名稱以開啟新的 Silly Tavern 網站。

**[👉 頁面提醒：重要！請保留您新開啟的 Silly Tavern 網頁分頁。我們將在步驟 3 回到這裡。]**

### **步驟 2 & 3：對話的關鍵——設定您的 API Key**

這是至關重要的一步。您的聊天機器人需要一個「大腦」，這需要透過 API Key 來運作。我們將使用 Zeabur AI Hub 來完成此操作。

### **A 部分：從 Zeabur 獲取金鑰**

**[👉 頁面提醒：保留您的 Silly Tavern 分頁開啟。請為此步驟開啟一個「新瀏覽器分頁」。]**

1. 前往 [Zeabur AI Hub](https://zeabur.com/ai-hub) 頁面。
2. 點擊 **"Create API Key"**（建立 API 金鑰）。
3. 為您的金鑰命名，然後點擊 **"Create Key"**。
4. 立即 **複製 API Key** 並妥善保存（它不會再次顯示）。
5. 在同一頁面上，找到 **Endpoint URL**（端點網址）。複製離您最近的一個（例如：`https://sfo1.aihub.zeabur.ai/`）。

### **B 部分：將金鑰連接到 Silly Tavern**

**[👉 頁面提醒：現在，關閉 Zeabur AI Hub 分頁並切換回您的 Silly Tavern 分頁。]**

1. 在 Silly Tavern 介面中，查看頂部欄位並找到 **API Connection 圖示**（通常看起來像一個 **插頭 🔌**）。
2. 在開啟的選單中：
    - **API Type（API 類型）：** 選擇 **"OpenAI Compatible"**。
    - **API Key（API 金鑰）：** 貼上您剛剛建立的金鑰。
    - **Custom Endpoint（自訂端點）：** 貼上您複製的網址（例如：`https://sfo1.aihub.zeabur.ai/`）。
3. 點擊 **Connect**（連接）。亮起綠燈或出現成功訊息表示您已準備就緒。

### **步驟 4：微調 AI**

既然大腦已經連接好了，我們來調整他的思考方式。

**[👉 頁面提醒：停留在 API/插頭 🔌 選單中，或尋找「A」/ 滑桿圖示以進行文字生成設定。]**

- **Token Context (Memory / 上下文記憶)：** 設定在 **4096 到 8192** 之間。這決定了 AI 能記住多少對話內容。
- **Max Response Length (最大回應長度)：** 設定在 **200 到 400 tokens** 之間。這控制了 AI 一次發言的長度。
- **Top K (Creativity / 創造力)：** 設定在 **20 到 50** 之間。

### **步驟 5：豐富您的世界——匯入角色**

空蕩蕩的酒館一點也不好玩！讓我們來找些角色吧。

### **A 部分：尋找角色卡**

**[👉 頁面提醒：開啟一個「新分頁」並前往角色庫網站。]**

1. 瀏覽 [aicharactercards.com](http://aicharactercards.com/) 或 [chub.ai](http://chub.ai/)。
2. 找到一個您喜歡的角色。
3. 尋找 **"Copy URL"** 按鈕（或者在 "Download" 按鈕上點擊右鍵並選擇「複製連結網址」）。

### **B 部分：匯入至 Silly Tavern**

**[👉 頁面提醒：切換回您的 Silly Tavern 分頁。]**

1. 點擊右上角的 **Character Management icon**（角色管理圖示，通常看起來像**人像 👤** 或 ID 卡）。
2. 點擊 **"Import Character"** 按鈕（看起來像雲端上傳或檔案下載的圖示）。
3. 選擇 **"Import from URL"**（從網址匯入）。
4. 貼上您從其他網站複製的連結，然後點擊匯入。

您的角色現在就會出現在列表中了！

### **步驟 6：讓對話開始吧！**

**[👉 頁面提醒：點擊清單中您剛匯入的角色卡。]**

隨著角色匯入和設定完成，一切都準備就緒。選擇一個角色，在底部的聊天欄輸入問候語，然後見證魔法發生！

### **步驟 7：人多更熱鬧——建立群組聊天**

想看看角色們之間如何互動嗎？

1. **開始群組：**
    - **選項 A：** 在底部的聊天欄中，點擊 **"漢堡選單"（三條線圖示）** 並選擇 **"Turn into a group chat"**（轉為群組聊天）。
    - **選項 B：** 在角色管理選單（👤）中，點擊 **"Create Group"**（建立群組）圖示。
2. **新增成員：**
    - **[👉 頁面提醒：查看右側面板]**。點擊角色旁邊的 **"+"** 號將他們加入目前的聊天。
3. **聊天控制：**
    - 您可以在群組設定中啟用 **"Allow self-respond"**（允許自動回應）讓他們自動交談，或是手動觸發他們發言。

### **您的旅程由此開始**

恭喜！！

在 Zeabur、AI Hub 和外部資料庫之間建立好了您的完美設定。

現在，您已準備好建構屬於自己的故事。祝您與談愉快！
