---
title: 模板本地化
date: 2024-07-07
---

在 Zeabur，我們致力於提升用戶體驗，提供滿足多樣需求的工具。在最新的更新中，我們很高興地宣布，我們的模板現在支持本地化，這讓用戶可以用多種語言建立和自定義模板，從而更容易觸及和吸引全球受眾。

![](/archive/images/f83ff3a120287ba9.avif)

## 模板本地化的好處

- **提升用戶體驗:** 本地化確保用戶可以用他們偏好的語言與內容互動，從而提高理解和滿意度。這會帶來更個性化和更具吸引力的體驗。

- **更廣泛的受眾覆蓋:** 通過支持多種語言，您可以將影響力擴展到國際市場。這打開了與更廣泛受眾聯繫的機會，增加您潛在用戶群。

- **提升 SEO 表現:** 本地化內容往往在搜尋引擎中的本地查詢中表現更佳。這意味著您的模板頁面可以在搜尋結果中獲得更高排名，從而吸引更多來自不同地區的自然流量。

- **競爭優勢:** 提供本地化內容使您能夠從僅提供單一語言內容的競爭者中脫穎而出。這在語言多樣性顯著的市場中尤其是一個關鍵差異。

## 在 Zeabur 模板中使用本地化

目前，Zeabur 模板的本地化只能通過 Template Resource YAML 來完成。您可以在模板 URL 的結尾添加 `.yaml` 來下載模板的 Resource YAML，例如：

```bash
https://zeabur.com/templates/VZGGTI.yaml
```

下載資源 YAML 之後，您可以使用本地化鍵來添加本地化到資源 YAML 中。

```yaml
apiVersion: zeabur.com/v1
kind: Template
metadata:
    name: RSSHub
spec:
    # 省略
localization:
  zh-TW:
    description: RSSHub 是一個開源、易於使用且可擴展的 RSS 資訊聚合器，能夠從幾乎所有來源生成 RSS 資訊
    variables:
      - key: PUBLIC_DOMAIN
        type: DOMAIN
        name: 網域
        description: 你想將 RSSHub 綁在哪個網域上？
    readme: |-
        # RSSHub
        RSSHub 是一個開源、易於使用且可擴展的 RSS 資訊聚合器，能夠從幾乎所有來源生成 RSS 資訊。

        RSSHub 提供來自各種來源的數百萬內容，我們充滿活力的開源社群確保提供 RSSHub 的新路線、新功能和錯誤修復。
```

然後，您可以利用 Zeabur CLI 更新您的模板：

```bash
npx zeabur template update -c <template-code> -f <path-to-your-resource-yaml>
```

欲了解更多信息，您可以查看 "從 YAML 建立模板的本地化"。

## 結論

為 Zeabur 模板增加本地化支持使我們繼續實現提供多功能且易於使用的工具的使命。透過輕鬆建立多語言內容，您可以在數位領域達到新的高度。立即探索新的本地化特徵，輕鬆體驗吸引全球觀眾的好處。

請持續關注來自 Zeabur 的更多更新及增強功能，我們將繼續創新和改進我們的平台，以滿足您不斷變化的需求。
