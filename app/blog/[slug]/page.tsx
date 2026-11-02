import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'

import {
  Calendar,
  Clock,
  ArrowLeft,
  Sparkles,
  User,
  Tag,
  ArrowRight,
  Wrench,
} from 'lucide-react'

import {
  getAllPosts,
  getPostBySlug,
} from '@/lib/mdx'

import { BlogContent } from '@/components/blog/BlogContent'
import { RelatedLinks } from '@/components/seo/RelatedLinks'

import {
  generateBreadcrumbSchema,
  generateBlogPostingSchema,
  generateMetadata as generateSeoMetadata,
  generateWebPageSchema,
  serializeJsonLd,
} from '@/lib/seo'

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = getAllPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {}
  }

  const description =
    post.excerpt?.trim() ||
    `Read ${post.title} on TechSilo — practical technology insights, developer tools, software engineering, and real-world tech analysis.`

  const imagePath = `/og/blog-${slug}.png`

  return generateSeoMetadata({
    title: post.title,
    description,
    path: `/blog/${slug}`,
    image: imagePath,
    keywords: [
      ...post.tags,
      'TechSilo',
      'technology',
      'developer tools',
      'software development',
    ],
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const formattedDate = new Date(post.date).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    },
  )

  const modifiedDate = post.generatedAt || post.date

  const formattedModifiedDate = new Date(
    modifiedDate,
  ).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  const postUrl =
    `https://www.techsilo.world/blog/${encodeURIComponent(slug)}`

  const imageUrl =
    'https://www.techsilo.world/og/default.png'

  const jsonLd = serializeJsonLd(
    generateBlogPostingSchema({
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      date: post.date,
      dateModified: modifiedDate,
      url: postUrl,
      image: imageUrl,
    }),

    generateWebPageSchema({
      name: post.title,
      description: post.excerpt,
      url: postUrl,
    }),

    generateBreadcrumbSchema([
      {
        name: 'Home',
        url: '/',
      },
      {
        name: 'Blog',
        url: '/blog',
      },
      {
        name: post.title,
        url: `/blog/${slug}`,
      },
    ]),
  )

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />

      {/* Back to Blog */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-silo-400 hover:text-white transition-colors mb-10 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to all posts
      </Link>

      {/* Article Header */}
      <header className="mb-12">
        {/* Category / Article Type */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1.5 rounded-full">
            <Tag className="w-3.5 h-3.5" />
            Technology
          </span>

          {post.topic && (
            <span className="text-xs text-silo-500">
              {post.topic}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-lg md:text-xl text-silo-400 leading-relaxed max-w-3xl">
          {post.excerpt}
        </p>

        {/* Article Metadata */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-silo-500 mt-8">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <time dateTime={new Date(post.date).toISOString()}>
              {formattedDate}
            </time>
          </span>

          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {post.readingTime}
          </span>

          {modifiedDate !== post.date && (
            <span className="flex items-center gap-1.5">
              Updated {formattedModifiedDate}
            </span>
          )}

          {post.generated && (
            <span className="flex items-center gap-1.5 text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full text-xs">
              <Sparkles className="w-3 h-3" />
              AI-assisted
            </span>
          )}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-7">
            <Tag className="w-4 h-4 text-silo-500 mr-1" />

            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?q=${encodeURIComponent(tag)}`}
                className="text-sm bg-silo-800 text-silo-400 px-3 py-1.5 rounded-full hover:bg-silo-700 hover:text-white transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        {/* Author */}
        <div className="flex items-center gap-3 mt-8 pt-7 border-t border-white/5">
          <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center">
            <User className="w-5 h-5 text-accent" />
          </div>

          <div>
            <p className="text-sm font-medium text-white">
              {post.author}
            </p>

            <p className="text-xs text-silo-500">
              {post.generated
                ? 'AI-assisted and human-curated'
                : 'Technology writer & developer'}
            </p>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <div className="border-t border-white/10 pt-12">
        <BlogContent content={post.content} />
      </div>

      {/* Article End CTA */}
      <section
        className="mt-16"
        aria-labelledby="article-next-step"
      >
        <div className="glass rounded-2xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex w-11 h-11 shrink-0 rounded-xl bg-accent/10 items-center justify-center">
              <Wrench className="w-5 h-5 text-accent" />
            </div>

            <div>
              <h2
                id="article-next-step"
                className="text-xl font-semibold text-white mb-2"
              >
                Want to put this into practice?
              </h2>

              <p className="text-silo-400 text-sm leading-relaxed mb-5">
                Explore TechSilo's free developer tools for practical
                utilities you can use directly in your browser.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
                >
                  Explore developer tools
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/newsletter"
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
                >
                  Subscribe to newsletter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Content */}
      <section
        className="mt-16"
        aria-label="Related articles and tools"
      >
        <RelatedLinks
          blogTags={post.tags}
          currentSlug={post.slug}
        />
      </section>

      {/* Previous / Next Articles */}
      <PostNavigation currentSlug={post.slug} />
    </article>
  )
}

function PostNavigation({
  currentSlug,
}: {
  currentSlug: string
}) {
  const posts = [...getAllPosts()].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime(),
  )

  const currentIndex = posts.findIndex(
    (post) => post.slug === currentSlug,
  )

  if (currentIndex === -1) {
    return null
  }

  const previousPost =
    currentIndex < posts.length - 1
      ? posts[currentIndex + 1]
      : null

  const nextPost =
    currentIndex > 0
      ? posts[currentIndex - 1]
      : null

  if (!previousPost && !nextPost) {
    return null
  }

  return (
    <nav
      aria-label="Article navigation"
      className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16 pt-8 border-t border-white/10"
    >
      {previousPost ? (
        <Link
          href={`/blog/${previousPost.slug}`}
          className="group glass rounded-xl p-5 hover:bg-white/10 transition-colors"
        >
          <span className="flex items-center gap-2 text-xs text-silo-500 uppercase tracking-wider mb-3">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Previous article
          </span>

          <span className="block text-sm md:text-base font-semibold text-white group-hover:text-accent transition-colors leading-relaxed">
            {previousPost.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {nextPost && (
        <Link
          href={`/blog/${nextPost.slug}`}
          className="group glass rounded-xl p-5 hover:bg-white/10 transition-colors md:text-right"
        >
          <span className="flex items-center justify-end gap-2 text-xs text-silo-500 uppercase tracking-wider mb-3">
            Next article
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>

          <span className="block text-sm md:text-base font-semibold text-white group-hover:text-accent transition-colors leading-relaxed">
            {nextPost.title}
          </span>
        </Link>
      )}
    </nav>
  )
}