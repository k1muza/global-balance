import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteInteractions } from '../components/SiteInteractions';
import pageData from '../content/page-metadata.json';
import quoteConfig from '../content/quote-config.json';
import '../styles/global.css';
import '../styles/components.css';

const readChrome = (name: 'header' | 'footer') =>
  readFileSync(path.join(process.cwd(), `src/content/chrome/${name}.html`), 'utf8');

export const metadata: Metadata = {
  ...(process.env.PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.PUBLIC_SITE_URL) } : {}),
  title: pageData.home.title,
  description: pageData.home.description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Global Balance Investments',
    locale: 'en_GB',
    ...(process.env.PUBLIC_SITE_URL
      ? { images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] }
      : {}),
  },
  twitter: { card: 'summary_large_image' },
  other: { 'geo.region': 'ZW-HA', 'format-detection': 'telephone=no' },
};

export const viewport: Viewport = { themeColor: '#062f66' };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const header = readChrome('header');
  const footer = readChrome('footer');
  const quoteConfigJson = JSON.stringify(quoteConfig).replaceAll('<', '\\u003c');

  return (
    <html lang="en-GB">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[100] bg-navy-900 px-5 py-3 font-display font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div className="contents" dangerouslySetInnerHTML={{ __html: header }} />
        <script
          id="quote-config"
          type="application/json"
          dangerouslySetInnerHTML={{ __html: quoteConfigJson }}
        />
        <SiteInteractions />
        {children}
        <div className="contents" dangerouslySetInnerHTML={{ __html: footer }} />
      </body>
    </html>
  );
}
