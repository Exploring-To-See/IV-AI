import { expect, test } from '@playwright/test';

import { evidence, peek, startAsOrganiser, watchErrors } from './_orgrun';

const ownerLogin = (page: Parameters<typeof peek>[0], mobile: string) =>
  peek(page, async (mock) => {
    await mock.controls.session.actAs(null);
    const r = await mock.api.auth.requestCode({ channel: 'whatsapp', role: 'owner', mobile });
    return r.ok ? 'ok' : r.error.code;
  });

test('ORG-033 Teams tab: league teams with owner, mobile and an access switch', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'teams');
  await expect(page.getByTestId('teams-count')).toHaveText('5 of 8');
  const list = page.getByTestId('teams-list');
  await expect(list).toContainText('Salt Lake Smashers');
  await expect(list).toContainText('Owner Aarav Sen, +91 98300 12345');
  await expect(list).toContainText('Owner Kabir Mehta');
  await expect(list).toContainText('Owner Vikram Rao');
  await expect(list).toContainText('Owner Dev Malhotra');
  await expect(page.getByTestId('team-access-team-hh')).toHaveAttribute('aria-checked', 'false');
  await expect(list).toContainText('Park Street Picklers');
  await expect(list).toContainText('No owner assigned yet');
  await expect(page.getByTestId('team-access-team-psp')).toHaveCount(0);
  await expect(page.getByTestId('team-assign-team-psp')).toBeVisible();
  await expect(page.getByTestId('teams-note')).toHaveText('Owners log in with this mobile number and can only manage their own team.');
  await evidence(page, info, 'ORG-033', 'teams', { full: true });

  await page.getByTestId('team-access-team-ntd').click();
  await expect(page.getByTestId('run-notice')).toContainText('Owner access for New Town Dinks is paused');
  await expect(page.getByTestId('team-access-team-ntd')).toHaveAttribute('aria-checked', 'false');
  expect(await ownerLogin(page, '+919830022211')).toBe('access_paused');
  await evidence(page, info, 'ORG-033', 'paused');

  await page.getByTestId('team-access-team-ntd').click();
  await expect(page.getByTestId('run-notice')).toContainText('Owner access for New Town Dinks is on');
  expect(await ownerLogin(page, '+919830022211')).toBe('ok');

  const changes = await peek(page, async (mock) => {
    await mock.organiser();
    const r = await mock.api.audit.list({ teamId: 'team-ntd', limit: 20 });
    return r.ok ? r.data.items.filter((a) => a.action === 'access_change').length : -1;
  });
  expect(changes).toBe(2);
  expect(errors).toEqual([]);
});
