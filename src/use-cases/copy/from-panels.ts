import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Fact = { text: string; href?: string }
type Item = { title: string; body: string }

export type FromPanelsCopy = PageBase & {
  prompt: string
  promptNote: string
  choose: {
    title: string
    stay: { title: string; items: string[] }
    move: { title: string; items: string[] }
  }
  /** Coolify, Dokploy and Zeabur OSS side by side; each fact links to the page it came from. */
  compare: { title: string; rows: { what: string; facts: [Fact, Fact, Fact] }[]; checked: string }
  map: { title: string; head: [string, string]; rows: [string, string][]; note: string }
  steps: { title: string; items: Item[] }
  faq: { title: string; items: { q: string; a: string }[] }
}

const coolify = {
  servers: "https://coolify.io/docs/knowledge-base/server/multiple-servers",
  install: "https://coolify.io/docs/get-started/installation",
  uninstall: "https://coolify.io/docs/get-started/uninstallation",
}
const dokploy = {
  cluster: "https://docs.dokploy.com/docs/core/cluster",
  install: "https://docs.dokploy.com/docs/core/installation",
  uninstall: "https://docs.dokploy.com/docs/core/uninstall",
}

const prompt = (locale: SiteLocale, text: string) =>
  text
    .replace("{move}", docsMarkdown(locale, "get-started/from-other-platforms"))
    .replace("{compose}", docsMarkdown(locale, "deploy/compose"))

export const fromPanelsCopy: Record<SiteLocale, FromPanelsCopy> = {
  "zh-TW": {
    meta: {
      title: "從 Coolify、Dokploy 搬到 Zeabur 開源版",
      description:
        "什麼時候該留在 Coolify 或 Dokploy，什麼時候適合換到 Kubernetes。三個平台的主機需求、多台主機和移除方式對照，以及先搬一個服務試用的步驟。",
    },
    title: "從 Coolify、Dokploy 搬過來，",
    accent: "先搬一個服務試試。",
    lead: "服務要分散到好幾台主機，或團隊開始用 Helm 和 Argo CD，就適合換到 Kubernetes。原本的面板照常執行，在新主機上測試過，再決定要不要搬其他服務。",
    prompt: prompt(
      "zh-TW",
      `我現在用 Coolify 或 Dokploy。照著 {move} 和 {compose}，先挑一個服務搬到新主機上的 Zeabur 開源版試用。
動手前，先列出要搬的服務、資料和網域，以及新主機的規格和月費，等我同意。
原本的面板、服務和資料都不要動。`,
    ),
    promptNote: "貼給 Claude Code 或 Codex。",
    choose: {
      title: "先看需不需要換",
      stay: {
        title: "這些情況，留在原本的面板",
        items: [
          "一台 2 GB 記憶體的主機就夠用，而且要在上面從 Git 建置。",
          "Compose 檔要掛載主機目錄、Docker socket，或使用特權容器。",
          "你用的軟體只有 Coolify 或 Dokploy 有現成範本。",
        ],
      },
      move: {
        title: "這些情況，適合搬到 Zeabur 開源版",
        items: [
          "有好幾台主機，想讓叢集決定服務跑在哪一台。",
          "已經在用 Helm、Argo CD 或 Flux，面板要能一起用。",
          "想用標準的 Kubernetes 物件，日後換工具也不用重建服務。",
        ],
      },
    },
    compare: {
      title: "三個平台的差別",
      rows: [
        {
          what: "服務跑在",
          facts: [
            { text: "每台主機的 Docker", href: coolify.servers },
            { text: "Docker，多台主機用 Docker Swarm", href: dokploy.cluster },
            { text: "Kubernetes：K3s、RKE2 或現有的叢集" },
          ],
        },
        {
          what: "最低記憶體",
          facts: [
            { text: "2 GB", href: coolify.install },
            { text: "2 GB", href: dokploy.install },
            { text: "2 GiB；從 Git 建置要 4 GiB" },
          ],
        },
        {
          what: "加第二台主機",
          facts: [
            {
              text: "同一個應用可以部署到多台，要準備映像檔倉庫和負載平衡器。有持久儲存的應用和 Compose 應用不支援。",
              href: coolify.servers,
            },
            {
              text: "加入 Swarm 叢集，要準備映像檔倉庫。",
              href: dokploy.cluster,
            },
            {
              text: "加入節點，由 Kubernetes 安排服務跑在哪一台。",
            },
          ],
        },
        {
          what: "移除面板後",
          facts: [
            {
              text: "應用的容器繼續執行。移除 Coolify Proxy 後，經過它的網域和 HTTPS 會中斷。",
              href: coolify.uninstall,
            },
            {
              text: "移除步驟會刪掉 Dokploy 的 Traefik、Docker 網路和設定目錄。",
              href: dokploy.uninstall,
            },
            { text: "服務、網域和 HTTPS 都留在叢集裡，照常運作。" },
          ],
        },
      ],
      checked: "Coolify 和 Dokploy 的內容來自各自的官方文件，2026 年 12 月 24 日查閱。",
    },
    map: {
      title: "原本的東西搬到哪裡",
      head: ["在 Coolify 或 Dokploy", "在 Zeabur 開源版"],
      rows: [
        ["從 Git 建置的應用", "從同一個 Git 儲存庫建置的服務"],
        ["Docker Compose", "匯入 Compose 檔，每個有 image 的服務會建立成一個服務"],
        ["只有 build: 的 Compose 服務", "改從 Git 部署"],
        ["PostgreSQL、MySQL、MariaDB、MongoDB", "Zeabur 開源版的資料庫，資料匯出後還原"],
        ["Redis", "Dragonfly（相容 Redis），或沿用 Redis 映像檔"],
        ["環境變數", "環境變數，機密的值另外存放"],
        ["Volume", "新的磁碟，檔案複製過去"],
        ["網域", "同一個網域，改 DNS 後自動簽發 HTTPS 憑證"],
      ],
      note: "匯入 Compose 只會建立服務，資料要另外搬。Zeabur 開源版和原本的面板都要用 80 和 443 埠，所以要裝在另一台主機。",
    },
    steps: {
      title: "先搬一個，再搬其他的",
      items: [
        { title: "準備一台新主機", body: "裝好 K3s 和 Zeabur 開源版。原本的主機不用動。" },
        { title: "挑一個小服務", body: "選沒有資料，或資料可以重建的服務，在新主機上重新部署。" },
        {
          title: "用臨時網址測試",
          body: "沒有設定網域，也有 sslip.io 的網址可以打開。看日誌、改設定、退回上一版都試一次。",
        },
        { title: "決定要不要繼續", body: "要搬，就還原資料，再改 DNS。不搬，刪掉新主機就好。" },
      ],
    },
    faq: {
      title: "搬之前會問的事",
      items: [
        {
          q: "我不想再搬第三次。",
          a: "服務在叢集裡是一般的 Deployment、Service 和 Ingress。日後移除 Zeabur 開源版，服務留在原處，用 kubectl 或 Helm 就能接著管理。",
        },
        {
          q: "Zeabur 開源版停止維護怎麼辦？",
          a: "服務不靠面板執行，會照常運作。原始碼採 Apache-2.0 授權，任何人都能 fork 後繼續維護。",
        },
        {
          q: "要先學會 Kubernetes 嗎？",
          a: "部署、網域、變數和備份都在面板上操作。服務出錯時，畫面會用一般的文字寫出原因。",
        },
        {
          q: "原本的面板可以一起用嗎？",
          a: "可以，放在不同的主機上。搬完之前，兩邊各自管理自己的服務。",
        },
      ],
    },
  },
  "zh-CN": {
    meta: {
      title: "从 Coolify、Dokploy 迁到 Zeabur 开源版",
      description:
        "什么时候该留在 Coolify 或 Dokploy，什么时候适合换到 Kubernetes。三个平台的服务器要求、多台服务器和卸载方式对照，以及先迁一个服务试用的步骤。",
    },
    title: "从 Coolify、Dokploy 迁过来，",
    accent: "先迁一个服务试试。",
    lead: "服务要分散到好几台服务器，或团队开始用 Helm 和 Argo CD，就适合换到 Kubernetes。原来的面板照常运行，在新服务器上测试过，再决定要不要迁其他服务。",
    prompt: prompt(
      "zh-CN",
      `我现在用 Coolify 或 Dokploy。按照 {move} 和 {compose}，先挑一个服务迁到新服务器上的 Zeabur 开源版试用。
动手前，先列出要迁的服务、数据和域名，以及新服务器的配置和月费，等我同意。
原来的面板、服务和数据都不要动。`,
    ),
    promptNote: "发给 Claude Code 或 Codex。",
    choose: {
      title: "先看需不需要换",
      stay: {
        title: "这些情况，留在原来的面板",
        items: [
          "一台 2 GB 内存的服务器就够用，而且要在上面从 Git 构建。",
          "Compose 文件要挂载宿主机目录、Docker socket，或使用特权容器。",
          "你用的软件只有 Coolify 或 Dokploy 有现成模板。",
        ],
      },
      move: {
        title: "这些情况，适合迁到 Zeabur 开源版",
        items: [
          "有好几台服务器，想让集群决定服务在哪一台运行。",
          "已经在用 Helm、Argo CD 或 Flux，面板要能一起用。",
          "想用标准的 Kubernetes 对象，以后换工具也不用重建服务。",
        ],
      },
    },
    compare: {
      title: "三个平台的区别",
      rows: [
        {
          what: "服务运行在",
          facts: [
            { text: "每台服务器的 Docker", href: coolify.servers },
            { text: "Docker，多台服务器用 Docker Swarm", href: dokploy.cluster },
            { text: "Kubernetes：K3s、RKE2 或现有的集群" },
          ],
        },
        {
          what: "最低内存",
          facts: [
            { text: "2 GB", href: coolify.install },
            { text: "2 GB", href: dokploy.install },
            { text: "2 GiB；从 Git 构建要 4 GiB" },
          ],
        },
        {
          what: "加第二台服务器",
          facts: [
            {
              text: "同一个应用可以部署到多台，要准备镜像仓库和负载均衡器。有持久化存储的应用和 Compose 应用不支持。",
              href: coolify.servers,
            },
            { text: "加入 Swarm 集群，要准备镜像仓库。", href: dokploy.cluster },
            { text: "添加节点，由 Kubernetes 安排服务在哪一台运行。" },
          ],
        },
        {
          what: "卸载面板后",
          facts: [
            {
              text: "应用的容器继续运行。移除 Coolify Proxy 后，经过它的域名和 HTTPS 会中断。",
              href: coolify.uninstall,
            },
            {
              text: "卸载步骤会删除 Dokploy 的 Traefik、Docker 网络和配置目录。",
              href: dokploy.uninstall,
            },
            { text: "服务、域名和 HTTPS 都留在集群里，照常运行。" },
          ],
        },
      ],
      checked: "Coolify 和 Dokploy 的内容来自各自的官方文档，2026 年 12 月 24 日查阅。",
    },
    map: {
      title: "原来的东西迁到哪里",
      head: ["在 Coolify 或 Dokploy", "在 Zeabur 开源版"],
      rows: [
        ["从 Git 构建的应用", "从同一个 Git 仓库构建的服务"],
        ["Docker Compose", "导入 Compose 文件，每个有 image 的服务各自独立"],
        ["只有 build: 的 Compose 服务", "改从 Git 部署"],
        ["PostgreSQL、MySQL、MariaDB、MongoDB", "Zeabur 开源版的数据库，数据导出后恢复"],
        ["Redis", "Dragonfly（兼容 Redis），或沿用 Redis 镜像"],
        ["环境变量", "环境变量，机密变量另外存放"],
        ["Volume", "新的存储卷，文件复制过去"],
        ["域名", "同一个域名，改 DNS 后自动签发 HTTPS 证书"],
      ],
      note: "导入 Compose 只会创建服务，数据要另外迁移。Zeabur 开源版和原来的面板都要用 80 和 443 端口，所以要装在另一台服务器。",
    },
    steps: {
      title: "先迁一个，再迁其他的",
      items: [
        { title: "准备一台新服务器", body: "装好 K3s 和 Zeabur 开源版。原来的服务器不用动。" },
        { title: "挑一个小服务", body: "选没有数据，或数据可以重建的服务，在新服务器上重新部署。" },
        {
          title: "用临时地址测试",
          body: "没有设置域名，也有 sslip.io 的地址可以打开。看日志、改配置、退回上一版都试一次。",
        },
        { title: "决定要不要继续", body: "要迁，就恢复数据，再改 DNS。不迁，删掉新服务器就好。" },
      ],
    },
    faq: {
      title: "迁移之前会问的事",
      items: [
        {
          q: "我不想再迁第三次。",
          a: "服务在集群里是普通的 Deployment、Service 和 Ingress。以后卸载 Zeabur 开源版，服务留在原处，用 kubectl 或 Helm 就能接着管理。",
        },
        {
          q: "Zeabur 开源版停止维护怎么办？",
          a: "服务不靠面板运行，会照常工作。源代码采用 Apache-2.0 许可，任何人都能 fork 后继续维护。",
        },
        {
          q: "要先学会 Kubernetes 吗？",
          a: "部署、域名、变量和备份都在面板上操作。服务出错时，界面会直接写出原因。",
        },
        {
          q: "原来的面板可以一起用吗？",
          a: "可以，放在不同的服务器上。迁完之前，两边各自管理自己的服务。",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "Move from Coolify or Dokploy to Zeabur OSS",
      description:
        "When to stay on Coolify or Dokploy and when Kubernetes fits better. Compare server requirements, multiple servers and removal, then try Zeabur OSS with one service first.",
    },
    title: "Coming from Coolify or Dokploy?",
    accent: "Move one service first.",
    lead: "Kubernetes starts to make sense when services need to spread over several servers, or when your team picks up Helm and Argo CD. Your current panel keeps running. Test one service on a new server, then decide about the rest.",
    prompt: prompt(
      "en",
      `I use Coolify or Dokploy today. Follow {move} and {compose} to move one service to Zeabur OSS on a new server as a trial.
Before you start, list the service, data and domains to move, and the new server's size and monthly price, and wait for my OK.
Don't touch the current panel, its services or its data.`,
    ),
    promptNote: "Paste this into Claude Code or Codex.",
    choose: {
      title: "Check whether you need to move",
      stay: {
        title: "Stay on your current panel if",
        items: [
          "One server with 2 GB of memory is enough, and you build from Git on it.",
          "Your Compose files mount host folders or the Docker socket, or run privileged containers.",
          "Only Coolify or Dokploy has a template for the software you use.",
        ],
      },
      move: {
        title: "Move to Zeabur OSS if",
        items: [
          "You have several servers and want the cluster to decide where each service runs.",
          "You already use Helm, Argo CD or Flux and need a dashboard that works alongside them.",
          "You want standard Kubernetes objects, so changing tools later doesn't mean rebuilding services.",
        ],
      },
    },
    compare: {
      title: "How the three differ",
      rows: [
        {
          what: "Services run on",
          facts: [
            { text: "Docker on each server", href: coolify.servers },
            { text: "Docker, with Docker Swarm for several servers", href: dokploy.cluster },
            { text: "Kubernetes: K3s, RKE2 or your existing cluster" },
          ],
        },
        {
          what: "Minimum memory",
          facts: [
            { text: "2 GB", href: coolify.install },
            { text: "2 GB", href: dokploy.install },
            { text: "2 GiB, or 4 GiB to build from Git" },
          ],
        },
        {
          what: "Adding a second server",
          facts: [
            {
              text: "One app can run on several servers, with a registry and load balancer you provide. Apps with persistent storage and Compose apps aren't supported.",
              href: coolify.servers,
            },
            {
              text: "Join it to a Swarm cluster, with a registry you provide.",
              href: dokploy.cluster,
            },
            { text: "Add a node, and Kubernetes decides where services run." },
          ],
        },
        {
          what: "After you remove the panel",
          facts: [
            {
              text: "App containers keep running. Removing Coolify Proxy stops the domains and TLS it handles.",
              href: coolify.uninstall,
            },
            {
              text: "The removal steps delete Dokploy's Traefik, Docker networks, and settings folder.",
              href: dokploy.uninstall,
            },
            { text: "Services, domains and HTTPS stay in the cluster and keep working." },
          ],
        },
      ],
      checked:
        "Coolify and Dokploy facts come from their official docs, read on December 24, 2026.",
    },
    map: {
      title: "Where everything goes",
      head: ["In Coolify or Dokploy", "In Zeabur OSS"],
      rows: [
        ["An app built from Git", "A service built from the same Git repository"],
        ["Docker Compose", "Import the file; each service with an image becomes its own service"],
        ["A Compose service with only build:", "Deploy it from Git"],
        ["PostgreSQL, MySQL, MariaDB, MongoDB", "A Zeabur OSS database, restored from an export"],
        ["Redis", "Dragonfly (Redis-compatible), or keep the Redis image"],
        ["Environment variables", "Environment variables, with secret values stored separately"],
        ["Volumes", "A new volume, with the files copied over"],
        ["Domains", "The same domain; HTTPS is issued after you change DNS"],
      ],
      note: "Importing Compose only creates the services; move the data separately. Zeabur OSS and your current panel both need ports 80 and 443, so install Zeabur OSS on another server.",
    },
    steps: {
      title: "Move one, then the rest",
      items: [
        {
          title: "Get a new server",
          body: "Install K3s and Zeabur OSS on it. Leave the old server alone.",
        },
        {
          title: "Pick a small service",
          body: "Choose one with no data, or data you can recreate, and deploy it on the new server.",
        },
        {
          title: "Test on a temporary URL",
          body: "An sslip.io address works before you set up a domain. Read the logs, change a setting and roll back.",
        },
        {
          title: "Decide whether to go on",
          body: "To move, restore the data and change DNS. To stop, delete the new server.",
        },
      ],
    },
    faq: {
      title: "Before you move",
      items: [
        {
          q: "I don't want to migrate a third time.",
          a: "In the cluster, your services are ordinary Deployments, Services and Ingresses. If you stop using Zeabur OSS, remove it. The services stay where they are, and you manage them with kubectl or Helm.",
        },
        {
          q: "What if Zeabur OSS stops being maintained?",
          a: "Running services don't depend on the dashboard, so they keep working. The source is Apache-2.0 licensed, and anyone can fork it and carry on.",
        },
        {
          q: "Do I have to learn Kubernetes first?",
          a: "You deploy, add domains, set variables and make backups in the dashboard. When a service fails, it states the cause in plain words.",
        },
        {
          q: "Can I run both panels?",
          a: "Yes, on separate servers. Until you finish moving, each one manages its own services.",
        },
      ],
    },
  },
}
