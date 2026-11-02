import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'
import AIProofreaderClient from './ai-proofreader-client'

const tool = getToolEntry('ai-proofreader')!

export const metadata = generateMetadata({
  title: 'AI Proofreader – Free Grammar & Writing Checker',
  description:
    'Free AI proofreader with no signup. Check grammar, spelling, punctuation, tone, and writing style instantly. Paste text or upload PDF, DOCX, and TXT files.',
  path: tool.path,
  image: '/og/ai-proofreader.png',
  keywords: [
    'AI proofreader',
    'free AI proofreader',
    'AI grammar checker',
    'free grammar checker',
    'online proofreader',
    'AI writing checker',
    'grammar and spelling checker',
    'AI writing assistant',
    'proofreading tool',
    'online grammar checker',
    'AI text editor',
    'AI text humanizer',
    'PDF proofreader',
    'DOCX proofreader',
    'spelling checker',
    'punctuation checker',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: 'AI Proofreader',
  description:
    'Free AI proofreader for checking grammar, spelling, punctuation, tone, and writing style. Paste text or upload PDF, DOCX, and TXT documents without signing up.',
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/ai-proofreader.png',
  faqs: tool.faqs,
})

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <AIProofreaderClient />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="space-y-16">

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Free AI Proofreader Online
            </h2>

            <div className="space-y-4 text-silo-400 leading-relaxed">
              <p>
                Use this free AI proofreader to check grammar, spelling,
                punctuation, sentence structure, and writing style in seconds.
                No signup or account is required. Paste your text directly
                into the editor or upload a supported document.
              </p>

              <p>
                The tool highlights corrections so you can see what needs to
                change instead of simply replacing your entire document. It
                is useful for essays, emails, articles, reports, documentation,
                assignments, website copy, and everyday writing.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              What Can This AI Proofreader Check?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Grammar
                </h3>
                <p className="text-sm text-silo-400 leading-relaxed">
                  Identify grammatical mistakes, incorrect word usage,
                  sentence structure problems, and other issues that can make
                  writing unclear.
                </p>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Spelling & Punctuation
                </h3>
                <p className="text-sm text-silo-400 leading-relaxed">
                  Catch spelling mistakes and punctuation errors while
                  preserving the original meaning and flow of your writing.
                </p>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Writing Style & Tone
                </h3>
                <p className="text-sm text-silo-400 leading-relaxed">
                  Improve readability and identify awkward wording, unclear
                  sentences, and areas where your writing could sound more
                  natural.
                </p>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  AI Text Humanizer
                </h3>
                <p className="text-sm text-silo-400 leading-relaxed">
                  Humanize AI-generated writing by restructuring sentences and
                  varying language to create a more natural, conversational
                  writing style while keeping the original message.
                </p>
              </div>

            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Proofread PDF, DOCX & TXT Files
            </h2>

            <p className="text-silo-400 leading-relaxed">
              You can proofread more than pasted text. Upload a PDF, DOCX, or
              TXT document and the tool extracts the text so it can be
              analyzed for grammar, spelling, punctuation, and writing
              problems. For short content, simply paste your text directly
              into the editor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Who Is This AI Proofreader For?
            </h2>

            <div className="space-y-4 text-silo-400 leading-relaxed">
              <p>
                <strong className="text-white">Students</strong> can use it to
                review essays, assignments, reports, and other academic
                writing before submitting their work.
              </p>

              <p>
                <strong className="text-white">Developers</strong> can
                proofread documentation, README files, technical explanations,
                emails, and project descriptions.
              </p>

              <p>
                <strong className="text-white">Writers and creators</strong>
                can check articles, social posts, scripts, website copy, and
                other content for grammar and readability.
              </p>

              <p>
                <strong className="text-white">Professionals</strong> can
                quickly review emails, proposals, reports, presentations, and
                business documents before sending or publishing them.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              AI Proofreader FAQ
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
          </section>

          <RelatedLinks toolSlug="ai-proofreader" />

        </div>
      </section>
    </>
  )
}