import { expect, test } from '@playwright/test';

import { evidence, go, openTab, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-036 Teams tab: edit any team, its squad and its players', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'teams');
  await page.getByTestId('team-open-team-sls').click();
  const sheet = page.getByTestId('team-sheet');
  await expect(page.getByTestId('squad-count')).toHaveText('8 players');
  await evidence(page, info, 'ORG-036', 'squad', { full: true });

  await page.getByTestId('team-rename').locator('input').fill('Salt Lake Smashers A');
  await page.getByTestId('team-rename-save').click();
  await expect(page.getByTestId('run-notice')).toContainText('Renamed to Salt Lake Smashers A');

  // Aditya Jain's "plays in", then remove Pooja Gupta.
  const aditya = sheet.getByRole('radiogroup', { name: /Plays in, Aditya Jain/ });
  const before = await aditya.getByRole('radio', { checked: true }).getAttribute('aria-label');
  await aditya.getByRole('radio', { checked: false }).click();
  await expect(page.getByTestId('run-notice')).toContainText('Aditya Jain updated');
  const remove = sheet.getByRole('button', { name: 'Remove Pooja Gupta' });
  await remove.click();
  await expect(sheet).toContainText('A submitted lineup with this player becomes incomplete');
  await sheet.locator('[data-testid^="squad-remove-confirm-"]').click();
  await expect(page.getByTestId('run-notice')).toContainText('Pooja Gupta removed from the squad');
  await expect(page.getByTestId('squad-count')).toHaveText('7 players');
  expect(before).not.toBeNull();

  // Negative: not below the minimum of 6.
  for (const name of ['Ishita Roy']) {
    const btn = sheet.getByRole('button', { name: `Remove ${name}` });
    if ((await btn.count()) === 0) continue;
    await btn.click();
    await sheet.locator('[data-testid^="squad-remove-confirm-"]').click();
  }
  const count = Number((await page.getByTestId('squad-count').innerText()).split(' ')[0]);
  if (count <= 6) {
    await sheet.locator('[data-testid^="squad-remove-"]').first().click();
    await sheet.locator('[data-testid^="squad-remove-confirm-"]').click();
    await expect(page.getByTestId('run-notice')).toContainText('The league allows 6 to');
    await expect(page.getByTestId('squad-count')).toHaveText('6 players');
  }
  await evidence(page, info, 'ORG-036', 'edited');
  await page.getByTestId('team-sheet-close').click();

  await go(page, '/play/t/league1?tab=standings');
  await expect(page.getByText('Salt Lake Smashers A').first()).toBeVisible();
  await openTab(page, 'league1', 'teams');
  const audit = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.audit.list({ teamId: 'team-sls', limit: 50 });
    return r.ok ? r.data.items.filter((a) => a.actor.name === 'S. Mukherjee' && ['squad_change', 'team_edit'].includes(a.action)).length : 0;
  });
  expect(audit).toBeGreaterThanOrEqual(3);
  expect(errors).toEqual([]);
});
