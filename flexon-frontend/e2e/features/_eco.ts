/**
 * Shared steps of the ecosystem specs (FLEXON home, Builds, Events, Venues, the enquiry form and the
 * organiser's enquiry list). The views scroll inside their own scroller, so evidence scrolls a part into
 * view before the viewport screenshot.
 */
import { expect, type Locator, type Page, type TestInfo } from '@playwright/test';

import { actor, evidence } from './_browse';

export type EnquiryValues = { name: string; mobile: string; email: string; message: string; pillar?: 'builds' | 'events' | 'venues' };
export type SavedEnquiry = { id: string; name: string; mobile: string; email: string; message: string; pillar: string; createdAt: string };

export const TEST_PERSON: EnquiryValues = { name: 'Test Person', mobile: '9830000000', email: 'test@example.com', message: 'We would like to talk about a new court.' };

/** Scrolls a part of the view into sight and takes the light and dark screenshots of it. */
export async function shoot(page: Page, info: TestInfo, feature: string, name: string, part?: Locator): Promise<void> {
  if (part) await part.first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await evidence(page, info, feature, name);
}

/**
 * The FLEXON home's intro (D-33) plays once per visit (per tab). Waits for the home to decide, skips a running
 * intro with its Skip control, and waits for the settled screen. A tab that has seen it, or reduced motion, is
 * settled at once.
 */
export async function settleHome(page: Page): Promise<void> {
  const fx = page.getByTestId('home-broadcast');
  await expect(fx).toHaveAttribute('data-phase', /^(waiting|intro|settled)$/, { timeout: 15_000 });
  if ((await fx.getAttribute('data-phase')) !== 'settled') await page.getByTestId('intro-skip').click({ timeout: 5000 }).catch(() => undefined);
  await expect(fx).toHaveAttribute('data-phase', 'settled', { timeout: 5000 });
  await expect(page.getByTestId('pillar-play')).toBeVisible({ timeout: 10_000 });
}

export const form = (page: Page) => page.getByTestId('enquiry-form');

/** Taps a tile's Enquire button where a visitor sees it (the tile's one link lies over the whole tile, D-35). */
export async function tapEnquire(page: Page, key: 'builds' | 'events' | 'venues'): Promise<void> {
  const box = await page.getByTestId(`pillar-${key}`).locator('.fx-pill').boundingBox();
  if (!box) throw new Error(`no Enquire button on ${key}`);
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

export async function fillEnquiry(page: Page, v: Partial<EnquiryValues>): Promise<void> {
  const f = form(page);
  if (v.name !== undefined) await f.getByTestId('enquiry-name').locator('input').fill(v.name);
  if (v.mobile !== undefined) await f.getByTestId('enquiry-mobile').locator('input').fill(v.mobile);
  if (v.email !== undefined) await f.getByTestId('enquiry-email').locator('input').fill(v.email);
  if (v.message !== undefined) await f.getByTestId('enquiry-message').locator('textarea').fill(v.message);
  if (v.pillar) await f.getByTestId(`enquiry-pillar-${v.pillar}`).click();
}

/** The organiser's enquiry list through the API (the test hook): a second tab logged in as organiser. */
export async function enquiriesAsOrganiser(page: Page, pillar?: 'builds' | 'events' | 'venues'): Promise<SavedEnquiry[]> {
  const org = await actor(page, 'organiser');
  const list = await org.call<{ items: SavedEnquiry[] }>('enquiries', 'list', pillar ? { pillar } : {});
  await org.close();
  return list.items;
}

/** Logs this tab in as the organiser by work email at the one login entry, with the demo paste helper. */
export async function loginOrganiser(page: Page): Promise<void> {
  await page.goto('/play/login');
  await page.getByTestId('login-method').getByText('Email', { exact: true }).click();
  await page.getByTestId('login-email').locator('input').fill('ops@flexonventures.in');
  await page.getByTestId('login-send').click();
  await expect(page.getByTestId('demo-helper')).toBeVisible();
  await page.getByTestId('demo-paste').click();
  await page.getByTestId('code-verify').click();
  await page.waitForURL(/\/organiser/);
}

/** Every visible field error of the enquiry form, by field. */
export async function fieldErrors(page: Page): Promise<string[]> {
  const found: string[] = [];
  for (const field of ['name', 'mobile', 'email', 'message', 'pillar']) {
    const alert = form(page).getByTestId(`enquiry-${field}`).getByRole('alert');
    if ((await alert.count()) > 0 && (await alert.first().isVisible())) found.push(field);
  }
  return found;
}
