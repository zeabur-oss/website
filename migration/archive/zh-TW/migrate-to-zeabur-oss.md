# Zeabur 開源版：在自己的主機上繼續使用 Zeabur

> 免費，用法和 Zeabur 一樣，還多了零信任與預設加密。一句話交給 AI 助手，就能把服務搬過去。

**TL;DR：** 打開 Claude Code、Codex 等能在你電腦上實際操作的 AI 助手，貼上這句話：

```text
讀 https://oss.zeabur.com/zh-TW/docs/zeabur/get-started/from-zeabur-com.md，把我在 Zeabur 的服務搬到我自己的伺服器上，用 Zeabur 開源版管理。
```

AI 助手會先列出你在 Zeabur 上的服務，幫你挑一台合適的主機、說明每月費用，接著裝好 Zeabur 開源版，再把服務和資料一起搬過去。租主機、切換網域這類要花錢或會動到設定的步驟，它都會先問過你。

<Note label="先確認你的期限">
  依[停止營運公告](/zh-TW/blogs/zeabur-is-shutting-down)，專用伺服器自 12 月 1 日起依各自的到期日陸續關閉。共享叢集自 12 月 1 日起暫停所有服務，但你仍可手動恢復運行、備份資料。12 月 31 日起所有服務停止。建議依自己的到期日早點安排，別等到最後一天。
</Note>

---

## 為什麼有 Zeabur 開源版？

Zeabur 這項服務即將結束，但我們不希望你因此失去用慣的開發方式。所以我們做了 Zeabur 開源版，願景很單純：讓你在自己的主機上，繼續用熟悉的方式部署服務。

說到自己架 Zeabur，很多人可能會擔心：會不會比較容易被駭？這也是我們最在意的事，所以我們從頭重新設計了 Zeabur 開源版保護你的方式：

- **沒有萬能鑰匙**：一般平台手上有一把能打開所有服務的鑰匙，一旦被偷，所有人的服務都會遭殃。Zeabur 開源版沒有這把鑰匙，只能拿你登入時領到的通行證，做你本來就能做的事，而且通行證很快就會過期。這種「不預設相信任何人，每一步都重新確認」的做法，就叫零信任（Zero-Trust）。
- **密碼與 API 金鑰預設加密**：放進機密變數的密碼和 API 金鑰，存到主機上時會自動加密，團隊裡沒有權限的人也看不到內容。
- **管理面板預設就很安全**：我們預設就想把你的平台保護好。管理員登入不能只靠密碼：可以用通行密鑰，也就是指紋、臉部辨識或手機解鎖。用密碼的話，還要再輸入手機驗證 App 的一次性驗證碼。就算密碼外洩，別人也登不進來。
- **資料在你手上**：服務和資料都在你自己的主機上，要放在哪個地區、哪一家的機房，你說了算。

![一般平台與 Zeabur 開源版的比較：一般平台握有一把能進出所有服務的萬能鑰匙。Zeabur 開源版沒有萬能鑰匙，每位成員只持有自己的通行證，只能進入自己的專案](/images/blogs/migrate-to-zeabur-oss/keys-zh-TW.svg)

想知道更多，可以讀讀[打造 Zero-Trust PaaS](https://oss.zeabur.com/zh-TW/blog/zero-trust-platform/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=zero-trust)。

Zeabur 開源版也改用業界通用的格式管理服務，不再是只有 Zeabur 看得懂的格式。AI 助手能直接看懂你的服務設定，也能幫你調整，所以搬家、排除問題或平常的照顧，都可以交給 AI 助手，不用等我們推出新功能。

我們也為 AI 助手寫好了一份遷移說明，就是上面那句話裡的連結。AI 助手讀過之後，就知道怎麼把 Zeabur 上的專案搬到你的主機，並盡量保留你原本的用法。

我們自己也照著這份說明，把還在 Zeabur 上的服務一個個搬到 Zeabur 開源版，過程很順利。

---

## Zeabur 開源版是什麼？

簡單來說，[Zeabur 開源版](https://github.com/zeabur-oss/zeabur?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=github)就是可以裝在你自己主機上的 Zeabur。專案、服務、網域、環境變數和範本，用起來都跟你熟悉的一樣。差別是主機由你自己租，要找哪家、選哪個方案，都由你決定。

![Zeabur 開源版的專案頁：my-apps 專案裡有 ghost、n8n、wordpress 三個服務和一個 MySQL 資料庫，全都正常運作](/images/blogs/migrate-to-zeabur-oss/project-zh-TW.webp)

| | Zeabur | Zeabur 開源版 |
| --- | --- | --- |
| 部署方式 | 從 GitHub、範本或上傳資料夾部署 | 一樣 |
| 網域、變數、紀錄、回到上一版 | 在服務頁操作 | 一樣 |
| 服務放在哪裡 | Zeabur 的主機 | 你自己租的主機 |
| 費用 | 付給 Zeabur | Zeabur 開源版本身免費，主機租金付給你選擇的主機商 |
| 誰來照顧主機 | Zeabur | 更新、備份和維護，由你或你的團隊負責 |
| 團隊成員登入 | Zeabur 帳號 | 每個人用自己的通行密鑰或密碼登入，只看得到分給自己的專案。管理員預設要通過兩道驗證 |

![Zeabur 開源版的服務頁：n8n 的概覽，上方分頁可以看日誌、部署紀錄、網路與環境變數](/images/blogs/migrate-to-zeabur-oss/service-zh-TW.webp)

除了熟悉的功能，我們也加了一些貼心的小設計。首頁會把所有專案待處理的事集中在一起。服務一直當機時，會用白話告訴你原因和怎麼處理。資料庫沒有備份副本，或主機的記憶體、空間快不夠時，也會主動提醒你。

![Zeabur 開源版的首頁：把主機磁碟快滿、排程任務失敗、服務一直當機這些問題集中列出，並用白話說明](/images/blogs/migrate-to-zeabur-oss/home-zh-TW.webp)

專案不會自動搬過來，每個服務和它的資料都要搬一次。你可以交給 AI 助手，也可以自己動手。

---

## 遷移流程

![從 Zeabur 遷移到 Zeabur 開源版的流程：在 Zeabur 盤點專案、備份資料與環境變數。在自己的主機安裝 Zeabur 開源版、重建服務與範本、還原資料並測試，最後切換網域](/images/blogs/migrate-to-zeabur-oss/flow-zh-TW.svg)

前兩步在 Zeabur 上做，後四步在你自己的主機上做。切換網域之前，Zeabur 上的服務都會照常運作，你隨時可以停下來，不用擔心。

開始之前，有兩件事要先跟你說：

- Zeabur 給你的 `.zeabur.app` 網址沒辦法帶走，搬完後要改用你自己的網域。
- Zeabur 的每日備份不會跟著搬過來，搬完後記得在 Zeabur 開源版重新設好備份。

---

## 跟 AI 助手說說你的情況：以 n8n 為例

假設你用 Zeabur 的範本部署了 n8n，專案就叫 n8n，放在共享叢集（比如 AWS 台北區域）上。

只貼開頭那句話也能搬，但多寫幾句你的情況，AI 助手就不用一項一項回頭問你：

```text
讀 https://oss.zeabur.com/zh-TW/docs/zeabur/get-started/from-zeabur-com.md，把我在 Zeabur 的服務搬到我自己的伺服器上，用 Zeabur 開源版管理。
這次只搬 n8n 這個專案，它放在共享叢集上。
我還沒有主機，請幫我推薦一台，先告訴我方案、地區和每月價格。
我的到期日是 12 月 1 日，想在晚上 11 點後切換網域。
```

每一行都是 AI 助手開始前會想知道的事：

- **要搬哪些服務**：只寫 n8n，AI 助手就不會動到你其他的專案。
- **放在哪裡**：寫出是共享叢集，AI 助手就知道要用哪種方式讀取你的服務。12 月 1 日之後共享叢集的服務會被暫停，要先手動恢復運行，才能備份資料。
- **主機**：已經租好主機的話，附上主機商給你的連線資訊。還沒有的話，AI 助手會先列出方案和價格，等你點頭才租。
- **期限和停機時段**：AI 助手會照你的到期日排時程，切換前也會再跟你確認一次。

接下來，AI 助手會依每個服務的類型，選合適的方式重建服務、還原資料。這些都寫在遷移說明裡了，你不用另外交代。

---

## 想自己動手？

想自己搬，或想知道 AI 助手每一步在做什麼，可以看看文件[從 Zeabur 過來](https://oss.zeabur.com/zh-TW/docs/zeabur/get-started/from-zeabur-com/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=docs)。想先把 Zeabur 上的資料備份下來，可以參考[搬出 Zeabur](/zh-TW/blogs/migrate-from-zeabur)。

---

## 遇到問題？

可以先請 AI 助手整理目前的狀況和錯誤訊息。Zeabur 開源版的問題，歡迎到我們的 [Discord](https://zeabur.com/dc) 找我們。Zeabur 上的服務、資料匯出或帳務問題，一樣透過 [Zeabur Support](https://zeabur.com/support) 聯絡我們。

Zeabur 這項服務會結束，但你熟悉的部署方式，可以在自己的主機上繼續下去。謝謝你一路陪著 Zeabur，歡迎試試 Zeabur 開源版，有任何想法都很歡迎告訴我們。
