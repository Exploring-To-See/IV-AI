import { expect, test } from '@playwright/test';

import { evidence, go, start, watchErrors } from './_play';

type Shared = { title?: string; text?: string; url?: string; files?: { name: string; type: string; size: number }[] };

test('NEW-026 share a result through the share sheet, or copy the link', async ({ page, context }, info) => {
  const errors = watchErrors(page);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  // 1 and 2. With navigator.share and canShare stubbed: title, score, URL, and an image card.
  await page.addInitScript(() => {
    const w = window as unknown as { __shared: unknown[] };
    w.__shared = [];
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true });
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: async (data: ShareData) => {
        w.__shared.push({ ...data, files: (data.files ?? []).map((f) => ({ name: f.name, type: f.type, size: f.size })) });
      },
    });
  });
  await start(page, '/play/match/m090');
  await page.getByTestId('match-share').click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __shared: unknown[] }).__shared.length)).toBe(1);
  const shared = (await page.evaluate(() => (window as unknown as { __shared: Shared[] }).__shared[0])) as Shared;
  expect(shared.title).toMatch(/Das \/ Roy v Jain \/ Pillai|Jain \/ Pillai v Das \/ Roy/);
  expect(shared.text).toContain('11–7, 11–9');
  expect(shared.text).toContain('Kolkata Open 2026');
  expect(shared.url).toMatch(/\/play\/match\/m090$/);
  expect(shared.files?.[0]?.type).toBe('image/png');
  expect(shared.files?.[0]?.size).toBeGreaterThan(1000);
  await evidence(page, info, 'NEW-026', 'result');
  expect(errors).toEqual([]);
});

test('NEW-026 copy link where there is no share sheet', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
  });
  await start(page, '/play/match/m090');
  await expect(page.getByTestId('match-share')).toHaveAccessibleName('Copy link');
  await page.getByTestId('match-share').click();
  await expect(page.getByTestId('match-share-note')).toHaveText('Link copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/play\/match\/m090$/);
  await go(page, '/play/match/m090');
});
