import { expect, test } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { createTestMock } from '../../src/api/mock/__tests__/harness';
import { summarise } from '../../src/features/play/match/summary';

test('NEW-027 match summary engine', async () => {
  // 1. The seeded m101 log gives "Game 1 to Sen / Mehta, 11–5".
  const mock = createTestMock();
  const match = await mock.api.matches.get({ matchId: 'm101' });
  const feed = await mock.api.matches.getFeed({ matchId: 'm101', limit: 100 });
  if (!match.ok || !feed.ok) throw new Error('seed');
  const events = [...feed.data.items].reverse().map((i) => i.event);
  const items = summarise(events, match.data.rules, ['Sen / Mehta', 'Rao / Nair'], { firstServer: match.data.firstServer });
  expect(items.map((i) => i.text)).toContain('Game 1 to Sen / Mehta, 11–5');
  // 3. Same log, same items; empty log, none.
  expect(summarise(events, match.data.rules, ['Sen / Mehta', 'Rao / Nair'], { firstServer: match.data.firstServer })).toEqual(items);
  expect(summarise([], match.data.rules, ['Sen / Mehta', 'Rao / Nair'])).toEqual([]);
  // 2 and 4: the unit tests (five in a row gives one "5-point run"; no clock, network or text service).
  const root = path.join(__dirname, '..', '..');
  const out = execFileSync('npx', ['jest', '--ci', 'src/features/play/match/summary.test.ts'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  void out;
  const source = fs.readFileSync(path.join(root, 'src/features/play/match/summary.ts'), 'utf8');
  expect(source).not.toMatch(/Date\.now|new Date|fetch\(|XMLHttpRequest|Math\.random/);
});
