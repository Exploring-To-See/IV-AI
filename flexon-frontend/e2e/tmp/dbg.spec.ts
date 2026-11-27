import { test } from '@playwright/test';
import { createTestMock } from '../../src/api/mock/__tests__/harness';
test('dbg', async () => {
  const mock = createTestMock();
  await mock.organiser();
  const s = await mock.api.entries.getSummary({ tournamentId: 'diwali' });
  const list = await mock.api.payments.list({ tournamentId: 'diwali', limit: 200 });
  const items = list.ok ? list.data.items : [];
  const by: Record<string, number> = {};
  for (const p of items) by[`${p.status}/${p.method}`] = (by[`${p.status}/${p.method}`] ?? 0) + 1;
  console.log(JSON.stringify(s.ok && s.data.money), list.ok && list.data.total, items.length, JSON.stringify(by), items.reduce((n,p)=>n+p.amountPaise,0), items.reduce((n,p)=>n+p.gatewayFeePaise,0));
});
