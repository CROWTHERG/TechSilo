import Link from 'next/link'
import { Calendar, Clock, ArrowRight, Sparkles } from 'lucide-react'

interface BlogCardProps {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
  readingTime: string
  generated?: boolean
}

export function BlogCard({ slug, title, excerpt, date, tags, readingTime, generated }: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <article className="group glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]">
      {/* Meta */}
      <div className="flex items-center gap-3 text-xs text-silo-500 mb-4">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formattedDate}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {readingTime}
        </span>
        {generated && (
          <span className="flex items-center gap-1 text-amber-400">
            <Sparkles className="w-3 h-3" />
            AI
          </span>
        )}
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors leading-tight">
        <Link href={`/blog/${slug}`}>
          {title}
        </Link>
      </h2>

      {/* Excerpt */}
      <p className="text-silo-400 text-sm leading-relaxed mb-4 line-clamp-3">
        {excerpt}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs bg-silo-800 text-silo-400 px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="text-xs text-silo-600">+{tags.length - 3}</span>
          )}
        </div>
        <Link
          href={`/blog/${slug}`}
          className="text-sm text-accent hover:text-accent-dark flex items-center gap-1 transition-colors opacity-0 group-hover:opacity-100"
        >
          Read <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  )
}