import { expect, test } from '@playwright/test';

import { playOut, type TestMock } from '../../src/api/mock/__tests__/harness';

import { loginOrganiser } from './_org';
import { backend, evidence, go, peek, watchErrors } from './_play';

const must = <T,>(r: { ok: true; data: T } | { ok: false; error: { message: string } }): T => {
  if (!r.ok) throw new Error(r.error.message);
  return r.data;
};

/** Test Cup: one category of two desk entries, entries closed, a one-group draw confirmed, the schedule out and its only match played out and confirmed by the court's referee. */
async function testCup(mock: TestMock, today: string) {
  await mock.organiser();
  const api = mock.api;
  const t = must(
    await api.tournaments.create({
      clientId: 'e2e-test-cup-0001',
      name: 'Test Cup',
      type: 'doubles',
      startsOn: today,
      endsOn: today,
      venueName: 'Flexon Arena, Salt Lake',
      courtCount: 1,
      format: { stage: 'rr', groupCount: 1, qualifiersPerGroup: 1, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '18:00', walkoverAfterMinutes: 10 },
      league: null,
      categories: [{ name: 'Open doubles', discipline: 'doubles', eligibility: 'open', maxEntries: 8, feePaise: 0, feeUnit: 'pair' }],
      form: { fields: [], questions: [], controls: { opensAt: new Date(Date.parse(`${today}T00:00:00+05:30`) - 86_400_000).toISOString(), closesAt: `${today}T18:29:00.000Z`, closedByOrganiserAt: null, approval: 'auto', whenFull: 'close', collectsFee: false, refundPolicy: 'none', allowsPartnerRequests: false, partnerHoldHours: 48 } },
    }),
  );
  const categoryId = t.categories[0]?.id ?? '';
  must(await api.entries.addAtDesk({ tournamentId: t.id, categoryId, players: [{ name: 'Cup One', mobile: '+919830077001' }, { name: 'Cup Two', mobile: '+919830077002' }], teamName: null, isPaidAtDesk: true }));
  must(await api.entries.addAtDesk({ tournamentId: t.id, categoryId, players: [{ name: 'Cup Three', mobile: '+919830077003' }, { name: 'Cup Four', mobile: '+919830077004' }], teamName: null, isPaidAtDesk: true }));
  must(await api.tournaments.setEntriesClosed({ tournamentId: t.id, isClosed: true }));
  must(await api.draw.generate({ categoryId, groupCount: 1, qualifiersPerGroup: 1, thirdPlace: 'none' }));
  must(await api.draw.confirm({ categoryId }));
  must(await api.schedule.build({ tournamentId: t.id, firstMatchTime: '18:00', matchMinutes: 30 }));
  must(await api.schedule.publish({ tournamentId: t.id }));
  const match = must(await api.matches.list({ tournamentId: t.id })).items[0];
  if (!match) throw new Error('no match');
  must(await api.matches.start({ matchId: match.id, firstServer: 0, court: 4 }));
  await mock.referee(4);
  await playOut(mock, match.id, 'e2e-ref-4', 0);
  must(await api.scoring.confirm({ matchId: match.id, deviceId: 'e2e-ref-4' }));
  await api.scoring.release({ matchId: match.id, deviceId: 'e2e-ref-4' });
  await mock.as('organiser');
  return { id: t.id, winner: match.sideNames[0] ?? '' };
}

test('ORG-025 publish results, completed, champions', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 6. Kolkata Open has matches to play: refused, with the number unfinished.
  await go(page, '/organiser/t/kol26');
  await page.getByTestId('step-results').getByTestId('step-action').click();
  await page.getByTestId('results-sheet-confirm').click();
  await expect(page.getByTestId('results-sheet-error')).toHaveText(/^\d+ matches are not finished yet\. Finish them first\.$/);
  await evidence(page, info, 'ORG-025', 'refused');
  // 1. Test Cup through the test hook, its only match finished and confirmed by the referee.
  const today = await page.evaluate(async () => {
    const now = Date.parse((await globalThis.__FLEXON_MOCK__?.clock.now()) ?? '');
    return new Date(now + 330 * 60_000).toISOString().slice(0, 10);
  });
  let id = '';
  let winner = '';
  await backend(page, async (mock) => {
    ({ id, winner } = await testCup(mock, today));
  });
  // 2. Results is current: publish it; six steps done and Completed.
  await go(page, `/organiser/t/${id}`);
  await expect(page.getByTestId('step-results')).toHaveAccessibleName('Results published, next step');
  await page.getByTestId('step-results').getByTestId('step-action').click();
  await page.getByTestId('results-sheet-confirm').click();
  await expect(page.getByTestId('step-results')).toHaveAccessibleName('Results published, done');
  await expect(page.getByTestId('overview-completed')).toBeVisible();
  // 3. The champion is recorded and shown.
  // The final's winner: side A of the only match, whichever pair the draw put there.
  const pair = winner.includes('One') ? 'Cup One / Cup Two' : 'Cup Three / Cup Four';
  await expect(page.getByTestId('champions')).toContainText(pair);
  await evidence(page, info, 'ORG-025', 'completed');
  // 4. Past on /play/tournaments, the champion on its page.
  const champs = await peek(page, async (m) => {
    const t = await m.api.tournaments.get({ tournamentId: id });
    return t.ok ? [t.data.status, t.data.champions.length] : [];
  });
  expect(champs).toEqual(['completed', 1]);
  await go(page, `/play/t/${id}`);
  await expect(page.getByTestId('overview-results')).toContainText(pair.split(' / ')[0] ?? '');
  // 5. /organiser/tournaments: Past, "All steps done".
  await go(page, '/organiser/tournaments?show=past');
  await expect(page.getByTestId(`tile-${id}`)).toContainText('All steps done');
  expect(errors).toEqual([]);
});
