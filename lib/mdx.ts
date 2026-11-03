import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  tags: string[]
  readingTime: string
  content: string
  generated?: boolean
  template?: string
  topic?: string
  generatedAt?: string
  targetKeyword?: string
  targetTool?: string
}

function parseFrontmatter(content: string) {
  // Normalize Windows line endings and an optional UTF-8 BOM before parsing.
  // gray-matter handles YAML values, quoted strings, arrays, and delimiters
  // consistently instead of relying on a fragile hand-written parser.
  const normalizedContent = content.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const parsed = matter(normalizedContent)
  const data =
    parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)
      ? (parsed.data as Record<string, any>)
      : {}

  // The page template renders the article title separately, so keep the body
  // free of the frontmatter block and any blank lines immediately after it.
  const body = parsed.content.replace(/^\n+/, '')
  return { data, body }
}


/** Keep existing editorial summaries; replace template headings with article prose. */
function toPlainText(value: string): string {
  return value.replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[\x60*_~]/g, '')
    .replace(/\s+/g, ' ').trim()
}

function isWeakSummary(value: string): boolean {
  return value.length < 75 || /^[=\-_.\s]+$/.test(value) ||
    /^(?:\d+\.\s*)?(?:what you.ll need|quick reference|quick summary|the problem|the risk|the wrong way|the analogy|the fix|the tip|the vulnerability|common errors|next steps)(?:\b|:)/i.test(value)
}

function getArticleTitle(rawTitle: unknown, body: string, slug: string): string {
  if (typeof rawTitle === 'string' && rawTitle.trim()) {
    return rawTitle.trim()
  }

  // Older posts may have a Markdown H1 but no title in their frontmatter.
  const heading = body.match(/^\s*#\s+(.+?)\s*#*\s*$/m)?.[1]?.trim()
  if (heading) return heading

  // Last-resort fallback: use the existing URL slug rather than displaying
  // "Untitled". Remove the common generated eight-character suffix when present.
  const readableSlug = slug
    .replace(/-[a-z0-9]{8}$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return readableSlug
    ? readableSlug.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    : 'TechSilo Article'
}

function getArticleExcerpt(rawExcerpt: unknown, body: string, title: string): string {
  const original = toPlainText(typeof rawExcerpt === 'string' ? rawExcerpt : '')
  if (!isWeakSummary(original)) return original

  let inCodeBlock = false
  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (line.startsWith('\x60\x60\x60') || line.startsWith('~~~')) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock || !line || /^(?:[#>|]|[-*]\s|\d+\.\s|\|)/.test(line) || /^[=\-_*]{4,}$/.test(line)) continue
    const candidate = toPlainText(line)
    if (!isWeakSummary(candidate)) {
      const slice = candidate.slice(0, 190)
      const end = slice.lastIndexOf(' ')
      return candidate.length > 190 ? slice.slice(0, end > 130 ? end : 190).trimEnd() + '…' : candidate
    }
  }
  return original.length > 25 ? original : 'Read ' + title + ' on TechSilo for developer-focused guidance and examples.'
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  
  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, body } = parseFrontmatter(fileContents)
      const title = getArticleTitle(data.title, body, slug)

      const words = body.trim().split(/\s+/).length
      const readingTime = Math.ceil(words / 200) + ' min read'

      return {
        slug,
        title,
        excerpt: getArticleExcerpt(data.excerpt, body, title),,
        date: data.date || new Date().toISOString().split('T')[0],
        author: data.author || 'TechSilo',
        tags: data.tags || [],
        readingTime,
        content: body,
        generated: data.generated === 'true' || data.generated === true,
        template: data.template,
        topic: data.topic,
        generatedAt: data.generatedAt,
        targetKeyword: data.targetKeyword,
        targetTool: data.targetTool,
      }
    })
    .sort((a, b) => {
      function timeFor(p: BlogPost) {
        if (p.generatedAt) {
          const t = Date.parse(p.generatedAt)
          if (!isNaN(t)) return t
        }
        const t2 = Date.parse(p.date)
        return isNaN(t2) ? 0 : t2
      }
      return timeFor(b) - timeFor(a)
    })

  return posts
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, body } = parseFrontmatter(fileContents)
    const title = getArticleTitle(data.title, body, slug)

    const words = body.trim().split(/\s+/).length
    const readingTime = Math.ceil(words / 200) + ' min read'

    return {
      slug,
      title,
      excerpt: getArticleExcerpt(data.excerpt, body, title),,
      date: data.date || new Date().toISOString().split('T')[0],
      author: data.author || 'TechSilo',
      tags: data.tags || [],
      readingTime,
      content: body,
      generated: data.generated === 'true' || data.generated === true,
      template: data.template,
      topic: data.topic,
      generatedAt: data.generatedAt,
    }
  } catch {
    return null
  }
}

export function getPostsByTag(tag: string): BlogPost[] {
  return getAllPosts().filter(post => post.tags.includes(tag))
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tagCounts: Record<string, number> = {}
  
  posts.forEach(post => {
    post.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1
    })
  })

  // Sort by frequency, most common first
  return Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
}