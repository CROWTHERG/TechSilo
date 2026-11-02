import { FileConverter } from '@/components/tools/FileConverter'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ToolUseCases } from '@/components/seo/ToolUseCases'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'

const tool = getToolEntry('file-converter')!

export const metadata = generateMetadata({
  title: 'Free File Converter Online – Convert Images, PDF, CSV & JSON',
  description:
    'Free online file converter for PNG, JPG, WebP, GIF, BMP, SVG, PDF, CSV and JSON files. Convert files directly in your browser with no signup or upload required.',
  path: tool.path,
  image: '/og/file-converter.png',
  keywords: [
    ...tool.keywords,
    'file converter',
    'free file converter',
    'online file converter',
    'file conversion tool',
    'free online converter',
    'convert files online',
    'image converter',
    'image file converter',
    'PNG converter',
    'JPG converter',
    'JPEG converter',
    'WebP converter',
    'GIF converter',
    'BMP converter',
    'SVG converter',
    'PDF converter',
    'PDF to image converter',
    'image to PDF converter',
    'CSV to JSON converter',
    'JSON to CSV converter',
    'browser file converter',
    'private file converter',
    'offline file converter',
    'secure file converter',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: tool.name,
  description:
    'Free browser-based file converter for images, PDFs, CSV, and JSON. Convert supported files directly in your browser without uploading them to a server.',
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/file-converter.png',
  faqs: tool.faqs,
})

export default function FileConverterPage() {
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
            Free File Converter Online
          </h1>

          <p className="text-lg text-silo-400 leading-relaxed">
            Convert files between supported image, document, and data formats
            directly in your browser. Convert PNG, JPG, WebP, GIF, BMP, SVG,
            PDF, CSV, and JSON files without signing up or uploading your
            files to a remote server.
          </p>
        </div>

        <FileConverter />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">
              What can this file converter convert?
            </h2>

            <div className="space-y-4 text-silo-400">
              <div className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold text-lg">✓</span>
                <div>
                  <strong className="text-white">Images:</strong>{' '}
                  Convert PNG, JPG, WebP, GIF, BMP, and SVG files. Resize,
                  compress, or change image formats where supported.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold text-lg">✓</span>
                <div>
                  <strong className="text-white">Documents:</strong>{' '}
                  Convert PDF files to images and images to PDF, with basic
                  text extraction support.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold text-lg">✓</span>
                <div>
                  <strong className="text-white">Data:</strong>{' '}
                  Convert CSV to JSON and JSON to CSV for working between
                  spreadsheets, applications, and APIs.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-red-400 font-bold text-lg">✗</span>
                <div>
                  <strong className="text-white">Video/Audio:</strong>{' '}
                  Video and audio conversion are not currently supported.
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">
              A private browser-based file converter
            </h2>

            <p className="text-silo-400 mb-4">
              When you convert a file online, privacy matters. Documents,
              images, resumes, contracts, and other files can contain
              information you do not want to send to an external server.
            </p>

            <p className="text-silo-400 mb-4">
              This converter processes supported files directly in your
              browser using client-side web technologies. Your file is read
              by JavaScript, processed in the browser, and made available for
              download without requiring a traditional file-upload workflow.
            </p>

            <p className="text-silo-400">
              No account is required. No cloud processing is needed for the
              supported conversions. Just select your file, choose the
              conversion, and download the result.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Popular file conversion tasks
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-silo-400">
            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                PNG to JPG Converter
              </h3>
              <p>
                Convert supported PNG images into JPG format for websites,
                documents, and other applications.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                JPG to PNG Converter
              </h3>
              <p>
                Convert JPG images to PNG when you need a different image
                format.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                PDF to Image Converter
              </h3>
              <p>
                Convert supported PDF pages into image files directly in your
                browser.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                Image to PDF Converter
              </h3>
              <p>
                Turn supported images into PDF documents without needing to
                upload them to an online conversion service.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                CSV to JSON Converter
              </h3>
              <p>
                Convert spreadsheet-style CSV data into JSON for applications
                and APIs.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">
                JSON to CSV Converter
              </h3>
              <p>
                Convert JSON data into CSV format for spreadsheets and
                tabular workflows.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Questions about converting files online
          </h2>

          <div className="space-y-6">
            {tool.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-white mb-2">
                  {faq.question}
                </h3>

                <p className="text-silo-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ToolUseCases toolSlug="file-converter" />
        <RelatedLinks toolSlug="file-converter" />
      </div>
    </>
  )
}