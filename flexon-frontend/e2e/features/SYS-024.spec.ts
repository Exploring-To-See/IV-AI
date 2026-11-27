import { expect, test, type Page } from '@playwright/test';

import { actor, evidence, start, watchErrors } from './_browse';

/** A stand-in Notification API that records permission requests and notifications. */
async function fakeNotifications(page: Page, answer: 'granted' | 'denied' | 'none') {
  await page.addInitScript((a) => {
    const w = window as unknown as Record<string, unknown>;
    w.__shown = [] as unknown[];
    if (a === 'none') {
      delete (window as unknown as { Notification?: unknown }).Notification;
      return;
    }
    class FakeNotification {
      static permission = sessionStorage.getItem('e2e-permission') ?? 'default';
      /** The browser's prompt is up for a moment before the person answers. */
      static requestPermission() {
        sessionStorage.setItem('e2e-asked', String(Number(sessionStorage.getItem('e2e-asked') ?? '0') + 1));
        return new Promise((resolve) =>
          setTimeout(() => {
            FakeNotification.permission = a;
            sessionStorage.setItem('e2e-permission', a);
            resolve(a);
          }, 1500),
        );
      }
      onclick: (() => void) | null = null;
      constructor(title: string, options?: { body?: string }) {
        (w.__shown as unknown[]).push({ title, body: options?.body ?? '' });
        w.__last = this;
      }
    }
    (window as unknown as { Notification: unknown }).Notification = FakeNotification;
  }, answer);
}

const asked = (page: Page) => page.evaluate(() => Number(sessionStorage.getItem('e2e-asked') ?? '0'));
const shown = (page: Page) => page.evaluate(() => (window as unknown as { __shown: { title: string; body: string }[] }).__shown);

test('SYS-024 browser notifications after the first Follow', async ({ page }, info) => {
  const errors = watchErrors(page);
  await fakeNotifications(page, 'granted');
  // 1. First Follow (m104, from its court link): one line explains, then the browser asks.
  await start(page, '/play/court/4');
  await page.getByTestId('court-follow').click();
  await expect(page.getByText('We will send a browser notification when a match you follow starts, is moved or ends.')).toBeVisible();
  await evidence(page, info, 'SYS-024', 'explain-then-ask');
  await expect.poll(() => asked(page)).toBe(1);
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('e2e-permission'))).toBe('granted');

  // 2. Granted; the organiser starts m104: a notification names the match and opens it.
  const org = await actor(page, 'organiser');
  await org.call('matches', 'start', { matchId: 'm104', firstServer: 0 });
  await expect.poll(async () => (await shown(page)).map((n) => n.body).join('|'), { timeout: 4000 }).toContain('Started: Jain / Pillai v Qureshi / Gupta');
  await page.evaluate(() => (window as unknown as { __last: { onclick: () => void } }).__last.onclick());
  await expect(page).toHaveURL(/\/play\/match\/m104$/);

  // 3. A second Follow in the same context asks nothing.
  await page.goto('/play/t/diwali');
  await page.getByTestId('follow-tournament').click();
  await page.getByTestId('follow-whole').click();
  await page.getByTestId('follow-save').click();
  await expect(page.getByTestId('follow-tournament')).toHaveText('Following');
  expect(await asked(page)).toBe(1);
  await org.close();
  expect(errors).toEqual([]);
});

test('SYS-024 denied: nothing is shown and nothing is asked again', async ({ page }) => {
  const errors = watchErrors(page);
  await fakeNotifications(page, 'denied');
  await start(page, '/play/court/4');
  await page.getByTestId('court-follow').click();
  await expect.poll(() => asked(page)).toBe(1);
  await expect(page.getByText('Browser notifications are off. Alerts still show under the bell.')).toBeVisible();
  const org = await actor(page, 'organiser');
  await org.call('matches', 'start', { matchId: 'm104', firstServer: 0 });
  await page.waitForTimeout(1000);
  expect(await shown(page)).toEqual([]);
  await org.close();
  await page.goto('/play/t/diwali');
  await page.getByTestId('follow-tournament').click();
  await page.getByTestId('follow-whole').click();
  await page.getByTestId('follow-save').click();
  await expect(page.getByTestId('follow-tournament')).toHaveText('Following');
  expect(await asked(page)).toBe(1);
  expect(errors).toEqual([]);
});

test('SYS-024 without the Notification API, Follow still works', async ({ page }) => {
  const errors = watchErrors(page);
  await fakeNotifications(page, 'none');
  await start(page, '/play/court/4');
  await page.getByTestId('court-follow').click();
  await expect(page.getByTestId('court-follow')).toHaveAccessibleName('Following');
  expect(errors).toEqual([]);
});
