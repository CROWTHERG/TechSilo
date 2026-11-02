import MusicDownloaderClient from "./MusicDownloaderClient";
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ToolUseCases } from '@/components/seo/ToolUseCases'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'

const tool = getToolEntry('music-link-downloader')!

export const metadata = generateMetadata({
  title: tool.title,
  description: tool.description,
  path: tool.path,
  image: "/og/default.svg",
  keywords: [
    ...tool.keywords,
    'music link downloader',
    'Spotify downloader',
    'Spotify MP3 downloader',
    'Apple Music downloader',
    'music downloader online',
    'audio downloader',
    'download music from link',
    'music link to MP3',
    'Spotify link downloader',
    'Apple Music link downloader',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: tool.name,
  description: tool.description,
  url: `https://www.techsilo.world${tool.path}`,
  image: "https://www.techsilo.world/og/default.svg",
  faqs: tool.faqs,
})

export default function MusicDownloaderPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      {/* Hero */}
      <div className="max-w-3xl mb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silo-500 mb-5">
          <span>Free Online Tool</span>
          <span>·</span>
          <span>Fast</span>
          <span>·</span>
          <span>No Signup</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Music Link Downloader
        </h1>

        <p className="text-lg text-silo-400 leading-relaxed">
          Download audio from supported music links with TechSilo's
          music link downloader. Paste a supported Spotify or Apple Music
          track URL and use the available download options to get an MP3
          file quickly from your browser.
        </p>
      </div>

      <MusicDownloaderClient />

      {/* SEO Content */}
      <div className="mt-20 grid grid-cols-1 gap-12">

        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">
            Download music from a link
          </h2>

          <p className="text-lg text-silo-400 leading-relaxed">
            TechSilo's Music Downloader provides a simple way to work with
            supported music links without installing desktop software.
            Paste a track URL, select an available processing option, and
            download the resulting audio file when available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Spotify and Apple Music links
            </h2>

            <p className="text-silo-400 leading-relaxed mb-5">
              The downloader is designed around music track URLs. You can
              paste a supported Spotify or Apple Music link and let the tool
              process the track information before downloading the available
              audio output.
            </p>

            <p className="text-silo-400 leading-relaxed">
              Availability can depend on the specific link and the service
              used by the downloader, so only download content you have the
              right or permission to save.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Why use an online music downloader?
            </h2>

            <ul className="space-y-4 text-silo-400">
              <li className="flex gap-3">
                <span className="text-accent font-bold">01</span>
                <span>
                  <strong className="text-white">No desktop software.</strong>{' '}
                  Work directly from your browser instead of installing
                  another application.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-accent font-bold">02</span>
                <span>
                  <strong className="text-white">Simple workflow.</strong>{' '}
                  Paste a supported music URL and follow the available
                  download options.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-accent font-bold">03</span>
                <span>
                  <strong className="text-white">Fast access.</strong>{' '}
                  Cached links can be processed using the faster available
                  mode.
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* How It Works */}
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">
            How to use the music link downloader
          </h2>

          <ol className="space-y-4 text-silo-400">
            <li className="flex gap-4">
              <span className="text-accent font-bold font-mono">01</span>
              <span>
                Copy the URL of a supported music track.
              </span>
            </li>

            <li className="flex gap-4">
              <span className="text-accent font-bold font-mono">02</span>
              <span>
                Paste the music link into the downloader above.
              </span>
            </li>

            <li className="flex gap-4">
              <span className="text-accent font-bold font-mono">03</span>
              <span>
                Select the available processing or download option.
              </span>
            </li>

            <li className="flex gap-4">
              <span className="text-accent font-bold font-mono">04</span>
              <span>
                Download the resulting audio file when processing is complete.
              </span>
            </li>
          </ol>
        </div>

        {/* Use Cases */}
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-5">
            Music downloader use cases
          </h2>

          <div className="space-y-4 text-silo-400 leading-relaxed">
            <p>
              Save audio from supported music links for personal use when
              you have permission to download the content.
            </p>

            <p>
              Convert a supported music track URL into an available audio
              file without setting up a desktop workflow.
            </p>

            <p>
              Quickly process shared track links from your browser when you
              need a convenient way to access supported audio downloads.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-8">
            Frequently asked questions
          </h2>

          <div className="space-y-6">
            {tool.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {faq.question}
                </h3>

                <p className="text-silo-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ToolUseCases toolSlug="music-link-downloader" />

        <RelatedLinks toolSlug="music-link-downloader" />

      </div>
    </div>
  )
}