import { expect, test } from '@playwright/test';

import { cont, restOfWizard, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-061 Registration is open: links, copy, share, QR, download, preview as a player', async ({ page, context }, info) => {
  test.setTimeout(180_000);
  const errors = watchErrors(page);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page, 'Winter Open Links');
  await typeAndDetails(page, t);
  await cont(page);
  await restOfWizard(page, t);
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-open-links\?published=1$/);
  const origin = new URL(page.url()).origin;
  const entry = `${origin}/play/enter/winter-open-links`;
  // 1. Registration is open, with the public page and the direct entry link.
  await expect(page.getByTestId('published-title')).toHaveText('Registration is open');
  await expect(page.getByTestId('published-links-page')).toHaveText(`${origin}/play/t/winter-open-links`);
  await expect(page.getByTestId('published-links-entry')).toHaveText(entry);
  await evidence(page, info, 'ORG-061', 'published');
  // 2. Copy link copies the entry link and says so; Share copies the message where there is no share sheet.
  await page.getByTestId('published-links-copy').click();
  await expect(page.getByTestId('published-links-note')).toHaveText('Entry link copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(entry);
  const hasShare = await page.evaluate(() => typeof navigator.share === 'function');
  if (!hasShare) {
    await page.getByTestId('published-links-share').click();
    await expect(page.getByTestId('published-links-note')).toHaveText('Sharing is not available here, so the message was copied');
    const message = await page.evaluate(() => navigator.clipboard.readText());
    expect(message).toContain('Winter Open Links');
    expect(message).toContain('Entry from ₹1,400 per pair');
    expect(message).toContain(entry);
  }
  // 3. The QR code holds the entry link; Download QR saves a PNG.
  await expect(page.getByTestId('published-links-qr')).toHaveAttribute('data-qr-value', entry);
  const download = page.waitForEvent('download');
  await page.getByTestId('published-links-download').click();
  expect((await download).suggestedFilename()).toBe('winter-open-links-entry-qr.png');
  // 6. The Registration tab has the same links and QR.
  await page.getByTestId('org-tournament-tabs').getByRole('tab', { name: 'Registration' }).click();
  await expect(page.getByTestId('reg-links-entry')).toHaveText(entry);
  await expect(page.getByTestId('reg-links-qr')).toHaveAttribute('data-qr-value', entry);
  await evidence(page, info, 'ORG-061', 'registration-tab');
  // 4. Preview as a player: step 1 lists the categories just made.
  await page.getByTestId('reg-links-preview').click();
  await expect(page).toHaveURL(/\/play\/enter\/winter-open-links$/);
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 1 of 5');
  await expect(page.getByText("Women's doubles").first()).toBeVisible();
  // 5. Logged out, the entry link starts the 5-step entry for this tournament.
  await page.evaluate(async () => globalThis.__FLEXON_MOCK__?.session.actAs(null));
  await go(page, '/play/enter/winter-open-links');
  await expect(page.getByTestId('enter-step-of')).toHaveText('Step 1 of 5');
  await expect(page.getByText("Mixed doubles").first()).toBeVisible();
  await evidence(page, info, 'ORG-061', 'entry-as-player');
  expect(errors).toEqual([]);
});
