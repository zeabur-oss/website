# Moving to zeabur.com

See [#276](https://github.com/zeabur-oss/website/issues/276). The switch is on January 1, 2027, the
day the hosted dashboard closes. Old zeabur.com addresses already redirect on oss.zeabur.com
(`src/redirects.ts`). An address without a replacement answers 404.

1. Set `siteOrigin` in `src/lib/urls.ts` to `https://zeabur.com`. The custom domain, canonical
   links, sitemap and `robots.txt` follow it.
2. Point zeabur.com at the site in Cloudflare DNS.
3. Add Cloudflare redirect rules (301, keeping the query string). `oss.zeabur.com/*` and
   `www.zeabur.com/*` go to `https://zeabur.com/*`. `docs.zeabur.com/*` goes to
   `https://zeabur.com/docs/zeabur`. Leave the API hosts alone.
4. In Search Console, submit the sitemap and the change of address from oss.zeabur.com.

To roll back, revert the pull request and remove the redirect rules. Browsers keep permanent
redirects they have already seen.

## Archive sources

- The timeline links to original announcements. Reconstructed dashboard screenshots use sample data. Their dates refer to the dashboard snapshots, not inferred feature launch dates. In order, the dashboard revisions are `c7957f9e1`, `2599622c7`, `eacfd4200`, `84ccf019a`, `0668eb1ca` and `16c3aa878`. Early milestones also use the initial Razzo commit `9e9eb0a74`, the rename `b287d3b19` and template progress `df41d2ad3`.
- Blog bylines and dates come from the hosted site's localized MDX metadata. These are calendar dates. Posts without a byline are by Zeabur Team.
- The ten newsletter editions use the public copy from zeabur/newsletter at `5cd3d6a1f4`, the October edition at `43d5b751db` and the November 30 reminder at `3c56096aea`. Dates reflect observed message dates in UTC, which can differ from the editorial month. Tracking, subscriber links and recipient data are left out.
