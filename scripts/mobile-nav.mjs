// Captures the open mobile navigation for review.
import { chromium } from '@playwright/test';
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto(`${process.argv[2] || 'http://localhost:4321'}/solutions/construction-engineering`);
await page.getByRole('button', { name: 'Open menu' }).click();
await page.screenshot({ path: `${process.argv[3] || 'screenshots'}/mobile-nav-390.png` });
await browser.close();
