import { expect, test } from '@playwright/test';

import { evidence, isWide, start, watchErrors } from './_browse';

test('NEW-001 four destinations, account and bell beside them, funnel folded into Tournaments', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. Exactly Home, Matches, Tournaments, Players; Log in and the bell outside them.
  await start(page, '/play');
  const nav = isWide(page) ? page.getByTestId('play-siderail') : page.getByTestId('play-tabbar');
  const role = isWide(page) ? 'link' : 'tab';
  const main = isWide(page) ? nav.getByRole('link').filter({ hasNotText: /FLEXON/ }) : nav.getByRole('tab');
  await expect(main).toHaveText([/Home/, /Matches/, /Tournaments/, /Players/]);
  await expect(page.getByTestId('play-appbar').getByRole('button', { name: 'Log in' })).toBeVisible();
  await expect(page.getByTestId('play-appbar-bell')).toBeVisible();
  await evidence(page, info, 'NEW-001', 'navigation');

  // 2. Tournaments opens the list with format and status filters and the sport switcher.
  await nav.getByRole(role, { name: 'Tournaments' }).click();
  await expect(page).toHaveURL(/\/play\/tournaments$/);
  await expect(page.getByTestId('format-chips')).toBeVisible();
  await expect(page.getByTestId('status-seg')).toBeVisible();
  for (const sport of ['Padel', 'Badminton', 'Tennis', 'Table tennis', 'Squash']) {
    await expect(page.getByRole('button', { name: `${sport}, Coming soon`, exact: true })).toBeVisible();
  }
  await expect(page.getByRole('button', { name: 'Pickleball', exact: true })).toBeVisible();

  // 3. The old funnel addresses end on /play/tournaments.
  for (const old of ['/play/sports', '/play/pickleball', '/play/formats']) {
    await page.goto(old);
    await expect(page).toHaveURL(/\/play\/tournaments$/);
  }

  // 4. No destination inside Play is named "Events" (the pillar is FLEXON EVENTS).
  await page.goto('/play');
  await expect(page.getByRole('tab', { name: 'Events', exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Events', exact: true })).toHaveCount(0);

  // 5. From 1024 the same four, with the pillars as a second group.
  if (isWide(page)) {
    const pillars = page.getByTestId('play-siderail').getByRole('group', { name: 'FLEXON' });
    await expect(pillars.getByRole('link')).toHaveText([/FLEXON home/, /FLEXON BUILDS/, /FLEXON EVENTS/, /FLEXON VENUES/]);
    await pillars.getByRole('link', { name: 'FLEXON EVENTS' }).click();
    await expect(page).toHaveURL(/\/events$/);
  }
  expect(errors).toEqual([]);
});
