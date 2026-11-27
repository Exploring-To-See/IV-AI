import { test } from '@playwright/test';
import { ownerLogin } from './_owner';
import { asOrganiser, backend, start } from './_play';
test('dbg', async ({ page }) => {
  page.on('console', (m) => console.log('CONSOLE', m.type(), m.text().slice(0, 200)));
  await start(page, '/owner');
  await ownerLogin(page);
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    await api.teams.setAccess({ teamId: 'team-sls', isAccessOn: false });
  });
  await page.waitForTimeout(12000);
  const s = await page.evaluate(async () => {
    const snap = (await globalThis.__FLEXON_MOCK__?.snapshot.export()) as { db: { runtime: { sessions: Record<string, { teamIds: string[]; pausedTeamIds: string[] }> }; teams: { id: string; isAccessOn: boolean }[] } };
    return { owner: snap.db.runtime.sessions.owner, sls: snap.db.teams.find((t) => t.id === 'team-sls')?.isAccessOn };
  });
  console.log('STATE', JSON.stringify(s));
  await page.screenshot({ path: '/tmp/claude-0/-home-user-IV-AI/32b016c5-5ac6-5745-a003-6a7026f5b361/scratchpad/owner-dbg.png' });
});
