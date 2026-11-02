#!/usr/bin/env node
// scripts/blog-cli.mjs
// Usage: node scripts/blog-cli.mjs [count]

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.join(__dirname, '..')
const SITE_URL = 'https://www.techsilo.world'

// Load .env if exists
try {
  const envPath = path.join(ROOT_DIR, '.env.local')

  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8')

    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=')

      if (key && valueParts.length > 0) {
        const value = valueParts
          .join('=')
          .trim()
          .replace(/^["']|["']$/g, '')

        if (!process.env[key.trim()]) {
          process.env[key.trim()] = value
        }
      }
    })
  }
} catch (e) {}

const BLOG_TEMPLATES = [
  {
    id: 'setup-guide',
    name: 'Setup Guide',
    promptTemplate: `Write a complete, step-by-step setup guide for {topic}.

This must be ACTIONABLE. The reader should be able to follow along and get it working.

Required structure:
1. **What you'll need** — prerequisites, versions, tools required
2. **Step 1: [First action]** — Exact commands, exact clicks, exact file edits
3. **Step 2: [Second action]** — Continue with clear progression
4. **Step 3-5:** — Keep going until setup is complete
5. **Verify it works** — How to test the setup actually succeeded
6. **Common errors** — At least 2 specific errors and their fixes
7. **Next steps** — What to do now that it's set up

Rules:
- Include actual command line commands (not pseudo-code)
- Include actual config file examples with real syntax
- Mention specific version numbers if relevant
- Explain WHY each step matters, not just WHAT to do
- Under 1000 words but dense with value

Topic: {topic}`,
    exampleTitle: 'How to Set Up {topic} (Complete Guide)',
    tags: ['setup', 'tutorial', 'guide'],
  },

  {
    id: 'how-to-fix',
    name: 'Problem Solver',
    promptTemplate: `Write a troubleshooting guide for {topic}.

This is for a developer who is STUCK and frustrated. Be their lifeline.

Required structure:
1. **The Problem** — Describe the error/symptom clearly. What does the user see?
2. **Why This Happens** — Root cause explanation. Don't just fix it, explain it.
3. **The Fix** — Step-by-step solution with exact commands/code
4. **Prevention** — How to avoid this in the future
5. **If That Didn't Work** — Alternative solutions (at least 2)

Rules:
- Start with the exact error message if applicable
- Include code snippets that are copy-paste ready
- Address the emotional frustration ("I know this is annoying...")
- Under 800 words

Topic: {topic}`,
    exampleTitle: 'Fix: {topic} (Step-by-Step Solution)',
    tags: ['troubleshooting', 'fix', 'debugging'],
  },

  {
    id: 'best-practices',
    name: 'Best Practices Guide',
    promptTemplate: `Write a best practices guide for {topic}.

This is for developers who know the basics but want to do it RIGHT.

Required structure:
1. **The Wrong Way** — Show a common bad practice (with code example)
2. **Why It's Wrong** — Specific problems it causes (performance, security, maintainability)
3. **The Right Way** — Show the correct approach (with code example)
4. **5 Best Practices** — Numbered list, each with a brief explanation and code snippet
5. **Quick Checklist** — Bullet points they can scan before shipping

Rules:
- Every practice must have a real code example
- Compare bad vs good code side by side where possible
- Mention performance or security implications
- Under 900 words

Topic: {topic}`,
    exampleTitle: '{topic}: Best Practices (With Code Examples)',
    tags: ['best-practices', 'coding', 'guide'],
  },

  {
    id: 'comparison',
    name: 'Tool Comparison',
    promptTemplate: `Write a practical comparison of {topic}.

Help developers CHOOSE the right tool/approach for their specific situation.

Required structure:
1. **Quick Summary** — One paragraph: when to use what
2. **Option A** — Pros, cons, best for, code example
3. **Option B** — Pros, cons, best for, code example
4. **Option C** (if applicable) — Same format
5. **Decision Matrix** — "Use X if you need Y, use Z if you need W"
6. **My Recommendation** — Specific scenario-based advice

Rules:
- No "it depends" without explaining WHAT it depends on
- Include real code snippets for each option
- Be opinionated — pick a winner for common scenarios
- Under 800 words

Topic: {topic}`,
    exampleTitle: '{topic}: Which One Should You Use? (Compared)',
    tags: ['comparison', 'tools', 'guide'],
  },

  {
    id: 'quick-tip',
    name: 'Quick Tip',
    promptTemplate: `Write a quick, high-value tip about {topic}.

Something that saves time, prevents bugs, or makes code cleaner.

Required structure:
1. **The Tip** — One sentence summary
2. **The Problem** — What pain point does this solve?
3. **The Solution** — Code example, before and after
4. **Why It Works** — Brief technical explanation
5. **Where to Use It** — Specific scenarios
6. **Bonus** — One related tip or variation

Rules:
- Must be something the reader can apply in under 5 minutes
- Include copy-paste ready code
- Under 500 words — quick and dense

Topic: {topic}`,
    exampleTitle: 'Quick Tip: {topic}',
    tags: ['quick-tip', 'productivity', 'snippet'],
  },

  {
    id: 'explain-concept',
    name: 'Concept Explainer',
    promptTemplate: `Explain {topic} so a junior developer finally "gets it."

This is about UNDERSTANDING, not just doing.

Required structure:
1. **The Analogy** — Real-world comparison (NOT "it's like a car")
2. **The Simple Version** — Explain it in 2 sentences
3. **How It Actually Works** — Technical but accessible explanation
4. **Code Example** — Show it in practice
5. **Common Confusion** — One thing everyone gets wrong and why
6. **When You'll Use It** — Real project scenarios

Rules:
- Use an analogy that actually makes sense (cooking, organizing a library, etc.)
- Build from simple to complex
- Under 800 words

Topic: {topic}`,
    exampleTitle: '{topic} Explained (Finally)',
    tags: ['learning', 'concepts', 'explained'],
  },

  {
    id: 'cheat-sheet',
    name: 'Cheat Sheet',
    promptTemplate: `Create a cheat sheet for {topic}.

This is REFERENCE material developers will bookmark and come back to.

Required structure:
1. **Quick Reference** — Most common commands/patterns in a table
2. **Syntax** — Exact syntax with placeholders explained
3. **Common Patterns** — 3-4 copy-paste templates
4. **Gotchas** — Things that break and why
5. **Related Commands** — What to use with this

Rules:
- Scannable format — bullet points, tables, code blocks
- Every item must be copy-paste ready (with obvious placeholders)
- Under 700 words but dense

Topic: {topic}`,
    exampleTitle: '{topic} Cheat Sheet (Bookmark This)',
    tags: ['cheat-sheet', 'reference', 'quick'],
  },

  {
    id: 'security-guide',
    name: 'Security Guide',
    promptTemplate: `Write a practical security guide for {topic}.

Help developers protect their apps without becoming security experts.

Required structure:
1. **The Risk** — What can go wrong? Show a real attack vector
2. **The Vulnerability** — Code example of the insecure approach
3. **The Fix** — Secure code example
4. **Checklist** — 5 things to verify before shipping
5. **Tools** — 2-3 tools that help automate this

Rules:
- Show actual vulnerable code (not pseudo-code)
- Explain the attack in plain English
- Under 800 words

Topic: {topic}`,
    exampleTitle: 'Secure Your App: {topic}',
    tags: ['security', 'guide', 'best-practices'],
  },
]

const TOPIC_POOLS = {
  'setup-guide': [
    'Next.js 15 with TypeScript from scratch',
    'Docker for local development',
    'PostgreSQL with Prisma ORM',
    'Redis caching layer',
    'GitHub Actions CI/CD pipeline',
    'Nginx reverse proxy with SSL',
    'Tailwind CSS with custom theme',
    'JWT authentication in Node.js',
    'WebSocket server with Socket.io',
    'Elasticsearch for search',
    'MinIO for file storage',
    'Prometheus monitoring stack',
  ],

  'how-to-fix': [
    'CORS errors in production',
    'memory leaks in React applications',
    'slow database queries',
    'Docker container crashing on startup',
    'Webpack build failures',
    'Git merge conflicts',
    'npm dependency hell',
    'Next.js hydration mismatches',
    'TypeScript "any" type spreading',
    'API rate limiting errors',
    'file upload size limits',
    'session storage not persisting',
  ],

  'best-practices': [
    'React component structure',
    'API error handling',
    'database schema design',
    'Git commit messages and branching',
    'environment variable management',
    'logging in production apps',
    'form validation strategies',
    'image optimization for web',
    'caching strategies',
    'testing React components',
    'CSS architecture at scale',
    'microservice communication',
  ],

  'comparison': [
    'REST vs GraphQL vs gRPC',
    'PostgreSQL vs MySQL vs MongoDB',
    'Redis vs Memcached',
    'Docker vs Podman',
    'npm vs yarn vs pnpm',
    'Jest vs Vitest',
    'Express vs Fastify vs Hono',
    'Monolith vs Microservices',
    'Server Components vs Client Components',
    'CSS Modules vs Tailwind vs Styled Components',
  ],

  'quick-tip': [
    'destructuring with default values',
    'optional chaining patterns',
    'array methods you forgot about',
    'console.log alternatives for debugging',
    'CSS grid one-liners',
    'regex patterns every dev needs',
    'fetch API error handling',
    'localStorage vs sessionStorage',
    'debouncing and throttling',
    'Promise.all vs Promise.allSettled',
  ],

  'explain-concept': [
    'JavaScript closures',
    'the event loop',
    'prototype chain',
    'async/await internals',
    'CSS specificity',
    'HTTP caching headers',
    'database indexing',
    'JWT tokens and refresh tokens',
    'OAuth2 flow',
    'WebAssembly',
    'service workers',
    'virtual DOM diffing',
  ],

  'cheat-sheet': [
    'Git commands',
    'Docker commands',
    'Linux file permissions',
    'Regular expressions',
    'SQL joins',
    'CSS Flexbox',
    'CSS Grid',
    'Bash scripting',
    'Vim shortcuts',
    'VS Code shortcuts',
    'npm scripts',
    'TypeScript utility types',
  ],

  'security-guide': [
    'preventing SQL injection',
    'XSS protection in React',
    'CSRF token implementation',
    'secure password hashing',
    'JWT token best practices',
    'CORS configuration',
    'input validation strategies',
    'dependency vulnerability scanning',
    'HTTPS and certificate management',
    'API authentication patterns',
  ],
}

function getRandomTemplate() {
  return BLOG_TEMPLATES[
    Math.floor(Math.random() * BLOG_TEMPLATES.length)
  ]
}

function getRandomTopic(templateId) {
  const pool =
    TOPIC_POOLS[templateId] ||
    TOPIC_POOLS['setup-guide']

  return pool[Math.floor(Math.random() * pool.length)]
}

function generateTitle(template, topic) {
  return template.exampleTitle.replace('{topic}', topic)
}

/**
 * SEO helpers
 */

function cleanText(value = '') {
  return value
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/#{1,6}\s*/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function escapeYaml(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, ' ')
    .trim()
}

function createSeoTitle(title) {
  const cleanTitle = cleanText(title)

  if (cleanTitle.length <= 60) {
    return cleanTitle
  }

  return `${cleanTitle.slice(0, 57).trim()}...`
}

function createSeoDescription(title, excerpt, topic) {
  const cleanExcerpt = cleanText(excerpt)
  const cleanTopic = cleanText(topic)

  let description = cleanExcerpt

  if (!description || description.length < 80) {
    description =
      `Learn how to ${cleanTopic.toLowerCase()} with this practical TechSilo guide. ` +
      `Get clear steps, real examples, useful code, and fixes you can apply immediately.`
  }

  if (!description.toLowerCase().includes(cleanTopic.toLowerCase())) {
    description =
      `${description} Learn practical techniques for ${cleanTopic.toLowerCase()}.`
  }

  description = description.replace(/\s+/g, ' ').trim()

  if (description.length > 158) {
    description = `${description.slice(0, 155).trim()}...`
  }

  return description
}

function createKeywords(title, topic, tags) {
  const baseKeywords = [
    topic,
    title,
    ...tags,
  ]

  const topicLower = topic.toLowerCase()

  const extraKeywords = [
    `${topicLower} tutorial`,
    `${topicLower} guide`,
    `how to ${topicLower}`,
    `${topicLower} examples`,
    `${topicLower} best practices`,
  ]

  return [...new Set(
    [...baseKeywords, ...extraKeywords]
      .map(cleanText)
      .map(keyword => keyword.toLowerCase())
      .filter(keyword => keyword.length > 2)
  )].slice(0, 12)
}

function createCanonical(slug) {
  return `${SITE_URL}/blog/${slug}`
}

function createOgImage(slug) {
  return `/og/blog-${slug}.png`
}

function createSchemaType(templateId) {
  if (templateId === 'setup-guide' || templateId === 'how-to-fix') {
    return 'HowTo'
  }

  if (templateId === 'cheat-sheet' || templateId === 'explain-concept') {
    return 'TechArticle'
  }

  return 'Article'
}

async function generateBlogPost(template, topic, apiKey) {
  const prompt = template.promptTemplate.replace(
    /{topic}/g,
    topic
  )

  const response = await fetch(
    'https://api.groq.com/openai/v1/chat/completions',
    {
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
            content: `You are a senior developer writing technical content that HELPS other developers.

Your writing rules:
- ACTIONABLE first: every post must have code, commands, or steps to follow
- No fluff: no "in today's world," no "as we all know"
- Real code: actual syntax, not pseudo-code. Use real libraries and real commands
- Explain WHY: don't just say "do this," explain what happens if you don't
- Be specific: version numbers, file names, exact paths
- Short paragraphs: 2-3 sentences max
- Use **bold** for emphasis, \`code\` for inline code, and code blocks for multi-line
- Naturally use the main topic and related technical terms throughout the article
- Do not keyword-stuff
- Do not repeat the same keyword unnaturally
- Make headings descriptive and useful for search engines and readers
- Answer the search intent immediately near the beginning
- Write for humans first, search engines second

Write the full post now. Start with a clear title.`,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.5,
        max_tokens: 3000,
      }),
    }
  )

  if (!response.ok) {
    const errorText = await response.text()

    throw new Error(
      `Groq API error ${response.status}: ${errorText}`
    )
  }

  const data = await response.json()
  const rawContent = data.choices?.[0]?.message?.content

  if (!rawContent) {
    throw new Error('No content generated')
  }

  const lines = rawContent.split('\n')

  const titleLine =
    lines.find(
      l =>
        l.trim().startsWith('# ') ||
        /^\*\*.+\*\*$/.test(l.trim())
    ) || ''

  const title = titleLine
    ? titleLine
        .replace(/^#\s*/, '')
        .replace(/\*\*/g, '')
        .trim()
    : `${template.name}: ${topic}`

  const content = rawContent
    .replace(titleLine || '', '')
    .trim()

  const firstParagraph =
    content
      .split(/\n\n+/)
      .find(p => cleanText(p).length > 20) || ''

  const excerpt = cleanText(firstParagraph)
    .slice(0, 200)
    .trim() +
    (cleanText(firstParagraph).length > 200 ? '...' : '')

  const slug = cleanText(title)
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)

  return {
    title,
    excerpt,
    content,
    tags: template.tags,
    slug: `${slug}-${Date.now().toString(36)}`,
  }
}

async function generateAndSavePost() {
  const apiKey = process.env.GROQ_API_KEY

  if (!apiKey) {
    console.error('❌ Error: GROQ_API_KEY not set')
    console.error(
      'Set it as environment variable or in .env.local'
    )
    process.exit(1)
  }

  const template = getRandomTemplate()
  const topic = getRandomTopic(template.id)
  const title = generateTitle(template, topic)

  console.log(`\n📝 Template: ${template.id}`)
  console.log(`🎯 Topic: ${topic}`)
  console.log(`📰 Title: ${title}`)

  try {
    const post = await generateBlogPost(
      template,
      topic,
      apiKey
    )

    const now = new Date()
    const date = now.toISOString().split('T')[0]
    const time = now.toTimeString().split(' ')[0]

    /*
     * SEO metadata
     */
    const seoTitle = createSeoTitle(post.title)

    const seoDescription = createSeoDescription(
      post.title,
      post.excerpt,
      topic
    )

    const keywords = createKeywords(
      post.title,
      topic,
      post.tags
    )

    const canonical = createCanonical(post.slug)
    const ogImage = createOgImage(post.slug)
    const schemaType = createSchemaType(template.id)

    /*
     * JSON-LD FAQ-ready metadata can be consumed by the
     * blog page renderer if desired.
     *
     * Keep the article itself as Article/TechArticle/HowTo
     * instead of injecting raw JSON-LD into the MDX file.
     */
    const mdxContent = `---
title: "${escapeYaml(post.title)}"
seoTitle: "${escapeYaml(seoTitle)}"
excerpt: "${escapeYaml(post.excerpt)}"
description: "${escapeYaml(seoDescription)}"
date: "${date}"
author: "TechSilo"
authorUrl: "${SITE_URL}"
publisher: "TechSilo"
publisherUrl: "${SITE_URL}"
tags: [${post.tags
      .map(t => `"${escapeYaml(t)}"`)
      .join(', ')}]
keywords: [${keywords
      .map(keyword => `"${escapeYaml(keyword)}"`)
      .join(', ')}]
image: "${ogImage}"
ogImage: "${ogImage}"
canonical: "${canonical}"
url: "${canonical}"
type: "${schemaType}"
robots: "index, follow"
generated: true
template: "${template.id}"
topic: "${escapeYaml(topic)}"
generatedAt: "${date} ${time}"
---

${post.content}
`

    const postsDir = path.join(
      ROOT_DIR,
      'content',
      'blog'
    )

    if (!fs.existsSync(postsDir)) {
      fs.mkdirSync(postsDir, {
        recursive: true,
      })
    }

    const filePath = path.join(
      postsDir,
      `${post.slug}.mdx`
    )

    if (fs.existsSync(filePath)) {
      console.log(
        `⚠️ File already exists, skipping: ${filePath}`
      )

      return null
    }

    fs.writeFileSync(
      filePath,
      mdxContent,
      'utf8'
    )

    console.log(
      `✅ Saved: content/blog/${path.basename(filePath)}`
    )

    console.log(
      `🔎 SEO title: ${seoTitle}`
    )

    console.log(
      `📝 Meta description: ${seoDescription}`
    )

    console.log(
      `🔗 Canonical: ${canonical}`
    )

    console.log(
      `🏷️ Keywords: ${keywords.join(', ')}`
    )

    console.log(
      `📊 Excerpt: ${post.excerpt.slice(0, 80)}...`
    )

    return filePath
  } catch (err) {
    console.error(
      `❌ Error: ${err.message}`
    )

    return null
  }
}

async function main() {
  const count =
    parseInt(process.argv[2]) || 4

  console.log(
    '╔══════════════════════════════════════╗'
  )

  console.log(
    '║     TechSilo Blog Generator          ║'
  )

  console.log(
    '║     (SEO + Helpful Content Edition)  ║'
  )

  console.log(
    '╚══════════════════════════════════════╝'
  )

  console.log(
    `Mode: ${
      count === 1
        ? 'Single post'
        : `${count} posts`
    }`
  )

  console.log(
    'Output: content/blog/'
  )

  console.log(
    `Site: ${SITE_URL}`
  )

  if (!process.env.GROQ_API_KEY) {
    console.error(
      '\n❌ GROQ_API_KEY not found!'
    )

    console.error(
      'Set it with: $env:GROQ_API_KEY="your-key" (PowerShell)'
    )

    console.error(
      'Or: export GROQ_API_KEY="your-key" (Bash)'
    )

    process.exit(1)
  }

  const generated = []

  for (let i = 0; i < count; i++) {
    if (i > 0) {
      console.log('\n---')
    }

    const file =
      await generateAndSavePost()

    if (file) {
      generated.push(file)
    }

    if (i < count - 1) {
      await new Promise(
        r => setTimeout(r, 2000)
      )
    }
  }

  console.log(
    `\n╔══════════════════════════════════════╗`
  )

  console.log(
    `║  Generated: ${generated.length}/${count} posts              ║`
  )

  console.log(
    `╚══════════════════════════════════════╝`
  )

  if (generated.length > 0) {
    console.log(
      '\n📧 Notifying subscribers...'
    )

    const { execSync } =
      await import('child_process')

    try {
      execSync(
        'node scripts/send-newsletter.mjs --yes',
        {
          cwd: ROOT_DIR,
          stdio: 'inherit',
          env: process.env,
        }
      )
    } catch (err) {
      console.error(
        '⚠️ Newsletter send failed:',
        err.message
      )
    }

    console.log('\nNext steps:')
    console.log('1. Run: npm run build')
    console.log(
      '2. Or restart dev server to see new posts'
    )
  }
}

main().catch(err => {
  console.error(
    'Fatal error:',
    err
  )

  process.exit(1)
})