import { expect, test } from '@playwright/test';

import { actor, evidence, start, watchErrors } from './_browse';

test('NEW-004 court QR link', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Court 1 opens the live match there.
  await start(page, '/play/court/1');
  await expect(page).toHaveURL(/\/play\/match\/m101$/);

  // 2. Court 4: nothing live, the next match m104 at 12:30 PM with a Follow control.
  await page.goto('/play/court/4');
  await expect(page.getByTestId('court-next-m104')).toContainText('12:30 PM');
  await expect(page.getByTestId('court-follow')).toHaveAccessibleName('Follow match');
  await evidence(page, info, 'NEW-004', 'court-4');

  // 3. m101 finished and confirmed, the next Court 1 match started: Court 1 opens that match.
  const ref = await actor(page, { referee: 1 });
  await ref.finish('m101', 0);
  const court = await ref.call<{ next: { id: string } | null }>('scoring', 'getCourt', { court: 1 });
  const next = court.next?.id;
  expect(next).toBeTruthy();
  await ref.call('matches', 'start', { matchId: next, firstServer: 0 });
  await ref.close();
  await page.goto('/play/court/1');
  await expect(page).toHaveURL(new RegExp(`/play/match/${next}$`));

  // 4. Court 9 does not exist.
  await page.goto('/play/court/9');
  await expect(page.getByTestId('court-not-found')).toBeVisible();
  await evidence(page, info, 'NEW-004', 'not-found');
  expect(errors).toEqual([]);
});
