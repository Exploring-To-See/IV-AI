import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, orgScore, orgStart, ralliesOf, refLogin, stubWakeLock, tapSide } from './_ref';

test('REF-014 change ends at 6 in game 3: a step with a 1-minute clock, and the tap areas swap', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  // Each side has won one game (side-out: game 1 to Jain / Pillai 11–0, game 2 to Qureshi / Gupta 11–0).
  await orgStart(page, 'm104');
  await orgScore(page, 'm104', [...Array(11).fill(0), ...Array(11).fill(1)]);
  await refLogin(page, 4);
  await expectCall(page, 'Score call 0–0–2, game 3');
  const firstBefore = await page.getByTestId('ref-zones').locator('[data-testid^="ref-zone-"][role="button"]').first().getAttribute('data-testid');

  // 1. Tap until a side reaches 6: a full-width Change ends step with a 1-minute clock.
  for (let i = 0; i < 6; i += 1) await tapSide(page, 0);
  await expect(page.getByTestId('ref-change-ends')).toContainText('Change ends');
  await expect(page.getByTestId('ref-change-ends-clock')).toHaveText(/^(1:00|0:59) left$/);
  await evidence(page, info, 'REF-014', 'change-ends');

  // 2. Ends changed: the zones swap, still named; score and server unchanged.
  await page.getByTestId('ref-ends-changed').click();
  await expectCall(page, 'Score call 6–0–2, game 3');
  const firstAfter = await page.getByTestId('ref-zones').locator('[data-testid^="ref-zone-"][role="button"]').first().getAttribute('data-testid');
  expect(firstAfter).not.toBe(firstBefore);
  await expect(page.getByTestId('ref-zone-0')).toHaveAccessibleName(/^Rally to Aditya Jain and Kavya Pillai/);
  await expect(page.getByTestId('ref-zone-0-status')).toHaveText('Serving, second server');
  await evidence(page, info, 'REF-014', 'swapped');

  // 3. The public feed holds the end change.
  const kinds = await ralliesOf(page, 'm104');
  expect(kinds[0]).toBe('6–0–2');
  void tapSide;
  expect(errors).toEqual([]);
});

test('REF-014 a missed change can be made later and never alters the score', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  // An end change made due in the test (D-C42: the seed misses none): m104 to 6–0 in game 3 through the mock, with
  // no end change sent, so the scorer opens at the change-of-ends point.
  await orgStart(page, 'm104');
  await orgScore(page, 'm104', [...Array(11).fill(0), ...Array(11).fill(1), ...Array(6).fill(0)]);
  await refLogin(page, 4);
  await expect(page.getByTestId('ref-change-ends')).toBeVisible();
  // Later: the step goes, a reminder stays, and play goes on.
  await page.getByTestId('ref-ends-later').click();
  await expect(page.getByTestId('ref-ends-due')).toContainText('Ends change due');
  await tapSide(page, 0);
  await expectCall(page, 'Score call 7–0–2, game 3');
  await evidence(page, info, 'REF-014', 'missed');
  // 5. "Change ends now" makes the change and leaves the score as it was.
  await page.getByTestId('ref-ends-due-action').click();
  await expect(page.getByTestId('ref-ends-due')).toHaveCount(0);
  await expectCall(page, 'Score call 7–0–2, game 3');
  const kinds = await ralliesOf(page, 'm104');
  expect(kinds[0]).toBe('7–0–2');
  expect(errors).toEqual([]);
});
