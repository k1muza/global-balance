/* global PerformanceObserver, performance -- used inside page.evaluate / addInitScript */
// Cold-load lab measurements, matching the independent review's method.
// Usage: node scripts/measure-performance.mjs [baseUrl] [outFile]
// Profiles: desktop-local (1440x900, no shaping) and mobile-constrained
// (390x844, 150 ms latency, 400/200 kbit/s, 4x CPU). Three runs per route.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const [base = 'http://localhost:4321', outFile] = process.argv.slice(2);
const routes = {
  home: '/',
  products: '/products',
  quote: '/request-quote',
  technology: '/solutions/technology-security',
};
const profiles = {
  'desktop-local': { viewport: { width: 1440, height: 900 }, shape: false },
  'mobile-constrained': { viewport: { width: 390, height: 844 }, shape: true, mobile: true },
};
const RUNS = 3;

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
const results = [];

for (const [mode, profile] of Object.entries(profiles)) {
  for (const [route, path] of Object.entries(routes)) {
    for (let run = 1; run <= RUNS; run++) {
      const context = await browser.newContext({
        viewport: profile.viewport,
        isMobile: !!profile.mobile,
        hasTouch: !!profile.mobile,
        deviceScaleFactor: profile.mobile ? 2.625 : 1,
      });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      if (profile.shape) {
        await cdp.send('Network.emulateNetworkConditions', {
          offline: false,
          latency: 150,
          downloadThroughput: (400 * 1000) / 8,
          uploadThroughput: (200 * 1000) / 8,
        });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      }
      const types = new Map();
      const bytes = { html: 0, js: 0, css: 0, image: 0, font: 0, other: 0 };
      let requestCount = 0;
      cdp.on('Network.responseReceived', (e) => types.set(e.requestId, e.type));
      cdp.on('Network.loadingFinished', (e) => {
        requestCount++;
        const t = types.get(e.requestId);
        const key =
          t === 'Document'
            ? 'html'
            : t === 'Script'
              ? 'js'
              : t === 'Stylesheet'
                ? 'css'
                : t === 'Image'
                  ? 'image'
                  : t === 'Font'
                    ? 'font'
                    : 'other';
        bytes[key] += e.encodedDataLength;
      });
      await page.addInitScript(() => {
        window.__lab = { lcp: 0, lcpTag: '', cls: 0, long: [] };
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) {
            window.__lab.lcp = e.startTime;
            window.__lab.lcpTag = e.element ? e.element.tagName : '';
          }
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) if (!e.hadRecentInput) window.__lab.cls += e.value;
        }).observe({ type: 'layout-shift', buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) window.__lab.long.push([e.startTime, e.duration]);
        }).observe({ type: 'longtask', buffered: true });
        window.__lab.events = [];
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            if (['pointerdown', 'pointerup', 'click'].includes(e.name))
              window.__lab.events.push([e.name, e.duration]);
        }).observe({ type: 'event', durationThreshold: 16, buffered: true });
      });
      await page.goto(base + path, { waitUntil: 'load', timeout: 180000 });
      await page.waitForTimeout(profile.shape ? 3000 : 1000);
      const lab = await page.evaluate(() => {
        const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0;
        const nav = performance.getEntriesByType('navigation')[0];
        const blocking = window.__lab.long
          .filter(([start]) => start >= fcp)
          .reduce((sum, [, d]) => sum + Math.max(0, d - 50), 0);
        return {
          fcp: Math.round(fcp),
          lcp: Math.round(window.__lab.lcp),
          lcpTag: window.__lab.lcpTag,
          cls: Number(window.__lab.cls.toFixed(3)),
          observedBlockingMs: Math.round(blocking),
          load: Math.round(nav.loadEventEnd),
        };
      });
      // Quote route: time the first validation (empty submit), as the review did.
      let eventTiming;
      if (route === 'quote') {
        await page.locator('main form button[type="submit"]').first().click();
        await page.waitForTimeout(500);
        eventTiming = await page.evaluate(() => window.__lab.events);
        lab.validationMs = Math.max(0, ...eventTiming.map(([, d]) => d));
      }
      const transferred = Object.values(bytes).reduce((a, b) => a + b, 0);
      results.push({
        mode,
        route,
        run,
        ...lab,
        eventTiming,
        requestCount,
        transferredBytes: bytes,
        transferred,
      });
      console.log(
        `${mode} ${route} #${run}: LCP ${lab.lcp}ms (${lab.lcpTag}) CLS ${lab.cls} blocking ${lab.observedBlockingMs}ms ${requestCount} req ${Math.round(transferred / 1000)} kB${lab.validationMs !== undefined ? ` validation ${lab.validationMs}ms` : ''}`,
      );
      await context.close();
    }
  }
}
await browser.close();

const summary = {};
for (const r of results) {
  const k = `${r.mode} ${r.route}`;
  (summary[k] ??= []).push(r);
}
const table = Object.entries(summary).map(([k, rs]) => {
  const lcps = rs.map((r) => r.lcp).sort((a, b) => a - b);
  return {
    profile: k,
    lcpMedianMs: lcps[1] ?? lcps[0],
    lcpRangeMs: [lcps[0], lcps[lcps.length - 1]],
    clsMax: Math.max(...rs.map((r) => r.cls)),
    blockingRangeMs: [
      Math.min(...rs.map((r) => r.observedBlockingMs)),
      Math.max(...rs.map((r) => r.observedBlockingMs)),
    ],
    ...(rs[0].validationMs !== undefined
      ? {
          validationMsRange: [
            Math.min(...rs.map((r) => r.validationMs)),
            Math.max(...rs.map((r) => r.validationMs)),
          ],
        }
      : {}),
    requests: rs[0].requestCount,
    transferredKB: Math.round(rs[0].transferred / 1000),
  };
});
console.table(table);
if (outFile) {
  writeFileSync(
    outFile,
    JSON.stringify(
      {
        method:
          'Three cold navigations per route/profile, cache disabled. mobile-constrained: 390x844, 150 ms latency, 400/200 kbit/s, 4x CPU via CDP. observedBlockingMs: sum of long-task time over 50 ms after FCP (a lab proxy, not Lighthouse TBT). validationMs: longest Event Timing duration (pointerdown/pointerup/click) for an empty submit on the quote form.',
        summary: table,
        runs: results,
      },
      null,
      2,
    ),
  );
}
