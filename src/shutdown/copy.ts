import type { SiteLocale } from "../lib/urls.ts"

type Notice = { title: string; body: string }

/** 2027-01-01 00:00 in Taipei. */
export const shutdownAt = Date.parse("2026-12-31T16:00:00Z")

const copy: Record<SiteLocale, { before: Notice; after: Notice; announcement: string }> = {
  en: {
    before: {
      title: "The Zeabur cloud service ends on January 1, 2027",
      body: "The date is in Taipei time (UTC+8). Zeabur OSS, which runs on your own servers, continues.",
    },
    after: {
      title: "The Zeabur cloud service has ended",
      body: "It ended on January 1, 2027 (Taipei time). Services on the cloud have stopped, and their data cannot be recovered. Zeabur OSS, which runs on your own servers, continues.",
    },
    announcement: "Read the announcement",
  },
  "zh-TW": {
    before: {
      title: "Zeabur 雲端服務將於 2027 年 1 月 1 日終止",
      body: "日期以台北時間為準。在自己的伺服器上執行的 Zeabur 開源版不受影響。",
    },
    after: {
      title: "Zeabur 雲端服務已終止",
      body: "雲端服務已於 2027 年 1 月 1 日（台北時間）終止。雲端上的服務已停止，資料無法復原。在自己的伺服器上執行的 Zeabur 開源版不受影響。",
    },
    announcement: "閱讀停止營運公告",
  },
  "zh-CN": {
    before: {
      title: "Zeabur 云服务将于 2027 年 1 月 1 日终止",
      body: "日期以台北时间为准。在自己的服务器上运行的 Zeabur 开源版不受影响。",
    },
    after: {
      title: "Zeabur 云服务已终止",
      body: "云服务已于 2027 年 1 月 1 日（台北时间）终止。云端的服务已停止，数据无法恢复。在自己的服务器上运行的 Zeabur 开源版不受影响。",
    },
    announcement: "阅读停止运营公告",
  },
}

/** The notice as of `now`, in milliseconds. */
export function shutdownNotice(locale: SiteLocale, now: number) {
  const { before, after, announcement } = copy[locale]
  return { ...(now < shutdownAt ? before : after), announcement }
}
