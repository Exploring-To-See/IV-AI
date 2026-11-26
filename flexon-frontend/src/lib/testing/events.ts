/** Test helpers only. Not exported from any engine. */
import type { MatchEvent, ScoringRules } from '@/contract/rules';

/**
 * Builds a match log from a compact string: `0` side A wins a rally, `1` side B
 * wins a rally, `a` side A calls a timeout, `b` side B calls a timeout. Spaces
 * are ignored. Events are 36 seconds apart from 11:00 AM IST on 30 Sep 2026.
 */
export function log(script: string): MatchEvent[] {
  const start = Date.UTC(2026, 8, 30, 5, 30, 0);
  return [...script.replace(/\s/g, '')].map((ch, i): MatchEvent => {
    const base = { clientId: `e${i}`, seq: i, at: new Date(start + i * 36_000).toISOString() };
    if (ch === 'a' || ch === 'b') return { type: 'timeout', side: ch === 'a' ? 0 : 1, ...base };
    if (ch === '0' || ch === '1') return { type: 'rally', winner: ch === '0' ? 0 : 1, ...base };
    throw new Error(`log(): unknown symbol "${ch}"`);
  });
}

export function rules(over: Partial<ScoringRules> = {}): ScoringRules {
  return {
    scoring: 'sideout',
    target: 11,
    winBy: 2,
    bestOf: 3,
    format: 'doubles',
    timeoutsPerGame: 2,
    timeoutSeconds: 60,
    ...over,
  };
}

/** L-10 defaults. */
export const DOUBLES = rules();
export const SINGLES = rules({ scoring: 'rally', target: 15, bestOf: 1, format: 'singles' });
