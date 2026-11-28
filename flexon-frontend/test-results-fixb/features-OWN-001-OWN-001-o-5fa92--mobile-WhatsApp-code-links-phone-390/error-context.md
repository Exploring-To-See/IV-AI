# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features/OWN-001.spec.ts >> OWN-001 owner login: registered mobile, WhatsApp code, links
- Location: e2e/features/OWN-001.spec.ts:6:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByTestId('demo-paste')
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" getByTestId('demo-paste') with timeout 5000ms
  - waiting for getByTestId('demo-paste')
    14 × locator resolved to 1 element
       - unexpected value "1"

```

# Page snapshot

```yaml
- generic [ref=f1e12]:
  - banner [ref=f1e13]:
    - link "FLEXON, home" [ref=f1e14] [cursor=pointer]:
      - generic [ref=f1e53]: FLEXON
      - generic [ref=f1e54]: Team owner
  - generic [ref=f1e65]:
    - heading "Team owner" [level=1] [ref=f1e66]
    - generic [ref=f1e67]: Log in with the mobile number the organiser registered for your team.
    - generic [ref=f1e68]:
      - heading "Enter the code" [level=2] [ref=f1e69]
      - generic [ref=f1e70]:
        - status [ref=f1e71]: If +91 •••••• 0000 is registered to a team, a 6-digit code is on its way on WhatsApp.
        - generic [ref=f1e72]:
          - generic [ref=f1e73]: Code
          - textbox "Code, 6-digit code" [active] [ref=f1e81]
        - generic [ref=f1e82]:
          - generic [ref=f1e83]: Demo helper
          - generic [ref=f1e84]: This is a demo backend. The real web app sends the code by message.
          - button "Paste the demo code" [ref=f1e85] [cursor=pointer]
        - generic [ref=f1e88]:
          - button "Log in" [disabled]
          - button "Resend in 0:25" [disabled]
      - button "Change number" [ref=f1e94] [cursor=pointer]
    - generic [ref=f1e97]:
      - generic [ref=f1e98]:
        - generic [ref=f1e99]: Organiser or referee?
        - link "Open the organiser view" [ref=f1e100] [cursor=pointer]
      - generic [ref=f1e102]:
        - generic [ref=f1e103]: Looking for scores?
        - link "Flexon Sports Hub" [ref=f1e104] [cursor=pointer]
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | import { AARAV, HOWRAH } from './_owner';
  4  | import { evidence, go, start, watchErrors } from './_play';
  5  | 
  6  | test('OWN-001 owner login: registered mobile, WhatsApp code, links', async ({ page }, info) => {
  7  |   test.setTimeout(90_000);
  8  |   const errors = watchErrors(page);
  9  |   // 1. Logged out, /owner asks for the registered mobile and offers "Send code on WhatsApp".
  10 |   await start(page, '/owner');
  11 |   await expect(page.getByRole('heading', { name: 'Team owner' })).toBeVisible();
  12 |   await expect(page.getByText('Log in with the mobile number the organiser registered for your team.')).toBeVisible();
  13 |   await expect(page.getByTestId('owner-send')).toHaveText(/Send code on WhatsApp/);
  14 |   // 6. No channel other than WhatsApp is offered.
  15 |   await expect(page.getByText(/\bSMS\b/)).toHaveCount(0);
  16 |   await expect(page.getByRole('radio', { name: 'Email' })).toHaveCount(0);
  17 |   await evidence(page, info, 'OWN-001', 'login');
  18 |   // 4. 90000 00000 is not registered: the same code step as any number (D-C33, no enumeration), and no code comes.
  19 |   await page.getByTestId('owner-mobile').locator('input').fill('9000000000');
  20 |   await page.getByTestId('owner-send').click();
  21 |   await expect(page.getByTestId('code-sent')).toHaveText(/^If .+ is registered to a team, a 6-digit code is on its way on WhatsApp\.$/);
> 22 |   await expect(page.getByTestId('demo-paste')).toHaveCount(0);
     |                                                ^ Error: expect(locator).toHaveCount(expected) failed
  23 |   await page.getByTestId('owner-login-change').click();
  24 |   // 3. The code 000000: invalid, with the attempts left.
  25 |   await page.getByTestId('owner-mobile').locator('input').fill(AARAV);
  26 |   await page.getByTestId('owner-send').click();
  27 |   await expect(page.getByTestId('code-sent')).toContainText('WhatsApp');
  28 |   await page.getByTestId('code-input-input').fill('000000');
  29 |   await expect(page.getByText('That code is wrong. 4 tries left.')).toBeVisible();
  30 |   await evidence(page, info, 'OWN-001', 'code');
  31 |   // 2. The demo helper logs in: /owner/tie names Salt Lake Smashers.
  32 |   await page.getByTestId('code-input-input').fill('');
  33 |   await page.getByTestId('demo-paste').click();
  34 |   await page.getByTestId('code-verify').click();
  35 |   await expect(page).toHaveURL(/\/owner\/tie$/);
  36 |   await expect(page.getByTestId('tie-title').locator('..')).toContainText('Salt Lake Smashers');
  37 |   // 5. The links open /organiser and /play (C-08).
  38 |   await page.evaluate(async () => {
  39 |     const m = globalThis.__FLEXON_MOCK__;
  40 |     await m?.session.actAs(null);
  41 |     await m?.flush();
  42 |   });
  43 |   await go(page, '/owner');
  44 |   await page.getByTestId('owner-link-organiser').click();
  45 |   await expect(page).toHaveURL(/\/organiser$/);
  46 |   await go(page, '/owner');
  47 |   await page.getByTestId('owner-link-hub').click();
  48 |   await expect(page).toHaveURL(/\/play$/);
  49 |   // OWN-017.1 on the login: a paused team is told so, with no code step.
  50 |   await go(page, '/owner');
  51 |   await page.getByTestId('owner-mobile').locator('input').fill(HOWRAH);
  52 |   await page.getByTestId('owner-send').click();
  53 |   await expect(page.getByText(/paused access for this team/)).toBeVisible();
  54 |   await expect(page.getByTestId('code-step')).toHaveCount(0);
  55 |   expect(errors).toEqual([]);
  56 | });
  57 | 
```