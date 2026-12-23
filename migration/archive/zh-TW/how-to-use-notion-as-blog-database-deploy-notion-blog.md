# 如何使用 Notion 作為部落格資料庫 - 3 分鐘部署 Notion 部落格

import ChangelogLayout from '@/src/components/Changelog/ChangelogLayout';


![](https://cdn.sanity.io/images/z9meudi7/production/d7f15fc7ac284ecea9061b3422eafe00cc25e182-1920x1440.png)

Notion 是一個出色的內容管理系統，適合建立個人和商業部落格。它允許您建立可分享的網頁，包含標題、文字、圖片和影片，並可以用各種方式組織。

## 為什麼需要部落格？

部落格是與受眾分享您的想法、經驗和專業知識的強大工具。它可以幫助建立您的線上形象，培養社群，並成為表達獨特想法的平台。

與 Notion 不同，當內容轉換為部落格時，會對更廣泛的受眾可見。這是因為部落格會被搜尋引擎索引，使您的內容更容易被對相關主題感興趣的人發現和存取。

![](https://cdn.sanity.io/images/z9meudi7/production/dad5f1d810694f87b950d07941902d3e9bd1f120-1920x1440.png)

## 如何將 Notion 內容同步到部落格？

當然可以。透過 Notion 官方 API，您可以輕鬆地透過頁面 ID 取得 Notion 內容。目前有許多優秀的範本可以使用 Notion API 建立部落格網站，如 Notion Next 和 Nobelium。

您只需要啟用分享並複製貼上您的 Notion 頁面 ID，服務就會自動將您的 Notion 內容同步到線上部落格網站。

![](https://cdn.sanity.io/images/z9meudi7/production/6f05ac318d2880cff899b3070a3a18d60debe168-1920x1280.png)

## 在哪裡部署我的部落格網站？

部署部落格網站有很多方法。例如，您可以自行租用或建立伺服器作為主機。也可以選擇一些平台輕鬆部署您的網站。Zeabur 是可以一鍵部署網站的平台之一。

以下是在 3 分鐘內將 Notion Next 部署到 Zeabur 的簡單教學。

### 步驟 1：取得 GitHub 和 Zeabur 帳號

首先，您需要一個 GitHub 帳號和 Zeabur 帳號。您可以使用 GitHub 帳號註冊 Zeabur。

您可以查看[此連結](https://github.com/signup)來取得 GitHub 帳號。取得帳號後，前往 [https://zeabur.com](https://zeabur.com) 並點選開始使用按鈕。會出現一個彈出視窗，顯示「使用 GitHub 登入」按鈕。點選它，授權 Zeabur 連接您的 GitHub，就完成了！您的 Zeabur 帳號就設定好了。

### 步驟 2：在 Zeabur 範本中找到 Notion Next 範本

在您同意 Zeabur 的服務條款並準備好帳號後，可以前往範本庫找到 [Notion Next 範本](https://zeabur.com/templates/7KPWBI)。

![](https://cdn.sanity.io/images/z9meudi7/production/f65612265447edd8abac46bf7c0bc03e38a9b708-1920x1280.png)

### 步驟 3：依照範本頁面的指示操作

如您所見，部署此範本需要完成一些設定。

![](https://cdn.sanity.io/images/z9meudi7/production/952cbd639abb34733389cd7b4a0e9dff76a69398-1920x1440.png)

第一個是您的 Notion 頁面 ID，如前面提到的，您需要填寫以便服務連接到您的 Notion 資料庫。

然後，您需要為此服務指定一個儲存庫，Zeabur 將自動為您建立一個與服務綁定的 GitHub 儲存庫。

最後，選擇部署部落格的區域並按下部署按鈕。部署將自動開始。

### 步驟 4：綁定網域讓大家看到您的部落格

部署完成後，您可以在服務頁面的網路標籤中綁定網域。

您可以使用以 .zeabur.app 結尾的免費子網域，或透過更新 DNS 記錄使用您自己的網域。

您也可以在[這裡](https://zeabur.com/docs/deploy/domain-binding)查看更詳細的部落格網站網域綁定指南。
