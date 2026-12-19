import type { SiteLocale } from "../lib/urls.ts"
import type { ColorId } from "./kit.ts"

type Section = { title: string; line: string }

export type BrandCopy = {
  meta: { title: string; description: string }
  label: string
  title: string
  lead: string
  download: string
  files: (count: number) => string
  logo: Section
  mark: Section
  colors: Section & { names: Record<ColorId, string> }
  usage: { title: string; items: string[] }
  bg: { light: string; dark: string }
  trademark: string
}

const zhTW: BrandCopy = {
  meta: {
    title: "Zeabur 品牌素材",
    description: "Zeabur 的標誌、圖示和品牌色，提供 SVG 與 PNG 下載。",
  },
  label: "品牌素材",
  title: "Zeabur 品牌素材",
  lead: "要在文章、簡報或專案裡放 Zeabur 的標誌，請用這裡的檔案。檔案取自 Zeabur 設計系統。",
  download: "下載品牌素材包",
  files: (count) => `${count} 個檔案 · SVG 與 PNG · ZIP`,
  logo: { title: "標誌", line: "圖示加上 Zeabur 字樣。依背景選版本。" },
  mark: { title: "圖示", line: "只有圖示，用在頭像、favicon 這類小空間。" },
  colors: {
    title: "品牌色",
    line: "標誌用的顏色，取自設計系統的 token。",
    names: { violet: "紫", orangered: "橘紅", markOrangered: "圖示橘紅", ink: "墨色", white: "白" },
  },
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
    description: "Zeabur 的标志、图标和品牌色，提供 SVG 和 PNG 下载。",
  },
  label: "品牌素材",
  title: "Zeabur 品牌素材",
  lead: "要在文章、演示文稿或项目里放 Zeabur 的标志，请用这里的文件。文件取自 Zeabur 设计系统。",
  download: "下载品牌素材包",
  files: (count) => `${count} 个文件 · SVG 和 PNG · ZIP`,
  logo: { title: "标志", line: "图标加上 Zeabur 字样。按背景选版本。" },
  mark: { title: "图标", line: "只有图标，用在头像、favicon 这类小空间。" },
  colors: {
    title: "品牌色",
    line: "标志用的颜色，取自设计系统的 token。",
    names: { violet: "紫", orangered: "橙红", markOrangered: "图标橙红", ink: "墨色", white: "白" },
  },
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
    description: "The Zeabur logo, mark and brand colors, as SVG and PNG files.",
  },
  label: "Brand",
  title: "Zeabur brand assets",
  lead: "Use these files when you put the Zeabur logo in an article, a slide deck or a project. They come from the Zeabur design system.",
  download: "Download the brand kit",
  files: (count) => `${count} files · SVG and PNG · ZIP`,
  logo: {
    title: "Logo",
    line: "The mark with the Zeabur wordmark. Pick the version for your background.",
  },
  mark: { title: "Mark", line: "The mark alone, for small spaces such as avatars and favicons." },
  colors: {
    title: "Colors",
    line: "The colors of the logo, from the design system's tokens.",
    names: {
      violet: "Violet",
      orangered: "Orange red",
      markOrangered: "Mark orange red",
      ink: "Ink",
      white: "White",
    },
  },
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
