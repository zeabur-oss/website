---
title: 國際化與自定義路徑
date: 2023-04-06
---

## 支援簡體和繁體中文的國際化

![](/archive/images/92bea8d5cafc3784.avif)

我們在控制台中新增了中文語言支持。

要更改語言，可以前往設定模式，選擇你的語言偏好。

你從 Zeabur 接收到的電子郵件通知也會根據你在控制台上所設定的語言進行顯示！

## Node.js 服務的自定義建構和啟動命令

![](/archive/images/1c59bd71d9f176fd.avif)

你現在可以覆寫 Node.js 服務的預設建構和啟動命令！這對於 monorepo 專案或是擁有與預設框架配置不同的自定義配置非常有用。

除了 Node.js，該功能很快也會對其他提供商（如 Go、Python、Java 等）開放！

## Node.js 服務的自定義輸出路徑

![](/archive/images/ee477275e9e8ef7f.avif)

對於一些以靜態文件作為輸出的專案（如 Vite、create-react-app 或不使用 SSR 的 Astro），你可以提供輸出目錄，Zeabur 會將其作為靜態文件進行部署。這可以幫助你減少 CPU 和記憶體的使用，因為你不需要任何運行時來提供這些文件。

除了 Node.js，該功能很快也會對其他提供商（如 Go、Python、Java 等）開放！

## 以原始格式編輯變數

![](/archive/images/f5065964beabbc74.avif)

你現在可以在原始編輯器中編輯變數，這對於將現有變數從 .env 文件中導入/導出非常有幫助。

## 變數參考

![](/archive/images/23276c3a81563d26.avif)

你現在可以在變數編輯器中使用模板語法來引用其他變數。在部署過程中，真實值將自動解析。

## 專案圖標和描述

![](/archive/images/f8d6919f8e62f175.avif)

你現在可以為每個專案設定專案圖標和描述。

## 其他更新

1. 我們的開發者計劃已經達到100個訂閱！感謝你的支持。
2. Node.js 提供商：Astro SSR 支持 https\://github.com/zeabur/astro-ssr-template
3. PHP 提供商：支持 ThinkPHP <https://github.com/zeabur/thinkphp-template>
4. PHP 提供商：支持 Codeigniter <https://github.com/zeabur/codeigniter-template>
5. 服務市場：支持 SurrealDB <https://surrealdb.com/>
6. 服務市場：支持 AFFiNE <https://affine.pro/>

## 修復的問題

1. 市場服務指標
2. 避免用戶刪除專案的最後一個環境
3. 使用指標值加倍
4. 建構日誌流式傳輸到運行時日誌窗口
5. 點擊專案列表頁面的加號圖標無法打開建立服務模式
