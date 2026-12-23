// Words of the docs pages and the 404 page.
import type { SiteLocale } from "../lib/urls.ts"

type DocsCopy = {
  onThisPage: string
  search: string
  noResults: string
  close: string
  previous: string
  next: string
  copyPrompt: string
  copy: string
  copied: string
  viewMarkdown: string
  edit: string
  aiTitle: string
  aiBody: string
  /** What the copy buttons put on the clipboard; `url` is the page's Markdown copy. */
  prompt: (url: string) => string
  callout: Record<"info" | "warn" | "error" | "success", string>
  notFound: { title: string; body: string; home: string; archive: string }
}

export const docsCopy: Record<SiteLocale, DocsCopy> = {
  en: {
    onThisPage: "On this page",
    search: "Search docs",
    noResults: "No pages match",
    close: "Close",
    previous: "Previous",
    next: "Next",
    copyPrompt: "Copy prompt for AI",
    copy: "Copy",
    copied: "Copied",
    viewMarkdown: "View Markdown",
    edit: "Edit on GitHub",
    aiTitle: "Hand this page to AI",
    aiBody: "Paste the prompt into Claude Code or Codex.",
    prompt: (url) =>
      `Read ${url} and do what it describes for me. Before each change, tell me what it will change.`,
    callout: { info: "Note", warn: "Caution", error: "Danger", success: "Tip" },
    notFound: {
      title: "Page not found",
      body: "The page may have moved. The docs and the blog are a click away.",
      home: "Home",
      archive: "Looking for something from the original Zeabur?",
    },
  },
  "zh-TW": {
    onThisPage: "本頁內容",
    search: "搜尋文件",
    noResults: "沒有符合的頁面",
    close: "關閉",
    previous: "上一頁",
    next: "下一頁",
    copyPrompt: "複製給 AI 的提示詞",
    copy: "複製",
    copied: "已複製",
    viewMarkdown: "查看 Markdown",
    edit: "在 GitHub 編輯",
    aiTitle: "交給 AI 做這一頁",
    aiBody: "把提示詞貼到 Claude Code 或 Codex。",
    prompt: (url) => `讀 ${url}，照這一頁幫我操作。每一步改動前，先告訴我會改什麼。`,
    callout: { info: "附註", warn: "注意", error: "危險", success: "提示" },
    notFound: {
      title: "找不到這個頁面",
      body: "頁面可能搬家了，可以從文件或部落格找找看。",
      home: "首頁",
      archive: "在找原本 Zeabur 的內容嗎？",
    },
  },
  "zh-CN": {
    onThisPage: "本页内容",
    search: "搜索文档",
    noResults: "没有匹配的页面",
    close: "关闭",
    previous: "上一页",
    next: "下一页",
    copyPrompt: "复制给 AI 的提示词",
    copy: "复制",
    copied: "已复制",
    viewMarkdown: "查看 Markdown",
    edit: "在 GitHub 编辑",
    aiTitle: "交给 AI 做这一页",
    aiBody: "把提示词粘贴到 Claude Code 或 Codex。",
    prompt: (url) => `读 ${url}，照这一页帮我操作。每一步改动前，先告诉我会改什么。`,
    callout: { info: "附注", warn: "注意", error: "危险", success: "提示" },
    notFound: {
      title: "找不到这个页面",
      body: "页面可能搬走了，可以从文档或博客找找看。",
      home: "首页",
      archive: "在找原来 Zeabur 的内容吗？",
    },
  },
}
