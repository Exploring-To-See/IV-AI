import { expect, test } from '@playwright/test';

import { asOrganiser, backend, evidence, start, watchErrors , go } from './_play';

test('PLAY-016 matches: live with count, upcoming, results', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. Live 3: m101, m102, m103 with court, category, stage, names and scores.
  await start(page, '/play/matches');
  await expect(page.getByRole('radio', { name: 'Live, 3 matches' })).toBeVisible();
  for (const id of ['m101', 'm102', 'm103']) await expect(page.getByTestId(`match-row-${id}`)).toBeVisible();
  await expect(page.getByTestId('match-row-m101')).toHaveAccessibleName(/Court 1, Men's doubles open, Quarter-final 1\. .*Sen \/ Mehta.*6.*Rao \/ Nair.*6/);
  await evidence(page, info, 'PLAY-016', 'live');
  // 2. Upcoming: m104 12:30 PM Court 4, m105 3:00 PM Court 2. Results: m090 11-7, 11-9.
  await page.getByRole('radio', { name: 'Upcoming' }).click();
  await expect(page.getByTestId('group-kol26-court-4').getByTestId('match-row-m104')).toContainText('12:30 PM');
  await expect(page.getByTestId('group-kol26-court-2').getByTestId('match-row-m105')).toContainText('3:00 PM');
  await evidence(page, info, 'PLAY-016', 'upcoming');
  await page.getByRole('radio', { name: 'Results' }).click();
  await expect(page).toHaveURL(/show=results/);
  await expect(page.getByTestId('match-row-m090')).toHaveAccessibleName(/11.*7.*11.*9|2.*0/);
  await expect(page.getByTestId('match-row-m090')).toContainText('11');
  await evidence(page, info, 'PLAY-016', 'results');
  // 3. The segment survives a reload; a row opens its match.
  await go(page, page.url());
  await expect(page.getByRole('radio', { name: 'Results' })).toHaveAttribute('aria-checked', 'true');
  await page.getByTestId('match-row-m090').click();
  await expect(page).toHaveURL(/\/play\/match\/m090$/);
  // 4. The league's matches are reachable under their tournament.
  await go(page, '/play/matches?show=results');
  await expect(page.getByTestId('group-league1')).toContainText('Flexon Team League 2026');
  // 5. All three live matches confirmed: Live is empty with 0, no reload.
  await go(page, '/play/matches');
  await expect(page.getByRole('radio', { name: 'Live, 3 matches' })).toBeVisible();
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    for (const matchId of ['m101', 'm102', 'm103']) {
      const m = await api.matches.get({ matchId });
      if (!m.ok) throw new Error(m.error.message);
      const r = await api.matches.awardWalkover({ matchId, winner: 0, reason: 'Ended for the test' });
      if (!r.ok) {
        // A started match cannot be a walkover: play it out as the referee instead.
        await mock.referee(m.data.court);
        const deviceId = `e2e-${matchId}`;
        const claim = await mock.api.scoring.claim({ matchId, deviceId });
        if (!claim.ok) throw new Error(claim.error.message);
        let seq = (claim.data.lastSeq ?? -1) + 1;
        let over = false;
        while (!over) {
          const s = await mock.api.scoring.submit({ matchId, scorerToken: claim.data.scorerToken, events: [{ type: 'rally', winner: 0, clientId: `e2e-${matchId}-${seq}`, seq, at: await mock.controls.clock.now() }] });
          if (!s.ok) throw new Error(s.error.message);
          seq += 1;
          over = s.data.score.matchOver;
        }
        const c = await mock.api.scoring.confirm({ matchId, scorerToken: claim.data.scorerToken });
        if (!c.ok) throw new Error(c.error.message);
        await mock.organiser();
      }
    }
  });
  await expect(page.getByRole('radio', { name: 'Live, 0 matches' })).toBeVisible();
  await expect(page.getByTestId('matches-empty-live')).toBeVisible();
  expect(errors).toEqual([]);
});
