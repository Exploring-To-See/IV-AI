import { expect, test } from '@playwright/test';

import { evidence, expectNoSideScroll, shown, start, watchErrors } from './_browse';

const sections = [
  'About these rules',
  'The court and equipment',
  'How a rally works',
  'Scoring',
  'Switching ends and timeouts',
  'Line calls and etiquette',
  'Common mistakes',
  'Glossary',
  'Rules in FLEXON tournaments',
];

test('PLAY-041 pickleball rules guide', async ({ page }, info) => {
  const errors = watchErrors(page);
  // 1. The guide's sections in order, with a contents list that jumps to each.
  await start(page, '/play/rules');
  const contents = page.getByTestId('rules-contents').getByRole('link');
  await expect(contents).toHaveCount(sections.length);
  expect(await contents.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label')))).toEqual(sections);
  await expect(page.locator('[data-testid^="section-"] h2, [data-testid^="section-"] [role="heading"][aria-level="2"]')).toHaveText(sections);
  await evidence(page, info, 'PLAY-041', 'top');
  await page.getByTestId('contents-scoring').click();
  await expect(page.getByTestId('section-scoring').getByRole('heading', { name: 'Scoring', exact: true })).toBeInViewport();

  // 2. The worked score-call example, step by step, and the diagrams.
  const scoring = page.getByTestId('section-scoring');
  await expect(scoring).toContainText('0–0–2');
  await expect(scoring.getByRole('table')).toContainText('Asha will serve from the right, to Chetan');
  await expect(scoring.getByRole('table')).toContainText('"0–1–1"');
  await evidence(page, info, 'PLAY-041', 'scoring');
  for (const id of ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8']) await expect(page.getByTestId(`diagram-${id}`)).toBeAttached();
  await page.getByTestId('diagram-D1').scrollIntoViewIfNeeded();
  await evidence(page, info, 'PLAY-041', 'court-diagram');

  // 3. FLEXON's defaults, with links to each tournament's Rules tab.
  const flexon = page.getByTestId('section-flexon');
  for (const text of [
    'Best of 3 games to 11, side-out scoring',
    'One game to 15, rally scoring',
    'By 2 points',
    'head to head among all tied teams',
    'game forfeit at 10 minutes and a match forfeit at 15',
  ]) {
    await expect(flexon).toContainText(text);
  }
  await page.getByTestId('rules-of-kol26').click();
  await expect(page).toHaveURL(/\/play\/t\/kol26\?tab=rules$/);

  // 5. A tournament's Rules tab links to the guide.
  await page.getByTestId('rules-guide-link').click();
  await expect(page).toHaveURL(/\/play\/rules\?section=scoring$/);
  await expect(shown(page.getByTestId('section-scoring')).getByRole('heading', { name: 'Scoring', exact: true })).toBeInViewport();

  // 4. The official rulebook opens in a new tab; rule numbers sit beside the rules.
  await expect(shown(page.getByTestId('section-rally'))).toContainText('(7.A)');
  const [popup] = await Promise.all([page.waitForEvent('popup'), shown(page.getByTestId('official-usa')).click()]);
  await expect(popup).toHaveURL(/usapickleball\.org\/rules/);
  await popup.close();

  // 6. At 360 px nothing scrolls the page sideways.
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/play/rules');
  await expect(page.getByTestId('section-flexon')).toBeAttached();
  await expectNoSideScroll(page);
  expect(errors).toEqual([]);
});
