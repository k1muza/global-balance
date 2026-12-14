# Remediation evidence

Captured on 14 December 2026 against the remediated production build (`next start`, no
`PUBLIC_SITE_URL`) on a local port. All quote values used in testing are synthetic, and no enquiry was
sent. Compare with the baseline in `../review-evidence/`.

## Screenshots

| Path                                                                | Contents                                                                                                                                  |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `screenshots/<page>-1440.jpg`, `screenshots/<page>-390.jpg`         | Full-page captures of all 12 pages (including the 404 at `/does-not-exist`) at 1440×900 and 390×844. Made with `scripts/screenshots.mjs`. |
| `states/desktop-solutions-menu.jpg`                                 | Mega Solutions menu open at 1440                                                                                                          |
| `states/desktop-catalogue-empty.jpg`                                | Catalogue empty state for an unknown term                                                                                                 |
| `states/desktop-quote-errors.jpg`, `states/desktop-quote-draft.jpg` | Linked error summary, and a prepared email draft (synthetic values)                                                                       |
| `states/mobile-home-viewport.jpg`, `states/home-320-viewport.jpg`   | First mobile viewport at 390×844 and 320×700: offer and quote action visible                                                              |
| `states/mobile-menu-open.jpg`                                       | Mobile menu open at 390                                                                                                                   |
| `states/mobile-quote-viewport.jpg`                                  | Quote page first viewport: direct contact options before the form                                                                         |
| `states/mobile-quote-no-js.jpg`                                     | Quote page with JavaScript disabled: no form element, disabled fields, email and phone shown                                              |

State captures were made with `scripts/capture-states.mjs`.

## Data

| File                                                       | Contents                                                                                                                                                                                           |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `playwright-results.txt`                                   | Final run of the full Playwright suite (desktop and mobile projects)                                                                                                                               |
| `seo-fixture-origin.json`                                  | Release metadata check of a build made with `PUBLIC_SITE_URL=https://www.gbi-fixture.co.zw`: canonicals, OG image, JSON-LD types, breadcrumbs, sitemap, robots and 404                             |
| `lighthouse-ab.json`                                       | Lighthouse 12.8.2 mobile (default simulated throttling): baseline commit `888282e` and the remediated build, measured interleaved on the same machine, three rounds per route                      |
| `lighthouse-remediated-pages.json`                         | Lighthouse 12.8.2 desktop preset, one run on each of six remediated routes, all four categories                                                                                                    |
| `quote-validation-ab.json`                                 | First quote validation (empty submit) at 390 px with 4× CPU: six samples per batch, batches alternating between the baseline and remediated builds                                                 |
| `performance-baseline.json`, `performance-remediated.json` | `scripts/measure-performance.mjs`: three cold navigations per route on two profiles (desktop unshaped, and 390×844 with 150 ms latency, 400/200 kbit/s and 4× CPU), with the quote validation time |

The baseline was rebuilt from commit `888282e` in a scratch directory with identical dependency versions
and served alongside the remediated build, so both were measured under the same host conditions. Host CPU
load varied during the session; the Lighthouse `benchmarkIndex` is recorded in each run.
