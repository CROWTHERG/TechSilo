# TechSilo cPanel deployment and build constraints

## Why copying a `dist/` folder does not currently deploy the full website

This project uses Next.js 15 App Router with Node.js/Edge API routes. A static export cannot run:
- `/api/explain-code` (server-held GROQ_API_KEY)
- `/api/download-music/stream` (server-side media extraction/caching)
- `/api/generate-blog`, `/api/publish-blog` (server-side generation, filesystem and scheduler)
- `/api/subscribe` (server-side CSV writing; the existing production client instead uses `/api/subscribe.php`)

The project also contains `app/og/default.png/route.tsx` for dynamic social-preview rendering. This must become a static PNG before a true static export.

**Do not set `output: 'export'` on the existing site and assume all features work.** That would either fail at build time or leave broken dynamic functionality.

## Supported deployment paths

### Full functionality — cPanel with Node.js application support

1. Confirm the hosting plan supports Node.js applications and Node 20+.
2. Install dependencies: `npm ci`.
3. Build: `npm run build`.
4. Configure the Node.js application to run Next.js (`npm run start`) and map the public domain to the running app via the host's Node app proxy.
5. Configure required server environment variables privately; never expose GROQ_API_KEY to NEXT_PUBLIC_*.
6. Confirm robots, sitemap, blog routes, tool functionality and API requests after deployment.

This path does not produce a standalone copy-only `dist/` folder.

### Copy-only static hosting — requires further migration

For copy-only cPanel hosting, a separate static build must:
- pre-render all known blog and tool use-case pages;
- remove or externally host all Next.js API route handlers;
- move AI and downloader functionality to a compatible external backend or implement compatible cPanel PHP handlers;
- replace runtime OG image generation with a real static PNG;
- build with Next.js `output: 'export'` and an explicit output directory move from `out` to `dist`;
- include routing configuration for clean URLs;
- ensure new blog posts are rebuilt and uploaded.

**Current status:** this branch does NOT claim to ship a working copy-only static export. The full site depends on server processing, and no backend migration has been performed. Preserve the working production deployment until a static build and end-to-end feature tests pass.

## SEO deployment checks

- Verify `/robots.txt`, `/sitemap.xml`, and `/og/default.png` return HTTP 200.
- Check canonical URLs, title suffixes, rendered article content, structured data and 404s.
- Compare sitemap URLs against real public page routes.
- Use Search Console and indexing reports for outcomes; sitemap submission and IndexNow do not guarantee indexing.
