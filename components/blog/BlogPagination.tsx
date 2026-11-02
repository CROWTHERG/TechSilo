'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface BlogPaginationProps {
  currentPage: number
  totalPages: number
  searchQuery: string
}

export function BlogPagination({ currentPage, totalPages, searchQuery }: BlogPaginationProps) {
  const getPageUrl = (page: number) => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    params.set('page', page.toString())
    return `/blog?${params.toString()}`
  }

  // Generate page numbers to show
  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages)
      }
    }
    
    return pages
  }

  if (totalPages <= 1) return null

  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      {/* Previous Button */}
      {currentPage > 1 ? (
        <Link
          href={getPageUrl(currentPage - 1)}
          className="flex items-center gap-1 px-3 py-2 bg-silo-800 hover:bg-silo-700 rounded-lg text-silo-400 hover:text-white transition-colors text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Prev
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 bg-silo-800/50 rounded-lg text-silo-600 cursor-not-allowed text-sm font-medium">
          <ChevronLeft className="w-4 h-4" />
          Prev
        </span>
      )}

      {/* Page Numbers */}
      <div className="flex items-center gap-1.5 mx-2">
        {getPageNumbers().map((page, i) => (
          page === '...' ? (
            <span key={`ellipsis-${i}`} className="px-3 py-2 text-silo-500 text-sm">...</span>
          ) : (
            <Link
              key={page}
              href={getPageUrl(page as number)}
              className={`min-w-[40px] h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-accent text-white'
                  : 'bg-silo-800 text-silo-400 hover:bg-silo-700 hover:text-white'
              }`}
            >
              {page}
            </Link>
          )
        ))}
      </div>

      {/* Next Button */}
      {currentPage < totalPages ? (
        <Link
          href={getPageUrl(currentPage + 1)}
          className="flex items-center gap-1 px-3 py-2 bg-silo-800 hover:bg-silo-700 rounded-lg text-silo-400 hover:text-white transition-colors text-sm font-medium"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 bg-silo-800/50 rounded-lg text-silo-600 cursor-not-allowed text-sm font-medium">
          Next
          <ChevronRight className="w-4 h-4" />
        </span>
      )}
    </div>
  )
}