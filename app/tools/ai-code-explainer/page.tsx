import { AiCodeExplainer } from '@/components/tools/AiCodeExplainer'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ToolUseCases } from '@/components/seo/ToolUseCases'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'

const tool = getToolEntry('ai-code-explainer')!

export const metadata = generateMetadata({
  title: 'AI Code Explainer — Understand Code in Plain English',
  description:
    'Free AI code explainer that turns confusing code into a clear, step-by-step explanation. Understand JavaScript, Python, TypeScript, PHP, Java, C#, and more. No signup required.',
  path: tool.path,
  image: '/og/ai-code-explainer.png',
  keywords: [
    'AI code explainer',
    'AI code explanation',
    'explain code with AI',
    'code explainer online',
    'free AI code explainer',
    'explain code in plain English',
    'code explanation tool',
    'understand code online',
    'code analysis AI',
    'AI developer tools',
    'JavaScript code explainer',
    'Python code explainer',
    'TypeScript code explainer',
    'PHP code explainer',
    'C# code explainer',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: 'AI Code Explainer',
  description:
    'Free AI code explainer that turns confusing code into a clear, step-by-step explanation with key concepts, potential issues, and improvement suggestions.',
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/ai-code-explainer.png',
  faqs: tool.faqs,
})

export default function AiCodeExplainerPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center mb-12">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">
            Free
          </span>

          <span className="text-silo-500">·</span>

          <span className="text-xs font-medium text-silo-400 bg-silo-800/60 border border-white/5 px-3 py-1.5 rounded-full">
            No Signup
          </span>

          <span className="text-silo-500">·</span>

          <span className="text-xs font-medium text-silo-400 bg-silo-800/60 border border-white/5 px-3 py-1.5 rounded-full">
            AI-Powered
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
          AI Code Explainer
        </h1>

        <p className="text-lg md:text-xl text-silo-400 leading-relaxed max-w-3xl mx-auto">
          Paste code you don't understand and get a clear explanation in
          plain English. Understand what the code does, how it works,
          important concepts, and potential problems without digging through
          confusing documentation.
        </p>
      </section>

      {/* Tool */}
      <section
        aria-label="AI Code Explainer tool"
        className="mb-20"
      >
        <AiCodeExplainer />
      </section>

      {/* SEO introduction */}
      <section className="max-w-4xl mx-auto mb-20">
        <h2 className="text-3xl font-bold mb-5">
          What is an AI code explainer?
        </h2>

        <div className="space-y-5 text-silo-400 leading-8">
          <p>
            An AI code explainer is a developer tool that analyzes source code
            and translates it into a human-readable explanation. Instead of
            trying to understand unfamiliar syntax line by line, you can paste
            the code into an AI code explainer and get an overview of what it
            does and how the different parts work together.
          </p>

          <p>
            TechSilo's AI Code Explainer is designed for developers, students,
            and anyone working with unfamiliar code. It can be useful when
            learning a new programming language, reviewing an existing
            project, understanding legacy code, or trying to understand an
            algorithm before modifying it.
          </p>

          <p>
            The goal isn't simply to translate code into more words. A useful
            explanation should help you understand the intent behind the code,
            the important programming concepts involved, and areas that may
            deserve a closer review.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section className="mb-20">
        <div className="max-w-4xl mx-auto mb-10">
          <h2 className="text-3xl font-bold mb-4">
            When an AI code explainer is useful
          </h2>

          <p className="text-silo-400 leading-relaxed">
            You don't need to be completely new to programming to benefit from
            an explanation tool. Developers regularly encounter unfamiliar
            code, libraries, patterns, and legacy systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass rounded-xl p-6">
            <div className="text-accent font-bold text-sm mb-3">
              01
            </div>

            <h3 className="text-xl font-semibold mb-3">
              Understanding legacy code
            </h3>

            <p className="text-silo-400 leading-relaxed">
              Inherited a project with little documentation? Use an AI code
              explainer to get an initial overview of unfamiliar functions,
              classes, and logic before making changes.
            </p>
          </div>

          <div className="glass rounded-xl p-6">
            <div className="text-accent font-bold text-sm mb-3">
              02
            </div>

            <h3 className="text-xl font-semibold mb-3">
              Learning programming concepts
            </h3>

            <p className="text-silo-400 leading-relaxed">
              When an example uses a pattern or language feature you haven't
              seen before, an explanation can help connect the syntax to the
              underlying programming concept.
            </p>
          </div>

          <div className="glass rounded-xl p-6">
            <div className="text-accent font-bold text-sm mb-3">
              03
            </div>

            <h3 className="text-xl font-semibold mb-3">
              Reviewing unfamiliar code
            </h3>

            <p className="text-silo-400 leading-relaxed">
              Before reviewing or modifying a piece of code, get a quick
              explanation of its intended behavior and identify areas that
              deserve closer human review.
            </p>
          </div>

          <div className="glass rounded-xl p-6">
            <div className="text-accent font-bold text-sm mb-3">
              04
            </div>

            <h3 className="text-xl font-semibold mb-3">
              Preparing for technical interviews
            </h3>

            <p className="text-silo-400 leading-relaxed">
              If a coding problem's solution doesn't make sense, use an
              explanation to understand the algorithm and reasoning instead of
              simply memorizing the final answer.
            </p>
          </div>
        </div>
      </section>

      {/* What it explains */}
      <section className="max-w-4xl mx-auto mb-20">
        <h2 className="text-3xl font-bold mb-8">
          What does the AI Code Explainer show you?
        </h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">
              Plain-English summary
            </h3>

            <p className="text-silo-400 leading-relaxed">
              Start with a concise explanation of what the code is trying to
              accomplish before going into the implementation details.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Step-by-step explanation
            </h3>

            <p className="text-silo-400 leading-relaxed">
              Break complicated logic into smaller pieces so you can follow
              how the code executes and how the different parts interact.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Programming concepts
            </h3>

            <p className="text-silo-400 leading-relaxed">
              Identify important language features, patterns, algorithms, and
              programming concepts that may not be obvious from the source
              code alone.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Potential problems
            </h3>

            <p className="text-silo-400 leading-relaxed">
              The explanation can point out suspicious logic, missing checks,
              potentially unsafe patterns, or other areas worth reviewing.
              AI output should not replace a proper security or code review.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Improvement ideas
            </h3>

            <p className="text-silo-400 leading-relaxed">
              When appropriate, the tool can suggest clearer or more
              maintainable approaches without assuming that every line of
              working code needs to be rewritten.
            </p>
          </div>
        </div>
      </section>

      {/* Supported languages */}
      <section className="mb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Explain code from popular programming languages
          </h2>

          <p className="text-silo-400 leading-relaxed mb-8">
            The tool can be useful when working with many common programming
            languages and technologies, including:
          </p>

          <div className="flex flex-wrap gap-3">
            {[
              'JavaScript',
              'TypeScript',
              'Python',
              'PHP',
              'Java',
              'C#',
              'C++',
              'HTML',
              'CSS',
              'SQL',
              'Bash',
              'Go',
              'Rust',
            ].map((language) => (
              <span
                key={language}
                className="bg-silo-800/70 border border-white/5 text-silo-300 px-4 py-2 rounded-lg text-sm"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="max-w-4xl mx-auto mb-20">
        <h2 className="text-3xl font-bold mb-8">
          How to explain code with AI
        </h2>

        <ol className="space-y-6">
          <li className="flex gap-4">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent font-bold shrink-0">
              1
            </span>

            <div>
              <h3 className="font-semibold text-lg mb-1">
                Paste your code
              </h3>

              <p className="text-silo-400 leading-relaxed">
                Add the code you want to understand to the AI Code Explainer.
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent font-bold shrink-0">
              2
            </span>

            <div>
              <h3 className="font-semibold text-lg mb-1">
                Let the AI analyze it
              </h3>

              <p className="text-silo-400 leading-relaxed">
                The tool analyzes the code and identifies its structure,
                purpose, and important logic.
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent font-bold shrink-0">
              3
            </span>

            <div>
              <h3 className="font-semibold text-lg mb-1">
                Read the explanation
              </h3>

              <p className="text-silo-400 leading-relaxed">
                Use the generated explanation to understand the code before
                changing, debugging, or reviewing it.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* Important privacy / accuracy section */}
      <section className="max-w-4xl mx-auto mb-20">
        <div className="glass rounded-2xl p-6 md:p-8 border border-white/5">
          <h2 className="text-2xl font-bold mb-4">
            A note about AI-generated explanations
          </h2>

          <p className="text-silo-400 leading-relaxed">
            AI explanations are useful for understanding code faster, but they
            can occasionally be incomplete or incorrect. Always verify
            important technical, security, and production decisions against
            the actual source code, tests, documentation, and trusted
            references.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto mb-20">
        <h2 className="text-3xl font-bold mb-8">
          Frequently asked questions
        </h2>

        <div className="space-y-6">
          {tool.faqs.map((faq) => (
            <div
              key={faq.question}
              className="border-b border-white/10 pb-6"
            >
              <h3 className="text-lg font-semibold mb-2">
                {faq.question}
              </h3>

              <p className="text-silo-400 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tool use cases */}
      <section className="mb-20">
        <ToolUseCases toolSlug="ai-code-explainer" />
      </section>

      {/* Related pages */}
      <section className="mb-16">
        <RelatedLinks toolSlug="ai-code-explainer" />
      </section>

      {/* Final CTA */}
      <section className="text-center">
        <div className="rounded-2xl bg-accent/10 border border-accent/20 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Don't understand the code?
          </h2>

          <p className="text-silo-400 max-w-2xl mx-auto mb-7 leading-relaxed">
            Paste it into the free AI Code Explainer and turn confusing source
            code into an explanation you can actually understand.
          </p>

          <a
            href="#top"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
          >
            Explain my code
          </a>
        </div>
      </section>
    </main>
  )
}