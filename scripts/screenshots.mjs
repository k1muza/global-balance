// Captures review screenshots of the running preview server.
// Usage: node scripts/screenshots.mjs [baseUrl] [outDir] [routes...]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const [base = 'http://localhost:4321', out = 'screenshots', ...routesArg] = process.argv.slice(2);
const routes = routesArg.length
  ? routesArg
  : [
      '/',
      '/about',
      '/solutions',
      '/solutions/hardware-industrial',
      '/solutions/construction-engineering',
      '/solutions/technology-security',
      '/products',
      '/experience',
      '/request-quote',
      '/contact',
      '/privacy',
      '/does-not-exist',
    ];
const widths = (process.env.WIDTHS || '1440,390').split(',').map(Number);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 } });
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((res) => setTimeout(res, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(150);
    const name = (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_')) + `-${w}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  }
  await page.close();
}
await browser.close();
