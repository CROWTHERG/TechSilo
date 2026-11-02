# TechSilo SEO and blog-content audit — 2026-11-02

## Scope and evidence
- Canonical site: https://www.techsilo.world
- The current GitHub `main` branch has **60** `content/blog/*.mdx` files.
- Live `/blog` and `/blog?page=5` both show **60 posts**, with functioning pagination.
- Older search-engine snapshots showed **208 blog posts** (August 2026). The difference is **148 unaccounted-for articles**. These may exist in cPanel backups, older deployments, other Git history, or search caches. Do not assume they are permanently deleted or all indexed.
- The sitemap code should generate **76 unique URLs** from 4 core pages, 8 tool pages, 4 use-case pages, and 60 posts.
- The independent web checker could not retrieve raw `/sitemap.xml`, `/robots.txt`, or the PNG image. **Their live HTTP status and content remain unverified**, not confirmed failures.
- Representative current URLs including `/blog/setting-up-docker-for-local-development-mr83lhax` and `/blog/docker-commands-cheat-sheet-mopzwwa6` returned readable article content to the checker. A full HTTP status/link crawl is still necessary.

## Confirmed content issues
1. Many original MDX excerpts are unsuitable for search descriptions, such as "1. What you'll need", "1. Quick Reference", or a row of equals signs. The manual frontmatter parser only uses the first line, even when a quoted description continues on later lines.
2. Dates serialized as YYYY-MM-DD were rendered in the server's local time zone. This can display the preceding calendar day. UTC formatting is now used consistently in listings and article headings.
3. At least **7 slug-prefix groups** contain similar articles (8 additional records):
   - API rate limiting troubleshooting (2)
   - Docker commands cheat sheet (2)
   - Git commit messages / branching (2)
   - Dependency vulnerability scanning (3)
   - Tailwind custom-theme setup (2)
   - SQL joins cheat sheet (2)
   - VS Code shortcuts cheat sheet (2)
   Other close topics (e.g., Jest vs Vitest and database indexing) should also be compared.
4. Some articles include time-sensitive technical examples and version advice. These require editorial validation before rewriting; blindly updating text or dates could be misleading.

## Safe fixes prepared in this branch
- `lib/mdx.ts`: preserve useful descriptions but derive better excerpts from the first substantive article paragraph when existing metadata is generic. Both listing cards and article pages use the same helper.
- `app/blog/[slug]/page.tsx` and `components/blog/BlogCard.tsx`: display published dates in UTC without changing stored dates or URLs.
- `scripts/audit-seo.mjs`: reports missing/invalid frontmatter, weak excerpts, duplicate titles, short articles, broken local blog links, expected sitemap inventory, optional live URL checks and optional historical sitemap comparison.

## Reproducible audit commands
Run from the repository root with Node.js 22+:

```bash
node scripts/audit-seo.mjs
node scripts/audit-seo.mjs --live
node scripts/audit-seo.mjs --live --all
node scripts/audit-seo.mjs --previous-sitemap=./previous-sitemap.xml
```

The live audit checks `/sitemap.xml`, `/robots.txt`, `/og/default.png`, and (by default) 20 expected pages; `--all` checks every expected page with a small concurrency limit. Network failures remain warnings and do not establish a broken endpoint. Test the full build with `npm ci && npm run build` before deploying.

## Missing article recovery procedure
1. **Back up cPanel** `/home/techsilo/techsilo_app/content/blog/`, the current deployment, and your `data/` folder before changes.
2. Look for older `content/blog` directories, compressed site backups, deleted files, another repository/branch, and stored sitemaps from when the blog showed 208 posts.
3. Download a historical `sitemap.xml` if available, and run the audit with `--previous-sitemap` to enumerate old URLs absent from the current 60-file inventory.
4. In Google Search Console, inspect `Pages → Not found (404)`, `Crawled - currently not indexed`, and the current sitemap, exporting the URLs for review.
5. Restore valuable original articles **at their exact slugs** when the content is available and meets quality standards. Rebuild and redeploy Next.js because blog routes use `generateStaticParams` and `dynamicParams = false`.
6. Where a post has a genuinely equivalent replacement, create a **specific 301 redirect** from the exact old slug. If it has no replacement, serve a real 404/410; do **not** bulk redirect all missing posts to the homepage.
7. Review potentially duplicate posts manually before merging, redirecting, canonicalizing, or noindexing them. Search intent and link history matter.

## Deployment safety
This PR does not remove posts, rewrite slugs, force redirects, modify the UI, or change server API routes. It requires normal testing and cPanel deployment only after the PR is reviewed. Confirm the updated sitemap and metadata on the deployed environment.
