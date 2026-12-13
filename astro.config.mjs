// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * The production domain is configured through PUBLIC_SITE_URL
 * (e.g. PUBLIC_SITE_URL=https://www.example.co.zw npm run build).
 * When it is not set, canonical URLs and the XML sitemap are omitted
 * rather than pointing at an unverified domain.
 */
const site = process.env.PUBLIC_SITE_URL;

export default defineConfig({
  ...(site ? { site } : {}),
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: site ? [sitemap()] : [],
  // Cast: Tailwind's Vite plugin types target a newer Vite than Astro 5 bundles.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
  image: { responsiveStyles: false },
});
