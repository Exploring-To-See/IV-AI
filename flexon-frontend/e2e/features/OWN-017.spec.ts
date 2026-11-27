import { expect, test } from '@playwright/test';

import { AARAV, HOWRAH, NTD, TIE, ownerLogin } from './_owner';
import { asOrganiser, backend, evidence, go, peek, start, watchErrors } from './_play';

test('OWN-017 own team only: access paused, mobile not registered', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. 98311 77788 (Howrah Heat, access off): the paused message, no team data.
  await start(page, '/owner');
  await page.getByTestId('owner-mobile').locator('input').fill(HOWRAH);
  await page.getByTestId('owner-send').click();
  await expect(page.getByText('The organiser has paused access for this team. Ask them to switch it on again.')).toBeVisible();
  await expect(page.getByTestId('code-step')).toHaveCount(0);
  await expect(page.getByText('Howrah Heat')).toHaveCount(0);
  // 2. Aarav Sen logged in; the organiser switches Salt Lake Smashers off: the paused message, no team data.
  await ownerLogin(page);
  await expect(page.getByTestId('tie-card')).toBeVisible();
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.setAccess({ teamId: 'team-sls', isAccessOn: false });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('owner-paused')).toBeVisible({ timeout: 31_000 });
  await expect(page.getByTestId('tie-card')).toHaveCount(0);
  await go(page, '/owner/squad');
  await expect(page.getByTestId('owner-paused')).toBeVisible();
  await expect(page.getByTestId('squad-grid')).toHaveCount(0);
  await evidence(page, info, 'OWN-017', 'paused');
  // 3. Access on again: the owner logs in and sees the team.
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.teams.setAccess({ teamId: 'team-sls', isAccessOn: true });
    if (!r.ok) throw new Error(r.error.message);
  });
  await page.evaluate(async () => {
    await globalThis.__FLEXON_MOCK__?.session.actAs(null);
    await globalThis.__FLEXON_MOCK__?.flush();
  });
  await ownerLogin(page);
  await expect(page.getByTestId('tie-card')).toBeVisible();
  // 4. Negative: with this session, New Town Dinks' squad (contacts), lineup and receipts are refused or empty.
  const reads = await peek(page, async (mock) => {
    await mock.owner(`+91${AARAV}`);
    const next = await mock.api.teams.getNextTie({ teamId: NTD });
    const lineup = await mock.api.teams.getLineup({ tieId: TIE, teamId: NTD });
    const squad = await mock.api.teams.get({ teamId: NTD });
    const payments = await mock.api.payments.list({ limit: 100 });
    const ntdEntry = squad.ok ? squad.data.entryId : '';
    return {
      next: next.ok ? 'ok' : next.error.code,
      lineup: lineup.ok ? lineup.data : 'error',
      mobiles: squad.ok ? squad.data.squad.filter((m) => m.mobile !== null).length : -1,
      receipts: payments.ok ? payments.data.items.filter((p) => p.entryId === ntdEntry).length : -1,
    };
  });
  expect(reads).toEqual({ next: 'forbidden', lineup: null, mobiles: 0, receipts: 0 });
  // 5. Negative: no owner route offers creating a league or changing a tie's time or court.
  for (const path of ['/owner/tie', '/owner/lineup', '/owner/squad', '/owner/fixtures', '/owner/payments']) {
    await go(page, path);
    await expect(page.getByRole('button', { name: /move|reschedule|create|new league|change court|change time/i })).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});
