import type { SiteLocale } from "../lib/urls.ts"
import type { EndedTopic } from "./ended.ts"

type Notice = { title: string; body: string }

type ShutdownCopy = {
  /** On the home page and the 404 page, by whether the site was built before the date. */
  notice: { before: Notice; after: Notice }
  announcement: string
  ended: {
    title: string
    lead: string
    install: string
    email: string
    topics: Record<EndedTopic, { title: string; body: string[] }>
  }
}

export const contactEmail = "contact@zeabur.com"

export const shutdownCopy: Record<SiteLocale, ShutdownCopy> = {
  en: {
    notice: {
      before: {
        title: "The Zeabur cloud service ends on January 1, 2027",
        body: "The date is in Taipei time (UTC+8). Zeabur OSS, which runs on your own servers, continues.",
      },
      after: {
        title: "The Zeabur cloud service ended on January 1, 2027",
        body: "Services on the cloud have stopped, and their data cannot be recovered. Zeabur OSS, which runs on your own servers, continues.",
      },
    },
    announcement: "Read the announcement",
    ended: {
      title: "The Zeabur cloud service has ended",
      lead: "Zeabur shut down its cloud service on January 1, 2027 (Taipei time).",
      install: "Install Zeabur OSS",
      email: "Email us",
      topics: {
        account: {
          title: "Projects, servers and accounts",
          body: [
            "Services on Zeabur and servers rented from Zeabur have stopped, and their data cannot be recovered.",
            "Zeabur did not delete servers that you own and had connected. Manage them with your server provider.",
            "To deploy again, you can install Zeabur OSS on your own server.",
          ],
        },
        domains: {
          title: "Domains bought through Zeabur",
          body: [
            "Zeabur no longer renews domains. A domain that is not transferred lapses after it expires.",
            `The deadline for requesting a transfer is December 31, 2026. If your domain has not been transferred, write to ${contactEmail} as soon as possible and include the domain name. We will check whether we can help.`,
          ],
        },
        support: {
          title: "Support",
          body: [`This page is no longer in use. For help, write to ${contactEmail}.`],
        },
        pricing: {
          title: "Plans and pricing",
          body: [
            "The plans of the Zeabur cloud service are no longer sold.",
            "Zeabur OSS is open source, and you install it on your own server.",
          ],
        },
      },
    },
  },
  "zh-TW": {
    notice: {
      before: {
        title: "Zeabur 雲端服務將於 2027 年 1 月 1 日終止",
        body: "日期以台北時間為準。在自己的伺服器上執行的 Zeabur 開源版不受影響。",
      },
      after: {
        title: "Zeabur 雲端服務已於 2027 年 1 月 1 日終止",
        body: "雲端上的服務已停止，資料無法復原。在自己的伺服器上執行的 Zeabur 開源版不受影響。",
      },
    },
    announcement: "閱讀停止營運公告",
    ended: {
      title: "Zeabur 雲端服務已終止",
      lead: "Zeabur 已於 2027 年 1 月 1 日（台北時間）終止雲端服務。",
      install: "安裝 Zeabur 開源版",
      email: "寄信聯絡我們",
      topics: {
        account: {
          title: "專案、伺服器與帳號",
          body: [
            "Zeabur 上的服務，以及向 Zeabur 租用的伺服器都已停止，資料無法復原。",
            "你自行連接到 Zeabur 的伺服器沒有被刪除，請到伺服器供應商的後台管理。",
            "如果要重新部署，可以在自己的伺服器上安裝 Zeabur 開源版。",
          ],
        },
        domains: {
          title: "在 Zeabur 購買的網域",
          body: [
            "Zeabur 已停止網域續約。沒有轉出的網域會在到期後失效。",
            `轉出申請的期限為 2026 年 12 月 31 日。如果網域尚未轉出，請儘速寄信到 ${contactEmail}，並註明網域名稱，我們會確認能否協助。`,
          ],
        },
        support: {
          title: "客服支援",
          body: [`這個頁面已停止使用。如需協助，請寄信到 ${contactEmail}。`],
        },
        pricing: {
          title: "方案與價格",
          body: [
            "Zeabur 雲端服務的方案已停止銷售。",
            "Zeabur 開源版是開放原始碼軟體，可以安裝在自己的伺服器上。",
          ],
        },
      },
    },
  },
  "zh-CN": {
    notice: {
      before: {
        title: "Zeabur 云服务将于 2027 年 1 月 1 日终止",
        body: "日期以台北时间为准。在自己的服务器上运行的 Zeabur 开源版不受影响。",
      },
      after: {
        title: "Zeabur 云服务已于 2027 年 1 月 1 日终止",
        body: "云端的服务已停止，数据无法恢复。在自己的服务器上运行的 Zeabur 开源版不受影响。",
      },
    },
    announcement: "阅读停止运营公告",
    ended: {
      title: "Zeabur 云服务已终止",
      lead: "Zeabur 已于 2027 年 1 月 1 日（台北时间）终止云服务。",
      install: "安装 Zeabur 开源版",
      email: "发邮件联系我们",
      topics: {
        account: {
          title: "项目、服务器与账号",
          body: [
            "Zeabur 上的服务，以及向 Zeabur 租用的服务器都已停止，数据无法恢复。",
            "你自行连接到 Zeabur 的服务器没有被删除，请到服务器提供商的控制台管理。",
            "如果要重新部署，可以在自己的服务器上安装 Zeabur 开源版。",
          ],
        },
        domains: {
          title: "在 Zeabur 购买的域名",
          body: [
            "Zeabur 已停止域名续费。没有转出的域名会在到期后失效。",
            `申请转出的截止日期为 2026 年 12 月 31 日。如果域名尚未转出，请尽快发邮件到 ${contactEmail}，并注明域名，我们会确认能否协助。`,
          ],
        },
        support: {
          title: "客服支持",
          body: [`此页面已停止使用。如需帮助，请发邮件到 ${contactEmail}。`],
        },
        pricing: {
          title: "方案与价格",
          body: [
            "Zeabur 云服务的方案已停止销售。",
            "Zeabur 开源版是开源软件，可以安装在自己的服务器上。",
          ],
        },
      },
    },
  },
}
