# Moving to zeabur.com

See [#276](https://github.com/zeabur-oss/website/issues/276). oss.zeabur.com already answers every
old zeabur.com address the way zeabur.com will: `src/redirects.ts` lists the ones that moved (301)
and the ones that are gone (410). To try them locally:

```sh
bun run build
cd src/worker && ../../node_modules/.bin/cf dev   # http://localhost:8792
```

## Switch

1. Set `siteOrigin` in `src/lib/urls.ts` to `https://zeabur.com`, and the sitemap address in
   `public/robots.txt`.
2. While the hosted dashboard is open (#277), it shares zeabur.com with this site. In
   `src/worker/cloudflare.config.ts` use a route on `zeabur.com/*` in place of the custom domain, so
   that the old origin stays behind the Worker. In `src/worker/worker.ts` send the origin every
   request that is not a GET or HEAD, and every request that would answer 404. When the dashboard
   closes, go back to the custom domain and drop both.
3. Add Cloudflare redirect rules (301, keeping the query string): `oss.zeabur.com/*` and
   `www.zeabur.com/*` to `https://zeabur.com/*`, and `docs.zeabur.com/*` to
   `https://zeabur.com/docs/*`. Leave the API hosts alone.
4. Check sign-in, export and refunds on the dashboard, then submit the sitemap and the address
   change in Search Console.

To roll back, revert the pull request and remove the redirect rules. Browsers keep permanent
redirects they have already seen.

## Archive sources

- The timeline links to original announcements. Reconstructed dashboard screenshots use sample data. Their dates refer to the dashboard snapshots, not inferred feature launch dates. In order, the dashboard revisions are `c7957f9e1`, `2599622c7`, `eacfd4200`, `84ccf019a`, `0668eb1ca` and `16c3aa878`. Early milestones also use the initial Razzo commit `9e9eb0a74`, the rename `b287d3b19` and template progress `df41d2ad3`.
- Blog bylines and dates come from the hosted site's localized MDX metadata. These are calendar dates. Posts without a byline are by Zeabur Team.
- The ten newsletter editions use the public copy from zeabur/newsletter at `5cd3d6a1f4`, the October edition at `43d5b751db` and the November 30 reminder at `3c56096aea`. Dates reflect observed message dates in UTC, which can differ from the editorial month. Tracking, subscriber links and recipient data are left out.
