# n8n + MCP 入門設定教學

> 讓你的 n8n 自動化工作流可以使用現在最熱門的 MCP 工具！

想把 AI 工具整合進工作流程裡，但又不想寫一堆程式碼？今天這篇文章就要帶你一步步上手：用 n8n 搭配 Claude 的 MCP（Model Context Protocol）工具，打造更聰明的自動化流程。而且我們會用 Zeabur 來一鍵部署，整個過程超簡單，保證你看完就會動手做！

## 🌱 前情提要：n8n 跟 MCP 是什麼？

**✨ n8n 是？**

![](https://camo.githubusercontent.com/718889fb1884339f6a2b2057ecdfe31afc0037c0d1574e2edc6d4b78cc25dfb0/68747470733a2f2f6e386e696f73746f726167656163636f756e742e626c6f622e636f72652e77696e646f77732e6e65742f6e386e696f2d7374726170692d626c6f62732d70726f642f6173736574732f6769746875625f73637265656e5f325f383631353532333463332e706e67)

n8n 是一個開源的工作流程自動化工具。簡單說，它可以讓你像拼樂高一樣，把不同的應用串在一起，讓事情自己跑起來。不用寫程式也能做出厲害的自動化流程，支援超過 300+ 種常見服務。

想像你可以讓表單回覆自動寫進 Google Sheets、然後發通知到 Slack，甚至叫 AI 幫你處理內容——這些都能用 n8n 做到！

**🧠 那 MCP 呢？**

![](https://media.licdn.com/dms/image/v2/D4D12AQGL-9El6FwUXA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1737085628985?e=2147483647&v=beta&t=XY0W5gf6awD7q_vWJdvUTjBTVXyoEwZqsZKYTEhzyks)

MCP（Model Context Protocol）是由 Anthropic 推出的一個開放標準，主要是讓大型語言模型（像是 Claude）可以更容易跟外部工具或資料來源串接。你可以把它想成一座橋，幫 AI 跟真實世界的資料或工具「接起來」。

有了 MCP，AI 就不只是坐在那邊回答問題，而是可以動手做事、查資料、用工具，讓你打造出更有用的 AI 工作流程。

## 🚀 教學開始：把 n8n + MCP 跑起來！

接下來我們就一步步帶你完成整個流程。只要跟著做，就能在 Zeabur 上跑出一個自己的 n8n，自由使用 MCP 工具！

**Step 1️⃣：一鍵部署 n8n 到 Zeabur**

這步超簡單，Zeabur 已經幫你準備好模板了：

1. 開啟這個連結：[n8n 模板](https://zeabur.com/zh-TW/templates/W2H4RW?utm_source=zeabur&utm_medium=blog&utm_campaign=use-mcp-tools-with-n8n)
2. 點下「一鍵部署」按鈕
3. 照著畫面指示完成設定，大概 1 分鐘就搞定！

完成後，你就有一個自己的 n8n 網頁啦 ✨

**Step 2️⃣：建立你的 n8n 帳號**

第一次開啟 n8n 會請你設帳號，照畫面填寫 email 和密碼就好。

**Step 3️⃣：安裝 MCP 社群節點**

要讓 n8n 用到 MCP，我們需要裝一個社群節點（就像安裝外掛一樣）：

1. 打開 n8n，點右上角的「⚙️ 設定」

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/n8n-settings.png)

2. 切換到「社群節點」這一頁

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/n8n-community-nodes.png)

3. 點「安裝新節點」，輸入 `n8n-nodes-mcp`

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/n8n-install-community-node-mcp.png)

4. 按「安裝」，等一下就裝好了！

**Step 4️⃣：把 MCP 客戶端節點加進你的流程**

現在你可以在流程中新增 MCP 節點啦：

1. 建立一個新的工作流程（或打開你現有的）
2. 點「新增節點」，搜尋 `MCP Client`，加入流程中

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/mcp-node.png)

**Step 5️⃣：設定 MCP 客戶端節點**

這裡是 MCP 真正發功的地方，你要決定要讓它做什麼事（例如列出可用工具、執行某個工具等）：

1. 在 MCP 節點中選擇一個操作（例如「列出可用工具」）
2. 在 **「Credentials」** 那邊選擇 **「MCP Client (STDIO) API」**
3. **「Command」** 欄位輸入 `npx`
4. **「Arguments」** 輸入 `-y <你想要使用的 MCP 名稱>`，例如如果你先要讓 n8n 使用 AirBnB 的 MCP 來自動查看房源，可以輸入 `-y @openbnb/mcp-server-airbnb`

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/mcp-client-cred.png)

> 📦 MCP 清單可以參考這個：
👉 [awesome-mcp-servers GitHub 頁面](https://github.com/punkpeye/awesome-mcp-servers)

**Step 6️⃣：執行流程，讓 MCP 動起來！**

設定完成後，就可以點「執行」按鈕，讓整個流程跑起來啦。你可以看到 MCP 工具開始工作，像是幫你查資料、轉換格式、甚至跟其他工具整合。

![我成功在 n8n 工作流裡面取得 AirBnB MCP 可用的工具列表了！](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/mcp-client-list-tools.png)

## 🛠️ 找不到合適的 MCP 工具？自己開發一個吧！

如果你找不到合適的 MCP 工具，也可以自己開發一個，甚至用 AI 幫你寫！

1. 用 AI 開發工具（像是 Cursor、GPT）幫你生成 MCP server 程式碼
2. 把這個 server 部署到 Zeabur
3. 在 n8n 裡設定 MCP 客戶端節點，連接到你自己的 MCP

這樣你就能打造完全客製化的 AI 工具整合流程啦 🧑‍💻

## 🎉 結語：你現在已經是 n8n + MCP 的高手啦！

經過這幾個步驟，你應該已經能夠：

✅ 在 Zeabur 上部署 n8n
✅ 安裝 MCP 節點並設定好
✅ 讓 Claude 能夠使用外部工具
✅ 甚至打造自己的 MCP 工具

這樣的組合可以讓你的 AI 工作流程變得超強大。如果你覺得有幫助，別忘了分享給朋友，也歡迎留言告訴我們你做了什麼酷東西！

## 📚 延伸閱讀

- [MCP 官方介紹](https://modelcontextprotocol.io/introduction)
- [n8n 官方文件](https://docs.n8n.io/)
- [n8n 社群節點](https://docs.n8n.io/integrations/community-nodes/)
