// Reader views discard the CSS that connects diagram labels. Keep the responsive
// HTML as the drawing source, but publish normal images with localized alt text.
import { readdirSync } from "node:fs"
import { join } from "node:path"
import { chromium, type Locator } from "playwright-core"
import { $ } from "bun"

const dist = process.argv[2] ?? join(import.meta.dir, "../dist")
// The flake ships one full Chromium. Its revision can differ from Playwright's.
const browsers = process.env.PLAYWRIGHT_BROWSERS_PATH
const revision = browsers && readdirSync(browsers).find((name) => /^chromium-\d+$/.test(name))
const executablePath = revision
  ? chromium.executablePath().replace(/chromium-\d+/, revision)
  : undefined
const browser = await chromium.launch({ channel: "chromium", executablePath })
const selector = "figure.post-figure[data-mapping] > .canvas, figure.post-figure > .fig"

try {
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.emulateMedia({ media: "screen" })
  // Serve only local build output, without starting a server or contacting analytics.
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== "https://blog.test") return route.abort()
    return route.fulfill({ path: join(dist, url.pathname) })
  })
  for await (const path of new Bun.Glob("**/blog/*/index.html").scan(dist)) {
    const file = Bun.file(join(dist, path))
    const html = await file.text()
    if (!html.includes("post-figure")) continue
    await page.goto("https://blog.test/" + path)
    const figures = await page.locator(selector).locator("..").all()
    if (!figures.length) continue
    const images: string[] = []
    for (const [index, figure] of figures.entries()) {
      const alt =
        (await figure.getAttribute("aria-label")) ??
        (await figure.locator(":scope > .fig").getAttribute("aria-label"))
      if (!alt || (await figure.locator("a,button").count()))
        throw new Error("Expected a labelled static diagram in " + path)
      const sources = []
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 1000 })
        for (const theme of ["light", "dark"]) {
          const { size, data } = await renderDiagram(figure, theme, alt)
          const src = "/_astro/diagram-" + Bun.hash(data).toString(16) + ".svg"
          await Bun.write(join(dist, src), data)
          sources.push({ src, ...size })
        }
      }
      const [small, smallDark, wide, wideDark] = sources
      if (!small || !smallDark || !wide || !wideDark) throw new Error(path)
      images[index] =
        `<img class="blog-diagram" src="${wide.src}" width="${wide.width}" height="${wide.height}" alt="${Bun.escapeHTML(alt)}" loading="lazy" style="--small:url(${small.src});--small-dark:url(${smallDark.src});--wide-dark:url(${wideDark.src})">`
    }
    let index = 0
    const output = new HTMLRewriter()
      .on("figure.post-figure[data-mapping]", {
        element(el) {
          el.removeAttribute("aria-label")
        },
      })
      .on(selector, {
        element(el) {
          const image = images[index++]
          if (!image) throw new Error(path)
          el.replace(image, { html: true })
        },
      })
      .transform(html)
    if (index !== images.length) throw new Error(path)
    await Bun.write(file, output)
    console.log(path, index)
  }
} finally {
  await browser.close()
}

// Print only the diagram at its original container width. Override the article's
// A4 margins and omit shadows and gradients that Chromium can rasterize.
async function renderDiagram(figure: Locator, theme: string, alt: string) {
  const page = figure.page()
  const size = await figure.evaluate(async (el, theme) => {
    document.documentElement.dataset.theme = theme
    const wrapper = document.createElement("div")
    wrapper.className = "prose"
    wrapper.id = "drawing"
    wrapper.style.width = el.getBoundingClientRect().width + "px"
    const style = document.createElement("style")
    style.textContent = `
      @page { size:auto; margin:0 }
      #drawing { max-width:none }
      body > :not(#drawing) { display:none !important }
      html, body, #drawing { margin:0; padding:0; display:block; min-height:0; print-color-adjust:exact }
      #drawing > figure { margin:0; }
      #drawing * { box-shadow:none !important; background-image:none !important; transition:none !important }
    `
    wrapper.append(el.cloneNode(true), style)
    document.body.append(wrapper)
    wrapper.getBoundingClientRect() // Trigger font loading before waiting for it.
    await document.fonts.ready
    const rect = wrapper.getBoundingClientRect()
    return { width: Math.ceil(rect.width), height: Math.ceil(rect.height) }
  }, theme)
  const pdf = await page.pdf({ ...size, printBackground: true, pageRanges: "1" })
  await page.evaluate(() => document.getElementById("drawing")?.remove())
  const data = await $`pdftocairo -svg - - < ${pdf}`.text()
  if (!data.includes("<path") || /<image|<foreignObject/.test(data))
    throw new Error("Expected vector artwork for " + alt)
  return { size, data }
}
