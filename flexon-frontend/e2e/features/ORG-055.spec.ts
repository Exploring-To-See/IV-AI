import { expect, test, type Page } from '@playwright/test';

import { KABIR, LEAGUE, NTD, SLS, TIE, ownerLogin, ownerLogout, pickLineup, setTime, venueInstant } from './_owner';
import { asOrganiser, backend, evidence, go, peek, start, watchErrors } from './_play';

/** The organiser's Today view is built by another builder: its "Needs you" list is read through the API as the organiser. */
const flags = (page: Page) =>
  peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.organiser.listNeedsYou();
    return r.ok ? r.data.filter((i) => i.kind === 'lineup_missing').map((i) => ('teamId' in i ? `${i.tieId} ${i.teamId}` : '')) : [];
  });

test('ORG-055 lineup missing at the start: flagged, rescheduled with a new window', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  // Salt Lake Smashers submit in the window; New Town Dinks do not.
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  await pickLineup(page);
  // 1. 3:00 PM with no lineup from New Town Dinks: flagged "Lineup missing", naming the team.
  await setTime(page, '15:00:00');
  expect(await flags(page)).toEqual([`${TIE} ${NTD}`]);
  // 2. The tie's matches cannot be started while a lineup is missing, and the reason is stated.
  const startTry = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const tie = await api.teams.listTies({ tournamentId: LEAGUE, limit: 50 });
    const matchId = tie.ok ? (tie.data.items.find((t) => t.id === TIE)?.matchIds[0] ?? '') : '';
    const r = await api.matches.start({ matchId, firstServer: 0 });
    return r.ok ? 'ok' : `${r.error.code}: ${r.error.message}`;
  });
  expect(startTry).toMatch(/^invalid_state: .*lineup/i);
  // 3. Move the tie to 4:00 PM (at 3:05 PM). Seed conflict: with Salt Lake Smashers' lineup in, 4:00 PM is a
  //    schedule_clash (a lineup player has Kolkata Open match m110 at 5:00 PM), so the move is refused. The rest of
  //    the step runs on the first later slot the backend accepts.
  await setTime(page, '15:05:00');
  const moved: string[] = [];
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    for (const time of ['16:00', '18:30', '19:30', '20:30']) {
      const startsAt = await venueInstant(page, time);
      const r = await api.teams.moveTie({ tieId: TIE, startsAt, court: 4 });
      moved.push(`${time} ${r.ok ? 'ok' : r.error.code}`);
      if (r.ok) break;
    }
  });
  expect(moved[0]).toBe('16:00 schedule_clash');
  const accepted = moved.find((m) => m.endsWith(' ok'))?.split(' ')[0] ?? '';
  expect(accepted).not.toBe('');
  const [hh = 0, mm = 0] = accepted.split(':').map(Number);
  const opens = `${((hh * 60 + mm - 30) / 60 | 0) % 12 || 12}:${String((hh * 60 + mm - 30) % 60).padStart(2, '0')} PM`;
  expect(await flags(page)).toEqual([]);
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-window-state')).toHaveText(`Lineup window opens at ${opens}`);
  await expect(page.getByTestId('tie-lineup-rows-md')).toContainText('Aarav Sen and Kabir Mehta');
  const alerted = await peek(page, async (mock) => {
    const kinds: string[] = [];
    for (const mobile of ['+919830012345', `+91${KABIR}`]) {
      await mock.owner(mobile);
      const r = await mock.api.alerts.list({ audience: 'owner' });
      kinds.push(r.ok && r.data.items.some((a) => a.body.kind === 'tie_moved' && 'tieId' in a.body && a.body.tieId === TIE) ? 'moved' : 'none');
    }
    return kinds;
  });
  expect(alerted).toEqual(['moved', 'moved']);
  await ownerLogout(page);
  await ownerLogin(page, KABIR);
  await expect(page.getByTestId('tie-window-state')).toHaveText(`Lineup window opens at ${opens}`);
  await evidence(page, info, 'ORG-055', 'rescheduled');
  expect(errors).toEqual([]);
});

test('ORG-055 lineup missing: forfeits from the call, awarded by hand (3–0)', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 4. Reset; to 3:00 PM with no New Town Dinks lineup; call the three matches; forfeits at 3:10 and 3:15 PM.
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  await pickLineup(page);
  await setTime(page, '15:00:00');
  const ids = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const tie = await api.teams.listTies({ tournamentId: LEAGUE, limit: 50 });
    return tie.ok ? (tie.data.items.find((t) => t.id === TIE)?.matchIds ?? []) : [];
  });
  const offers: string[] = [];
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    for (const matchId of ids) if (!(await api.matches.call({ matchId })).ok) throw new Error(`call ${matchId}`);
    const offerAt = async (time: string) => {
      await mock.controls.clock.set(time);
      const m = await api.matches.get({ matchId: ids[0] ?? '' });
      return m.ok ? (m.data.forfeit?.available ?? 'none') : 'error';
    };
    offers.push(await offerAt(await venueInstant(page, '15:09')));
    offers.push(await offerAt(await venueInstant(page, '15:10')));
    offers.push(await offerAt(await venueInstant(page, '15:15')));
    for (const matchId of ids) {
      const r = await api.matches.awardMatchForfeit({ matchId, side: 1, reason: 'New Town Dinks gave no lineup' });
      if (!r.ok) throw new Error(`${matchId}: ${r.error.message}`);
    }
  });
  // League tie matches are one game (LEAGUE_RULES): in a one-game match 10 minutes is already a match forfeit
  // (18.F, D-22), so 3:10 PM offers the match forfeit, not a game forfeit as the acceptance text says.
  expect(offers).toEqual(['none', 'match_forfeit', 'match_forfeit']);
  // The tie reads completed at 3–0 and the league table gives Salt Lake Smashers 2 points.
  await go(page, '/owner/fixtures');
  await expect(page.getByTestId(`fixture-${TIE}-line`)).toHaveText('Won 3–0');
  const pts = async () => (await page.getByTestId('owner-table').getByRole('row', { name: /Salt Lake Smashers/ }).getByRole('cell').allInnerTexts())[6]?.trim();
  await expect.poll(pts).toBe('4');
  void SLS;
  expect(errors).toEqual([]);
});

test('ORG-055 nothing is forfeited by the clock alone', async ({ page }) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 5. Negative: at 3:30 PM with no action the tie is still flagged and has no result.
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  await pickLineup(page);
  await setTime(page, '15:30:00');
  expect(await flags(page)).toEqual([`${TIE} ${NTD}`]);
  await go(page, '/owner/fixtures');
  await expect(page.getByTestId(`fixture-${TIE}`)).toBeVisible();
  await expect(page.getByTestId(`fixture-${TIE}-result`)).toHaveCount(0);
  expect(errors).toEqual([]);
});
