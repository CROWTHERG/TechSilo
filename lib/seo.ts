import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'

const siteUrl = 'https://www.techsilo.world'
const defaultSocialImage = '/og/default.svg'

export type JsonLdSchema = Record<string, unknown>

export interface FAQItem {
  question: string
  answer: string
}

function getSocialImage(image: string): string {
  if (!image) return defaultSocialImage

  // Allow absolute URLs
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
  }

  const normalized = image.startsWith('/') ? image.slice(1) : image
  const filePath = path.join(process.cwd(), 'public', normalized)

  return fs.existsSync(filePath)
    ? `/${normalized}`
    : defaultSocialImage
}

function getAbsoluteUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }

  return `${siteUrl}${url.startsWith('/') ? url : `/${url}`}`
}

function normalizeUrl(pathname: string): string {
  return getAbsoluteUrl(pathname || '/')
}

/**
 * Serialize one or more JSON-LD objects for injection
 * into a script tag.
 */
export function serializeJsonLd(
  ...schemas: JsonLdSchema[]
): string {
  return JSON.stringify(
    schemas.length === 1 ? schemas[0] : schemas
  ).replace(/</g, '\\u003c')
}

/**
 * Generate complete Next.js metadata for a page.
 */
export function generateMetadata({
  title,
  description,
  path = '',
  image = defaultSocialImage,
  keywords = [],
  robots,
}: {
  title: string
  description: string
  path?: string
  image?: string
  keywords?: string[]
  robots?: Metadata['robots']
}): Metadata {
  const socialImage = getSocialImage(image)
  const imageUrl = getAbsoluteUrl(socialImage)
  const pageUrl = normalizeUrl(path || '/')

  const defaultRobots: Metadata['robots'] = {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }

  return {
    metadataBase: new URL(siteUrl),

    title,

    description,

    keywords,

    applicationName: 'TechSilo',

    authors: [
      {
        name: 'TechSilo',
        url: siteUrl,
      },
    ],

    creator: 'TechSilo',
    publisher: 'TechSilo',

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'TechSilo',
      locale: 'en_US',
      type: 'website',

      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@crowther_pluto',
      site: '@crowther_pluto',
      images: [imageUrl],
    },

    robots: robots ?? defaultRobots,

    category: 'technology',
  }
}

/**
 * Organization schema.
 */
export function generateOrganizationSchema(): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',

    '@id': `${siteUrl}/#organization`,

    name: 'TechSilo',
    url: siteUrl,

    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/favicon.png`,
    },

    sameAs: [
      'https://x.com/crowther_pluto',
    ],
  }
}

/**
 * Website schema.
 */
export function generateWebsiteSchema(): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',

    '@id': `${siteUrl}/#website`,

    name: 'TechSilo',
    url: siteUrl,

    description:
      'Free developer tools, privacy-first utilities, and honest weekly tech writing for builders.',

    publisher: {
      '@id': `${siteUrl}/#organization`,
    },

    inLanguage: 'en-US',

    potentialAction: {
      '@type': 'SearchAction',

      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/blog?q={search_term_string}`,
      },

      'query-input':
        'required name=search_term_string',
    },
  }
}

/**
 * Breadcrumb schema.
 */
export function generateBreadcrumbSchema(
  items: Array<{
    name: string
    url: string
  }>
): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: normalizeUrl(item.url),
    })),
  }
}

/**
 * FAQ schema.
 */
export function generateFAQSchema(
  faqs: FAQItem[]
): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',

    mainEntity: faqs.map(
      ({ question, answer }) => ({
        '@type': 'Question',
        name: question,

        acceptedAnswer: {
          '@type': 'Answer',
          text: answer,
        },
      })
    ),
  }
}

/**
 * Software application schema for developer tools.
 */
export function generateSoftwareApplicationSchema({
  name,
  description,
  url,
  image,
  category = 'DeveloperApplication',
  featureList = [],
}: {
  name: string
  description: string
  url: string
  image?: string
  category?: string
  featureList?: string[]
}): JsonLdSchema {
  const imageUrl = image
    ? getAbsoluteUrl(getSocialImage(image))
    : undefined

  const schema: JsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',

    '@id': `${url}#software`,

    name,
    description,
    url,

    applicationCategory: category,
    applicationSubCategory: 'Developer Tool',

    operatingSystem: 'Web',

    browserRequirements:
      'Modern web browser with JavaScript enabled',

    isAccessibleForFree: true,

    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },

    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  }

  if (imageUrl) {
    schema.image = imageUrl
  }

  if (featureList.length) {
    schema.featureList = featureList
  }

  return schema
}

/**
 * WebPage schema.
 */
export function generateWebPageSchema({
  name,
  description,
  url,
  image,
}: {
  name: string
  description: string
  url: string
  image?: string
}): JsonLdSchema {
  const schema: JsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',

    '@id': `${url}#webpage`,

    name,
    description,
    url,

    isPartOf: {
      '@id': `${siteUrl}/#website`,
    },

    publisher: {
      '@id': `${siteUrl}/#organization`,
    },

    inLanguage: 'en-US',
  }

  if (image) {
    schema.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: getAbsoluteUrl(getSocialImage(image)),
    }
  }

  return schema
}

/**
 * BlogPosting schema.
 */
export function generateBlogPostingSchema({
  title,
  excerpt,
  author,
  date,
  dateModified,
  url,
  image,
}: {
  title: string
  excerpt: string
  author: string
  date: string
  dateModified: string
  url: string
  image: string
}): JsonLdSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',

    '@id': `${url}#article`,

    headline: title,
    description: excerpt,

    url,

    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },

    image: getAbsoluteUrl(getSocialImage(image)),

    author: {
      '@type': 'Person',
      name: author,
    },

    publisher: {
      '@id': `${siteUrl}/#organization`,
    },

    datePublished: date,
    dateModified,

    inLanguage: 'en-US',

    isPartOf: {
      '@id': `${siteUrl}/#website`,
    },
  }
}

/**
 * Build all structured data for a tool page.
 */
export function buildToolJsonLd({
  slug,
  name,
  description,
  url,
  image,
  faqs,
  featureList = [],
}: {
  slug: string
  name: string
  description: string
  url: string
  image?: string
  faqs?: FAQItem[]
  featureList?: string[]
}): string {
  const absoluteUrl = normalizeUrl(url)

  const schemas: JsonLdSchema[] = [
    generateSoftwareApplicationSchema({
      name,
      description,
      url: absoluteUrl,
      image,
      featureList,
    }),

    generateWebPageSchema({
      name,
      description,
      url: absoluteUrl,
      image,
    }),

    generateBreadcrumbSchema([
      {
        name: 'Home',
        url: '/',
      },
      {
        name: 'Tools',
        url: '/tools',
      },
      {
        name,
        url: `/tools/${slug}`,
      },
    ]),
  ]

  if (faqs?.length) {
    schemas.push(
      generateFAQSchema(faqs)
    )
  }

  return serializeJsonLd(...schemas)
}