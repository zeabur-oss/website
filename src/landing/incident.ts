import type { SiteLocale } from "../lib/urls.ts"

// One made-up incident on /zeabur: version 1.4.2 of web leaks memory until it is rolled back.

/** Running normally, crash-looping on the new version, and back on the previous one. */
export type Stage = "ok" | "failing" | "restored"

/** The memory limit of web, in MiB. */
const LIMIT = 512
const NORMAL = 205
const AFTER_RESTART = 150
/** How many readings the chart shows. */
const SHOWN = 90
const VIEW = { width: 600, height: 200, top: 22 }

/** The memory of web, one reading at a time. */
export class Memory {
  #tick = 0
  #level = NORMAL
  readings: number[] = []

  constructor() {
    this.advance("ok", SHOWN)
  }

  get latest() {
    return Math.round(this.readings.at(-1) ?? NORMAL)
  }

  advance(stage: Stage, count = 1) {
    for (let i = 0; i < count; i++) this.readings.push(this.#next(stage))
    this.readings = this.readings.slice(-SHOWN)
  }

  #next(stage: Stage) {
    this.#tick += 1
    if (stage !== "failing") {
      const wave = Math.sin(this.#tick * 0.9) * 9 + Math.sin(this.#tick * 0.37) * 6
      this.#level += (NORMAL - this.#level) * 0.3 + wave
      return this.#level
    }
    this.#level += 17 + Math.sin(this.#tick) * 7
    if (this.#level < LIMIT) return this.#level
    this.#level = AFTER_RESTART
    return LIMIT
  }

  /** The SVG path of the line, and of the area under it. */
  paths() {
    const scale = (VIEW.height - VIEW.top) / LIMIT
    const points = this.readings.map((value, i) => {
      const x = (i * VIEW.width) / (SHOWN - 1)
      return `${x.toFixed(1)} ${(VIEW.height - value * scale).toFixed(1)}`
    })
    const line = `M${points.join("L")}`
    return { line, area: `${line}L${VIEW.width} ${VIEW.height}L0 ${VIEW.height}Z` }
  }
}

export type LogLine = [level: "INFO" | "WARN" | "ERROR", text: string]

const healthy: LogLine[] = [
  ["INFO", "GET /products 200 5ms"],
  ["INFO", "GET /cart 200 7ms"],
  ["INFO", "POST /orders 201 18ms"],
]
const failing: LogLine[] = [
  ["INFO", "server listening on :3000"],
  ["INFO", "GET /products 200 14ms"],
  ["WARN", "heap used 480 MB"],
  ["ERROR", "JavaScript heap out of memory"],
]

/** Line `n` of the log of web. */
export function logLine(stage: Stage, n: number): LogLine {
  const lines = stage === "failing" ? failing : healthy
  return lines[n % lines.length] ?? ["INFO", ""]
}

type Card = { title: string; body: string }
type IncidentCopy = {
  title: string
  usage: Card & { unit: string; limit: string; chart: string }
  alert: Card & { subject: string; text: string; sent: string; none: string }
  logs: Card
  versions: Card & {
    /** What each version's row says at each stage. */
    next: Record<Stage, string>
    current: Record<Stage, string>
    older: string
    rollBack: string
    again: string
  }
}

export const incidentCopy: Record<SiteLocale, IncidentCopy> = {
  "zh-TW": {
    title: "新版出問題時\n看得到原因，也退得回去",
    usage: {
      title: "記憶體用到哪裡",
      body: "用量和上限畫在同一張圖上。",
      unit: "MiB，web 目前的記憶體用量",
      limit: `上限 ${LIMIT} MiB`,
      chart: "web 的記憶體用量一再升到上限，每次重新啟動後又降下來",
    },
    alert: {
      title: "出事了會通知你",
      body: "傳到 Slack、Discord、Telegram 或 Email。",
      subject: "web 反覆當機",
      text: "記憶體超過上限，已經重新啟動 3 次。",
      sent: "剛剛，傳到 Slack",
      none: "目前沒有通知",
    },
    logs: { title: "當機前寫了什麼", body: "重新啟動之後，前一次執行的日誌也還在。" },
    versions: {
      title: "退回上一版",
      body: "按下去，看 web 怎麼恢復。",
      next: { ok: "準備部署", failing: "反覆當機", restored: "有問題，已退回" },
      current: { ok: "運作中", failing: "前天", restored: "運作中" },
      older: "12 天前",
      rollBack: "退回這一版",
      again: "再看一次",
    },
  },
  "zh-CN": {
    title: "新版出问题时\n看得到原因，也退得回去",
    usage: {
      title: "内存用到哪里",
      body: "用量和上限画在同一张图上。",
      unit: "MiB，web 当前的内存用量",
      limit: `上限 ${LIMIT} MiB`,
      chart: "web 的内存用量一再升到上限，每次重启后又降下来",
    },
    alert: {
      title: "出事了会通知你",
      body: "发到 Slack、Discord、Telegram 或邮箱。",
      subject: "web 反复崩溃",
      text: "内存超过上限，已经重启 3 次。",
      sent: "刚刚，发到 Slack",
      none: "目前没有通知",
    },
    logs: { title: "崩溃前写了什么", body: "重启之后，前一次运行的日志也还在。" },
    versions: {
      title: "退回上一版",
      body: "按下去，看 web 怎么恢复。",
      next: { ok: "准备部署", failing: "反复崩溃", restored: "有问题，已退回" },
      current: { ok: "运行中", failing: "前天", restored: "运行中" },
      older: "12 天前",
      rollBack: "退回这一版",
      again: "再看一次",
    },
  },
  en: {
    title: "When a release breaks,\nsee why and roll it back",
    usage: {
      title: "How much memory it uses",
      body: "Usage and its limit, on one chart.",
      unit: "MiB of memory used by web",
      limit: `Limit ${LIMIT} MiB`,
      chart: "Memory of web climbs to its limit again and again, and drops after each restart",
    },
    alert: {
      title: "You get an alert",
      body: "In Slack, Discord, Telegram or email.",
      subject: "web keeps crashing",
      text: "It ran over its memory limit and has restarted 3 times.",
      sent: "Just now, in Slack",
      none: "No alerts",
    },
    logs: {
      title: "What it logged before the crash",
      body: "The logs of the previous run are still there after a restart.",
    },
    versions: {
      title: "Back to the previous version",
      body: "Try it, and watch web recover.",
      next: { ok: "About to deploy", failing: "Keeps crashing", restored: "Rolled back" },
      current: { ok: "Running", failing: "2 days ago", restored: "Running" },
      older: "12 days ago",
      rollBack: "Roll back",
      again: "Watch again",
    },
  },
}
