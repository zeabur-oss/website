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
  "ja-JP": {
    language: "日本語",
    thanks: "Zeabur にプロジェクトを預けてくださり、ありがとうございました。",
    note: "画面はサンプルデータで再現しています。記事の更新は終了しました。",
    years: [
      "6月のログイン画面にはまだ Razzo の名前がありました。9月に Zeabur となり、年末にはフロントエンド、API、データベースが一枚の画面に並びました。",
      "テンプレートを作り、README に紫の Deploy to Zeabur ボタンを貼ると、次の人もそこから始められるようになりました。",
      "ワンクリックで複数のサービスが起動。進捗画面では RSSHub が稼働し、Redis が起動中なのが見えました。",
      "ダッシュボードが「何をデプロイしますか？」と尋ねるように。この年、n8n のデプロイは1万回を超えました。",
      "ホスティング終了を迎える12月、停止中のサービスを再起動してデータをバックアップできるようになりました。",
    ],
  },
  "es-ES": {
    language: "Español",
    thanks: "Gracias por confiar tus proyectos a Zeabur.",
    note: "Pantallas recreadas con datos de ejemplo. Los artículos ya no se actualizan.",
    years: [
      "En junio aún se llamaba Razzo. En septiembre apareció el nombre Zeabur. En diciembre el frontend, la API y la base de datos ya compartían un lienzo.",
      "Un botón morado en el README permitía a otra persona desplegar tu plantilla.",
      "Un clic iniciaba varios servicios. La ventana mostraba que RSSHub ya funcionaba mientras Redis arrancaba.",
      "El panel empezó a preguntar qué querías desplegar. Ese año la comunidad superó los 10 000 despliegues de n8n.",
      "En diciembre, al cerrar el servicio de alojamiento, se podían reiniciar los servicios pausados para hacer una copia y llevarse los datos.",
    ],
  },
  "id-ID": {
    language: "Indonesia",
    thanks: "Terima kasih telah menitipkan proyek Anda di Zeabur.",
    note: "Tampilan dibuat ulang dengan data contoh. Artikel tidak lagi diperbarui.",
    years: [
      "Pada Juni namanya masih Razzo. September membawa nama Zeabur. Akhir tahun itu, frontend, API, dan basis data sudah tampil di satu kanvas.",
      "Tombol ungu di README memudahkan orang lain memakai templat yang Anda buat.",
      "Satu klik menjalankan beberapa layanan. Jendela progres menunjukkan RSSHub sudah aktif sementara Redis masih mulai berjalan.",
      "Dasbor mulai bertanya apa yang ingin Anda jalankan. Tahun itu komunitas melampaui 10.000 deployment n8n.",
      "Saat layanan hosting berakhir pada Desember, pengguna bisa menyalakan kembali layanan yang dijeda untuk mencadangkan dan memindahkan data.",
    ],
  },
}
