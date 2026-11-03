import { NextRequest, NextResponse } from 'next/server'
import { generateBlogPost } from '@/lib/ai-blog/writer'
import { BLOG_TEMPLATES } from '@/lib/ai-blog/templates'
import { getNextKeywordTarget, buildKeywordTitle } from '@/lib/seo/keyword-queue'

// Simple auth via secret header
const CRON_SECRET = process.env.CRON_SECRET || 'dev-secret-change-me'

export async function POST(req: NextRequest) {
  try {
    // Auth check
    const authHeader = req.headers.get('authorization')
    if (authHeader !== `Bearer ${CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'Groq API key not configured' }, { status: 500 })
    }

    // Pick a keyword target instead of a random topic
    const keywordTarget = getNextKeywordTarget()
    if (!keywordTarget) {
      return NextResponse.json({ success: true, message: 'No pending keywords' })
    }

    // Decide which BlogTemplate to use based on the keyword target's templateId
    const templateId = keywordTarget.templateId || 'tutorial'
    const template = BLOG_TEMPLATES.find((t) => t.id === templateId) || BLOG_TEMPLATES[0]

    const topic = keywordTarget.keyword
    const title = buildKeywordTitle(keywordTarget)

    // Generate content with keyword instructions
    const post = await generateBlogPost(template, topic, apiKey, {
      targetKeyword: keywordTarget.keyword,
      targetTool: keywordTarget.targetTool,
    })

    // Create MDX frontmatter
    const date = new Date().toISOString().split('T')[0]
    const mdxContent = `---\n` +
      `title: ${JSON.stringify(post.title)}\n` +
      `excerpt: ${JSON.stringify(post.excerpt)}\n` +
      `date: "${date}"\n` +
      `author: "TechSilo"\n` +
      `tags: ${JSON.stringify(post.tags)}\n` +
      `generated: true\n` +
      `template: ${JSON.stringify(template.id)}\n` +
      `topic: ${JSON.stringify(topic)}\n` +
      `targetKeyword: ${JSON.stringify(keywordTarget.keyword)}\n` +
      `${keywordTarget.targetTool ? `targetTool: ${JSON.stringify(keywordTarget.targetTool)}\n` : ''}` +
      `---\n\n` +
      `${post.content}\n`

    // In production, you'd write to Git or database. For now, return the content.
    return NextResponse.json({
      success: true,
      post: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: mdxContent,
        tags: post.tags,
      },
      meta: {
        template: template.id,
        topic,
        keywordTarget: keywordTarget.id,
      },
    })

  } catch (err) {
    console.error('Blog generation error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Generation failed' },
      { status: 500 }
    )
  }
}

// For manual testing — GET returns what WOULD be generated
export async function GET(req: NextRequest) {
  const keywordTarget = getNextKeywordTarget()
  const templateId = keywordTarget?.templateId || 'tutorial'
  const titlePreview = keywordTarget ? `${keywordTarget.keyword}` : ''

  return NextResponse.json({
    nextKeywordTarget: keywordTarget,
    preview: {
      template: templateId,
      topic: titlePreview,
      title: titlePreview,
    },
    trigger: 'POST to this endpoint with Bearer token (CRON_SECRET env var)',
  })
}
