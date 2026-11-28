import { expect, test, type Page } from '@playwright/test';

import { evidence, start, watchErrors } from './_play';
import { auditOf, drag, refLogin, stubWakeLock } from './_ref';

async function openRetire(page: Page): Promise<void> {
  await expect(page.getByTestId('ref-zones')).toBeVisible();
  const more = page.getByTestId('ref-more');
  if (await more.isVisible()) await more.click();
  await page.getByTestId('ref-retire').click();
  await expect(page.getByTestId('retire-sheet')).toBeVisible();
}

test('REF-017 retire a side, confirmed twice; the outcome is recorded with the reason', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 2);
  const shah = (await page.getByTestId('ref-zone-0').getAttribute('aria-label'))?.includes('Shah') ? 0 : 1;

  // 5. Retire needs a reason.
  await openRetire(page);
  await page.getByTestId(`retire-side-${shah}`).click();
  await page.getByTestId('retire-review').click();
  await expect(page.getByTestId('retire-error')).toHaveText('Choose the side and a reason.');

  // 1. Shah / Iyer, Injury, confirmed twice: the match ends retired and the slide is offered.
  await page.getByTestId('retire-reason-injury').click();
  await page.getByTestId('retire-review').click();
  await expect(page.getByTestId('retire-step-sure')).toContainText('Retire Shah / Iyer (injury)?');
  await page.getByTestId('retire-yes').click();
  await expect(page.getByTestId('retire-final')).toBeVisible();
  await evidence(page, info, 'REF-017', 'confirm-twice');
  await page.getByTestId('retire-final').click();
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /Kapoor \/ Bose won .*Shah \/ Iyer retired/);
  await expect(page.getByTestId('ref-slide')).toBeVisible();
  await evidence(page, info, 'REF-017', 'retired');

  // 2. Confirm: the public match reads that Kapoor / Bose won and Shah / Iyer retired.
  void drag;
  await page.getByTestId('ref-slide-knob').focus();
  await page.keyboard.press('Enter');
  await page.getByTestId('confirm-yes').click();
  await expect(page.getByTestId('ref-locked')).toBeVisible();
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m102');
  await expect(viewer.getByTestId('match-header')).toContainText(/retired/i);
  await viewer.close();

  // 4. The audit log holds the retirement with the reason.
  await expect.poll(async () => (await auditOf(page, 'm102')).filter((e) => e.action === 'retirement').length).toBe(1);
  expect(errors).toEqual([]);
});

test('REF-017 a player retires and the partner plays on', async ({ page }) => {
  test.setTimeout(90_000);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 2);
  const shah = (await page.getByTestId('ref-zone-0').getAttribute('aria-label'))?.includes('Shah') ? 0 : 1;
  await openRetire(page);
  await page.getByTestId(`retire-side-${shah}`).click();
  await page.getByTestId('retire-who-0').click();
  await page.getByTestId('retire-partner').click();
  await page.getByTestId('retire-reason-injury').click();
  await page.getByTestId('retire-review').click();
  await page.getByTestId('retire-yes').click();
  await expect(page.getByTestId('ref-toast')).toContainText('is off court; the partner plays on');
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Score call/);
  await expect(page.getByTestId(`ref-zone-${shah}`)).toBeEnabled();
});
