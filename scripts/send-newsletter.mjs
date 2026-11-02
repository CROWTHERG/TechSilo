#!/usr/bin/env node
// scripts/send-newsletter.mjs

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import nodemailer from 'nodemailer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.join(__dirname, '..')

// Load env
try {
  const envPath = path.join(ROOT_DIR, '.env.local')
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8')
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=')
      if (key && valueParts.length > 0) {
        const value = valueParts.join('=').trim().replace(/^["']|["']$/g, '')
        if (!process.env[key.trim()]) process.env[key.trim()] = value
      }
    })
  }
} catch (e) {}

const dataDir = path.join(ROOT_DIR, 'data')
const subscribersFile = path.join(dataDir, 'subscribers.csv')
const postsFile = path.join(dataDir, 'sent_posts.json')
const contentDir = path.join(ROOT_DIR, 'content/blog')

let sentPosts = []
if (fs.existsSync(postsFile)) {
  sentPosts = JSON.parse(fs.readFileSync(postsFile, 'utf8'))
}

function getAllPosts() {
  if (!fs.existsSync(contentDir)) return []
  return fs.readdirSync(contentDir)
    .filter(f => f.endsWith('.mdx'))
    .map(file => {
      const content = fs.readFileSync(path.join(contentDir, file), 'utf8')
      const slug = file.replace('.mdx', '')
      const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
      if (!match) return null
      const data = {}
      match[1].split('\n').forEach(line => {
        const [key, ...vals] = line.split(':')
        if (key && vals.length) data[key.trim()] = vals.join(':').trim().replace(/^["']|["']$/g, '')
      })
      return { slug, title: data.title || 'Untitled', excerpt: data.excerpt || match[2].slice(0, 200).replace(/[#*`]/g, '') + '...', date: data.date }
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

function getUnsentPosts() {
  return getAllPosts().filter(post => !sentPosts.includes(post.slug))
}

function getSubscribers() {
  if (!fs.existsSync(subscribersFile)) return []
  const content = fs.readFileSync(subscribersFile, 'utf8').trim()
  if (!content) return []
  return [...new Set(content.split('\n').map(l => l.split(',')[0].trim()).filter(e => e.includes('@')))]
}

function formatEmail(posts) {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const postsHtml = posts.map(post => `
    <h2 style="color: #ff6b35; margin-top: 30px;">${post.title}</h2>
    <p style="color: #adb5bd; line-height: 1.6;">${post.excerpt}</p>
    <p><a href="https://www.techsilo.world/blog/${post.slug}" style="color: #ff6b35; text-decoration: none;">Read full post →</a></p>
    <hr style="border: none; border-top: 1px solid #343a40; margin: 20px 0;">
  `).join('')

  return `<!DOCTYPE html><html><body style="margin: 0; padding: 0; background: #121212; font-family: sans-serif;">
    <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="color: #ff6b35; font-size: 28px; margin: 0;">TechSilo</h1>
        <p style="color: #6c757d; margin: 10px 0 0;">Weekly Breakdown — ${date}</p>
      </div>
      <div style="background: #1a1a1a; border-radius: 12px; padding: 30px; border: 1px solid #343a40;">${postsHtml}</div>
      <div style="text-align: center; margin-top: 40px; color: #6c757d; font-size: 12px;">
        <p>You're receiving this from www.techsilo.world</p>
        <p><a href="https://www.techsilo.world/newsletter" style="color: #ff6b35;">Unsubscribe</a></p>
      </div>
    </div></body></html>`
}

async function sendNewsletter(posts, subscribers) {
  const subject = `TechSilo Weekly — ${posts.length} New Post${posts.length > 1 ? 's' : ''}`
  const emailHtml = formatEmail(posts)

  if (process.env.NODE_ENV !== 'production' && !process.env.FORCE_NEWSLETTER_SEND) {
    console.log(`\n📧 --- DEV PREVIEW: Would send to ${subscribers.length} subscriber(s) ---`)
    console.log('Set FORCE_NEWSLETTER_SEND=1 or use --yes to send for real.\n')
    return
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '465'),
    secure: true, 
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  })

  console.log(`🚀 Sending to ${subscribers.length} subscribers individually...`)
  
  for (const email of subscribers) {
    try {
      await transporter.sendMail({
        from: `"Crowther from TechSilo" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: subject,
        html: emailHtml,
      })
      console.log(`✅ Sent to: ${email}`)
      // Wait 1 second between emails to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (err) {
      console.error(`❌ Failed for ${email}:`, err.message)
    }
  }
}

async function main() {
  const slugFilter = process.argv.find((a) => a.startsWith('--slug='))?.split('=')[1]
  let unsent = getUnsentPosts()
  if (slugFilter) {
    unsent = unsent.filter((post) => post.slug === slugFilter)
  }
  if (unsent.length === 0) { console.log('No new posts.'); return }
  const subscribers = getSubscribers()

  if (process.argv.includes('--yes')) {
    process.env.FORCE_NEWSLETTER_SEND = '1'
    await sendNewsletter(unsent, subscribers)
    sentPosts.push(...unsent.map(p => p.slug))
    fs.writeFileSync(postsFile, JSON.stringify(sentPosts, null, 2))
    console.log('\n✨ All operations complete.')
  } else {
    console.log(`Found ${unsent.length} posts. Run with --yes to send.`)
  }
}

main().catch(err => { console.error(err); process.exit(1) })