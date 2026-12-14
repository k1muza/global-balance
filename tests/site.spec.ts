import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes } from './routes';

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

async function axe(page: Page) {
  const results = await new AxeBuilder({
    // @axe-core/playwright is typed against an older playwright-core Page.
    page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]['page'],
  })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return results.violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
  );
}

test.describe('every route', () => {
  for (const route of routes) {
    test(`${route} loads cleanly`, async ({ page }) => {
      const errors: string[] = [];
      const failed: string[] = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('requestfailed', (r) => failed.push(r.url()));
      page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));

      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveCount(1);

      // Load every image (including lazy ones) and confirm each decoded.
      await page.evaluate(async () => {
        for (const img of document.images) img.loading = 'eager';
        await Promise.all(
          [...document.images].map((i) =>
            i.complete ? null : new Promise((r) => ((i.onload = r), (i.onerror = r))),
          ),
        );
      });
      const broken = await page.evaluate(() =>
        [...document.images]
          .filter((i) => !i.complete || i.naturalWidth === 0)
          .map((i) => i.currentSrc || i.src),
      );
      expect(broken).toEqual([]);
      const missingAlt = await page.evaluate(
        () => [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      );
      expect(missingAlt).toBe(0);
      expect(errors).toEqual([]);
      expect(failed).toEqual([]);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);

      // No third-party requests are made by the site.
      const hosts = await page.evaluate(() => [
        ...new Set(performance.getEntriesByType('resource').map((e) => new URL(e.name).host)),
      ]);
      expect(hosts.filter((h) => h !== new URL(page.url()).host)).toEqual([]);
    });

    test(`${route} has no automatically detectable WCAG A/AA violations`, async ({ page }) => {
      await page.goto(route);
      expect(await axe(page)).toEqual([]);
    });

    test(`${route} has valid structured data and breadcrumbs`, async ({ page }) => {
      await page.goto(route);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length).toBeGreaterThan(0);
      const graph = blocks.flatMap(
        (b) => (JSON.parse(b) as { '@graph': { '@type': string }[] })['@graph'],
      );
      const types = graph.map((n) => n['@type']);
      if (route !== '/') {
        expect(types).toContain('BreadcrumbList');
        await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
      }
      // Heading levels never skip (h2 → h4).
      const levels = await page
        .locator('main :is(h1,h2,h3,h4)')
        .evaluateAll((hs) => hs.map((h) => Number(h.tagName[1])));
      for (let i = 1; i < levels.length; i++)
        expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1);
    });
  }
});

test('titles and descriptions are unique', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    titles.add(await page.title());
    descriptions.add(
      (await page.locator('meta[name="description"]').getAttribute('content')) ?? '',
    );
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
});

test('internal links resolve', async ({ page, request }) => {
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))) {
      links.add(href.split('#')[0]!.split('?')[0]!);
    }
  }
  for (const link of links) {
    const res = await request.get(link);
    expect(res.status(), link).toBe(200);
  }
});

test('custom 404 page has its own title, status and noindex', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page).toHaveTitle('Page not found | Global Balance Investments');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  await expect(page.getByRole('link', { name: 'Contact us' })).toBeVisible();
});

test('no canonical or sitemap entries are published without a verified origin', async ({
  page,
  request,
}) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('localhost');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).not.toContain('localhost');
});

test.describe('homepage', () => {
  for (const size of [
    { width: 320, height: 700 },
    { width: 390, height: 844 },
  ]) {
    test(`offer and quote action are in the first viewport at ${size.width}×${size.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.goto('/');
      const h1 = await page.getByRole('heading', { level: 1 }).boundingBox();
      const cta = await page
        .locator('main')
        .getByRole('link', { name: 'Request a quote' })
        .first()
        .boundingBox();
      expect(h1!.y).toBeLessThan(200);
      expect(cta!.y + cta!.height).toBeLessThanOrEqual(size.height);
      for (const label of ['Supply', 'Build', 'Innovate']) {
        await expect(page.locator('main').getByText(label, { exact: true }).first()).toBeAttached();
      }
    });
  }

  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    test(`top ribbon content fits without clipping at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 700 });
      await page.goto('/');
      const ribbon = page.locator('[data-site-ribbon]');
      await expect(ribbon).toBeVisible();
      const clipped = await ribbon.evaluate((el) => {
        const vw = document.documentElement.clientWidth;
        return [...el.querySelectorAll('a, p > span')]
          .filter((n) => (n as HTMLElement).offsetParent !== null)
          .filter((n) => {
            const r = n.getBoundingClientRect();
            return r.width > 0 && (r.left < 0 || r.right > vw - 8);
          })
          .map((n) => n.textContent);
      });
      expect(clipped).toEqual([]);
      await expect(ribbon.getByRole('link', { name: /\+263 783 732 330/ })).toBeVisible();
    });
  }

  test('three divisions are presented as equal peers', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('#divisions > div > ul > li');
    await expect(cards).toHaveCount(3);
  });
});

test.describe('navigation', () => {
  test('desktop solutions dropdown opens, closes and is keyboard operable', async ({ page }) => {
    test.skip(!isDesktop(page), 'desktop only');
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Solutions' });
    const panel = page.locator(
      `#${await toggle.getAttribute('aria-controls')}`.replace(/:/g, '\\:'),
    );
    await expect(panel).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel.getByRole('link', { name: /Construction & Engineering/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(panel).toBeVisible();
    await page.mouse.click(10, 600);
    await expect(panel).toBeHidden();
    await toggle.click();
    await page.keyboard.press('Tab');
    await expect(panel.getByRole('link').first()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/solutions\/hardware-industrial$/);
    await expect(page.locator('nav[aria-label="Main"] [aria-current="page"]')).toBeAttached();
  });

  for (const width of [320, 390, 768]) {
    test(`mobile menu keeps keyboard focus on visible elements at ${width}px`, async ({ page }) => {
      test.skip(isDesktop(page), 'mobile project only');
      await page.setViewportSize({ width, height: 640 });
      await page.goto('/');
      await page.getByRole('button', { name: 'Open menu' }).click();
      const menu = page.getByRole('navigation', { name: 'Mobile' });
      await expect(menu).toBeVisible();
      expect(await page.locator('#main').evaluate((m) => (m as HTMLElement).inert)).toBe(true);

      for (const key of ['Tab', 'Shift+Tab']) {
        for (let i = 0; i < 22; i++) {
          await page.keyboard.press(key);
          const state = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el || el === document.body) return { ok: true, where: 'body' };
            const inHeader = !!el.closest('[data-site-header]');
            const r = el.getBoundingClientRect();
            const centre = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            return {
              ok: inHeader && (!centre || el.contains(centre) || centre.contains(el)),
              where: el.outerHTML.slice(0, 80),
            };
          });
          expect(state.ok, state.where).toBe(true);
        }
      }

      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
      expect(await page.locator('#main').evaluate((m) => (m as HTMLElement).inert)).toBe(false);
      const overflow = await page.evaluate(() =>
        document.documentElement.classList.contains('overflow-hidden'),
      );
      expect(overflow).toBe(false);
    });
  }

  test('mobile menu closes on navigation, history and resize to desktop', async ({ page }) => {
    test.skip(isDesktop(page), 'mobile project only');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page
      .getByRole('navigation', { name: 'Mobile' })
      .getByRole('link', { name: 'Products' })
      .click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeHidden();
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/products$/);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeHidden();
    expect(await page.locator('#main').evaluate((m) => (m as HTMLElement).inert)).toBe(false);
  });

  test('open mobile menu has no axe violations', async ({ page }) => {
    test.skip(isDesktop(page), 'mobile project only');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    expect(await axe(page)).toEqual([]);
  });

  test('skip link moves focus to main content', async ({ page }) => {
    await page.goto('/about');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('focus indicators are visible on interactive elements', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('main a[href^="tel:"]').first().focus();
    const outline = await page.evaluate(
      () => getComputedStyle(document.activeElement as Element).outlineStyle,
    );
    expect(outline).not.toBe('none');
  });

  test('contact links use the published details', async ({ page }) => {
    await page.goto('/contact');
    const hrefs = await page
      .locator('main a')
      .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(hrefs).toContain('tel:+263783732330');
    expect(hrefs).toContain('tel:+263712157783');
    expect(hrefs).toContain('mailto:globalbalancein@gmail.com');
    const map = page.getByRole('link', { name: /Waterfalls area on Google Maps/ });
    await expect(map).toHaveAttribute('href', /google\.com\/maps\/search\/\?api=1&query=1050%2F44/);
    await expect(map).toHaveAttribute('target', '_blank');
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  });
});

test.describe('photography', () => {
  test('Build pages lead with company photographs, credited to the company', async ({ page }) => {
    for (const route of ['/solutions/construction-engineering', '/experience', '/about']) {
      await page.goto(route);
      const introCredit = page.locator('main section').first().locator('figcaption');
      await expect(introCredit, route).toHaveText('Photo: Global Balance Investments');
    }
    await page.goto('/solutions/construction-engineering');
    const gallery = page.getByRole('region', { name: 'Building work from our company profile' });
    await expect(gallery.locator('img')).toHaveCount(4);
  });

  test('every photo caption names its source', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      const captions = await page.locator('main figure:has(img) figcaption').allTextContents();
      for (const caption of captions) {
        expect(caption, route).toMatch(/^Photo: (Global Balance Investments|.+ \/ Unsplash)$/);
      }
    }
  });
});
