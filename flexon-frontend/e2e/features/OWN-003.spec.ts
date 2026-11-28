import { expect, test } from '@playwright/test';

import { AARAV, SLS, TIE, ownerLogin, venueInstant } from './_owner';
import { asOrganiser, backend, evidence, peek, start, watchErrors } from './_play';

test('OWN-003 next tie card: crests, time and court, the moved notice', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await ownerLogin(page);
  // 1. Salt Lake Smashers, Flexon Team League; the tie against New Town Dinks today at 3:00 PM, both crests.
  await expect(page.getByTestId('owner-tie')).toContainText('Salt Lake Smashers, Flexon Team League 2026');
  await expect(page.getByTestId('tie-when')).toHaveText(/^Today, 3:00 PM, Court \d$/);
  await expect(page.getByRole('img', { name: 'Salt Lake Smashers' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'New Town Dinks' })).toBeVisible();
  // 2. The organiser moved it from 4:00 PM to 3:00 PM; the window moved with it.
  await expect(page.getByTestId('tie-moved')).toHaveText('The organiser moved this tie from 4:00 PM to 3:00 PM. Your lineup window moved with it.');
  // 4. Help text: times and courts are set by the organiser.
  await expect(page.getByTestId('tie-help')).toContainText('Tie times and courts are set by the organiser.');
  await evidence(page, info, 'OWN-003', 'next-tie');
  // 3. The organiser moves it to 3:30 PM: no reload, the card and the notice follow, and the owner has an alert.
  const at = await venueInstant(page, '15:30');
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const tie = await api.teams.listTies({ teamId: SLS });
    const court = tie.ok ? (tie.data.items.find((t) => t.id === TIE)?.court ?? 4) : 4;
    const r = await api.teams.moveTie({ tieId: TIE, startsAt: at, court });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('tie-when')).toHaveText(/^Today, 3:30 PM, Court \d$/);
  await expect(page.getByTestId('tie-moved')).toHaveText('The organiser moved this tie from 3:00 PM to 3:30 PM. Your lineup window moved with it.');
  const alerts = await peek(page, async (mock) => {
    await mock.owner(`+91${AARAV}`);
    const r = await mock.api.alerts.list({ audience: 'owner' });
    return r.ok ? r.data.items.map((a) => a.body.kind) : [];
  });
  expect(alerts).toContain('tie_moved');
  // 5. Edge: every tie of the team completed: no tie is scheduled.
  await backend(page, async (mock) => {
    await asOrganiser(mock);
    const ties = await mock.api.teams.listTies({ teamId: SLS, limit: 50 });
    if (!ties.ok) throw new Error(ties.error.message);
    const last = ties.data.items.at(-1)?.matchIds.at(-1);
    await mock.controls.clock.set(new Date(Date.parse(ties.data.items.at(-1)?.startsAt ?? '') + 4 * 3600_000).toISOString());
    // Sessions end after a long idle gap (SEC-11): log in again after the clock jump.
    await asOrganiser(mock);
    for (const t of ties.data.items.filter((x) => x.status !== 'completed')) {
      for (const matchId of t.matchIds) {
        const r = await mock.api.matches.awardWalkover({ matchId, winner: 0, reason: 'Test: season played' });
        if (!r.ok) throw new Error(`${matchId}: ${r.error.message}`);
      }
    }
    void last;
  });
  // The clock jump ended the owner's session too (SEC-11): log in again.
  await ownerLogin(page);
  await expect(page.getByTestId('tie-none')).toContainText('No tie is scheduled for your team.');
  await evidence(page, info, 'OWN-003', 'no-tie');
  expect(errors).toEqual([]);
});
