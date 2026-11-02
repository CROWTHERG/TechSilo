import { getUseCasesForTool } from './tool-use-cases'
import { getToolEntry } from './tool-registry'

export interface LinkSuggestion {
  title: string
  path: string
  reason?: string
}

export function getRelatedPages(slug: string): LinkSuggestion[] {
  const suggestions: LinkSuggestion[] = []

  // Suggest use-case pages for the current tool
  const cases = getUseCasesForTool(slug)
  for (const c of cases) {
    suggestions.push({ title: c.title, path: c.path, reason: 'use-case' })
  }

  // Suggest the main tool page (if exists)
  const tool = getToolEntry(slug)
  if (tool) suggestions.unshift({ title: tool.title, path: tool.path, reason: 'tool' })

  // Limit to a reasonable number
  return suggestions.slice(0, 6)
}
import { getAllPosts } from '@/lib/mdx'
import { getRelatedTools, getRelatedToolsForBlog } from '@/lib/seo/tool-registry'

export interface RelatedContent {
  title: string
  url: string
  description: string
  type: 'tool' | 'blog'
}

export function getRelatedBlogPosts(tags: string[], currentSlug?: string): RelatedContent[] {
  const posts = getAllPosts()
  const related = posts
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => post.tags.some((tag) => tags.includes(tag)))
    .slice(0, 5)

  return related.map((post) => ({
    title: post.title,
    url: `/blog/${post.slug}`,
    description: post.excerpt,
    type: 'blog',
  }))
}

export function getRelatedToolsForBlogPage(tags: string[]): RelatedContent[] {
  const tools = getRelatedToolsForBlog(tags)
  return tools.map((tool) => ({
    title: tool.name,
    url: tool.path,
    description: tool.description,
    type: 'tool',
  }))
}

export function getRelatedToolsForToolPage(slug: string): RelatedContent[] {
  const tools = getRelatedTools(slug)
  return tools.map((tool) => ({
    title: tool.name,
    url: tool.path,
    description: tool.description,
    type: 'tool',
  }))
}

export function getRelatedBlogPostsForToolPage(slug: string): RelatedContent[] {
  const posts = getAllPosts()
  const related = posts
    .filter((post) => post.targetTool === slug)
    .slice(0, 5)

  return related.map((post) => ({
    title: post.title,
    url: `/blog/${post.slug}`,
    description: post.excerpt,
    type: 'blog',
  }))
}
