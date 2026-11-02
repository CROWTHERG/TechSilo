import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getRelatedTools, getRelatedToolsForBlog } from '@/lib/seo/tool-registry'
import { getRelatedBlogPosts, getRelatedToolsForBlogPage, getRelatedToolsForToolPage, type RelatedContent } from '@/lib/seo/internal-links'

interface RelatedLinksProps {
  toolSlug?: string
  blogTags?: string[]
  currentSlug?: string
  className?: string
}

function ContentLinkList({ items, heading }: { items: RelatedContent[]; heading: string }) {
  if (!items.length) return null

  return (
    <section className={classNameSection}>
      <h2 className="text-xl font-bold mb-4 text-white">{heading}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <Link
            key={item.url}
            href={item.url}
            className="group glass rounded-xl p-4 hover:bg-white/10 transition-colors"
          >
            <p className="font-medium text-white group-hover:text-accent transition-colors mb-1">
              {item.title}
            </p>
            <p className="text-sm text-silo-400 line-clamp-2">{item.description}</p>
            <span className="inline-flex items-center gap-1 text-xs text-accent mt-3">
              {item.type === 'tool' ? 'Open tool' : 'Read post'} <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

const classNameSection = 'mt-20 pt-12 border-t border-white/10'

export function RelatedLinks({ toolSlug, blogTags, currentSlug, className = '' }: RelatedLinksProps) {
  const toolItems = toolSlug
    ? getRelatedToolsForToolPage(toolSlug)
    : blogTags
      ? getRelatedToolsForBlogPage(blogTags)
      : []

  const blogItems = blogTags ? getRelatedBlogPosts(blogTags, currentSlug) : []

  if (!toolItems.length && !blogItems.length) return null

  return (
    <div className={className}>
      {toolItems.length > 0 && (
        <ContentLinkList
          items={toolItems}
          heading={toolSlug ? 'Related developer tools' : 'Try these free tools'}
        />
      )}
      {blogItems.length > 0 && (
        <ContentLinkList
          items={blogItems}
          heading="Related blog posts"
        />
      )}
    </div>
  )
}
