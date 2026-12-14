// Captures interactive states (menus, catalogue, quote) for visual review.
// Usage: node scripts/capture-states.mjs [baseUrl] [outDir]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const [base = 'http://localhost:4321', out = 'screenshots'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(`${base}/solutions/technology-security`, { waitUntil: 'networkidle' });
await desktop.getByRole('button', { name: 'Solutions' }).click();
await desktop.screenshot({ path: `${out}/desktop-solutions-menu.png` });

await desktop.goto(`${base}/products?q=zzzz-unknown`, { waitUntil: 'networkidle' });
await desktop.screenshot({ path: `${out}/desktop-catalogue-empty.png` });

await desktop.goto(`${base}/request-quote`, { waitUntil: 'networkidle' });
await desktop.getByRole('button', { name: 'Prepare email draft' }).click();
await desktop.evaluate(() => window.scrollTo(0, 0));
await desktop.screenshot({ path: `${out}/desktop-quote-errors.png`, fullPage: true });
await desktop.fill('#q-name', 'Test Buyer Synthetic');
await desktop.fill('#q-details', 'SYNTHETIC-TEST 100 M8 bolts');
await desktop.getByRole('button', { name: 'Prepare email draft' }).click();
await desktop.evaluate(() => window.scrollTo(0, 0));
await desktop.screenshot({ path: `${out}/desktop-quote-draft.png`, fullPage: true });

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await mobile.goto(`${base}/`, { waitUntil: 'networkidle' });
await mobile.screenshot({ path: `${out}/mobile-home-viewport.png` });
await mobile.getByRole('button', { name: 'Open menu' }).click();
await mobile.screenshot({ path: `${out}/mobile-menu-open.png` });
await mobile.goto(`${base}/request-quote`, { waitUntil: 'networkidle' });
await mobile.screenshot({ path: `${out}/mobile-quote-viewport.png` });

const small = await browser.newPage({
  viewport: { width: 320, height: 700 },
  isMobile: true,
  hasTouch: true,
});
await small.goto(`${base}/`, { waitUntil: 'networkidle' });
await small.screenshot({ path: `${out}/home-320-viewport.png` });

const noJs = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 390, height: 844 },
});
const noJsPage = await noJs.newPage();
await noJsPage.goto(`${base}/request-quote`);
await noJsPage.screenshot({ path: `${out}/mobile-quote-no-js.png`, fullPage: true });
await browser.close();
