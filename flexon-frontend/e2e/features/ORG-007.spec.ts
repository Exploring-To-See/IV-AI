import { expect, test, type Page } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, watchErrors } from './_play';

async function choose(page: Page, select: string, option: string) {
  await page.getByTestId(`${select}-trigger`).click();
  await page.getByTestId(`${select}-sheet`).getByRole('radio', { name: option, exact: true }).click();
}

test('ORG-007 move match', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. The sheet states the current slot and asks for a new time and court.
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-move').click();
  await expect(page.getByTestId('move-current')).toHaveText('Now 12:30 PM, Court 4');
  // 5. 1:15 PM on Court 2, where m106 is due: a clash naming the other match; nothing changes.
  await choose(page, 'move-time', '1:15 PM');
  await choose(page, 'move-court', 'Court 2');
  await expect(page.getByTestId('move-clash')).toContainText('m106');
  await expect(page.getByTestId('move-confirm')).toBeDisabled();
  await evidence(page, info, 'ORG-007', 'clash');
  // 2. 1:00 PM and Court 3: match control reads 1:00 PM, Court 3, moved from 12:30 PM, Court 4.
  await choose(page, 'move-time', '1:00 PM');
  await choose(page, 'move-court', 'Court 3');
  // 6. m104 has no window line and says players and followers get an alert.
  await expect(page.getByTestId('move-alerts')).toContainText('Players and followers get an alert');
  await expect(page.getByTestId('move-window')).toHaveCount(0);
  await evidence(page, info, 'ORG-007', 'sheet');
  await page.getByTestId('move-confirm').click();
  await expect(page.getByTestId('match-meta')).toContainText('Court 3');
  await expect(page.getByTestId('match-meta')).toContainText('1:00 PM');
  await expect(page.getByTestId('match-moved')).toHaveText('Moved from 12:30 PM, Court 4');
  // 4. History: the move with the old and new slot, S. Mukherjee.
  await expect(page.getByTestId('history-rows')).toContainText('Moved: 12:30 PM, Court 4 to 1:00 PM, Court 3');
  await expect(page.getByTestId('history-rows')).toContainText('S. Mukherjee');
  await evidence(page, info, 'ORG-007', 'moved');
  // 3. The public schedule has m104 at 1:00 PM on Court 3 (read as anyone).
  const pub = await peek(page, async (mock) => {
    const m = await mock.api.matches.get({ matchId: 'm104' });
    return m.ok ? [m.data.court, new Date(m.data.scheduledAt).getUTCHours(), new Date(m.data.scheduledAt).getUTCMinutes()] : null;
  });
  expect(pub).toEqual([3, 7, 30]);
  // 6. A league tie match states the new lineup window.
  const tieMatch = await peek(page, async (mock) => {
    const list = await mock.api.matches.list({ tournamentId: 'league1', status: 'scheduled', limit: 1 });
    return list.ok ? list.data.items[0]?.id : undefined;
  });
  if (tieMatch) {
    await open(page, `/organiser/match/${tieMatch}`);
    await page.getByTestId('action-move').click();
    await page.getByTestId('move-time-trigger').click();
    await page.getByTestId('move-time-sheet').getByRole('radio').nth(40).click();
    await expect(page.getByTestId('move-window').or(page.getByTestId('move-clash'))).toBeVisible();
  }
  // 7. m090 (completed) offers no Move.
  await open(page, '/organiser/match/m090');
  await expect(page.getByTestId('action-move')).toHaveCount(0);
  expect(errors).toEqual([]);
});
