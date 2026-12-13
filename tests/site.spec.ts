import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes } from './routes';

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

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
            i.complete
              ? null
              : new Promise((r) => {
                  i.onload = r;
                  i.onerror = r;
                }),
          ),
        );
      });
      const broken = await page.evaluate(() =>
        [...document.images]
          .filter((i) => !i.complete || i.naturalWidth === 0)
          .map((i) => i.currentSrc || i.src),
      );
      expect(broken).toEqual([]);
      expect(errors).toEqual([]);
      expect(failed).toEqual([]);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test(`${route} has no automatically detectable WCAG A/AA violations`, async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({
        // @axe-core/playwright is typed against an older playwright-core Page.
        page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]['page'],
      })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map(
          (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
        ),
      ).toEqual([]);
    });
  }
});

test('page titles are unique', async ({ page }) => {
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

test('custom 404 page', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page could not be found.');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test.describe('navigation', () => {
  test('desktop solutions dropdown opens, closes and is keyboard operable', async ({ page }) => {
    test.skip(!isDesktop(page), 'desktop only');
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Solutions' });
    const menu = page.locator('#solutions-menu');
    await expect(menu).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: /Construction & Engineering/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(menu).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(menu.getByRole('link').first()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/solutions\/hardware-industrial$/);
    await expect(
      page.locator('nav[aria-label="Main"] [aria-current="page"]').first(),
    ).toBeAttached();
  });

  test('mobile menu opens and navigates', async ({ page }) => {
    test.skip(isDesktop(page), 'mobile only');
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await toggle.click();
    const menu = page.locator('#mobile-menu');
    await expect(menu).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await menu.getByRole('link', { name: 'Products' }).click();
    await expect(page).toHaveURL(/\/products$/);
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
    await page.locator('a[href^="tel:"]').last().focus();
    const outline = await page.evaluate(
      () => getComputedStyle(document.activeElement as Element).outlineStyle,
    );
    expect(outline).not.toBe('none');
  });
});

test.describe('product catalogue', () => {
  test('filters by family', async ({ page }) => {
    await page.goto('/products');
    await page.getByRole('button', { name: /Domestic & DIY/ }).click();
    await expect(page.locator('[data-group="domestic-diy"]')).toBeVisible();
    await expect(page.locator('[data-group="tools-equipment"]')).toBeHidden();
    await expect(page.locator('[data-result-count]')).toHaveText('Showing 4 categories');
    await expect(page).toHaveURL(/category=domestic-diy/);
  });

  test('honours ?category= in the URL', async ({ page }) => {
    await page.goto('/products?category=industrial-workshop');
    await expect(
      page.getByRole('button', { name: /Industrial & Workshop Supplies/ }),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-group="hardware-building"]')).toBeHidden();
  });

  test('search narrows results and shows an empty state', async ({ page }) => {
    await page.goto('/products');
    const search = page.getByLabel('Search categories');
    await search.fill('grind');
    await expect(page.locator('[data-item]:visible')).toHaveCount(2);
    await search.fill('zzzz-unknown');
    await expect(page.locator('[data-empty]')).toBeVisible();
    await expect(page.locator('[data-result-count]')).toHaveText('No matching categories');
    await page.getByRole('button', { name: 'Clear search' }).click();
    await expect(page.locator('[data-item]:visible')).toHaveCount(20);
  });

  test('quote button carries the category into the form', async ({ page }) => {
    await page.goto('/products');
    await page.getByRole('link', { name: 'Request a quote for welding equipment' }).click();
    await expect(page).toHaveURL(/request-quote\?division=hardware-industrial&category=Welding/);
    await expect(page.locator('#q-division')).toHaveValue('hardware-industrial');
    await expect(page.locator('#q-category')).toHaveValue('Welding equipment');
  });
});

test.describe('request a quote', () => {
  test('service pages preselect their division', async ({ page }) => {
    await page.goto('/solutions/technology-security');
    await page.locator('main').getByRole('link', { name: 'Request a Quote' }).first().click();
    await expect(page.locator('#q-division')).toHaveValue('technology-security');
    await expect(page.locator('#q-category option')).toContainText([
      'Computer security systems installation',
    ]);
  });

  test('validation reports accessible errors', async ({ page }) => {
    await page.goto('/request-quote');
    await page.getByRole('button', { name: /Open in my email application/ }).click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(page.locator('#q-name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#q-email-error')).toHaveText('Enter your email address.');
    await page.fill('#q-email', 'not-an-email');
    await page.getByRole('button', { name: /Open in my email application/ }).click();
    await expect(page.locator('#q-email-error')).toContainText('valid email');
    await expect(page.locator('[data-result]')).toBeHidden();
  });

  test('generates a structured email enquiry and copies it', async ({
    page,
    context,
    browserName,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(
      '/request-quote?division=construction-engineering&category=Project%20management',
    );
    // Stop the mailto: navigation so the test can inspect what was generated.
    await page.evaluate(() => {
      window.addEventListener('beforeunload', (e) => e.preventDefault());
    });
    await page.fill('#q-name', 'Tendai Moyo');
    await page.fill('#q-company', 'Example Holdings');
    await page.fill('#q-email', 'tendai@example.com');
    await page.fill('#q-phone', '+263 77 000 0000');
    await page.fill(
      '#q-details',
      'Project management support for a two-storey office extension in Harare.',
    );
    await page.getByRole('button', { name: /Open in my email application/ }).click();

    const result = page.locator('[data-result]');
    await expect(result).toBeVisible();
    await expect(result).toContainText('It has not been sent yet');
    const preview = await page.locator('[data-preview]').inputValue();
    expect(preview).toContain('Subject: Quotation request: Project management (Example Holdings)');
    expect(preview).toContain('Division: Construction & Engineering');
    expect(preview).toContain('Tendai Moyo');

    const href = await page.locator('[data-mailto]').getAttribute('href');
    expect(href).toMatch(/^mailto:globalbalancein@gmail\.com\?subject=/);
    expect(decodeURIComponent(href ?? '')).toContain('two-storey office extension');

    await page.getByRole('button', { name: 'Copy enquiry' }).click();
    await expect(page.locator('[data-copy-label]')).toHaveText('Copied');
    if (browserName === 'chromium') {
      expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Tendai Moyo');
    }
  });
});

test('contact links use confirmed details', async ({ page }) => {
  await page.goto('/contact');
  const main = page.locator('main');
  await expect(main.locator('a[href="tel:+263783732330"]')).toBeVisible();
  await expect(main.locator('a[href="tel:+263712157783"]')).toBeVisible();
  await expect(main.locator('a[href="mailto:globalbalancein@gmail.com"]')).toBeVisible();
  await expect(main).toContainText('1050/44 Newcern Park');
  await expect(main.getByRole('link', { name: /Get directions/ })).toHaveAttribute(
    'href',
    /google\.com\/maps\/search/,
  );
});
