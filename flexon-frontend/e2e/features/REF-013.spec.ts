import { expect, test } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { expectCall, orgStart, refLogin, stubWakeLock, tapSide, reopen } from './_ref';

test('REF-013 toss, choice, ends and starting servers; starting server again between games', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await orgStart(page, 'm104');
  await refLogin(page, 4);

  // 1. The check asks the toss winner, the choice, the side at the referee's left and each starting server.
  for (const id of ['check-toss', 'check-choice', 'check-ends', 'check-starting-0', 'check-starting-1']) await expect(page.getByTestId(id)).toBeVisible();

  // 5. Start is refused until each team has a starting server; a reload keeps the choices.
  await page.getByTestId('toss-0').click();
  await page.getByTestId('choice-serve').click();
  await page.getByTestId('starting-0-0').click();
  await page.getByTestId('check-start').click();
  await expect(page.getByTestId('check-error')).toHaveText('Choose each team’s starting server.');
  await reopen(page, '/ref/court/4');
  await expect(page.getByTestId('toss-0')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('starting-0-0')).toHaveAttribute('aria-pressed', 'true');

  // 2. Jain / Pillai won the toss and serve, Aditya Jain starts: the scorer names server and receiver, 0–0–2.
  await page.getByTestId('starting-1-0').click();
  await page.getByTestId('check-start').click();
  await expectCall(page, 'Score call 0–0–2, game 1');
  await expect(page.getByTestId('ref-call-sub')).toHaveText('Score call, game 1. Aditya Jain serves to Sana Qureshi');
  await evidence(page, info, 'REF-013', 'started');

  // 3. The public view names the same server.
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m104');
  await expect(viewer.getByTestId('scoreboard')).toContainText('Jain / Pillai serving');
  await viewer.close();

  // 4. Game 1 ends: a between-games step with a 2-minute clock and each team's starting server for game 2.
  for (let i = 0; i < 11; i += 1) await tapSide(page, 0);
  await expect(page.getByTestId('ref-between')).toContainText('Between games 1 and 2');
  await expect(page.getByTestId('ref-between')).toContainText('Game 1 to Jain / Pillai, 11–0');
  await expect(page.getByTestId('ref-between-clock')).toHaveText(/^(2:00|1:59) left$/);
  await expect(page.getByTestId('ref-between-server-0-0')).toHaveAttribute('aria-pressed', 'true');
  await evidence(page, info, 'REF-013', 'between-games');
  await page.getByTestId('ref-between-server-1-1').click();
  await page.getByTestId('ref-start-game').click();
  await expectCall(page, 'Score call 0–0–2, game 2');
  await expect(page.getByTestId('ref-call-sub')).toHaveText('Score call, game 2. Rohit Gupta serves to Kavya Pillai');
  expect(errors).toEqual([]);
});
