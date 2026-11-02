import Link from 'next/link'
import {
  ArrowRight,
  Zap,
  Wrench,
  Newspaper,
  Shield,
  Gauge,
  Code2,
  Braces,
  TestTube2,
  ImageIcon,
} from 'lucide-react'

import { NewsletterSignup } from '@/components/shared/NewsletterSignup'

import {
  generateBreadcrumbSchema,
  generateMetadata as generateSeoMetadata,
  generateWebPageSchema,
  serializeJsonLd,
} from '@/lib/seo'

export const metadata = generateSeoMetadata({
  title: 'Free Developer Tools & Tech Insights',
  description:
    'Free online developer tools for formatting JSON, testing regex, explaining code, converting files, creating favicons, and more. Plus practical tech insights for developers and builders.',
  path: '/',
  image: '/og/homepage.png',
  keywords: [
    'free developer tools',
    'developer tools online',
    'online developer tools',
    'free coding tools',
    'programming tools',
    'web developer tools',
    'developer utilities',
    'JSON formatter',
    'regex tester',
    'favicon converter',
    'AI code explainer',
    'file converter',
    'tech news',
    'developer news',
  ],
})

const jsonLd = serializeJsonLd(
  generateWebPageSchema({
    name: 'TechSilo — Free Developer Tools & Tech Insights',
    description:
      'Free online developer tools for formatting JSON, testing regex, explaining code, converting files, creating favicons, and more. Plus practical tech insights for developers and builders.',
    url: 'https://www.techsilo.world/',
  }),
  generateBreadcrumbSchema([
    {
      name: 'Home',
      url: '/',
    },
  ]),
)

const tools = [
  {
    icon: Code2,
    title: 'JSON Formatter',
    desc: 'Format, validate, and beautify JSON online. Quickly turn messy JSON into readable, properly formatted data.',
    href: '/tools/json-formatter',
    tag: 'Most Used',
  },
  {
    icon: ImageIcon,
    title: 'Favicon Converter',
    desc: 'Convert images into favicon sizes and formats for websites, browsers, Apple devices, and modern web apps.',
    href: '/tools/favicon-converter',
    tag: 'New',
  },
  {
    icon: Zap,
    title: 'AI Code Explainer',
    desc: 'Paste unfamiliar or complicated code and get a clear explanation of what it does, how it works, and why.',
    href: '/tools/ai-code-explainer',
    tag: 'Explore',
  },
  {
    icon: Wrench,
    title: 'File Converter',
    desc: 'Convert common files directly in your browser with a simple workflow designed around speed and privacy.',
    href: '/tools/file-converter',
    tag: 'Explore',
  },
  {
    icon: TestTube2,
    title: 'Regex Tester',
    desc: 'Test regular expressions in real time, inspect matches, and debug patterns without installing another application.',
    href: '/tools/regex-tester',
    tag: 'Explore',
  },
  {
    icon: Braces,
    title: 'More Developer Tools',
    desc: 'More free online coding and developer utilities are being added as new problems are worth solving.',
    href: '/tools',
    tag: 'Explore',
  },
]

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 md:pt-32 md:pb-40">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-5">
              Free Developer Tools &amp; Tech Insights
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              Free developer tools that actually work.{' '}
              <span className="text-gradient">
                Tech news you actually read.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 dark:text-silo-400 leading-relaxed mb-10 max-w-3xl">
              TechSilo is a collection of fast, practical online developer
              tools for programmers and builders. Format JSON, test regular
              expressions, explain code, convert files, create favicons, and
              more — alongside straightforward technology insights without
              the usual buzzwords.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/tools"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-4 rounded-xl transition-colors"
              >
                Explore free developer tools
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white dark:border-white/10 font-semibold px-8 py-4 rounded-xl transition-colors"
              >
                Read tech insights
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Tools Section */}
      <section className="py-24" aria-labelledby="developer-tools-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">
                Online tools for developers
              </p>

              <h2
                id="developer-tools-heading"
                className="text-3xl md:text-4xl font-bold mb-3"
              >
                Free Developer Tools
              </h2>

              <p className="text-gray-600 dark:text-silo-400 max-w-2xl">
                Useful browser-based utilities for developers, programmers,
                designers, and anyone who works with code and technical data.
              </p>
            </div>

            <Link
              href="/tools"
              className="hidden sm:inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors"
            >
              View all tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="group glass rounded-xl p-6 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 text-accent">
                    <tool.icon className="w-5 h-5" />
                  </div>

                  <span className="text-xs font-medium text-gray-500 dark:text-silo-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-full">
                    {tool.tag}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {tool.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-silo-400 leading-relaxed">
                  {tool.desc}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-accent font-medium"
            >
              View all developer tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What You Can Do */}
      <section
        className="py-24 border-t border-gray-100 dark:border-white/5"
        aria-labelledby="what-you-can-do-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">
              Built for everyday development
            </p>

            <h2
              id="what-you-can-do-heading"
              className="text-3xl md:text-4xl font-bold mb-5"
            >
              Get development work done faster
            </h2>

            <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
              Whether you are debugging code, working with structured data,
              preparing website assets, or experimenting with a new project,
              TechSilo gives you simple tools for common development tasks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-accent" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Work with code and data
              </h3>

              <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
                Format JSON, test regular expressions, understand unfamiliar
                code, and use practical utilities without installing another
                desktop application.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6">
                <Gauge className="w-6 h-6 text-amber-400" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Fast and straightforward
              </h3>

              <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
                TechSilo focuses on useful tools with simple interfaces,
                minimal distractions, and workflows that get you from input
                to result quickly.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-emerald-400" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Privacy-focused utilities
              </h3>

              <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
                Where a tool can work directly in your browser, TechSilo aims
                to keep processing on your device instead of unnecessarily
                sending your files or data to a server.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content / Developer Tools Explanation */}
      <section
        className="py-24"
        aria-labelledby="developer-utilities-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="glass rounded-2xl p-8 md:p-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">
              Developer utilities
            </p>

            <h2
              id="developer-utilities-heading"
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Online coding tools for developers and builders
            </h2>

            <div className="space-y-5 text-gray-600 dark:text-silo-400 leading-relaxed">
              <p>
                Developers regularly need small tools for tasks that are too
                specific for a full application but too useful to do
                manually. A JSON formatter can make an API response readable.
                A regex tester can help debug a pattern. A favicon converter
                can prepare website icons for different platforms.
              </p>

              <p>
                TechSilo brings these everyday developer utilities together in
                one place. The goal is to make common programming and web
                development tasks quicker without forcing you through
                complicated interfaces, unnecessary downloads, or distracting
                sign-up flows.
              </p>

              <p>
                Alongside the tools, TechSilo publishes practical technology
                articles covering software, programming, development tools,
                artificial intelligence, and the technologies people actually
                use to build things.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/tools"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Browse all tools
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 border border-gray-200 dark:border-white/10 font-semibold px-6 py-3 rounded-xl transition-colors hover:bg-gray-100 dark:hover:bg-white/5"
              >
                Explore tech articles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why TechSilo Exists */}
      <section
        className="py-24 border-t border-gray-100 dark:border-white/5"
        aria-labelledby="why-techsilo-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2
              id="why-techsilo-heading"
              className="text-3xl font-bold mb-4"
            >
              Why TechSilo exists
            </h2>

            <p className="text-gray-600 dark:text-silo-400">
              I could give you a mission statement about "empowering
              developers," but honestly? I just wanted better tools and a
              better way to cut through the technology hype.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-red-400" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Privacy comes first
              </h3>

              <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
                When a utility can perform its work in the browser, there is
                no reason to make the process more complicated than necessary.
                TechSilo focuses on browser-based processing where practical
                and avoids turning simple tools into data-harvesting products.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6">
                <Gauge className="w-6 h-6 text-amber-400" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Fast because it is simple
              </h3>

              <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
                No unnecessary complexity between you and the task you came to
                complete. The focus is on useful interfaces, fast loading, and
                tools that do what they say.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6">
                <Newspaper className="w-6 h-6 text-emerald-400" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Technology with a point of view
              </h3>

              <p className="text-gray-600 dark:text-silo-400 leading-relaxed">
                TechSilo also publishes practical technology writing about
                development, software, AI, and the tools shaping the modern
                web — with an emphasis on useful information rather than
                empty hype.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <NewsletterSignup />
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-24 border-t border-gray-100 dark:border-white/5"
        aria-labelledby="final-cta-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2
            id="final-cta-heading"
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Build, test, convert, and keep learning
          </h2>

          <p className="text-gray-600 dark:text-silo-400 text-lg mb-10 max-w-2xl mx-auto">
            Start with a free developer tool, explore the latest technology
            articles, or follow along as new utilities are built and added to
            TechSilo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tools"
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              Start using the tools
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://twitter.com/crowther_pluto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white dark:border-white/10 font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              Follow the build
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}