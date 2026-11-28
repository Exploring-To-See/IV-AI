import { expect, test } from '@playwright/test';

import { evidence, ownerLoginOutcome, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-035 Teams tab: Assign owner by name and mobile, with a WhatsApp invite', async ({ page }, info) => {
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'league1', 'teams');
  await page.getByTestId('team-assign-team-psp').click();
  const sheet = page.getByTestId('assign-owner-sheet');
  await expect(sheet).toContainText('Park Street Picklers');
  // Negative first: empty name and a nine-digit mobile.
  await page.getByTestId('assign-owner-mobile').locator('input').fill('983005551');
  await page.getByTestId('assign-owner-submit').click();
  await expect(sheet).toContainText('Enter the name');
  await expect(sheet).toContainText('Enter a 10-digit mobile number');
  await evidence(page, info, 'ORG-035', 'errors');
  await page.getByTestId('assign-owner-name').locator('input').fill('Riya Kapoor');
  // Each error goes the moment its field is fixed; the other stays until its own field is.
  await expect(sheet).not.toContainText('Enter the name');
  await expect(sheet).toContainText('Enter a 10-digit mobile number');
  await page.getByTestId('assign-owner-mobile').locator('input').fill('9830055512');
  await expect(sheet).not.toContainText('Enter a 10-digit mobile number');
  await evidence(page, info, 'ORG-035', 'sheet');
  await page.getByTestId('assign-owner-submit').click();
  await expect(page.getByTestId('run-notice')).toContainText('Riya Kapoor owns Park Street Picklers. A WhatsApp invite is on its way.');
  await expect(page.getByTestId('team-owner-team-psp')).toHaveText('Owner Riya Kapoor, +91 98300 55512');
  await expect(page.getByTestId('team-access-team-psp')).toHaveAttribute('aria-checked', 'true');
  await evidence(page, info, 'ORG-035', 'assigned', { full: true });

  const facts = await peek(page, async (mock) => {
    await mock.organiser();
    const out = await mock.api.alerts.listOutbox({ limit: 100 });
    const audit = await mock.api.audit.list({ teamId: 'team-psp', limit: 20 });
    await mock.owner('+919830055512');
    const mine = await mock.api.teams.listMine();
    return {
      invite: out.ok && out.data.items.some((m) => m.teamId === 'team-psp' && m.channel === 'whatsapp' && m.sentTo.endsWith('5512')),
      audit: audit.ok && audit.data.items.some((a) => a.action === 'owner_assign'),
      teams: mine.ok ? mine.data.map((t) => t.name) : [],
    };
  });
  expect(facts).toEqual({ invite: true, audit: true, teams: ['Park Street Picklers'] });

  // A new owner for a team that has one: the old owner's login is refused.
  await page.getByTestId('team-open-team-hh').click();
  await page.getByTestId('team-sheet-assign').click();
  await expect(page.getByTestId('assign-owner-sheet')).toContainText('This replaces Dev Malhotra');
  await page.getByTestId('assign-owner-name').locator('input').fill('Sana Iqbal');
  await page.getByTestId('assign-owner-mobile').locator('input').fill('9830055599');
  await page.getByTestId('assign-owner-submit').click();
  await expect(page.getByTestId('team-owner-team-hh')).toContainText('Sana Iqbal');
  const old = await ownerLoginOutcome(page, '+919831177788');
  expect(old).not.toBe('ok');
  // C-06: no text says "app" on its own.
  expect(await page.locator('body').innerText()).not.toMatch(/\bapp\b/i);
  expect(errors).toEqual([]);
});
