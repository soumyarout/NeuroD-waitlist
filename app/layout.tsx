import type { Metadata } from 'next'
import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NeuroD — Your mind, understood.',
  description:
    'AI-powered mental health support that learns your patterns, finds the real causes, and builds a plan that fits your brain. Built for neurodiverse minds.',
  metadataBase: new URL('https://neurod.app'),
  openGraph: {
    title: 'NeuroD — Your mind, understood.',
    description:
      'Mental illness affects 1 in 8 people. Care is reactive and generic. NeuroD uses three kinds of AI to understand your patterns, find the real why, and build a plan that fits your brain.',
    url: 'https://neurod.app',
    siteName: 'NeuroD',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuroD — Your mind, understood.',
    description:
      'AI-powered mental health support built for neurodiverse minds. Three kinds of AI. No shame mechanics. Strengths first.',
    images: ['/og-image.png'],
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#6D28D9" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body style={{ fontFamily: 'var(--font-dm-sans), DM Sans, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
