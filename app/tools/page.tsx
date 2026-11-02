import Link from 'next/link'
import { ArrowRight, Code2, Wrench, Zap, Gauge, Shield, Newspaper, FileText, Palette, Music } from 'lucide-react'
import { generateBreadcrumbSchema, generateMetadata, generateWebPageSchema, serializeJsonLd } from '@/lib/seo'
import { getAllToolUseCases } from '@/lib/seo/tool-use-cases'

export const metadata = generateMetadata({
  title: 'Free Developer Tools — JSON Formatter, AI Proofreader, Music Downloader',
  description: 'A privacy-first toolkit for developers: JSON formatting, code explanation, proofreading, file conversion, music link downloads, and more. No signup, no ads, no tracking.',
  path: '/tools',
  image: '/og/tools.png',
  keywords: ['free developer tools', 'online dev utilities', 'json formatter', 'ai proofreader', 'music downloader', 'file converter', 'favicon generator', 'regex tester'],
})

const featuredUseCases = getAllToolUseCases().slice(0, 3)

const jsonLd = serializeJsonLd(
  generateWebPageSchema({
    name: 'TechSilo Tools',
    description: 'A privacy-first toolkit for developers: JSON formatting, code explanation, proofreading, file conversion, music link downloads, and more. No signup, no ads, no tracking.',
    url: 'https://www.techsilo.world/tools',
  }),
  generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
  ]),
)

const tools = [
  {
    slug: 'json-formatter',
    title: 'JSON Formatter',
    description: 'Paste ugly JSON. Get pretty JSON. Works offline in your browser. No server upload, no sketchy data collection.',
    icon: Code2,
    status: 'live',
    keywords: ['json formatter', 'json validator', 'pretty print json', 'online json tool'],
  },
  {
    slug: 'favicon-converter',
    title: 'Favicon Converter',
    description: 'Drop a PNG. Get every favicon size Apple, Google, and Microsoft demand. Because who memorizes 180x180 vs 32x32?',
    icon: Wrench,
    status: 'live',
    keywords: ['favicon generator', 'favicon converter', 'png to ico', 'favicon maker'],
  },
  {
    slug: 'ai-code-explainer',
    title: 'AI Code Explainer',
    description: 'Paste spaghetti code. Get a human explanation. Understands context, not just pattern matching. Powered by fast AI.',
    icon: Zap,
    status: 'live',
    keywords: ['explain my code', 'code explainer ai', 'what does this code do', 'ai code analysis'],
  },
  {
    slug: 'ai-proofreader',
    title: 'AI Proofreader',
    description: 'Fix spelling, clean up syntax mutations, and perfect tone in seconds. High-fidelity grammar and stylistic checks powered by fast contextual AI.',
    icon: Newspaper,
    status: 'live',
    keywords: ['ai proofreader', 'grammar checker ai', 'clean up text copy', 'ai text editor'],
  },
  {
    slug: 'music-link-downloader',
    title: 'Music Downloader',
    description: 'Paste Spotify or Apple Music URLs to instantly extract high-fidelity track assets. Zero quality degradation, pre-packaged media tags.',
    icon: Music,
    status: 'live',
    keywords: ['spotify downloader', 'apple music downloader', 'download music online', 'extract audio track'],
  },
  {
    slug: 'file-converter',
    title: 'File Converter',
    description: 'Images, documents, whatever. Converts entirely in your browser. Your files never touch our servers. Privacy by default.',
    icon: FileText,
    status: 'live',
    keywords: ['free file converter', 'online file converter', 'browser file conversion'],
  },
  {
    slug: 'regex-tester',
    title: 'Regex Tester',
    description: 'Test patterns in real-time. Includes a cheat sheet because let\'s be honest, lookahead assertions are black magic.',
    icon: Shield,
    status: 'live',
    keywords: ['regex tester', 'regex debugger', 'test regular expression', 'regex online'],
  },
  {
    slug: 'color-tools',
    title: 'Color Palette Generator',
    description: 'Generate accessible color palettes, convert between HEX, RGB, HSL. For people who know design matters but hate picking colors.',
    icon: Palette,
    status: 'live',
    keywords: ['color palette generator', 'hex to rgb', 'accessible colors', 'color converter'],
  },
]

export default function ToolsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Tools that don't suck
        </h1>
        <p className="text-lg text-silo-400 leading-relaxed">
          Every tool here was built because I needed it and everything else was either 
          bloated, slow, or harvesting my data. They run in your browser where possible. 
          No accounts. No "premium tiers" for basic functionality. Just tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      <section className="mt-20">
        <div className="max-w-3xl mb-8">
          <h2 className="text-3xl font-bold">SEO-focused guides for tool workflows</h2>
          <p className="text-silo-400 mt-3">
            Practical use cases that match real search intent and help developers solve a problem with a tool, not just use the tool.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredUseCases.map((useCase) => (
            <Link
              key={useCase.path}
              href={useCase.path}
              className="group glass rounded-xl p-6 hover:bg-white/10 transition-colors"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">Use case</p>
              <h3 className="text-lg font-semibold mb-3 text-white group-hover:text-accent transition-colors">
                {useCase.title}
              </h3>
              <p className="text-sm text-silo-400 line-clamp-3">{useCase.description}</p>
              <span className="inline-flex items-center gap-1 text-xs text-accent mt-5">
                Read guide <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-20 glass rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Need something else?</h2>
        <p className="text-silo-400 mb-6 max-w-lg mx-auto">
          If a tool is annoying you enough that you'd pay for a better version, 
          tell me about it. I build what I personally need, and chances are you're not alone.
        </p>
        <a 
          href="mailto:hello@techsilo.world?subject=Tool Request" 
          className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors"
        >
          Request a tool <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  )
}

function ToolCard({ tool }: { tool: typeof tools[0] }) {
  const isLive = tool.status === 'live'
  const Icon = tool.icon

  if (!isLive) {
    return (
      <div className="glass rounded-xl p-6 opacity-50 cursor-not-allowed">
        <div className="flex items-start justify-between mb-4">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-silo-700 text-silo-500">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-silo-600 bg-silo-800 px-2 py-1 rounded-full">
            Explore
          </span>
        </div>
        <h3 className="text-lg font-semibold mb-2 text-silo-500">{tool.title}</h3>
        <p className="text-sm text-silo-600 leading-relaxed">{tool.description}</p>
      </div>
    )
  }

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group glass rounded-xl p-6 hover:bg-white/10 transition-all hover:scale-[1.02]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 text-accent group-hover:bg-accent/20 transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium text-silo-500 bg-white/5 px-2 py-1 rounded-full">
          Free
        </span>
      </div>
      <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
        {tool.title}
      </h3>
      <p className="text-sm text-silo-400 leading-relaxed mb-4">
        {tool.description}
      </p>
      <div className="flex items-center gap-2 text-xs text-silo-500">
        <span className="bg-silo-800 px-2 py-1 rounded">No signup</span>
        <span className="bg-silo-800 px-2 py-1 rounded">No ads</span>
      </div>
    </Link>
  )
}