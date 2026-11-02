#!/usr/bin/env node
import fs from 'fs'
import path from 'path'

// Load simple .env.local (KEY=VALUE lines)
const envFile = path.resolve(process.cwd(), '.env.local')
if (fs.existsSync(envFile)) {
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const m = line.match(/^\s*([^=]+)=(.*)$/)
    if (m) {
      const k = m[1].trim()
      const v = m[2].trim().replace(/^\"|\"$/g, '')
      process.env[k] = v
    }
  }
}

const SITE_HOST = 'techsilo.world'
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '8a3f2c1e9b4d7e6f5a0c8b2d1e4f7a9'

const urls = process.argv.length > 2 ? process.argv.slice(2) : [
  `https://${SITE_HOST}/`,
  `https://${SITE_HOST}/sitemap.xml`,
]

console.log('IndexNow key:', INDEXNOW_KEY)
console.log('Pinging IndexNow for URLs:')
urls.forEach((u) => console.log(' -', u))

async function ping() {
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    })

    console.log('IndexNow response status:', res.status)
    const text = await res.text()
    console.log('Response body:', text)
    if (!res.ok) process.exitCode = 2
  } catch (err) {
    console.error('IndexNow ping failed:', err)
    process.exitCode = 3
  }
}

await ping()

// show key location for verification
console.log(`Key location: https://${SITE_HOST}/${INDEXNOW_KEY}.txt`)
