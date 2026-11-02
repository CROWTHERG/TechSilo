// Keyword queue and helpers for programmatic SEO
// This file persists a prioritized list of keyword targets and exposes helpers
// to the blog generation pipeline.
import fs from 'fs'
import path from 'path'
import { BLOG_TEMPLATES, getRandomTemplate, getRandomTopic } from '@/lib/ai-blog/templates'

export interface KeywordTarget {
  id: string
  keyword: string
  templateId: string
  topic: string
  targetTool?: string
  priority: number
}

const STATE_DIR = path.join(process.cwd(), 'data', 'seo')
const STATE_FILE = path.join(STATE_DIR, 'used-keywords.json')

/** Search-intent targets — blog posts are generated around these, not random topics. */
export const KEYWORD_TARGETS: KeywordTarget[] = [
  { id: 'json-formatter-online', keyword: 'json formatter online', templateId: 'tutorial', topic: 'format and validate JSON in the browser without uploading sensitive API data', targetTool: 'json-formatter', priority: 100 },
  { id: 'pretty-print-json', keyword: 'pretty print json', templateId: 'tutorial', topic: 'pretty print messy JSON from API responses and debug syntax errors quickly', targetTool: 'json-formatter', priority: 95 },
  { id: 'regex-tester-online', keyword: 'regex tester online', templateId: 'tutorial', topic: 'test and debug regular expressions in real time before using them in production code', targetTool: 'regex-tester', priority: 90 },
  { id: 'favicon-generator', keyword: 'favicon generator', templateId: 'tutorial', topic: 'generate a complete favicon package with ICO, Apple touch icons, and PWA assets', targetTool: 'favicon-converter', priority: 88 },
  { id: 'png-to-ico', keyword: 'png to ico converter', templateId: 'tutorial', topic: 'convert PNG logos into multi-resolution ICO favicon files for browsers', targetTool: 'favicon-converter', priority: 85 },
  { id: 'ai-code-explainer', keyword: 'ai code explainer', templateId: 'deep-dive', topic: 'using AI to understand legacy code and unfamiliar programming patterns', targetTool: 'ai-code-explainer', priority: 82 },
  { id: 'grammar-checker-no-signup', keyword: 'free grammar checker no signup', templateId: 'tool-review', topic: 'online AI proofreaders that do not require accounts or store your text', targetTool: 'ai-proofreader', priority: 80 },
  { id: 'browser-file-converter', keyword: 'browser file converter', templateId: 'deep-dive', topic: 'why client-side file conversion is safer than uploading documents to random servers', targetTool: 'file-converter', priority: 78 },
  { id: 'accessible-color-palette', keyword: 'accessible color palette generator', templateId: 'tutorial', topic: 'build accessible color palettes with proper contrast for UI design systems', targetTool: 'color-tools', priority: 75 },
  { id: 'spotify-to-mp3', keyword: 'spotify to mp3', templateId: 'deep-dive', topic: 'how music link downloaders extract audio from streaming URLs and what to watch out for', targetTool: 'music-link-downloader', priority: 70 },
  { id: 'validate-json-syntax', keyword: 'validate json syntax', templateId: 'tutorial', topic: 'find the exact line and character where JSON syntax breaks in API payloads', targetTool: 'json-formatter', priority: 68 },
  { id: 'regular-expression-debugger', keyword: 'regular expression debugger', templateId: 'deep-dive', topic: 'debugging regex capture groups, lookaheads, and common pattern matching mistakes', targetTool: 'regex-tester', priority: 65 },
  { id: 'hex-to-rgb-converter', keyword: 'hex to rgb converter', templateId: 'tutorial', topic: 'convert between HEX, RGB, and HSL for CSS and design system workflows', targetTool: 'color-tools', priority: 62 },
  { id: 'explain-legacy-code', keyword: 'explain legacy code', templateId: 'deep-dive', topic: 'strategies for understanding undocumented legacy codebases faster', targetTool: 'ai-code-explainer', priority: 60 },
  { id: 'csv-to-json-converter', keyword: 'csv to json converter', templateId: 'tutorial', topic: 'convert CSV data to JSON locally in the browser without uploading spreadsheets', targetTool: 'file-converter', priority: 58 },
]

function readUsedIds(): string[] {
  if (!fs.existsSync(STATE_FILE)) return []
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) as string[]
  } catch {
    return []
  }
}

function writeUsedIds(ids: string[]) {
  if (!fs.existsSync(STATE_DIR)) {
    fs.mkdirSync(STATE_DIR, { recursive: true })
  }
  fs.writeFileSync(STATE_FILE, JSON.stringify(ids, null, 2), 'utf8')
}

export function getNextKeywordTarget(): KeywordTarget {
  const used = readUsedIds()
  const next = KEYWORD_TARGETS
    .filter((entry) => !used.includes(entry.id))
    .sort((a, b) => b.priority - a.priority)[0]

  if (next) return next

  // Queue exhausted — reset and start over from highest priority
  writeUsedIds([])
  return KEYWORD_TARGETS.sort((a, b) => b.priority - a.priority)[0]
}

export function markKeywordUsed(id: string) {
  const used = readUsedIds()
  if (!used.includes(id)) {
    writeUsedIds([...used, id])
  }
}

export function getTemplateForKeyword(target: KeywordTarget) {
  return BLOG_TEMPLATES.find((template) => template.id === target.templateId) || getRandomTemplate()
}

export function buildKeywordTitle(target: KeywordTarget): string {
  const template = getTemplateForKeyword(target)
  const topic = `${target.keyword} — ${target.topic}`
  return template.exampleTitle.replace('{topic}', topic)
}

/** Fallback when keyword queue is unavailable. */
export function getRandomBlogTopic() {
  const template = getRandomTemplate()
  return {
    template,
    topic: getRandomTopic(template.id),
    targetKeyword: undefined as string | undefined,
    targetTool: undefined as string | undefined,
    keywordId: undefined as string | undefined,
  }
}

// Backwards-compatible alias: some callers expect `markKeywordDone`
export function markKeywordDone(id: string) {
  return markKeywordUsed(id)
}
