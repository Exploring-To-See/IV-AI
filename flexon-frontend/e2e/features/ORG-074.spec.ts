import { expect, test } from '@playwright/test';

import { loginOrganiser, open } from './_org';
import { AARAV, evidence, peek, watchErrors } from './_play';

const MESSAGE = 'Play resumes at 2:00 PM after the rain';

test('ORG-074 announcement to a category, with a preview of who gets it', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  await loginOrganiser(page);
  const mdOpen = await peek(page, async (mock) => {
    const t = await mock.api.tournaments.get({ tournamentId: 'kol26' });
    if (!t.ok) throw new Error(t.error.message);
    return t.data.categories.find((c) => c.name === "Men's doubles open")?.id ?? '';
  });
  expect(mdOpen).not.toBe('');

  await open(page, '/organiser/t/kol26');
  await page.getByTestId('announce-open').click();
  await expect(page.getByTestId('announce-sheet')).toBeVisible();

  // 3. Negative: an empty message cannot be sent; the error clears as soon as there is text.
  await page.getByTestId('announce-send').click();
  await expect(page.getByTestId('announce-sheet')).toContainText('Write the message first.');

  // 1. Write the message, pick Men's doubles open: the preview names how many people get it.
  await page.getByTestId('announce-message').locator('textarea, input').first().fill(MESSAGE);
  await expect(page.getByTestId('announce-sheet')).not.toContainText('Write the message first.');
  await page.getByTestId(`announce-cat-${mdOpen}`).click();
  await expect(page.getByTestId('announce-count')).toHaveText(/^\d+ (people get|person gets) this alert\.$/);
  const shown = Number((await page.getByTestId('announce-count').innerText()).match(/\d+/)?.[0]);
  const preview = await peek(page, async (mock) => {
    await mock.organiser();
    const p = await mock.api.tournaments.previewAnnouncement({ tournamentId: 'kol26', categoryIds: [mdOpen], message: MESSAGE });
    if (!p.ok) throw new Error(p.error.message);
    return p.data.recipientCount;
  });
  expect(shown).toBe(preview);
  expect(preview).toBeGreaterThan(0);
  await evidence(page, info, 'ORG-074', 'preview');

  // 2. Send: an entered player of that category has the alert; the history records it.
  await page.getByTestId('announce-send').click();
  await expect(page.getByTestId('announce-sheet')).toHaveCount(0);
  await expect(page.getByText(`Announcement sent to ${preview} ${preview === 1 ? 'person' : 'people'}.`)).toBeVisible();
  await evidence(page, info, 'ORG-074', 'sent');
  const facts = await peek(page, async (mock) => {
    await mock.player(`+91${AARAV.mobile}`);
    const alerts = await mock.api.alerts.list({ limit: 50 });
    await mock.organiser();
    const log = await mock.api.audit.list({ tournamentId: 'kol26', limit: 50 });
    const out = await mock.api.alerts.listOutbox({ limit: 100 });
    if (!alerts.ok || !log.ok || !out.ok) throw new Error('read failed');
    return {
      alert: alerts.data.items.some((a) => a.body.kind === 'announcement' && a.body.message === MESSAGE),
      logged: log.data.items.filter((e) => e.action === 'announcement').length,
      outbox: out.data.items.filter((m) => JSON.stringify(m).includes(MESSAGE)).length,
    };
  });
  expect(facts).toEqual({ alert: true, logged: 1, outbox: 0 });
  await page.getByTestId('history-open').click();
  await expect(page.getByTestId('history-rows')).toContainText('Announcement sent');
  expect(errors).toEqual([]);
});
