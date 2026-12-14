# SEO strategy: Global Balance Investments

_December 2026. Covers the Next.js site in this repository._

## 1. Scope and limits of the research

- The research used a general web search engine. It is US-based, not google.co.zw, and shows no Maps
  results, local pack or ads, so result order is only a rough guide to Zimbabwean rankings.
- **No search volumes, keyword difficulty or competitor traffic figures were available, and none are
  quoted here.** Every judgement below is qualitative, based on which pages ranked and how they were
  worded.
- 24 commercial queries were run across the three divisions. No accounts were created, no listings were
  claimed and no businesses were contacted.

Once the site is live, replace these judgements with real data from Google Search Console (queries and
impressions for the domain) and, if budget allows, a keyword tool set to Zimbabwe.

## 2. What ranks, by division

### Supply: hardware and industrial supplies

- **What ranks:** mostly directories: GoAfrica Online (hardware stores, industrial equipment and PPE
  categories), the SMEAZ business directory, Zimplaza, findglocal, bizbwana and Dun & Bradstreet. Trade
  press (Structure & Design) and news coverage also appear. For "hardware … quotation", public tender
  and RFQ documents ranked, from institutions and UN agencies.
- **Competitors seen:** Electrosales Hardware, Nyati Hardware, Runyard Hardware & Engineering, Casstech,
  Star Safety, ZimReflective, Afroquest, CT Bolts (Zimplow), Triangle Fastenery and Hilti Zimbabwe. Many
  appear only through directory or news pages, not their own websites.
- **Gap:** "welding equipment suppliers Zimbabwe" returned no Zimbabwean supplier, only South African
  and regional firms. This may be an opportunity, but without volume data it is unconfirmed.
- **Intent:** commercial and local, plus institutional procurement ("supply and delivery of…",
  "request for quotation").
- **Local wording:** hardware, general hardware, industrial supplies, engineering spares, safety wear,
  PPE, workwear and overalls, bolts and nuts, fasteners, supply and delivery, request for quotation.

### Build: construction and engineering

- **What ranks:** directories (GoAfrica construction categories, SMEAZ renovations and contracting) and
  "top construction companies in Zimbabwe" lists. "Construction project management Zimbabwe" returned
  mainly academic papers and large consultancies (Turner & Townsend, Arup). "Quantity surveying services
  Zimbabwe" returned freelancer marketplaces, salary pages and RICS listings.
- **Competitors seen:** Sky Lacks, Carisbrooke, Pave Pro and JB Constructions (renovations, tiling,
  painting); Arup and Turner & Townsend (project management and QS); trade marketplaces such as Tenda,
  Kuvo and Kandua.
- **Pattern:** renovation firms list concrete minor works (tiling, painting, plumbing, ceilings, doors)
  and push "free quote" calls to action. Kuvo uses suburb-level location pages.
- **Intent:** renovations and minor works are local and commercial. Project management and QS searches
  are mostly informational and only weakly commercial.

### Innovate: technology and security

- **What ranks:** international B2B directories with Zimbabwe and Harare category pages (TechBehemoths,
  GoodFirms, Clutch, The Manifest, DesignRush) and SMEAZ.
- **Competitors seen:** Elza, JomeTech, Devworxs, Mugonat and Afrosoft (software, via directory
  profiles); Telnet, NetraCom and Kinesis Security (networking, CCTV and access control).
- **Ambiguity:** "computer security systems installation Harare" returns **physical security** (CCTV,
  alarms, access control) mixed with cybersecurity. The company's own wording, "computer security
  systems installation", is kept on the site because that is the confirmed service. The site does **not**
  claim CCTV, alarms or access control. If the owner confirms those are in scope, add them explicitly
  to the Technology page, because they are the terms buyers search for (see section 7).
- **Intent:** commercial investigation, typically searches for the "top" or "best" companies.

## 3. Page-to-keyword map

Primary terms are what each page is built to answer. Secondary terms are supported in body copy, headings
and category lists without keyword stuffing.

| Page                           | URL                                   | Primary focus                                                   | Secondary terms                                                                                                    | Implemented title                                                                |
| ------------------------------ | ------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Home                           | `/`                                   | Hardware supplies, construction and software in Harare          | industrial supplies Harare; building/renovation support; software development Harare                               | Global Balance Investments \| Hardware Supplies, Construction & Software, Harare |
| Solutions                      | `/solutions`                          | Supplies, construction and technology services in Zimbabwe      | one enquiry across divisions                                                                                       | Supplies, Construction & Technology Services in Zimbabwe                         |
| Hardware & Industrial Supplies | `/solutions/hardware-industrial`      | Hardware and industrial supplies Harare                         | PPE and safety equipment; welding equipment; power tools; fasteners; send a list for a quotation                   | Hardware & Industrial Supplies in Harare                                         |
| Product catalogue              | `/products`                           | Tools, hardware and industrial supplies catalogue               | bolts and nuts (fasteners); electrical and plumbing hardware; PPE; welding; search synonyms (PPE, fixings, welder) | Tools, Hardware & Industrial Supplies Catalogue                                  |
| Construction & Engineering     | `/solutions/construction-engineering` | Renovations, construction support and project management Harare | building maintenance; tiling; painting; quantity surveying and cost estimation (with partners)                     | Renovations, Construction Support & Project Management in Harare                 |
| Experience                     | `/experience`                         | Construction project support and minor renovations              | six project stages; project controls; minor works (tiling, painting, electrical fittings, doors)                   | Construction Project Support & Minor Renovations                                 |
| Technology & Security          | `/solutions/technology-security`      | Software development and computer security systems Harare       | custom software; computer applications; IT consultancy                                                             | Software Development & Computer Security Systems in Harare                       |
| About                          | `/about`                              | Global Balance Investments, Harare company since 2019           | Waterfalls, Harare; Zimbabwean registered company                                                                  | About Us \| A Harare Company Established in 2019                                 |
| Contact                        | `/contact`                            | Global Balance Investments contact, Harare                      | Waterfalls address; phone; email                                                                                   | Contact Us \| Waterfalls, Harare                                                 |
| Request a quote                | `/request-quote`                      | Request a quotation (hardware, construction, IT)                | supply and delivery quotation; RFQ                                                                                 | Request a Quotation                                                              |
| Privacy                        | `/privacy`                            | (none, a trust page)                                            |                                                                                                                    | Privacy Policy                                                                   |

All titles except Home take the suffix "| Global Balance Investments". Every page has a unique meta
description written around its primary focus and ending with an action. The test suite checks that titles
and descriptions are unique.

**Decisions taken:**

- "Free quote" is not used, because the company has not confirmed that quotations are free of charge.
  "Request a quotation" and "itemised quotation" are used instead.
- Construction services offered "in association with professional partners" (QS, cost engineering,
  HSE, quality) are labelled as such. No professional registration is implied.
- No suburb-level location pages were created. Without volume data they would be thin, doorway-style
  pages. Revisit once Search Console shows location queries.

## 4. Technical SEO implemented

| Area                    | Implementation                                                                                                                                                                                                                                                                                                                   | Where                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Production URL          | `PUBLIC_SITE_URL` must be an `https://` origin; localhost and loopback values are rejected. Without it the build warns and publishes **no** canonical, sitemap or absolute OG URLs, so a development or placeholder URL can never be published.                                                                                  | `src/data/site.ts`, `next.config.ts`    |
| Titles and descriptions | One registry drives `<title>`, meta description, Open Graph and Twitter tags                                                                                                                                                                                                                                                     | `src/data/routes.ts`, `src/lib/seo.tsx` |
| Canonicals              | Self-referencing canonical on every indexable page (when the origin is set)                                                                                                                                                                                                                                                      | `pageMetadata()`                        |
| Sitemap                 | `/sitemap.xml` lists the 11 indexable routes with priorities, and is empty without an origin                                                                                                                                                                                                                                     | `src/app/sitemap.ts`                    |
| robots.txt              | Allows all crawlers, with a `Sitemap:` line only when an origin is set                                                                                                                                                                                                                                                           | `src/app/robots.ts`                     |
| 404                     | Custom page returns HTTP 404 with `noindex, follow` and links to the key sections                                                                                                                                                                                                                                                | `src/app/not-found.tsx`                 |
| Structured data         | One `@graph` per page: `WebPage` (or `AboutPage`/`ContactPage`), `BreadcrumbList` on every inner page, and a `LocalBusiness` node with a stable `@id` on Home, About and Contact. Division pages add `Service`; the catalogue adds an `ItemList` of its 20 categories.                                                           | `src/lib/seo.tsx`                       |
| LocalBusiness facts     | Legal name, founding year 2019, both phone numbers, email, street address (1050/44 Newcern Park, Waterfalls, Harare), `areaServed: Zimbabwe`, and the three divisions as `knowsAbout`. **Left out on purpose:** geo-coordinates (no confirmed pin), opening hours (not supplied), ratings and reviews (none exist), price range. | `organizationSchema()`                  |
| Breadcrumbs             | Visible breadcrumbs and BreadcrumbList data come from the same route tree, so they always match                                                                                                                                                                                                                                  | `Breadcrumbs`, `breadcrumbSchema()`     |
| Open Graph image        | 1200 × 630 branded card (52 kB)                                                                                                                                                                                                                                                                                                  | `public/og-image.jpg`                   |
| Images                  | Descriptive alt text on every photograph; responsive AVIF/WebP; LCP image loads eagerly with `fetchPriority="high"`, others lazily                                                                                                                                                                                               | `src/data/images.ts`, `Photo`           |
| Headings                | One H1 per page, no skipped levels (tested on every route)                                                                                                                                                                                                                                                                       | `tests/site.spec.ts`                    |
| Crawlable links         | All navigation, including the mega menu, is plain `<a href>`. Catalogue filters are reflected in the URL (`?category=` and `?q=`).                                                                                                                                                                                               | `Header.tsx`, `Catalogue.tsx`           |
| Performance             | Static prerendering, self-hosted subset fonts, no third-party scripts, no prefetch fan-out                                                                                                                                                                                                                                       | see WEBSITE_REMEDIATION_REPORT.md       |

## 5. Validation results

Checked against the remediated production build on 14 December 2026.

**Build without `PUBLIC_SITE_URL`** (the default, safe state):

- The build prints a warning.
- Pages carry no canonical link, no `og:url` and no absolute image URLs.
- `/sitemap.xml` is empty and `robots.txt` has no `Sitemap:` line.
- No page contains `localhost` (tested on every route).

**Build with a fixture origin** (`PUBLIC_SITE_URL=https://www.gbi-fixture.co.zw`; full output in
`remediation-evidence/seo-fixture-origin.json`):

| Check                                                | Result                                                                                                                                                                                                              |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Self-referencing canonical on all 11 indexable pages | Pass (11/11)                                                                                                                                                                                                        |
| `/sitemap.xml`                                       | 11 URLs, all on the origin                                                                                                                                                                                          |
| `robots.txt`                                         | `Allow: /` and `Sitemap: https://www.gbi-fixture.co.zw/sitemap.xml`                                                                                                                                                 |
| `og:image`                                           | Absolute, `https://www.gbi-fixture.co.zw/og-image.jpg` (200, `image/jpeg`, 51 kB)                                                                                                                                   |
| JSON-LD                                              | Parses on every page. Types: Home `WebPage` + `LocalBusiness`; divisions `WebPage` + `BreadcrumbList` + `Service`; Products adds `ItemList`; About `AboutPage` and Contact `ContactPage`, each with `LocalBusiness` |
| Breadcrumb `item` URLs                               | All absolute on the origin                                                                                                                                                                                          |
| LocalBusiness `@id` / `url`                          | `https://www.gbi-fixture.co.zw/#organization` / origin                                                                                                                                                              |
| 404                                                  | HTTP 404, title "Page not found \| Global Balance Investments", `noindex, follow`, no canonical                                                                                                                     |
| `localhost` anywhere                                 | None                                                                                                                                                                                                                |

**Automated checks run on every build** (`tests/site.spec.ts`):

- unique titles and descriptions;
- one H1 per page and no skipped heading levels;
- alt text on every image;
- JSON-LD that parses, with breadcrumbs on inner pages;
- internal links resolve;
- no canonical or sitemap entries without an origin;
- the 404's title, status and `noindex`.

**Lighthouse SEO category:** 100 on every page measured (see WEBSITE_REMEDIATION_REPORT.md).

Before launch, paste one page's source into Google's Rich Results Test
(<https://search.google.com/test/rich-results>) to confirm Google reads the structured data. That needs
the live domain or a pasted code snippet; no account is required.

## 6. Local SEO: NAP

Use these details **exactly** everywhere: Google Business Profile, Bing Places, directories and
social profiles. They match the website, the footer and the structured data.

```
Global Balance Investments (Pvt) Ltd
1050/44 Newcern Park, Waterfalls, Harare, Zimbabwe
+263 783 732 330 (main) · +263 712 157 783 (alternative)
globalbalancein@gmail.com
```

Confirm the address spelling before creating listings (company documents use both "Newcern" and
"Newcerny"; the site uses "Newcern"). Listings that differ from each other weaken local ranking signals.

## 7. Actions for the business owner

These need account ownership or business information, so they were **not** done as part of this work.

### 7.1 Before launch

1. **Choose and register the domain**, then build with
   `PUBLIC_SITE_URL=https://www.<domain> npm run build`. Check that `/sitemap.xml` and the canonical tags
   show the real domain.
2. **Confirm scope for "computer security systems".** If CCTV, alarms, access control or networking are
   offered, add them to the Technology page and its title and description. If cybersecurity is meant,
   say so.
3. **Confirm opening hours and a map pin** for the office so they can be added to `src/data/site.ts` and
   the LocalBusiness data.

### 7.2 Google Search Console

1. Sign in at <https://search.google.com/search-console> with a Google account the business controls.
2. Add a **Domain property** for the domain. Verify it with the DNS TXT record Google provides, added at
   the domain registrar.
3. Open **Sitemaps** and submit `https://www.<domain>/sitemap.xml`.
4. Use **URL inspection** on the home page and request indexing. Repeat for the three division pages.
5. After 4–6 weeks, review **Performance → Queries** to see real search terms and impressions, and
   update section 3.

### 7.3 Bing Webmaster Tools

1. Sign in at <https://www.bing.com/webmasters>.
2. Choose **Import from Google Search Console**. This verifies the site and imports the sitemap in one
   step. Alternatively, add the site manually and verify by DNS.
3. Confirm the sitemap appears under **Sitemaps**. Bing also feeds other search engines, such as DuckDuckGo
   and Yahoo.

### 7.4 Google Business Profile

1. Go to <https://business.google.com> and search for the business name. Claim it if a listing exists;
   otherwise create one.
2. **Primary category:** choose the closest fit to the main revenue line, for example "Hardware store"
   or "Industrial equipment supplier". Add "Construction company" and "Software company" as additional
   categories only if those services are actively offered.
3. **Address:** if customers do not visit the Waterfalls office, hide the address and set a service area
   (Harare and the other areas served) instead. Google requires this for service-area businesses.
4. Add both phone numbers, the website URL, opening hours, a business description written from the
   About page, and real photographs (the company's own site photographs are suitable).
5. Complete Google's verification. Google chooses the method, for example a video, phone or postcard.
6. Ask satisfied customers for reviews once the profile is live. Do not publish testimonials on the
   website without each customer's consent.

### 7.5 Directories and citations

List the business with identical NAP in the directories that ranked during research: GoAfrica Online
(ZW), SMEAZ, Zimplaza, findglocal and bizbwana. For the Innovate division, also consider TechBehemoths,
GoodFirms and Clutch. Check each directory's terms and costs before listing. None was verified as free or
as a ranking factor. For institutional and tender work, UNGM supplier registration is relevant.

### 7.6 Content opportunities (once data supports them)

- A short "how to send a list for a quotation" guide using procurement wording (supply and delivery,
  RFQ), linked from the Hardware page.
- Category landing pages for welding equipment or PPE, if Search Console shows impressions for them.
- Project write-ups for Build, each with client permission, the scope, the location and photographs.
  These would be the strongest local proof once available.
