#!/usr/bin/env node
// scripts/gsc-fetch.mjs — fetch top queries from Google Search Console

import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'
import { google } from 'googleapis'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')

function loadServiceAccount() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (!raw) return null
  try {
    if (raw.trim().startsWith('{')) return JSON.parse(raw)
    return JSON.parse(fs.readFileSync(path.resolve(raw), 'utf8'))
  } catch (err) {
    console.error('Failed to parse service account JSON:', err.message)
    process.exit(1)
  }
}

async function main() {
  const site = process.argv.find(a => a.startsWith('--site='))?.split('=')[1] || 'https://www.techsilo.world'
  const startDate = process.argv.find(a => a.startsWith('--start='))?.split('=')[1] || new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().slice(0,10)
  const endDate = process.argv.find(a => a.startsWith('--end='))?.split('=')[1] || new Date().toISOString().slice(0,10)

  const key = loadServiceAccount()
  let auth
  if (key) {
    auth = new google.auth.JWT({ email: key.client_email, key: key.private_key, scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] })
  } else {
    // Use Application Default Credentials if no service account JSON provided
    auth = await google.auth.getClient({ scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] })
  }
  const webmasters = google.webmasters({ version: 'v3', auth })

  try {
    const res = await webmasters.searchanalytics.query({
      siteUrl: site,
      requestBody: { startDate, endDate, dimensions: ['query'], rowLimit: 250 }
    })
    const outDir = path.join(ROOT, 'data', 'gsc')
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })
    const outFile = path.join(outDir, `queries-${startDate}_${endDate}.json`)
    fs.writeFileSync(outFile, JSON.stringify(res.data, null, 2), 'utf8')
    console.log('Wrote', outFile)
  } catch (err) {
    console.error('GSC fetch failed:', err.message || err)
    process.exit(1)
  }
}

main().catch(err => { console.error(err); process.exit(1) })
