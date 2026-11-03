import { NextRequest, NextResponse } from 'next/server'

import { generateBlogPost } from '@/lib/ai-blog/writer'

import {

  getNextKeywordTarget,

  getTemplateForKeyword,

  markKeywordDone,

} from '@/lib/seo/keyword-queue'

import { pingIndexNow } from '@/lib/seo/indexnow'

import { execSync } from 'child_process'

import fs from 'fs'

import path from 'path'



const CRON_SECRET = process.env.CRON_SECRET || 'dev-secret-change-me'



function getSubscribers(): string[] {

  const dataDir = path.join(process.cwd(), 'data')

  const subscribersFile = path.join(dataDir, 'subscribers.csv')



  if (!fs.existsSync(subscribersFile)) {

    return []

  }



  const content = fs.readFileSync(subscribersFile, 'utf8')

  return content

    .split('\n')

    .map((line) => line.trim())

    .filter(Boolean)

    .map((line) => line.split(',')[0].toLowerCase())

}



export async function POST(req: NextRequest) {

  try {

    const authHeader = req.headers.get('authorization')

    if (authHeader !== `Bearer ${CRON_SECRET}`) {

      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    }

    const apiKey = process.env.GROQ_API_KEY

    if (!apiKey) {

      return NextResponse.json({ error: 'Groq API key not configured' }, { status: 500 })

    }



    const keywordTarget = getNextKeywordTarget()

    if (!keywordTarget) {
      return NextResponse.json({ success: true, message: 'No pending keywords' })
    }

    const template = getTemplateForKeyword(keywordTarget)

    const topic = keywordTarget.topic



    const post = await generateBlogPost(template, topic, apiKey, {

      targetKeyword: keywordTarget.keyword,

      targetTool: keywordTarget.targetTool,

    })



    const date = new Date().toISOString().split('T')[0]

    const frontmatter = [

      '---',

      `title: ${JSON.stringify(post.title)}`,

      `excerpt: ${JSON.stringify(post.excerpt)}`,

      `date: "${date}"`,

      'author: "TechSilo"',

      `tags: ${JSON.stringify(post.tags)}`,

      'generated: true',

      `template: ${JSON.stringify(template.id)}`,

      `topic: ${JSON.stringify(topic)}`,

      `targetKeyword: ${JSON.stringify(keywordTarget.keyword)}`,

      keywordTarget.targetTool ? `targetTool: ${JSON.stringify(keywordTarget.targetTool)}` : null,

      `generatedAt: "${new Date().toISOString()}"`,

      '---',

      '',

    ].filter(Boolean).join('\n')



    const mdxContent = `${frontmatter}${post.content}\n`



    const contentDir = path.join(process.cwd(), 'content', 'blog')

    if (!fs.existsSync(contentDir)) {

      fs.mkdirSync(contentDir, { recursive: true })

    }



    const filePath = path.join(contentDir, `${post.slug}.mdx`)

    fs.writeFileSync(filePath, mdxContent, 'utf8')

    markKeywordDone(keywordTarget.id)



    const subscribers = getSubscribers()

    const postUrl = `https://www.techsilo.world/blog/${post.slug}`



    const indexNow = await pingIndexNow([postUrl, 'https://www.techsilo.world/sitemap.xml'])



    let emailSent = false

    let emailError: string | undefined

    if (subscribers.length) {

      try {

        execSync(`node scripts/send-newsletter.mjs --yes --slug=${post.slug}`, {

          cwd: process.cwd(),

          env: { ...process.env, FORCE_NEWSLETTER_SEND: '1' },

          stdio: 'pipe',

        })

        emailSent = true

      } catch (err) {

        emailError = err instanceof Error ? err.message : String(err)

        console.error('Failed to send newsletter email:', emailError)

      }

    }



    return NextResponse.json({

      success: true,

      post: {

        title: post.title,

        slug: post.slug,

        excerpt: post.excerpt,

        tags: post.tags,

        url: postUrl,

      },

      meta: {

        template: template.id,

        topic,

        targetKeyword: keywordTarget.keyword,

        targetTool: keywordTarget.targetTool,

        keywordId: keywordTarget.id,

        indexNow,

        emailSent,

        subscriberCount: subscribers.length,

        emailError,

      },

    })

  } catch (err) {

    console.error('Publish-blog error:', err)

    return NextResponse.json(

      { error: err instanceof Error ? err.message : 'Publish failed' },

      { status: 500 },

    )

  }

}


