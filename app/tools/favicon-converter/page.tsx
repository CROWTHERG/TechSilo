import { FaviconConverter } from '@/components/tools/FaviconConverter'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ToolUseCases } from '@/components/seo/ToolUseCases'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'

const tool = getToolEntry('favicon-converter')!

export const metadata = generateMetadata({
  title: 'Favicon Converter & Generator – PNG to ICO, Free Online',
  description:
    'Convert PNG images into favicons, ICO files, Apple touch icons, and PWA icons for your website. Free browser-based favicon generator with no upload required.',
  path: tool.path,
  image: '/og/favicon-converter.png',
  keywords: [
    ...tool.keywords,
    'favicon converter',
    'favicon generator',
    'favicon maker',
    'free favicon generator',
    'PNG to favicon',
    'PNG to ICO',
    'convert PNG to ICO',
    'ICO generator',
    'website favicon generator',
    'favicon creator',
    'favicon sizes',
    'Apple touch icon generator',
    'PWA icon generator',
    'web app icon generator',
    'browser favicon generator',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: tool.name,
  description:
    'Free online favicon converter and generator that creates website favicons, ICO files, PNG icons, Apple touch icons, and PWA icons directly in your browser.',
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/favicon-converter.png',
  faqs: tool.faqs,
})

export default function FaviconConverterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 space-y-12">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-2 text-xs font-mono text-silo-500 mb-4">
            <span>100% Free</span>
            <span>·</span>
            <span>Browser-Based</span>
            <span>·</span>
            <span>No Upload</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Favicon Converter & Generator
          </h1>

          <p className="text-lg text-silo-400 leading-relaxed">
            Convert PNG images into favicons, ICO files, Apple touch icons,
            and PWA icons for your website. Generate every essential favicon
            size directly in your browser — no signup, no upload, and no
            server required.
          </p>
        </div>

        <FaviconConverter />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Free PNG to Favicon Converter
            </h2>

            <p className="text-silo-400 mb-4">
              Turn a PNG logo or image into a complete favicon package for
              your website. This favicon generator creates the common icon
              formats and sizes needed for browsers, mobile home screens,
              and progressive web apps.
            </p>

            <p className="text-silo-400">
              Everything is processed locally in your browser, so your logo
              does not need to be uploaded to a remote server. Generate your
              favicon files, download the package, and add the provided
              markup to your website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Why every favicon size matters
            </h2>

            <p className="text-silo-400 mb-4">
              Different browsers, devices, and platforms use different icon
              sizes. A properly configured favicon helps your website look
              consistent in browser tabs, bookmarks, mobile home screens,
              and PWA installation interfaces.
            </p>

            <p className="text-silo-400">
              This tool generates the full set in one shot. You get a ZIP
              with everything organized, plus the exact HTML to paste into
              your <code>&lt;head&gt;</code>.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Favicon files and sizes you can generate
          </h2>

          <ul className="space-y-3 text-silo-400">
            <li className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm">
                favicon.ico
              </span>
              <span>
                Multi-resolution ICO with 16x16, 32x32, and 48x48 icons for
                traditional browser support.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm">
                favicon-32x32.png
              </span>
              <span>
                Standard PNG favicon commonly used for browser tabs and
                website interfaces.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm">
                apple-touch-icon.png
              </span>
              <span>
                180x180 icon for iPhone and iPad home screen bookmarks.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm">
                icon-192x192.png
              </span>
              <span>
                192x192 icon suitable for Android and Chrome PWA use cases.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm">
                icon-512x512.png
              </span>
              <span>
                Large 512x512 PWA icon for installable web applications.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm">
                site.webmanifest
              </span>
              <span>
                Web app manifest containing icon information for PWA support.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            How to create a favicon for your website
          </h2>

          <div className="space-y-4 text-silo-400">
            <p>
              <strong className="text-white">1. Choose your logo.</strong>{' '}
              Start with a clear PNG image that works well at small sizes.
            </p>

            <p>
              <strong className="text-white">2. Convert the image.</strong>{' '}
              Upload your PNG to the favicon converter and generate the
              required favicon formats and sizes.
            </p>

            <p>
              <strong className="text-white">3. Download your icons.</strong>{' '}
              Download the generated favicon files and web manifest package.
            </p>

            <p>
              <strong className="text-white">4. Add the favicon to your site.</strong>{' '}
              Place the generated files in your website's public/root
              directory and add the supplied HTML to your page head.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Questions people actually ask
          </h2>

          <div className="space-y-6">
            {tool.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-silo-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <ToolUseCases toolSlug="favicon-converter" />
        <RelatedLinks toolSlug="favicon-converter" />
      </div>
    </>
  )
}