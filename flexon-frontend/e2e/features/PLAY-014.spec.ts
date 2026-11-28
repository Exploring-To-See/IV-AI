import { expect, test } from '@playwright/test';

import { actor, evidence, flush, start, watchErrors } from './_browse';

test('PLAY-014 Rules tab', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Doubles: best of 3 games to 11, win by 2, side-out; singles: 1 game to 15, rally, win by 2.
  await start(page, '/play/t/kol26?tab=rules');
  await expect(page.getByTestId('rule-doubles').first()).toContainText('Best of 3 games to 11, win by 2, side-out scoring');
  await expect(page.getByTestId('rule-singles')).toContainText('1 game to 15, rally scoring, win by 2');
  // 2. Standings and late arrival.
  await expect(page.getByTestId('rule-standings')).toContainText(
    '2 points a win. Ties are split by head to head among all tied teams, point difference over all games, head-to-head point difference, point difference against the next-highest team and points scored.',
  );
  await expect(page.getByTestId('rule-standings')).not.toContainText('game difference');
  await expect(page.getByTestId('rule-late')).toContainText('game forfeit 10 minutes after the call, match forfeit at 15 (10 in a one-game match)');
  await evidence(page, info, 'PLAY-014', 'kol26');

  // 3. The organiser sets Diwali's points for a win to 3: its Rules tab says so after a reload.
  const org = await actor(page, 'organiser');
  const diwali = await org.call<{ format: Record<string, unknown> }>('tournaments', 'get', { tournamentId: 'diwali' });
  await org.call('tournaments', 'update', { tournamentId: 'diwali', patch: { format: { ...diwali.format, pointsPerWin: 3 } } });
  await flush(org.page);
  await org.close();
  await page.goto('/play/t/diwali?tab=rules');
  await page.reload();
  await expect(page.getByTestId('rule-standings')).toContainText('3 points a win');

  // 4. The lines come from the tournament: the league shows no Kolkata singles line.
  await page.goto('/play/t/league1?tab=rules');
  await expect(page.getByTestId('tab-rules')).not.toContainText('1 game to 15');
  await evidence(page, info, 'PLAY-014', 'league1');
  expect(errors).toEqual([]);
});
