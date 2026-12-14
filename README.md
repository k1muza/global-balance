# Global Balance Investments

Corporate website for Global Balance Investments (Pvt) Ltd, built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Local development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:4321 with hot reload
npm run build      # production build
npm run preview    # serve the production build on http://localhost:4321
```

## Quality checks

```bash
npm run check      # TypeScript diagnostics
npm run lint       # ESLint
npx playwright install chromium   # once, or set CHROME_PATH to an installed Chrome
npm run build && npm test         # Playwright routes, accessibility and responsive checks
node scripts/screenshots.mjs      # capture the mobile navigation for review
```

## Content and styling

- Page copy and markup are in `src/content/pages/`; shared header and footer markup are in `src/content/chrome/`.
- Page titles, descriptions and structured data are in `src/content/page-metadata.json`.
- Company details used by the quote form are in `src/content/quote-config.json`.
- Tailwind theme, font imports and site-wide styles are in `src/styles/global.css`; component rules are in `src/styles/components.css`.
- The quote form and product catalogue interactions are in `src/scripts/`.
- Optimized, content-hashed photographs, logos and font files are served from `public/_astro/`.

The quotation form opens the visitor's email application with a prepared message. It does not send or store enquiry data by default. The page includes a copyable message as a fallback.

## Search metadata and deployment

Set `PUBLIC_SITE_URL` when building for production. It enables canonical URLs, Open Graph URLs, `robots.txt` sitemap references and the XML sitemap.

```bash
PUBLIC_SITE_URL=https://www.your-domain.co.zw npm run build
```

Deploy the app with the Next.js runtime. The production server listens on port 4321 by default.
