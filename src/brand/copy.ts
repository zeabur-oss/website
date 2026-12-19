import type { SiteLocale } from "../lib/urls.ts"

type Section = { title: string; line: string }

export type BrandCopy = {
  meta: { title: string; description: string }
  label: string
  title: string
  lead: string
  download: string
  logo: Section
  icon: Section
  usage: { title: string; items: string[] }
  bg: { light: string; dark: string }
  trademark: string
}

const zhTW: BrandCopy = {
  meta: {
    title: "Zeabur 品牌素材",
    description: "Zeabur 的標誌和圖示，提供 SVG、PNG 與 PDF 下載。",
  },
  label: "品牌素材",
  title: "Zeabur 品牌素材",
  lead: "要在文章、簡報或專案裡放 Zeabur 的標誌，請用這裡的檔案。",
  download: "下載品牌素材包",
  logo: { title: "標誌", line: "圖示加上 Zeabur 字樣。依背景選版本。" },
  icon: { title: "圖示", line: "只有圖示，用在頭貼、favicon 這類小空間。" },
  usage: {
    title: "使用方式",
    items: [
      "直接用這裡的檔案，不要重畫或換字型。",
      "淺色背景用淺色背景版，深色背景用深色背景版。",
      "縮放時保持原本比例。",
    ],
  },
  bg: { light: "淺色背景用", dark: "深色背景用" },
  trademark: "Zeabur 的名稱、標誌和圖示是 Zeabur Inc. 的商標，不在 Apache-2.0 授權範圍內。",
}

const zhCN: BrandCopy = {
  meta: {
    title: "Zeabur 品牌素材",
    description: "Zeabur 的标志和图标，提供 SVG、PNG 和 PDF 下载。",
  },
  label: "品牌素材",
  title: "Zeabur 品牌素材",
  lead: "要在文章、演示文稿或项目里放 Zeabur 的标志，请用这里的文件。",
  download: "下载品牌素材包",
  logo: { title: "标志", line: "图标加上 Zeabur 字样。按背景选版本。" },
  icon: { title: "图标", line: "只有图标，用在头像、favicon 这类小空间。" },
  usage: {
    title: "使用方式",
    items: [
      "直接使用这里的文件，不要重画或换字体。",
      "浅色背景用浅色背景版，深色背景用深色背景版。",
      "缩放时保持原本比例。",
    ],
  },
  bg: { light: "浅色背景用", dark: "深色背景用" },
  trademark: "Zeabur 的名称、标志和图标是 Zeabur Inc. 的商标，不在 Apache-2.0 许可证范围内。",
}

const en: BrandCopy = {
  meta: {
    title: "Zeabur brand assets",
    description: "The Zeabur logo and mark, as SVG, PNG and PDF files.",
  },
  label: "Brand",
  title: "Zeabur brand assets",
  lead: "Use these files when you put the Zeabur logo in an article, a slide deck or a project.",
  download: "Download the brand kit",
  logo: {
    title: "Logo",
    line: "The mark with the Zeabur wordmark. Pick the version for your background.",
  },
  icon: { title: "Icon", line: "The mark alone, for small spaces such as avatars and favicons." },
  usage: {
    title: "Usage",
    items: [
      "Use these files as they are. Do not redraw the logo or change its font.",
      "Use the light-background version on light backgrounds and the dark-background version on dark ones.",
      "Keep the proportions when you resize.",
    ],
  },
  bg: { light: "For light backgrounds", dark: "For dark backgrounds" },
  trademark:
    "The Zeabur name, logo and mark are trademarks of Zeabur Inc. The Apache-2.0 license does not cover them.",
}

export const brandCopy: Record<SiteLocale, BrandCopy> = { en, "zh-TW": zhTW, "zh-CN": zhCN }
