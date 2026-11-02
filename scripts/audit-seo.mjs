import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const base = (process.env.SEO_AUDIT_URL || 'https://www.techsilo.world').replace(/\/$/, '')
const live = process.argv.includes('--live')
const all = process.argv.includes('--all')
const issues = []
const warnings = []
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const names = fs.readdirSync(path.join(root, 'content/blog')).filter(name => name.endsWith('.mdx'))
const posts = names.map(name => {
  const source = read('content/blog/' + name)
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  const get = field => (m?.[1] || '').match(new RegExp('^' + field + ':\\s*(.*)$', 'm'))?.[1]?.replace(/^["']|["']$/g, '').trim() || ''
  return { slug: name.slice(0, -4), title: get('title'), excerpt: get('excerpt'), date: get('date'), body: m?.[2] || '' }
})
const slugs = new Set(posts.map(post => post.slug))
const titles = new Map()
for (const post of posts) {
  if (!post.title) issues.push('Missing title: ' + post.slug)
  if (!post.date || Number.isNaN(Date.parse(post.date))) issues.push('Invalid date: ' + post.slug)
  if (post.excerpt.length < 75 || /^[=\-_.\s]+$/.test(post.excerpt) || /^(?:\d+\.\s*)?(?:what you.ll need|quick reference|quick summary|the problem|the risk|the wrong way|the analogy|the fix|the tip)/i.test(post.excerpt)) {
    warnings.push('Weak original excerpt: ' + post.slug)
  }
  if (post.body.trim().split(/\s+/).length < 220) warnings.push('Short article: ' + post.slug)
  const key = post.title.toLowerCase().replace(/\s+/g, ' ').trim()
  titles.set(key, [...(titles.get(key) || []), post.slug])
  for (const match of post.body.matchAll(/\]\(\/blog\/([^\s)#?]+)[^)]*\)/g)) {
    if (!slugs.has(match[1])) issues.push('Broken internal blog link in ' + post.slug + ': ' + match[1])
  }
}
for (const [title, group] of titles) if (title && group.length > 1) warnings.push('Duplicate title "' + title + '": ' + group.join(', '))

const registry = read('lib/seo/tool-registry.ts')
const usecases = read('lib/seo/tool-use-cases.ts')
const paths = (text) => [...text.matchAll(/path:\s*'(\/tools\/[^']+)'/g)].map(m => m[1])
const expected = new Set(['/', '/blog', '/tools', '/newsletter', ...paths(registry), ...paths(usecases), ...posts.map(p => '/blog/' + p.slug)].map(p => base + p))

const legacyRedirects = JSON.parse(read('data/seo/legacy-blog-redirects.json'))
const redirectSources = new Set()
for (const { source, destination } of legacyRedirects) {
  if (!source?.startsWith('/blog/') || !destination?.startsWith('/blog/')) {
    issues.push('Invalid legacy blog redirect: ' + JSON.stringify({ source, destination }))
    continue
  }
  if (redirectSources.has(source)) issues.push('Duplicate legacy redirect source: ' + source)
  redirectSources.add(source)
  if (slugs.has(source.slice('/blog/'.length))) issues.push('Legacy redirect would override live article: ' + source)
  if (!slugs.has(destination.slice('/blog/'.length))) issues.push('Legacy redirect target does not exist: ' + destination)
  if (source === destination) issues.push('Legacy redirect loop: ' + source)
}
console.log('Legacy blog redirects validated:', legacyRedirects.length)

const oldSitemapArgument = process.argv.find(arg => arg.startsWith('--previous-sitemap='))
if (oldSitemapArgument) {
  const archivePath = oldSitemapArgument.slice('--previous-sitemap='.length)
  try {
    const oldXml = fs.readFileSync(archivePath, 'utf8')
    const historical = new Set([...oldXml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => m[1].trim().replace(/&amp;/g, '&')))
    const missingBlogUrls = [...historical].filter(url => {
      try {
        const pathname = new URL(url, base).pathname
        return pathname.startsWith('/blog/') && !slugs.has(pathname.slice('/blog/'.length))
      } catch { return false }
    })
    console.log('Historical sitemap URLs:', historical.size, '| blog URLs absent from current repository:', missingBlogUrls.length)
    for (const url of missingBlogUrls) warnings.push('Needs restore, redirect, or confirmed 404: ' + url)
  } catch (error) { issues.push('Could not read previous sitemap: ' + error.message) }
}

console.log('TechSilo SEO audit | posts:', posts.length, '| expected sitemap URLs:', expected.size)
console.log('Local issues:', issues.length, '| review items:', warnings.length)
for (const issue of issues) console.log('ERROR', issue)
for (const warning of warnings) console.log('REVIEW', warning)

async function get(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    return await fetch(url, { signal: controller.signal, redirect: 'follow', headers: { 'user-agent': 'TechSiloSEOAudit/1.0' } })
  } finally { clearTimeout(timer) }
}
if (live) {
  try {
    const response = await get(base + '/sitemap.xml')
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const xml = await response.text()
    const actual = new Set([...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => m[1].trim().replace(/&amp;/g, '&')))
    console.log('Live sitemap URLs:', actual.size)
    for (const url of expected) if (!actual.has(url)) issues.push('Missing from live sitemap: ' + url)
    for (const url of actual) if (!expected.has(url)) warnings.push('Unexpected or old sitemap URL: ' + url)
  } catch (error) { warnings.push('Could not inspect live sitemap: ' + error.message) }

  for (const url of [base + '/robots.txt', base + '/og/default.png']) {
    try {
      const response = await get(url)
      if (!response.ok) issues.push('Endpoint returned HTTP ' + response.status + ': ' + url)
      else console.log('Endpoint OK:', url)
      await response.body?.cancel()
    } catch (error) { warnings.push('Endpoint unavailable: ' + url + ' (' + error.message + ')') }
  }
  const pages = [...expected].slice(0, all ? expected.size : 20)
  for (let i = 0; i < pages.length; i += 4) {
    await Promise.all(pages.slice(i, i + 4).map(async url => {
      try {
        const response = await get(url)
        if (!response.ok) issues.push('Page HTTP ' + response.status + ': ' + url)
        else if ((response.headers.get('content-type') || '').includes('text/html')) {
          const html = await response.text()
          if (!html.includes('<title') || !/rel=["']canonical["']/.test(html)) warnings.push('Check title/canonical: ' + url)
        } else await response.body?.cancel()
      } catch (error) { warnings.push('Page request failed: ' + url + ' (' + error.message + ')') }
    }))
  }
  console.log('Live pages tested:', pages.length, '| total issues:', issues.length, '| review items:', warnings.length)
  for (const issue of issues) if (/^(?:Page |Missing from|Endpoint)/.test(issue)) console.log('ERROR', issue)
  for (const warning of warnings) if (/^(?:Check title|Page request|Unexpected|Could not|Endpoint)/.test(warning)) console.log('REVIEW', warning)
}
if (issues.length) process.exitCode = 1
