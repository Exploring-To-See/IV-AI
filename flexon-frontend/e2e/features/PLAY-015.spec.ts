import { expect, test } from '@playwright/test';

import { actor, evidence, flush, login, moveBy, start, watchErrors } from './_browse';

test('PLAY-015 Follow tournament sheet', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. As Aarav Sen, the sheet offers the whole tournament and each of the four categories.
  await start(page, '/play');
  await login(page);
  await page.goto('/play/t/kol26?tab=overview');
  const control = page.getByTestId('follow-tournament');
  await control.click();
  const sheet = page.getByTestId('follow-sheet');
  await expect(page.getByTestId('follow-whole')).toBeVisible();
  for (const id of ['kol26-md', 'kol26-wd', 'kol26-xd35', 'kol26-ms']) await expect(page.getByTestId(`follow-cat-${id}`)).toBeVisible();

  // 5. Saving with nothing ticked is refused.
  const whole = page.getByTestId('follow-whole');
  if ((await whole.getAttribute('aria-checked')) === 'true') await whole.click();
  for (const id of ['kol26-md', 'kol26-wd', 'kol26-xd35', 'kol26-ms']) {
    const box = page.getByTestId(`follow-cat-${id}`);
    if ((await box.getAttribute('aria-checked')) === 'true') await box.click();
  }
  await page.getByTestId('follow-save').click();
  await expect(page.getByTestId('follow-error')).toHaveText('Pick at least one');
  await evidence(page, info, 'PLAY-015', 'pick-one');

  // 2. Men's doubles open only: "Following"; after a reload too, with the same choice in the sheet.
  await page.getByTestId('follow-cat-kol26-md').click();
  await evidence(page, info, 'PLAY-015', 'sheet');
  await page.getByTestId('follow-save').click();
  await expect(control).toHaveText('Following');
  await flush(page);
  await page.reload();

  await expect(control).toHaveText('Following');
  await control.click();
  await expect(page.getByTestId('follow-cat-kol26-md')).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('follow-cat-kol26-ms')).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('Escape');
  void sheet;

  // 3. Moving m105 (Men's doubles open) makes an alert; moving m107 (Men's singles) does not.
  const me = await actor(page, 'player');
  const count = async () => (await me.call<{ total: number }>('alerts', 'list', { audience: 'player' })).total;
  const org = await actor(page, 'organiser');
  const n0 = await count();
  await moveBy(org, 'm105', 90, 2);
  expect(await count()).toBe(n0 + 1);
  await moveBy(org, 'm107', 120, 3);
  expect(await count()).toBe(n0 + 1);

  // 4. Unfollow: the control reads "Follow tournament"; a later move of m105 makes no alert.
  await page.goto('/play/t/kol26?tab=overview');
  await control.click();
  await page.getByTestId('follow-unfollow').click();
  await expect(control).toHaveText('Follow tournament');
  await moveBy(org, 'm105', 60, 2);
  expect(await count()).toBe(n0 + 1);
  await org.close();
  await me.close();
  expect(errors).toEqual([]);
});
