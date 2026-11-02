import type { FAQItem } from '@/lib/seo'

export interface ToolEntry {
  slug: string
  name: string
  title: string
  description: string
  path: string
  keywords: string[]
  relatedTools: string[]
  faqs: FAQItem[]
}

export const TOOL_REGISTRY: Record<string, ToolEntry> = {
  'json-formatter': {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    title: 'Free JSON Formatter & Validator — Pretty Print JSON Online',
    description: 'The fastest free JSON formatter and validator for developers. Pretty-print API responses, fix broken JSON syntax, and validate JSON without uploading your data.',
    path: '/tools/json-formatter',
    keywords: ['json formatter', 'json validator', 'pretty print json', 'online json formatter'],
    relatedTools: ['regex-tester', 'ai-code-explainer', 'file-converter'],
    faqs: [
      {
        question: 'Is this really free? What\'s the catch?',
        answer: 'No catch. It processes in your browser so hosting cost is minimal. TechSilo is supported by the newsletter and honest tool recommendations.',
      },
      {
        question: 'Can I use this for large JSON files?',
        answer: 'Tested up to 50MB without issues. Your browser memory is the only limit.',
      },
      {
        question: 'Does it save my JSON?',
        answer: 'No. Refresh the page and it is gone. Nothing is stored on a server.',
      },
      {
        question: 'Can I download the formatted result?',
        answer: 'Yes — one click download as a .json file or copy to clipboard.',
      },
    ],
  },
  'favicon-converter': {
    slug: 'favicon-converter',
    name: 'Favicon Converter',
    title: 'Free Favicon Generator & Converter — PNG to ICO, All Sizes',
    description: 'Generate the full favicon package in one click. PNG to ICO, Apple touch icons, PWA assets, and browser-ready favicon markup — all in your browser with no upload.',
    path: '/tools/favicon-converter',
    keywords: ['favicon generator', 'favicon converter', 'png to ico', 'favicon sizes'],
    relatedTools: ['color-tools', 'file-converter', 'json-formatter'],
    faqs: [
      {
        question: 'Do I really need all these sizes?',
        answer: 'You could use a single 32x32 PNG, but missing Apple touch or PWA sizes makes your site look broken on home screens.',
      },
      {
        question: 'What image should I upload?',
        answer: 'A square PNG at least 512x512 pixels. Simple logos work best at 16x16.',
      },
      {
        question: 'Is the ICO file actually necessary in 2026?',
        answer: 'Yes for legacy browsers and some enterprise software. It is a small file that prevents edge-case favicon failures.',
      },
      {
        question: 'Where do I put these files?',
        answer: 'Place them in your public folder root. The generated HTML assumes paths like /favicon.ico.',
      },
    ],
  },
  'ai-code-explainer': {
    slug: 'ai-code-explainer',
    name: 'AI Code Explainer',
    title: 'Free AI Code Explainer — Understand Any Code Instantly',
    description: 'Paste any code snippet and get a plain-English breakdown with bug warnings, logic explanation, and improvement suggestions.',
    path: '/tools/ai-code-explainer',
    keywords: ['code explainer', 'ai code explainer', 'explain my code', 'code review ai'],
    relatedTools: ['regex-tester', 'json-formatter', 'ai-proofreader'],
    faqs: [
      {
        question: 'Is my code stored somewhere?',
        answer: 'No. Code is sent to the AI API for explanation and not logged or stored by TechSilo.',
      },
      {
        question: 'What languages work?',
        answer: 'JavaScript, Python, Java, C++, Go, Rust, Ruby, PHP, SQL, shell scripts, and most other languages.',
      },
      {
        question: 'Can it explain obfuscated or minified code?',
        answer: 'Yes, but explanations are clearer with readable source code and meaningful variable names.',
      },
      {
        question: 'Is it always right?',
        answer: 'No. AI can miss bugs or misinterpret intent. Use it as a starting point, not final authority.',
      },
    ],
  },
  'ai-proofreader': {
    slug: 'ai-proofreader',
    name: 'AI Proofreader',
    title: 'Free AI Proofreader — Grammar, Style, and Tone Fixes',
    description: 'Proofread documents, clean up grammar, and humanize text instantly with AI-driven editing. No signup and no tracking.',
    path: '/tools/ai-proofreader',
    keywords: ['ai proofreader', 'grammar checker', 'humanize text', 'online proofreading'],
    relatedTools: ['ai-code-explainer', 'file-converter', 'json-formatter'],
    faqs: [
      {
        question: 'Is my text stored or used for training?',
        answer: 'No. Text is processed for proofreading and not saved by TechSilo.',
      },
      {
        question: 'Can it humanize AI-generated writing?',
        answer: 'Yes. It can tighten tone, fix grammar, and make copy sound more natural.',
      },
      {
        question: 'Does it work for long documents?',
        answer: 'Best for paragraphs and short articles. Very long documents may need to be split into sections.',
      },
      {
        question: 'Do I need an account?',
        answer: 'No signup required. Paste text and proofread immediately.',
      },
    ],
  },
  'music-link-downloader': {
    slug: 'music-link-downloader',
    name: 'Music Downloader',
    title: 'Spotify & Apple Music Downloader — MP3 Extractor',
    description: 'Paste a Spotify or Apple Music link and download the track as an MP3 with a clean filename.',
    path: '/tools/music-link-downloader',
    keywords: ['spotify downloader', 'apple music downloader', 'spotify to mp3', 'mp3 downloader'],
    relatedTools: ['file-converter', 'json-formatter', 'regex-tester'],
    faqs: [
      {
        question: 'Is instant mode always instant?',
        answer: 'Instant mode serves cached links quickly. The first download of a new track may take longer to extract.',
      },
      {
        question: 'Which links are supported?',
        answer: 'Spotify track links and Apple Music track links, including share URLs.',
      },
      {
        question: 'What do I get after downloading?',
        answer: 'A downloadable MP3 file named after the extracted track title.',
      },
    ],
  },
  'file-converter': {
    slug: 'file-converter',
    name: 'File Converter',
    title: 'Free File Converter Online — Images, Docs, No Upload',
    description: 'Convert files in your browser. No upload to servers, no signup, no ads. Privacy-first file conversion.',
    path: '/tools/file-converter',
    keywords: ['free file converter', 'online file converter', 'browser file conversion', 'image converter'],
    relatedTools: ['favicon-converter', 'json-formatter', 'color-tools'],
    faqs: [
      {
        question: 'Is there a file size limit?',
        answer: 'Browser memory is the practical limit. Most conversions handle 50MB or more fine.',
      },
      {
        question: 'Why no video or audio support?',
        answer: 'Video conversion libraries are heavy for a fast page load. Use a desktop tool for large media files.',
      },
      {
        question: 'Can I convert multiple files at once?',
        answer: 'Yes. Drop multiple files or a folder and download results individually or as a ZIP.',
      },
      {
        question: 'What about quality loss?',
        answer: 'Re-encoding between lossy formats can reduce quality. PNG and WebP conversions stay high quality.',
      },
    ],
  },
  'regex-tester': {
    slug: 'regex-tester',
    name: 'Regex Tester',
    title: 'Regex Tester — Real-Time Pattern Matching and Debugging',
    description: 'Validate regular expressions instantly, highlight matches, and debug regex groups in real time.',
    path: '/tools/regex-tester',
    keywords: ['regex tester', 'regular expression tester', 'regex debugger', 'pattern matching'],
    relatedTools: ['json-formatter', 'ai-code-explainer', 'color-tools'],
    faqs: [
      {
        question: 'Does this support JavaScript regex syntax?',
        answer: 'Yes. Patterns use JavaScript regular expression syntax with real-time match highlighting.',
      },
      {
        question: 'Can I test replace operations?',
        answer: 'You can preview matches and groups. Use the pattern to debug before pasting into your code.',
      },
      {
        question: 'Is my test data sent to a server?',
        answer: 'No. All pattern matching runs locally in your browser.',
      },
      {
        question: 'Why use this instead of regex101?',
        answer: 'It is fast, free, privacy-first, and integrated with other TechSilo developer tools.',
      },
    ],
  },
  'color-tools': {
    slug: 'color-tools',
    name: 'Color Palette Generator',
    title: 'Color Palette Generator — Accessible HEX, RGB, and HSL Swatches',
    description: 'Generate polished color palettes with accessible contrast, lock favorite shades, and copy HEX values instantly.',
    path: '/tools/color-tools',
    keywords: ['color palette generator', 'hex color tool', 'rgb hsl converter', 'accessible colors'],
    relatedTools: ['favicon-converter', 'file-converter', 'regex-tester'],
    faqs: [
      {
        question: 'Does it check color contrast for accessibility?',
        answer: 'Yes. Palettes include contrast guidance so text and background combinations stay readable.',
      },
      {
        question: 'Can I lock colors I like?',
        answer: 'Yes. Lock individual swatches while regenerating the rest of the palette.',
      },
      {
        question: 'What formats can I copy?',
        answer: 'HEX, RGB, and HSL values are available for each swatch.',
      },
      {
        question: 'Is this good for design systems?',
        answer: 'Yes. Generate a base palette quickly and copy values into CSS or Tailwind config.',
      },
    ],
  },
}

export function getToolEntry(slug: string): ToolEntry | undefined {
  return TOOL_REGISTRY[slug]
}

export function getAllToolEntries(): ToolEntry[] {
  return Object.values(TOOL_REGISTRY)
}

export function getRelatedTools(slug: string): ToolEntry[] {
  const entry = TOOL_REGISTRY[slug]
  if (!entry) return []
  return entry.relatedTools
    .map((relatedSlug) => TOOL_REGISTRY[relatedSlug])
    .filter(Boolean)
}

const TAG_TO_TOOLS: Record<string, string[]> = {
  tutorial: ['json-formatter', 'regex-tester', 'ai-code-explainer'],
  'tool-review': ['ai-code-explainer', 'ai-proofreader', 'file-converter'],
  'deep-dive': ['regex-tester', 'json-formatter', 'ai-code-explainer'],
  resources: ['color-tools', 'favicon-converter', 'file-converter'],
  news: ['ai-code-explainer', 'ai-proofreader'],
  opinion: ['ai-proofreader', 'json-formatter'],
  rant: ['ai-proofreader', 'regex-tester'],
  roundup: ['color-tools', 'file-converter', 'favicon-converter'],
  'how-to': ['json-formatter', 'regex-tester', 'file-converter'],
}

export function getRelatedToolsForBlog(tags: string[]): ToolEntry[] {
  const slugs = new Set<string>()
  for (const tag of tags) {
    for (const toolSlug of TAG_TO_TOOLS[tag] || []) {
      slugs.add(toolSlug)
    }
  }
  return Array.from(slugs)
    .slice(0, 3)
    .map((slug) => TOOL_REGISTRY[slug])
    .filter(Boolean)
}
