// Captures the open mobile navigation for review.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const baseUrl = new URL(process.argv[2] || 'http://localhost:4321');
const outDir = process.argv[3] || 'screenshots';
mkdirSync(outDir, { recursive: true });
await page.goto(new URL('/solutions/construction-engineering', baseUrl).toString());
await page.getByRole('button', { name: 'Open menu' }).click();
await page.screenshot({ path: path.join(outDir, 'mobile-nav-390.png') });
await browser.close();
