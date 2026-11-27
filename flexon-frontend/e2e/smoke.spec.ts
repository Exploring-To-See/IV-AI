import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/**
 * Smoke test of the static export: every view entry loads in light and dark at
 * each project width with a clean console, the theme tokens and fonts apply,
 * unknown dynamic ids hard-load through the server fallback, and the PWA files
 * are served.
 */

const views = [
  { path: '/', title: 'FLEXON home' },
  { path: '/organiser', title: 'Organiser login' },
  { path: '/ref', title: 'Referee login (court and PIN)' },
  { path: '/owner', title: 'Team owner login' },
  { path: '/builds', title: 'FLEXON BUILDS' },
];

const schemes = ['light', 'dark'] as const;

// Token values (src/theme/tokens.ts) as the browser reports them.
const pageBackground = { light: 'rgb(255, 255, 255)', dark: 'rgb(12, 14, 15)' };

function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message: ConsoleMessage) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(String(error)));
  return errors;
}

for (const scheme of schemes) {
  test.describe(`${scheme} scheme`, () => {
    test.use({ colorScheme: scheme });

    for (const view of views) {
      test(`${view.path} loads`, async ({ page }) => {
        const errors = collectConsoleErrors(page);
        const response = await page.goto(view.path);
        expect(response?.status()).toBe(200);

        const heading = page.getByRole('heading', { level: 1 });
        await expect(heading).toHaveText(view.title);
        await expect(page.getByText(/Coming in phase \d/)).toBeVisible();

        // Theme: the page background follows the device scheme with no script.
        const background = await page
          .getByTestId('placeholder-screen')
          .evaluate((element) => getComputedStyle(element).backgroundColor);
        expect(background).toBe(pageBackground[scheme]);

        // Fonts: Big Shoulders on the heading, Instrument Sans on body text.
        await page.evaluate(() => document.fonts.ready);
        const headingFont = await heading.evaluate((el) => getComputedStyle(el).fontFamily);
        expect(headingFont).toContain('BigShoulders');
        const bodyFont = await page
          .getByTestId('route-path')
          .evaluate((el) => getComputedStyle(el).fontFamily);
        expect(bodyFont).toContain('InstrumentSans_400Regular');
        const loaded = await page.evaluate(() => ({
          display:
            document.fonts.check('16px BigShoulders_700Bold') ||
            document.fonts.check('16px BigShoulders_900Black'),
          text: document.fonts.check('16px InstrumentSans_400Regular'),
        }));
        expect(loaded).toEqual({ display: true, text: true });

        // No horizontal overflow at this width.
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);

        expect(errors).toEqual([]);
      });
    }
  });
}

test('an unknown tournament id hard-loads through the dynamic shell', async ({ page }) => {
  const errors = collectConsoleErrors(page);
  const response = await page.goto('/play/t/some-unknown-id');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tournament');
  await expect(page.getByTestId('route-path')).toContainText('/play/t/some-unknown-id');
  expect(errors).toEqual([]);
});

test('an unknown address returns the not-found view with a 404', async ({ page }) => {
  const response = await page.goto('/no/such/view');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('View not found');
});

test('/admin redirects to /organiser', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/organiser$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Organiser login');
});

test('the theme override wins over the device scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  // A view that is still a placeholder (Play has its own views and specs in e2e/features).
  await page.goto('/builds');
  const screen = page.getByTestId('placeholder-screen');
  const background = () => screen.evaluate((el) => getComputedStyle(el).backgroundColor);

  await page.getByTestId('theme-dark').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await background()).toBe(pageBackground.dark);

  await page.getByTestId('theme-light').click();
  expect(await background()).toBe(pageBackground.light);

  await page.getByTestId('theme-system').click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await background()).toBe(pageBackground.dark);
});

test('the manifest and service worker are served', async ({ request }) => {
  const manifestResponse = await request.get('/manifest.webmanifest');
  expect(manifestResponse.status()).toBe(200);
  expect(manifestResponse.headers()['content-type']).toContain('application/manifest+json');
  const manifest = await manifestResponse.json();
  expect(manifest.name).toBe('FLEXON');
  expect(manifest.short_name).toBe('FLEXON');
  expect(manifest.start_url).toBe('/');
  expect(manifest.display).toBe('standalone');

  for (const icon of manifest.icons as { src: string }[]) {
    const iconResponse = await request.get(icon.src);
    expect(iconResponse.status()).toBe(200);
    expect(iconResponse.headers()['content-type']).toBe('image/png');
  }

  const worker = await request.get('/sw.js');
  expect(worker.status()).toBe(200);
  expect(worker.headers()['content-type']).toContain('javascript');
  expect(worker.headers()['cache-control']).toBe('no-cache');
  expect(await worker.text()).toContain('const CONFIG = {"version":"');

  const html = await (await request.get('/play')).text();
  expect(html).toContain('<link rel="manifest" href="/manifest.webmanifest"/>');
  expect(html).toContain('name="theme-color"');
  expect(html).toContain('rel="apple-touch-icon"');
});

test('the service worker serves cached shells offline', async ({ page, context }) => {
  await page.goto('/');
  // Install, then take control of this page (updates are opt-in by message).
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    const controlled = new Promise<void>((resolve) => {
      if (navigator.serviceWorker.controller) resolve();
      navigator.serviceWorker.addEventListener('controllerchange', () => resolve());
    });
    registration.active?.postMessage({ type: 'CLIENTS_CLAIM' });
    await controlled;
  });

  await context.setOffline(true);
  await page.goto('/play/tournaments');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tournaments');
  // A dynamic id that was never pre-rendered still loads from its cached shell.
  await page.goto('/play/t/made-after-the-build');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tournament');
  await context.setOffline(false);
});
