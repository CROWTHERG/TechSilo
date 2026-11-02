import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, Wrench } from 'lucide-react'

import {
  generateBreadcrumbSchema,
  generateMetadata as generateSeoMetadata,
  generateWebPageSchema,
  serializeJsonLd,
} from '@/lib/seo'

import {
  getToolUseCase,
  getToolUseCaseTool,
  getAllToolUseCases,
} from '@/lib/seo/tool-use-cases'

import { RelatedLinks } from '@/components/seo/RelatedLinks'

interface PageProps {
  params: Promise<{
    tool: string
    slug: string
  }>
}

/**
 * Pre-generate all use-case pages at build time.
 * This gives Google crawlable, indexable URLs for every
 * tool/use-case combination defined in your SEO data.
 */
export async function generateStaticParams() {
  const useCases = getAllToolUseCases()

  return useCases.map((useCase) => ({
    tool: useCase.toolSlug,
    slug: useCase.slug,
  }))
}

/**
 * Dynamic SEO metadata for every use-case page.
 */
export async function generateMetadata({ params }: PageProps) {
  const { tool, slug } = await params

  const useCase = getToolUseCase(tool, slug)

  if (!useCase) {
    return {}
  }

  return generateSeoMetadata({
    title: useCase.title,
    description: useCase.description,
    path: useCase.path,
    keywords: useCase.keywords,
  })
}

/**
 * Use-case page.
 *
 * These pages are designed to target long-tail searches such as:
 *
 * - how to format JSON online
 * - free JSON formatter
 * - convert PNG to favicon
 * - test regex online
 * - explain code with AI
 *
 * depending on the individual use-case definition.
 */
export default async function ToolUseCasePage({
  params,
}: PageProps) {
  const { tool, slug } = await params

  const useCase = getToolUseCase(tool, slug)

  if (!useCase) {
    notFound()
  }

  const toolData = getToolUseCaseTool(useCase.toolSlug)

  if (!toolData) {
    notFound()
  }

  const pageUrl = `https://www.techsilo.world${useCase.path}`

  const jsonLd = serializeJsonLd(
    generateWebPageSchema({
      name: useCase.title,
      description: useCase.description,
      url: pageUrl,
    }),

    generateBreadcrumbSchema([
      {
        name: 'Home',
        url: '/',
      },
      {
        name: 'Tools',
        url: '/tools',
      },
      {
        name: toolData.name,
        url: `/tools/${toolData.slug}`,
      },
      {
        name: useCase.title,
        url: useCase.path,
      },
    ]),
  )

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />

      {/* Back to tool */}
      <Link
        href={`/tools/${toolData.slug}`}
        className="inline-flex items-center gap-2 text-sm text-silo-400 hover:text-white transition-colors mb-10 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to {toolData.name}
      </Link>

      {/* Main article */}
      <article>
        {/* Header */}
        <header className="mb-14">
          {/* Tool indicator */}
          <div className="inline-flex items-center gap-2 text-sm text-accent bg-accent/10 border border-accent/20 px-3 py-1.5 rounded-full mb-6">
            <Wrench className="w-4 h-4" />
            {toolData.name}
          </div>

          {/* SEO title / H1 */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            {useCase.title}
          </h1>

          {/* Intro / description */}
          <p className="text-xl md:text-2xl text-silo-400 leading-relaxed">
            {useCase.description}
          </p>
        </header>

        {/* Primary CTA */}
        <section className="glass rounded-2xl p-6 md:p-8 mb-16 border border-white/5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">
                Ready to try it?
              </h2>

              <p className="text-silo-400 text-sm leading-relaxed max-w-xl">
                Use the free {toolData.name} directly in your browser.
                No complicated setup required.
              </p>
            </div>

            <Link
              href={`/tools/${toolData.slug}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Use {toolData.name}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Article content */}
        <div className="space-y-14">
          {useCase.sections.map((section, index) => (
            <section
              key={`${section.heading}-${index}`}
              aria-labelledby={`section-${index}`}
            >
              <h2
                id={`section-${index}`}
                className="text-2xl md:text-3xl font-bold mb-5"
              >
                {section.heading}
              </h2>

              <div className="space-y-5 text-silo-400 leading-8">
                {section.content.map((paragraph, paragraphIndex) => (
                  <p key={`${paragraphIndex}-${paragraph.slice(0, 30)}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Why use this tool */}
        <section className="mt-20 pt-12 border-t border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Why use {toolData.name}?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 glass rounded-xl p-5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />

              <div>
                <h3 className="font-semibold mb-1">
                  Free to use
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  Get the job done directly in your browser without
                  unnecessary setup.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 glass rounded-xl p-5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />

              <div>
                <h3 className="font-semibold mb-1">
                  Built for real work
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  TechSilo tools are designed around practical developer
                  and web workflows.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 glass rounded-xl p-5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />

              <div>
                <h3 className="font-semibold mb-1">
                  Fast in your browser
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  No unnecessary downloads or complicated installation
                  process.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 glass rounded-xl p-5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />

              <div>
                <h3 className="font-semibold mb-1">
                  Simple interface
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  Focus on the task instead of navigating through
                  unnecessary features.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Strong final CTA */}
        <section className="mt-20">
          <div className="rounded-2xl bg-accent/10 border border-accent/20 p-8 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Try {toolData.name} online
            </h2>

            <p className="text-silo-400 max-w-2xl mx-auto mb-7 leading-relaxed">
              Skip the complicated setup and get started with TechSilo's
              {` ${toolData.name}`} directly in your browser.
            </p>

            <Link
              href={`/tools/${toolData.slug}`}
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
            >
              Open {toolData.name}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Related content */}
        <section className="mt-20">
          <RelatedLinks toolSlug={toolData.slug} />
        </section>

        <section className="mt-16">
          <RelatedLinks blogTags={[toolData.slug]} />
        </section>

        {/* Breadcrumb-style navigation for users */}
        <nav
          aria-label="Breadcrumb"
          className="mt-16 pt-8 border-t border-white/10"
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm text-silo-500">
            <li>
              <Link
                href="/"
                className="hover:text-white transition-colors"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link
                href="/tools"
                className="hover:text-white transition-colors"
              >
                Tools
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link
                href={`/tools/${toolData.slug}`}
                className="hover:text-white transition-colors"
              >
                {toolData.name}
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li className="text-silo-400">
              {useCase.title}
            </li>
          </ol>
        </nav>
      </article>
    </main>
  )
}