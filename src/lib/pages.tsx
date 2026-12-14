import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import pageData from '../content/page-metadata.json';

export type PageKey = keyof typeof pageData;

const pagePaths: Record<PageKey, string> = {
  home: '/',
  about: '/about',
  contact: '/contact',
  experience: '/experience',
  privacy: '/privacy',
  products: '/products',
  'request-quote': '/request-quote',
  solutions: '/solutions',
  'solutions/hardware-industrial': '/solutions/hardware-industrial',
  'solutions/construction-engineering': '/solutions/construction-engineering',
  'solutions/technology-security': '/solutions/technology-security',
  'not-found': '/404',
};

export const publicRoutes = Object.entries(pagePaths)
  .filter(([key]) => key !== 'not-found')
  .map(([, route]) => route);

export function pageMetadata(key: PageKey): Metadata {
  const page = pageData[key];
  const siteUrl = process.env.PUBLIC_SITE_URL;
  const pageUrl = siteUrl ? new URL(pagePaths[key], siteUrl).toString() : undefined;

  return {
    title: page.title,
    description: page.description,
    ...(pageUrl ? { alternates: { canonical: pageUrl } } : {}),
    openGraph: {
      type: 'website',
      siteName: 'Global Balance Investments',
      title: page.title,
      description: page.description,
      locale: 'en_GB',
      ...(siteUrl ? { images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] } : {}),
      ...(pageUrl ? { url: pageUrl } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      ...(siteUrl ? { images: ['/og-image.jpg'] } : {}),
    },
    ...(key === 'not-found' ? { robots: { index: false, follow: false } } : {}),
  };
}

export function PageContent({ page }: { page: PageKey }) {
  const htmlPath = path.join(process.cwd(), 'src/content/pages', `${page}.html`);
  const html = readFileSync(htmlPath, 'utf8');
  const schema = JSON.stringify(pageData[page].schema).replaceAll('<', '\\u003c');

  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex-1 focus:outline-none"
      dangerouslySetInnerHTML={{
        __html: `${html}<script type="application/ld+json">${schema}</script>`,
      }}
    />
  );
}
