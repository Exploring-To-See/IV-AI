import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, peek, watchErrors } from './_play';

const startsOf = (page: import('@playwright/test').Page, matchId: string) =>
  peek(page, async (mock) => {
    await mock.organiser();
    const log = await mock.api.audit.list({ matchId, action: 'match_start' });
    const m = await mock.api.matches.get({ matchId });
    return { starts: log.ok ? log.data.items.map((e) => e.actor.name) : [], status: m.ok ? m.data.status : null, call: m.ok ? m.data.score.call : null };
  });

test('ORG-006 start match and score', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 4. m105 is due on Court 2, where m102 is live: Start is refused, the court is in use.
  await open(page, '/organiser/match/m105');
  await page.getByTestId('action-start').click();
  await page.getByTestId('start-confirm').click();
  await expect(page.getByTestId('start-error')).toHaveText('The court is in use. Finish or move the match on it first.');
  await page.getByTestId('start-sheet-close').click();
  // 1. m104: Start match and score, side A serves by default, confirm: live, start entry by S. Mukherjee.
  await open(page, '/organiser/match/m104');
  await page.getByTestId('action-start').click();
  await expect(page.getByTestId('start-server').getByRole('radio', { name: 'Jain / Pillai' })).toHaveAttribute('aria-checked', 'true');
  await evidence(page, info, 'ORG-006', 'start-sheet');
  // 5. Double activation: one start entry.
  await page.getByTestId('start-confirm').dblclick();
  // REF-011: the scorer of Court 4 opens.
  await expect(page).toHaveURL(/\/ref\/court\/4/);
  const after = await startsOf(page, 'm104');
  expect(after).toEqual({ starts: ['S. Mukherjee'], status: 'live', call: '0–0–2' });
  // 2. Live for viewers at 0–0 with the call 0–0–2 (read through the public API above); match control reads Live.
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('match-status')).toHaveText('Live, scoring open');
  await expect(page.getByTestId('history-rows')).toContainText('Started');
  await evidence(page, info, 'ORG-006', 'live');
  expect(errors).toEqual([]);
});
