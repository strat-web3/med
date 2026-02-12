import { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://med.strat.cc'),

  title: 'Medical Results Interpreter',
  description: 'Helps you understand and interpret your own medical results and prescritions.',

  keywords: ['medical', 'w3pk', 'WebAuthn', 'Next.js', 'Web3', 'Ethereum'],
  authors: [{ name: 'Strat', url: 'https://github.com/strat-web3' }],

  openGraph: {
    title: 'Medical Results Interpreter',
    description: 'Helps you understand and interpret your own medical results and prescritions.',
    siteName: 'Medical Results Interpreter',
    images: [
      {
        url: '/huangshan.png',
        width: 1200,
        height: 630,
        alt: 'Medical Results Interpreter',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Medical Results Interpreter',
    description: 'Helps you understand and interpret your own medical results and prescritions.',
    images: ['/huangshan.png'],
    creator: '@julienbrg',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  verification: {
    google: 'your-google-site-verification',
  },
}
