# Global Balance Investments — corporate website

Static marketing and lead-generation site for **Global Balance Investments (Pvt) Ltd**, built with Astro 5, TypeScript (strictest), Tailwind CSS 4 and Lucide icons. No backend, database or CMS.

## Local development

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:4321 with hot reload
npm run build      # production build into dist/
npm run preview    # serve the production build on http://localhost:4321
```

## Quality checks

```bash
npm run check      # Astro + TypeScript diagnostics
npm run lint       # ESLint
npx playwright install chromium   # once, or set CHROME_PATH to an installed Chrome
npm run build && npm test         # Playwright end-to-end, accessibility (axe) and responsive tests
node scripts/screenshots.mjs      # full-page review screenshots (needs `npm run preview` running)
```

## Where to change things

| What                                                                | File                                                 |
| ------------------------------------------------------------------- | ---------------------------------------------------- |
| Company name, address, phone numbers, email, WhatsApp, form service | `src/data/site.ts`                                   |
| Navigation                                                          | `src/data/site.ts` (`navigation`)                    |
| Division content, services, quote-form categories                   | `src/data/divisions.ts`                              |
| Product catalogue categories                                        | `src/data/catalogue.ts`                              |
| Values, vision, mission, industries, project phases                 | `src/data/content.ts`                                |
| Photographs and alt text                                            | `src/data/images.ts` (files in `src/assets/photos/`) |
| Colours, fonts, spacing tokens                                      | `src/styles/global.css` (`@theme`)                   |

### Enquiries

The quote form validates input and opens the customer's own email application with a structured message addressed to the company email. It never claims an enquiry was delivered. A "Copy enquiry" fallback is provided.

- **WhatsApp:** set `enquiry.whatsapp.number` (digits with country code, e.g. `263783732330`) and `enabled: true` in `src/data/site.ts`, only once the number is confirmed as WhatsApp-enabled.
- **Managed form service:** set `enquiry.formEndpoint` to a service URL (Formspree, Basin, Netlify Forms endpoint, etc.). The form then POSTs `FormData` and reports success only on a 2xx response. The privacy policy text adapts automatically.

### Adding photographs

1. Save the image in `src/assets/photos/` (JPEG, at least 1600px wide for hero use).
2. Register it in `src/data/images.ts` with alt text, `source` and `credit`.
3. Use it via `<Photo photo={photos.yourKey} sizes="…" />`. Astro generates responsive WebP sizes at build time.
4. Record the source in `IMAGE_CREDITS.md`.

The Hardware and Technology divisions currently use an illustrated "technical plate" (`src/components/DivisionPlate.astro`) in place of photographs; swap in a `<Photo>` once suitable images are added (see `IMAGE_CREDITS.md`).

## Deployment

The site builds to static files in `dist/`. Set the production domain at build time so canonical URLs, Open Graph URLs, `robots.txt` and the XML sitemap are generated:

```bash
PUBLIC_SITE_URL=https://www.your-domain.co.zw npm run build
```

Without `PUBLIC_SITE_URL`, canonical tags and the sitemap are omitted rather than pointing at an unverified domain.

- **Cloudflare Pages:** build command `npm run build`, output directory `dist`, environment variable `PUBLIC_SITE_URL`.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Vercel:** framework preset Astro, output `dist`.

All three serve `404.html` for unknown paths automatically. Pages are generated as `about.html` etc. and served at clean URLs (`/about`).

**Caching:** files under `/_astro/` are content-hashed; serve them with `Cache-Control: public, max-age=31536000, immutable`. HTML should use a short cache or `must-revalidate`.

## Project structure

```
src/
  components/   Header, Footer, PageHero, DivisionPage, Photo, DivisionPlate, CtaBand, Breadcrumbs, Icon
  data/         All company content and configuration (typed)
  layouts/      BaseLayout (SEO metadata, JSON-LD, header/footer)
  pages/        One file per route, plus robots.txt and 404
  scripts/      Client-side TypeScript: catalogue filter, quote form
  styles/       Tailwind theme and shared component classes
tests/          Playwright specs
scripts/        Screenshot helpers for visual review
```

Source documents (PDF profile, Word profile, quotation) are **not** part of this repository and must not be added to `public/`.
