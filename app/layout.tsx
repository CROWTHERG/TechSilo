import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'

import {
  generateOrganizationSchema,
  generateWebsiteSchema,
  serializeJsonLd,
} from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const SITE_URL = 'https://www.techsilo.world'

export const viewport: Viewport = {
  themeColor: '#121212',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'TechSilo — Free Developer Tools & Tech Insights',
    template: '%s | TechSilo',
  },

  description:
    'Free developer tools, online utilities, and practical tech insights for developers, programmers, and builders. Format JSON, test regex, convert files, explain code, and more.',

  applicationName: 'TechSilo',

  authors: [
    {
      name: 'TechSilo',
      url: SITE_URL,
    },
  ],

  creator: 'TechSilo',
  publisher: 'TechSilo',

  keywords: [
    'free developer tools',
    'developer tools',
    'online developer tools',
    'developer tools online',
    'free online tools',
    'programming tools',
    'web developer tools',
    'developer utilities',
    'coding tools',
    'programming utilities',
    'JSON formatter',
    'JSON validator',
    'regex tester',
    'AI code explainer',
    'favicon converter',
    'file converter',
    'tech news',
    'developer news',
    'software engineering',
    'programming tips',
  ],

  alternates: {
    canonical: '/',
  },

  verification: {
    google: 'FQ45KV5ljBn3IrbkWafhJryHpOCIx4uGmvHpwGp3ZfQ',
  },

  icons: {
    icon: [
      {
        url: '/favicon.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon.png',
        sizes: '16x16',
        type: 'image/png',
      },
    ],

    apple: [
      {
        url: '/favicon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],

    shortcut: ['/favicon.png'],
  },

  manifest: '/site.webmanifest',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'TechSilo',

    title: 'TechSilo — Free Developer Tools & Tech Insights',

    description:
      'Free developer tools, online utilities, and practical tech insights for developers, programmers, and builders.',

    images: [
      {
        url: '/og/default.png',
        width: 1200,
        height: 630,
        alt: 'TechSilo — Free Developer Tools & Tech Insights',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'TechSilo — Free Developer Tools & Tech Insights',

    description:
      'Free developer tools, online utilities, and practical tech insights for developers, programmers, and builders.',

    images: ['/og/default.png'],

    creator: '@crowther_pluto',
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },

  referrer: 'origin-when-cross-origin',

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = serializeJsonLd(
    generateOrganizationSchema(),
    generateWebsiteSchema(),
  )

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd,
          }}
        />

        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-black focus:shadow-lg">Skip to content</a>
        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />

        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="dd2542d1-2d3f-46fc-a5ab-5b0f50a9c973"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}