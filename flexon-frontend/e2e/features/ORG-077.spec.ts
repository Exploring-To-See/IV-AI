import { expect, test } from '@playwright/test';

import { cont, expectStep, input, restOfWizard, seg, typeAndDetails, winterOpen } from './_create';
import { loginOrganiser } from './_org';
import { openTab } from './_orgrun';
import { AARAV, evidence, go, login, peek, watchErrors } from './_play';

test('ORG-077 category eligibility: gender, rating ceiling and age group, checked on entry', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/new');
  const t = await winterOpen(page);
  await typeAndDetails(page, t);
  await cont(page);
  await expectStep(page, 3);
  // 1. Who may enter: gender, a rating ceiling for the higher-rated player, and an age group.
  await expect(page.getByTestId('cat-xd-who').getByRole('radio')).toHaveText(['Men', 'Women', 'Mixed pair', 'Open']);
  // No segment label is cut off: a long one wraps at a word instead (design critique, "Mixed …").
  const clipped = await page.getByTestId('cat-xd-who').evaluate((el) => Array.from(el.querySelectorAll('[role="radio"] *')).filter((n) => n.scrollWidth > (n as HTMLElement).clientWidth + 1 || getComputedStyle(n).textOverflow === 'ellipsis').length);
  expect(clipped).toBe(0);
  await expect(page.getByTestId('cat-xd-who').getByRole('radio', { name: 'Mixed pair' })).toHaveAttribute('aria-checked', 'true');
  await seg(page, 'cat-wd-who', 'Open');
  await seg(page, 'cat-wd-who', 'Women');
  await expect(page.getByTestId('cat-md-ceiling')).toBeVisible();
  await expect(page.getByTestId('cat-md-min-age')).toBeVisible();
  await expect(page.getByTestId('step-categories')).not.toContainText('need a change to the data');
  // A ceiling out of range and an upside-down age group are refused; the errors go once fixed.
  await input(page, 'cat-md-ceiling').fill('7');
  await input(page, 'cat-wd-min-age').fill('40');
  await input(page, 'cat-wd-max-age').fill('30');
  await cont(page);
  await expectStep(page, 3);
  await expect(page.getByTestId('cat-md')).toContainText('A rating ceiling is a number from 2.00 to 6.00.');
  await expect(page.getByTestId('cat-wd-age-error')).toHaveText('The lowest age is above the highest.');
  await input(page, 'cat-md-ceiling').fill('3.50');
  await input(page, 'cat-wd-max-age').fill('');
  await expect(page.getByTestId('cat-md')).not.toContainText('A rating ceiling is a number');
  await expect(page.getByTestId('cat-wd-age-error')).toHaveCount(0);
  await evidence(page, info, 'ORG-077', 'eligibility');
  // 2. Publish with Men's doubles to 3.50 and Women's doubles 40 and over.
  await restOfWizard(page, t);
  await expect(page.getByTestId('step-review')).toContainText('Rating up to 3.50');
  await expect(page.getByTestId('step-review')).toContainText('Ages 40 and over');
  await page.getByTestId('wizard-publish').dblclick();
  await expect(page).toHaveURL(/\/organiser\/t\/winter-open\?published=1$/);

  const facts = await peek(page, async (mock) => {
    await mock.player(`+91${AARAV.mobile}`);
    const view = await mock.api.tournaments.get({ tournamentId: 'winter-open' });
    if (!view.ok) throw new Error(view.error.message);
    const md = view.data.categories.find((c) => c.name === "Men's doubles");
    const wd = view.data.categories.find((c) => c.name === "Women's doubles");
    const xd = view.data.categories.find((c) => c.name === 'Mixed doubles');
    // 3. A mixed category refuses a pair of two men.
    const twoMen = await mock.api.entries.create({ tournamentId: 'winter-open', categoryId: xd?.id ?? '', answers: { email: 'player@example.com', gender: 'M' }, partner: { name: 'Kabir Mehta', mobile: '+919830022211' }, wantsPartner: false, team: null, acceptsRules: true });
    return {
      md: [md?.ratingCeiling, md?.ineligibleReason],
      wd: wd?.ageGroup,
      twoMen: twoMen.ok ? 'entered' : `${twoMen.error.code}:${String(twoMen.error.params?.reason ?? '')}`,
    };
  });
  // A player rated above 3.50 (Aarav Sen, 4.21) gets the category with its reason.
  expect(facts.md).toEqual([3.5, 'rating_above_ceiling']);
  expect(facts.wd).toEqual({ minAge: 40, maxAge: null });
  expect(facts.twoMen).toMatch(/^not_eligible/);

  // 4. A desk entry that breaks a rule asks the organiser to confirm an exception, which is logged.
  await openTab(page, 'winter-open', 'players');
  await page.getByTestId('entry-add').click();
  const mdId = await peek(page, async (mock) => {
    const v = await mock.api.tournaments.get({ tournamentId: 'winter-open' });
    return v.ok ? (v.data.categories.find((c) => c.name === "Men's doubles")?.id ?? '') : '';
  });
  await page.getByTestId(`add-cat-${mdId}`).click();
  await page.getByTestId('add-name-0').locator('input').fill('Aarav Sen');
  await page.getByTestId('add-mobile-0').locator('input').fill('9830012345');
  await page.getByTestId('add-name-1').locator('input').fill('Rohit Verma');
  await page.getByTestId('add-mobile-1').locator('input').fill('9876511111');
  await page.getByTestId('add-entry-submit').click();
  await expect(page.getByTestId('add-entry-not-eligible')).toBeVisible();
  await evidence(page, info, 'ORG-077', 'exception');
  await page.getByTestId('add-entry-exception').click();
  await expect(page.getByTestId('add-entry-sheet')).toHaveCount(0);
  const logged = await peek(page, async (mock) => {
    await mock.organiser();
    const log = await mock.api.audit.list({ tournamentId: 'winter-open', limit: 50 });
    if (!log.ok) throw new Error(log.error.message);
    return log.data.items.filter((e) => e.action === 'entry_add').map((e) => JSON.stringify(e).includes('xception'));
  });
  expect(logged).toEqual([true]);

  // 2. In the entry flow, Aarav Sen (4.21) sees Men's doubles greyed with the reason; the other categories are open.
  await go(page, '/organiser/setup');
  await page.getByTestId('setup-logout').click();
  await page.waitForURL(/\/organiser$/);
  await login(page);
  await go(page, '/play/enter/winter-open');
  const md = page.getByTestId(`category-${mdId}`);
  await expect(md).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId(`category-ineligible-${mdId}`)).toHaveText('Not eligible');
  await expect(page.getByTestId(`category-reason-${mdId}`)).toHaveText('For Flexon ratings up to 3.50. Yours is higher.');
  await expect(md).toHaveAccessibleName(/Not eligible: For Flexon ratings up to 3\.50\. Yours is higher\.$/);
  await md.click({ force: true });
  await expect(md).toHaveAttribute('aria-checked', 'false');
  await evidence(page, info, 'ORG-077', 'greyed');
  expect(errors).toEqual([]);
});
