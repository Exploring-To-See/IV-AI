import { expect, test } from '@playwright/test';

import { asOrganiser, backend, evidence, login, peek, start, watchErrors , go } from './_play';

const alertsOf = (page: Parameters<typeof peek>[0]) =>
  peek(page, async (mock) => {
    await mock.as('player');
    const r = await mock.api.alerts.list({ limit: 100 });
    return r.ok ? r.data.items.map((a) => a.body) : [];
  });

test('PLAY-021 follow a match; the upcoming state', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  // 1. m104: starts at 12:30 PM on Court 4, Follow, nothing live.
  await start(page, '/play/match/m104');
  await expect(page.getByTestId('match-starts')).toHaveText('Starts at 12:30 PM on Court 4');
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Follow/);
  await expect(page.getByTestId('scoreboard')).toHaveCount(0);
  await expect(page.getByTestId('stream-block')).toHaveCount(0);
  await expect(page.getByTestId('match-scorecard')).toHaveCount(0);
  await evidence(page, info, 'PLAY-021', 'upcoming');

  // 2. As Aarav Sen: Follow reads Following with the message; still after a reload.
  await login(page);
  await go(page, '/play/match/m104');
  await page.getByTestId('match-follow').click();
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
  await expect(page.getByTestId('match-follow-note')).toContainText('Alerts come for each game and the result');
  await go(page, page.url());
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
  await evidence(page, info, 'PLAY-021', 'following');

  // 3. The organiser starts m104: an alert that it began, and the live scoreboard here.
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.matches.start({ matchId: 'm104', firstServer: 0 });
    if (!r.ok) throw new Error(r.error.message);
  });
  await expect(page.getByTestId('scoreboard')).toBeVisible();
  expect((await alertsOf(page)).some((b) => b.kind === 'match_starting' && b.matchId === 'm104')).toBe(true);

  // 4. Unfollow: Follow again, and a game finished in m104 makes no alert.
  await page.getByTestId('match-follow').click();
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Follow(?!ing)/);
  await backend(page, async (mock) => {
    await mock.referee(4);
    const deviceId = 'e2e-4';
    const claim = await mock.api.scoring.claim({ matchId: 'm104', deviceId });
    if (!claim.ok) throw new Error(claim.error.message);
    const at = await mock.controls.clock.now();
    const base = (claim.data.lastSeq ?? -1) + 1;
    const events = Array.from({ length: 11 }, (_, i) => ({ type: 'rally' as const, winner: 0 as const, clientId: `g-${i}`, seq: base + i, at }));
    const r = await mock.api.scoring.submit({ matchId: 'm104', scorerToken: claim.data.scorerToken, events });
    if (!r.ok) throw new Error(r.error.message);
    if (r.data.score.games.length !== 1) throw new Error('game 1 did not end');
  });
  expect((await alertsOf(page)).some((b) => b.kind === 'game_won' && b.matchId === 'm104')).toBe(false);

  // 5. Logged out, Follow is kept on the device and moves to the account at login.
  await go(page, '/play/me');
  await page.getByTestId('me-logout').click();
  await expect(page).toHaveURL(/\/play\/login/);
  await go(page, '/play/match/m105');
  await page.getByTestId('match-follow').click();
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
  await go(page, page.url());
  await expect(page.getByTestId('match-follow')).toHaveAccessibleName(/^Following/);
  await login(page);
  await expect(page.getByTestId('follow-match-m105')).toBeVisible();
  expect(errors).toEqual([]);
});
