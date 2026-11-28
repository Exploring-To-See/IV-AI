import { expect, test, type Page } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { auditOf, expectCall, orgStart, refLogin, stubWakeLock, switchCourt } from './_ref';

async function openPenalty(page: Page): Promise<void> {
  await expect(page.getByTestId('ref-zones')).toBeVisible();
  const more = page.getByTestId('ref-more');
  if (await more.isVisible()) {
    await more.click();
  }
  await page.getByTestId('ref-penalty').click();
  await expect(page.getByTestId('penalty-sheet')).toBeVisible();
}

test('REF-016 conduct penalties with the point change and escalation', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);

  // 1. Penalty: a sheet behind a confirm step with level, side, optional player and reason.
  await openPenalty(page);
  for (const id of ['penalty-level-verbal', 'penalty-level-technical_warning', 'penalty-level-technical_foul', 'penalty-side-0', 'penalty-side-1']) await expect(page.getByTestId(id)).toBeVisible();
  await page.getByTestId('penalty-review').click();
  await expect(page.getByTestId('penalty-error')).toHaveText('Choose the side.');

  // 2. Technical foul to Rao / Nair for Abuse of equipment at 6–6: 6–5–2, the server unchanged.
  await page.getByTestId('penalty-level-technical_foul').click();
  await page.getByTestId('penalty-side-1').click();
  await page.getByTestId('penalty-player-0').click();
  await page.getByTestId('penalty-reason').locator('input').fill('Abuse of equipment');
  await evidence(page, info, 'REF-016', 'form', { full: false });
  await page.getByTestId('penalty-review').click();
  await expect(page.getByTestId('penalty-effect')).toHaveText('The call becomes 6–5–2.');
  await evidence(page, info, 'REF-016', 'confirm');
  await page.getByTestId('penalty-give').click();
  await expectCall(page, 'Score call 6–5–2, game 2');
  await expect(page.getByTestId('ref-zone-0-status')).toHaveText('Serving, second server');

  // 4. The audit log lists each penalty with its reason.
  await expect.poll(async () => (await auditOf(page, 'm101')).filter((e) => e.action === 'penalty').length, { timeout: 15_000 }).toBe(1);

  // 5. A penalty before the first rally of a match.
  await orgStart(page, 'm104');
  await switchCourt(page, 4);
  await page.getByTestId('toss-0').click();
  await page.getByTestId('starting-0-0').click();
  await page.getByTestId('starting-1-0').click();
  await page.getByTestId('check-start').click();
  await openPenalty(page);
  await page.getByTestId('penalty-level-technical_foul').click();
  await page.getByTestId('penalty-side-1').click();
  await page.getByTestId('penalty-reason').locator('input').fill('Objectionable language');
  await page.getByTestId('penalty-review').click();
  await page.getByTestId('penalty-give').click();
  // A foul at nil gives the opponent the point (22.E.1).
  await expectCall(page, 'Score call 1–0–2, game 1');

  // 5. Undo removes a penalty like a rally (D-E26): named first, then the point goes back.
  await expect(page.getByTestId('ref-undo')).toHaveAccessibleName('Undo: technical foul to Qureshi / Gupta');
  await page.getByTestId('ref-undo').click();
  await expectCall(page, 'Score call 0–0–2, game 1');
  await expect(page.getByTestId('ref-toast')).toContainText('Removed: technical foul to Qureshi / Gupta. 0–0–2');
  // ...and a time-out too: the time-out bar goes and the side's allowance is back.
  await page.getByTestId('ref-timeout-open').click();
  await page.getByTestId('timeout-side-0').click();
  await page.getByTestId('timeout-start').click();
  await expect(page.getByTestId('ref-timeout')).toBeVisible();
  await expect(page.getByTestId('ref-undo')).toHaveAccessibleName(/^Undo: time-out by /);
  await page.getByTestId('ref-undo').click();
  await expect(page.getByTestId('ref-timeout')).toHaveCount(0);
  await expect(page.getByTestId('ref-undo')).toBeDisabled();
  expect(errors).toEqual([]);
});

test('REF-016 a second technical warning is applied as a technical foul, said before confirming', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 1);
  // 3. Two technical warnings: before confirming the second, the sheet says it becomes a technical foul.
  for (let i = 0; i < 2; i += 1) {
    await openPenalty(page);
    await page.getByTestId('penalty-level-technical_warning').click();
    await page.getByTestId('penalty-side-1').click();
    await page.getByTestId('penalty-reason').locator('input').fill('Delay of game');
    await page.getByTestId('penalty-review').click();
    if (i === 0) await expect(page.getByTestId('penalty-escalates')).toHaveCount(0);
    else {
      await expect(page.getByTestId('penalty-escalates')).toContainText('counts as a technical foul');
      await evidence(page, info, 'REF-016', 'escalates');
    }
    await page.getByTestId('penalty-give').click();
  }

  // The foul takes Rao / Nair's point: 6–5–2, the server unchanged.
  await expectCall(page, 'Score call 6–5–2, game 2');
  await expect.poll(async () => (await auditOf(page, 'm101')).filter((e) => e.action === 'penalty').length, { timeout: 15_000 }).toBe(2);
  expect(errors).toEqual([]);
});
