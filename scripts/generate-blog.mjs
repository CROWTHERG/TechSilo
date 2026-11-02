// scripts/scheduler.mjs
// Run with: node scripts/scheduler.mjs
// Keep running with PM2: pm2 start scripts/scheduler.mjs --name techsilo-blog

import cron from 'node-cron'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const BLOG_TEMPLATES = [
  {
    id: 'tool-review',
    name: 'Tool Review',
    promptTemplate: `Write a brutally honest review of {topic} as a developer who actually used it for real work.

Tone: Direct, slightly cynical, no corporate speak.

Structure:
- Hook: One sentence that grabs attention
- What it claims to do vs what it actually does
- The good parts (specific)
- The bad parts (honest)
- Who it's actually for
- Verdict

Under 800 words.

Topic: {topic}`,
    exampleTitle: 'I Tried {topic} for a Week. Here\'s What Actually Happened.',
    tags: ['tool-review', 'productivity'],
  },
  {
    id: 'tutorial',
    name: 'Quick Tutorial',
    promptTemplate: `Write a no-BS tutorial on {topic}.

Start with finished result. Include 2-3 code snippets. Mention one common mistake. Under 700 words.

Topic: {topic}`,
    exampleTitle: 'How to {topic} Without Losing Your Mind',
    tags: ['tutorial', 'how-to'],
  },
  {
    id: 'news-take',
    name: 'Tech News Take',
    promptTemplate: `Write a hot take on: {topic}

Structure: headline, hype, reality check, practical impact, prediction. Under 600 words. Be opinionated.`,
    exampleTitle: 'Everyone\'s Talking About {topic}. Here\'s Why I Don\'t Care (Yet).',
    tags: ['news', 'opinion'],
  },
  {
    id: 'deep-dive',
    name: 'Deep Dive',
    promptTemplate: `Explain {topic} like I'm a senior dev who never learned this properly.

Focus on: the one concept that makes it click, a real analogy, where people get confused, one practical application. Under 900 words.`,
    exampleTitle: '{topic}: The Guide I Wish I Had Two Years Ago',
    tags: ['deep-dive', 'learning'],
  },
  {
    id: 'rant',
    name: 'Dev Rant',
    promptTemplate: `Write a passionate but informed rant about {topic} from a developer's perspective.

Make a real argument. Back it up with specific examples. Under 700 words.

Topic: {topic}`,
    exampleTitle: 'Can We Please Stop Pretending {topic} Is a Good Idea?',
    tags: ['rant', 'opinion'],
  },
  {
    id: 'resource-roundup',
    name: 'Resource Roundup',
    promptTemplate: `Curate a list of 5-7 {topic} resources that are actually worth a developer's time.

No obvious choices. Include one "weird" resource. One sentence per resource. Under 600 words.

Topic: {topic}`,
    exampleTitle: '7 {topic} Resources That Actually Made Me Better',
    tags: ['resources', 'roundup'],
  },
]

const TOPIC_POOLS = {
  'tool-review': [
    'Cursor IDE',
    'Warp Terminal',
    'Bruno API Client',
    'Zed Editor',
    'GitHub Copilot X',
    'Codeium',
    'Tabnine',
    'Docker Desktop alternatives',
    'LocalStack',
    'Dev Containers',
    'Gitpod',
    'Replit Agent',
    'Postman vs Insomnia',
    'Sourcegraph Cody',
    'Continue.dev',
  ],
  'tutorial': [
    'set up proper error boundaries in React',
    'use Server Components without losing your mind',
    'debug memory leaks in Node.js',
    'write actually useful unit tests',
    'set up self-hosted CI/CD',
    'optimize Core Web Vitals',
    'use TypeScript generics for real-world APIs',
    'implement proper auth without OAuth hell',
    'set up a local dev environment that doesn\'t break',
    'use Docker without wanting to quit',
    'handle errors in async/await properly',
    'set up proper logging in production',
  ],
  'news-take': [
    'AI coding assistants replacing junior devs',
    'the new JavaScript framework everyone\'s hyping',
    'another tech layoff wave',
    'WebAssembly finally going mainstream',
    'the death of REST APIs',
    'crypto trying to come back (again)',
    'the EU regulating AI development',
    'GitHub\'s latest AI feature',
    'the Great Resignation 2.0 in tech',
    'another startup pivoting to AI',
  ],
  'deep-dive': [
    'how JavaScript closures actually work',
    'the event loop under the hood',
    'HTTP/3 and why it matters',
    'CSS container queries',
    'Web Workers vs Service Workers',
    'how browsers render pages',
    'the cost of abstraction in frameworks',
    'database indexing strategies',
    'how Git actually stores data',
    'the tradeoffs of microservices',
    'event-driven architecture patterns',
    'CAP theorem in practice',
  ],
  'rant': [
    'over-engineered startup architectures',
    'JavaScript fatigue',
    'tech interviews that test trivia instead of skills',
    'agile ceremonies that waste time',
    'the myth of "we\'re a family" at work',
    'open source maintainers burning out',
    'VC-funded tools that get worse after acquisition',
    'developer productivity metrics',
    'mandatory return-to-office policies',
    'the cult of framework switching',
  ],
  'resource-roundup': [
    'debugging tools',
    'CSS generators',
    'API documentation tools',
    'performance monitoring tools',
    'learning resources for backend devs',
    'free design resources for developers',
    'CLI tools that save time',
    'browser extensions for developers',
    'newsletters worth reading',
    'YouTube channels that teach real skills',
    'GitHub repos every dev should know',
  ],
}

function getRandomTemplate() {
  return BLOG_TEMPLATES[Math.floor(Math.random() * BLOG_TEMPLATES.length)]
}

function getRandomTopic(templateId) {
  const pool = TOPIC_POOLS[templateId] || TOPIC_POOLS['tool-review']
  return pool[Math.floor(Math.random() * pool.length)]
}

function generateTitle(template, topic) {
  return template.exampleTitle.replace('{topic}', topic)
}

function generateSeoDescription(content, title) {
  const cleanContent = content
    .replace(/[#*_`>\[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  const description = cleanContent.slice(0, 155)

  if (description.length >= 120) {
    return `${description.replace(/[.,;:!?-]+$/, '')}.`
  }

  return `${title} — practical insights, examples, and honest advice for developers.`
}

function generateKeywords(topic, template) {
  const baseKeywords = [
    topic,
    'web development',
    'software development',
    'developer tools',
    'programming',
  ]

  const templateKeywords = {
    'tool-review': ['tool review', 'developer productivity', 'developer tools'],
    tutorial: ['tutorial', 'how to', 'programming tutorial', 'developer guide'],
    'news-take': ['tech news', 'developer news', 'technology'],
    'deep-dive': ['programming explained', 'software engineering', 'developer guide'],
    rant: ['developer opinion', 'software engineering', 'programming'],
    'resource-roundup': ['developer resources', 'programming resources', 'developer tools'],
  }

  return [...new Set([
    ...baseKeywords,
    ...(templateKeywords[template.id] || []),
  ])].slice(0, 10)
}

async function generateBlogPost(template, topic, apiKey) {
  const prompt = template.promptTemplate.replace(/{topic}/g, topic)

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a senior developer writing a blog post.
Direct, conversational, no fluff. Short paragraphs (2-3 sentences max). Occasional dry humor.
Use bold for emphasis. Include specific examples.
Write the full blog post with a compelling title at the top.`,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    }),
  })

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status}`)
  }

  const data = await response.json()
  const rawContent =
    data.choices?.[0]?.message?.content ||
    data.choices?.[0]?.text ||
    data.text ||
    ''

  if (!rawContent || rawContent.trim().length === 0) {
    throw new Error('No content generated')
  }

  const rawLines = rawContent.split(/\r?\n/)
  const lines = rawLines.map((l) => l.trim()).filter(Boolean)

  // Title detection heuristics
  let titleCandidate = ''

  // 1) Markdown H1
  titleCandidate = lines.find((l) => /^#\s+/.test(l)) || ''

  // 2) Bolded title line
  if (!titleCandidate) {
    titleCandidate =
      lines.find((l) => /^\*\*(.+)\*\*$/.test(l)) || ''
  }

  // 3) Explicit "Title: ..."
  if (!titleCandidate) {
    const t = lines.find((l) => /^title:\s*/i.test(l))
    if (t) {
      titleCandidate = t.replace(/^title:\s*/i, '').trim()
    }
  }

  // 4) First reasonable short line
  if (!titleCandidate) {
    titleCandidate =
      lines.find(
        (l) =>
          l.length > 3 &&
          l.length < 140 &&
          !/^```/.test(l)
      ) || ''
  }

  // 5) Fallback to first sentence
  if (!titleCandidate) {
    const firstPara = rawContent.split(/\n\n+/)[0] || ''
    titleCandidate =
      (firstPara.split(/[.!?]\s/)[0] || '').trim()
  }

  // Sanitize title
  let title = (titleCandidate || '')
    .replace(/^#\s*/, '')
    .replace(/^\*\*/, '')
    .replace(/\*\*$/, '')
    .replace(/^"|"$/g, '')
    .trim()

  if (!title) {
    title = `${template.name}: ${topic}`
  }

  // Remove only the exact titleCandidate instance
  let content = rawContent

  if (titleCandidate) {
    const normalizedCandidate = titleCandidate
      .replace(/^#\s*/, '')
      .replace(/^\*\*/, '')
      .replace(/\*\*$/, '')
      .trim()

    const candidates = [
      titleCandidate,
      normalizedCandidate,
      `# ${normalizedCandidate}`,
      `**${normalizedCandidate}**`,
    ]

    for (const candidate of candidates) {
      const idx = content.indexOf(candidate)

      if (idx !== -1) {
        content = (
          content.slice(0, idx) +
          content.slice(idx + candidate.length)
        ).trim()
        break
      }
    }
  }

  const firstParagraph =
    content
      .split(/\n\n+/)
      .find((p) => p.trim().length > 20) || ''

  const excerpt =
    firstParagraph
      .replace(/\*\*/g, '')
      .replace(/#/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 155) +
    (firstParagraph.length > 155 ? '...' : '')

  const rawSlug = title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 60)

  const uniqueId = Date.now().toString(36)
  const slug = `${rawSlug}-${uniqueId}`

  const seoDescription = generateSeoDescription(content, title)
  const keywords = generateKeywords(topic, template)

  return {
    title,
    excerpt,
    seoDescription,
    keywords,
    content,
    tags: template.tags,
    slug,
  }
}

async function generateAndSavePost() {
  const apiKey = process.env.GROQ_API_KEY

  if (!apiKey) {
    console.error('❌ GROQ_API_KEY not set')
    return
  }

  console.log(`\n🚀 [${new Date().toISOString()}] Generating blog post...`)

  const template = getRandomTemplate()
  const topic = getRandomTopic(template.id)

  console.log(`Template: ${template.id}`)
  console.log(`Topic: ${topic}`)

  try {
    const post = await generateBlogPost(template, topic, apiKey)

    const date = new Date().toISOString().split('T')[0]

    const escapedTitle = post.title.replace(/"/g, '\\"')
    const escapedExcerpt = post.excerpt.replace(/"/g, '\\"')
    const escapedDescription = post.seoDescription.replace(/"/g, '\\"')
    const escapedTopic = topic.replace(/"/g, '\\"')

    const canonicalUrl = `https://www.techsilo.world/blog/${post.slug}`

    const mdxContent = `---
title: "${escapedTitle}"
description: "${escapedDescription}"
excerpt: "${escapedExcerpt}"
date: "${date}"
author: "TechSilo"
type: "article"
category: "${template.tags[0]}"
tags: [${post.tags.map((t) => `"${t}"`).join(', ')}]
keywords: [${post.keywords.map((k) => `"${k.replace(/"/g, '\\"')}"`).join(', ')}]
image: "/og/blog-${post.slug}.png"
ogImage: "/og/blog-${post.slug}.png"
canonical: "${canonicalUrl}"
url: "${canonicalUrl}"
robots: "index, follow"
generated: true
template: "${template.id}"
topic: "${escapedTopic}"
---

${post.content}
`

    const postsDir = path.join(process.cwd(), 'content', 'blog')

    if (!fs.existsSync(postsDir)) {
      fs.mkdirSync(postsDir, { recursive: true })
    }

    const filePath = path.join(postsDir, `${post.slug}.mdx`)

    fs.writeFileSync(filePath, mdxContent)

    console.log(`✅ Saved: ${filePath}`)
    console.log(`Title: ${post.title}`)
    console.log(`SEO Description: ${post.seoDescription}`)
    console.log(`Canonical: ${canonicalUrl}`)
    console.log(`Keywords: ${post.keywords.join(', ')}`)
  } catch (err) {
    console.error('❌ Error:', err.message)
  }
}

// Schedule: 6am and 2pm WAT (UTC+1)
// WAT = UTC+1, so 6am WAT = 5am UTC, 2pm WAT = 1pm UTC
console.log('📅 Blog scheduler starting...')
console.log('Scheduled times: 6:00 AM WAT, 2:00 PM WAT')
console.log('Cron: 0 5,13 * * * (UTC)\n')

// Run immediately on start (for testing)
// generateAndSavePost()

// Schedule cron jobs
cron.schedule('0 5 * * *', generateAndSavePost)
cron.schedule('0 13 * * *', generateAndSavePost)

console.log('⏰ Scheduler running. Press Ctrl+C to stop.')
console.log('Next runs: 6:00 AM WAT, 2:00 PM WAT daily')