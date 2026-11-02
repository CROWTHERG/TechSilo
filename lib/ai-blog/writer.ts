import { BlogTemplate } from './templates'

export interface GeneratedBlogPost {
  title: string
  excerpt: string
  content: string
  tags: string[]
  slug: string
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
    ? `\n\nSEO requirements:
- Primary keyword: "${options.targetKeyword}" — use it naturally in the title, first paragraph, and at least one H2.
- Do not keyword-stuff. Write for humans first.
${options.targetTool ? `- Mention TechSilo's free ${options.targetTool.replace(/-/g, ' ')} tool once with a markdown link: [TechSilo ${options.targetTool.replace(/-/g, ' ')}](https://www.techsilo.world/tools/${options.targetTool})` : ''}`
    : ''

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a senior developer writing a blog post. 
Your writing style:
- Direct and conversational, like talking to a smart friend
- No fluff, no filler, no "in today's rapidly evolving landscape"
- Specific examples over general statements
- Honest about tradeoffs and downsides
- Occasional dry humor, but never forced
- Short paragraphs (2-3 sentences max)
- Use bold for emphasis, not ALL CAPS

Write the full blog post now. Include a compelling title at the top.${seoInstructions}`
        },
        {
          role: 'user',
          content: prompt,
        }
      ],
      temperature: 0.7,
      max_tokens: 2500,
    }),
  })

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status}`)
  }

  const data = await response.json()
  const rawContent = data.choices[0]?.message?.content

  if (!rawContent) {
    throw new Error('No content generated')
  }

  // Parse title and content
  const lines = rawContent.split('\n')
  
  // FIX: Explicitly type 'l' as string to satisfy 'noImplicitAny'
  const titleLine = lines.find((l: string) => l.trim().startsWith('# ') || l.trim().startsWith('**'))
  
  const title = titleLine 
    ? titleLine.replace(/^#\s*/, '').replace(/\*\*/g, '').trim()
    : `${template.name}: ${topic}`

  const content = rawContent.replace(titleLine || '', '').trim()

  // Generate excerpt (first 2 sentences or ~160 chars)
  const firstParagraph = content.split('\n\n').find((p: string) => p.trim().length > 20) || ''
  const excerpt = firstParagraph
    .replace(/\*\*/g, '')
    .replace(/#/g, '')
    .trim()
    .slice(0, 200) + (firstParagraph.length > 200 ? '...' : '')

  // Generate slug
  const slug = title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 60)

  return {
    title,
    excerpt,
    content,
    tags: template.tags,
    slug: `${slug}-${Date.now().toString(36)}`,
  }
}