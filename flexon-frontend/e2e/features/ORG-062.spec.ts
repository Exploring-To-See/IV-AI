import { expect, test } from '@playwright/test';

import { choose, fixture } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-062 photos after publishing: edit the cover and gallery, match-day photos', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1. Edit photos opens the same editor as the wizard.
  await page.getByTestId('photos-edit').click();
  await expect(page.getByTestId('edit-photos-cover-add')).toBeVisible();
  // 2. A cover: the header and the tiles use it with no reload.
  await choose(page, () => page.getByTestId('edit-photos-cover-add').click(), fixture('cover.jpg'));
  await page.getByTestId('crop-confirm').click();
  await expect(page.getByTestId('edit-photos-cover')).toBeVisible();
  await evidence(page, info, 'ORG-062', 'editor');
  await page.getByTestId('photos-sheet').getByRole('button', { name: 'Done' }).click();
  await expect(page.getByTestId('org-tournament-cover')).toBeVisible();
  await expect(page.getByTestId('overview-photos')).toBeVisible();
  // Replace it.
  const coverId = () =>
    page.evaluate(async () => {
      const s = (await globalThis.__FLEXON_MOCK__?.snapshot.export()) as { db: { tournaments: { id: string; coverPhotoId: string | null }[] } };
      return s.db.tournaments.find((t) => t.id === 'diwali')?.coverPhotoId ?? null;
    });
  const first = await coverId();
  expect(first).toBeTruthy();
  await page.getByTestId('photos-edit').click();
  await choose(page, () => page.getByTestId('edit-photos-cover-change').click(), fixture('gallery-1.jpg'));
  await page.getByTestId('crop-confirm').click();
  await expect.poll(coverId).not.toBe(first);
  await page.getByTestId('photos-sheet').getByRole('button', { name: 'Done' }).click();
  await evidence(page, info, 'ORG-062', 'overview');
  await go(page, '/organiser/tournaments?show=upcoming');
  await expect(page.getByTestId('tile-diwali-cover')).toBeVisible();
  // 3. After the event: Add match-day photos adds to the gallery.
  await go(page, '/organiser/t/summer');
  await page.getByTestId('photos-edit').click();
  await expect(page.getByTestId('edit-photos-gallery-add')).toHaveText('Add match-day photos');
  await choose(page, () => page.getByTestId('edit-photos-gallery-add').click(), [fixture('gallery-2.jpg')]);
  await expect(page.getByTestId('edit-photos-count')).toHaveText('1 of 12 photos');
  const gallery = await peek(page, async (m) => {
    const t = await m.api.tournaments.get({ tournamentId: 'summer' });
    return t.ok ? t.data.gallery.length : -1;
  });
  expect(gallery).toBe(1);
  // 4. A referee or an owner cannot change the photos.
  const refused = await peek(page, async (m) => {
    await m.referee(1);
    const asRef = await m.api.tournaments.update({ tournamentId: 'summer', patch: { galleryIds: [] } });
    await m.owner();
    const asOwner = await m.api.tournaments.update({ tournamentId: 'summer', patch: { galleryIds: [] } });
    return [asRef.ok ? 'ok' : asRef.error.code, asOwner.ok ? 'ok' : asOwner.error.code];
  });
  expect(refused).toEqual(['forbidden', 'forbidden']);
  expect(errors).toEqual([]);
});
