import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-023 Overview: six steps, a button on the next one only; Close entries', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1. Published and Entries open done ("50 of 80 places taken"); Close entries is current, the only button.
  await expect(page.getByTestId('step-published')).toHaveAccessibleName('Published, done');
  await expect(page.getByTestId('step-entries_open')).toHaveAccessibleName('Entries open, done');
  await expect(page.getByTestId('step-entries_open-detail')).toHaveText('50 of 80 places taken');
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, next step');
  await expect(page.getByTestId('step-action')).toHaveCount(1);
  await expect(page.getByTestId('step-close_entries').getByTestId('step-action')).toHaveText('Close entries');
  await evidence(page, info, 'ORG-023', 'progress');
  // 6. A step that is not next is refused.
  const refused = await peek(page, async (m) => {
    await m.organiser();
    const r = await m.api.schedule.publish({ tournamentId: 'diwali' });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(refused).toBe('invalid_state');
  // 2. Close entries and confirm: Make the draw is now the only step with a button.
  await page.getByTestId('step-action').click();
  await page.getByTestId('close-sheet-confirm').click();
  await expect(page.getByTestId('step-close_entries')).toHaveAccessibleName('Close entries, done');
  await expect(page.getByTestId('step-make_draw').getByTestId('step-action')).toHaveText('Open the draw');
  await expect(page.getByTestId('step-action')).toHaveCount(1);
  await evidence(page, info, 'ORG-023', 'closed');
  // 4. The history shows the close with S. Mukherjee.
  await page.getByTestId('history-open').click();
  await expect(page.getByTestId('history-rows').getByRole('listitem').first()).toContainText('Entries closed');
  await expect(page.getByTestId('history-rows').getByRole('listitem').first()).toContainText('S. Mukherjee');
  // 3. /play/t/diwali says entries closed; /play/enter/diwali refuses.
  await go(page, '/play/t/diwali');
  await expect(page.getByTestId('tournament-state')).toContainText('Entries closed');
  await expect(page.getByTestId('action-enter')).toHaveCount(0);
  await go(page, '/play/enter/diwali');
  await expect(page.getByTestId('enter-closed')).toBeVisible();
  // 5. Kolkata Open: five steps done, Results is current.
  await go(page, '/organiser/t/kol26');
  await expect(page.getByTestId('step-publish_schedule')).toHaveAccessibleName('Publish the schedule, done');
  await expect(page.getByTestId('step-results')).toHaveAccessibleName('Results published, next step');
  expect(errors).toEqual([]);
});
