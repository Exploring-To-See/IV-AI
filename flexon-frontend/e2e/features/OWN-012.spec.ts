import { expect, test } from '@playwright/test';

import { SLS, ownerLogin, setTime } from './_owner';
import { asOrganiser, backend, evidence, go, peek, start, watchErrors } from './_play';

async function openAdd(page: import('@playwright/test').Page) {
  await page.getByTestId('squad-add-open').click();
  await expect(page.getByTestId('squad-add')).toBeVisible();
}
async function fillAdd(page: import('@playwright/test').Page, name: string, mobile: string, plays: 'Men’s' | 'Women’s' = 'Men’s') {
  await page.getByTestId('squad-add-name').locator('input').fill(name);
  await page.getByTestId('squad-add-mobile').locator('input').fill(mobile);
  await page.getByTestId('squad-add-plays').getByRole('radio', { name: plays, exact: true }).click();
  await page.getByTestId('squad-add-save').click();
}

test('OWN-012 add player: photo, name, mobile, plays in; the WhatsApp invite', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  await go(page, '/owner/squad');
  // 1. The form: photo, full name, mobile, plays in, and the WhatsApp note.
  await openAdd(page);
  const sheet = page.getByTestId('squad-add');
  await expect(page.getByTestId('squad-photo-add')).toBeVisible();
  await expect(page.getByTestId('squad-add-name')).toContainText('Full name');
  await expect(page.getByTestId('squad-add-mobile')).toContainText('Mobile number');
  await expect(sheet).toContainText('Plays in');
  await expect(sheet).toContainText('They get a WhatsApp message to confirm they’re on your team.');
  await evidence(page, info, 'OWN-012', 'add');
  // 4. Negative: an empty name, a nine-digit mobile.
  await page.getByTestId('squad-add-save').click();
  await expect(sheet).toContainText('Enter the player’s full name.');
  await fillAdd(page, 'Rohit Verma', '987651111');
  await expect(sheet).toContainText('Enter a 10-digit mobile number.');
  // 6. Negative: a mobile already in this squad.
  await fillAdd(page, 'Someone Else', '9830012345');
  await expect(sheet).toContainText('This mobile is already in a squad of this league.');
  // 2. Rohit Verma, 98765 11111, Men's: 9 players, the invite is waiting, the outbox holds the WhatsApp invite.
  await fillAdd(page, 'Rohit Verma', '9876511111');
  await expect(page.getByTestId('squad-add')).toHaveCount(0);
  await expect(page.getByTestId('squad-count')).toHaveText('9 players. The league allows 6 to 10.');
  const rohit = page.getByRole('button', { name: 'Edit Rohit Verma' });
  await expect(rohit).toContainText('Invite waiting');
  const outbox = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.alerts.listOutbox({ limit: 50 });
    return r.ok ? r.data.items.filter((m) => m.kind === 'player_invite' && m.teamId === SLS).map((m) => `${m.channel} ${m.sentTo}`) : [];
  });
  // The outbox masks the number: the invite went by WhatsApp to the number ending 1111.
  expect(outbox.some((m) => m.startsWith('whatsapp') && m.endsWith('1111'))).toBe(true);
  // 3. Confirm the invite (test hook): no longer waiting, and he can be chosen at /owner/lineup in the window.
  await backend(page, async (mock) => {
    await asOrganiser(mock);
    const team = await mock.api.teams.get({ teamId: SLS });
    const id = team.ok ? team.data.squad.find((m) => m.name === 'Rohit Verma')?.playerId : undefined;
    if (!id) throw new Error('no Rohit');
    const token = await mock.controls.links.squadInvite(SLS, id);
    if (!token) throw new Error('no invite token');
    const r = await mock.api.teams.confirmSquadInvite({ token });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(rohit).not.toContainText('Invite waiting');
  await setTime(page, '14:41:18');
  await go(page, '/owner/lineup');
  const chip = page.getByTestId('lineup-block-md').getByRole('button', { name: 'Rohit Verma', exact: true });
  await expect(chip).toBeEnabled();
  await chip.click();
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  // 5. Negative: with 10 players, one more is refused with "The league allows 6 to 10.".
  await go(page, '/owner/squad');
  await openAdd(page);
  await fillAdd(page, 'Tenth Player', '9876511112', 'Women’s');
  await expect(page.getByTestId('squad-count')).toHaveText('10 players. The league allows 6 to 10.');
  await openAdd(page);
  await fillAdd(page, 'Eleventh Player', '9876511113');
  await expect(page.getByTestId('squad-add-error')).toHaveText('The league allows 6 to 10.');
  expect(errors).toEqual([]);
});
