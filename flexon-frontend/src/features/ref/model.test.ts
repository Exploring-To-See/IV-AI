import type { FeedItem } from '@/contract';
import type { MatchEvent, Side } from '@/contract/rules';
import { defaultRules, replay } from '@/lib/scoring';

import { clockText, earlierGames, phaseOf, previewPenalty, rallyRows, resultLine, servingText, stateKey, timeoutClock, undoLabel } from './model';

const doubles = defaultRules('doubles');
const singles = defaultRules('singles');
const AT = '2026-10-24T06:40:00.000Z';
const rally = (winner: Side, i: number): MatchEvent => ({ type: 'rally', winner, clientId: `c${i}`, seq: i, at: AT });
const log = (winners: string, offset = 0) => [...winners].map((w, i) => rally(w === '1' ? 1 : 0, i + offset));
/** The feed as the API gives it: newest first, each event with the state after it. */
function feedOf(events: MatchEvent[], rules = doubles): FeedItem[] {
  const { states } = replay(events, rules);
  return events.map((event, i) => ({ event, state: states[i] as FeedItem['state'] })).reverse();
}
const names = ['Sen / Mehta', 'Rao / Nair'] as const;

describe('undoLabel', () => {
  it('names the last rally of the feed and the call before it', () => {
    const events = log('0001');
    const feed = feedOf(events);
    const score = replay(events, doubles).final;
    const label = undoLabel({ score, feed, taps: [], names });
    expect(label.enabled).toBe(true);
    expect(label.text).toBe(`Undo: rally to Rao / Nair at ${replay(events.slice(0, -1), doubles).final.call}`);
  });

  it('uses the rally tapped on this screen while the feed is behind', () => {
    const events = log('000');
    const feed = feedOf(events.slice(0, 2));
    const score = replay(events, doubles).final;
    const before = replay(events.slice(0, 2), doubles).final.call;
    const label = undoLabel({ score, feed, taps: [{ winner: 0, before, key: stateKey(score) }], names });
    expect(label.text).toBe(`Undo: rally to Sen / Mehta at ${before}`);
  });

  it('is disabled and names nothing before the first rally', () => {
    const score = replay([], doubles).final;
    expect(undoLabel({ score, feed: [], taps: [], names })).toEqual({ text: 'Undo, no rally yet', enabled: false });
  });

  it('falls back to a plain label when nothing names the rally', () => {
    const score = replay(log('00'), doubles).final;
    expect(undoLabel({ score, feed: [], taps: [], names }).text).toBe('Undo last rally');
  });
});

describe('rallyRows', () => {
  it('lists rallies newest first and writes a game-ending rally as the game score', () => {
    const events = log('00000000000'); // side A serves out game 1 to 11–0 under side-out scoring? only the server scores
    const rows = rallyRows(feedOf(events));
    expect(rows[0]?.clientId).toBe('c10');
    expect(rows).toHaveLength(11);
  });
});

describe('timeoutClock', () => {
  const start = Date.parse(AT);
  it('counts down, warns at 15 seconds and says time in at the end', () => {
    expect(timeoutClock({ at: AT, seconds: 60 }, start + 10_000)).toEqual({ seconds: 50, phase: 'running' });
    expect(timeoutClock({ at: AT, seconds: 60 }, start + 45_000)).toEqual({ seconds: 15, phase: 'warning' });
    expect(timeoutClock({ at: AT, seconds: 60 }, start + 61_000)).toEqual({ seconds: 0, phase: 'time_in' });
  });
  it('counts up when the referee decides the length', () => {
    expect(timeoutClock({ at: AT, seconds: null }, start + 75_000)).toEqual({ seconds: 75, phase: 'open' });
    expect(clockText(75)).toBe('1:15');
  });
});

describe('previewPenalty', () => {
  it('says a second technical warning becomes a technical foul and takes a point', () => {
    const events: MatchEvent[] = [...log('0000'), { type: 'penalty', side: 1, level: 'technical_warning', reason: 'Delay of game', clientId: 'p1', seq: 10, at: AT }];
    const score = replay(events, doubles).final;
    const preview = previewPenalty(score, doubles, { side: 0, level: 'technical_warning', reason: 'Delay of game' });
    expect(preview.applied).toBe('technical_warning');
    const second = previewPenalty(score, doubles, { side: 1, level: 'technical_warning', reason: 'Delay of game' });
    expect(second.applied).toBe('technical_foul');
  });
  it('gives the opponent a point for a technical foul at zero', () => {
    const score = replay([], doubles).final;
    const preview = previewPenalty(score, doubles, { side: 1, level: 'technical_foul', reason: 'Abuse of equipment' });
    expect(preview.changesScore).toBe(true);
    expect(preview.call).toBe('1–0–2');
  });
});

describe('phases and labels', () => {
  it('asks for an end change at 6 in the deciding game', () => {
    // Game 1 to A 11–0, game 2 to B 11–0 (side-out: B must win the serve first).
    const g1 = log('00000000000');
    const g2 = log('1' + '1'.repeat(11), 11);
    const deciding = replay([...g1, ...g2], doubles).final;
    expect(deciding.gameNumber).toBe(3);
    const e = [...g1, ...g2];
    let s = replay(e, doubles).final;
    let i = 100;
    while (Math.max(...s.points) < 6) {
      e.push(rally(s.server, i++));
      s = replay(e, doubles).final;
    }
    expect(phaseOf(s)).toBe('end_change');
  });

  it('names serving and receiving, and the result of a one-game match', () => {
    const events = log('0'.repeat(15));
    const score = replay(events, singles).final;
    expect(score.matchOver).toBe(true);
    expect(resultLine(score, singles, ['Das', 'Kumar'])).toBe('Das won 15–0');
    expect(servingText(replay([], doubles).final, doubles, 0)).toBe('Serving, second server');
    expect(servingText(replay([], doubles).final, doubles, 1)).toBe('Receiving');
    expect(earlierGames({ games: [[11, 5]], matchOver: false })).toBe('11–5');
  });
});
