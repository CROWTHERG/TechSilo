// scripts/scheduler.mjs
// Run with: node scripts/scheduler.mjs
// Keep running with PM2: pm2 start scripts/scheduler.mjs --name techsilo-blog

import cron from 'node-cron'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const EDITORIAL_GUIDELINES = fs.readFileSync(
  path.join(__dirname, '../lib/ai-blog/editorial-guidelines.md'),
  'utf8',
)

const BLOG_TEMPLATES = [
  {
    "id": "tool-review",
    "name": "Tool Evaluation",
    "promptTemplate": "Create a balanced, evidence-aware evaluation of {topic}. Do not claim hands-on use or invent features, pricing, benchmarks, or release details. Explain the workflow, evaluation criteria, trade-offs, alternatives, and who should or should not choose it. Tell readers to verify version- and plan-specific details in official documentation. Topic: {topic}",
    "exampleTitle": "A Developer's Guide to Evaluating {topic}",
    "tags": [
      "tool-review",
      "developer-tools"
    ]
  },
  {
    "id": "tutorial",
    "name": "Practical Tutorial",
    "promptTemplate": "Write a complete practical tutorial on {topic}. State prerequisites and assumptions, provide a minimal working implementation with real imports and APIs, explain important decisions, show how to run and verify it, cover common failures, and discuss production security and reliability. Do not invent packages or APIs. Topic: {topic}",
    "exampleTitle": "How to {topic}: A Practical Developer Guide",
    "tags": [
      "tutorial",
      "how-to"
    ]
  },
  {
    "id": "news-take",
    "name": "Developer Impact Analysis",
    "promptTemplate": "Write a careful developer-impact analysis of {topic}. No dated source material is supplied, so do not invent a news event, launch, company statement, quote, statistic, or current development. Separate known technical context from uncertainty, explain adoption costs and trade-offs, and include a credible counterargument. Topic: {topic}",
    "exampleTitle": "What {topic} Could Mean for Working Developers",
    "tags": [
      "analysis",
      "developer-opinion"
    ]
  },
  {
    "id": "deep-dive",
    "name": "Technical Deep Dive",
    "promptTemplate": "Explain {topic} from the underlying mechanism. Define the mental model, walk through a concrete example, cover edge cases and misconceptions, connect it to real applications, and give a diagnostic or decision framework. Use an analogy only when it clarifies the technical explanation. Topic: {topic}",
    "exampleTitle": "{topic}: How It Works Under the Hood",
    "tags": [
      "deep-dive",
      "technical-guide"
    ]
  },
  {
    "id": "rant",
    "name": "Engineering Opinion",
    "promptTemplate": "Write a reasoned engineering opinion about {topic}. Do not manufacture outrage, personal incidents, or motives. Make a clear argument, explain consequences, acknowledge a strong counterargument, and propose a practical alternative. Label hypothetical examples clearly. Topic: {topic}",
    "exampleTitle": "The Engineering Cost of {topic}",
    "tags": [
      "engineering",
      "opinion"
    ]
  },
  {
    "id": "resource-roundup",
    "name": "Resource Guide",
    "promptTemplate": "Create a useful guide to {topic} resources. Include only resources you can identify confidently; never invent projects, URLs, prices, or features. Explain what each resource helps with, who it suits, and one limitation. Organize by use case rather than a generic list. Topic: {topic}",
    "exampleTitle": "Useful {topic} Resources, Compared by Use Case",
    "tags": [
      "resources",
      "developer-tools"
    ]
  }
]

const TOPIC_POOLS = {
  "tool-review": [
    "Cursor and AI-assisted code editing workflows",
    "Warp Terminal and modern terminal workflows",
    "Bruno versus Postman for API development",
    "Zed Editor for collaborative code editing",
    "GitHub Copilot for everyday development",
    "Continue.dev for configurable AI coding assistance",
    "Docker Desktop alternatives for local development",
    "Dev Containers for reproducible environments",
    "GitHub Codespaces for team development",
    "Replit Agent for prototyping"
  ],
  "tutorial": [
    "set up reliable error boundaries in React",
    "use Server Components with clear data boundaries",
    "diagnose memory leaks in Node.js",
    "write maintainable unit tests",
    "build a self-hosted CI/CD pipeline with GitHub Actions",
    "measure and improve Core Web Vitals",
    "use TypeScript generics for real API contracts",
    "implement secure session-based authentication",
    "create a reproducible local development environment",
    "handle retries and timeouts in API clients"
  ],
  "news-take": [
    "how to evaluate AI coding assistants before adopting them",
    "what React Server Components change about data fetching",
    "how to assess a new JavaScript framework before migration",
    "the trade-offs of WebAssembly in production applications",
    "when replacing REST APIs with GraphQL or gRPC makes sense",
    "how platform engineering changes developer workflows"
  ],
  "deep-dive": [
    "how JavaScript closures actually work",
    "the Node.js event loop under the hood",
    "HTTP caching and conditional requests",
    "CSS container queries",
    "Web Workers versus Service Workers",
    "how browsers render a page",
    "the cost of abstraction in frameworks",
    "database indexing strategies",
    "how Git stores objects and history",
    "the trade-offs of microservices",
    "event-driven architecture and message delivery guarantees"
  ],
  "rant": [
    "over-engineered startup architectures",
    "framework fatigue and migration costs",
    "technical interviews that test trivia instead of job skills",
    "agile ceremonies that do not improve delivery",
    "the workplace family cliché",
    "open-source maintainer burnout",
    "developer productivity metrics",
    "mandatory return-to-office policies",
    "rewriting systems without a migration plan"
  ],
  "resource-roundup": [
    "debugging tools for frontend and backend developers",
    "CSS tools for layout and design systems",
    "API design and documentation tools",
    "application performance monitoring tools",
    "learning resources for backend developers",
    "CLI tools that save repetitive work",
    "browser extensions for debugging and accessibility",
    "technical newsletters worth following",
    "YouTube channels that teach practical software engineering"
  ]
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
          content: `You are TechSilo's lead technical editor. Prioritize reader value, factual accuracy, and practical technical depth. Never invent first-hand testing, product details, dates, prices, benchmarks, statistics, quotations, sources, or personal incidents. Use natural sentence rhythm, specific examples, real APIs, clear assumptions, honest trade-offs, and useful failure cases. Avoid generic AI filler and repetitive headings. Return one Markdown H1 title followed by the article body only.\n\n${EDITORIAL_GUIDELINES}`,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.62,
      max_tokens: 4200,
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

  const prose = content.replace(/\x60{3}[\s\S]*?\x60{3}/g, ' ').replace(/[>*_~#]/g, ' ').replace(/\s+/g, ' ').trim()
  const wordCount = prose.split(/\s+/).filter(Boolean).length
  const headingCount = (content.match(/^##\s+.+$/gm) || []).length
  const fenceCount = (content.match(/^\x60{3}/gm) || []).length
  const unsupportedExperience = /\b(?:I|we)\s+(?:(?:just|recently|personally)\s+)?(?:spent|tested|used|tried|benchmarked|measured|deployed|shipped|built|ran|worked on|was able to|had to deal with)\b|\bmy (?:manager|team|project|company)\b/i.test(content)
  if (title.length < 12 || title.length > 110 || wordCount < 450 || headingCount < 3 || fenceCount % 2 !== 0 || unsupportedExperience) {
    throw new Error('Draft failed editorial quality checks (title length, minimum 450 prose words, 3 H2 sections, balanced code fences, and no invented first-hand claims).')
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