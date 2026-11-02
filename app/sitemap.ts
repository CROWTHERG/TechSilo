import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/mdx'
import { getAllToolUseCases } from '@/lib/seo/tool-use-cases'
import { getAllToolEntries } from '@/lib/seo/tool-registry'

const BASE_URL = 'https://www.techsilo.world'

export default function sitemap(): MetadataRoute.Sitemap {
  /*
   * Static pages that should be indexed by search engines.
   *
   * Keep this list limited to real, canonical, indexable pages.
   */
  const staticRoutes = [
    {
      path: '/',
      priority: 1.0,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools',
      priority: 0.9,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/json-formatter',
      priority: 0.9,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/favicon-converter',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/ai-code-explainer',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/ai-proofreader',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/regex-tester',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/color-tools',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/file-converter',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/tools/music-link-downloader',
      priority: 0.8,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/blog',
      priority: 0.85,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/newsletter',
      priority: 0.6,
      changeFrequency: 'monthly' as const,
    },
  ]

  const toolPages = getAllToolEntries().map((tool) => ({
    url: `${BASE_URL}${tool.path}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  /*
   * Static pages.
   *
   * We intentionally do not use new Date() here because that would
   * make every URL appear freshly modified every time Google fetches
   * the sitemap.
   */
  const staticPages: MetadataRoute.Sitemap = [
    ...staticRoutes.map(({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}${path}`,
      changeFrequency,
      priority,
    })),
    ...toolPages,
  ]

  /*
   * Blog posts.
   *
   * getAllPosts() should return only published/indexable posts.
   */
  const posts = getAllPosts()

  const blogPages: MetadataRoute.Sitemap = posts
    .filter((post) => post.slug)
    .map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    }))

  /*
   * Tool use-case pages.
   *
   * These pages are especially important for long-tail SEO because
   * they can target specific searches around each tool.
   */
  const useCases = getAllToolUseCases()

  const useCasePages: MetadataRoute.Sitemap = useCases
    .filter((useCase) => useCase.path)
    .map((useCase) => ({
      url: `${BASE_URL}${useCase.path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    }))

  /*
   * Prevent duplicate URLs from appearing in the sitemap.
   *
   * This is useful if a use-case path ever overlaps with a static route
   * or if duplicate content is accidentally returned by the data source.
   */
  const allPages = [
    ...staticPages,
    ...blogPages,
    ...useCasePages,
  ]

  const uniquePages = Array.from(
    new Map(allPages.map((page) => [page.url, page])).values(),
  )

  return uniquePages
}