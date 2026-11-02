import { JsonFormatter } from '@/components/tools/JsonFormatter'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ToolUseCases } from '@/components/seo/ToolUseCases'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'

const tool = getToolEntry('json-formatter')!

export const metadata = generateMetadata({
  title: tool.title,
  description: tool.description,
  path: tool.path,
  image: '/og/json-formatter.png',
  keywords: [
    ...tool.keywords,
    'JSON formatter',
    'JSON beautifier',
    'JSON validator',
    'format JSON online',
    'JSON viewer',
    'pretty print JSON',
    'JSON editor online',
    'JSON parser',
    'validate JSON online',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: tool.name,
  description: tool.description,
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/json-formatter.png',
  faqs: tool.faqs,
})

export default function JsonFormatterPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      {/* Hero */}
      <div className="max-w-3xl mb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silo-500 mb-5">
          <span>100% Free</span>
          <span>·</span>
          <span>No Upload</span>
          <span>·</span>
          <span>Works Offline</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Free Online JSON Formatter & Validator
        </h1>

        <p className="text-lg text-silo-400 leading-relaxed">
          Format, beautify, validate, and inspect JSON online for free.
          Paste your JSON to turn minified or hard-to-read data into clean,
          readable JSON instantly. Everything runs in your browser, so your
          JSON stays on your device with no upload or account required.
        </p>
      </div>

      <JsonFormatter />

      {/* SEO Content */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            Format and validate JSON online
          </h2>

          <p className="text-silo-400 mb-5 leading-relaxed">
            This free JSON formatter makes it easy to clean up, read, and
            validate JSON directly in your browser. Paste minified JSON,
            API responses, configuration files, or structured data and
            instantly turn it into properly formatted JSON.
          </p>

          <ul className="space-y-4 text-silo-400">
            <li className="flex gap-3">
              <span className="text-accent font-bold">01</span>
              <span>
                <strong className="text-white">No data upload.</strong>{' '}
                Your JSON is processed locally in your browser instead of
                being sent to a remote server.
              </span>
            </li>

            <li className="flex gap-3">
              <span className="text-accent font-bold">02</span>
              <span>
                <strong className="text-white">Fast JSON formatting.</strong>{' '}
                Beautify large blocks of JSON without waiting for a server
                to process your data.
              </span>
            </li>

            <li className="flex gap-3">
              <span className="text-accent font-bold">03</span>
              <span>
                <strong className="text-white">JSON validation.</strong>{' '}
                Quickly identify malformed JSON and locate problems before
                using the data in an application or API request.
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">
            Common JSON formatter use cases
          </h2>

          <div className="space-y-4 text-silo-400">
            <p>
              <strong className="text-white">Debug API responses:</strong>{' '}
              Format one-line API responses so nested objects and arrays are
              easier to inspect.
            </p>

            <p>
              <strong className="text-white">Clean configuration files:</strong>{' '}
              Format JSON configuration before committing it to a project.
            </p>

            <p>
              <strong className="text-white">Read minified JSON:</strong>{' '}
              Turn compressed or single-line JSON into a human-readable
              structure.
            </p>

            <p>
              <strong className="text-white">Validate JSON:</strong>{' '}
              Check whether JSON is syntactically valid before sending it
              to an API, database, or application.
            </p>

            <p>
              <strong className="text-white">Prepare documentation:</strong>{' '}
              Format JSON examples so developers can easily understand the
              structure of an API response.
            </p>
          </div>

          <div className="mt-8 p-4 bg-silo-800/50 rounded-lg border border-white/5">
            <p className="text-sm text-silo-500">
              <strong className="text-silo-300">Developer tip:</strong>{' '}
              Bookmark this JSON formatter if you regularly work with APIs,
              configuration files, webhooks, or JSON data.
            </p>
          </div>
        </div>
      </div>

      {/* JSON Formatting Explanation */}
      <div className="mt-20">
        <h2 className="text-2xl font-bold mb-5">
          What is a JSON formatter?
        </h2>

        <div className="max-w-4xl text-silo-400 leading-relaxed space-y-4">
          <p>
            A JSON formatter, also called a JSON beautifier, converts
            compact or poorly formatted JSON into a structured and
            easy-to-read format. Proper indentation makes nested objects,
            arrays, properties, and values much easier to inspect.
          </p>

          <p>
            JSON formatting is especially useful when working with REST APIs,
            JavaScript applications, configuration files, databases,
            webhooks, and developer tools.
          </p>

          <p>
            A JSON validator can also help identify syntax problems before
            malformed data is passed to an application or API.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-20">
        <h2 className="text-2xl font-bold mb-8">
          Frequently asked questions about JSON formatting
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

      <ToolUseCases toolSlug="json-formatter" />

      <RelatedLinks toolSlug="json-formatter" />

    </div>
  )
}