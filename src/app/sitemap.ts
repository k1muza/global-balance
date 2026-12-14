import type { MetadataRoute } from 'next';
import { publicRoutes } from '../lib/pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  return publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
  }));
}
