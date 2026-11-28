import { expect, test } from '@playwright/test';

import { cont, expectStep, fillDate, input, venueDay } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-072 duplicate a past tournament as a new draft', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const original = await peek(page, async (m) => JSON.stringify((await m.controls.snapshot.export()).db.tournaments.find((t) => t.id === 'summer')));
  // 1. Summer Slam 2026, Duplicate: the wizard on step 2, "(copy)", no dates.
  await go(page, '/organiser/tournaments?show=past');
  await page.getByTestId('tile-summer').getByRole('button', { name: 'Duplicate' }).click();
  await expectStep(page, 2);
  await expect(input(page, 'details-name')).toHaveValue('Summer Slam 2026 (copy)');
  await expect(page.getByTestId('details-starts-input')).toHaveValue('');
  await expect(page.getByTestId('details-ends-input')).toHaveValue('');
  // 4. No photos come along.
  await expect(page.getByTestId('photos-count')).toHaveText('0 of 12 photos');
  await evidence(page, info, 'ORG-072', 'copy');
  // 3. New dates and publish.
  await fillDate(page, 'details-starts', await venueDay(page, 30));
  await fillDate(page, 'details-ends', await venueDay(page, 31));
  await cont(page);
  // 2. Steps 3 to 5 hold the original categories, format and form.
  const summer = await peek(page, async (m) => {
    const t = await m.api.tournaments.get({ tournamentId: 'summer' });
    return t.ok ? t.data.categories.map((c) => c.name) : [];
  });
  for (const name of summer) await expect(page.getByTestId('step-categories')).toContainText(name);
  await cont(page);
  await expectStep(page, 4);
  await cont(page);
  await expectStep(page, 5);
  await fillDate(page, 'controls-opens', await venueDay(page, 0));
  await fillDate(page, 'controls-closes', await venueDay(page, 29));
  await cont(page);
  await page.getByTestId('wizard-publish').click();
  await expect(page).toHaveURL(/\/organiser\/t\/summer-slam-2026-copy\?published=1$/);
  const after = await peek(page, async (m) => {
    const db = (await m.controls.snapshot.export()).db;
    return {
      summer: JSON.stringify(db.tournaments.find((t) => t.id === 'summer')),
      entries: db.entries.filter((e) => e.tournamentId === 'summer-slam-2026-copy').length,
      copy: db.tournaments.find((t) => t.id === 'summer-slam-2026-copy'),
    };
  });
  expect(after.summer).toBe(original);
  expect(after.entries).toBe(0);
  expect(after.copy?.coverPhotoId).toBeNull();
  expect(after.copy?.galleryIds).toEqual([]);
  expect(after.copy?.champions).toEqual([]);
  expect(after.copy?.categories.map((c) => c.name)).toEqual(summer);
  expect(errors).toEqual([]);
});
