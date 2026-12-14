# Website review evidence

Captured 14 December 2026 against the current Next.js production build on `127.0.0.1:4338`. All quote values used in browser testing are synthetic. The full review links directly to desktop and mobile captures for all 12 pages. The source profiles, logo and quotation were consulted locally and are excluded from this directory.

## Screenshots

- `desktop-<page>.jpg` and `mobile-<page>.jpg` are full-page captures at 1440×900 and 390×844 respectively. The two 404 captures use `/review-nonexistent`.
- `home-320.jpg`, `home-768.jpg` and `home-1024.jpg` show the first 900 CSS pixels at different responsive breakpoints.
- [Open mobile menu](mobile-menu-open.jpg) and [desktop Solutions menu](desktop-solutions-menu.jpg) show the interactive navigation. The focus sequence in `interactions.json` demonstrates the obscured-focus defect.
- [Empty catalogue](desktop-catalogue-empty.jpg), [quote errors](desktop-quote-errors.jpg), [quote draft with manual copy](desktop-quote-draft.jpg) and [quote with scripts unavailable](mobile-quote-no-js.jpg) show interaction states. The local HTTP evidence provides the exact no-script failure.

## Test records

| File | Contents |
| --- | --- |
| [playwright-results.txt](playwright-results.txt) | Existing desktop and mobile projects run against the separate production server. Only test server/output configuration was overridden outside the repository. |
| [route-review.json](route-review.json) | Rendered titles, headings, links, image decoding, network and axe checks. All images were made eager for the full-page capture and decode check. Use the performance data for natural loading order. |
| [responsive.json](responsive.json) | Twenty-four baseline image captures are supplemented by 108 route/width geometry records. Object coordinates and sizes are CSS pixels. |
| [interactions.json](interactions.json) | Desktop and mobile menus, keyboard focus and history, catalogue search/reset, all product quote contexts, validation and clipboard fallbacks. Directions request intercepted locally. |
| [customer-journeys.json](customer-journeys.json) | Quote preselection and existence of phone alternatives at the end of the six buyer journeys. |
| [accessibility-details.json](accessibility-details.json) | Computed quote-field contrast, keyboard error summary at 320px and the reduced-motion check. |
| [quote-script-unavailable.json](quote-script-unavailable.json) | Recorded native GET containing synthetic name, email, phone and requirement fields, with JavaScript disabled. |
| [performance.json](performance.json) | Three cold navigations per route/profile for four routes, plus transfer breakdown, LCP element and sampled interaction timings. `observedBlockingMs` is a measured proxy on a defined window. |
| [lighthouse-mobile.json](lighthouse-mobile.json) | Standard mobile simulation, one Lighthouse 12.8.2 run per sampled route with audit values and settings. |
| [release-metadata-fixture.json](release-metadata-fixture.json) | Canonicals, social URLs, breadcrumb JSON-LD, sitemap and robots output from a separate production build with a fixture origin. |
