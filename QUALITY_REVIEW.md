# Quality review

Review run on 14 December 2026 against the production build, served by `next start` and checked with Playwright in headless Chromium.

## Automated checks

| Check                                  | Result                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `npm run build`                        | Passed; 11 content routes, not-found page, `robots.txt` and `sitemap.xml` generated.                    |
| `npm run check`                        | Passed with no TypeScript errors.                                                                       |
| `npm run lint`                         | Passed with no ESLint errors.                                                                           |
| Playwright desktop and mobile projects | **82 passed, 12 skipped, 0 failed.** Viewport-specific cases are skipped in the other project.          |
| axe-core WCAG A/AA checks              | No detected violations on the 11 content routes at desktop and mobile sizes.                            |
| Responsive widths                      | No horizontal overflow at 1920, 1440, 1280, 1024, 768, 430, 390, 375 or 320px.                          |
| Route health                           | Titles and descriptions are unique; page images, internal links and browser requests all passed checks. |
| Quote and catalogue flows              | Division/category preselection, validation, email generation, copying, filtering and search passed.     |

Lighthouse scores have not been remeasured after the Next.js migration.

## Remaining limitations

- No screen-reader testing with NVDA or VoiceOver was performed.
- The quote form opens the visitor's email application; it does not send enquiries unless a form endpoint is configured.
- Some photos come from the company profile and are about 1000px wide. The Hardware and Technology divisions use illustrated plates until suitable photography is available.
- Business details in `CONTENT_ASSUMPTIONS.md` need owner confirmation before launch.
