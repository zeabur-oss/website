export const photos = ["decCanvas", "junShare", "multiProgress", "betaReady", "pauseAllowed26"]

export const stories: Record<
  string,
  { language: string; thanks: string; note: string; years: string[] }
> = {
  "zh-TW": {
    language: "繁體中文",
    thanks: "謝謝你曾把專案交給 Zeabur。",
    note: "歷史畫面重建，使用示例資料。文章已停止更新。",
    years: [
      "六月，登入頁上還寫著 Razzo。九月，部署按鈕換上 Zeabur 的名字。到了年底，前端、API 和資料庫已經能排在同一張畫布上。",
      "有人把自己的部署方式做成範本。把紫色的 Deploy to Zeabur 按鈕貼進 README，下一個人就能從那裡開始。",
      "按一次部署，背後可能要啟動好幾個服務。進度視窗讓你看見，RSSHub 已經跑起來，Redis 還在啟動。",
      "打開控制台，迎面而來的是一句「你想部署什麼？」。這一年，大家在 Zeabur 上部署 n8n 的次數突破了一萬次。",
      "託管服務走到尾聲。十二月，暫停的服務還能再啟動一次，讓大家有時間備份資料，把專案帶走。",
    ],
  },
  "zh-CN": {
    language: "简体中文",
    thanks: "谢谢你曾把项目交给 Zeabur。",
    note: "历史界面使用示例数据重建。文章已停止更新。",
    years: [
      "六月，登录页上还写着 Razzo。九月，部署按钮换上 Zeabur 的名字。到了年底，前端、API 和数据库已经能排在同一张画布上。",
      "有人把自己的部署方式做成模板。把紫色的 Deploy to Zeabur 按钮贴进 README，下一个人就能从那里开始。",
      "点一次部署，背后可能要启动好几个服务。进度窗口里，RSSHub 已经跑起来，Redis 还在启动。",
      "打开控制台，迎面而来的是一句「你想部署什么？」。这一年，大家在 Zeabur 上部署 n8n 的次数突破了一万次。",
      "托管服务走到尾声。十二月，暂停的服务还能重新启动，让大家有时间备份数据，把项目带走。",
    ],
  },
  en: {
    language: "English",
    thanks: "Thank you for giving your projects a home here.",
    note: "Screens reconstructed with sample data. Articles are no longer updated.",
    years: [
      "In June the sign-in page still said Razzo. In September the deploy button said Zeabur. By December the frontend, API and database shared one canvas.",
      "People turned their deployments into templates. A purple Deploy to Zeabur button in a README gave the next person a place to start.",
      "One click could start several services. The progress window showed what was happening while you waited. RSSHub was running and Redis was still starting.",
      "The dashboard opened with a question. What can I help you deploy? That year the community passed 10,000 n8n deployments.",
      "As hosting wound down in December, people could restart a paused service to make a backup and take their projects with them.",
    ],
  },
}
