import fs from 'node:fs';

import { expect, test } from '@playwright/test';

import { loginOrganiser } from './_org';
import { evidence, go, peek, watchErrors } from './_play';

test('ORG-073 export a tournament’s entries and form answers as CSV', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  await go(page, '/organiser/t/diwali');
  // 1, 3. One row per entry, category, players, status, answers; rupees with two decimals, venue times.
  const download = page.waitForEvent('download');
  await page.getByTestId('export-csv').click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('diwali-entries.csv');
  const text = fs.readFileSync((await file.path()) ?? '', 'utf8').replace(/^﻿/, '');
  const lines = text.split('\r\n');
  expect(lines[0]).toBe('Entry,Category,Players,Team,Status,Fee (₹),Paid at,Paid at the desk,Entered at,"Mobile number, verified by code",Email,Date of birth,Gender,DUPR ID,T-shirt size,Partner name and mobile,Preferred playing time');
  const total = await peek(page, async (m) => {
    await m.organiser();
    const r = await m.api.entries.list({ tournamentId: 'diwali', limit: 100 });
    return r.ok ? r.data.total : -1;
  });
  expect(lines.length - 1).toBe(total);
  expect(lines[1]).toMatch(/^FX-\d+,[^,]+,/);
  expect(text).toMatch(/,1400\.00,/);
  expect(text).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}/);
  await expect(page.getByTestId('oc-notice')).toContainText(`${total} entries exported`);
  await evidence(page, info, 'ORG-073', 'exported');
  expect(errors).toEqual([]);
});
