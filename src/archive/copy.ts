import type { SiteLocale } from "../lib/urls.ts"

type ArchiveCopy = {
  thanks: string
  contact: string
  /** Opens the full list under a year. */
  all: (year: string) => string
  /** Follows a section's name in the link back to the archive. */
  archive: string
  notice: { title: string; body: string; blog: string }
  /** The line under the byline of a post's Markdown copy. */
  markdownNote: string
}

export const archiveCopy: Record<SiteLocale, ArchiveCopy> = {
  "zh-TW": {
    thanks: "謝謝你曾把專案交給 Zeabur。",
    contact: "對於原本的 Zeabur，有任何聯絡事項嗎？",
    all: (year) => `${year} 年的所有文章`,
    archive: "封存",
    notice: {
      title: "Zeabur 託管版時期的文章",
      body: "內容已停止更新，部分資訊可能不適用於開源版。",
      blog: "閱讀開源版部落格",
    },
    markdownNote: "這是 Zeabur 託管版的封存文章，已停止更新。文中的操作方式可能不適用於開源版。",
  },
  "zh-CN": {
    thanks: "谢谢你曾把项目交给 Zeabur。",
    contact: "有关原来的 Zeabur，需要联系我们吗？",
    all: (year) => `${year} 年的所有文章`,
    archive: "归档",
    notice: {
      title: "Zeabur 托管版时期的文章",
      body: "内容已停止更新，部分信息可能不适用于开源版。",
      blog: "阅读开源版博客",
    },
    markdownNote: "这是 Zeabur 托管版的历史文章，已停止更新。文中的操作方式可能不适用于开源版。",
  },
  en: {
    thanks: "Thank you for giving your projects a home here.",
    contact: "Questions about the original Zeabur?",
    all: (year) => `Everything from ${year}`,
    archive: "archive",
    notice: {
      title: "From Zeabur’s hosted edition",
      body: "No longer updated. Some details may not apply to the open-source edition.",
      blog: "Read the current blog",
    },
    markdownNote:
      "Archived from the hosted version of Zeabur. This article is no longer maintained and may not apply to Zeabur OSS.",
  },
}
