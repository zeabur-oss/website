import type { SiteLocale } from "../lib/urls.ts"

// Words of the product pages that are not in the product's own docs.

export type ProductCopy = {
  shots: Record<"project" | "diagnosis" | "change-review" | "database" | "cluster", string>
  /** The other ways to start, each with a prompt, then the links for installing by hand. */
  start: {
    one: string
    vps: string
    mac: string
    cluster: string
    migrate: string
    manual: { title: string; server: string; zeatend: string; cluster: string; laptop: string }
  }
}

const zhTW: ProductCopy = {
  shots: {
    project: "shop 專案的地圖。worker 反覆崩潰，所以排在「需要處理」的第一列。",
    diagnosis:
      "worker 重新啟動了 14 次。錯誤在重新啟動前那一次執行的日誌裡，旁邊有開啟日誌的按鈕。",
    "change-review": "儲存 web 的變更前，先看 YAML 差異：NODE_ENV 從 production 改成 staging。",
    database:
      "只有一個執行個體的 PostgreSQL。這個執行個體故障時，沒有其他執行個體接手，所以 Zeabur 開源版提醒你設定備份。",
    cluster: "叢集頁：Kubernetes 1.34 即將停止支援、節點記憶體用到 91%、磁碟用到 88%。",
  },
  start: {
    one: "一台伺服器，或還沒有伺服器",
    vps: "好幾台 VPS",
    mac: "家裡或辦公室的 Mac mini",
    cluster: "已經有 Kubernetes 叢集",
    migrate: "從以前的 Zeabur 搬過來",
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
  shots: {
    project: "shop 项目的地图。worker 反复崩溃，所以排在“需要处理”的第一行。",
    diagnosis: "worker 重启了 14 次。错误在重启前那一次运行的日志里，旁边有打开日志的按钮。",
    "change-review": "保存 web 的变更前，先看 YAML 差异：NODE_ENV 从 production 改成 staging。",
    database:
      "只有一个实例的 PostgreSQL。这个实例出故障时，没有其他实例接手，所以 Zeabur 开源版提醒你设置备份。",
    cluster: "集群页：Kubernetes 1.34 即将停止支持，节点内存用到 91%，磁盘用到 88%。",
  },
  start: {
    one: "一台服务器，或者还没有服务器",
    vps: "好几台 VPS",
    mac: "家里或办公室的 Mac mini",
    cluster: "已经有 Kubernetes 集群",
    migrate: "从以前的 Zeabur 迁过来",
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
  shots: {
    project:
      "The shop project as a map. worker keeps crashing, so it is first under Needs attention.",
    diagnosis:
      "worker has restarted 14 times. The error is in the logs of the run before the restart, and a button next to it opens them.",
    "change-review":
      "Before the change to web is saved, the YAML diff shows NODE_ENV going from production to staging.",
    database:
      "A PostgreSQL database with one instance. Nothing takes over if it fails, so Zeabur OSS asks you to set up backups.",
    cluster:
      "The cluster page: Kubernetes 1.34 reaches end of life, a node is at 91% memory and its disk at 88%.",
  },
  start: {
    one: "One server, or none yet",
    vps: "Several VPSes",
    mac: "A Mac mini at home or in the office",
    cluster: "You already run Kubernetes",
    migrate: "Coming from the old Zeabur",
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
