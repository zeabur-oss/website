// MingCute (mingcute_icon, Apache-2.0) for icons and Simple Icons (simple-icons, CC0) for brand logos,
// read at build time. Every icon on the site comes from here, Starlight's own included.
import { readFileSync, readdirSync } from "node:fs"
import { createRequire } from "node:module"
import { basename, dirname, join } from "node:path"

export type IconWeight = "line" | "fill"

const require = createRequire(import.meta.url)
const mingcute = join(dirname(require.resolve("mingcute_icon/package.json")), "svg")
const simpleIcons = dirname(require.resolve("simple-icons/icons/github.svg"))

/** MingCute file paths by icon name, such as `arrow_right_line`. */
const files = new Map(
  readdirSync(mingcute, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".svg"))
    .map((file) => [basename(file, ".svg"), join(mingcute, file)]),
)

/** The names the site uses. A `si:` value is a Simple Icons logo. */
const names: Record<string, string> = {
  anchor: "anchor",
  "app-window": "layout",
  "apple-logo": "si:apple",
  archive: "archive",
  "arrow-circle-up": "arrow_up_circle",
  "arrow-down": "arrow_down",
  "arrow-left": "arrow_left",
  "arrow-right": "arrow_right",
  "arrow-square-out": "external_link",
  "arrow-up": "arrow_up",
  "arrow-up-right": "arrow_right_up",
  "arrows-clockwise": "refresh_2",
  "arrows-left-right": "transfer_horizontal",
  article: "news",
  asterisk: "asterisk",
  at: "at",
  "book-open": "book_2",
  "book-open-text": "book_6",
  browser: "web",
  "caret-circle-down": "arrow_down_circle",
  "caret-down": "down",
  "caret-left": "left",
  "caret-right": "right",
  "caret-up": "up",
  "caret-up-down": "selector_vertical",
  "chat-centered-text": "chat_2",
  check: "check",
  "check-circle": "check_circle",
  "check-square-offset": "checkbox",
  "cloud-arrow-down": "download_3",
  "cloud-arrow-up": "upload_3",
  code: "code",
  command: "command",
  cookie: "cookie",
  copy: "copy_2",
  cpu: "chip",
  cube: "cube",
  "cursor-click": "cursor_3",
  database: "storage",
  desktop: "computer",
  "device-mobile": "cellphone",
  "discord-logo": "si:discord",
  door: "door",
  "door-open": "open_door",
  dot: "dot_circle",
  "download-simple": "download_2",
  file: "file",
  "file-plus": "file_new",
  "file-text": "document",
  fingerprint: "fingerprint",
  flask: "flask",
  folder: "folder",
  "folder-dashed": "folder_open",
  "gear-six": "settings_3",
  "git-branch": "git_branch",
  "github-logo": "si:github",
  "google-logo": "si:google",
  hammer: "hammer",
  "hard-drives": "server",
  hash: "hashtag",
  heart: "heart",
  heartbeat: "heartbeat",
  house: "home_4",
  "identification-card": "IDcard",
  image: "pic",
  info: "information",
  key: "key_2",
  "kubernetes-logo": "si:kubernetes",
  lightbulb: "bulb",
  "line-segment": "line",
  link: "link",
  "link-simple": "link_2",
  "linux-logo": "si:linux",
  list: "menu",
  "list-bullets": "list_ordered",
  "list-checks": "list_check",
  "lock-key": "lock",
  "magnifying-glass": "search",
  memory: "chip",
  moon: "moon",
  network: "sitemap",
  note: "notebook",
  package: "package",
  paragraph: "paragraph",
  path: "route",
  pen: "pen",
  "pencil-simple": "pencil",
  "person-simple-walk": "walk",
  pill: "capsule",
  pipe: "transfer_horizontal",
  "plugs-connected": "plugin_2",
  plus: "add",
  "puzzle-piece": "plugin",
  question: "question",
  radio: "radio",
  resize: "fullscreen",
  "rocket-launch": "rocket",
  rows: "rows_2",
  rss: "rss",
  ruler: "ruler",
  scroll: "paper",
  "seal-check": "certificate",
  selection: "dot_grid",
  "shield-check": "safety_certificate",
  sidebar: "layout_leftbar_open",
  "sidebar-simple": "layout_leftbar_open",
  "sign-in": "enter_door",
  "sign-out": "exit_door",
  "sliders-horizontal": "settings_6",
  "squares-four": "grid",
  stack: "layers",
  star: "star",
  steps: "list_ordered",
  sun: "sun",
  tag: "tag",
  terminal: "terminal",
  "terminal-window": "terminal_box",
  timer: "stopwatch",
  translate: "translate_2",
  "tree-structure": "sitemap",
  user: "user_3",
  users: "group",
  "users-three": "group_3",
  warning: "warning",
  "warning-circle": "alert",
  "warning-octagon": "alert_octagon",
  // Simple Icons has no Windows logo.
  "windows-logo": "windows",
  wrench: "tool",
  x: "close",
  "x-circle": "close_circle",
}

function mingcuteFile(id: string, weight: IconWeight) {
  const file = files.get(`${id}_${weight}`) ?? files.get(`${id}_line`) ?? files.get(id)
  if (file === undefined) throw new Error(`MingCute has no icon ${id}`)
  return file
}

const cache = new Map<string, string>()

/** The inner SVG of an icon, in a 24 × 24 viewBox, drawn in currentColor. */
export function iconBody(name: string, weight: IconWeight = "line") {
  const key = `${weight}/${name}`
  let body = cache.get(key)
  if (body === undefined) {
    const id = names[name]
    if (id === undefined) throw new Error(`icon ${name} has no entry in src/lib/icons.ts`)
    const svg = id.startsWith("si:")
      ? readFileSync(join(simpleIcons, `${id.slice(3)}.svg`), "utf8").replace(
          /<title>.*?<\/title>/,
          "",
        )
      : readFileSync(mingcuteFile(id, weight), "utf8")
          // MingCute's first path is an empty 24 × 24 frame.
          .replace(/<path d="M24 0v24H0V0h24Z[^"]*"\/>/, "")
          .replace(/fill="#09244B"/g, 'fill="currentColor"')
    body = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")
    cache.set(key, body)
  }
  return body
}

/** A data URI for CSS masks. */
export function iconDataUri(name: string, weight: IconWeight = "line") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${iconBody(name, weight)}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/** Starlight's built-in icon names, drawn with the site's icons instead. */
const starlightNames: Record<string, string> = {
  "up-caret": "caret-up",
  "down-caret": "caret-down",
  "right-caret": "caret-right",
  "left-caret": "caret-left",
  "up-arrow": "arrow-up",
  "down-arrow": "arrow-down",
  "right-arrow": "arrow-right",
  "left-arrow": "arrow-left",
  bars: "list",
  translate: "translate",
  pencil: "pencil-simple",
  pen: "pen",
  document: "file-text",
  "add-document": "file-plus",
  setting: "gear-six",
  external: "arrow-square-out",
  download: "download-simple",
  "cloud-download": "cloud-arrow-down",
  moon: "moon",
  sun: "sun",
  laptop: "desktop",
  "open-book": "book-open",
  information: "info",
  magnifier: "magnifying-glass",
  "forward-slash": "line-segment",
  close: "x",
  error: "warning-octagon",
  warning: "warning",
  "approve-check-circle": "check-circle",
  "approve-check": "check",
  rocket: "lightbulb",
  star: "star",
  puzzle: "puzzle-piece",
  "list-format": "list-bullets",
  heart: "heart",
  "seti:folder": "folder",
  "seti:default": "file",
  "link-alt": "link-simple",
  github: "github-logo",
  sidebar: "sidebar-simple",
  "right-sidebar": "sidebar-simple",
  header: "rows",
  "comment-alt": "chat-centered-text",
  "question-circle": "question",
  "code-branch": "git-branch",
  "mobile-android": "device-mobile",
  "expressive-code": "code",
}

/** Starlight's icons, in the same 24 × 24 viewBox. */
export function starlightIcons() {
  return Object.fromEntries(
    Object.entries(starlightNames).map(([name, icon]) => [name, iconBody(icon)]),
  )
}
