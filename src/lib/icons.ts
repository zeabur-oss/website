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

function mingcuteFile(id: string, weight: IconWeight) {
  const file = files.get(`${id}_${weight}`) ?? files.get(`${id}_line`) ?? files.get(id)
  if (file === undefined) throw new Error(`MingCute has no icon ${id}`)
  return file
}

const cache = new Map<string, string>()

/** The inner SVG of a MingCute icon (`arrow_right`) or a Simple Icons logo (`si:github`), in a 24 × 24 viewBox. */
export function iconBody(name: string, weight: IconWeight = "line") {
  const key = `${weight}/${name}`
  let body = cache.get(key)
  if (body === undefined) {
    const svg = name.startsWith("si:")
      ? readFileSync(join(simpleIcons, `${name.slice(3)}.svg`), "utf8").replace(
          /<title>.*?<\/title>/,
          "",
        )
      : readFileSync(mingcuteFile(name, weight), "utf8")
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
  "up-caret": "up",
  "down-caret": "down",
  "right-caret": "right",
  "left-caret": "left",
  "up-arrow": "arrow_up",
  "down-arrow": "arrow_down",
  "right-arrow": "arrow_right",
  "left-arrow": "arrow_left",
  bars: "menu",
  translate: "translate_2",
  pencil: "pencil",
  pen: "pen",
  document: "document",
  "add-document": "file_new",
  setting: "settings_3",
  external: "external_link",
  download: "download_2",
  "cloud-download": "download_3",
  moon: "moon",
  sun: "sun",
  laptop: "computer",
  "open-book": "book_2",
  information: "information",
  magnifier: "search",
  "forward-slash": "line",
  close: "close",
  error: "alert_octagon",
  warning: "warning",
  "approve-check-circle": "check_circle",
  "approve-check": "check",
  rocket: "bulb",
  star: "star",
  puzzle: "plugin",
  "list-format": "list_ordered",
  heart: "heart",
  "seti:folder": "folder",
  "seti:default": "file",
  "link-alt": "link_2",
  github: "si:github",
  sidebar: "layout_leftbar_open",
  "right-sidebar": "layout_leftbar_open",
  header: "rows_2",
  "comment-alt": "chat_2",
  "question-circle": "question",
  "code-branch": "git_branch",
  "mobile-android": "cellphone",
  "expressive-code": "code",
}

/** Starlight's icons, in the same 24 × 24 viewBox. */
export function starlightIcons() {
  return Object.fromEntries(
    Object.entries(starlightNames).map(([name, icon]) => [name, iconBody(icon)]),
  )
}
