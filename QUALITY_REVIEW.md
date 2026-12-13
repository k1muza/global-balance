# Quality review

Review carried out on 14 December 2026 against the production build (`npm run build` + `npm run preview`), using headless Chrome 158 via Playwright.

## Test results (actually executed)

| Check                                                                                                            | Result                                                                                     |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `npm run build`                                                                                                  | 12 pages built, no errors                                                                  |
| `astro check` (TypeScript, strictest)                                                                            | 0 errors, 0 warnings, 0 hints                                                              |
| `eslint .`                                                                                                       | 0 problems                                                                                 |
| Playwright (`npm test`), desktop 1440px + Pixel 7 projects                                                       | **82 passed**, 12 skipped (viewport-specific tests skipped on the other project), 0 failed |
| axe-core WCAG 2.0/2.1/2.2 A & AA, all 11 routes × 2 viewports                                                    | 0 violations                                                                               |
| Horizontal overflow, all routes at 1920/1440/1280/1024/768/430/390/375/320px                                     | none                                                                                       |
| Console errors, failed requests, broken images, internal links                                                   | none                                                                                       |
| Unique titles and meta descriptions                                                                              | 11/11 unique                                                                               |
| Sensitive-content scan of `dist/` (bank details, reference names/numbers, placeholder emails, quotation amounts) | none found                                                                                 |

Playwright coverage: every route, desktop dropdown (mouse + keyboard + Escape), mobile menu, skip link, focus outline, catalogue filtering, `?category=` deep links, search and empty state, product → quote preselection, service → quote preselection, validation and error summary, email enquiry generation (mailto subject/body), copy to clipboard, contact tel/mailto/directions links, custom 404 (status 404, `noindex`), image loading, overflow, touch target size.

## Lighthouse (Lighthouse 12, mobile emulation with throttling, local preview server)

| Page                             | Perf | A11y | Best practices | SEO | LCP   | CLS   |
| -------------------------------- | ---- | ---- | -------------- | --- | ----- | ----- |
| `/`                              | 97   | 100  | 100            | 100 | 2.5 s | 0.001 |
| `/solutions/technology-security` | 100  | 100  | 100            | 100 | 1.7 s | 0.001 |
| `/products`                      | 100  | 100  | 100            | 100 | 1.5 s | 0     |
| `/request-quote`                 | 100  | 100  | 100            | 100 | 1.7 s | 0.034 |

Desktop preset scored 100 in all four categories on the pages tested. Local measurements exclude real network latency and CDN behaviour; re-measure after deployment.

## Findings and remediation

| ID  | Pri | Finding                                                                                                                      | Fix                                                                                               |
| --- | --- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| F1  | P0  | Hero and division-panel images did not render on desktop: `relative` and `absolute` classes conflicted on the image wrapper. | `Photo` and `DivisionPlate` only add `relative` when no absolute position is supplied.            |
| F2  | P1  | Mobile LCP 3.9 s on photo-led pages (AVIF decode + render-blocking CSS); 208 KB favicon PNG.                                 | WebP only, CSS inlined, icons re-encoded (512px 31 KB, 192px 9 KB). LCP now 2.5 s, score 88 → 97. |
| F3  | P1  | Colour contrast failures: small plate labels on green, decorative numerals in `navy-100`, `subtle` grey on off-white.        | Label colours raised, numerals darkened, `--color-subtle` changed to `#586377`.                   |
| F4  | P2  | Supply "technical plate" cropped vertically in wide, short panels; labels collided with icons on mobile.                     | Grid sized with container query units; labels hidden in short containers.                         |
| F5  | P2  | Product filter row scrolled horizontally on desktop, hiding "Domestic & DIY".                                                | Filters wrap on large screens; search moves beside them only at ≥1280px.                          |
| F6  | P2  | Uneven photo mosaics (gaps) on Home and Construction pages.                                                                  | Explicit grid rows and aspect ratios.                                                             |
| F7  | P2  | Division hero repeated the index number ("02" outline + "02 — Build").                                                       | Eyebrow shows the verb only.                                                                      |
| F8  | P3  | Slanted tail of primary buttons overhung full-width buttons on phones.                                                       | Tail hidden on full-width buttons and below 640px.                                                |
| F9  | P3  | Duplicate "Related capabilities" markup on three division pages.                                                             | Moved into `DivisionPage`.                                                                        |
| F10 | P3  | `astro check` failed to run (language-server / compiler version mismatch).                                                   | Pinned `@astrojs/language-server` 2.16.16 via `overrides`.                                        |

## Visual review notes (creative-director pass)

Two passes on real screenshots at 1440px and 390px for every page and the open mobile menu. Strengths: navy/green hierarchy taken from the logo, the slanted "banner" motif from the logo reused for eyebrows and button ends, square-cornered editorial grids instead of rounded cards, numbered division system (01 Supply / 02 Build / 03 Innovate) carried through navigation, homepage and division pages. Each division page has its own middle section (catalogue index and ordering steps; approach and delivery stages; example applications and four-step method).

## Remaining limitations

1. **No Unsplash photography.** The build environment could not reach Unsplash and the browser connection failed, so the Hardware and Technology divisions use illustrated plates rather than photographs. This is the most significant gap against the brief; see `IMAGE_CREDITS.md` for the drop-in procedure.
2. All photographs come from the company profile at about 1000px wide, which limits how large they can be shown sharply. The hero layout is designed around this (split layout, not full-bleed).
3. Accessibility was checked with axe and keyboard tests; no screen-reader testing with NVDA/VoiceOver was performed. This is not a claim of full WCAG conformance.
4. The mailto workflow depends on the visitor having an email application configured; the copy fallback covers other cases.
5. Business details listed in `CONTENT_ASSUMPTIONS.md` need owner confirmation before launch.

## Scorecard (honest self-assessment)

| Dimension                  | Weight |     Score | Notes                                                                               |
| -------------------------- | -----: | --------: | ----------------------------------------------------------------------------------- |
| Visual design              |    25% |        80 | Strong system and composition; two divisions lack photography                       |
| Brand consistency          |    10% |        92 |                                                                                     |
| Content quality & accuracy |    10% |        90 | Conservative; owner approval of adapted vision/mission needed                       |
| Functionality              |    15% |        94 |                                                                                     |
| Mobile experience          |    10% |        90 |                                                                                     |
| Performance                |    10% |        95 |                                                                                     |
| Accessibility              |    10% |        92 | Automated + keyboard only                                                           |
| Maintainability            |     5% |        93 |                                                                                     |
| SEO                        |     5% |        90 | Canonical/sitemap need a confirmed domain                                           |
| **Weighted total**         |        | **≈ 89%** | Rises above 90% once suitable photography is added to the two illustrated divisions |
