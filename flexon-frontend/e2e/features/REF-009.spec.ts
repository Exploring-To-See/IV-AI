import { expect, test, type Page } from '@playwright/test';

import { evidence, peek, start, watchErrors } from './_play';
import { auditOf, drag, orgScore, refLogin, stubWakeLock, switchCourt, zoneOf } from './_ref';

async function finishM103(page: Page): Promise<void> {
  const das = zoneOf(page, 'Rohan Das');
  for (let i = 0; i < 3; i += 1) {
    await das.click();
    await page.waitForTimeout(350);
  }
  await expect(page.getByTestId('ref-call')).toHaveAttribute('aria-label', /^Final\. Das won 15–7/);
}

test('REF-009 confirm result locks the match and updates standings and bracket', async ({ page, context }, info) => {
  test.setTimeout(90_000);
  const errors = watchErrors(page);
  await stubWakeLock(page);
  await start(page, '/ref');
  await refLogin(page, 3);
  const dasWins = () =>
    peek(page, async (mock) => {
      const m = await mock.api.matches.get({ matchId: 'm103' });
      if (!m.ok) return -1;
      const st = await mock.api.draw.getStandings({ categoryId: m.data.categoryId });
      const rows = st.ok ? st.data.groups.flatMap((g) => g.rows) : [];
      return rows.find((r) => r.name.includes('Das'))?.won ?? -1;
    });
  const winsBefore = await dasWins();

  // 1. In play, Confirm locks nothing and says to confirm once the match is over.
  await page.getByTestId('ref-more').or(page.getByTestId('ref-confirm-early')).first().click();
  if (await page.getByTestId('ref-more-sheet').isVisible().catch(() => false)) await page.getByTestId('ref-confirm-early').click();
  await expect(page.getByTestId('ref-toast')).toContainText('Only confirm once the match is over.');

  // 2. Das wins: Final, Das won 15–7, the slide is offered.
  await finishM103(page);
  await expect(page.getByTestId('ref-slide-knob')).toHaveAccessibleName('Slide to confirm result');
  await evidence(page, info, 'REF-009', 'final');

  // 3. Drag to the end: confirmed and locked; tapping changes nothing.
  const viewer = await context.newPage();
  await viewer.goto('/play/match/m103');
  await drag(page, 1);
  await expect(page.getByTestId('ref-locked')).toContainText('Result locked');
  await expect(zoneOf(page, 'Rohan Das')).toBeDisabled();
  await expect(page.getByTestId('ref-undo')).toHaveCount(0);
  await evidence(page, info, 'REF-009', 'locked');

  // 4. The public match reads completed at 15–7.
  await expect(viewer.getByTestId('match-header')).toContainText(/Final|Completed/i);
  await viewer.close();
  const done = await peek(page, async (mock) => {
    const r = await mock.api.matches.get({ matchId: 'm103' });
    return r.ok ? { status: r.data.status, games: r.data.result?.games, by: r.data.result?.confirmedBy } : null;
  });
  expect(done?.status).toBe('completed');
  expect(done?.games).toEqual([[15, 7]]);
  await expect.poll(dasWins).toBe(winsBefore + 1);


  // 6. The audit log names the Court 3 referee; 7. one confirm entry only.
  await expect.poll(async () => (await auditOf(page, 'm103')).filter((e) => e.action === 'confirm').length).toBe(1);
  const confirm = (await auditOf(page, 'm103')).find((e) => e.action === 'confirm') as { actor?: { role: string; court: number | null } } | undefined;
  expect(confirm?.actor).toMatchObject({ role: 'referee', court: 3 });

  // 5. Court 1: Sen / Mehta finish m101 and confirm (keyboard path): Sen / Mehta go into semi-final 1.
  await switchCourt(page, 1);
  const sen = zoneOf(page, 'Aarav Sen');
  for (let i = 0; i < 5; i += 1) {
    await sen.click();
    await page.waitForTimeout(350);
  }
  await page.getByTestId('ref-slide-knob').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('confirm-dialog')).toBeVisible();
  await page.getByTestId('confirm-yes').dblclick();
  await expect(page.getByTestId('ref-locked')).toContainText('Result locked');
  const semi = await peek(page, async (mock) => {
    const r = await mock.api.matches.list({ query: 'Sen', limit: 50 } as never);
    return r.ok ? r.data.items.filter((m) => m.round.kind === 'semi_final').map((m) => m.sideNames) : [];
  });
  expect(semi.flat()).toContain('Sen / Mehta');
  await expect.poll(async () => (await auditOf(page, 'm101')).filter((e) => e.action === 'confirm').length).toBe(1);
  void orgScore;
  expect(errors).toEqual([]);
});
