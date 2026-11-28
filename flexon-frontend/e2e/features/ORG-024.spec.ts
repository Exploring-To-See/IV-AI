import { expect, test } from '@playwright/test';

import { input } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, watchErrors } from './_play';

test('ORG-024 Overview: set-up summary, editable after publishing', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1. The set-up.
  await expect(page.getByTestId('setup-type')).toContainText('Doubles');
  await expect(page.getByTestId('setup-stage')).toContainText('Groups, then knockout, 2 groups, top 2 go through');
  await expect(page.getByTestId('setup-scoring')).toContainText('Best of 3 to 11, side-out scoring');
  await expect(page.getByTestId('setup-standings')).toContainText('2 points a win');
  await expect(page.getByTestId('setup-standings')).toContainText('head to head');
  await expect(page.getByTestId('setup-courts')).toContainText('4, 30 minutes a match');
  await evidence(page, info, 'ORG-024', 'summary', { full: true });
  // 5. An empty name is refused.
  await page.getByTestId('setup-edit').click();
  await input(page, 'setup-name').fill('');
  await page.getByTestId('setup-save').click();
  await expect(page.getByTestId('setup-name')).toContainText('Give the tournament a name.');
  await input(page, 'setup-name').fill('Diwali Doubles Bash 2026');
  // 2. Venue "Flexon Arena, Court Hall B" and 3 courts: the summary and the public page show them.
  await input(page, 'setup-venue').fill('Flexon Arena, Court Hall B');
  await page.getByTestId('setup-courts-trigger').click();
  await page.getByTestId('setup-courts-sheet').getByRole('radio', { name: '3 courts' }).click();
  await evidence(page, info, 'ORG-024', 'edit');
  await page.getByTestId('setup-save').click();
  await expect(page.getByTestId('oc-notice')).toContainText('Set-up saved');
  await expect(page.getByTestId('setup-venue')).toContainText('Flexon Arena, Court Hall B');
  await expect(page.getByTestId('setup-courts')).toContainText('3, 30 minutes a match');
  // 3. The history has the edit with the old and new courts.
  await page.getByTestId('history-open').click();
  await expect(page.getByTestId('history-rows').getByRole('listitem').first()).toContainText('Courts: 4 to 3');
  await go(page, '/play/t/diwali');
  await expect(page.getByTestId('tournament-meta')).toContainText('Flexon Arena, Court Hall B');
  // 4. Kolkata Open: groups and scoring cannot change, with the reason.
  await go(page, '/organiser/t/kol26');
  await page.getByTestId('setup-edit').click();
  await expect(page.getByTestId('setup-draw-locked')).toHaveText('A draw is confirmed, so the stage, groups and qualifiers can no longer change.');
  await expect(page.getByTestId('setup-schedule-locked')).toBeVisible();
  await expect(page.getByTestId('setup-sheet')).toContainText('Matches have started, so the scoring can no longer change.');
  await expect(page.getByTestId('setup-groups-trigger')).toHaveCount(0);
  expect(errors).toEqual([]);
});
