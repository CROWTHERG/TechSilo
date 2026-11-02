# TechSilo historical URL recovery — 2026-11-02

## Source and limits

This inventory was reconstructed from the Google Search Console URL examples supplied in the conversation on November 2, 2026. The initial inventory covered **21 historical blog slugs absent from the original 60-file repository**. A later Not Found (404) list supplied 500 URLs in the message and 108 further URLs in a text attachment. Those 608 examples span blogs, obsolete site sections, assets, and possibly malformed URLs; they are not all missing articles.

The repository Git history for `content/blog/` begins at the initial commit on November 2, 2026 with 60 posts; no historical 208-post Git revision was identified. This batch therefore contains **original replacement articles**, not recovered original wording.

## Initial recovery: 13 articles added at exact historical slugs

All paths are under `/blog/` and now have a new `content/blog/<slug>.mdx` file.

| Historic slug | Topic | Prior Search Console section |
| --- | --- | --- |
| `understanding-javascript-closures-ms19skdx` | JavaScript closures | Indexed |
| `docker-vs-podman-choosing-the-right-containerization-tool-mrr9p86l` | Docker vs Podman | Indexed |
| `destructuring-with-default-values-a-time-saving-tip-mrzud7e3` | Destructuring defaults | Indexed |
| `css-grid-cheat-sheet-msl9yl1p` | CSS Grid | Crawled / not indexed |
| `practical-cors-configuration-security-guide-msfk7phr` | CORS configuration | Crawled / not indexed |
| `practical-security-guide-for-api-authentication-patterns-msfk81xw` | API authentication | Crawled / not indexed |
| `troubleshooting-cors-errors-in-production-a-step-by-step-gui-msif3bmr` | CORS debugging | Crawled / not indexed |
| `setting-up-minio-for-file-storage-msjuivis` | MinIO storage | Crawled / not indexed |
| `troubleshooting-typescript-any-type-spreading-msif3rsg` | TypeScript spread | Crawled / not indexed |
| `using-promiseallsettled-to-handle-partial-failures-mrljyemj` | Promise.allSettled | Crawled / not indexed |
| `understanding-virtual-dom-diffing-ms44pabr` | React reconciliation | Crawled / not indexed |
| `npm-scripts-cheat-sheet-mr8p08dy` | npm scripts | Crawled / not indexed |
| `understanding-webassembly-mqqh4t0r` | WebAssembly | Crawled / not indexed |

Every new article has unique title, description, correct historic slug, publication date reflecting **newly authored content**, practical examples, and relevant internal links. Date is not backdated to impersonate the original publication.

## Eight previously held historical slugs now mapped to existing equivalents

The following eight URLs overlap articles already published at distinct canonical slugs. They are now included as exact-source permanent redirects in `data/seo/legacy-blog-redirects.json`; they must not also be duplicated as separate indexable articles:

| Historical slug absent in repo | Existing comparable slug |
| --- | --- |
| `memory-leaks-in-react-applications-a-troubleshooting-guide-mrvk1mcp` | `memory-leaks-in-react-applications-a-troubleshooting-guide-mqw8brv9` |
| `api-rate-limiting-errors-a-troubleshooting-guide-msjujbtn` | `api-rate-limiting-errors-a-troubleshooting-guide-mqyox56p` |
| `vim-shortcuts-cheat-sheet-msgzn9gw` | `vim-shortcuts-cheat-sheet-mr04cvxq` |
| `understanding-the-event-loop-mscpbp5a` | `understanding-the-event-loop-mqw7h5e7` |
| `css-architecture-at-scale-a-best-practices-guide-mrvk16g5` | `css-architecture-at-scale-a-best-practices-guide-mr4eo8xv` |
| `choosing-the-right-nodejs-framework-express-fastify-or-hono-mryex6wv` | `express-vs-fastify-vs-hono-choosing-the-right-nodejs-framewo-moq61ghc` |
| `setting-up-nextjs-15-with-typescript-from-scratch-mr8p05mp` | `setting-up-nextjs-15-with-typescript-from-scratch-mopyha4w` |
| `server-components-vs-client-components-choosing-the-right-ap-mroeukbe` | `server-components-vs-client-components-choosing-the-right-ap-mr83g1a8` |

These mappings are based on close topic identity, not a full comparison of unavailable original article bodies. Check the rendered target and final HTTP redirect status on a staging or deployed server before considering them verified.

## Important distinctions in Search Console

- **68 excluded by noindex:** all supplied examples are internal search query pages `/blog?q=...`. Their deliberate exclusion is generally correct.
- **26 alternate pages with proper canonical:** examples use `https://techsilo.world` without `www`. Preferred canonical is `https://www.techsilo.world`. Check that requests to the non-www hostname permanently redirect to the matching www URL, preserving the path and query string.
- **65 crawled / not indexed:** not equivalent to 65 missing URLs. Many still exist, and this classification is a Google indexing decision.
- **9 indexed:** snapshot pertains to the non-www URL-prefix property shown in the supplied report; check the www or Domain property before inferring site-wide indexing counts.
- **Old `/blog?page=N` URLs and previous `/news`, `/guides`, `/games`, `/tech` sections:** require separate URL-level recovery planning; do not force redirects to the blog homepage.

## Verification and deployment

- All **22** new articles were checked for frontmatter, paired code fences, and at least 300 body words; no issues found. The original 13 were also checked for relevant internal links. Full article rendering is still untested.
- The branch contains **82 article files** in total. The unchanged sitemap generator should include **98 routes** (82 blogs + 8 tools + 4 use-case pages + 4 core pages), assuming the normal Next.js build succeeds.
- **71 specific older blog URLs** are mapped to relevant current or recreated articles using Next.js permanent redirects (HTTP 308, not a blanket homepage redirect). The audit script verifies the targets exist and the sources do not override current posts.
- A production `npm run build` and live HTTP crawl have **not** been executed. Test build, article rendering, canonical metadata, XML sitemap, and 404 behavior before deploying.
- Existing published article slugs, working tools, API handlers, and UI design remain unchanged. The Next.js configuration adds only the exact legacy redirect rules.

## Follow-up for full historical recovery

The 608 Search Console 404 examples are now available, but those include older unrelated sections and many repeated article topics. If available, also recover the **old sitemap or actual MDX backups** to distinguish previous real article slugs from additional duplicate versions. Recheck affected URLs after each deployment; publishing content does not guarantee Google indexing.

## 404 URL-level export follow-up — additional changes

Nine further old blog slugs from the 404 examples have been rewritten as original guides at their exact paths:

| Historical slug restored | Topic |
| --- | --- |
| `preventing-sql-injection-a-practical-guide-mse4rsh3` | SQL injection prevention |
| `understanding-css-specificity-msjujf3a` | CSS specificity and cascade |
| `typescript-utility-types-cheat-sheet-mse4rg11` | TypeScript utility types |
| `troubleshooting-nextjs-hydration-mismatches-ms9ugjcb` | Next.js hydration debugging |
| `console-log-alternatives-for-efficient-debugging-ms9ug9ru` | JavaScript debugging |
| `css-flexbox-cheat-sheet-mrwzh470` | CSS Flexbox reference |
| `practical-xss-protection-in-react-mru4mduz` | React XSS protection |
| `understanding-http-caching-headers-mrip2wd8` | HTTP caching headers |
| `environment-variable-management-best-practices-ms6zklit` | Secure environment configuration |

The remaining 404 examples should not all become pages. In particular, the **108 entries in the attached continuation** break down as 40 `/news/`, 29 `/games/`, 19 `/guides/`, 19 `/tech/`, and 1 `/marketing/`. No article redirects or new routes were created for these sections. Only restore these when verified source content exists and it fits the current editorial purpose; otherwise leave a correct 404/410.

Other old URLs such as `/blog/Button`, `/blog/App`, `/blog/Users`, `/login`, and `/transfer` have no evidence of meaningful equivalent public content and are deliberately not redirected.

**Verification:** Run `npm ci && npm run build` and `node scripts/audit-seo.mjs`, then inspect a sample old redirect and its new destination on staging. The live site was not accessible to the independent web fetcher during this pass, so no real-time HTTP behavior is claimed.
