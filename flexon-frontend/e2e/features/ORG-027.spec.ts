import { expect, test } from '@playwright/test';

import { fillDate, seg } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-027 Registration tab: change the form after publishing and save', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali?tab=registration');
  // 1. Club or academy Required, Save changes: confirmed.
  await seg(page, 'field-club-state', 'Required');
  await expect(page.getByTestId('reg-unsaved')).toBeVisible();
  await page.getByTestId('reg-save').click();
  await expect(page.getByTestId('oc-notice')).toHaveText('Form saved. New entries use it at once.');
  // 2. The entry form now asks for it, required.
  const club = await peek(page, async (m) => {
    const f = await m.api.tournaments.getForm({ tournamentId: 'diwali' });
    return f.ok ? f.data.fields.find((x) => x.key === 'club')?.state : null;
  });
  expect(club).toBe('required');
  await evidence(page, info, 'ORG-027', 'saved');
  // 3. A reload keeps it.
  await go(page, '/organiser/t/diwali?tab=registration');
  await expect(page.getByTestId('field-club-state').getByRole('radio', { name: 'Required' })).toHaveAttribute('aria-checked', 'true');
  // 4. A change left unsaved is gone after a reload.
  await seg(page, 'field-photo-state', 'Optional');
  await go(page, '/organiser/t/diwali?tab=registration');
  await expect(page.getByTestId('field-photo-state').getByRole('radio', { name: 'Not asked' })).toHaveAttribute('aria-checked', 'true');
  // 5. A close date before the open date is refused.
  const opens = await page.getByTestId('controls-opens-input').inputValue();
  await fillDate(page, 'controls-closes', opens);
  await page.getByTestId('reg-save').click();
  await expect(page.getByTestId('controls-closes')).toContainText('Entries must close after they open.');
  await evidence(page, info, 'ORG-027', 'date-error');
  expect(errors).toEqual([]);
});
