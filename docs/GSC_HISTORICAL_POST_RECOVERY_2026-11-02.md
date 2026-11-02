# TechSilo historical URL recovery — 2026-11-02

## Source and limits

This inventory was reconstructed from the Google Search Console URL examples supplied in the conversation on November 2, 2026. It covers the **21 historical blog slugs not present in the original 60-file repository**. It is not the full previous 208-article sitemap, nor the 608 URLs in Search Console's Not Found (404) report.

The repository Git history for `content/blog/` begins at the initial commit on November 2, 2026 with 60 posts; no historical 208-post Git revision was identified. This batch therefore contains **original replacement articles**, not recovered original wording.

## URL recovery: 13 articles added at exact historical slugs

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

## Eight historical slugs held for editorial review

The following eight URLs overlap articles already published at distinct canonical slugs. Do **not** automatically duplicate their content. Evaluate whether a unique original article exists or whether a specific permanent redirect is preferable:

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

These are editorial candidates, not verified duplicates with a guaranteed suitable redirect target. Do not add redirects without checking page intent, current response status, and quality of target.

## Important distinctions in Search Console

- **68 excluded by noindex:** all supplied examples are internal search query pages `/blog?q=...`. Their deliberate exclusion is generally correct.
- **26 alternate pages with proper canonical:** examples use `https://techsilo.world` without `www`. Preferred canonical is `https://www.techsilo.world`. Check that requests to the non-www hostname permanently redirect to the matching www URL, preserving the path and query string.
- **65 crawled / not indexed:** not equivalent to 65 missing URLs. Many still exist, and this classification is a Google indexing decision.
- **9 indexed:** snapshot pertains to the non-www URL-prefix property shown in the supplied report; check the www or Domain property before inferring site-wide indexing counts.
- **Old `/blog?page=N` URLs and previous `/news`, `/guides`, `/games`, `/tech` sections:** require separate URL-level recovery planning; do not force redirects to the blog homepage.

## Verification and deployment

- 13 new files were checked programmatically for frontmatter, properly paired code fences, at least 230 body words, and valid internal links to existing/new blog and tool pages. No issues were found.
- GitHub branch contains **73 article files** in total. The unchanged sitemap generator should include **89 routes** (73 blogs + 8 tools + 4 use-case pages + 4 core pages), assuming the normal Next.js build succeeds.
- A production `npm run build` and live HTTP crawl have **not** been executed. Test build, article rendering, canonical metadata, XML sitemap, and 404 behavior before deploying.
- Published article slugs, code for working tools, API handlers, and UI design have not been changed.

## Follow-up for full historical recovery

Export the individual URLs from Search Console **Not found (404)** examples and older archived sitemap files. Compare them against `content/blog`, then prepare distinct useful replacements or relevant exact-path redirects. Counting from 208 to 60 alone does not provide the missing 148 slugs. Recheck affected URLs after each deployment; publishing content does not guarantee Google indexing.
