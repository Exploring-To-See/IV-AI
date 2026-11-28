import { expect, test, type Page } from '@playwright/test';

import { ORGANISER_EMAIL } from './_org';
import { AARAV, evidence, start, TANVI, watchErrors } from './_play';

/** The code field of the code step: one input, numeric, one-time-code autofill. */
async function expectOneInput(page: Page) {
  const field = page.getByTestId('code-input-input');
  await expect(field).toHaveCount(1);
  await expect(field).toHaveAttribute('autocomplete', 'one-time-code');
  await expect(field).toHaveAttribute('inputmode', 'numeric');
}

test('NEW-020 the code field is one input with one-time-code autofill, on every login', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 4. A browser without WebOTP (Chromium has it, so it is taken away before the web app loads).
  await page.addInitScript(() => {
    delete (window as unknown as { OTPCredential?: unknown }).OTPCredential;
  });
  // 1. In the catalogue: one input, autocomplete one-time-code, a numeric keyboard; typing fills it.
  await start(page, '/_catalogue');
  const pin = page.getByRole('textbox', { name: /^Court PIN/ });
  await pin.scrollIntoViewIfNeeded();
  await expect(pin).toHaveAttribute('autocomplete', 'one-time-code');
  await expect(pin).toHaveAttribute('inputmode', 'numeric');
  await pin.fill('4829');
  await expect(pin).toHaveValue('4829');
  await expect(page.getByText('PIN 4829 complete')).toBeVisible();
  // 4, 5. Plain typed input works with no WebOTP; letters are ignored and a fifth digit is not taken.
  await pin.fill('');
  await pin.pressSequentially('4a8b2c9d7');
  await expect(pin).toHaveValue('4829');
  // 1. The 6-digit login code: typing 482913 submits 482913.
  const login = page.getByTestId('catalogue-login-code-input');
  await login.scrollIntoViewIfNeeded();
  await expect(login).toHaveAttribute('autocomplete', 'one-time-code');
  await login.pressSequentially('4829137');
  await expect(login).toHaveValue('482913');
  await expect(page.getByText('Code 482913 submitted')).toBeVisible();
  // 4. No WebOTP in this browser: typing works and nothing threw (checked at the end).
  expect(await page.evaluate(() => 'OTPCredential' in window)).toBe(false);
  await evidence(page, info, 'NEW-020', 'catalogue');

  // Organiser login: the code step.
  await page.goto('/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  await expectOneInput(page);
  await page.getByTestId('code-input-input').pressSequentially('48x29133');
  await expect(page.getByTestId('code-input-input')).toHaveValue('482913');
  await evidence(page, info, 'NEW-020', 'organiser');

  // Team owner login.
  await page.goto('/owner');
  await page.getByTestId('owner-mobile').locator('input').fill(AARAV.mobile);
  await page.getByTestId('owner-send').click();
  await expectOneInput(page);
  await evidence(page, info, 'NEW-020', 'owner');

  // Player login.
  await page.goto('/play/login');
  await page.getByTestId('login-mobile').locator('input').fill(TANVI.mobile);
  await page.getByTestId('login-send').click();
  await expectOneInput(page);
  await evidence(page, info, 'NEW-020', 'player');
  expect(errors).toEqual([]);
});

/** Stubs the clipboard with `text`, and WebOTP to answer `code` (or leaves WebOTP out), before the web app loads. */
async function stubBrowser(page: Page, opts: { clipboard: string; otp?: string }) {
  await page.addInitScript(({ clipboard, otp }) => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { readText: async () => clipboard } });
    if (otp === undefined) return;
    const w = window as unknown as { OTPCredential: unknown; __otpAsked: number; __otpAborted: number };
    w.OTPCredential = function OTPCredential() {};
    w.__otpAsked = 0;
    w.__otpAborted = 0;
    Object.defineProperty(navigator, 'credentials', {
      configurable: true,
      value: {
        get: (options: { otp?: unknown; signal?: AbortSignal }) => {
          if (!options.otp) return Promise.resolve(null);
          w.__otpAsked += 1;
          options.signal?.addEventListener('abort', () => (w.__otpAborted += 1));
          return new Promise((resolve) => setTimeout(() => resolve({ code: otp, type: 'otp' }), 400));
        },
      },
    });
  }, opts);
}

test('NEW-020 the paste control fills the code from a message', async ({ page }, info) => {
  const errors = watchErrors(page);
  await stubBrowser(page, { clipboard: 'Your FLEXON code is 482913. It works for 10 minutes.' });
  // 2. In the catalogue: Paste reads the clipboard and keeps the code only.
  await start(page, '/_catalogue');
  const paste = page.getByTestId('catalogue-login-code-paste');
  await paste.scrollIntoViewIfNeeded();
  await expect(paste).toHaveAccessibleName('Paste from the clipboard into Login code');
  await paste.click();
  await expect(page.getByTestId('catalogue-login-code-input')).toHaveValue('482913');
  await expect(page.getByText('Code 482913 submitted')).toBeVisible();
  await evidence(page, info, 'NEW-020', 'paste');

  // On the player's real code step, Paste logs in with the code of the message.
  await page.goto('/play/login');
  await page.getByTestId('login-mobile').locator('input').fill(AARAV.mobile);
  await page.getByTestId('login-send').click();
  await page.getByTestId('code-input-paste').click();
  await expect(page.getByTestId('code-input-input')).toHaveValue('482913');
  await expect(page.getByTestId('role-choice-player').or(page.getByTestId('me-screen'))).toBeVisible();
  expect(errors).toEqual([]);
});

test('NEW-020 WebOTP fills the code by itself where the browser has it', async ({ page }, info) => {
  const errors = watchErrors(page);
  await stubBrowser(page, { clipboard: '', otp: '482913' });
  // 3. The organiser's code step fills itself from the SMS and logs in.
  await start(page, '/organiser');
  await page.getByTestId('login-email').locator('input').fill(ORGANISER_EMAIL);
  await page.getByTestId('login-send').click();
  // A slow backend keeps the filled field on screen while the code is checked.
  await page.evaluate(() => globalThis.__FLEXON_MOCK__?.network.setLatency(2500));
  await expect(page.getByTestId('code-input-input')).toHaveValue('482913');
  await evidence(page, info, 'NEW-020', 'webotp');
  await expect(page).toHaveURL(/\/organiser\/(today|tournaments)/);
  expect(await page.evaluate(() => (window as unknown as { __otpAsked: number }).__otpAsked)).toBeGreaterThan(0);
  // The 4-digit court PIN asks no WebOTP (it never comes by SMS).
  await page.goto('/ref');
  await expect(page.getByTestId('ref-pin-input')).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { __otpAsked: number }).__otpAsked)).toBe(0);
  expect(errors).toEqual([]);
});
