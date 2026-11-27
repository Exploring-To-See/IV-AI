/**
 * Shared steps of the tournament creator and tournament view specs (ORG-011 to ORG-027, ORG-057 to ORG-077):
 * the wizard's controls, a whole doubles tournament through the six steps, and dates around the mock's clock.
 */
import path from 'node:path';

import { expect, type Page } from '@playwright/test';

export const FIXTURES = path.join(__dirname, '..', 'fixtures');
export const fixture = (name: string) => path.join(FIXTURES, name);

/** The text input inside a kit `Field`. */
export const input = (page: Page, testID: string) => page.getByTestId(testID).locator('input');
/** A kit `DateField`'s date input. */
export const fillDate = (page: Page, testID: string, date: string) => page.getByTestId(`${testID}-input`).fill(date);
/** Picks the option of a kit `Seg` by its label. */
export const seg = (page: Page, testID: string, label: string | RegExp) => page.getByTestId(testID).getByRole('radio', { name: label, exact: typeof label === 'string' }).click();

/** The venue's date today on the mock's clock, moved by whole days. */
export async function venueDay(page: Page, days = 0): Promise<string> {
  const raw: unknown = await page.evaluate(async () => (await globalThis.__FLEXON_MOCK__?.clock.now()) ?? Date.now());
  const now = typeof raw === 'string' ? Date.parse(raw) : Number(raw);
  return new Date(now + 330 * 60_000 + days * 86_400_000).toISOString().slice(0, 10);
}

export async function cont(page: Page): Promise<void> {
  await page.getByTestId('wizard-continue').click();
}
export async function expectStep(page: Page, n: number): Promise<void> {
  await expect(page.getByTestId('wizard-step-of')).toHaveText(`Step ${n} of 6, new tournament`);
}

/** Uploads a file through the next file chooser that `click` opens. */
export async function choose(page: Page, click: () => Promise<void>, files: string | string[] | { name: string; mimeType: string; buffer: Buffer }) {
  const chooser = page.waitForEvent('filechooser');
  await click();
  await (await chooser).setFiles(files);
}

export type WinterOpen = { name: string; startsOn: string; endsOn: string; opensOn: string; closesOn: string };

/** A doubles tournament ready on its dates: opens today, closes the day before it starts. */
export async function winterOpen(page: Page, name = 'Winter Open'): Promise<WinterOpen> {
  return { name, startsOn: await venueDay(page, 16), endsOn: await venueDay(page, 17), opensOn: await venueDay(page, 0), closesOn: await venueDay(page, 15) };
}

/** Steps 1 and 2 of the wizard for a doubles tournament (no photos). Ends on step 3. */
export async function typeAndDetails(page: Page, t: WinterOpen): Promise<void> {
  await expectStep(page, 1);
  await page.getByTestId('type-doubles').click();
  await cont(page);
  await expectStep(page, 2);
  await input(page, 'details-name').fill(t.name);
  await fillDate(page, 'details-starts', t.startsOn);
  await fillDate(page, 'details-ends', t.endsOn);
  await input(page, 'details-venue').fill('Flexon Arena, Salt Lake');
}

/** Steps 3 to 5 with their defaults and the given entry dates. Ends on Review. */
export async function restOfWizard(page: Page, t: WinterOpen): Promise<void> {
  await expectStep(page, 3);
  await cont(page);
  await expectStep(page, 4);
  await cont(page);
  await expectStep(page, 5);
  await fillDate(page, 'controls-opens', t.opensOn);
  await fillDate(page, 'controls-closes', t.closesOn);
  await cont(page);
  await expectStep(page, 6);
}
