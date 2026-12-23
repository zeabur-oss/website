# January 1, 2027 cutover

See [#276](https://github.com/zeabur-oss/website/issues/276). The Pages workflow still ships the current OSS site until the repository variable `APEX_LIVE` is exactly `true`. No timed switch is configured.

## Rehearse

In the Nix shell, run the following from the repository root.

```sh
bun install --frozen-lockfile
bun run build
bun run test
bun migration/prepare.ts
cd migration
../node_modules/.bin/cf build
../node_modules/.bin/cf deploy --prebuilt --dry-run
../node_modules/.bin/cf dev --mode development
```

Run `bun migration/preview.ts` in another shell. The preview checks the absolute Locations and every destination. The local server returns 503 for origin requests so it never sends real credentials to the production dashboard.

The December 23 snapshot contains the old public sitemaps and blog Markdown, plus rendered changelog bodies. The Spanish database operations post was recovered from the old site source after an HTTP 500. The two agent guides use their agent editions. The table combines the reviewed rows in [#273](https://github.com/zeabur-oss/website/issues/273) with normalized catalog names and service matches. Unmatched codes return 410. Recheck new posts, template codes and the shutdown notice just before launch. Local article images are included. External images remain on their original hosts.

## Switch

1. Check that the deployment token can edit Workers scripts and zone routes. Verify proxied DNS and TLS for all four hosts. Keep the apex pointed at the existing hosted origin behind Cloudflare so Worker fetches for the dashboard can pass through. Check for conflicting redirect rules and retain the existing OSS custom domain under the new Worker route. Leave the API hosts alone.
2. On January 1, after confirming the origin still handles login, export and refunds, set the repository Actions variable `APEX_LIVE=true` and dispatch Pages on main. Verify the four routes on the zeabur-apex Worker. Keep the old Worker available for rollback.
3. Check `curl -sSI 'https://oss.zeabur.com/docs/zeabur?x=1'` and `curl -sSI https://zeabur.com/zh-TW/templates/JP88UN`. Expect a single 301 and a 200 on the Location. Expect 410 on old hosted docs and unmatched templates. Check the dashboard, OAuth, exports, robots.txt and sitemap-index.xml. Submit the sitemap and OSS address change in Search Console. Watch 404s for two weeks.
4. For rollback, disable the workflow variable, remove the four apex Worker routes and restore prior DNS and redirect rules. Redeploy Pages on main. Cached permanent redirects can outlast rollback.

## Retire the hosted origin

Old sitemaps expire on January 15 UTC. Keep DASHBOARD open until [#277](https://github.com/zeabur-oss/website/issues/277) confirms the export and refund deadline. Then set it to closed in migration/cloudflare.config.ts and add the proxied dash.zeabur.com route. Once permanent, set it to final. Keep the OSS route and DNS for at least one year.
