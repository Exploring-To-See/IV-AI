import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { evidence, watchErrors } from './_play';

test('ORG-005 match control: status steps and actions', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  // 1. m104: sides, Court 4, 12:30 PM, R. Sarkar, Scheduled of four steps, and the four actions.
  await open(page, '/organiser/match/m104');
  await expect(page.getByTestId('match-title')).toHaveText('Jain / Pillai v Qureshi / Gupta');
  await expect(page.getByTestId('match-meta')).toContainText('Court 4');
  await expect(page.getByTestId('match-meta')).toContainText('12:30 PM');
  await expect(page.getByTestId('match-meta')).toContainText('R. Sarkar');
  await expect(page.getByTestId('match-status')).toHaveText('Scheduled');
  for (const step of ['Scheduled', 'Called', 'Live', 'Completed']) await expect(page.getByTestId('match-steps')).toContainText(step);
  for (const id of ['action-call', 'action-start', 'action-move', 'action-forfeit']) await expect(page.getByTestId(id)).toBeVisible();
  // 4. m104 offers no Correct the result.
  await expect(page.getByTestId('action-correct')).toHaveCount(0);
  await evidence(page, info, 'ORG-005', 'scheduled');
  await page.getByTestId('action-call').click();
  await expect(page.getByTestId('match-status')).toHaveText('Called at 12:10 PM');
  // 2. m101: Live, 11–5 and 6–6, Score this match, Move match, Award forfeit.
  await open(page, '/organiser/match/m101');
  await expect(page.getByTestId('match-status')).toHaveText('Live, scoring open');
  await expect(page.getByTestId('match-score')).toHaveAccessibleName(/Sen \/ Mehta 6, Rao \/ Nair 6/);
  await expect(page.getByTestId('match-score')).toContainText('11');
  await expect(page.getByTestId('match-score')).toContainText('5');
  for (const id of ['action-score', 'action-move', 'action-forfeit']) await expect(page.getByTestId(id)).toBeVisible();
  await evidence(page, info, 'ORG-005', 'live');
  // 3, 4. m090: Completed, 11–7, 11–9; only Correct the result.
  await open(page, '/organiser/match/m090');
  await expect(page.getByTestId('match-status')).toHaveText('Completed, locked');
  await expect(page.getByTestId('match-result')).toContainText('11–7, 11–9');
  await expect(page.getByTestId('action-correct')).toBeVisible();
  for (const id of ['action-start', 'action-move', 'action-forfeit', 'action-call']) await expect(page.getByTestId(id)).toHaveCount(0);
  await evidence(page, info, 'ORG-005', 'completed');
  // 5. Not found.
  await open(page, '/organiser/match/does-not-exist');
  await expect(page.getByTestId('match-not-found')).toBeVisible();
  expect(errors).toEqual([]);
});
