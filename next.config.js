/** @type {import('next').NextConfig} */
const legacyBlogRedirects = require('./data/seo/legacy-blog-redirects.json')
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Only redirect exact historical URLs to verified equivalent article pages.
    // Next.js emits a permanent HTTP 308 for permanent: true.
    return legacyBlogRedirects.map(({ source, destination }) => ({
      source,
      destination,
      permanent: true,
    }))
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

module.exports = nextConfig