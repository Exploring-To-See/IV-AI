import { expect, test } from '@playwright/test';

import { evidence, go, start, watchErrors } from './_play';
import { expectCall, goOffline, goOnline, orgStart, refLogin, stubWakeLock, tapSide, reopen } from './_ref';

test('NEW-023 pre-match check before the first rally', async ({ page }, info) => {
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');

  // 4. Negative: m101 already has rallies and opens straight on the scorer.
  await refLogin(page, 1);
  await expect(page.getByTestId('ref-zone-0')).toBeVisible();
  await expect(page.getByTestId('ref-check')).toHaveCount(0);

  // 1. m104 started: the check lists court, category, sides, format, first server and connection, before any tap area.
  await orgStart(page, 'm104');
  await go(page, '/ref');
  await page.getByTestId('ref-logout').click();
  await refLogin(page, 4);
  await expect(page.getByTestId('check-court')).toContainText('Court 4');
  await expect(page.getByTestId('check-category')).toContainText('Mixed doubles 3.5, Group A');
  await expect(page.getByTestId('check-sides')).toContainText('Aditya Jain and Kavya Pillai v Sana Qureshi and Rohit Gupta');
  await expect(page.getByTestId('check-format')).toContainText('Best of 3 games to 11, side-out scoring, win by 2');
  await expect(page.getByTestId('check-connection')).toContainText('Online');
  await expect(page.getByTestId('ref-zone-0')).toHaveCount(0);
  await page.getByTestId('toss-0').click();
  await expect(page.getByTestId('check-first')).toContainText('Jain / Pillai serve first');
  await evidence(page, info, 'NEW-023', 'check', { full: true });

  // 3. Reload before starting: the check again.
  await reopen(page, '/ref/court/4');
  await expect(page.getByTestId('ref-check')).toBeVisible();

  // 5. Offline, the check says so and still lets scoring start.
  await goOffline(page);
  await expect(page.getByTestId('check-connection')).toContainText('Offline. You can still start');
  await evidence(page, info, 'NEW-023', 'offline');
  await page.getByTestId('starting-0-0').click();
  await page.getByTestId('starting-1-0').click();
  await page.getByTestId('check-start').click();

  // 2. The scorer opens at 0–0–2.
  await expectCall(page, 'Score call 0–0–2, game 1');
  await tapSide(page, 0);
  await expect(page.getByTestId('ref-offline')).toContainText('2 rallies saved');
  await goOnline(page);
  await expect(page.getByTestId('ref-sent')).toBeVisible();

  // 3. Reload after the first rally: the scorer, not the check.
  await reopen(page, '/ref/court/4');
  await expectCall(page, 'Score call 1–0–2, game 1');
  await expect(page.getByTestId('ref-check')).toHaveCount(0);
  expect(errors.filter((e) => !/net::/.test(e))).toEqual([]);
});
