import { test } from '@playwright/test';
import { peek, start } from '../features/_play';
test('dbg', async ({ page }) => {
  await start(page, '/ref');
  const out = await peek(page, async (mock) => {
    const r = await mock.api.matches.list({ court: 4, limit: 50 });
    const now = await mock.controls.clock.now();
    return { now, items: r.ok ? r.data.items.filter((m) => m.status !== 'completed').map((m) => [m.id, m.status, m.scheduledAt, m.tieId, m.sideNames.join(' v ')]) : r.error };
  });
  console.log(JSON.stringify(out, null, 1));
});
