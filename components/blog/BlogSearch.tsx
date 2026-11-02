'use client'

import { useState, useTransition } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Search, X, Tag } from 'lucide-react'

interface BlogSearchProps {
  initialQuery: string
  totalPosts: number
  allTags: string[]
}

export function BlogSearch({ initialQuery, totalPosts, allTags }: BlogSearchProps) {
  const [query, setQuery] = useState(initialQuery)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const pathname = usePathname()

  const handleSearch = (value: string) => {
    setQuery(value)
    
    startTransition(() => {
      const params = new URLSearchParams()
      if (value.trim()) {
        params.set('q', value.trim())
      }
      // Reset to page 1 on new search
      router.push(`${pathname}?${params.toString()}`)
    })
  }

  const handleTagClick = (tag: string) => {
    const newQuery = query ? `${query} ${tag}` : tag
    handleSearch(newQuery)
  }

  const clearSearch = () => {
    setQuery('')
    startTransition(() => {
      router.push(pathname)
    })
  }

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isPending ? 'text-accent animate-pulse' : 'text-silo-500'}`} />
        
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search posts, topics, tags..."
          className="w-full bg-silo-800 border border-white/10 rounded-xl pl-12 pr-12 py-3.5 text-white placeholder:text-silo-600 focus:outline-none focus:border-accent transition-colors"
        />
        
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-silo-500" />
          </button>
        )}
      </div>

      {/* Popular Tags */}
      {!query && allTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-silo-500 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            Popular:
          </span>
          {allTags.slice(0, 8).map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className="text-xs bg-silo-800 hover:bg-silo-700 text-silo-400 hover:text-white px-3 py-1.5 rounded-full transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}