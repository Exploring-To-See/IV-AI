import { expect, test } from '@playwright/test';

import { evidence, go, peek, start, watchErrors } from './_play';
import { expectCall, refLogin, stubWakeLock, tapSide } from './_ref';

const feedCount = (page: import('@playwright/test').Page, matchId: string) =>
  peek(page, async (mock) => {
    const r = await mock.api.matches.getFeed({ matchId, limit: 100 });
    return r.ok ? r.data.items.filter((i) => i.event.type === 'rally').length : -1;
  });

test('REF-004 tap the side that won the rally', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  await expectCall(page, 'Score call 6–6–2, game 2');
  const before = await feedCount(page, 'm101');

  // A second tab of the same browser shares the mock backend: it is the public view.
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m101');
  await expect(viewer.getByTestId('scoreboard')).toBeVisible();

  // 1. Rao / Nair win the rally: side out to them, 6–6–1, first server.
  await tapSide(page, 1);
  await expectCall(page, 'Score call 6–6–1, game 2');
  await expect(page.getByTestId('ref-zone-1-status')).toHaveText('Serving, first server');
  await expect(page.getByTestId('ref-zone-0-status')).toHaveText('Receiving');
  await expect(viewer.getByTestId('scoreboard')).toContainText('Sen / Mehta 6, Rao / Nair 6. Game 2. Rao / Nair serving, first server', { timeout: 2000 });

  // 2. Again: their point, 7–6–1.
  await tapSide(page, 1);
  await expectCall(page, 'Score call 7–6–1, game 2');
  await expect(viewer.getByTestId('scoreboard')).toContainText('Sen / Mehta 6, Rao / Nair 7', { timeout: 2000 });
  await evidence(page, info, 'REF-004', 'after-taps');

  // 5. Each tap is its own rally in the feed.
  await expect.poll(() => feedCount(page, 'm101')).toBe(before + 2);

  // 6. A double tap inside 300 ms counts once.
  await page.getByTestId('ref-zone-1').dblclick();
  await page.waitForTimeout(500);
  await expectCall(page, 'Score call 8–6–1, game 2');
  await expect.poll(() => feedCount(page, 'm101')).toBe(before + 3);
  await viewer.close();

  // 4. Court 3 (m103, rally scoring): Rohan Das wins the rally, 13–7, Das serves.
  await go(page, '/ref');
  await page.getByTestId('ref-logout').click();
  await expect(page.getByTestId('ref-pin-form')).toBeVisible();
  await refLogin(page, 3);
  const das = page.getByRole('button', { name: /^Rally to Rohan Das/ });
  await expect(das).toBeVisible();
  await das.click();
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Score call 13–7/);
  await expect(das).toHaveAccessibleName(/Serving/);
  await evidence(page, info, 'REF-004', 'rally-scoring');
  expect(errors).toEqual([]);
});
