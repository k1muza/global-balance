# Global Balance Investments: website remediation report

_14 December 2026. Covers findings GBI-001 to GBI-014 from `WEBSITE_INDEPENDENT_REVIEW.md` and work
packages WP-01 to WP-08 from `WEBSITE_REMEDIATION_PLAN.md`._

**Outcome:** all P0 and P1 findings are resolved, and every P2 and P3 finding is resolved or has a safe
interim treatment that depends only on business information. The weighted score rises from
**66.5 to 89.9/100** (section 3), just short of the 90 target; the remaining gap is mostly content and
proof that only the business can supply. Release is held only for owner-side items: the production domain,
an address check, and confirmation of a few facts (section 10). No public deployment was made, and no
real enquiries were sent.

## 1. What changed, in brief

- **Architecture (GBI-012):** the site was frozen Astro HTML injected through `dangerouslySetInnerHTML`, with
  business data duplicated across HTML, JSON and scripts. It is now typed React server components with
  one data layer (`src/data/*`). Every page is still prerendered as static HTML, and no runtime
  dependencies were added. This was the smallest change that made the copy, layout, safety and SEO work
  maintainable, and it removes the legacy `public/_astro/` bundle, including the old quote script.
- **Enquiry safety (GBI-001):** the quotation form exists as a `<form>` only after its JavaScript handler
  is attached. Until then the visitor sees disabled fields plus the email address and phone numbers, so
  typed details can never be submitted into a URL.
- **Offer and hierarchy (GBI-003/004/008):**
  - New home hero naming all three activities, with the quote action in the first mobile viewport.
  - Three equal division cards, and division pages that lead with what buyers ask for.
  - A Technology page with separate software and security enquiry paths.
  - Home is now 6,121 px tall at 390 px wide (was 14,378).
- **Brand character (owner request):**
  - Restored the navy top ribbon (motto, location, phones and email).
  - The Solutions dropdown is now a mega menu, with numbered divisions and a quick-links panel.
  - Primary buttons have slanted tips; outline buttons get an angled green accent.
  - Division pages carry outlined 01/02/03 numerals, and the angled split returns to the home hero and
    page intros.
- **Photography (GBI-002):** per the owner's instruction, the company's own site photographs are used
  wherever one fits: Build tiles, About, Construction (intro and an "On site" gallery), Experience and
  Solutions. Credited Unsplash photographs fill the gaps for Supply and Innovate. Every caption names its
  source.
- **Quote form (GBI-005/014):**
  - Validation runs on submit, with a linked error summary.
  - Short requests ("50 bags cement") are accepted, and formatted Zimbabwean numbers validate.
  - Drafts clear when edited; copy works, with a manual fallback when the clipboard is blocked.
  - Field borders now measure 4.1:1 contrast.
- **Mobile menu (GBI-006):** while it is open, the page behind, the footer, the skip link and the ribbon
  are `inert`, with scroll locked. It closes on Escape, navigation, history and resize to desktop.
- **Catalogue (GBI-007):**
  - Search sits above wrapping filter buttons, with synonyms (PPE, fixings, welder).
  - Word-order-independent matching.
  - URL state survives reload, and the reset keeps unrelated parameters.
  - All 20 categories link to a preselected quote.
- **SEO (GBI-011):** a single route registry drives titles, descriptions, canonicals, the sitemap,
  breadcrumbs and JSON-LD (LocalBusiness, BreadcrumbList, Service, ItemList). Everything absolute is gated
  on a validated `PUBLIC_SITE_URL`. See `SEO_STRATEGY.md`.

## 2. Finding status matrix

| Finding                                         | Priority | Status                                  | Changes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Evidence                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------- | -------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GBI-001 Quote GET leak with scripts unavailable | P0       | **Resolved**                            | Server HTML holds no `<form>`, only a disabled fieldset (`QuoteFormFallback`) with email and phone links. The live `<form noValidate>` renders client-side and only prepares a `mailto:` draft on the device. Privacy text describes this exactly.                                                                                                                                                                                                                                                                                                                   | `tests/enquiry.spec.ts` "quotation form safety (GBI-001)": JavaScript disabled, scripts failing to load, hydration delayed. Each checks for no form element, disabled fields, and no request URL or body containing the synthetic values after click and Enter. `remediation-evidence/states/mobile-quote-no-js.jpg` |
| GBI-002 Imagery, provenance and balance         | P1       | **Resolved**                            | Company photos restored as the owner's own and preferred (6 files; captioned "Photo: Global Balance Investments"). Six credited Unsplash photos are used only where no company photo exists. No route repeats another's intro photo. The social card is typographic, with no photo. Rights record in `IMAGE_CREDITS.md`.                                                                                                                                                                                                                                             | Screenshots for all 12 pages at 1440/390 (`remediation-evidence/screenshots/`); test "every photo caption names its source"; test "Build pages lead with company photographs"                                                                                                                                        |
| GBI-003 Hero, hierarchy and early routes        | P1       | **Resolved**                            | New hero: "Industrial supplies, construction support and technology." with the quote and divisions actions first. Three peer division cards; catalogue search shortcut and family links early; Solutions jump navigation to the three divisions.                                                                                                                                                                                                                                                                                                                     | Tests "offer and quote action are in the first viewport at 320×700 / 390×844", "three divisions are presented as equal peers"; `states/home-320-viewport.jpg`, `states/mobile-home-viewport.jpg`                                                                                                                     |
| GBI-004 Technology & Security page              | P1       | **Resolved**                            | Short dual-offer hero, four service cards, each with its own preselected quote link and prompt, and a "what to include in your brief" section. Claims limited to the four verified services, with no CCTV or access-control claims.                                                                                                                                                                                                                                                                                                                                  | Contextual-link tests (technology ×2, with reload) in `enquiry.spec.ts`; `screenshots/solutions_technology-security-*.jpg`                                                                                                                                                                                           |
| GBI-005 Quote validation and draft behaviour    | P1       | **Resolved**                            | Requirements need 3+ characters; phone accepts `+`, spaces and `().-` with 7–15 digits; optional email checked only if present. Errors clear only while typing (never on blur), so the first click after a correction works. Linked, focused error summary. Edits clear a stale draft. Copy success and denial fallback.                                                                                                                                                                                                                                             | Quote-behaviour tests in `enquiry.spec.ts` (blank, malformed email, punctuation-only phone, formatted phone, short request, decoded mailto, no network, first click, stale draft, clipboard allow/deny); `states/desktop-quote-errors.jpg`, `states/desktop-quote-draft.jpg`                                         |
| GBI-006 Mobile menu focus                       | P1       | **Resolved**                            | The overlay is positioned below the measured header. Covered content (main, footer, skip link, ribbon) is `inert`; the page scroll is locked. Escape returns focus to the toggle. Closes on route change, history and resize to 1024 px or wider.                                                                                                                                                                                                                                                                                                                    | Tests "mobile menu keeps keyboard focus on visible elements at 320/390/768px" (22 Tab and 22 Shift+Tab presses each), "closes on navigation, history and resize", "open mobile menu has no axe violations"; `states/mobile-menu-open.jpg`                                                                            |
| GBI-007 Catalogue                               | P2       | **Resolved**                            | Search above filters; filters wrap (no hidden chips); synonyms; token matching in any order; `?category=` and `?q=` in the URL via `replaceState`; reset clears only its own parameters; empty state with clear and "send us your list" actions; 20 category quote links preselect.                                                                                                                                                                                                                                                                                  | Catalogue tests in `enquiry.spec.ts` (grind, FASTENERS, angle grinder, grinder angle, PPE, fixings, unknown term, reset plus reload preserving `utm_source`, all 20 links); `states/desktop-catalogue-empty.jpg`                                                                                                     |
| GBI-008 Editorial accuracy and internal pages   | P2       | **Resolved**                            | About cut to story, mission, facts and principles (5,547 px at 390, was 10,522). Construction leads with renovations, project management and specialist support, with partner scope beside each item. Experience leads with minor works and its quote. Claims traced to the profile, brief and quotation (`CONTENT_ASSUMPTIONS.md`).                                                                                                                                                                                                                                 | `screenshots/about-*`, `solutions_construction-engineering-*`, `experience-*`; test "internal links resolve"                                                                                                                                                                                                         |
| GBI-009 Contact accuracy and privacy            | P2       | **Alternative remediation implemented** | Phone and email cards first on Contact; NAP identical in the ribbon, footer, Contact and schema (all read from `src/data/site.ts`). The map link searches the full address and is labelled as an area search, with "call to confirm before visiting". Privacy states only what the site does; unverifiable retention and marketing claims were removed. No WhatsApp number or hours inferred.                                                                                                                                                                        | Test "contact links use the published details"; `screenshots/contact-390.jpg`. The exact pin, mailbox practice and legal review stay with the owner (section 10)                                                                                                                                                     |
| GBI-010 Mobile performance                      | P1       | **Resolved**                            | Text-first mobile hero with small, correctly sized photo tiles (no 117 kB hero image); one web font (Manrope, for headings, buttons and navigation) with the system UI font for body text; legacy scripts removed; quote note rendered server-side so it is not a late LCP. Constrained Home: LCP 8.75 s to 2.79 s; transfer 416 kB to 273 kB (34% below the review's 411 kB). Secondary aims missed: Lighthouse LCP is 2.65 s on Home and 2.61 s on Technology (goal 2.5 s); quote validation is level with the baseline but not reliably under 200 ms (section 6). | Section 6; `remediation-evidence/performance-*.json`, `lighthouse-*.json`                                                                                                                                                                                                                                            |
| GBI-011 SEO and release metadata                | P2       | **Resolved**                            | Route registry for titles and descriptions; canonicals, sitemap, robots sitemap line, absolute OG and schema URLs emitted only for a validated `https://` origin; BreadcrumbList on every inner page; LocalBusiness `@graph` with a stable `@id`; 404 has its own title, HTTP 404 and `noindex`.                                                                                                                                                                                                                                                                     | Fixture-origin build verified: 11 canonicals, 11 sitemap entries, robots line, absolute OG image, breadcrumb items, no localhost (`remediation-evidence/seo-fixture-origin.json`). Tests: unique titles and descriptions, no canonical without an origin, 404 noindex, JSON-LD parses on every route                 |
| GBI-012 Engineering and deployment              | P2       | **Resolved**                            | Typed server components plus a shared data layer; `src/content/`, `src/scripts/`, `public/_astro/` and the split script removed; `public/` holds only icons and the OG card. One contact value change updates the visible site and schema together. Static rendering kept (15/15 prerendered).                                                                                                                                                                                                                                                                       | `npm run build`, `tsc`, `eslint`, `npm audit` (0 vulnerabilities); probes for `/.env`, `/package.json`, review files and the old quote script all return 404                                                                                                                                                         |
| GBI-013 Presentation polish                     | P3       | **Resolved**                            | The tagline is readable text in the footer. Decorative numerals are `aria-hidden`, so link names stay clean. Ribbon links have 28 px hit areas (were about 19 px). The 404 offers Home, Products and the three divisions, with one secondary "Contact us". Reduced-motion rules. Visible focus outline on all controls.                                                                                                                                                                                                                                              | axe (tags wcag2a, wcag2aa, wcag21aa, wcag22aa) clean on all 11 routes, desktop and mobile, plus the open menu; test "focus indicators are visible"; touch-target test; `screenshots/does-not-exist-*.jpg`                                                                                                            |
| GBI-014 Quote field contrast                    | P1       | **Resolved**                            | Field border token `#6e7c91` (4.1:1 on white); the invalid state is a 2 px red border plus error text; focus is a navy border plus a 3 px green outline. Labels and hints are in body and muted ink.                                                                                                                                                                                                                                                                                                                                                                 | Test "field boundaries reach 3:1 contrast in normal, focused and invalid states" (computed styles via canvas sRGB); Lighthouse accessibility 100 on the quote page                                                                                                                                                   |

## 3. Scorecard

Weights are from the remediation brief. The baseline is the independent review's per-dimension score
re-weighted with these weights (66.27 under the review's own weights; 66.54 here). Scores are judged
against an agency release standard, not against the baseline. A dimension that still depends on
missing business inputs is not scored as complete.

| Dimension         | Weight | Before | After | Weighted after | Why not higher                                                                                                    |
| ----------------- | -----: | -----: | ----: | -------------: | ----------------------------------------------------------------------------------------------------------------- |
| Visual design     |    25% |     68 |    88 |          22.00 | Supply and Innovate still rely on stock photography; no product or installation photos of the company's own       |
| Copywriting       |    15% |     66 |    88 |          13.20 | Several facts await owner confirmation (`CONTENT_ASSUMPTIONS.md`); no case studies to make claims concrete        |
| Functionality     |    15% |     67 |    95 |          14.25 | Enquiries still depend on the visitor's email app (by design, until a form endpoint is approved)                  |
| Brand identity    |    10% |     75 |    92 |           9.20 | Logo on site overalls unconfirmed; no brand photography for two divisions                                         |
| Mobile experience |    10% |     64 |    91 |           9.10 | Construction and Products remain long on mobile (7,997 and 8,051 px) because of the gallery and 20 category cards |
| SEO               |    10% |     67 |    88 |           8.80 | No production domain, Search Console, Business Profile or local citations yet; technical SEO is complete          |
| Commercial        |     5% |     62 |    84 |           4.20 | No testimonials, named projects or certifications to publish; mailto-only conversion                              |
| Performance       |     5% |     52 |    90 |           4.50 | Lighthouse LCP 2.6 s on two routes (goal 2.5 s); quote validation not reliably under 200 ms on this host          |
| Accessibility     |     3% |     69 |    94 |           2.82 | No manual screen-reader pass (NVDA or VoiceOver)                                                                  |
| Maintainability   |     2% |     61 |    92 |           1.84 | Content lives in TypeScript data files, so edits need a developer and a rebuild                                   |
| **Overall**       |   100% |  66.54 |       |      **89.91** | Target 90: narrowly missed                                                                                        |

The 90 target is missed by 0.1. The scores were not adjusted to reach it. The largest remaining gains are
owner-side: company photographs for Supply and Innovate, confirmed facts and project proof, and the
production domain with Search Console and a Business Profile (section 10).

## 4. Visual and brand improvements

| Area           | Before                                                                         | After                                                                                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header         | Utility strip and plain dropdown                                               | Navy ribbon ("**Supply.** Build. Innovate.", location, both phones, email); mega Solutions menu with numbered divisions and a navy quick-links panel; slanted "Request a quote" button |
| Home           | 14,378 px mobile; survey photo before the offer; repeated service lists        | 6,121 px; offer and quote first; Supply/Build/Innovate photo tiles; three peer division cards; catalogue search; one facts block plus a 3-step quotation process                       |
| Photography    | Construction photos everywhere; illustrated plates for Hardware and Technology | Company photos for Build and About; Unsplash only for Supply and Innovate; a dedicated "On site" gallery of company photos on Construction                                             |
| Division pages | Long heroes, repeated lists                                                    | Outlined 01/02/03 numerals, short intros, concrete actions, quote links per category or service                                                                                        |
| Buttons        | Flat rectangles                                                                | Slanted-tip primary buttons; outline buttons with an angled green accent; full-width variants stay inside the gutter (tested)                                                          |

Mobile page heights at 390 px (full-page captures of the final build):

| Page         | Before | After                                  |
| ------------ | ------ | -------------------------------------- |
| Home         | 14,378 | 6,121                                  |
| About        | 10,522 | 5,547                                  |
| Construction | 10,458 | 7,997 (now includes the photo gallery) |
| Hardware     | 9,799  | 6,964                                  |
| Technology   | 9,295  | 5,567                                  |
| Experience   | 9,547  | 6,119                                  |
| Products     | 8,863  | 8,051 (20 category cards)              |
| Solutions    | 7,068  | 5,338                                  |
| Quote        | 3,977  | 3,534                                  |
| Contact      | 3,735  | 2,852                                  |
| Privacy      | 4,078  | 3,204                                  |
| 404          | 2,462  | 1,996                                  |

Two visual self-review passes were made:

- **Pass 1** fixed:
  - grey edges on the Solutions jump navigation;
  - wrapping hardware buttons;
  - long family link text;
  - an unfinished-building photo under "Minor renovations";
  - 404 alignment;
  - placeholder truncation;
  - footer list length on mobile.
- **Pass 2** (after restoring the brand features) fixed:
  - the ribbon phone clipping at 320 px and the email clipping at 768 px;
  - full-width slanted buttons overshooting the gutter;
  - the home photo note crossing the hero's green diagonal;
  - a cluttered crop on the Construction intro photo;
  - one hero photo repeated across routes.

  Each layout fix has a regression test.

## 5. Tests and build

| Check                                    | Result                                                                                                                                                                     |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`                          | Passed: 15/15 routes prerendered as static content                                                                                                                         |
| `tsc --noEmit`, `eslint .`, Prettier     | Passed with no errors                                                                                                                                                      |
| `npm audit`                              | 0 vulnerabilities                                                                                                                                                          |
| Playwright (desktop and mobile projects) | **167 passed, 0 failed, 19 skipped** (186 listed; skipped cases are viewport-specific and run in the other project). Output: `remediation-evidence/playwright-results.txt` |
| axe-core in Playwright                   | No violations on 11 routes, desktop and mobile, and on the open mobile menu                                                                                                |

New or rewritten regression tests cover each finding:

- **Enquiry safety (GBI-001):** JavaScript disabled, scripts failing to load and hydration delayed. Each
  asserts no `<form>`, disabled fields and no request carrying the synthetic values.
- **Quote behaviour and contrast (GBI-005, GBI-014):** validation formats, a short request, the first
  click after a correction, the stale draft, clipboard allow and deny, and 3:1 field boundaries in the
  normal, focused and invalid states.
- **Mobile menu (GBI-006):** focus containment at 320, 390 and 768 px; closing on navigation, history and
  resize.
- **Catalogue (GBI-007):** search, synonyms, URL state, reset and all 20 category links.
- **SEO (GBI-011):** unique titles and descriptions, no canonical without an origin, a 404 with
  `noindex`, and JSON-LD parsing on every route.
- **Layout and brand:** no overflow at nine widths; the ribbon fits at six widths; slanted button tips stay
  inside the gutter; photo captions name their source; Build pages lead with company photographs.

One test was adjusted during the final run. The no-JavaScript safety test forced clicks on disabled
fields, and after the layout change, Playwright's scroll put the field under the sticky header, so the
click landed on the logo link. The test now uses a tall viewport. Its assertions are unchanged, and it
passed 6 of 6 repeated runs.

## 6. Performance

Measured on the owner's laptop (Intel i7-1255U) with other applications running. The original build
(commit `888282e`) was rebuilt in a scratch folder and served beside the remediated build, and runs
alternated between them so both saw the same host load.

**Lighthouse 12.8.2, mobile, median of three interleaved rounds** (`remediation-evidence/lighthouse-ab.json`):

| Route      | Performance (before → after) | LCP before → after | TBT after | CLS after | Page weight before → after |
| ---------- | ---------------------------- | ------------------ | --------: | --------: | -------------------------- |
| Home       | 90 → **96**                  | 3.47 s → 2.65 s    |     90 ms |         0 | 554 → 239 KiB              |
| Products   | 93 → **97**                  | 2.86 s → 2.36 s    |    113 ms |         0 | 275 → 216 KiB              |
| Quote      | 94 → **97**                  | 2.90 s → 2.40 s    |    117 ms |         0 | 307 → 227 KiB              |
| Technology | 89 → **96**                  | 2.84 s → 2.61 s    |    127 ms |         0 | 267 → 239 KiB              |

Accessibility, best practices and SEO scored 100 in every run on both builds. Against the brief's
targets (performance 90, the others 95), every audited route meets all four.

**Lighthouse desktop, remediated** (`lighthouse-remediated-pages.json`): 100 in all four categories on
Home, Products, Quote, Technology, Construction and Contact.

**Constrained lab profile** (390×844, 150 ms latency, 400/200 kbit/s, 4× CPU; three cold loads;
`performance-baseline.json`, `performance-remediated.json`):

| Route      | LCP median before → after | Transfer before → after | Max CLS after |
| ---------- | ------------------------- | ----------------------- | ------------- |
| Home       | 8.75 s → **2.79 s**       | 416 → **273 kB**        | 0.011         |
| Products   | 2.87 s → 2.79 s           | 295 → 225 kB            | 0.025         |
| Quote      | 2.72 s → 2.40 s           | 282 → 244 kB            | 0             |
| Technology | 2.75 s → 2.83 s           | 287 → 243 kB            | 0             |

Against the plan's targets:

| Target                                          | Result                                                                                                                                                                                   |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constrained Home LCP ≤ 4.0 s                    | **Met:** 2.79 s median (2.33–2.84 s)                                                                                                                                                     |
| Home transfer ≥ 30% below 411 kB                | **Met:** 273 kB, 34% below                                                                                                                                                               |
| Lighthouse LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1 | TBT and CLS met everywhere; LCP met on Products and Quote, **missed** on Home (2.65 s) and Technology (2.61 s)                                                                           |
| Quote validation < 200 ms (constrained)         | **Not reliably met.** On this host both builds measure about 165–210 ms medians, with samples from 56 to 296 ms (`quote-validation-ab.json`); the review recorded 240–280 ms on its host |

What changed:

- **The hero image no longer dominates.** The old 117 kB hero photo was the mobile LCP. The hero is now
  text first, with three small photo tiles sized by `srcset`/`sizes`, so the H1 paints first.
- **One web font.** Inter (49 kB) was removed. Body text uses the system UI font (Segoe UI, Roboto or
  San Francisco), which appears immediately. Manrope keeps the brand character in headings, buttons and
  navigation. The plan allowed both families only if they fit the budget, and they did not.
- **Legacy code gone.** The frozen Astro assets and the global quote script are removed. The quote note
  is server-rendered, so it is no longer a late LCP element.

Why Home and Technology LCP sit about 0.1 s over 2.5 s: Lighthouse models the H1 (or the Technology
intro photo) painting after the framework's roughly 157 kB of shared JavaScript and the font. Going
further would mean dropping Manrope or changing framework, and both were judged worse trade-offs than
0.1 s of simulated LCP. The validation time is mostly React re-rendering the form and moving focus to the
error summary under a 4× CPU slowdown. On an unthrottled desktop it takes 40–104 ms.

## 7. Accessibility

- axe-core (tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) reports no violations on all 11 routes at desktop and mobile
  sizes, or on the open mobile menu.
- Lighthouse accessibility is 100 on every page measured.
- Keyboard checks:
  - the skip link moves focus to `<main>`;
  - focus outlines are visible on every control;
  - the mega menu opens and closes by keyboard and returns focus;
  - mobile menu focus stays inside visible content at 320, 390 and 768 px.
- Error handling and contrast: quote errors are linked from a focused summary with `role="alert"`; field
  boundaries are at least 3:1 and text is AA.
- **Not done:** manual screen-reader passes (NVDA, VoiceOver). Recommended before launch.

## 8. SEO

See `SEO_STRATEGY.md` for keyword research (qualitative, with no fabricated volumes), competitors,
the page-to-keyword map, implementation detail and owner instructions for Search Console, Bing and Google
Business Profile.

- **Without `PUBLIC_SITE_URL`:** the build warns and publishes no canonical, sitemap or absolute social
  URLs, so no development origin can leak.
- **Fixture origin `https://www.gbi-fixture.co.zw`:** all 11 pages have correct self-canonicals; the
  sitemap lists 11 URLs; `robots.txt` advertises it; the OG image is absolute; breadcrumb items and the
  LocalBusiness `@id`/`url` are absolute; the 404 returns status 404 with `noindex, follow`, the title
  "Page not found | Global Balance Investments" and no canonical.
- **Lighthouse SEO:** 100 on every page measured.

## 9. Security and confidentiality

- `npm audit`: 0 vulnerabilities, in both the production tree and the full tree.
- Nothing private is served: `/.env`, `/package.json`, README, review documents, the review evidence and
  the old `_astro` quote script all return 404. `public/` holds only icons and the OG card.
- No bank details, quotation amounts, third-party names or telephone numbers, personal email addresses,
  sample references or source documents are published.
- One personal address was mentioned in the old `CONTENT_ASSUMPTIONS.md` and has been removed from the
  current file. It remains in git history (commit `144f053`). Rewrite history before making the
  repository public, if that matters.
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`,
  `Permissions-Policy`. There are no third-party scripts, analytics or cookies.
- Testing used only synthetic quote data. No email was sent and no external form endpoint exists.

## 10. Outstanding external dependencies

These need business information, rights or account ownership. Each has a safe interim treatment in place.

| Item                                                                     | Interim treatment                                   | Owner action                                                        |
| ------------------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------------- |
| Production domain                                                        | No canonical, sitemap or absolute URLs published    | Register the domain; build with `PUBLIC_SITE_URL=https://…`         |
| Address spelling (Newcern / Newcerny) and map pin                        | "Newcern" used; map link labelled as an area search | Confirm the spelling; supply a pin to set `mapConfirmed`            |
| Logo on the survey-team overalls                                         | Photo used with a neutral caption                   | Confirm the logo is the company's or may be shown                   |
| "Computer security systems" scope (CCTV, access control, cybersecurity?) | Company wording only; no CCTV claims                | Confirm the scope; then extend the Technology page and its keywords |
| Opening hours, WhatsApp                                                  | Not published                                       | Supply if wanted                                                    |
| Privacy practice (mailbox, retention)                                    | Only factual statements published                   | Review with the operator and an adviser                             |
| Search Console, Bing, Google Business Profile                            | Not created (no accounts made)                      | Follow `SEO_STRATEGY.md` section 7                                  |
| Screen-reader testing                                                    | Not performed                                       | Run NVDA/VoiceOver passes before launch                             |

## 11. Evidence index

See `remediation-evidence/README.md`.
