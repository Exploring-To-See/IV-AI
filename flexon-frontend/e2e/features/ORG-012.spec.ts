import { expect, test } from '@playwright/test';

import { cont, expectStep, input, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-012 wizard shell: six steps, Back and Continue, checks, the draft survives a reload', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const before = await peek(page, async (m) => (await m.controls.snapshot.export()).db.tournaments.length);
  // 1. Six steps; step 1 of 6.
  await go(page, '/organiser/new');
  await expect(page.getByTestId('wizard-steps')).toHaveAccessibleName('Step 1 of 6');
  // Every step is named to assistive technology; the titles show from 768 px, and a phone shows the bars only, so no
  // title breaks mid-word in a narrow cell (the heading and "Step 1 of 6" name the current step).
  const names = ['Type', 'Details', 'Categories', 'Format and scoring', 'Registration form', 'Review'];
  const items = page.getByTestId('wizard-steps').getByRole('listitem');
  for (const [i, name] of names.entries()) await expect(items.nth(i)).toHaveAccessibleName(new RegExp(`^${name}, `));
  const wide = (page.viewportSize()?.width ?? 0) >= 768;
  for (const name of names) {
    const title = page.getByTestId('wizard-steps').getByText(name, { exact: true });
    if (wide) await expect(title).toBeVisible();
    else await expect(title).toBeHidden();
  }
  if (wide) {
    // No title is wider than its cell (a word cut in two would overflow or wrap inside the word).
    const cut = await page.getByTestId('wizard-steps').evaluate((el) => Array.from(el.querySelectorAll('[role="listitem"]')).filter((li) => li.scrollWidth > li.clientWidth + 1).length);
    expect(cut).toBe(0);
  }
  await expect(page.getByTestId('wizard-title')).toHaveText('Type');
  await expectStep(page, 1);
  await evidence(page, info, 'ORG-012', 'step1');
  // 2. Continue to step 2 and back: the type is still chosen.
  await page.getByTestId('type-league').click();
  await cont(page);
  await expectStep(page, 2);
  await page.getByTestId('wizard-back').click();
  await expect(page.getByTestId('type-league')).toHaveAttribute('aria-checked', 'true');
  await page.getByTestId('type-doubles').click();
  // 3. Step 2 with no name: refused, the step stays.
  await cont(page);
  await cont(page);
  await expect(page.getByTestId('details-name')).toContainText('Give the tournament a name.');
  await expectStep(page, 2);
  await evidence(page, info, 'ORG-012', 'name-error');
  // 5. Reload on step 3: the flow resumes with the values entered so far.
  const t = await winterOpen(page);
  await page.getByTestId('wizard-back').click();
  await typeAndDetails(page, t);
  await cont(page);
  await expectStep(page, 3);
  await go(page, '/organiser/new');
  await expectStep(page, 3);
  await expect(page.getByTestId('wizard-resumed')).toBeVisible();
  await page.getByTestId('wizard-back').click();
  await expect(input(page, 'details-name')).toHaveValue('Winter Open');
  // 4. Leave the flow: nothing was published.
  await go(page, '/organiser/tournaments?show=upcoming');
  await expect(page.getByTestId('tournaments-upcoming')).not.toContainText('Winter Open');
  expect(await peek(page, async (m) => (await m.controls.snapshot.export()).db.tournaments.length)).toBe(before);
  expect(errors).toEqual([]);
});
