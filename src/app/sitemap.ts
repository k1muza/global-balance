import type { MetadataRoute } from 'next';
import { routes } from '../data/routes';
import { siteUrl } from '../data/site';

/**
 * Lists every public route on the verified production origin. Without a
 * valid PUBLIC_SITE_URL the sitemap is empty, so no development or
 * placeholder address is ever advertised to search engines.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  if (!origin) return [];
  return Object.values(routes).map((route) => ({
    url: new URL(route.path, origin).toString(),
    priority: route.priority,
  }));
}
