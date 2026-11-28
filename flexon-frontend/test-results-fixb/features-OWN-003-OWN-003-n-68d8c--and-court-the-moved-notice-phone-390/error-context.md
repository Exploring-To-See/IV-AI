# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features/OWN-003.spec.ts >> OWN-003 next tie card: crests, time and court, the moved notice
- Location: e2e/features/OWN-003.spec.ts:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('tie-none')
Expected substring: "No tie is scheduled for your team."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByTestId('tie-none') with timeout 5000ms
  - waiting for getByTestId('tie-none')

```

```yaml
- banner:
  - link "FLEXON, home": FLEXON Team owner
- heading "Team owner" [level=1]
- text: Log in with the mobile number the organiser registered for your team. Mobile number +91
- textbox "Mobile number":
  - /placeholder: 98300 12345
- button "Send code on WhatsApp"
- text: Team owners get their code on WhatsApp. Organiser or referee?
- link "Open the organiser view"
- text: Looking for scores?
- link "Flexon Sports Hub"
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | import { AARAV, SLS, TIE, ownerLogin, venueInstant } from './_owner';
  4  | import { asOrganiser, backend, evidence, peek, start, watchErrors } from './_play';
  5  | 
  6  | test('OWN-003 next tie card: crests, time and court, the moved notice', async ({ page }, info) => {
  7  |   test.setTimeout(90_000);
  8  |   const errors = watchErrors(page);
  9  |   await start(page, '/owner');
  10 |   await ownerLogin(page);
  11 |   // 1. Salt Lake Smashers, Flexon Team League; the tie against New Town Dinks today at 3:00 PM, both crests.
  12 |   await expect(page.getByTestId('owner-tie')).toContainText('Salt Lake Smashers, Flexon Team League 2026');
  13 |   await expect(page.getByTestId('tie-when')).toHaveText(/^Today, 3:00 PM, Court \d$/);
  14 |   await expect(page.getByRole('img', { name: 'Salt Lake Smashers' })).toBeVisible();
  15 |   await expect(page.getByRole('img', { name: 'New Town Dinks' })).toBeVisible();
  16 |   // 2. The organiser moved it from 4:00 PM to 3:00 PM; the window moved with it.
  17 |   await expect(page.getByTestId('tie-moved')).toHaveText('The organiser moved this tie from 4:00 PM to 3:00 PM. Your lineup window moved with it.');
  18 |   // 4. Help text: times and courts are set by the organiser.
  19 |   await expect(page.getByTestId('tie-help')).toContainText('Tie times and courts are set by the organiser.');
  20 |   await evidence(page, info, 'OWN-003', 'next-tie');
  21 |   // 3. The organiser moves it to 3:30 PM: no reload, the card and the notice follow, and the owner has an alert.
  22 |   const at = await venueInstant(page, '15:30');
  23 |   await backend(page, async (mock) => {
  24 |     const api = await asOrganiser(mock);
  25 |     const tie = await api.teams.listTies({ teamId: SLS });
  26 |     const court = tie.ok ? (tie.data.items.find((t) => t.id === TIE)?.court ?? 4) : 4;
  27 |     const r = await api.teams.moveTie({ tieId: TIE, startsAt: at, court });
  28 |     if (!r.ok) throw new Error(r.error.message);
  29 |   });
  30 |   await expect(page.getByTestId('tie-when')).toHaveText(/^Today, 3:30 PM, Court \d$/);
  31 |   await expect(page.getByTestId('tie-moved')).toHaveText('The organiser moved this tie from 3:00 PM to 3:30 PM. Your lineup window moved with it.');
  32 |   const alerts = await peek(page, async (mock) => {
  33 |     await mock.owner(`+91${AARAV}`);
  34 |     const r = await mock.api.alerts.list({ audience: 'owner' });
  35 |     return r.ok ? r.data.items.map((a) => a.body.kind) : [];
  36 |   });
  37 |   expect(alerts).toContain('tie_moved');
  38 |   // 5. Edge: every tie of the team completed: no tie is scheduled.
  39 |   await backend(page, async (mock) => {
  40 |     await asOrganiser(mock);
  41 |     const ties = await mock.api.teams.listTies({ teamId: SLS, limit: 50 });
  42 |     if (!ties.ok) throw new Error(ties.error.message);
  43 |     const last = ties.data.items.at(-1)?.matchIds.at(-1);
  44 |     await mock.controls.clock.set(new Date(Date.parse(ties.data.items.at(-1)?.startsAt ?? '') + 4 * 3600_000).toISOString());
  45 |     // Sessions end after a long idle gap (SEC-11): log in again after the clock jump.
  46 |     await asOrganiser(mock);
  47 |     for (const t of ties.data.items.filter((x) => x.status !== 'completed')) {
  48 |       for (const matchId of t.matchIds) {
  49 |         const r = await mock.api.matches.awardWalkover({ matchId, winner: 0, reason: 'Test: season played' });
  50 |         if (!r.ok) throw new Error(`${matchId}: ${r.error.message}`);
  51 |       }
  52 |     }
  53 |     void last;
  54 |   });
> 55 |   await expect(page.getByTestId('tie-none')).toContainText('No tie is scheduled for your team.');
     |                                              ^ Error: expect(locator).toContainText(expected) failed
  56 |   await evidence(page, info, 'OWN-003', 'no-tie');
  57 |   expect(errors).toEqual([]);
  58 | });
  59 | 
```