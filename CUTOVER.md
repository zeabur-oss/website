# January 1, 2027 cutover

See [#276](https://github.com/zeabur-oss/website/issues/276). Until the repository variable `APEX_LIVE` is exactly `true`, Pages deploys the OSS Worker on oss.zeabur.com only. Existing assets and documentation aliases take priority. Retired URLs return 410 or redirect to their replacements on oss.zeabur.com. Unrelated missing URLs still return 404. No timed switch is configured.

## Rehearse

In the Nix shell, run the following from the repository root.

```sh
bun install --frozen-lockfile
bun run build
bun run test
bun scripts/prepare-apex.ts
cd src/worker
../../node_modules/.bin/cf build
../../node_modules/.bin/cf deploy --prebuilt --dry-run
../../node_modules/.bin/cf dev --mode development
```

For the current OSS site, use `cf build --mode oss`, `cf deploy --prebuilt --mode oss --dry-run` and `cf dev --mode oss` in the same Worker directory instead. Check `/pricing` for 410 and `/templates/JP88UN` for a 301 to https://oss.zeabur.com/catalog/templates/n8n. Each build replaces the previous build output.

For the apex rehearsal, run `bun scripts/preview-apex.ts` in another shell. The preview checks the absolute Locations and every destination. The local server returns 503 for origin requests so it never sends real credentials to the production dashboard.

The December 23 snapshot contains the old public sitemaps and blog Markdown, plus rendered changelog bodies. The two agent guides use their agent editions. The table combines the reviewed rows in [#273](https://github.com/zeabur-oss/website/issues/273) with normalized catalog names and service matches. The second pass checked the 1,824 public codes against v0.7.18 using service names, images, repository IDs and descriptions. Of these, 153 redirect and 1,671 return 410. Four retired aliases outside the sitemap (W2H4RW, RRSPSD, N5LZEX and C0HVBU) go straight to n8n or LobeChat. Single-service n8n variants use the SQLite edition, PostgreSQL variants without queue workers use n8n, and the old gateway and Redis duplicates follow the replacements in #273. A shared database, sidecar or icon alone is not a match. Recheck new posts, template codes and the shutdown notice just before launch. Local AVIFs include animated screenshots. For 15 unavailable images the articles retain text in place of broken embeds. The OSS site serves the archive in English, Traditional Chinese and Simplified Chinese before cutover. Retired blog locales redirect to the English article at cutover.

## Retired content

- Each old blog permalink redirects once to that same post in the archive. Keep the original publication date and hosted-version warning. The blog index, old docs, the changelog index, retired marketing pages and unmatched templates return 410 with a voluntary archive link. Changelog permalinks redirect to the archived entry.
- Include archived blog HTML in the live sitemap and allow indexing. Keep the memorial, changelog and Markdown copies crawlable but noindex and outside the sitemap. Publish still-useful guidance as current OSS articles only after checking it against the current product.
- See the [React archive](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html), [Kubernetes version warning](https://v1-32.docs.kubernetes.io/docs/reference/), and Google's guidance on [moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) and [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

## Switch

1. Check that the deployment token can edit Workers scripts and zone routes. Verify proxied DNS and TLS for all four hosts. Keep the apex pointed at the existing hosted origin behind Cloudflare so Worker fetches for the dashboard can pass through. Check for conflicting redirect rules and retain the existing OSS custom domain under the new Worker route. Leave the API hosts alone.
2. On January 1, after confirming the origin still handles login, export and refunds, set the repository Actions variable `APEX_LIVE=true` and dispatch Pages on main. Verify the four routes on the zeabur-apex Worker. Keep the old Worker available for rollback.
3. Check `curl -sSI 'https://oss.zeabur.com/docs/zeabur?x=1'` and `curl -sSI https://zeabur.com/zh-TW/templates/JP88UN`. Expect a single 301 and a 200 on the Location. Expect 410 on old hosted docs and unmatched templates. Check the dashboard, OAuth, exports, robots.txt and sitemap-index.xml. Submit the sitemap and OSS address change in Search Console. Watch 404s for two weeks.
4. For rollback, disable the workflow variable, remove the four apex Worker routes and restore prior DNS and redirect rules. Redeploy Pages on main. Cached permanent redirects can outlast rollback.

## Retire the hosted origin

Old sitemaps expire on January 15 UTC. Keep DASHBOARD open until [#277](https://github.com/zeabur-oss/website/issues/277) confirms the export and refund deadline. Then set it to closed in src/worker/cloudflare.config.ts and add the proxied dash.zeabur.com route. Keep the OSS route and DNS for at least one year.

## Archive sources

- The timeline links to original announcements. Reconstructed dashboard screenshots use sample data. Their dates refer to the dashboard snapshots, not inferred feature launch dates. In order, the dashboard revisions are `c7957f9e1`, `2599622c7`, `eacfd4200`, `84ccf019a`, `0668eb1ca` and `16c3aa878`. Early milestones also use the initial Razzo commit `9e9eb0a74`, the rename `b287d3b19` and template progress `df41d2ad3`.
- Blog bylines and dates come from the hosted site's localized MDX metadata. These are calendar dates. Use Zeabur Team for missing bylines.
- The ten newsletter editions use the public copy from zeabur/newsletter at `5cd3d6a1f4`, the October edition at `43d5b751db` and the November 30 reminder at `3c56096aea`. Dates reflect observed message dates in UTC, which can differ from the editorial month. Keep the text and local illustrations. Exclude tracking, subscriber links and recipient data. Newsletter pages are noindex.
