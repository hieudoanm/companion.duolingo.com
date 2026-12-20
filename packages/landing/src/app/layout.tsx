import type { Metadata, Viewport } from 'next';
import type { FC, ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Duolingo Companion',
  description:
    'Duolingo-style learning games for every subject — vocabulary, maths, neuroscience, chemistry and more. Free, offline-capable desktop app.',
  metadataBase: new URL('https://hieudoanm.github.io/companion.duolingo.com/'),
  openGraph: {
    type: 'website',
    siteName: 'Duolingo Companion',
    url: 'https://hieudoanm.github.io/companion.duolingo.com/',
    title: 'Every subject is a game.',
    description:
      'Vocabulary, economics, neuroscience, maths and engineering with calculators, visualisers and quizzes.',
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
      'Vocabulary, economics, neuroscience, maths and engineering with calculators, visualisers and quizzes.',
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
    </body>
  </html>
);

export default RootLayout;
