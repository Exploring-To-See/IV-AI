import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/**
 * Smoke test of the static export: every view entry loads in light and dark at
 * each project width with a clean console, the theme tokens and fonts apply,
 * unknown dynamic ids hard-load through the server fallback, and the PWA files
 * are served.
 */

// Every view is built now (no placeholders): each entry is its own view with its first heading.
const views = [
  { path: '/', root: 'flexon-home', title: /\S/ },
  { path: '/organiser', root: 'organiser-login', title: 'Log in' },
  { path: '/ref', root: 'ref-login', title: 'Referee' },
  { path: '/owner', root: 'owner-shell', title: 'Team owner' },
  { path: '/builds', root: 'pillar-builds', title: 'FLEXON BUILDS' },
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

        await expect(page.getByTestId(view.root)).toBeVisible();
        const heading = page.getByRole('heading', { level: 1 }).first();
        await expect(heading).toHaveText(view.title);

        // Theme: the page background follows the device scheme.
        const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        expect(background).toBe(pageBackground[scheme]);

        // Fonts: Big Shoulders on the heading; Instrument Sans loaded for body text.
        await page.evaluate(() => document.fonts.ready);
        // (The home hero's heading sets its type on the lines inside it.)
        const headingFont = await heading.evaluate((el) => getComputedStyle(el.querySelector('div, span') ?? el).fontFamily);
        expect(headingFont).toContain('BigShoulders');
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
  // The tournament view loads from the shared shell and answers with its own not-found state.
  await expect(page.getByTestId('tournament-not-found')).toBeVisible();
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
  await expect(page.getByTestId('organiser-login')).toBeVisible();
});

test('the theme override wins over the device scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  // The theme control of the catalogue (the same preference as Me and organiser Setup).
  await page.goto('/_catalogue');
  const seg = page.getByTestId('theme-seg');
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  await seg.getByRole('radio', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(background).toBe(pageBackground.dark);

  await seg.getByRole('radio', { name: 'Light' }).click();
  await expect.poll(background).toBe(pageBackground.light);

  await seg.getByRole('radio', { name: 'System' }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect.poll(background).toBe(pageBackground.dark);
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
  await expect(page.getByTestId('tournament-not-found')).toBeVisible();
  await context.setOffline(false);
});
