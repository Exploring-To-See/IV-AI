import path from 'node:path';

import { expect, test, type Page } from '@playwright/test';

import { XD30, chooseCategory, diwaliForm, evidence, go, partnerStep, pay, peek, start, verifyStep, watchErrors } from './_play';

const fixture = (name: string) => path.join(__dirname, '..', 'fixtures', name);

async function choosePhoto(page: Page, files: string | { name: string; mimeType: string; buffer: Buffer }) {
  const chooser = page.waitForEvent('filechooser');
  await page.getByTestId('field-photo-choose').click();
  await (await chooser).setFiles(files);
}

test('PLAY-043 entry step 2: photo, emergency contact, club', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. Photo and Emergency contact Required, Club or academy Optional; logged out, Mixed doubles 3.0.
  await start(page, '/play');
  await diwaliForm(page, (form) => {
    for (const f of form.fields) {
      if (f.key === 'photo' || f.key === 'emergency') f.state = 'required';
      if (f.key === 'club') f.state = 'optional';
    }
  });
  await go(page, '/play/enter/diwali');
  await chooseCategory(page, XD30);

  // 2. A photo control, the emergency contact's name and mobile, and club marked optional.
  await expect(page.getByTestId('field-photo')).toBeVisible();
  await expect(page.getByTestId('field-emergency-name')).toBeVisible();
  await expect(page.getByTestId('field-emergency-mobile')).toBeVisible();
  await expect(page.getByTestId('field-club')).toContainText('(optional)');
  await expect(page.getByTestId('privacy-notice-entry')).toBeVisible();

  // 3. Negative: no photo and a nine-digit emergency mobile are refused, each with its message.
  await page.getByTestId('field-name').locator('input').fill('Riya Das');
  await page.getByTestId('field-mobile').locator('input').fill('9830077777');
  const email = page.getByTestId('field-email').locator('input');
  if ((await email.count()) > 0) await email.fill('riya@example.com');
  const gender = page.getByTestId('field-gender-trigger');
  if ((await gender.count()) > 0) {
    await gender.click();
    await page.getByRole('radio', { name: 'Woman', exact: true }).click();
  }
  await page.getByTestId('field-emergency-name').locator('input').fill('Mita Das');
  await page.getByTestId('field-emergency-mobile').locator('input').fill('983009999');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 2 of/);
  await expect(page.getByTestId('field-photo-error')).toHaveText('This is required.');
  await expect(page.getByTestId('field-emergency')).toContainText('Give the name and a 10-digit mobile number.');
  await evidence(page, info, 'PLAY-043', 'refused', { full: true });

  // 5. Negative: a PDF, or a 12 MB file, is refused with a clear message.
  await choosePhoto(page, { name: 'rules.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') });
  await expect(page.getByTestId('field-photo-error')).toHaveText('This file is not a photo. Choose a JPEG, PNG or WebP.');
  await choosePhoto(page, { name: 'huge.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(12 * 1024 * 1024, 1) });
  await expect(page.getByTestId('field-photo-error')).toHaveText('This photo is over 8 MB. Choose a smaller one.');

  // 4. A JPEG: a preview; once the entry is complete the organiser has the photo with the entry.
  await choosePhoto(page, fixture('cover.jpg'));
  await expect(page.getByTestId('field-photo-preview')).toBeVisible();
  await expect(page.getByTestId('field-photo-error')).toHaveCount(0);
  await page.getByTestId('field-emergency-mobile').locator('input').fill('9830099999');
  await evidence(page, info, 'PLAY-043', 'photo');
  await page.getByTestId('enter-continue').click();
  await expect(page.getByTestId('enter-step-of')).toHaveText(/Step 3 of/);
  await verifyStep(page);
  await partnerStep(page, { name: 'Tanvi Shah', mobile: '9830040097' });
  await pay(page);
  await expect(page.getByTestId('ticket')).toBeVisible();
  const saved = await peek(page, async (mock) => {
    await mock.organiser();
    const list = await mock.api.entries.list({ tournamentId: 'diwali', categoryId: XD30, query: 'Riya Das', limit: 5 });
    const entry = list.ok ? list.data.items[0] : undefined;
    const photoId = entry?.answers.photo;
    const media = typeof photoId === 'string' ? await mock.api.media.list({ ownerId: entry?.playerIds[0] ?? '', purpose: 'entry_photo' }) : null;
    return { photoId, emergency: entry?.answers.emergency, media: media?.ok ? media.data.items.map((m) => m.id) : [] };
  });
  expect(saved.emergency).toBe('Mita Das, +919830099999');
  expect(typeof saved.photoId).toBe('string');
  expect(saved.media).toContain(saved.photoId);
  expect(errors).toEqual([]);
});
