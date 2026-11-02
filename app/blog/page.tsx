import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'

import {
  Rss,
  PenTool,
  Sparkles,
  ArrowRight,
  Search,
  BookOpen,
  Code2,
  Wrench,
} from 'lucide-react'

import { getAllPosts, getAllTags } from '@/lib/mdx'

import { BlogCard } from '@/components/blog/BlogCard'
import { BlogSearch } from '@/components/blog/BlogSearch'
import { BlogPagination } from '@/components/blog/BlogPagination'

import {
  generateMetadata as generateSeoMetadata,
  generateWebPageSchema,
  serializeJsonLd,
} from '@/lib/seo'

export async function generateMetadata({
  searchParams,
}: {
  searchParams?: Promise<{
    [key: string]: string | string[] | undefined
  }>
}): Promise<Metadata> {
  const params = await searchParams
  const searchQuery =
    typeof params?.q === 'string'
      ? params.q.trim()
      : ''

  const rawPage =
    typeof params?.page === 'string'
      ? Number.parseInt(params.page, 10)
      : 1

  const currentPage = Number.isFinite(rawPage)
    ? Math.max(1, rawPage)
    : 1

  const title = searchQuery
    ? `Search results for "${searchQuery}" — TechSilo Blog`
    : currentPage > 1
    ? `Tech Blog — Page ${currentPage} — Developer Tools & Tech Insights`
    : 'Tech Blog — Developer Tools, Software & Tech Insights'

  const description = searchQuery
    ? `Search results for "${searchQuery}" on TechSilo. Find articles about developer tools, web development, AI, and software engineering.`
    : 'Practical articles about developer tools, web development, software engineering, AI, and technology for people who build things.'

  const path = searchQuery
    ? '/blog'
    : currentPage > 1
    ? `/blog?page=${currentPage}`
    : '/blog'

  const robots = searchQuery
    ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      }
    : undefined

  return generateSeoMetadata({
    title,
    description,
    path,
    image: '/og/blog.png',
    keywords: [
      'tech blog',
      'developer blog',
      'programming blog',
      'software engineering blog',
      'web development blog',
      'developer tools',
      'developer news',
      'AI development',
      'technology insights',
      'coding tips',
    ],
    robots,
  })
}

const POSTS_PER_PAGE = 12

export default async function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<any>
}) {
  const params = await searchParams

  const searchQuery =
    typeof params.q === 'string'
      ? params.q.trim().toLowerCase()
      : ''

  /*
   * Prevent malformed search-engine/tool URLs from becoming
   * soft-404 pages.
   */
  if (
    searchQuery.includes('{search_term_string}') ||
    searchQuery.includes('search_term_string')
  ) {
    notFound()
  }

  const allPosts = getAllPosts()
  const allTags = getAllTags()

  const rawPage =
    typeof params.page === 'string'
      ? Number.parseInt(params.page, 10)
      : 1

  const currentPage = Number.isFinite(rawPage)
    ? Math.max(1, rawPage)
    : 1

  /*
   * Search posts across useful editorial fields.
   */
  const filteredPosts = searchQuery
    ? allPosts.filter((post) => {
        const searchContent = [
          post.title,
          post.excerpt,
          post.tags.join(' '),
          post.topic || '',
        ]
          .join(' ')
          .toLowerCase()

        return searchContent.includes(searchQuery)
      })
    : allPosts

  /*
   * Always show newest articles first.
   */
  const sortedPosts = [...filteredPosts].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime(),
  )

  const totalPosts = sortedPosts.length

  const totalPages = Math.max(
    1,
    Math.ceil(totalPosts / POSTS_PER_PAGE),
  )

  /*
   * Prevent /blog?page=999999 from producing an empty
   * indexable-looking page.
   */
  if (currentPage > totalPages && totalPosts > 0) {
    notFound()
  }

  const startIndex =
    (currentPage - 1) * POSTS_PER_PAGE

  const paginatedPosts = sortedPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE,
  )

  const showingFrom =
    totalPosts === 0
      ? 0
      : startIndex + 1

  const showingTo =
    Math.min(
      startIndex + POSTS_PER_PAGE,
      totalPosts,
    )

  const pageUrl = searchQuery
    ? `https://www.techsilo.world/blog?q=${encodeURIComponent(searchQuery)}`
    : currentPage > 1
    ? `https://www.techsilo.world/blog?page=${currentPage}`
    : 'https://www.techsilo.world/blog'

  const jsonLd = serializeJsonLd(
    generateWebPageSchema({
      name: 'TechSilo Blog — Developer Tools, Software & Tech Insights',
      description:
        'Practical technology articles, developer tool reviews, software engineering insights, web development guides, AI, infrastructure, and real-world tech analysis for people who build things.',
      url: pageUrl,
    }),
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />

      {/* Blog Header */}
      <header className="max-w-4xl mb-12">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent mb-5">
          <BookOpen className="w-4 h-4" />
          TechSilo Blog
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
          Developer Tools, Software &{' '}
          <span className="text-gradient">
            Tech Insights
          </span>
        </h1>

        <p className="text-lg md:text-xl text-silo-400 leading-relaxed max-w-3xl mb-8">
          Practical articles about developer tools, web development,
          software engineering, artificial intelligence, infrastructure,
          and the technology people actually use to build things.
        </p>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="flex items-center gap-2 text-silo-500 bg-silo-800/50 px-3 py-1.5 rounded-full">
            <PenTool className="w-3.5 h-3.5" />
            Human-written
          </span>

          <span className="flex items-center gap-2 text-silo-500 bg-silo-800/50 px-3 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            AI-assisted &amp; human-curated
          </span>

          <Link
            href="/tools"
            className="flex items-center gap-2 text-accent hover:text-accent-dark bg-accent/5 px-3 py-1.5 rounded-full transition-colors"
          >
            <Wrench className="w-3.5 h-3.5" />
            Free developer tools
          </Link>
        </div>
      </header>

      {/* Topic Navigation */}
      <nav
        aria-label="Blog topics"
        className="mb-12"
      >
        <div className="flex flex-wrap gap-2">
          {allTags.slice(0, 12).map((tag) => (
            <Link
              key={tag}
              href={`/blog?q=${encodeURIComponent(tag)}`}
              className="text-sm text-silo-400 hover:text-accent border border-white/10 hover:border-accent/30 px-3 py-2 rounded-lg transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>
      </nav>

      {/* Search & Stats */}
      <section
        aria-label="Search blog posts"
        className="mb-10 space-y-4"
      >
        <BlogSearch
          initialQuery={searchQuery}
          totalPosts={totalPosts}
          allTags={allTags}
        />

        {searchQuery && (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-2 text-silo-500">
              <Search className="w-4 h-4" />

              {totalPosts} result
              {totalPosts !== 1 ? 's' : ''} for "
              {searchQuery}"
            </span>

            <Link
              href="/blog"
              className="text-accent hover:text-accent-dark underline"
            >
              Clear search
            </Link>
          </div>
        )}
      </section>

      {/* Search Result / Blog Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">
            {searchQuery
              ? `Articles about "${searchQuery}"`
              : 'Latest articles'}
          </h2>

          <p className="text-silo-500 mt-2">
            {searchQuery
              ? 'Explore related technology and developer insights.'
              : 'Useful ideas, tools, tutorials, and technology analysis.'}
          </p>
        </div>

        <Link
          href="/rss.xml"
          className="inline-flex items-center gap-2 text-sm text-silo-500 hover:text-accent transition-colors"
        >
          <Rss className="w-4 h-4" />
          RSS feed
        </Link>
      </div>

      {/* Posts Grid */}
      {paginatedPosts.length === 0 ? (
        <section
          className="text-center py-20 glass rounded-2xl"
          aria-label="No blog posts found"
        >
          <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-accent/10 flex items-center justify-center">
            <Search className="w-6 h-6 text-accent" />
          </div>

          <h2 className="text-xl font-semibold mb-2">
            {searchQuery
              ? 'No articles found'
              : 'No posts yet'}
          </h2>

          <p className="text-silo-500 text-sm max-w-md mx-auto">
            {searchQuery
              ? 'Try another search term, browse a topic, or explore the developer tools.'
              : 'New technology articles will appear here as they are published.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            {searchQuery && (
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-dark text-sm"
              >
                Browse all articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}

            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-accent hover:text-accent-dark text-sm"
            >
              Explore developer tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      ) : (
        <section aria-label="Blog articles">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paginatedPosts.map((post) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                tags={post.tags}
                readingTime={post.readingTime}
                generated={post.generated}
              />
            ))}
          </div>
        </section>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="mt-12"
        >
          <BlogPagination
            currentPage={currentPage}
            totalPages={totalPages}
            searchQuery={searchQuery}
          />
        </nav>
      )}

      {/* Footer Stats */}
      {totalPosts > 0 && (
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-silo-500 text-sm">
              Showing {showingFrom}–{showingTo} of{' '}
              {totalPosts} post
              {totalPosts !== 1 ? 's' : ''}
              {allPosts.length > totalPosts &&
                ` (filtered from ${allPosts.length} total)`}
            </p>

            <Link
              href="/newsletter"
              className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-dark transition-colors"
            >
              Get new articles by email
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Blog SEO Footer */}
      <section
        className="mt-20 pt-16 border-t border-white/5"
        aria-labelledby="about-techsilo-blog"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            id="about-techsilo-blog"
            className="text-2xl md:text-3xl font-bold mb-5"
          >
            Practical technology writing for developers
          </h2>

          <div className="space-y-4 text-silo-400 leading-relaxed">
            <p>
              The TechSilo blog covers the practical side of modern
              technology. Articles explore developer tools, programming,
              web development, software engineering, artificial
              intelligence, infrastructure, and the technologies used
              to build modern applications.
            </p>

            <p>
              Instead of chasing every technology trend, TechSilo focuses
              on useful information: how tools work, when they are worth
              using, what developers should know before adopting them,
              and practical ways to solve common problems.
            </p>

            <p>
              Looking for a quick utility instead? Explore the{' '}
              <Link
                href="/tools"
                className="text-accent hover:text-accent-dark underline"
              >
                free developer tools
              </Link>{' '}
              available on TechSilo, including JSON formatting,
              regular-expression testing, code explanation, favicon
              conversion, and other browser-based utilities.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}