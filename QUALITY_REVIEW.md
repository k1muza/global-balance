# Quality review

Final checks run on 14 December 2026 against the production build (`next start`), after the
remediation in `WEBSITE_REMEDIATION_REPORT.md`. Raw output is in `remediation-evidence/`.

## Automated checks

| Check                                  | Result                                                                                                   |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run build`                        | Passed: 15/15 routes prerendered as static content                                                       |
| `tsc --noEmit`, `eslint .`             | Passed with no errors                                                                                    |
| `npm audit`                            | 0 vulnerabilities                                                                                        |
| Playwright desktop and mobile projects | **167 passed, 0 failed, 19 skipped.** Skipped cases are viewport-specific and run in the other project.  |
| axe-core (WCAG 2.0/2.1/2.2 A and AA)   | No violations on 11 routes at desktop and mobile sizes, or on the open mobile menu                       |
| Responsive widths                      | No horizontal overflow at 1920, 1440, 1280, 1024, 768, 430, 390, 375 or 320 px                           |
| Lighthouse mobile (median of 3)        | Performance 96–97; accessibility, best practices and SEO 100 on Home, Products, Quote and Technology     |
| Lighthouse desktop                     | 100 in all four categories on Home, Products, Quote, Technology, Construction and Contact                |
| Constrained mobile Home                | LCP 2.79 s median (was 8.75 s); 273 kB transferred (was 416 kB)                                          |
| Release metadata                       | Verified with a fixture origin: canonicals, sitemap, robots, absolute OG and JSON-LD URLs, 404 `noindex` |

## Remaining limitations

- No screen-reader testing with NVDA or VoiceOver was performed.
- The quote form prepares an email in the visitor's own email app; nothing is sent from the site.
- The Supply and Innovate divisions use credited Unsplash photographs until company photos are available.
- Lighthouse LCP is 2.6 s on Home and Technology, slightly above the 2.5 s goal.
- Business details listed in `CONTENT_ASSUMPTIONS.md` need owner confirmation before launch.
