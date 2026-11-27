import { expect, test } from '@playwright/test';

import { AARAV, KABIR, NTD, NTD_LINEUP, SLS, SLS_LINEUP, TIE, ownerLogin, pickLineup, restoreAarav, setTime } from './_owner';
import { backend, evidence, go, peek, start, watchErrors } from './_play';

const copy = (l: typeof SLS_LINEUP | typeof NTD_LINEUP) => ({ md: [...l.md], wd: [...l.wd], xd: [...l.xd] });

test('OWN-006 after the start: both lineups, matches link to the match centre', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  // 1. Both owners submit.
  await pickLineup(page);
  await backend(page, async (mock) => {
    await mock.owner(`+91${KABIR}`);
    const r = await mock.api.teams.submitLineup({ tieId: TIE, teamId: NTD, picks: copy(NTD_LINEUP) });
    if (!r.ok) throw new Error(r.error.message);
    await restoreAarav(mock);
  });
  // 4. Negative: at 2:59:59 PM neither owner sees the other's lineup.
  await setTime(page, '14:59:59');
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-opponent-rows')).toHaveCount(0);
  await expect(page.getByText('Arnab Ghosh')).toHaveCount(0);
  const before = await peek(page, async (mock) => {
    await mock.owner(`+91${KABIR}`);
    const r = await mock.api.teams.getNextTie({ teamId: NTD });
    return r.ok ? r.data.opponentLineup : 'error';
  });
  expect(before).toBeNull();
  // 2. 3:00 PM: both lineups, locked, no change control.
  await setTime(page, '15:00:00');
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-locked')).toBeVisible();
  await expect(page.getByTestId('tie-change')).toHaveCount(0);
  await expect(page.getByTestId('tie-opponent-rows-md')).toContainText('Arnab Ghosh and Sourav Dutta');
  const after = await peek(page, async (mock) => {
    await mock.owner(`+91${KABIR}`);
    const r = await mock.api.teams.getNextTie({ teamId: NTD });
    return r.ok ? r.data.opponentLineup?.picks.md : 'error';
  });
  expect(after).toEqual(['as', 'km']);
  // 3. Each of the three matches links to /play/match/<id>, whose sides show the lineup's players.
  const rows = page.getByTestId('tie-matches').getByRole('button');
  await expect(rows).toHaveCount(3);
  await evidence(page, info, 'OWN-006', 'started', { full: true });
  await rows.first().click();
  await expect(page).toHaveURL(/\/play\/match\/\w+$/);
  await expect(page.getByTestId('match-centre')).toContainText('Aarav Sen');
  await expect(page.getByTestId('match-centre')).toContainText('Arnab Ghosh');
  // 5. Negative: after 3:00 PM a submit is refused with window_closed and the lineup is unchanged.
  const late = await peek(page, async (mock) => {
    await mock.owner(`+91${AARAV}`);
    const r = await mock.api.teams.submitLineup({ tieId: TIE, teamId: SLS, picks: { ...copy(SLS_LINEUP), wd: ['ab', 'pg'] } });
    const l = await mock.api.teams.getLineup({ tieId: TIE, teamId: SLS });
    return { code: r.ok ? 'ok' : r.error.code, wd: l.ok ? l.data?.picks.wd : null };
  });
  expect(late).toEqual({ code: 'window_closed', wd: ['ab', 'ir'] });
  expect(errors).toEqual([]);
});
