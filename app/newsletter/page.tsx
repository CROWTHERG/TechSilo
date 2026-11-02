import { NewsletterSignup } from '@/components/shared/NewsletterSignup'
import {
  generateMetadata,
  generateFAQSchema,
  generateWebPageSchema,
  serializeJsonLd,
} from '@/lib/seo'

import {
  Check,
  X,
  Mail,
  Sparkles,
  Shield,
  Wrench,
  Newspaper,
  ArrowRight,
} from 'lucide-react'

import Link from 'next/link'

export const metadata = generateMetadata({
  title: 'Developer Newsletter — Daily Tech, Tools & Honest Insights',
  description:
    'Subscribe to the TechSilo developer newsletter for useful developer tools, technology news, software engineering insights, AI updates, and honest opinions. No hype, no spam.',
  path: '/newsletter',
  image: '/og/newsletter.png',
  keywords: [
    'developer newsletter',
    'developer newsletter free',
    'daily developer newsletter',
    'tech newsletter',
    'technology newsletter',
    'software engineering newsletter',
    'programming newsletter',
    'developer tools newsletter',
    'AI newsletter for developers',
    'web development newsletter',
    'coding newsletter',
    'tech news newsletter',
  ],
})

const faqs = [
  {
    q: 'How often do you send the newsletter?',
    a: 'TechSilo sends one email each morning with useful technology updates, developer tools, interesting links, and practical opinions. The goal is to give you something worth reading without filling your inbox.',
  },
  {
    q: 'What is included in the TechSilo newsletter?',
    a: 'Each edition focuses on useful technology and software topics. You may find a developer tool worth trying, an important technology story, a useful resource, an interesting development in AI or software engineering, and an honest take on what is actually worth your attention.',
  },
  {
    q: 'Is the TechSilo newsletter free?',
    a: 'Yes. The TechSilo newsletter is free to subscribe to. There is no paid subscription required to receive the regular newsletter.',
  },
  {
    q: 'Who is the newsletter for?',
    a: 'The newsletter is primarily for developers, programmers, software engineers, web developers, technical creators, and people who enjoy practical technology news and useful online tools.',
  },
  {
    q: 'Do you track newsletter opens?',
    a: 'TechSilo aims to keep the newsletter privacy-friendly and does not intentionally use tracking pixels to spy on whether individual subscribers open an email.',
  },
  {
    q: 'Can I unsubscribe?',
    a: 'Yes. Every newsletter email includes an unsubscribe option. You can leave at any time without contacting support or completing a survey.',
  },
]

const jsonLd = serializeJsonLd(
  generateWebPageSchema({
    name: 'TechSilo Developer Newsletter',
    description:
      'A free developer newsletter covering useful tools, technology news, software engineering, AI, web development, and practical tech insights.',
    url: 'https://www.techsilo.world/newsletter',
  }),

  generateFAQSchema(
    faqs.map(({ q, a }) => ({
      question: q,
      answer: a,
    })),
  ),
)

export default function NewsletterPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />

      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent mb-5">
          <Mail className="w-4 h-4" />
          TechSilo Newsletter
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white tracking-tight leading-tight">
          The Developer Newsletter
          <span className="block text-gradient">
            Worth Opening
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 dark:text-silo-400 leading-relaxed max-w-2xl mx-auto">
          One useful email every morning. Developer tools,
          technology news, software engineering insights, AI,
          and honest opinions about what is actually worth your
          attention.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-7">
          <span className="text-xs text-silo-500 bg-silo-800/50 px-3 py-1.5 rounded-full">
            Free to subscribe
          </span>

          <span className="text-xs text-silo-500 bg-silo-800/50 px-3 py-1.5 rounded-full">
            Developer-focused
          </span>

          <span className="text-xs text-silo-500 bg-silo-800/50 px-3 py-1.5 rounded-full">
            No hype
          </span>
        </div>
      </header>

      {/* Signup */}
      <section
        aria-label="Subscribe to the TechSilo newsletter"
        className="max-w-2xl mx-auto"
      >
        <NewsletterSignup />
      </section>

      {/* Benefits */}
      <section
        aria-labelledby="newsletter-benefits"
        className="mt-20"
      >
        <div className="text-center mb-10">
          <h2
            id="newsletter-benefits"
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3"
          >
            Why subscribe?
          </h2>

          <p className="text-gray-600 dark:text-silo-400 max-w-2xl mx-auto">
            Less noise. More useful technology information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Curated */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 mb-4">
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </div>

            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
              Curated, not aggregated
            </h3>

            <p className="text-sm text-gray-500 dark:text-silo-400 leading-relaxed">
              Useful tools, resources, stories, and technology
              developments are selected for people who actually
              build things.
            </p>
          </div>

          {/* Privacy */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-500/10 mb-4">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>

            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
              Privacy-friendly
            </h3>

            <p className="text-sm text-gray-500 dark:text-silo-400 leading-relaxed">
              No intentional tracking pixels or unnecessary
              surveillance. The goal is useful email, not
              collecting more data about you.
            </p>
          </div>

          {/* Unsubscribe */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 mb-4">
              <X className="w-6 h-6 text-amber-400" />
            </div>

            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
              Leave whenever you want
            </h3>

            <p className="text-sm text-gray-500 dark:text-silo-400 leading-relaxed">
              Every email includes an unsubscribe option. No
              guilt trips, complicated forms, or unnecessary
              questions.
            </p>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section
        aria-labelledby="newsletter-topics"
        className="mt-20"
      >
        <div className="text-center mb-10">
          <h2
            id="newsletter-topics"
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3"
          >
            What you'll find inside
          </h2>

          <p className="text-gray-600 dark:text-silo-400 max-w-2xl mx-auto">
            Practical technology information without the usual
            marketing noise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Developer Tools */}
          <Link
            href="/tools"
            className="group glass rounded-xl p-6 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
              <Wrench className="w-5 h-5 text-accent" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
              Developer Tools
            </h3>

            <p className="text-sm text-gray-500 dark:text-silo-400 leading-relaxed mb-4">
              Useful online tools, utilities, libraries, and
              resources that can make development easier.
            </p>

            <span className="inline-flex items-center gap-2 text-sm text-accent">
              Explore tools
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {/* Tech News */}
          <Link
            href="/blog"
            className="group glass rounded-xl p-6 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-5">
              <Newspaper className="w-5 h-5 text-blue-400" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
              Technology &amp; Software
            </h3>

            <p className="text-sm text-gray-500 dark:text-silo-400 leading-relaxed mb-4">
              Developer news, software engineering, web
              development, AI, infrastructure, and practical
              technology analysis.
            </p>

            <span className="inline-flex items-center gap-2 text-sm text-accent">
              Read the blog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {/* Opinions */}
          <div className="glass rounded-xl p-6">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Honest Opinions
            </h3>

            <p className="text-sm text-gray-500 dark:text-silo-400 leading-relaxed">
              Straightforward opinions about tools, trends,
              products, and technologies without pretending
              everything is revolutionary.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="newsletter-faq"
        className="mt-20"
      >
        <div className="text-center mb-10">
          <h2
            id="newsletter-faq"
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white"
          >
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group glass rounded-xl p-6"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-gray-900 dark:text-white">
                <span>{faq.q}</span>

                <span className="text-silo-500 group-open:rotate-45 transition-transform text-xl leading-none">
                  +
                </span>
              </summary>

              <p className="text-sm text-gray-600 dark:text-silo-400 leading-relaxed mt-4 max-w-3xl">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-20 text-center">
        <div className="glass rounded-2xl p-8 md:p-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mb-5">
            <Mail className="w-6 h-6 text-accent" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Your inbox could use one useful email
          </h2>

          <p className="text-gray-600 dark:text-silo-400 max-w-xl mx-auto mb-7">
            Join TechSilo for practical developer resources,
            technology insights, and useful tools without the
            usual newsletter noise.
          </p>

          <div className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-silo-400 bg-gray-100 dark:bg-silo-800/50 px-5 py-3 rounded-full">
            <Check className="w-4 h-4 text-emerald-400" />
            Free to subscribe
          </div>
        </div>
      </section>
    </main>
  )
}