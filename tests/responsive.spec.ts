import { test, expect } from '@playwright/test';
import { routes } from './routes';

const widths = [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320];

test.describe('no horizontal overflow', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop', 'run once'));
  for (const width of widths) {
    test(`at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const route of [...routes, '/missing-page']) {
        await page.goto(route);
        const overflow = await page.evaluate(() => {
          const offenders = [...document.querySelectorAll<HTMLElement>('body *')]
            .filter(
              (el) =>
                el.getBoundingClientRect().right > window.innerWidth + 1 &&
                getComputedStyle(el).position !== 'fixed',
            )
            .filter((el) => !el.closest('[class*="overflow-x-auto"], [class*="overflow-hidden"]'))
            .slice(0, 3)
            .map((el) => `${el.tagName.toLowerCase()}.${el.className.toString().slice(0, 40)}`);
          return { scroll: document.documentElement.scrollWidth - window.innerWidth, offenders };
        });
        expect(overflow.scroll, `${route} ${overflow.offenders.join(' | ')}`).toBeLessThanOrEqual(
          0,
        );
      }
    });
  }

  test('touch targets on mobile navigation are at least 44px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    const box = await page.getByRole('button', { name: 'Open menu' }).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  });
});
