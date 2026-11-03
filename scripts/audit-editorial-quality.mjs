#!/usr/bin/env node
/**
 * Non-destructive editorial audit for TechSilo MDX posts.
 * Run: node scripts/audit-editorial-quality.mjs
 * Strict mode: node scripts/audit-editorial-quality.mjs --strict
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const postsDir = path.join(process.cwd(), 'content', 'blog')
const strict = process.argv.includes('--strict')

if (!fs.existsSync(postsDir)) {
  console.error('Blog directory not found:', postsDir)
  process.exit(1)
}

const files = fs.readdirSync(postsDir).filter((file) => file.endsWith('.mdx')).sort()
const titleOwners = new Map()
const findings = []
const totals = { posts: files.length, critical: 0, warnings: 0, clean: 0 }

function frontmatterValue(source, key) {
  const match = source.match(new RegExp('^' + key + ':\\s*(.*)$', 'm'))
  return match ? match[1].trim().replace(/^["']|["']$/g, '') : ''
}

function stripCodeAndMarkdown(value) {
  return value
    .replace(/\x60{3}[\s\S]*?\x60{3}/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/[>*_~#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

for (const file of files) {
  const fullPath = path.join(postsDir, file)
  const source = fs.readFileSync(fullPath, 'utf8')
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  const frontmatter = match?.[1] || ''
  const body = match?.[2] || source
  const title = frontmatterValue(frontmatter, 'title') || file
  const excerpt = frontmatterValue(frontmatter, 'excerpt')
  const prose = stripCodeAndMarkdown(body)
  const words = prose ? prose.split(/\s+/).length : 0
  const h2Count = (body.match(/^##\s+.+$/gm) || []).length
  const fenceCount = (body.match(/^\x60{3}/gm) || []).length
  const flags = []

  if (!match) flags.push({ level: 'critical', code: 'frontmatter', note: 'Missing or malformed YAML frontmatter.' })
  if (excerpt.length < 75 || /^(?:\d+\.\s*)?(?:what you.ll need|quick reference|quick summary|the problem|the risk|the fix|the analogy|common errors)/i.test(excerpt)) {
    flags.push({ level: 'warning', code: 'weak-excerpt', note: 'Excerpt is short or starts with a template heading.' })
  }
  if (words < 450) flags.push({ level: 'warning', code: 'thin-content', note: 'About ' + words + ' prose words; review whether the page answers its intent fully.' })
  if (h2Count < 3) flags.push({ level: 'warning', code: 'low-structure', note: 'Only ' + h2Count + ' H2 sections; check whether the article is too thin or poorly organized.' })
  if (fenceCount % 2 !== 0) flags.push({ level: 'critical', code: 'unbalanced-code', note: 'Unmatched Markdown code fence.' })

  const firstPerson = /\b(?:I|we)\s+(?:(?:just|recently|personally)\s+)?(?:spent|tested|used|tried|benchmarked|measured|deployed|shipped|built|ran|worked on|was able to|had to deal with)\b|\bmy (?:manager|team|project|company)\b/i
  if (firstPerson.test(body)) flags.push({ level: 'warning', code: 'first-hand-claim', note: 'Contains a first-person testing or experience claim; verify it is real or rewrite it.' })

  const cliches = [
    /in today['’]s (?:fast-paced|rapidly evolving|digital)/i,
    /in the ever-evolving landscape/i,
    /let['’]s dive in/i,
    /unlock the power/i,
    /in conclusion/i,
    /it['’]s important to note/i,
    /whether you['’]re a beginner or/i,
  ]
  const clicheCount = cliches.filter((pattern) => pattern.test(body)).length
  if (clicheCount) flags.push({ level: 'warning', code: 'generic-language', note: 'Contains ' + clicheCount + ' common filler phrase(s); revise only where they weaken the prose.' })

  if (/from ['"]react-memo['"]|from ['"]react-query['"]/.test(body)) {
    flags.push({ level: 'warning', code: 'package-review', note: 'Verify package name and current recommended package before publication.' })
  }
  if (/YOUR_API_KEY|INSERT_API_KEY|lorem ipsum|TODO: replace/i.test(body)) {
    flags.push({ level: 'critical', code: 'placeholder', note: 'Contains an unresolved placeholder or draft marker.' })
  }

  const normalizedTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  if (titleOwners.has(normalizedTitle)) {
    flags.push({ level: 'warning', code: 'duplicate-title', note: 'Title is also used by ' + titleOwners.get(normalizedTitle) + '.' })
  } else {
    titleOwners.set(normalizedTitle, file)
  }

  if (flags.length) {
    findings.push({ file, title, words, flags })
    totals.critical += flags.filter((flag) => flag.level === 'critical').length
    totals.warnings += flags.filter((flag) => flag.level === 'warning').length
  } else {
    totals.clean += 1
  }
}

console.log('TechSilo editorial audit: ' + totals.posts + ' articles')
console.log('Clean: ' + totals.clean + ' | Warnings: ' + totals.warnings + ' | Critical: ' + totals.critical)
console.log('This is a heuristic review aid, not an AI detector or proof that a claim is false. Read flagged articles before editing.\n')

for (const item of findings) {
  console.log('[' + (item.flags.some((flag) => flag.level === 'critical') ? 'CRITICAL' : 'REVIEW') + '] ' + item.file)
  console.log('  ' + item.title + ' (' + item.words + ' prose words)')
  for (const flag of item.flags) console.log('  - ' + flag.code + ': ' + flag.note)
}

if (strict && totals.critical > 0) process.exitCode = 1
