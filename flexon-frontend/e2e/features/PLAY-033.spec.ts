import { expect, test } from '@playwright/test';

import { MD35, NEW_PLAYER, asOrganiser, backend, diwaliForm, evidence, go, peek, start, toPay, watchErrors } from './_play';

async function fillMd35(page: Parameters<typeof backend>[0]) {
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    for (const [a, b] of [
      ['9811100001', '9811100002'],
      ['9811100003', '9811100004'],
    ]) {
      const r = await api.entries.addAtDesk({ tournamentId: 'diwali', categoryId: MD35, players: [{ name: `Desk ${a}`, mobile: `+91${a}` }, { name: `Desk ${b}`, mobile: `+91${b}` }], teamName: null, isPaidAtDesk: true });
      if (!r.ok) throw new Error(r.error.message);
    }
  });
}

test('PLAY-033 full category: waitlist, position, promotion', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Two desk entries: Men's doubles 3.5 reads 20 of 20.
  await start(page, '/play/enter/diwali');
  await fillMd35(page);
  // 2. A new player: full, with "Join the waitlist".
  await go(page, '/play/enter/diwali');
  await expect(page.getByTestId(`category-places-${MD35}`)).toHaveText('20 of 20');
  await expect(page.getByTestId(`category-waitlist-${MD35}`)).toHaveText('Join the waitlist');
  await evidence(page, info, 'PLAY-033', 'full');
  // 3. Join and complete: position 1, and Waitlist, position 1 at /play/me.
  await toPay(page, { category: MD35, who: { ...NEW_PLAYER }, partner: 'find' });
  await expect(page.getByTestId('enter-pay')).toHaveAccessibleName('Join the waitlist');
  await page.getByTestId('pay-accept').click();
  await page.getByTestId('enter-pay').click();
  await expect(page.getByTestId('ticket-status')).toHaveText('Waitlist, position 1');
  await evidence(page, info, 'PLAY-033', 'waitlist-ticket');
  const number = (await page.getByTestId('ticket-number').innerText()).slice(1);
  await page.getByTestId('ticket-my-entries').click();
  await expect(page.getByTestId(`entry-status-${number}`)).toHaveText('Waitlist, position 1');
  // 4. The organiser withdraws a confirmed entry and promotes the waitlisted one: an alert, no Waitlist.
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const list = await api.entries.list({ tournamentId: 'diwali', categoryId: MD35, status: 'confirmed', limit: 1 });
    const out = list.ok ? list.data.items[0] : undefined;
    if (!out) throw new Error('no confirmed entry');
    const w = await api.entries.edit({ entryId: out.id, status: 'withdrawn', refund: true, reason: 'Injury' });
    if (!w.ok) throw new Error(w.error.message);
    const waiting = await api.entries.list({ tournamentId: 'diwali', categoryId: MD35, status: 'waitlist', limit: 1 });
    const next = waiting.ok ? waiting.data.items[0] : undefined;
    if (next) {
      const p = await api.entries.promote({ entryId: next.id });
      if (!p.ok) throw new Error(p.error.message);
    }
  });
  await expect(page.getByTestId(`entry-status-${number}`)).not.toHaveText(/Waitlist/);
  const alerts = await peek(page, async (mock) => {
    await mock.as('player');
    const r = await mock.api.alerts.list({ limit: 20 });
    return r.ok ? r.data.items.map((a) => a.body.kind) : [];
  });
  expect(alerts).toContain('entry_update');
  // 5. "Close it" when full: a full category cannot be chosen and reads Full.
  await start(page, '/play/enter/diwali');
  await fillMd35(page);
  await diwaliForm(page, (form) => {
    form.controls.whenFull = 'close';
  });
  await go(page, '/play/enter/diwali');
  await expect(page.getByTestId(`category-full-${MD35}`)).toHaveText('Full');
  await expect(page.getByTestId(`category-${MD35}`)).toBeDisabled();
  expect(errors).toEqual([]);
});
