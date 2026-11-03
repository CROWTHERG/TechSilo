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
    name: 'Tool Evaluation',
    category: 'reviews',
    promptTemplate: `Create a balanced, evidence-aware evaluation of {topic} for working developers.

Do not pretend to have used or tested the product. Explain what category it belongs to, the workflow it is intended to support, the criteria a developer should evaluate, likely strengths and trade-offs, and the situations where an alternative may fit better. Do not invent features, current pricing, plan limits, integrations, performance results, or release details. If product details vary by version or plan, say that readers should verify them in the official documentation.

Use a practical evaluation checklist or decision table. Compare one relevant alternative only when the comparison is meaningful. End with a clear "good fit / poor fit" recommendation based on use case.

Topic: {topic}`,
    exampleTitle: 'A Developer’s Guide to Evaluating {topic}',
    tags: ['tool-review', 'developer-tools'],
  },
  {
    id: 'tutorial',
    name: 'Practical Tutorial',
    category: 'tutorials',
    promptTemplate: `Write a complete, practical tutorial on {topic} for developers who understand the basics.

Cover:
- What the reader will build or be able to do.
- Prerequisites, supported assumptions, and setup.
- A minimal working implementation with real imports, types, and code.
- Explanation of the important decisions and why the code works.
- How to run and verify the result, including expected behavior.
- At least two realistic failure cases and how to diagnose them.
- Production considerations: security, performance, error handling, and operational limits where relevant.

Do not invent packages or APIs. Do not use pseudo-code without labeling it. Keep examples internally consistent and avoid unexplained placeholders.

Topic: {topic}`,
    exampleTitle: 'How to {topic}: A Practical Developer Guide',
    tags: ['tutorial', 'how-to'],
  },
  {
    id: 'news-take',
    name: 'Developer Impact Analysis',
    category: 'analysis',
    promptTemplate: `Write a careful developer-impact analysis of {topic}.

No source links or announcement details have been supplied. Do not invent a breaking-news event, launch date, company statement, benchmark, quote, or "latest" development. If the topic depends on current news, say what cannot be confirmed and focus on the stable technical context and the questions developers should investigate.

Explain what is known at a high level, what is speculation, what could change for developers, the migration or adoption costs, who is likely to benefit, and what evidence would justify a decision. Include a reasonable counterargument. Avoid fake first-person anecdotes and exaggerated predictions.

Topic: {topic}`,
    exampleTitle: 'What {topic} Could Mean for Working Developers',
    tags: ['analysis', 'developer-opinion'],
  },
  {
    id: 'deep-dive',
    name: 'Technical Deep Dive',
    category: 'deep-dives',
    promptTemplate: `Explain {topic} in enough depth that a developer can reason about it independently.

Build the explanation from the underlying mechanism:
- Establish the mental model and define the important terms.
- Walk through a concrete example step by step.
- Explain edge cases, common misconceptions, and failure modes.
- Show where the concept appears in real applications.
- Compare alternatives or related concepts where the distinction matters.
- Finish with a practical diagnostic or decision framework.

Use an analogy only if it genuinely clarifies the mechanism. Do not replace the technical explanation with an analogy.

Topic: {topic}`,
    exampleTitle: '{topic}: How It Works Under the Hood',
    tags: ['deep-dive', 'technical-guide'],
  },
  {
    id: 'rant',
    name: 'Engineering Opinion',
    category: 'opinions',
    promptTemplate: `Write a reasoned engineering opinion about {topic}. Be candid, but do not manufacture outrage or pretend to have witnessed an incident.

Make a clear argument, explain the incentives and engineering consequences, acknowledge the strongest counterargument, and propose a practical alternative. Use concrete examples or clearly labeled hypothetical scenarios. Do not attribute motives to named companies or people without evidence. Avoid sweeping claims such as "everyone", "always", or "no one".

The result should help a team make a better decision, not simply agree with a rant.

Topic: {topic}`,
    exampleTitle: 'The Engineering Cost of {topic}',
    tags: ['engineering', 'opinion'],
  },
  {
    id: 'resource-roundup',
    name: 'Resource Guide',
    category: 'roundups',
    promptTemplate: `Create a curated guide to useful {topic} resources for developers.

Include only resources you can identify confidently. Never invent a project, repository, documentation page, URL, price, or feature. Do not force a paid item or an unusual pick just to make the list look varied. For each resource, explain what it helps with, who benefits, one limitation, and where to find its official home when the URL is known.

Organize resources by the reader's job or experience level rather than a random list. Add a short selection guide so readers can choose the right resource.

Topic: {topic}`,
    exampleTitle: 'Useful {topic} Resources, Compared by Use Case',
    tags: ['resources', 'developer-tools'],
  },
]

// Topic pools favor durable subjects. Current product details and news must be
// supplied separately and verified before publication.
export const TOPIC_POOLS = {
  'tool-review': [
    'Cursor and AI-assisted code editing workflows', 'Warp Terminal and modern terminal workflows',
    'Bruno versus Postman for API development', 'Zed Editor for collaborative code editing',
    'GitHub Copilot for everyday development', 'Continue.dev for configurable AI coding assistance',
    'Docker Desktop alternatives for local development', 'Dev Containers for reproducible environments',
    'GitHub Codespaces for team development', 'Replit Agent for prototyping',
  ],
  'tutorial': [
    'set up reliable error boundaries in React', 'use Server Components with clear data boundaries',
    'diagnose memory leaks in Node.js', 'write maintainable unit tests',
    'build a self-hosted CI/CD pipeline with GitHub Actions', 'measure and improve Core Web Vitals',
    'use TypeScript generics for real API contracts', 'implement secure session-based authentication',
    'create a reproducible local development environment', 'handle retries and timeouts in API clients',
  ],
  'news-take': [
    'how to evaluate AI coding assistants before adopting them',
    'what React Server Components change about data fetching',
    'how to assess a new JavaScript framework before migration',
    'the trade-offs of WebAssembly in production applications',
    'when replacing REST APIs with GraphQL or gRPC makes sense',
    'how platform engineering changes developer workflows',
  ],
  'deep-dive': [
    'how JavaScript closures actually work', 'the Node.js event loop under the hood',
    'HTTP caching and conditional requests', 'CSS container queries',
    'Web Workers versus Service Workers', 'how browsers render a page',
    'the cost of abstraction in frameworks', 'database indexing strategies',
    'how Git stores objects and history', 'the trade-offs of microservices',
    'event-driven architecture and message delivery guarantees',
  ],
  'rant': [
    'over-engineered startup architectures', 'framework fatigue and migration costs',
    'technical interviews that test trivia instead of job skills',
    'agile ceremonies that do not improve delivery', 'the "we are a family" workplace cliché',
    'open-source maintainer burnout', 'developer productivity metrics',
    'mandatory return-to-office policies', 'rewriting systems without a migration plan',
  ],
  'resource-roundup': [
    'debugging tools for frontend and backend developers', 'CSS tools for layout and design systems',
    'API design and documentation tools', 'application performance monitoring tools',
    'learning resources for backend developers', 'CLI tools that save repetitive work',
    'browser extensions for debugging and accessibility', 'technical newsletters worth following',
    'YouTube channels that teach practical software engineering',
  ],
}

export function getRandomTemplate(): BlogTemplate {
  return BLOG_TEMPLATES[Math.floor(Math.random() * BLOG_TEMPLATES.length)]
}

export function getRandomTopic(templateId: string): string {
  const pool = TOPIC_POOLS[templateId as keyof typeof TOPIC_POOLS] || TOPIC_POOLS['tool-review']
  return pool[Math.floor(Math.random() * pool.length)]
}

export function generateTitle(template: BlogTemplate, topic: string): string {
  return template.exampleTitle.replace('{topic}', topic)
}
