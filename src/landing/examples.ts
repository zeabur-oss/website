import { catalog } from "../catalog/data.ts"
import { excerpt } from "../catalog/examples.ts"
import { releaseTag } from "../lib/releases.ts"

export const builderExample = `apiVersion: builder.zeabur.com/v1alpha1
kind: Build
metadata: {name: whoami, namespace: team-a}
spec:
  source: {git: {url: https://github.com/traefik/whoami}}
  builderRef: dockerfile`

const certManager = "components/cert-manager/component.yaml"

export const catalogExample = excerpt(certManager, catalog.files[certManager], {
  keys: ["apiVersion", "kind", "metadata", "provides", "requires", "releases"],
  omitMetadata: ["locales"],
  release: { name: "cert-manager", keys: ["name", "namespace", "chart", "version"] },
})

const zeatendTag = releaseTag("zeatend")
const zeatendArch = `arch=$(uname -m | sed 's/x86_64/amd64/; s/aarch64/arm64/')`
const zeatendInstall = "sudo install -m 0755 zeatend /usr/local/bin/zeatend"
const zeatendExample = `version=${zeatendTag}
${zeatendArch}
base=https://github.com/zeabur-oss/zeatend/releases/download/$version
curl -fsSLO "$base/zeatend-$version-linux-$arch.tar.gz" &&
  curl -fsSLO "$base/SHA256SUMS" &&
  sha256sum --ignore-missing -c SHA256SUMS &&
  tar -xzf "zeatend-$version-linux-$arch.tar.gz" zeatend &&
  ${zeatendInstall}`

/** The commands of the Zeatend page: the hero's short path and one block for each start step. */
export const zeatendCommands: Record<string, string> = {
  quick: `${zeatendArch}
url=https://github.com/zeabur-oss/zeatend/releases/download/${zeatendTag}
curl -fsSL "$url/zeatend-${zeatendTag}-linux-$arch.tar.gz" | tar -xzf - zeatend &&
  ${zeatendInstall} &&
  sudo zeatend`,
  download: zeatendExample,
  install: "sudo zeatend",
  check: "sudo zeatend doctor",
}
