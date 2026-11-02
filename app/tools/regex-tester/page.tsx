import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ToolUseCases } from '@/components/seo/ToolUseCases'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'
import RegexTesterClient from './regex-tester-client'

const tool = getToolEntry('regex-tester')!

export const metadata = generateMetadata({
  title: tool.title,
  description: tool.description,
  path: tool.path,
  image: '/og/regex-tester.png',
  keywords: tool.keywords,
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: tool.name,
  description: tool.description,
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/regex-tester.png',
  faqs: tool.faqs,
})

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 space-y-12">

        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silo-500 uppercase tracking-wider mb-4">
            <span>Free</span>
            <span>·</span>
            <span>Browser-Based</span>
            <span>·</span>
            <span>No Upload</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Online Regex Tester
          </h1>

          <p className="text-lg text-silo-400 leading-relaxed">
            Test regular expressions in real time, highlight matches, inspect
            capture groups, and debug regex patterns before using them in
            production code. Everything runs locally in your browser.
          </p>
        </div>

        <RegexTesterClient />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Test and debug regular expressions instantly
            </h2>

            <p className="text-silo-400 leading-relaxed mb-4">
              Writing regular expressions can be difficult when a pattern does
              not match the text you expect. Use this online regex tester to
              experiment with patterns and test them against real strings
              without installing another application.
            </p>

            <p className="text-silo-400 leading-relaxed">
              Enter a regex pattern and test data to quickly see matches,
              identify capture groups, and understand how your expression
              behaves.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Useful for developers and programmers
            </h2>

            <ul className="space-y-3 text-silo-400">
              <li>
                Testing email, URL, username, and phone number patterns
              </li>
              <li>
                Debugging complex regular expressions before deployment
              </li>
              <li>
                Checking capture groups and matched text
              </li>
              <li>
                Experimenting with regex flags and pattern variations
              </li>
              <li>
                Learning how regular expression syntax behaves
              </li>
              <li>
                Validating patterns for JavaScript and web development
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              What is a regular expression?
            </h2>

            <p className="text-silo-400 leading-relaxed mb-4">
              A regular expression, commonly called a regex or regexp, is a
              pattern used to search, match, validate, and manipulate text.
              Developers use regular expressions for tasks such as finding
              specific strings, validating input, extracting information, and
              replacing matching text.
            </p>

            <p className="text-silo-400 leading-relaxed">
              Because regex syntax can become difficult to read, testing a
              pattern against sample text is one of the easiest ways to
              understand whether it behaves as expected.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Why use an online regex tester?
            </h2>

            <div className="space-y-4 text-silo-400">

              <div>
                <h3 className="font-semibold text-white mb-1">
                  Instant feedback
                </h3>
                <p>
                  Test patterns against sample text and immediately see which
                  parts match.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-1">
                  Easier debugging
                </h3>
                <p>
                  Experiment with individual regex components instead of
                  repeatedly changing patterns inside your application.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-1">
                  No file uploads
                </h3>
                <p>
                  Your test strings can be processed directly in the browser
                  without uploading them to a remote server.
                </p>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Common regex testing use cases
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                Form validation
              </h3>
              <p className="text-sm text-silo-400">
                Test patterns for usernames, emails, phone numbers, passwords,
                and other form fields.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                Text extraction
              </h3>
              <p className="text-sm text-silo-400">
                Create patterns for extracting specific information from larger
                blocks of text.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                Find and replace
              </h3>
              <p className="text-sm text-silo-400">
                Test matching patterns before using them for automated text
                replacement.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                API development
              </h3>
              <p className="text-sm text-silo-400">
                Check validation patterns used when processing API requests and
                user input.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                JavaScript development
              </h3>
              <p className="text-sm text-silo-400">
                Experiment with regular expressions before adding them to
                JavaScript applications.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                Learning regex
              </h3>
              <p className="text-sm text-silo-400">
                Learn how regex operators, character classes, groups, and
                quantifiers affect matching behavior.
              </p>
            </div>

          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Frequently asked questions
          </h2>

          <div className="space-y-6">
            {tool.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-white mb-2">
                  {faq.question}
                </h3>

                <p className="text-silo-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ToolUseCases toolSlug="regex-tester" />

        <RelatedLinks toolSlug="regex-tester" />

      </div>
    </>
  )
}