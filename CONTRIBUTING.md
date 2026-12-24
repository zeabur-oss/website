# Contributing

## Developer Certificate of Origin

This project uses the [Developer Certificate of Origin 1.1](DCO), not a CLA. Sign off every
commit to certify that you wrote it or otherwise have the right to submit it under the
[Apache License 2.0](LICENSE):

```sh
git commit -s
```

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), for example
`feat: add the zh-CN landing copy`. Use your own name and email. When squashing, preserve other
contributors' attribution; do not add a sign-off on someone else's behalf. Check your branch
against its base with:

```sh
./scripts/check-dco.sh <base-rev> HEAD
```

## Before you open a pull request

Run every check inside `nix develop`:

```sh
bun ci
bun run build                     # also writes content/ and the route types that typecheck reads
scripts/fmt.sh && bun run lint && bun run typecheck
bun run fallow dead-code && bun run fallow dupes
bun run test                      # reads dist/, so it runs after the build
bun scripts/gen-catalog-api.ts --check  # scripts/lib/catalog-api.generated.ts matches the catalog's schema
shellcheck scripts/*.sh scripts/hooks/pre-commit
```

`bun run fallow` runs [fallow](https://github.com/fallow-rs/fallow) at the version pinned in
`package.json`. `fallow dead-code` finds unused files, exports and dependencies; `.fallowrc.json`
names the entry points Astro loads by path and the packages read with `require.resolve`.
`fallow dupes` finds repeated blocks. `bun run test` runs the unit tests of the docs scripts and
checks the built pages: a link between docs pages must stay on the site, not point to GitHub.

To look at the built site in a real browser:

```sh
bun run preview --background                        # http://localhost:4321
bun scripts/review.ts http://localhost:4321 /tmp/review
bun run preview stop
```

`review.ts` saves full-page screenshots of the landing, product, blog and a few docs pages at 390,
1440 and 1960 px wide, in light and dark, and reports pages that scroll sideways or log errors.
`REVIEW_THEMES=light` takes one theme and `REVIEW_SCALE=2` takes them at twice the pixel density.
Look at every screenshot: text inside its box, items of one list styled the same, panels as tall
as their content, and no gaps inside Chinese text.

A comment says what the code cannot: a quirk and its cause, a workaround, or the source behind
behaviour that must not change. Usually one line; no design rationale, history, measurements or
restatements of the code. Cite only what you have read. Do not cite an unread source; if it
matters, note it in internal docs or an issue.

## Toolchain

`flake.nix` has Bun, Node.js, Chromium for `review.ts`, nixfmt and shellcheck. Run every command
in it (`nix develop`, or `nix develop -c <command>`). `playwright-core` in `package.json` must match
the `playwright-driver` version of the flake's Nixpkgs.

CI does not use Nix. It installs the versions in `.bun-version` and `.node-version`, and takes
ShellCheck from the runner image. The flake reads `.bun-version` too. When `.node-version` moves to
a new major version, change `nodejs_26` in `flake.nix` with it.

The dev shell installs a pre-commit hook that runs the format checks (`scripts/fmt.sh`).

## Lints and formatting

The settings are the ones `web/` in the zeabur repository uses.

- `oxfmt` formats TypeScript, CSS, JSON, Markdown and `.astro` files (`.oxfmtrc.json`: no
  semicolons, 100 columns). `.astro` files go through oxfmt's bundled `prettier-plugin-astro`,
  which needs `@astrojs/compiler-rs` (it comes with `astro`). Synced docs and blog posts are not
  formatted: their text belongs to their authors.
- `oxlint --deny-warnings` (`.oxlintrc.json`) lints TypeScript and the frontmatter and `<script>`
  blocks of `.astro` files, not their markup. It adds `zeabur/no-unguarded-motion` from
  `@zeabur-oss/design-system/lint`, and refuses the component and motion libraries that `web/` also
  refuses. The `@shadcn/lint` rules of `web/` are left out: they check the class names on React
  components from `@zeabur-oss/design-system`, and the site has none.
- `bun run typecheck` checks TypeScript and Astro files together using TypeScript 7.1 and
  [Astro’s content mapper](https://github.com/withastro/astro/tree/main/packages/language-tools/ts-content-mapper#usage).
  The script passes `--runExternalCode` so `tsc` can execute the mapper registered in
  `tsconfig.json`. Run it after the build generates the content and route types.

## Dependencies

Packages are managed with Bun: `package.json` pins exact versions, `bun.lock` is committed, and
`bun ci` fails if the two disagree. `bunfig.toml` sets `minimumReleaseAge` to seven days, the same
delay as the other zeabur-oss repositories, except for our own `@zeabur-oss/design-system`. No
package is listed in `trustedDependencies`, so no install script runs. Licenses must be
OSI-approved.

`@zeabur-oss/design-system` is an npm package pinned to an exact version.

## Fonts and icons

Every page uses LINE Seed TW (SIL Open Font License, `src/fonts/line-seed/`), DM Mono for code.
The font is committed as unicode-range slices, cut along the ranges of Noto Sans TC. When LINE
releases a new version, download it, convert the three weights to `400.woff2`, `700.woff2` and
`800.woff2` in one directory, and cut new slices with fontTools from the flake:

```sh
python3 scripts/line_seed.py DIR
```

zh-CN pages take only the Latin letters: LINE Seed TW has no Simplified Han.

Icons are [MingCute](https://www.mingcute.com/) (Apache-2.0); brand logos are
[Simple Icons](https://simpleicons.org/) (CC0). `<Icon name>` takes a MingCute name, such as
`arrow_right`, or `si:` and a Simple Icons name, such as `si:github`.

## Product documentation

The site takes every repository's docs at its latest full release, served at `/docs/<repo>/`.
The product pages and the landing page show the same release. Fix a docs page in its own
repository and run `bun scripts/docs-check.ts <checkout>` there before you open the pull request.
The fix reaches the site within 6 hours of that repository's next release; a docs-only patch
release is fine.

## Copy

Every string is in en, zh-TW and zh-CN, and lives in one of these places. Components hold no
text of their own.

| Text                                                                             | Where                                                         |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| A product page                                                                   | `src/content/pages/<locale>/<slug>.yaml`, one file per locale |
| The home page                                                                    | `src/landing/copy.ts`                                         |
| Product page words not in the product's docs: screenshot captions, ways to start | `src/landing/product-copy.ts`                                 |
| The agent page                                                                   | `src/landing/agent-copy.ts`                                   |
| The features of Zeabur OSS on its page, beside their ids and screenshots         | `src/landing/features.ts`                                     |
| The catalog pages                                                                | `src/catalog/copy.ts`                                         |
| The blog's own words                                                             | `src/blog/copy.ts`                                            |
| Words on more than one page: header, footer, product list, section labels        | `src/lib/chrome.ts`                                           |
| Labels quoted from a product's screens, in the drawn scenes                      | `src/landing/scenes/ui.ts`                                    |

Addresses that moved are in `src/redirects.ts`, or in `docs/redirects.yaml` of a product's
repository for its docs.

### Names

The [overview](docs/index.mdx) lists each project's name and job. Every page, README and string uses those names:

- Write each name as the overview does, with the same capital letters. In Chinese, names stay in Latin letters.
- In Chinese, 「Zeabur」 alone is the hosted service at zeabur.com. Write 「Zeabur 開源版」 (zh-TW) or 「Zeabur 开源版」 (zh-CN) at every mention of the open-source product, not only the first. Write zeabur.com only as an address.
- In English, "Zeabur" alone is the hosted service at zeabur.com. Write "Zeabur OSS" at every mention of the open-source product. Write zeabur.com only as an address.
- In Chinese, write 「Agent」 for the agent. Its first mention on a page says which ones: 「Claude Code 或 Codex 這類 Coding Agent」.
- Write commands and packages as code: `zeatend`, `zeaburctl`, `zeabur-identityctl`, `@zeabur-oss/design-system`.
- Do not write "Zeabur Installer" or `zeabur-installer`. Version 0.2 installed Zeabur OSS with it. From version 0.3.0, Zeatend and `helm install` do that work. Name it only where a page explains how to upgrade a cluster it set up.

`src/lib/site-pages.ts` is the list of product pages. A page's row holds what is not text: its
group, repository, docs page, sections and the way to start. A row needs a text file for every
locale, and a text file needs a row; the build stops otherwise.

The home page's screenshots are the docs
screenshots of the zeabur repository (`docs/images/shots/`, from its `docs/shots.yaml`), taken at
twice the pixel density: show every product image at half its width or less, with `sizes`.

Blog drafts (`draft: true`) show in `bun run dev` only. `BLOG_DRAFTS=1 bun run build` keeps them
in a build for review.

Use `<Term word="…">explanation</Term>` for inline blog annotations. `remarkTerms` moves each
explanation below its paragraph and assigns IDs at build time; keep `id` out of posts.
`Term.astro` renders a checkbox styled as the arrow icon, and its label makes the word clickable.
`TermNote.astro` renders the explanation with a CSS rule that opens it when that checkbox is
checked. Notes stay in article order, several can be open, and none needs JavaScript. A note
wipes open in height over 200ms without fading, and closing reverses it. The note never moves,
so it never covers the paragraph. Reduced-motion settings turn the motion off.
