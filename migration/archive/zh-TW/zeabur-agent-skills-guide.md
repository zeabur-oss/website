# 你的 Coding Agent 現在能幫你管伺服器了——Zeabur Agent Skills 完整指南

> 從 Vibe Coding 到 Vibe Deploying——裝一組 Claude Code skills，Claude Code 就能租機、部署、管資料庫、綁網域，用自然語言搞定所有 AI DevOps 操作。

<AIHubShutdownNotice />

**TL;DR：** Zeabur Agent Skills 是一組 Claude Code skills（用 markdown 寫的指示檔），裝上去之後你的 Claude Code 就能租伺服器、部署專案、啟用 AI 模型、管資料庫、買網域——全部在終端機完成，不用開任何 Dashboard。

**名詞速查：**
- **Claude Code**：Anthropic 的 coding agent
- **Agent Skills**：Anthropic 的功能——用 markdown 指示檔教 Claude Code 新能力
- **Zeabur Agent Skills**：我們做的一組 Agent Skills，教 Claude Code 怎麼操作 Zeabur

---

## 為什麼你的 Coding Agent 還是沒辦法幫你部署？

Cursor、[Claude Code](https://www.anthropic.com/claude-code)、GitHub Copilot 這幾年把寫程式的門檻壓到了很低的地方。一個人配一個 coding agent，幾小時就能產出過去一個團隊要花好幾週才寫得出來的程式碼。vibe coding 對很多開發者來說已經是日常。

但寫完之後呢？**寫程式越來越容易，跑起來卻一樣難**——截至 2026 年初，Zeabur 上已經有 10,000+ 名開發者用 AI agent 處理部署和維運，這個數字還在往上走。

你的 agent 能幫你寫出整個票務系統，卻開不了一台伺服器，你還是得自己進 AWS Console 選機型、到 Dashboard 貼環境變數、去 DNS 面板設網域，再回到終端機確認服務有沒有活著。AI 的落差點不在寫程式，**在寫程式之後的一切**。

Zeabur 不是另一個部署平台，而是你的 **AI DevOps Engineer**——團隊裡那個負責搞定基礎設施、部署、日常維運的角色，只是這次換成 AI 在做。不是一顆部署按鈕，是會判斷、會排錯、會決策、也能直接動手的自動化維運。

**Agent Skills** 是這個方向的第一步——一組基於 [Anthropic 的 Agent Skills 功能](https://www.anthropic.com/news/skills)做出來的 skill（用 markdown 寫的指示檔），裝在你的 Claude Code 裡，教你的 coding agent 怎麼操作 Zeabur CLI，租伺服器、部署應用、管資料庫、設網域，全部用自然語言對話搞定。

---

## 如何安裝 Zeabur Agent Skills？

整個東西是一個 Claude Code plugin（透過 `claude plugin` 指令裝一次就好），裡面封裝了 30+ 個 skill——每個 skill 是一份 SKILL.md，教 Claude Code 怎麼執行一項特定的 Zeabur 操作。不用申請 API key、不用維護設定檔，幾秒鐘就能讓 Claude Code 多出操作 Zeabur 的能力。完整的 CLI 參數和 plugin 生態收在 [Zeabur Claude Code Skills 文件](https://zeabur.com/docs/developer/claude-code-skills)，下面列出日常會用到的幾種安裝方式：

**Claude Code（推薦）：**

```bash
claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur
```

也可以直接在 Claude Code 裡用 `/plugin` slash command 安裝。

> 裝過了？更新到最新版：`claude plugin update zeabur@zeabur`

裝完之後你不用手動選擇，Claude Code 會自動掃描 skills、遇到相關任務時載入對應的 SKILL.md。skills 只是知識層——告訴 Claude Code 什麼時候該呼叫哪個 `npx zeabur` 指令，真正執行的還是你本機的 Zeabur CLI。

---

## Zeabur Agent Skills 能做什麼？

裝完之後 Claude Code 會多出 **30+ 個會在需要時自動讀取的 skill**——vibe deploying（把 vibe coding 那種自然語言工作流延伸到部署、維運、除錯）這件事從這裡開始。先看一張表，感受一下從 vibe coding 到 vibe deploying 的差距有多大：

| 任務 | 傳統做法 | Agent Skills |
|------|---------|-------------|
| 租伺服器 | 開 5 個分頁比價，手動開機，15 分鐘 | 一句話，30 秒 |
| 部署應用 | 寫 Dockerfile + CI/CD，30 分鐘起 | 一句話，38 秒 |
| 接 AI API | 註冊 OpenAI + 綁卡 + 管 Key | 一句話，自動設定 |
| 管資料庫 | 開 pgAdmin 連線寫查詢 | 一句話，終端機直接跑 |
| 買網域 + 綁定 | 4 個介面切換，20 分鐘 | 一句話，2 分鐘 |
| 除錯 | SSH + 看日誌 + 改設定 + 重啟 | 一句話，自動診斷修復 |

以下每個場景都是從 vibe coding 過渡到 vibe deploying 的一個切面——看 Claude Code 怎麼從 coding agent 變成你的 AI DevOps Engineer。

### 怎麼在終端機裡比較 + 租一台伺服器？

傳統做法是開五個分頁，AWS、Hetzner、Linode、DigitalOcean 各查一遍，比完規格還要手動開機設 SSH，整個流程至少十五分鐘。

現在你只要說：
> 「幫我列出 Linode、GCP、Hetzner 的 2 vCPU / 4 GB 伺服器選項，比一下價格跟地區」

Claude Code 會即時查各家的方案、地區、價格、網路輸出流量，整理成表格給你。看到合適的再補一句「幫我租 Helsinki 那台 Hetzner」就完成，整個過程不用離開終端機，也不用打開任何 Dashboard。

![Claude Code 從終端機比較 Hetzner、Linode、GCP 的伺服器方案與地區](https://cdn.zeabur.com/blogs/zeabur-agent-skills-guide/1.png)

### 怎麼一句話部署 Claude Code 剛寫好的應用？

你花了一個下午用 Claude Code 寫出一個完整的 Next.js 應用，到了部署這步，以前你得去學 Docker、設 CI/CD、搞懂建置指令，光前置作業就半小時起跳。

現在你只要說：
> 「把這個專案部署到我的 Hetzner 伺服器」

Claude Code 自動偵測框架、處理建置跟上傳，**38 秒後應用就跑在 `https://my-app.zeabur.app`**，如果 Dockerfile 有問題，Agent Skills 還會幫你自動生成或修復。想看 vibe coding 一路做到 SEO 上線的進階案例，[這篇 Next.js + Ghost 實戰](https://zeabur.com/blogs/vibe-coding-ai-zeabur-nextjs-react-ghost-seo)從頭跑過一遍。

### 怎麼不申請 API Key 就用上 GPT-4o 和 Claude？

應用需要 AI 功能，但你不想再去 OpenAI 另外註冊帳號、綁信用卡、管多一組 Key，這些前置動作累積起來又是一段被打斷的工作流程。

你只要說：
> 「我的 app 需要 AI 功能，幫我設定 API」

Claude Code 會啟用 Zeabur AI Hub，自動設好 `OPENAI_API_KEY` 和 `OPENAI_BASE_URL` 環境變數，你的應用可以直接用標準 OpenAI SDK 呼叫 GPT-4o、Claude、[Gemini](https://deepmind.google/technologies/gemini/)、DeepSeek——**不用改一行程式碼，費用直接記在 Zeabur 帳戶上**。反過來也行，[直接讓 Claude Code 本身跑在 AI Hub 上按量付費](https://zeabur.com/blogs/use-claude-code-with-ai-hub)，一個 token 都不浪費。

### 怎麼在終端機裡直接查資料庫、跑 SQL？

傳統做法是先找到資料庫的連線字串，開 pgAdmin 或 DBeaver 連上去，然後才能開始寫查詢，光是「準備好環境」這件事就要好幾分鐘。

現在你只要說：
> 「資料庫裡有什麼？幫我新增一個測試帳號」

Claude Code 直接進你的 PostgreSQL 容器、列出資料表、跑 INSERT、回報結果。更複雜的查詢也能用自然語言下——「列出上週新註冊但沒付費的 user」、「把 event 表中 duration 超過 5 秒的記錄撈出來分組」——Claude 會幫你拼 SQL、跑查詢、把結果整成表。`mongosh`、`redis-cli`、`mysql` 全部同一個模式走，**你的終端機就是你的資料庫管理工具**。

### 應用出錯了，怎麼讓 agent 幫你除錯？

半夜通知來了，應用一直回 500，傳統做法是 SSH 進容器、看日誌、找根本原因、改設定、重啟，一套做下來至少半小時，前提還得記得那些指令怎麼打。

你只要說：
> 「app 一直回 500，幫我查」

Claude Code 會自動拉執行日誌、定位錯誤（例如 `JWT_SECRET` 環境變數是空的）、設好正確的值、重啟服務、跑測試確認，**整個排錯流程一段對話搞定**。

### 怎麼買網域、設 DNS、綁定服務一次搞定？

傳統做法是先去 Namecheap 買網域、再到 DNS 面板加 A record、回部署平台綁定、等 SSL 憑證簽發——四個步驟分散在至少四個不同介面。

你只要說：
> 「買 myapp.dev 並指向我的 app」

Claude Code 搜尋可用網域、完成註冊（$8.99/年）、設好 DNS record、綁到服務上、啟用 SSL，**一段對話，四步全部完成**。

<BlogSignupCTA
  title="想第一時間收到新 skill 更新？"
  description="Agent Skills 每次推出新 skill、重要升級、或跟 Claude 的新整合時，留 email 的人第一批收到，除此之外不打擾你。"
  buttonText="訂閱 skill 更新推送"
  note="一封確認信，之後只在有新東西時才寄。"
  surveyId="019da9c2-70d6-0000-a7aa-8afc367124a9"
/>

---

## 出錯了怎麼辦？agent 的除錯能力有多強？

上面的場景看起來都很順，但現實中部署一定會踩坑，而 Agent Skills 的真正價值不只是順利時幫你省時間——**是出問題時幫你找到答案**。

三個最常見的部署踩坑場景：

**Port Mismatch——部署成功但連不上**

應用跑在 8080，但代理預設導向 3000，結果就是 `dial tcp: connection refused`，這是部署新手最常踩的坑。Agent Skills 的 `port-mismatch` 診斷能力會自動比對應用監聽的 port 和代理設定，找到不一致直接修，你只要說「服務連不上」就好。

**啟動順序問題——資料庫還沒好，應用先啟動了**

應用啟動時嘗試連 PostgreSQL，但資料庫容器還在初始化，於是噴 `connection refused`，重啟一次可能好了，但下次部署又會遇到。Agent Skills 的 `startup-order` 能力會識別這個模式，幫你設好正確的服務依賴順序，從根本解決問題而不只是繞過去。

**Migration 卡住——服務一直顯示「等待中」**

應用預期另一個 migrator 服務先跑完資料庫遷移才啟動，但 Zeabur 不知道這個依賴關係，導致服務卡在等待狀態。Agent Skills 偵測到遷移等待的模式後，會引導你設好 migrator 服務，或直接在容器內跑遷移指令。

這些不是假設性的問題，是 Zeabur 支援團隊每天在處理的真實案例，Agent Skills 做的就是把這些排錯經驗內建成自動化的診斷流程。

---

## Zeabur Agent Skills 完整能力一覽：30+ 項 Skills

| 類別 | Skills | 說明 |
|------|--------|------|
| **部署** | deploy, dockerfile, template-deploy, deployment-logs, template-backup, database, object-storage | 部署本機專案或 GitHub repo、自動生成 Dockerfile、部署 marketplace 模板、部署資料庫 / 物件儲存、查日誌 |
| **伺服器** | server-catalog, server-rent, server-list | 瀏覽方案定價、租伺服器、查狀態 / 重開機 / SSH |
| **服務管理** | service-list, service-delete, service-exec, service-metric, restart, update-service | 列服務、進容器跑指令、查 CPU / Memory、重啟、更新設定 |
| **網域與 DNS** | domain-url, domain-register, domain-dns, email | 綁網域、註冊網域、管 DNS record、設 Zeabur Email (ZSend) |
| **環境變數** | variables | CRUD 環境變數 |
| **AI 服務** | ai-hub | 管 AI Hub 租戶、API Key、儲值、用量查詢 |
| **專案管理** | project-create, project-delete | 建立或刪除專案 |
| **模板** | template, template-publish | 撰寫驗證模板 YAML、publish 到 marketplace |
| **除錯** | port-mismatch, startup-order, migration, auth | 修 port 不匹配、啟動順序、migration 卡住、登入驗證 |

這 30+ 個 skill 全部開源在 [github.com/zeabur/agent-skills](https://github.com/zeabur/agent-skills)（MIT license）——想加哪個 skill、或覺得某個 skill 的執行邏輯可以更好，歡迎發 PR 過來。

---

## Zeabur Agent Skills 對你意味著什麼？

團隊狀況不一樣，切入點也不一樣——下面兩條路是平行的，不是進階關係。

### Self-Serve Builder：團隊裡有工程師，只想把部署搞定

你可能是一個人全棧的獨立開發者，也可能是三五人的 AI 新創團隊，共同點是**團隊裡有人能寫程式，但沒有人該把時間花在 DevOps 上**。

你同時在跑好幾個專案，每個都要重複一遍「開機 → 設定 → 部署 → 綁網域」的循環，花在基礎設施上的每一分鐘都是沒花在產品上的。Agent Skills 讓你把這整塊丟給 AI，每個專案只需要一段對話，訂閱 Team Plan 就能把整個團隊接進來。

成本算一下：Hetzner 伺服器 $9/月、網域 $8.99/年、AI Hub 按量付費——一個 MVP 的基礎設施壓在 $15/月以內完全做得到。對照一下，請一個 junior DevOps 一個月要幾千美金；你自己泡在 Dashboard 的時間更難算，但你知道那個數字不會小。

### Enterprise Client：痛點很清楚，但團隊裡沒有工程師

你能一句話講出想用 AI 解決什麼問題——自動化客服分流、內部報表工具、業務資料分析——但團隊裡沒有人懂 `npx`、看不懂終端機。過去這類需求只有兩條路：等 IT 排隊，或付幾十萬做專案外包。

上面那 30+ 項 skill，你不用自己學。Agent Skills 改變的不只是工程師的工作流，也改變了 Zeabur 交付 Enterprise 客戶的方式。每個月一次半天工作坊，由 Forward Deployed Engineer（FDE——源自 Palantir 的角色，工程師駐點在客戶現場把東西跑起來）陪你跑。你提需求。FDE 在現場用這組 Agent Skills 操作。產品當天就跑在你的網域上。不是交規格等三個月回應，是半天之內看到第一版。

這不是專案外包——基礎設施、repo、帳號都在你這邊，FDE 只是把 agent 跟你的業務語言接起來。做完一兩輪，日常迭代你的運營同事自己跟 agent 對話就能推進，不再卡在「找不到人改」的循環。

---

## 如何靠 Zeabur Agent Skills 一段對話從零到 production？

把這段直接貼到你的 Claude Code 裡：

```
幫我在 Hetzner Helsinki 租一台 2 vCPU / 4 GB 的伺服器，然後把我目前的專案部署上去。
部署完成後，幫我啟用 AI Hub 接 API、加上寄信功能、買 myapp.dev 並綁定到服務上，
最後部署一個 PostgreSQL 資料庫並連結到應用程式。
```

Claude Code 會依序執行：租機（$9/月）→ 偵測框架並部署 → 啟用 AI Hub 並設環境變數 → 建 Zeabur Email 並注入 SMTP 憑證 → 註冊網域、設 DNS 與 SSL → 部署資料庫並連結 `DATABASE_URL`。

**總花費：** 伺服器 $9/月 + 網域 $8.99/年。一段話，全程不開 Dashboard。

---

## 怎麼開始用 Zeabur Agent Skills？

```bash
claude plugin marketplace add zeabur/agent-skills && claude plugin install zeabur@zeabur
```

裝完之後打開 Claude Code，開始跟你的基礎設施對話。完整功能展示跟範例集看 [zeabur.com/skills](https://zeabur.com/skills)。

<BlogSignupCTA
  title="Skills 都裝好了？準備上線服務"
  description="一段對話就能租伺服器、部署、管資料庫——Free Plan 起步夠用，團隊規模上來再訂 Team Plan。"
  buttonText="免費開始使用"
  note="不需要信用卡。"
  secondaryHref="/pricing"
  secondaryText="想擴展到整個團隊？看方案"
/>
