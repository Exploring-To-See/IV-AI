import { expect, test } from '@playwright/test';

import { choose, cont, expectStep, fixture, input, restOfWizard, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-060 wizard photos: 16:9 cover crop, gallery reorder and remove, kept on reload', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page, 'Winter Open Photos');
  // 1. Step 2 has a Photos section with Add cover photo and Add photos.
  await typeAndDetails(page, t);
  await expect(page.getByTestId('photos-cover-add')).toBeVisible();
  await expect(page.getByTestId('photos-gallery-add')).toBeVisible();
  // 5. A PDF and a 12 MB file are refused with a clear message.
  await choose(page, () => page.getByTestId('photos-cover-add').click(), { name: 'rules.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') });
  await expect(page.getByTestId('photos-error')).toHaveText('That file is not a photo we can use. Choose a JPEG, PNG or WebP image.');
  await choose(page, () => page.getByTestId('photos-gallery-add').click(), { name: 'huge.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(12 * 1024 * 1024, 1) });
  await expect(page.getByTestId('photos-error')).toHaveText('That photo is over 8 MB. Choose a smaller one.');
  // 2. A JPEG cover: the 16:9 crop appears; confirm it: the cover shows with Change and Remove.
  await choose(page, () => page.getByTestId('photos-cover-add').click(), fixture('cover.jpg'));
  await expect(page.getByTestId('crop-sheet')).toBeVisible();
  const frame = await page.getByTestId('crop-frame').boundingBox();
  expect(frame && Math.abs(frame.width / frame.height - 16 / 9) < 0.03).toBe(true);
  await page.getByTestId('crop-place').getByRole('radio', { name: 'Left' }).click();
  await evidence(page, info, 'ORG-060', 'crop');
  await page.getByTestId('crop-confirm').click();
  await expect(page.getByTestId('photos-cover')).toBeVisible();
  await expect(page.getByTestId('photos-cover-change')).toBeVisible();
  await expect(page.getByTestId('photos-cover-remove')).toBeVisible();
  // 3. Three gallery photos; the third moves to first, the second is removed: 2 photos in that order.
  await choose(page, () => page.getByTestId('photos-gallery-add').click(), [fixture('gallery-1.jpg'), fixture('gallery-2.jpg'), fixture('gallery-3.png')]);
  await expect(page.getByTestId('photos-count')).toHaveText('3 of 12 photos');
  const idOf = (i: number) => page.getByTestId(`photos-item-${i}`).getAttribute('data-media-id');
  const [a, b, c] = [await idOf(0), await idOf(1), await idOf(2)];
  await page.getByTestId('photos-earlier-2').click();
  await page.getByTestId('photos-earlier-1').click();
  expect([await idOf(0), await idOf(1), await idOf(2)]).toEqual([c, a, b]);
  await page.getByTestId('photos-remove-1').click();
  await expect(page.getByTestId('photos-count')).toHaveText('2 of 12 photos');
  expect([await idOf(0), await idOf(1)]).toEqual([c, b]);
  await evidence(page, info, 'ORG-060', 'photos', { full: true });
  // 6. Reload: the photos are still there.
  await go(page, '/organiser/new');
  await expectStep(page, 2);
  await expect(page.getByTestId('photos-cover')).toBeVisible();
  await expect(page.getByTestId('photos-count')).toHaveText('2 of 12 photos');
  expect([await idOf(0), await idOf(1)]).toEqual([c, b]);
  // 4. Publish: the tournament has the cover and the two photos in order; tiles and the header use the cover.
  await cont(page);
  await restOfWizard(page, t);
  await expect(page.getByTestId('review-photos')).toContainText('Cover set, 2 gallery photos');
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-open-photos\?published=1$/);
  await expect(page.getByTestId('org-tournament-cover')).toBeVisible();
  const made = await peek(page, async (mock) => {
    const got = await mock.api.tournaments.get({ tournamentId: 'winter-open-photos' });
    return got.ok ? { cover: got.data.coverPhoto?.id ?? null, gallery: got.data.gallery.map((m) => m.id) } : null;
  });
  expect(made?.cover).toBeTruthy();
  expect(made?.gallery).toEqual([c, b]);
  await go(page, '/organiser/tournaments?show=upcoming');
  await expect(page.getByTestId('tile-winter-open-photos-cover')).toBeVisible();
  await expect(page.getByTestId('tile-diwali-cover')).toHaveCount(0);
  await evidence(page, info, 'ORG-060', 'tiles');
  expect(errors).toEqual([]);
});
