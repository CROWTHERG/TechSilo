import fs from 'fs'
import path from 'path'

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
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { data: {}, body: content }

  const frontmatter = match[1]
  const body = match[2]

  const data: Record<string, any> = {}
  frontmatter.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':')
    if (key && valueParts.length > 0) {
      const value = valueParts.join(':').trim()
      const cleanValue = value.replace(/^["']|["']$/g, '')
      if (cleanValue.startsWith('[') && cleanValue.endsWith(']')) {
        data[key.trim()] = cleanValue
          .slice(1, -1)
          .split(',')
          .map(s => s.trim().replace(/^["']|["']$/g, ''))
      } else {
        data[key.trim()] = cleanValue
      }
    }
  })

  return { data, body }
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

      const words = body.trim().split(/\s+/).length
      const readingTime = Math.ceil(words / 200) + ' min read'

      return {
        slug,
        title: data.title || 'Untitled',
        excerpt: data.excerpt || body.slice(0, 200).replace(/[#*`]/g, '') + '...',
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

    const words = body.trim().split(/\s+/).length
    const readingTime = Math.ceil(words / 200) + ' min read'

    return {
      slug,
      title: data.title || 'Untitled',
      excerpt: data.excerpt || body.slice(0, 200).replace(/[#*`]/g, '') + '...',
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