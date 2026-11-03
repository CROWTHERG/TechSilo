import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { BlogTemplate } from './templates'

export interface GeneratedBlogPost {
  title: string
  excerpt: string
  content: string
  tags: string[]
  slug: string
}

type GroqResponse = {
  choices?: Array<{
    message?: { content?: string | null }
  }>
}

const FALLBACK_EDITORIAL_STANDARD = `Write for developers with clarity and technical accuracy. Never invent first-hand testing, personal incidents, product features, release dates, prices, benchmarks, statistics, quotations, or sources. Do not use generic AI filler or repetitive article structures. Use real APIs and package names, explain assumptions and trade-offs, include practical examples and failure cases, and distinguish a local demo from production advice. Use descriptive headings and natural sentence rhythm. Return one Markdown H1 title followed by the article body only.`

function getEditorialStandard(): string {
  try {
    return readFileSync(join(process.cwd(), 'lib', 'ai-blog', 'editorial-guidelines.md'), 'utf8')
  } catch {
    return FALLBACK_EDITORIAL_STANDARD
  }
}

function plainText(value: string): string {
  return value
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/[>*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function makeExcerpt(content: string): string {
  const paragraphs = content
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) =>
      paragraph.length > 50 &&
      !/^#{1,6}\s/.test(paragraph) &&
      !/^[-*+]\s/.test(paragraph) &&
      !/^\d+[.)]\s/.test(paragraph)
    )

  const first = plainText(paragraphs[0] || content)
  if (!first) return 'Practical developer guidance, examples, and trade-offs from TechSilo.'

  if (first.length <= 155) return first
  const slice = first.slice(0, 155)
  const boundary = slice.lastIndexOf(' ')
  return slice.slice(0, boundary > 110 ? boundary : 155).replace(/[,:;—-]+$/, '') + '…'
}

function validateDraft(title: string, content: string): string[] {
  const issues: string[] = []
  const words = plainText(content).split(/\s+/).filter(Boolean).length
  const headings = (content.match(/^##\s+.+$/gm) || []).length
  const fences = (content.match(/^```/gm) || []).length
  const fillerPhrases = [
    /in today['’]s (?:fast-paced|rapidly evolving|digital)/i,
    /in the ever-evolving landscape/i,
    /let['’]s dive in/i,
    /unlock the power/i,
    /game[- ]changer/i,
    /in conclusion/i,
    /it['’]s important to note/i,
    /whether you['’]re a beginner or/i,
  ]
  const fillerCount = fillerPhrases.filter((pattern) => pattern.test(content)).length
  const fabricatedExperience = /\b(?:I|we)\s+(?:(?:just|recently|personally)\s+)?(?:spent|tested|used|tried|benchmarked|measured|deployed|shipped|built|ran|worked on|was able to|had to deal with)\b|\bmy (?:manager|team|project|company)\b/i

  if (title.length < 12 || title.length > 110) issues.push('Use a clear, specific title between 12 and 110 characters.')
  if (words < 450) issues.push(`Expand the article with useful detail; it currently has about ${words} prose words and needs at least 450.`)
  if (headings < 3) issues.push('Use at least three descriptive H2 sections where the subject supports them.')
  if (fences % 2 !== 0) issues.push('Fix the unmatched Markdown code fence.')
  if (fillerCount >= 2) issues.push('Remove generic AI filler phrases and write a more direct opening.')
  if (fabricatedExperience.test(content)) issues.push('Remove unsupported first-hand claims; do not pretend the author tested or used something.')

  return issues
}

export async function generateBlogPost(
  template: BlogTemplate,
  topic: string,
  apiKey: string,
  options?: {
    targetKeyword?: string
    targetTool?: string
  }
): Promise<GeneratedBlogPost> {
  const prompt = template.promptTemplate.replace(/{topic}/g, topic)
  const seoInstructions = options?.targetKeyword
    ? `\n\nSearch intent:
- Main phrase: "${options.targetKeyword}". Use it naturally in the title, opening, and one relevant H2 only if it fits.
- Answer the searcher's actual question; do not repeat the phrase unnaturally.
${options.targetTool ? `- Include one useful contextual link to [TechSilo ${options.targetTool.replace(/-/g, ' ')}](https://www.techsilo.world/tools/${options.targetTool}) only if the tool genuinely helps the reader.` : ''}`
    : ''

  const systemPrompt = `You are the lead technical editor and an experienced software developer writing for TechSilo. Your priority is reader value, factual accuracy, and useful technical detail—not sounding impressive.\n\n${getEditorialStandard()}`

  let revisionFeedback = ''
  let lastIssues: string[] = []

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const userPrompt = `${prompt}

Write a complete, original article for the stated reader. Use the structure that best fits this topic; do not blindly follow a generic template. Include practical reasoning, examples, relevant trade-offs, and a clear way to verify important claims or code. Do not invent facts to fill gaps.

${seoInstructions}

${revisionFeedback}`

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.62,
        max_tokens: 4200,
      }),
      signal: AbortSignal.timeout(90_000),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      throw new Error(`Groq API error: ${response.status}${detail ? ` — ${detail.slice(0, 300)}` : ''}`)
    }

    const data = (await response.json()) as GroqResponse
    const rawContent = data.choices?.[0]?.message?.content?.trim()
    if (!rawContent) throw new Error('Groq returned an empty article.')

    const titleMatch = rawContent.match(/^#\s+(.+?)\s*$/m) ||
      rawContent.match(/^Title:\s*(.+?)\s*$/im)

    if (!titleMatch) {
      lastIssues = ['Start with exactly one Markdown H1 title, then the article body.']
      revisionFeedback = `\nEDITORIAL REVISION REQUIRED:\n${lastIssues.join('\n')}\nReturn the complete corrected article.`
      continue
    }

    const title = titleMatch[1].replace(/\*\*/g, '').trim()
    const content = rawContent.replace(titleMatch[0], '').trim()
    const issues = validateDraft(title, content)

    if (issues.length === 0) {
      const rawSlug = title
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 60)
        .replace(/-+$/, '')

      return {
        title,
        excerpt: makeExcerpt(content),
        content,
        tags: [...new Set(template.tags)],
        slug: `${rawSlug || 'developer-guide'}-${Date.now().toString(36)}`,
      }
    }

    lastIssues = issues
    revisionFeedback = `\nEDITORIAL REVISION REQUIRED. Fix every item below without adding unsupported claims:\n- ${issues.join('\n- ')}\nReturn the complete corrected article, not an explanation.`
  }

  throw new Error(`Generated article did not pass editorial checks: ${lastIssues.join(' ')}`)
}
