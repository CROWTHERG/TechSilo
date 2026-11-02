import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { buildToolJsonLd, generateMetadata } from '@/lib/seo'
import { getToolEntry } from '@/lib/seo/tool-registry'
import ColorToolsClient from './color-tools-client'

const tool = getToolEntry('color-tools')!

export const metadata = generateMetadata({
  title: 'Color Tools – Palette Generator, HEX, RGB & HSL Converter',
  description:
    'Free color tools for generating accessible color palettes and converting HEX, RGB, and HSL values. Create CSS-ready colors and check contrast for your designs.',
  path: tool.path,
  image: '/og/color-tools.png',
  keywords: [
    'color tools',
    'color palette generator',
    'free color palette generator',
    'accessible color palette generator',
    'color converter',
    'HEX to RGB',
    'RGB to HEX',
    'HEX to HSL',
    'HSL to HEX',
    'RGB to HSL',
    'HSL color converter',
    'color contrast checker',
    'color contrast tool',
    'CSS color generator',
    'CSS color converter',
    'web color picker',
    'developer color tools',
    'color generator for designers',
  ],
})

const jsonLd = buildToolJsonLd({
  slug: tool.slug,
  name: tool.name,
  description:
    'Free online color tools for generating accessible color palettes, converting HEX, RGB, and HSL colors, and creating CSS-ready color values for websites and design systems.',
  url: `https://www.techsilo.world${tool.path}`,
  image: 'https://www.techsilo.world/og/color-tools.png',
  faqs: tool.faqs,
})

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <ColorToolsClient />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="space-y-16">

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Free Color Palette Generator & Color Tools
            </h2>

            <div className="space-y-4 text-silo-400 leading-relaxed">
              <p>
                Create polished color palettes and work with HEX, RGB, and HSL
                color values using a collection of free online color tools.
                Generate colors for websites, applications, illustrations,
                branding, and digital design projects.
              </p>

              <p>
                The color tools are designed for both developers and designers,
                with values that can be copied directly into CSS, design
                systems, and other development workflows.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              What Can You Do With These Color Tools?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Generate Color Palettes
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  Generate coordinated color palettes for websites, apps,
                  interfaces, branding projects, illustrations, and other
                  digital designs.
                </p>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Convert HEX, RGB & HSL
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  Convert colors between HEX, RGB, and HSL formats so you can
                  use the same color across different design and development
                  workflows.
                </p>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Build CSS-Ready Colors
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  Copy color values directly into CSS and use them in
                  stylesheets, design tokens, component libraries, and
                  frontend projects.
                </p>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Check Color Contrast
                </h3>

                <p className="text-sm text-silo-400 leading-relaxed">
                  Work with accessible color combinations and evaluate contrast
                  when choosing colors for text, backgrounds, buttons, and user
                  interfaces.
                </p>
              </div>

            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              HEX, RGB and HSL Color Converter
            </h2>

            <p className="text-silo-400 leading-relaxed">
              HEX, RGB, and HSL are common ways of representing colors in web
              development and digital design. A color converter makes it easy
              to move between these formats without manually calculating the
              values. This is especially useful when moving colors between
              design software and CSS code.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Color Tools for Developers & Designers
            </h2>

            <div className="space-y-4 text-silo-400 leading-relaxed">
              <p>
                <strong className="text-white">Web developers</strong> can use
                the tools to generate CSS colors, convert color formats, and
                prepare values for frontend projects and design systems.
              </p>

              <p>
                <strong className="text-white">UI/UX designers</strong> can
                create palettes and explore color combinations for interfaces,
                applications, websites, and prototypes.
              </p>

              <p>
                <strong className="text-white">Graphic designers</strong> can
                quickly convert and copy color values when moving between
                different tools and digital workflows.
              </p>

              <p>
                <strong className="text-white">Frontend developers</strong>
                can copy generated color values into CSS, component styles,
                variables, and design tokens without additional conversion
                tools.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Accessible Color Palettes
            </h2>

            <p className="text-silo-400 leading-relaxed">
              Choosing suitable colors is an important part of creating
              readable and usable interfaces. When designing a website or
              application, consider the contrast between foreground and
              background colors, particularly for body text, navigation,
              buttons, forms, and other important interface elements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Color Tools FAQ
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

          <RelatedLinks toolSlug="color-tools" />

        </div>
      </section>
    </>
  )
}