import { expect, test } from '@playwright/test';

import { backend, evidence, go, start, watchErrors } from './_play';
import { drag, orgStart, refLogin, stubWakeLock, wakeCalls, zoneOf, reopen } from './_ref';

test('REF-010 after confirming, the referee stays on the court and sees the next match', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 3);
  const das = zoneOf(page, 'Rohan Das');
  for (let i = 0; i < 3; i += 1) {
    await das.click();
    await page.waitForTimeout(350);
  }
  await drag(page, 1);

  // 1. Still /ref/court/3, the confirmed result, and Next on this court: Banerjee v Jain, 2:00 PM (m107, no internal code shown).
  await expect(page.getByTestId('ref-locked')).toContainText('Result locked');
  await expect(page).toHaveURL(/\/ref\/court\/3$/);
  await expect(page.getByTestId('ref-next')).toContainText('Next on this court');
  await expect(page.getByTestId('ref-next')).not.toContainText('m107');
  await expect(page.getByTestId('ref-next')).toContainText('Banerjee v Jain');
  await expect(page.getByTestId('ref-next')).toContainText('2:00 PM');
  await evidence(page, info, 'REF-010', 'next');
  // NEW-021 step 3: confirming releases the wake lock.
  expect((await wakeCalls(page)).releases).toBeGreaterThanOrEqual(1);

  // 2. The organiser starts m107: its scorer opens with no new PIN (the pre-match check, then 0–0).
  await orgStart(page, 'm107');
  await expect(page.getByTestId('ref-check')).toBeVisible();
  await page.getByTestId('toss-0').click();
  await page.getByTestId('check-start').click();
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', 'Score call 0–0, game 1');

  // 3. Court 1 and the organiser's Today with the Court 3 session: neither is shown.
  await reopen(page, '/ref/court/1');
  await expect(page.getByTestId('ref-not-yours')).toBeVisible();
  await expect(page.getByTestId('ref-zone-0')).toHaveCount(0);
  await evidence(page, info, 'REF-010', 'not-yours');
  await go(page, '/organiser/today');
  await expect(page.getByText('Aarav Sen')).toHaveCount(0);

  // 4. Log out: /ref, and /ref/court/3 asks for the PIN again.
  await reopen(page, '/ref/court/3');
  await expect(page.getByTestId('ref-zone-0')).toBeVisible();
  await page.getByTestId('ref-menu').click();
  await page.getByTestId('ref-logout').click();
  await page.waitForURL(/\/ref$/);
  await reopen(page, '/ref/court/3');
  await expect(page.getByTestId('ref-gate')).toBeVisible();

  // 5. The next day the session has ended and the PIN is asked for.
  await refLogin(page, 3);
  await backend(page, async (mock) => {
    await mock.controls.clock.advance(24 * 60 * 60 * 1000);
  });
  await reopen(page, '/ref/court/3');
  await expect(page.getByTestId('ref-gate')).toBeVisible();
  expect(errors).toEqual([]);
});
