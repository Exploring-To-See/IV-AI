import { expect, test } from '@playwright/test';

import { evidence, peek, startAsOrganiser, watchErrors } from './_orgrun';

test('ORG-064 Players directory: find a player, edit their details, change a mobile', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await startAsOrganiser(page, 'diwali', 'players');
  await page.goto('/organiser/players');
  // 1. Name, mobile, area and rating, with a search by name, mobile or area.
  const first = page.getByTestId('dir-list').locator('[data-testid^="dir-player-"]').first();
  await expect(first).toBeVisible();
  await expect(first).toContainText(/\+91\s\d{5}\s\d{5}/);
  await evidence(page, info, 'ORG-064', 'list', { full: true });
  await page.getByTestId('dir-search').locator('input').fill('98300 12345'.replace(' ', ''));
  await expect(page.getByTestId('dir-player-as')).toBeVisible();

  // 2. Aarav Sen: his entries, payments with receipts and the team he owns.
  await page.getByTestId('dir-search').locator('input').fill('aarav');
  await page.getByTestId('dir-player-as').click();
  await expect(page.getByTestId('dir-name')).toHaveText('Aarav Sen');
  await expect(page.getByTestId('dir-mobile')).toHaveText(/^\+91\s98300\s12345$/);
  await expect(page.getByTestId('dir-entries')).toContainText('Diwali Doubles Bash 2026');
  await expect(page.getByTestId('dir-entries')).toContainText("Men's doubles 3.5");
  await expect(page.getByTestId('dir-entries')).toContainText('Confirmed');
  await expect(page.getByTestId('dir-payments')).toContainText('Receipt');
  await expect(page.getByTestId('dir-teams')).toContainText('Salt Lake Smashers');
  await expect(page.getByTestId('dir-detail')).not.toContainText('API');
  await evidence(page, info, 'ORG-064', 'aarav', { full: true });

  // 3. Change his area to New Town: the public profile shows it and the history has old and new values.
  await page.getByTestId('dir-edit').click();
  await page.getByTestId('dir-edit-name').locator('input').fill('');
  await page.getByTestId('dir-edit-save').click();
  await expect(page.getByTestId('dir-edit-sheet')).toContainText('Enter the name.');
  await page.getByTestId('dir-edit-name').locator('input').fill('Aarav Sen');
  await expect(page.getByTestId('dir-edit-sheet')).not.toContainText('Enter the name.');
  await page.getByTestId('dir-edit-area').locator('input').fill('New Town');
  await evidence(page, info, 'ORG-064', 'edit');
  await page.getByTestId('dir-edit-save').click();
  await expect(page.getByTestId('dir-edit-sheet')).toHaveCount(0);
  await expect(page.getByTestId('dir-area')).toContainText('New Town');
  const edit = await peek(page, async (mock) => {
    await mock.organiser();
    const log = await mock.api.audit.list({ limit: 50 });
    if (!log.ok) throw new Error(log.error.message);
    const row = log.data.items.find((e) => e.action === 'player_edit');
    return row ? { before: (row.before as { area?: string } | null)?.area, after: (row.after as { area?: string } | null)?.area, by: row.actor.name } : null;
  });
  expect(edit).toEqual({ before: 'Salt Lake', after: 'New Town', by: 'S. Mukherjee' });
  await page.goto('/play/p/as');
  await expect(page.getByText('New Town').first()).toBeVisible();

  // 4. Change Tanvi Shah's mobile with a reason; the old number no longer logs in, the new one does.
  await page.goto('/organiser/players');
  await page.getByTestId('dir-search').locator('input').fill('tanvi');
  await page.getByTestId('dir-player-ts').click();
  await page.getByTestId('dir-change-mobile').click();
  // 5 (part). A mobile another player has is refused.
  await page.getByTestId('dir-mobile-number').locator('input').fill('9830012345');
  await page.getByTestId('dir-mobile-reason').locator('input').fill('Lost her phone');
  await page.getByTestId('dir-mobile-save').click();
  await expect(page.getByTestId('dir-mobile-sheet')).toContainText('Another player already uses this mobile.');
  await page.getByTestId('dir-mobile-number').locator('input').fill('9830077777');
  await expect(page.getByTestId('dir-mobile-sheet')).not.toContainText('Another player already uses this mobile.');
  await evidence(page, info, 'ORG-064', 'mobile');
  await page.getByTestId('dir-mobile-save').click();
  await expect(page.getByTestId('dir-mobile-sheet')).toHaveCount(0);
  await expect(page.getByTestId('dir-mobile')).toHaveText(/^\+91\s98300\s77777$/);
  const logins = await peek(page, async (mock) => {
    const old = await mock.api.auth.requestCode({ channel: 'whatsapp', role: 'player', mobile: '+919830040097' });
    const fresh = await mock.api.auth.requestCode({ channel: 'whatsapp', role: 'player', mobile: '+919830077777' });
    await mock.organiser();
    const log = await mock.api.audit.list({ limit: 50 });
    return {
      oldIsNew: old.ok ? old.data.isNewAccount : null,
      freshIsNew: fresh.ok ? fresh.data.isNewAccount : null,
      logged: log.ok ? log.data.items.some((e) => e.action === 'player_edit' && e.reason === 'Lost her phone') : false,
    };
  });
  expect(logins).toEqual({ oldIsNew: true, freshIsNew: false, logged: true });

  // 5. Negative: a player session cannot list, edit or move mobiles.
  const refused = await peek(page, async (mock) => {
    await mock.player('+919830077777');
    const list = await mock.api.players.listAll({ limit: 5 });
    const upd = await mock.api.players.update({ playerId: 'as', patch: { area: 'Howrah' } });
    const mob = await mock.api.players.changeMobile({ playerId: 'as', mobile: '+919830066666', reason: 'test' });
    return [list, upd, mob].map((r) => (r.ok ? 'ok' : r.error.code));
  });
  expect(refused).toEqual(['forbidden', 'forbidden', 'forbidden']);
  expect(errors).toEqual([]);
});
