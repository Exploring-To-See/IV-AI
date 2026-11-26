import {
  MatchEventSchema,
  MatchResultSchema,
  ScoringRulesSchema,
} from '@/contract/rules';

describe('contract: scoring rules', () => {
  it('fills win by 2 and the timeout allowance when they are left out', () => {
    const rules = ScoringRulesSchema.parse({
      scoring: 'sideout',
      target: 11,
      bestOf: 3,
      format: 'doubles',
    });
    expect(rules).toEqual({
      scoring: 'sideout',
      target: 11,
      winBy: 2,
      bestOf: 3,
      format: 'doubles',
      timeoutsPerGame: 2,
      timeoutSeconds: 60,
    });
  });

  it('refuses an even best-of, which could end level', () => {
    const parsed = ScoringRulesSchema.safeParse({
      scoring: 'rally',
      target: 15,
      bestOf: 2,
      format: 'singles',
    });
    expect(parsed.success).toBe(false);
  });

  it('accepts best of 5', () => {
    const parsed = ScoringRulesSchema.safeParse({
      scoring: 'rally',
      target: 21,
      bestOf: 5,
      format: 'singles',
    });
    expect(parsed.success).toBe(true);
  });

  it('refuses an unknown scoring type', () => {
    const parsed = ScoringRulesSchema.safeParse({
      scoring: 'tiebreak',
      target: 11,
      bestOf: 3,
      format: 'doubles',
    });
    expect(parsed.success).toBe(false);
  });
});

describe('contract: match events', () => {
  const base = { clientId: 'c1', seq: 0, at: '2026-09-30T05:30:00.000Z' };

  it('reads a rally and a timeout by their type', () => {
    expect(MatchEventSchema.parse({ ...base, type: 'rally', winner: 1 })).toEqual({
      ...base,
      type: 'rally',
      winner: 1,
    });
    expect(MatchEventSchema.parse({ ...base, type: 'timeout', side: 0 })).toEqual({
      ...base,
      type: 'timeout',
      side: 0,
    });
  });

  it('refuses a rally without a client id, which offline dedupe needs', () => {
    const parsed = MatchEventSchema.safeParse({ type: 'rally', winner: 0, seq: 0, at: base.at });
    expect(parsed.success).toBe(false);
  });

  it('refuses a side other than 0 or 1', () => {
    expect(MatchEventSchema.safeParse({ ...base, type: 'rally', winner: 2 }).success).toBe(false);
  });

  it('refuses a time that is not an ISO instant', () => {
    const parsed = MatchEventSchema.safeParse({ ...base, type: 'rally', winner: 0, at: '3:00 PM' });
    expect(parsed.success).toBe(false);
  });
});

describe('contract: match result', () => {
  it('marks a result as played unless it says walkover', () => {
    const result = MatchResultSchema.parse({ winner: 0, games: [[11, 5]], gamesWon: [1, 0] });
    expect(result.walkover).toBe(false);
  });
});
