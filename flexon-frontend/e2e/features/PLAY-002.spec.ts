import { expect, test } from '@playwright/test';

import { actor, evidence, shown, start, watchErrors } from './_browse';

test('PLAY-002 On court now rail updates live', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Live m101, m102, m103 with scores, then the next match with its start time.
  await start(page, '/play');
  const band = page.getByTestId('on-court-now');
  const m101 = shown(band.getByTestId('match-card-m101'));
  await expect(m101).toContainText('Sen / Mehta');
  await expect(m101).toContainText('Rao / Nair');
  await expect(m101).toHaveAccessibleName(/Sen \/ Mehta 6, Rao \/ Nair 6/);
  await expect(shown(band.getByTestId('match-card-m102'))).toContainText('Kapoor / Bose');
  await expect(shown(band.getByTestId('match-card-m103'))).toContainText('Das');
  const next = shown(band.getByTestId('match-card-m104'));
  await expect(next).toContainText('12:30 PM');
  await evidence(page, info, 'PLAY-002', 'on-court-now');

  // 2. The Court 1 referee adds a rally won by Sen / Mehta: 7-6 in game 2 within 2 s, no reload.
  const ref = await actor(page, { referee: 1 });
  const deviceId = 'e2e-court-1';
  const claim = await ref.call<{ lastSeq: number; scorerToken: string }>('scoring', 'claim', { matchId: 'm101', deviceId });
  const at = await page.evaluate(() => globalThis.__FLEXON_MOCK__?.clock.now());
  await ref.call('scoring', 'submit', { matchId: 'm101', scorerToken: claim.scorerToken, events: [{ type: 'rally', winner: 0, clientId: 'e2e-r1', seq: claim.lastSeq + 1, at }] });
  await ref.call('scoring', 'release', { matchId: 'm101', scorerToken: claim.scorerToken });
  await expect(m101).toHaveAccessibleName(/Sen \/ Mehta 7, Rao \/ Nair 6/, { timeout: 2000 });
  await expect(m101).toContainText('Game 2');

  // 3. The card opens the match; All matches opens the list.
  await m101.click();
  await expect(page).toHaveURL(/\/play\/match\/m101$/);
  await page.goBack();
  await shown(page.getByTestId('all-matches')).click();
  await expect(page).toHaveURL(/\/play\/matches$/);
  await page.goBack();

  // 4. m103 is finished and confirmed: its card leaves the live group with no reload.
  await expect(shown(page.getByTestId('match-card-m103'))).toBeVisible();
  const ref3 = await actor(page, { referee: 3 });
  await ref3.finish('m103', 0);
  await expect(page.getByTestId('on-court-now').getByTestId('match-card-m103')).toHaveCount(0, { timeout: 4000 });
  await evidence(page, info, 'PLAY-002', 'after-m103');
  await ref.close();
  await ref3.close();
  expect(errors).toEqual([]);
});
