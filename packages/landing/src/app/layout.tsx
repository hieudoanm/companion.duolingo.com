import type { Metadata, Viewport } from 'next';
import type { FC, ReactNode } from 'react';
import '@/styles/globals.css';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Duolingo Companion',
      url: 'https://hieudoanm.github.io/companion.duolingo.com/',
      description:
        'Duolingo-style learning games for every subject — vocabulary, neuroscience, chemistry, geography and more. Free, offline-capable desktop app.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Duolingo Companion',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      description:
        'Duolingo-style learning games for every subject — vocabulary, neuroscience, chemistry, geography and more. Free, offline-capable desktop app.',
      url: 'https://hieudoanm.github.io/companion.duolingo.com/',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

export const metadata: Metadata = {
  title: 'Duolingo Companion',
  description:
    'Duolingo-style learning games for every subject — vocabulary, neuroscience, chemistry, geography and more. Free, offline-capable desktop app.',
  metadataBase: new URL('https://hieudoanm.github.io/companion.duolingo.com/'),
  keywords: [
    'edtech',
    'education',
    'language-learning',
    'nextjs',
    'pwa',
    'react',
    'sign-language',
    'spaced-repetition',
    'hieudoanm',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Duolingo Companion',
    url: 'https://hieudoanm.github.io/companion.duolingo.com/',
    title: 'Every subject is a game.',
    description:
      'Vocabulary, neuroscience, chemistry and geography with calculators, visualisers and quizzes.',
    images: [
      {
        url: '/og/og.png',
        width: 1200,
        height: 630,
        alt: 'Duolingo Companion — Learn by playing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Every subject is a game.',
    description:
      'Vocabulary, neuroscience, chemistry and geography with calculators, visualisers and quizzes.',
    images: ['/og/og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="en" data-theme="duolingo-light">
    <body className="bg-base-100 text-base-content min-h-screen font-mono">
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
    </body>
  </html>
);

export default RootLayout;
