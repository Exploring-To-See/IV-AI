import { expect, test } from '@playwright/test';

import { KABIR, NTD, SLS, TIE, ownerLogin, ownerLogout, pickLineup, setTime } from './_owner';
import { evidence, go, peek, start, watchErrors } from './_play';

test('OWN-005 your lineup, submitted time, hidden from the other team', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await start(page, '/owner');
  await setTime(page, '14:41:18');
  await ownerLogin(page);
  // 1. Submit the lineup.
  await pickLineup(page);
  // 2. "Your lineup", "Submitted 2:41 PM", one row per match with its two players.
  await expect(page.getByTestId('tie-pick')).toHaveCount(0);
  await expect(page.getByTestId('tie-lineup')).toContainText('Your lineup');
  await expect(page.getByTestId('tie-submitted')).toHaveText('Submitted 2:41 PM');
  await expect(page.getByTestId('tie-lineup-rows-md')).toContainText("Men's doubles");
  await expect(page.getByTestId('tie-lineup-rows-md')).toContainText('Aarav Sen and Kabir Mehta');
  await expect(page.getByTestId('tie-lineup-rows-wd')).toContainText('Ananya Bose and Ishita Roy');
  await expect(page.getByTestId('tie-lineup-rows-xd')).toContainText('Neel Banerjee and Kavya Pillai');
  // 3. Hidden from the other team until the start; a control to change it.
  await expect(page.getByTestId('tie-lineup')).toContainText('Hidden from New Town Dinks until 3:00 PM');
  await expect(page.getByTestId('tie-change')).toBeEnabled();
  await evidence(page, info, 'OWN-005', 'submitted');
  // 4. New Town Dinks' owner: the next-tie read has no opponent lineup, and their view shows none of it.
  const seen = await peek(page, async (mock) => {
    await mock.owner(`+91${KABIR}`);
    const next = await mock.api.teams.getNextTie({ teamId: NTD });
    const theirs = await mock.api.teams.getLineup({ tieId: TIE, teamId: SLS });
    return { opponent: next.ok ? next.data.opponentLineup : 'error', lineup: theirs.ok ? theirs.data : 'error' };
  });
  expect(seen).toEqual({ opponent: null, lineup: null });
  await ownerLogout(page);
  await ownerLogin(page, KABIR);
  await expect(page.getByTestId('owner-tie')).toContainText('New Town Dinks, Flexon Team League 2026');
  await expect(page.getByText('Ananya Bose and Ishita Roy')).toHaveCount(0);
  await expect(page.getByText('Neel Banerjee and Kavya Pillai')).toHaveCount(0);
  await expect(page.getByTestId('tie-pick')).toBeVisible();
  // 5. Reload and log in again as Aarav: the lineup is still shown.
  await ownerLogout(page);
  await ownerLogin(page);
  await go(page, '/owner/tie');
  await expect(page.getByTestId('tie-submitted')).toHaveText('Submitted 2:41 PM');
  await expect(page.getByTestId('tie-lineup-rows-md')).toContainText('Aarav Sen and Kabir Mehta');
  expect(errors).toEqual([]);
});
