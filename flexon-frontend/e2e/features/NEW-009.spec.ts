import { expect, test } from '@playwright/test';

import { actor, evidence, start, watchErrors, type Actor } from './_browse';

/** Pays the entry's fee as the player, by UPI. */
async function payFor(player: Actor, entryId: string): Promise<void> {
  const order = await player.call<{ id: string }>('payments', 'createOrder', { entryId });
  await player.call('payments', 'pay', { orderId: order.id, method: 'upi' });
}

test('NEW-009 Partners wanted', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Aarav Sen enters Diwali Mixed doubles 3.0 asking for a partner, and pays.
  await start(page, '/play/t/diwali');
  await expect(page.getByTestId('partners-wanted')).toHaveCount(0);
  const aarav = await actor(page, 'player');
  const made = await aarav.call<{ entry: { id: string }; order: { id: string } | null }>('entries', 'create', {
    tournamentId: 'diwali',
    categoryId: 'diwali-xd30',
    answers: { email: 'aarav.sen@example.in', gender: 'M' },
    partner: null,
    wantsPartner: true,
    team: null,
    acceptsRules: true,
  });
  await payFor(aarav, made.entry.id);
  await aarav.close();

  // 2. Logged out, the list shows him under Mixed doubles 3.0 with area and rating, no mobile or email.
  const list = page.getByTestId('partners-wanted');
  await expect(list).toContainText('Mixed doubles 3.0', { timeout: 4000 });
  const row = page.getByTestId(`partner-request-${made.entry.id}`);
  await expect(row).toContainText('Aarav Sen');
  await expect(row).toContainText('Salt Lake, Flexon rating 4.21');
  await expect(list).not.toContainText('+91');
  await expect(list).not.toContainText('@');
  await list.scrollIntoViewIfNeeded();
  await evidence(page, info, 'NEW-009', 'list');

  // 3. Kabir Mehta asks too; the organiser pairs Aarav: he leaves the list with no reload, Kabir stays.
  const kabir = await actor(page, { player: '+919830022211' });
  const second = await kabir.call<{ entry: { id: string }; order: { id: string } | null }>('entries', 'create', {
    tournamentId: 'diwali',
    categoryId: 'diwali-xd30',
    answers: { email: 'kabir.mehta@example.in', gender: 'M' },
    partner: null,
    wantsPartner: true,
    team: null,
    acceptsRules: true,
  });
  await payFor(kabir, second.entry.id);
  await kabir.close();
  const other = page.getByTestId(`partner-request-${second.entry.id}`);
  await expect(other).toBeVisible({ timeout: 4000 });
  const ira = await actor(page, { player: '+919876543210', name: 'Ira Ghosh' });
  await ira.call('players', 'updateMe', { gender: 'F' });
  const third = await ira.call<{ entry: { id: string }; order: { id: string } | null }>('entries', 'create', {
    tournamentId: 'diwali',
    categoryId: 'diwali-xd30',
    answers: { email: 'ira.ghosh@example.in', gender: 'F' },
    partner: null,
    wantsPartner: true,
    team: null,
    acceptsRules: true,
  });
  await payFor(ira, third.entry.id);
  await ira.close();
  await expect(page.getByTestId(`partner-request-${third.entry.id}`)).toBeVisible({ timeout: 4000 });
  const org = await actor(page, 'organiser');
  await org.call('entries', 'pair', { entryId: made.entry.id, partnerEntryId: third.entry.id });
  await expect(row).toHaveCount(0, { timeout: 4000 });
  await expect(other).toBeVisible();

  // 4. The organiser switches "Let players ask for a partner" off: the list is not shown at all.
  const form = await org.call<{ controls: Record<string, unknown> }>('tournaments', 'getForm', { tournamentId: 'diwali' });
  await org.call('tournaments', 'updateForm', { tournamentId: 'diwali', form: { ...form, controls: { ...form.controls, allowsPartnerRequests: false } } });
  await expect(list).toHaveCount(0, { timeout: 4000 });
  await org.close();
  expect(errors).toEqual([]);
});
