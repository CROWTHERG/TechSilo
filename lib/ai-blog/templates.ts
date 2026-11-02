export interface BlogTemplate {
  id: string
  name: string
  category: string
  promptTemplate: string
  exampleTitle: string
  tags: string[]
}

export const BLOG_TEMPLATES: BlogTemplate[] = [
  {
    id: 'tool-review',
    name: 'Tool Review',
    category: 'reviews',
    promptTemplate: `Write a brutally honest review of {topic} as a developer who actually used it for real work.

Tone: Direct, slightly cynical, no corporate speak. Like you're explaining to a friend over coffee why this tool is great or why it sucks.

Structure:
- Hook: One sentence that grabs attention (good or bad)
- What it claims to do (the marketing pitch)
- What it actually does (reality check)
- The good parts (be specific, not generic)
- The bad parts (be honest, this is where trust is built)
- Who it's actually for (not everyone)
- Verdict: Worth trying / Skip it / Use with caution

Include one specific real-world use case. Mention one alternative. Keep it under 800 words.

Topic: {topic}`,
    exampleTitle: 'I Tried {topic} for a Week. Here\'s What Actually Happened.',
    tags: ['tool-review', 'productivity'],
  },

  {
    id: 'tutorial',
    name: 'Quick Tutorial',
    category: 'tutorials',
    promptTemplate: `Write a no-BS tutorial on {topic} for developers who know the basics but want to level up.

Rules:
- Start with the finished result (what they'll have at the end)
- No "hello world" fluff — jump to the useful part
- Include 2-3 code snippets with comments explaining WHY, not just WHAT
- Mention one common mistake and how to avoid it
- End with "where to go next" — 2 resources, not 20
- Under 700 words. Dense, not verbose.

Topic: {topic}`,
    exampleTitle: 'How to {topic} Without Losing Your Mind',
    tags: ['tutorial', 'how-to'],
  },

  {
    id: 'news-take',
    name: 'Tech News Take',
    category: 'news',
    promptTemplate: `Write a hot take on this tech news: {topic}

You're not a journalist. You're a developer who has to deal with the consequences of this news.

Structure:
- The headline (what happened, in plain English)
- Why the internet is freaking out (the hype)
- Why it might not matter (the reality check)
- What it actually means for working developers (practical impact)
- Your prediction: overhyped, underrated, or wait-and-see

Be opinionated. Take a side. Under 600 words.

Topic: {topic}`,
    exampleTitle: 'Everyone\'s Talking About {topic}. Here\'s Why I Don\'t Care (Yet).',
    tags: ['news', 'opinion'],
  },

  {
    id: 'deep-dive',
    name: 'Deep Dive',
    category: 'deep-dives',
    promptTemplate: `Explain {topic} like I'm a senior developer who somehow never learned this properly.

Go deeper than surface level but don't write a textbook. Focus on:
- The one concept that makes everything click
- A real analogy that actually helps (not "it's like a car")
- Where people get confused and why
- One practical application you can use today

Under 900 words. Make me feel smart for reading it.

Topic: {topic}`,
    exampleTitle: '{topic}: The Guide I Wish I Had Two Years Ago',
    tags: ['deep-dive', 'learning'],
  },

  {
    id: 'rant',
    name: 'Dev Rant',
    category: 'opinions',
    promptTemplate: `Write a passionate but informed rant about {topic} from a developer's perspective.

Not mindless complaining — make a real argument. Back it up with specific examples.

Structure:
- The thing that pissed you off (specific incident or trend)
- Why it's worse than people think (the hidden cost)
- Who benefits from the status quo (follow the money)
- What should happen instead (constructive, not just "fix it")
- Call to action: what developers can actually do

Under 700 words. Make people nod while they read.

Topic: {topic}`,
    exampleTitle: 'Can We Please Stop Pretending {topic} Is a Good Idea?',
    tags: ['rant', 'opinion'],
  },

  {
    id: 'resource-roundup',
    name: 'Resource Roundup',
    category: 'roundups',
    promptTemplate: `Curate a list of 5-7 {topic} resources that are actually worth a developer's time.

Rules:
- No obvious choices everyone already knows (no MDN, no Stack Overflow)
- Include one "weird" or unexpected resource
- For each: what it is, why it's good, who it's for
- One sentence per resource, not a paragraph
- Include one that's free but underrated
- Include one that's paid but worth it

Under 600 words. Dense, scannable, useful.

Topic: {topic}`,
    exampleTitle: '7 {topic} Resources That Actually Made Me Better',
    tags: ['resources', 'roundup'],
  },
]

// Topic pools for AI to pick from
export const TOPIC_POOLS = {
  'tool-review': [
    'Cursor IDE', 'Warp Terminal', 'Bruno API Client', 'Zed Editor', 'Fleet IDE',
    'GitHub Copilot X', 'Codeium', 'Tabnine', 'Sourcegraph Cody', 'Continue.dev',
    'Postman vs Insomnia', 'Docker Desktop alternatives', 'LocalStack',
    'Dev Containers', 'Gitpod', 'GitHub Codespaces', 'Replit Agent',
  ],
  'tutorial': [
    'set up proper error boundaries in React', 'use Server Components without losing your mind',
    'debug memory leaks in Node.js', 'write actually useful unit tests',
    'set up self-hosted CI/CD with GitHub Actions', 'optimize Core Web Vitals',
    'use TypeScript generics for real-world APIs', 'implement proper auth without OAuth hell',
    'set up a local development environment that doesn\'t break', 'use Docker without wanting to quit',
  ],
  'news-take': [
    'the latest React Server Components drama', 'AI coding assistants replacing junior devs',
    'the new JavaScript framework everyone\'s hyping', 'GitHub\'s latest AI feature',
    'the death of REST APIs', 'WebAssembly finally going mainstream',
    'the Great Resignation 2.0 in tech', 'crypto trying to come back (again)',
    'another tech layoff wave', 'the EU regulating AI development',
  ],
  'deep-dive': [
    'how JavaScript closures actually work', 'the event loop under the hood',
    'HTTP/3 and why it matters', 'CSS container queries', 'Web Workers vs Service Workers',
    'how browsers render pages', 'the cost of abstraction in frameworks',
    'database indexing strategies', 'how Git actually stores data',
    'the tradeoffs of microservices', 'event-driven architecture patterns',
  ],
  'rant': [
    'over-engineered startup architectures', 'JavaScript fatigue',
    'tech interviews that test trivia instead of skills', 'agile ceremonies that waste time',
    'the myth of "we\'re a family" at work', 'open source maintainers burning out',
    'VC-funded tools that get worse after acquisition', 'developer productivity metrics',
    'mandatory return-to-office policies', 'the cult of framework switching',
  ],
  'resource-roundup': [
    'debugging tools', 'CSS generators', 'API documentation tools',
    'performance monitoring tools', 'learning resources for backend devs',
    'free design resources for developers', 'CLI tools that save time',
    'browser extensions for developers', 'newsletters worth reading',
    'YouTube channels that teach real skills',
  ],
}

export function getRandomTemplate(): BlogTemplate {
  const templates = BLOG_TEMPLATES
  return templates[Math.floor(Math.random() * templates.length)]
}

export function getRandomTopic(templateId: string): string {
  const pool = TOPIC_POOLS[templateId as keyof typeof TOPIC_POOLS] || TOPIC_POOLS['tool-review']
  return pool[Math.floor(Math.random() * pool.length)]
}

export function generateTitle(template: BlogTemplate, topic: string): string {
  return template.exampleTitle.replace('{topic}', topic)
}