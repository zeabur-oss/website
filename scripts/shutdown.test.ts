import { expect, test } from "bun:test"
import { locales } from "../src/lib/urls.ts"
import { shutdownNotice } from "../src/shutdown/copy.ts"

test("the notice says the cloud service has ended only from January 1, 2027 in Taipei", () => {
  const midnight = Date.parse("2027-01-01T00:00:00+08:00")
  const ended = { en: "has ended", "zh-TW": "已終止", "zh-CN": "已终止" }
  for (const locale of locales) {
    expect(shutdownNotice(locale, midnight - 1).title).not.toContain(ended[locale])
    expect(shutdownNotice(locale, midnight - 1).title).toContain("2027")
    expect(shutdownNotice(locale, midnight).title).toContain(ended[locale])
  }
})
