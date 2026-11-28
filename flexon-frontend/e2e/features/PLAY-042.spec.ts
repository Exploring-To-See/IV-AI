import { expect, test, type Page } from '@playwright/test';

import { asOrganiser, backend, evidence, go, start, watchErrors } from './_play';

type Event = Record<string, unknown>;

/** Logs events on a match as its court's referee (claim, submit, release), at the mock's frozen time. */
async function asReferee(page: Page, matchId: string, court: number, make: (at: string, seq: number, undoes: (i: number) => string) => Event[], confirm = false) {
  await backend(page, async (mock) => {
    await mock.referee(court);
    const claim = await mock.api.scoring.claim({ matchId, deviceId: `e2e-court-${court}` });
    if (!claim.ok) throw new Error(claim.error.message);
    const token = { scorerToken: (claim.data as { scorerToken?: string }).scorerToken } as never;
    const feed = await mock.api.matches.getFeed({ matchId, limit: 10 });
    const ids = feed.ok ? feed.data.items.map((i) => i.event.clientId) : [];
    const seq = (claim.data.lastSeq ?? -1) + 1;
    const at = await mock.controls.clock.now();
    const events = make(at, seq, (i) => ids[i] ?? '').map((e, i) => ({ seq: seq + i, at, ...e }));
    const sent = await mock.api.scoring.submit({ matchId, ...(token as object), events } as never);
    if (!sent.ok) throw new Error(sent.error.message);
    if (confirm) {
      const c = await mock.api.scoring.confirm({ matchId, ...(token as object) } as never);
      if (!c.ok) throw new Error(c.error.message);
    } else await mock.api.scoring.release({ matchId, ...(token as object) } as never);
  });
}

test('PLAY-042 match centre shows the rule events', async ({ page }, info) => {
  test.setTimeout(120_000);
  const errors = watchErrors(page);
  // 1. m101: the scoreboard names the player serving and the player receiving.
  await start(page, '/play/match/m101');
  await expect(page.getByTestId('serve-line')).toHaveText(/^Serving: [A-Z][a-z]+ [A-Z][a-z]+\. Receiving: [A-Z][a-z]+ [A-Z][a-z]+\.$/);
  await expect(page.getByTestId('timeouts-left')).toHaveText(/^Time-outs left: Sen \/ Mehta \d, Rao \/ Nair \d$/);
  const before = await page.getByTestId('timeouts-left').innerText();
  const left = Number(/Sen \/ Mehta (\d)/.exec(before)?.[1]);
  await evidence(page, info, 'PLAY-042', 'serving');

  // 2. A standard time-out for Sen / Mehta: kind, clock and time-outs left, with no reload.
  await asReferee(page, 'm101', 1, () => [{ type: 'timeout', side: 0, kind: 'standard', clientId: 'e2e-to-1' }]);
  await expect(page.getByTestId('timeout-kind')).toHaveText('Time-out, Sen / Mehta');
  await expect(page.getByTestId('timeout-clock')).toHaveText(/^Ends at \d{1,2}:\d\d (AM|PM)$/);
  await expect(page.getByTestId('timeout-left')).toHaveText(/^0\d:\d\d$/);
  await expect(page.getByTestId('timeouts-left')).toContainText(`Sen / Mehta ${left - 1}`);
  await expect(page.getByTestId('feed-rows').getByText('Time-out, Sen / Mehta.')).toBeVisible();
  await evidence(page, info, 'PLAY-042', 'timeout');

  // 3. A technical foul against Rao / Nair: a mark, the point change, and a feed line.
  await asReferee(page, 'm101', 1, () => [{ type: 'penalty', side: 1, level: 'technical_foul', reason: 'Ball abuse', clientId: 'e2e-pen-1' }]);
  await expect(page.getByTestId('penalty-0')).toContainText('Technical foul, Rao / Nair, game');
  await expect(page.getByTestId('penalty-0')).toContainText('Ball abuse');
  const line = page.getByTestId('feed-rows').getByText('Technical foul, Rao / Nair: Ball abuse.');
  await expect(line).toBeVisible();
  await evidence(page, info, 'PLAY-042', 'penalty');

  // 6. Negative: none of it is drawn over the stream; an undone line disappears.
  const stream = await page.getByTestId('stream-block').boundingBox();
  const rules = await page.getByTestId('rule-events').boundingBox();
  if (stream && rules) expect(rules.y + rules.height <= stream.y || rules.y >= stream.y + stream.height).toBe(true);
  await asReferee(page, 'm101', 1, (_at, seq, undoes) => [{ type: 'undo', clientId: `e2e-undo-${seq}`, undoes: undoes(0) }]);
  await expect(line).toHaveCount(0);
  await expect(page.getByTestId('penalty-0')).toHaveCount(0);

  // 4. The organiser calls m104: its page says the players are called to Court 4.
  await backend(page, async (mock) => {
    const api = await asOrganiser(mock);
    const r = await api.matches.call({ matchId: 'm104' });
    if (!r.ok) throw new Error(r.error.message);
  });
  await go(page, '/play/match/m104');
  await expect(page.getByTestId('match-called')).toHaveText('Called to Court 4. Players, go to the court now.');
  await expect(page.getByTestId('scoreboard')).toHaveCount(0);
  await evidence(page, info, 'PLAY-042', 'called');

  // 5. A result not played out reads with its outcome on the match page and in Results.
  await asReferee(page, 'm101', 1, () => [{ type: 'retirement', side: 1, reason: 'Injury', clientId: 'e2e-ret-1' }], true);
  await go(page, '/play/match/m101');
  await expect(page.getByTestId('scoreboard')).toContainText('Rao / Nair retired');
  await expect(page.getByTestId('feed-rows').getByText('Rao / Nair retired.')).toBeVisible();
  await evidence(page, info, 'PLAY-042', 'retired');
  await go(page, '/play/matches?show=results');
  await expect(page.getByTestId('match-row-m101')).toContainText('Retired.');
  await evidence(page, info, 'PLAY-042', 'results');
  expect(errors).toEqual([]);
});
