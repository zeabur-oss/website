import type { SiteLocale } from "../lib/urls.ts"

// Words of the product pages that are not in the product's own docs.

export type ProductCopy = {
  /** The other ways to start, each with a prompt, then the links for installing by hand. */
  start: {
    one: string
    vps: string
    mac: string
    cluster: string
    manual: { title: string; server: string; zeatend: string; cluster: string; laptop: string }
  }
}

const zhTW: ProductCopy = {
  start: {
    one: "一台伺服器，或還沒有伺服器",
    vps: "好幾台 VPS",
    mac: "家裡或辦公室的 Mac mini",
    cluster: "已經有 Kubernetes 叢集",
    manual: {
      title: "自己動手安裝",
      server: "在一台伺服器安裝",
      zeatend: "用 Zeatend 準備伺服器",
      cluster: "用 Helm chart 裝進既有叢集",
      laptop: "用 zeaburctl 在電腦上開啟既有叢集的面板",
    },
  },
}

const zhCN: ProductCopy = {
  start: {
    one: "一台服务器，或者还没有服务器",
    vps: "好几台 VPS",
    mac: "家里或办公室的 Mac mini",
    cluster: "已经有 Kubernetes 集群",
    manual: {
      title: "自己动手安装",
      server: "在一台服务器上安装",
      zeatend: "用 Zeatend 准备服务器",
      cluster: "用 Helm chart 装进现有集群",
      laptop: "用 zeaburctl 在电脑上打开现有集群的面板",
    },
  },
}

const en: ProductCopy = {
  start: {
    one: "One server, or none yet",
    vps: "Several VPSes",
    mac: "A Mac mini at home or work",
    cluster: "You already run Kubernetes",
    manual: {
      title: "Install it yourself",
      server: "Install on one server",
      zeatend: "Prepare a server with Zeatend",
      cluster: "Install into an existing cluster with the Helm chart",
      laptop: "Open an existing cluster's dashboard with zeaburctl",
    },
  },
}

export const productCopy: Record<SiteLocale, ProductCopy> = { en, "zh-TW": zhTW, "zh-CN": zhCN }
