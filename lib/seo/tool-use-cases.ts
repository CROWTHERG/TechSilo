import { getToolEntry } from '@/lib/seo/tool-registry'

export interface ToolUseCase {
  toolSlug: string
  slug: string
  title: string
  description: string
  keywords: string[]
  path: string
  sections: Array<{ heading: string; content: string[] }>
}

export const TOOL_USE_CASES: ToolUseCase[] = [
  {
    toolSlug: 'json-formatter',
    slug: 'validate-api-response',
    title: 'Validate API response JSON online with TechSilo',
    description: 'Use the TechSilo JSON Formatter to validate API response JSON and catch syntax errors before shipping code.',
    keywords: ['validate api response json', 'json formatter online', 'api response json validator'],
    path: '/tools/json-formatter/use-case/validate-api-response',
    sections: [
      {
        heading: 'Why validate API response JSON before you ship it',
        content: [
          'API responses are often the first thing that breaks when a new backend change lands. A single missing comma, stray quote, or unexpected null value can turn a valid payload into a silent failure.',
          'TechSilo JSON Formatter can validate the response payload in your browser, highlight the exact JSON syntax error, and show you a clean, pretty-printed version that is easy to compare with your expected schema.',
        ],
      },
      {
        heading: 'How to validate API response JSON quickly',
        content: [
          'Paste the JSON response from your frontend or API client into the formatter. If the payload is invalid, the tool shows the line and character where the JSON parser failed. This saves you from guessing whether the issue is a missing bracket, a bad comma, or an unexpected string.',
          'If the response is valid, the formatter pretty-prints the payload so you can review nested objects, arrays, and contract fields without scrolling through a single minified line.',
        ],
      },
      {
        heading: 'When to use a browser JSON formatter instead of a desktop tool',
        content: [
          'Use the browser formatter when you need a fast validation step during development, code review, or debugging an integration request. It avoids command-line setup and lets you keep sensitive payloads local to your machine.',
          'For heavier automation or CI validation, use a dedicated validator, but start with TechSilo when you just want to know whether the JSON is valid and readable.',
        ],
      },
    ],
  },
  {
    toolSlug: 'json-formatter',
    slug: 'json-formatter-vs-jsonlint',
    title: 'JSON Formatter vs JSONLint: which is faster for dev debugging?',
    description: 'Compare TechSilo JSON Formatter against JSONLint for quick developer debugging and local validation.',
    keywords: ['json formatter vs jsonlint', 'jsonlint alternative', 'online json validator comparison'],
    path: '/tools/json-formatter/use-case/json-formatter-vs-jsonlint',
    sections: [
      {
        heading: 'Why the comparison matters',
        content: [
          'JSONLint is a good tool, but it often feels built for general users rather than developers. TechSilo JSON Formatter is designed for people who want instant validation, pretty printing, and a no-upload browser experience.',
          'This page helps you decide when to use each tool and why the TechSilo option is better for private payloads and fast debugging.',
        ],
      },
      {
        heading: 'What TechSilo does differently',
        content: [
          'TechSilo runs entirely in your browser and does not send your JSON to a remote server. That means your API responses, config files, and secrets stay local.',
          'It also formats the JSON as you type, so you get real-time validation and immediate readability without clicking a separate button.',
        ],
      },
    ],
  },
  {
    toolSlug: 'regex-tester',
    slug: 'debug-regex-groups',
    title: 'Debug regex groups online with TechSilo Regex Tester',
    description: 'Learn how to use TechSilo Regex Tester to inspect capture groups, test replacements, and fix broken patterns instantly.',
    keywords: ['debug regex groups online', 'regex capture groups tester', 'regex replace tester'],
    path: '/tools/regex-tester/use-case/debug-regex-groups',
    sections: [
      {
        heading: 'Why capture groups are the hard part',
        content: [
          'Most regex bugs are not the pattern itself, but the capture groups and replacement results. You can have a working match but a broken output because the wrong group is referenced.',
          'TechSilo Regex Tester shows matches and groups side by side so you can immediately see what each group captured and whether your replacement string is correct.',
        ],
      },
      {
        heading: 'How to debug groups in three steps',
        content: [
          '1. Paste the target text into the input field. 2. Enter your regex pattern. 3. Inspect the captured groups and replacement preview. If a group is missing, adjust the pattern or the replacement string.',
          'This workflow is faster than trial-and-error in code because you do not need to rerun the script after every small change.',
        ],
      },
    ],
  },
  {
    toolSlug: 'favicon-converter',
    slug: 'png-to-ico-for-favicons',
    title: 'Convert PNG to ICO for favicons with TechSilo',
    description: 'Use TechSilo Favicon Converter to turn PNG assets into browser-ready ICO files and favicon packages.',
    keywords: ['png to ico converter', 'favicon ico generator', 'favicon converter online'],
    path: '/tools/favicon-converter/use-case/png-to-ico-for-favicons',
    sections: [
      {
        heading: 'Why PNG-to-ICO conversion still matters',
        content: [
          'Modern browsers support PNG favicons, but many legacy systems and enterprise apps still expect an ICO file. If you want your site icon to work everywhere, generate both.',
          'TechSilo Favicon Converter creates a complete ICO file along with Apple touch icons and PWA assets so you do not have to guess which sizes to include.',
        ],
      },
      {
        heading: 'How to create a browser-ready favicon package',
        content: [
          'Upload a square PNG and let the converter build the ICO, 192x192 PNG, 512x512 PWA icon, and Apple touch icon variants. Then copy the generated markup into your site head.',
          'This approach saves time and prevents the common mistake of shipping only one size while the browser expects many.',
        ],
      },
    ],
  },
]

export function getAllToolUseCases(): ToolUseCase[] {
  return TOOL_USE_CASES
}

export function getToolUseCase(toolSlug: string, slug: string): ToolUseCase | undefined {
  return TOOL_USE_CASES.find((item) => item.toolSlug === toolSlug && item.slug === slug)
}

export function getUseCasesForTool(toolSlug: string): ToolUseCase[] {
  return TOOL_USE_CASES.filter((item) => item.toolSlug === toolSlug)
}

export function getToolUseCaseTool(toolSlug: string) {
  return getToolEntry(toolSlug)
}
