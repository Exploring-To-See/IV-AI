import { expect, test } from '@playwright/test';

import { fillDate, venueDay } from './_create';
import { loginOrganiser } from './_org';
import { loginOrganiser as logInAgain } from './_orgrun';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-057 reopen entries before a draw is confirmed', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1. Close, then reopen: Close entries is current again, and the history shows it.
  await page.getByTestId('step-action').click();
  await page.getByTestId('close-sheet-confirm').click();
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, done');
  await page.getByTestId('reopen-entries').click();
  await evidence(page, info, 'ORG-057', 'reopen-sheet');
  await page.getByTestId('reopen-sheet-confirm').click();
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, next step');
  await page.getByTestId('history-open').click();
  await expect(page.getByTestId('history-rows').getByRole('listitem').first()).toContainText('Entries reopened');
  // 2. /play/t/diwali offers Enter again.
  await go(page, '/play/t/diwali');
  await expect(page.getByTestId('action-enter')).toBeVisible();
  // 3. A draw made but not confirmed is discarded on reopening.
  const discarded = await peek(page, async (m) => {
    await m.organiser();
    await m.api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: true });
    await m.api.draw.generate({ categoryId: 'diwali-md35', groupCount: 2, qualifiersPerGroup: 2, thirdPlace: 'none' });
    await m.api.tournaments.setEntriesClosed({ tournamentId: 'diwali', isClosed: false });
    const d = await m.api.draw.get({ categoryId: 'diwali-md35' });
    return d.ok ? d.data : 'error';
  });
  expect(discarded).toBeNull();
  // 4. Kolkata Open (draw confirmed): no Reopen, and the method is refused.
  await go(page, '/organiser/t/kol26');
  await expect(page.getByTestId('step-results')).toBeVisible();
  await expect(page.getByTestId('reopen-entries')).toHaveCount(0);
  const refused = await peek(page, async (m) => {
    await m.organiser();
    const r = await m.api.tournaments.setEntriesClosed({ tournamentId: 'kol26', isClosed: false });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(refused).toBe('invalid_state');
  // 5. After the closing date has passed, reopening asks for a new closing date first.
  await go(page, '/organiser/t/diwali');
  await page.getByTestId('step-action').click();
  await page.getByTestId('close-sheet-confirm').click();
  await expect(page.getByTestId('reopen-entries')).toBeVisible();
  await page.evaluate(async () => {
    const m = globalThis.__FLEXON_MOCK__;
    await m?.clock.advance(19 * 86_400_000);
    await m?.flush();
  });
  // 19 days on, the organiser session has run out (SEC-11): log in again.
  await logInAgain(page);
  await go(page, '/organiser/t/diwali');
  await page.getByTestId('reopen-entries').click();
  await page.getByTestId('reopen-sheet-confirm').click();
  await expect(page.getByTestId('reopen-sheet-error')).toHaveText('The closing date has passed. Choose a new one first.');
  await fillDate(page, 'reopen-date', await venueDay(page, 2));
  await evidence(page, info, 'ORG-057', 'new-date');
  await page.getByTestId('reopen-sheet-confirm').click();
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, next step');
  expect(errors).toEqual([]);
});
