import { expect, test } from '@playwright/test';

import { actor, evidence, start, watchErrors } from './_browse';

type Results = { items: { matchId: string; isWin: boolean }[] };

test('PLAY-024 last five results and tournaments played', async ({ page }, info) => {
  const errors = watchErrors(page);
  await start(page, '/play/p/as');
  const reader = await actor(page, 'organiser');
  // 1. The last five results match his five most recent confirmed matches in the API.
  const api = await reader.call<Results>('players', 'listResults', { playerId: 'as', limit: 5 });
  const rows = page.getByTestId('player-results').locator('[data-testid^="result-"]');
  await expect(rows).toHaveCount(api.items.length);
  for (const [i, r] of api.items.entries()) {
    await expect(rows.nth(i)).toHaveAttribute('data-testid', `result-${r.matchId}`);
    await expect(rows.nth(i)).toHaveAccessibleName(new RegExp(`^${r.isWin ? 'Won' : 'Lost'}`));
  }
  // 2. Kolkata Open "Playing", Flexon Invitational "Champion"; a row opens its tournament.
  await expect(page.getByTestId('played-kol26-kol26-md')).toContainText('Playing');
  await expect(page.getByTestId('played-inv25-inv25-md')).toContainText('Champion');
  await page.getByTestId('played-kol26-kol26-md').scrollIntoViewIfNeeded();
  await evidence(page, info, 'PLAY-024', 'aarav');
  await page.getByTestId('played-kol26-kol26-md').click();
  await expect(page).toHaveURL(/\/play\/t\/kol26$/);

  // 3. m101 finished and confirmed for Rao / Nair: the newest result is a loss; Kolkata reads "Quarter-final".
  const ref = await actor(page, { referee: 1 });
  await ref.finish('m101', 1);
  await ref.close();
  await page.goto('/play/p/as');
  await page.reload();
  await expect(rows.first()).toHaveAttribute('data-testid', 'result-m101');
  await expect(rows.first()).toHaveAccessibleName(/^Lost/);
  await expect(page.getByTestId('played-kol26-kol26-md')).toContainText('Quarter-final');

  // 4. Pooja Gupta's results are her own.
  const pg = await reader.call<Results>('players', 'listResults', { playerId: 'pg', limit: 5 });
  await page.goto('/play/p/pg');
  const pgRows = page.getByTestId('player-results').locator('[data-testid^="result-"]');
  await expect(pgRows).toHaveCount(pg.items.length);
  const ids = await pgRows.evaluateAll((els) => els.map((e) => e.getAttribute('data-testid')));
  expect(ids).toEqual(pg.items.map((r) => `result-${r.matchId}`));
  expect(ids).not.toEqual(api.items.map((r) => `result-${r.matchId}`));
  await evidence(page, info, 'PLAY-024', 'pooja');
  await reader.close();
  expect(errors).toEqual([]);
});
