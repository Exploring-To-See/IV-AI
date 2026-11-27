import { test } from '@playwright/test';
import { loginOrganiser } from '../features/_org';
import { go, watchErrors } from '../features/_play';
const S = '/tmp/claude-0/-home-user-IV-AI/32b016c5-5ac6-5745-a003-6a7026f5b361/scratchpad';
test('look', async ({ page }) => {
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const w = page.viewportSize()?.width;
  for (const [name, url] of [['m104','/organiser/match/m104'],['m090','/organiser/match/m090'],['entries','/organiser/entries'],['courts','/organiser/setup/courts'],['setup','/organiser/setup'],['board','/organiser/board'],['payments','/organiser/setup/payments'],['logins','/organiser/setup/logins']]) {
    await go(page, url);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${S}/${name}-${w}.png` });
  }
  console.log('ERR', JSON.stringify(errors));
});
