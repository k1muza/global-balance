import { test, expect, type Page, type Request } from '@playwright/test';

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

// Synthetic values only: no real enquiry is ever prepared or sent.
const SYNTHETIC = {
  name: 'Test Buyer Synthetic',
  company: 'Example Procurement Ltd',
  email: 'synthetic.buyer@example.com',
  phone: '+263 77 000 0000',
  details: 'SYNTHETIC-TEST 100 M8 bolts',
};

function recordRequests(page: Page) {
  const requests: Request[] = [];
  page.on('request', (r) => requests.push(r));
  return () =>
    requests.filter((r) => {
      const haystack = `${r.url()} ${r.postData() ?? ''}`;
      return Object.values(SYNTHETIC).some((value) =>
        [value, encodeURIComponent(value), value.replaceAll(' ', '+')].some((v) =>
          haystack.includes(v),
        ),
      );
    });
}

test.describe('product catalogue', () => {
  test('search sits above wrapping family filters', async ({ page }) => {
    await page.goto('/products');
    const search = page.getByLabel('Search products and categories');
    await expect(search).toBeEnabled();
    const searchBox = await search.boundingBox();
    const firstFilter = await page.getByRole('button', { name: /All categories/ }).boundingBox();
    expect(searchBox!.y).toBeLessThan(firstFilter!.y);
    // Every filter is fully inside the viewport without horizontal scrolling.
    const width = page.viewportSize()!.width;
    for (const box of await page
      .locator('fieldset button')
      .evaluateAll((bs) => bs.map((b) => b.getBoundingClientRect().right))) {
      expect(box).toBeLessThanOrEqual(width);
    }
  });

  test('filters by family and keeps the URL in step', async ({ page }) => {
    await page.goto('/products');
    await page.getByRole('button', { name: /Domestic & DIY/ }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Showing' })).toHaveText(
      'Showing 4 of 20 categories',
    );
    await expect(page).toHaveURL(/category=domestic-diy/);
    await page.reload();
    await expect(page.getByRole('button', { name: /Domestic & DIY/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.locator('main h3')).toHaveCount(4);
  });

  test('search is case-insensitive, order-independent and understands PPE', async ({ page }) => {
    await page.goto('/products');
    const search = page.getByLabel('Search products and categories');
    const cards = page.locator('[data-catalogue] li h3');
    const expectations: [string, string[]][] = [
      ['grind', ['Power tools', 'Consumables']],
      ['FASTENERS', ['Fasteners']],
      ['angle grinder', ['Power tools']],
      ['grinder angle', ['Power tools']],
      ['PPE', ['Industrial safety equipment']],
      ['fixings', ['Fasteners']],
    ];
    for (const [term, names] of expectations) {
      await search.fill(term);
      await expect(cards, term).toHaveText(names);
    }
  });

  test('empty state reset clears the filter, search and URL together', async ({ page }) => {
    await page.goto('/products?category=industrial-workshop&utm_source=test');
    const search = page.getByLabel('Search products and categories');
    await search.fill('zzzz-unknown');
    await expect(
      page.getByRole('heading', { name: 'No categories match your search' }),
    ).toBeVisible();
    await expect(page).toHaveURL(/q=zzzz-unknown/);
    await page.getByRole('button', { name: 'Clear filters and search' }).click();
    await expect(page.locator('[data-catalogue] li h3')).toHaveCount(20);
    await expect(page).not.toHaveURL(/category=|q=/);
    await expect(page).toHaveURL(/utm_source=test/);
    await page.reload();
    await expect(page.locator('[data-catalogue] li h3')).toHaveCount(20);
  });

  test('every category quote link preselects its exact category', async ({ page }) => {
    await page.goto('/products');
    const hrefs = await page
      .locator('[data-catalogue] a[href^="/request-quote"]')
      .evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    expect(hrefs).toHaveLength(20);
    for (const href of hrefs) {
      const category = new URL(href, 'http://x').searchParams.get('category');
      await page.goto(href);
      await expect(page.locator('#q-division')).toHaveValue('hardware-industrial');
      await expect(page.locator('#q-category')).toHaveValue(category!);
    }
  });

  test('home search hands the term to the catalogue', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Search products and categories').fill('bolts');
    await page.getByLabel('Search products and categories').press('Enter');
    await expect(page).toHaveURL(/\/products\?q=bolts/);
    await expect(page.locator('[data-catalogue] li h3')).toHaveText(['Fasteners']);
  });
});

test.describe('quotation form safety (GBI-001)', () => {
  test('with JavaScript disabled, nothing typed can be submitted', async ({ browser }) => {
    // Tall viewport: forced clicks must not scroll a field under the sticky
    // header and hit a header link instead.
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1280, height: 2400 },
    });
    const page = await context.newPage();
    const leaks = recordRequests(page);
    await page.goto('/request-quote');
    await expect(page.locator('form')).toHaveCount(0);
    await expect(page.locator('#q-name')).toBeDisabled();
    await expect(page.locator('#q-details')).toBeDisabled();
    await expect(page.getByText('If the quote form is unavailable')).toBeVisible();
    await expect(
      page.locator('main a[href="mailto:globalbalancein@gmail.com"]').first(),
    ).toBeVisible();
    await expect(page.locator('main a[href="tel:+263783732330"]').first()).toBeVisible();
    await page
      .locator('#q-name')
      .click({ force: true })
      .catch(() => undefined);
    await page.keyboard.type(SYNTHETIC.name);
    await page.keyboard.press('Enter');
    await page
      .getByRole('button', { name: 'Prepare email draft' })
      .click({ force: true })
      .catch(() => undefined);
    expect(page.url()).toMatch(/\/request-quote$/);
    expect(leaks()).toEqual([]);
    await context.close();
  });

  test('when scripts fail to load, the form stays inert', async ({ page }) => {
    await page.route('**/_next/static/**/*.js', (route) => route.abort());
    const leaks = recordRequests(page);
    await page.goto('/request-quote');
    await expect(page.locator('#q-name')).toBeDisabled();
    await expect(page.locator('form')).toHaveCount(0);
    await page.keyboard.press('Enter');
    expect(leaks()).toEqual([]);
  });

  test('while hydration is delayed, the form stays inert', async ({ page }) => {
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/_next/static/**/*.js', async (route) => {
      await gate;
      await route.continue();
    });
    const leaks = recordRequests(page);
    await page.goto('/request-quote', { waitUntil: 'commit' });
    await expect(page.locator('#q-name')).toBeDisabled();
    release();
    await expect(page.locator('form[data-quote-form="ready"]')).toBeVisible();
    await expect(page.locator('#q-name')).toBeEnabled();
    expect(leaks()).toEqual([]);
  });
});

test.describe('quotation form behaviour (GBI-005)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/request-quote');
    await expect(page.locator('form[data-quote-form="ready"]')).toBeVisible();
  });

  test('blank form shows a linked error summary', async ({ page }) => {
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    const summary = page.getByRole('alert', { name: 'Please correct the following' });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('link')).toHaveCount(2);
    await summary.getByRole('link', { name: /full name/ }).click();
    await expect(page.locator('#q-name')).toBeFocused();
    await expect(page.locator('#q-name')).toHaveAttribute('aria-invalid', 'true');
  });

  test('validates email and telephone formats', async ({ page }) => {
    await page.fill('#q-name', SYNTHETIC.name);
    await page.fill('#q-details', SYNTHETIC.details);
    await page.fill('#q-email', 'not-an-email');
    await page.fill('#q-phone', '-------');
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    await expect(page.locator('#q-email-error')).toBeVisible();
    await expect(page.locator('#q-phone-error')).toContainText('Enter at least 7 digits');
    await page.fill('#q-phone', 'call me');
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    await expect(page.locator('#q-phone-error')).toBeVisible();
  });

  test('accepts a short purchase request and a formatted Zimbabwean number, with no network submission', async ({
    page,
  }) => {
    const leaks = recordRequests(page);
    await page.fill('#q-name', SYNTHETIC.name);
    await page.fill('#q-company', SYNTHETIC.company);
    await page.fill('#q-email', SYNTHETIC.email);
    await page.fill('#q-phone', '+263 (77) 000-0000');
    await page.fill('#q-details', SYNTHETIC.details);
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    const heading = page.getByRole('heading', { name: 'Your email draft is ready' });
    await expect(heading).toBeFocused();
    const href = await page.getByRole('link', { name: 'Open email app' }).getAttribute('href');
    expect(href).toMatch(/^mailto:globalbalancein@gmail\.com\?subject=/);
    const url = new URL(href!);
    expect(url.searchParams.get('subject')).toBe(
      'Quotation request: General enquiry (Example Procurement Ltd)',
    );
    expect(url.searchParams.get('body')).toContain('SYNTHETIC-TEST 100 M8 bolts');
    expect(url.searchParams.get('body')).toContain('Telephone: +263 (77) 000-0000');
    await expect(page.locator('#q-preview')).toHaveValue(/Subject: Quotation request/);
    expect(leaks()).toEqual([]);
    expect(page.url()).toMatch(/\/request-quote$/);
  });

  test('the first click after correcting an error prepares the draft', async ({ page }) => {
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    await page.fill('#q-name', SYNTHETIC.name);
    await page.fill('#q-details', SYNTHETIC.details);
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    await expect(page.getByRole('heading', { name: 'Your email draft is ready' })).toBeVisible();
  });

  test('editing after preparing clears the stale draft', async ({ page }) => {
    await page.fill('#q-name', SYNTHETIC.name);
    await page.fill('#q-details', SYNTHETIC.details);
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    await expect(page.locator('[data-draft]')).toBeVisible();
    await page.selectOption('#q-division', 'construction-engineering');
    await expect(page.locator('[data-draft]')).toHaveCount(0);
    await expect(page.locator('a[href^="mailto:globalbalancein@gmail.com?"]')).toHaveCount(0);
    await expect(page.getByRole('status').filter({ hasText: 'draft was cleared' })).toBeVisible();
  });

  test('copy succeeds or falls back to selected text', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-specific');
    await page.fill('#q-name', SYNTHETIC.name);
    await page.fill('#q-details', SYNTHETIC.details);
    await page.getByRole('button', { name: 'Prepare email draft' }).click();

    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy enquiry' }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Enquiry copied.' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('SYNTHETIC-TEST');

    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('denied')) },
      });
    });
    await page.getByRole('button', { name: 'Copy enquiry' }).click();
    await expect(
      page.getByRole('status').filter({ hasText: 'Copy the selected text' }),
    ).toBeVisible();
    await expect(page.locator('#q-preview')).toBeFocused();
  });

  test('field boundaries reach 3:1 contrast in normal, focused and invalid states', async ({
    page,
  }) => {
    // Canvas normalises any CSS colour (including Tailwind's oklch values) to sRGB.
    const contrast = (property: 'borderTopColor' | 'outlineColor') =>
      page.locator('#q-name').evaluate((el, prop) => {
        const rgb = (colour: string) => {
          const ctx = document.createElement('canvas').getContext('2d')!;
          ctx.fillStyle = colour;
          ctx.fillRect(0, 0, 1, 1);
          return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
        };
        const lum = (c: number[]) =>
          c
            .map((v) => v / 255)
            .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
            .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0);
        const fg = lum(rgb(getComputedStyle(el)[prop]));
        const bg = lum(rgb(getComputedStyle(document.body).backgroundColor));
        return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      }, property);

    expect(await contrast('borderTopColor'), 'normal border').toBeGreaterThanOrEqual(3);
    await page.locator('#q-name').focus();
    expect(await contrast('outlineColor'), 'focus outline').toBeGreaterThanOrEqual(3);
    expect(await contrast('borderTopColor'), 'focused border').toBeGreaterThanOrEqual(3);
    await page.getByRole('button', { name: 'Prepare email draft' }).click();
    await expect(page.locator('#q-name')).toHaveAttribute('aria-invalid', 'true');
    await page.locator('#q-email').focus();
    expect(await contrast('borderTopColor'), 'invalid border').toBeGreaterThanOrEqual(3);
  });
});

test.describe('contextual quotation links', () => {
  const cases: [string, string, string, string][] = [
    [
      '/solutions/technology-security',
      'Discuss a software project',
      'technology-security',
      'Software development',
    ],
    [
      '/solutions/technology-security',
      'Discuss computer security installation',
      'technology-security',
      'Computer security systems installation',
    ],
    [
      '/solutions/construction-engineering',
      'Request a renovation quote',
      'construction-engineering',
      'Renovations & building maintenance',
    ],
    [
      '/solutions/construction-engineering',
      'Discuss project management',
      'construction-engineering',
      'Project management',
    ],
    [
      '/solutions/hardware-industrial',
      'Send your list for a quote',
      'hardware-industrial',
      'Mixed or bulk order',
    ],
    [
      '/experience',
      'Request a minor works quote',
      'construction-engineering',
      'Renovations & building maintenance',
    ],
  ];
  for (const [route, name, division, category] of cases) {
    test(`${route} → ${name}`, async ({ page }) => {
      await page.goto(route);
      await page.locator('main').getByRole('link', { name, exact: true }).first().click();
      await expect(page).toHaveURL(/\/request-quote\?/);
      await expect(page.locator('#q-division')).toHaveValue(division);
      await expect(page.locator('#q-category')).toHaveValue(category);
      // Opening the same link directly gives the same result.
      await page.reload();
      await expect(page.locator('#q-category')).toHaveValue(category);
    });
  }

  test('legacy and unknown categories are handled safely', async ({ page }) => {
    await page.goto(
      '/request-quote?division=hardware-industrial&category=Fasteners%20%26%20fittings',
    );
    await expect(page.locator('#q-category')).toHaveValue('Fasteners');
    await page.goto('/request-quote?category=%3Cscript%3Ex%3C%2Fscript%3E');
    await expect(page.locator('#q-division')).toHaveValue('not-sure');
    await expect(page.locator('#q-category')).toHaveValue('');
    await page.goto('/request-quote?category=Software%20development');
    await expect(page.locator('#q-division')).toHaveValue('technology-security');
  });

  test('direct contact options appear above the form on mobile', async ({ page }) => {
    test.skip(isDesktop(page), 'mobile only');
    await page.goto('/request-quote');
    const call = await page
      .locator('main')
      .getByRole('link', { name: /Call \+263 783 732 330/ })
      .boundingBox();
    const form = await page.locator('#q-name').boundingBox();
    expect(call!.y).toBeLessThan(form!.y);
    expect(call!.y).toBeLessThan(page.viewportSize()!.height);
  });
});
