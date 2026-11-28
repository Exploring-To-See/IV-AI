import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { backend, evidence, go, watchErrors } from './_play';

test('ORG-026 Registration tab: tag, places, dates, preview, copy entry link', async ({ page, context }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali?tab=registration');
  // 1. Entries open, 50 of 80 places, the dates.
  await expect(page.getByTestId('reg-tag')).toHaveText('Entries open');
  await expect(page.getByTestId('reg-places')).toHaveAccessibleName('50 of 80 places');
  await expect(page.getByTestId('reg-status')).toContainText(/Opens \d+ \w+, closes \d+ \w+/);
  await evidence(page, info, 'ORG-026', 'registration');
  // 2. Copy entry link: the clipboard holds /play/enter/diwali.
  await page.getByTestId('reg-copy').click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toBe(`${new URL(page.url()).origin}/play/enter/diwali`);
  // 3. Preview form opens the preview.
  await page.getByTestId('reg-preview').click();
  await expect(page.getByTestId('form-preview')).toContainText('Entry form preview');
  await page.getByTestId('form-preview').getByRole('button', { name: 'Close' }).first().click();
  // 5. A desk entry: 51 of 80 with no reload.
  await backend(page, async (mock) => {
    await mock.organiser();
    const made = await mock.api.entries.addAtDesk({ tournamentId: 'diwali', categoryId: 'diwali-xd30', players: [{ name: 'Desk One', mobile: '+919830099001' }, { name: 'Desk Two', mobile: '+919830099002' }], teamName: null, isPaidAtDesk: true });
    if (!made.ok) throw new Error(made.error.message);
  });
  await expect(page.getByTestId('reg-places')).toHaveAccessibleName('51 of 80 places');
  // 4. Close entries on the Overview: Entries closed here and on /play/t/diwali.
  await page.getByTestId('org-tournament-tabs').getByRole('tab', { name: 'Overview' }).click();
  await page.getByTestId('step-action').click();
  await page.getByTestId('close-sheet-confirm').click();
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, done');
  await page.getByTestId('org-tournament-tabs').getByRole('tab', { name: 'Registration' }).click();
  await expect(page.getByTestId('reg-tag')).toHaveText('Entries closed');
  await go(page, '/play/t/diwali');
  await expect(page.getByTestId('tournament-state')).toContainText('Entries closed');
  expect(errors).toEqual([]);
});
