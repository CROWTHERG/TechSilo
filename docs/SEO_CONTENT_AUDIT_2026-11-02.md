# TechSilo SEO and editorial-content audit — 2026-11-03

## Current repository inventory

- Canonical host: `https://www.techsilo.world`.
- GitHub `main` contains **82** `content/blog/*.mdx` files after the historical recovery changes were merged.
- The sitemap generator is expected to emit **98 canonical URLs**: 4 core pages, 8 tool pages, 4 use-case pages, and 82 blog posts. Confirm the actual generated sitemap after building and deploying.
- An older search-engine snapshot showed 208 blog URLs in August 2026. The arithmetic gap is now 126, but that does **not** prove 126 recoverable original articles are missing. The historical snapshot may include duplicate, obsolete, or low-value pages.
- The live production deployment and current sitemap were not independently verified during this audit. Repository state must not be treated as proof that cPanel has deployed the same version.

## Search Console 404 evidence supplied on 2026-11-02

The user supplied 608 Not found (404) examples: 500 in the main message and 108 in a continuation. They cover a mixture of old blog slugs, similar/duplicate article versions, older `/news`, `/games`, `/guides`, `/tech` routes, assets, and obsolete application paths.

The merged recovery work:
- Added **22 original MDX guides** at selected historical blog slugs.
- Added **71 exact permanent redirects** from old duplicate-topic blog slugs to corresponding current or restored articles in `data/seo/legacy-blog-redirects.json`.
- Did not create blanket redirects for unrelated old sections or suspicious paths such as `/login`, `/transfer`, or `/blog/Users`.
- Does not claim that all 608 URLs should resolve to articles. A genuine removed page with no relevant replacement should remain a 404/410.

The redirect targets and article inventory were checked in the repository, but the live HTTP status of every redirect has not yet been verified. Confirm actual 308 responses and final 200 destinations after deployment.

## Confirmed historical content issues

1. Many older excerpts were template headings or incomplete descriptions, such as "1. What you'll need" and "1. Quick Reference".
2. Several articles repeated the same topic with different slug suffixes.
3. Some older AI-generated posts used fabricated first-person testing claims, generic filler, and unsupported product or news statements.
4. Some code examples contained incorrect technical advice, including an invented React memoization package, a misleading explanation of Node's `EventEmitter`, and invalid memory-management examples.
5. Time-sensitive product, package, and version claims require verification; do not refresh dates just to make old content appear new.

## Editorial improvements in the current branch

The branch `content/editorial-quality-ai-writer-2026-11`:
- Rewrites **16 existing articles** while preserving their current URL slugs. Topics include the Node.js event loop, React memory diagnostics, Node.js heap snapshots, API rate-limit handling, cloud IDE evaluation, framework adoption, developer productivity metrics, technical interviews, EU AI Act guidance, tech layoffs, developer learning resources, regex validation, database indexing, and self-hosted CI/CD.
- Adds `lib/ai-blog/editorial-guidelines.md`, shared by both the Groq API writer and the scheduled generator.
- Replaces generic templates with task-specific briefs and removes prompts that ask the model to pretend it has used products or witnessed incidents.
- Adds deterministic draft checks for title, length, headings, code fences, generic filler, and unsupported first-person claims. The API writer requests one revision when a draft fails.
- Stops the generate-only endpoint from marking a keyword as completed before publication; the publish endpoint marks it complete only after writing the article.
- Serializes generated frontmatter values safely and handles an empty keyword queue.
- Adds `scripts/audit-editorial-quality.mjs` and `docs/EDITORIAL_QUALITY_STANDARD.md`.

These are quality guardrails, not automated fact-checking. Generated content still needs a human technical review, especially for current products, news, security, and version-specific instructions.

## Reproducible checks

Run from the repository root with Node.js 22+:

```bash
npm ci
npm run build
node scripts/audit-seo.mjs
node scripts/audit-editorial-quality.mjs
node scripts/audit-editorial-quality.mjs --strict
```

The editorial audit is heuristic. It flags weak excerpts, thin pages, low heading structure, unmatched code fences, likely fabricated first-person claims, generic filler, package names that need review, unresolved placeholders, and duplicate titles. Read flagged articles before editing; a warning is not proof of an error.

After deployment, verify:
1. A sample of restored article URLs returns 200 with unique title, description, and canonical metadata.
2. A sample of legacy duplicate URLs returns a permanent redirect (expected Next.js 308) to the correct equivalent article.
3. `/sitemap.xml`, `/robots.txt`, and `/og/default.png` return the expected content and status.
4. The non-www host redirects to the canonical www host while preserving paths.
5. Tools, API routes, newsletter, and existing cPanel Node.js startup continue to work.

## Recovery policy for remaining historical URLs

1. Back up `/home/techsilo/techsilo_app/content/blog/`, the current deployment, and persistent `data/` before deployment.
2. Compare the 608 Search Console examples with old sitemap files and cPanel backups, rather than assuming every 404 is a lost article.
3. Restore an old article at its exact slug only when original content exists or a genuinely useful, distinct article can be written for that search intent.
4. Use an exact permanent redirect only when a current page is a close equivalent. Do not redirect unrelated missing pages to the blog homepage.
5. Leave obsolete assets and routes as correct 404/410 responses when no meaningful replacement exists.

## Deployment status

No production build or live redirect crawl has been completed for the current editorial branch. Review the GitHub pull request, run the checks above, and deploy through the existing cPanel Node.js application only after review. Do not replace the current full Next.js deployment with a static `dist` export.
