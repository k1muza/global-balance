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
npm run build && npm test         # Playwright: routes, accessibility, SEO, enquiry safety, responsive
```

`npm test` starts `next start` itself. To test against a server already running on another port, set
`PORT` (for example `PORT=4400 npm test`).

Review helpers (need a running server):

```bash
node scripts/screenshots.mjs http://localhost:4321 screenshots     # every page at 1440 and 390 px
node scripts/capture-states.mjs http://localhost:4321 screenshots  # menus, catalogue, quote states
node scripts/build-og-image.mjs                                    # regenerate public/og-image.jpg
```

## Where things live

| What                                                           | Where                                                          |
| -------------------------------------------------------------- | -------------------------------------------------------------- |
| Company facts, phones, email, address                          | `src/data/site.ts`                                             |
| Divisions and quotation categories                             | `src/data/divisions.ts`                                        |
| Product catalogue and search synonyms                          | `src/data/catalogue.ts`                                        |
| Page titles, descriptions, breadcrumb tree, sitemap priority   | `src/data/routes.ts`                                           |
| Photographs, alt text and credits                              | `src/data/images.ts` (see `IMAGE_CREDITS.md`)                  |
| Pages                                                          | `src/app/**/page.tsx` (static server components)               |
| Header (ribbon, mega menu, mobile menu), footer, shared blocks | `src/components/`                                              |
| Catalogue search and the quotation form (client components)    | `src/components/Catalogue.tsx`, `src/components/QuoteForm.tsx` |
| Quote validation and email-draft building                      | `src/lib/quote.ts`                                             |
| Metadata and JSON-LD helpers                                   | `src/lib/seo.tsx`                                              |
| Theme tokens and component classes                             | `src/styles/global.css`                                        |

The quotation form prepares an email draft on the visitor's device. It opens their email app (`mailto:`) or
copies the text. It sends and stores nothing. Until the page's JavaScript has loaded, no `<form>` element
exists, so details can never be submitted into a URL. Visitors without JavaScript see the email address and
phone numbers instead.

## Search metadata and deployment

Set `PUBLIC_SITE_URL` when building for production. It enables canonical URLs, Open Graph URLs, absolute
structured-data URLs, the `robots.txt` sitemap reference and the XML sitemap. It must be an `https://`
origin; localhost and loopback values are rejected, so a development URL can never be published as canonical.
Without it the build still succeeds, prints a warning, and publishes no canonical or sitemap URLs.

```bash
PUBLIC_SITE_URL=https://www.your-domain.co.zw npm run build
```

Deploy the app with the Next.js runtime. The production server listens on port 4321 by default. Every page
is prerendered as static HTML. Search Console, Bing and Google Business Profile steps are in `SEO_STRATEGY.md`.
