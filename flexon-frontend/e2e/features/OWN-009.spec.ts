import { expect, test } from '@playwright/test';

import { AARAV, KABIR, LEAGUE, SLS, SLS_LINEUP, TIE, advance, ownerLogin, setTime } from './_owner';
import { asOrganiser, evidence, go, peek, start, watchErrors } from './_play';

test('OWN-009 submit lineup, change until the start, locked at the start', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  await go(page, '/owner/lineup');
  // 5. Negative: with a match short of two players Submit cannot be used and says what is missing;
  // the backend refuses such a lineup too, naming the match (test hook).
  await page.getByTestId('pick-md-as').click();
  for (const id of ['ab', 'ir']) await page.getByTestId(`pick-wd-${id}`).click();
  for (const id of ['nb', 'kp']) await page.getByTestId(`pick-xd-${id}`).click();
  await expect(page.getByTestId('lineup-left')).toHaveText('1 pick to go');
  await expect(page.getByTestId('lineup-submit')).toBeDisabled();
  await evidence(page, info, 'OWN-009', 'short');
  const refused = await peek(page, async (mock) => {
    await mock.owner(`+91${AARAV}`);
    const r = await mock.api.teams.submitLineup({ tieId: TIE, teamId: SLS, picks: { md: ['as'], wd: ['ab', 'ir'], xd: ['nb', 'kp'] } });
    return r.ok ? 'ok' : `${r.error.code}:${r.error.field ?? ''}`;
  });
  expect(refused).toBe('lineup_invalid:md');
  await expect(page).toHaveURL(/\/owner\/lineup$/);
  // 1. The full lineup: /owner/tie reads submitted.
  await page.getByTestId('pick-md-km').click();
  await evidence(page, info, 'OWN-009', 'ready');
  await page.getByTestId('lineup-submit').click();
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-submitted')).toHaveText('Submitted 2:41 PM');
  // 2. The organiser's To review lists it against New Town Dinks.
  const reviews = await peek(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.entries.listReviews({ tournamentId: LEAGUE });
    return r.ok ? r.data.items.filter((i) => i.kind === 'lineup').map((i) => `${i.names.join(', ')} v ${i.opponentName}`) : [];
  });
  expect(reviews).toEqual(['Salt Lake Smashers v New Town Dinks']);
  // 3. Change it: Pooja Gupta for Ishita Roy; a new submitted time.
  await advance(page, 2 * 60_000);
  await page.getByTestId('tie-change').click();
  await expect(page).toHaveURL(/\/owner\/lineup$/);
  await expect(page.getByTestId('pick-wd-ir')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('pick-wd-ir').click();
  await page.getByTestId('pick-wd-pg').click();
  await page.getByTestId('lineup-submit').click();
  await expect(page).toHaveURL(/\/owner\/tie$/);
  await expect(page.getByTestId('tie-lineup-rows-wd')).toContainText('Ananya Bose and Pooja Gupta');
  await expect(page.getByTestId('tie-submitted')).toHaveText('Submitted 2:43 PM');
  // 4. 3:00 PM: locked, cannot be changed; the last version stands.
  await setTime(page, '15:00:00');
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-locked')).toBeVisible();
  await expect(page.getByTestId('tie-change')).toHaveCount(0);
  await expect(page.getByTestId('tie-lineup-rows-wd')).toContainText('Ananya Bose and Pooja Gupta');
  await evidence(page, info, 'OWN-009', 'locked');
  // 6. Negative: New Town Dinks' owner submitting for Salt Lake Smashers is refused with forbidden.
  await setTime(page, '14:50:00');
  const code = await peek(page, async (mock) => {
    await mock.owner(`+91${KABIR}`);
    const r = await mock.api.teams.submitLineup({ tieId: TIE, teamId: SLS, picks: { md: [...SLS_LINEUP.md], wd: [...SLS_LINEUP.wd], xd: [...SLS_LINEUP.xd] } });
    return r.ok ? 'ok' : r.error.code;
  });
  expect(code).toBe('forbidden');
  expect(errors).toEqual([]);
});
