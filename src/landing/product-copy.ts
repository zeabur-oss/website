import type { SiteLocale } from "../lib/urls.ts"

// Words of the product pages that are not in the product's own docs.

export type ProductCopy = {
  shots: Record<"project" | "diagnosis" | "change-review" | "database" | "cluster", string>
  start: {
    agent: { title: string; body: string; link: string }
    zeatend: { title: string; body: string; steps: string; cluster: string }
    manual: { title: string; body: string; server: string; cluster: string; laptop: string }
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
    agent: {
      title: "交給 Agent",
      body: "把安裝提示詞貼給 Claude Code 或 Codex 這類 Coding Agent，它會照著文件安裝 Zeabur 開源版，或把 Zeabur 上的專案搬過來。",
      link: "看看怎麼交給 Agent",
    },
    zeatend: {
      title: "用 Zeatend 一步步安裝",
      body: "在伺服器上執行 Zeatend，照著終端機畫面選好發行版和設定，就能把這台伺服器裝成 Kubernetes 叢集。叢集裝好後，再用 Helm chart 裝上 Zeabur 開源版。",
      steps: "Zeatend 的安裝步驟",
      cluster: "用 Helm chart 裝上 Zeabur",
    },
    manual: {
      title: "自己動手安裝",
      body: "給想看清楚每個物件的叢集管理員。這幾種方式現在就能用：",
      server: "在一臺伺服器安裝",
      cluster: "用 Helm chart 裝進既有叢集",
      laptop: "用 zeaburctl 在自己的電腦開啟",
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
    agent: {
      title: "交给 Agent",
      body: "把安装提示词粘贴给 Claude Code 或 Codex 这类 Coding Agent，它会按照文档安装 Zeabur 开源版，或者把 Zeabur 上的项目迁移过来。",
      link: "看看怎么交给 Agent",
    },
    zeatend: {
      title: "用 Zeatend 一步步安装",
      body: "在服务器上运行 Zeatend，在终端界面里选好发行版和配置，就能把这台服务器装成 Kubernetes 集群。集群装好后，再用 Helm chart 装上 Zeabur 开源版。",
      steps: "Zeatend 的安装步骤",
      cluster: "用 Helm chart 装上 Zeabur",
    },
    manual: {
      title: "自己动手安装",
      body: "给想看清每个对象的集群管理员。下面几种方式现在就能用：",
      server: "在一台服务器上安装",
      cluster: "用 Helm chart 装进现有集群",
      laptop: "用 zeaburctl 在自己的电脑上打开",
    },
  },
}

const en: ProductCopy = {
  shots: {
    project:
      "The shop project as a map. worker keeps crashing, so it is first under Needs attention.",
    diagnosis:
      "worker has restarted 14 times. The error is in the logs of the run before the restart, with a button next to it that opens them.",
    "change-review":
      "Before the change to web is saved, the YAML diff shows NODE_ENV going from production to staging.",
    database:
      "A PostgreSQL database with one instance. Nothing takes over if it fails, so Zeabur OSS asks you to set up backups.",
    cluster:
      "The cluster page: Kubernetes 1.34 reaches end of life, a node is at 91% memory and its disk at 88%.",
  },
  start: {
    agent: {
      title: "Hand it to an agent",
      body: "Paste one prompt into a coding agent such as Claude Code or Codex. It follows the docs to install Zeabur OSS, or to move your projects over from Zeabur.",
      link: "See how it works",
    },
    zeatend: {
      title: "Step through it with Zeatend",
      body: "Run Zeatend on the server and pick a distribution and settings on its terminal screens. It turns the server into a Kubernetes cluster, and then you install Zeabur OSS with the Helm chart.",
      steps: "Zeatend's install steps",
      cluster: "Install Zeabur OSS with the Helm chart",
    },
    manual: {
      title: "Install it yourself",
      body: "For cluster admins who want to see every object. These work today:",
      server: "Install on one server",
      cluster: "Install the Helm chart on a cluster",
      laptop: "Open it on your own machine with zeaburctl",
    },
  },
}

export const productCopy: Record<SiteLocale, ProductCopy> = { en, "zh-TW": zhTW, "zh-CN": zhCN }
