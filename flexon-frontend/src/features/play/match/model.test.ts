import type { MatchState, ScoringRules } from '@/contract/rules';
import { initialState } from '@/lib/scoring';

import { embedUrlOf, gamePointOf, isMatchPoint, roundText } from './model';

const doubles: ScoringRules = { scoring: 'sideout', target: 11, winBy: 2, bestOf: 3, format: 'doubles', timeoutsPerGame: 2, timeoutSeconds: 60 };
const singles: ScoringRules = { ...doubles, scoring: 'rally', target: 15, bestOf: 1, format: 'singles' };
const at = (patch: Partial<MatchState>, rules = doubles): MatchState => ({ ...initialState(rules), ...patch });

describe('gamePointOf', () => {
  it('is the serving side at 10 under side-out scoring, never the receiver', () => {
    expect(gamePointOf(at({ points: [10, 4], server: 0 }), doubles)).toBe(0);
    expect(gamePointOf(at({ points: [10, 4], server: 1 }), doubles)).toBeNull();
    expect(gamePointOf(at({ points: [10, 10], server: 0 }), doubles)).toBeNull();
    expect(gamePointOf(at({ points: [11, 10], server: 0 }), doubles)).toBe(0);
  });
  it('is either side under rally scoring, and nobody once the match is over', () => {
    expect(gamePointOf(at({ points: [7, 14], server: 0 }, singles), singles)).toBe(1);
    expect(gamePointOf(at({ points: [7, 14], server: 0, matchOver: true }, singles), singles)).toBeNull();
  });
  it('knows a match point', () => {
    expect(isMatchPoint(at({ gamesWon: [1, 0] }), 0, doubles)).toBe(true);
    expect(isMatchPoint(at({ gamesWon: [0, 1] }), 0, doubles)).toBe(false);
  });
});

describe('labels and links', () => {
  it('writes rounds', () => {
    expect(roundText({ kind: 'quarter_final', group: null, number: 1 })).toBe('Quarter-final 1');
    expect(roundText({ kind: 'group', group: 1, number: null })).toBe('Group B');
    expect(roundText({ kind: 'final', group: null, number: null })).toBe('Final');
  });
  it('turns a court link into an embeddable player', () => {
    expect(embedUrlOf('https://youtube.com/live/flexon-court-1')).toBe('https://www.youtube-nocookie.com/embed/flexon-court-1?autoplay=1&playsinline=1');
    expect(embedUrlOf('https://www.youtube.com/watch?v=abc123')).toContain('/embed/abc123');
    expect(embedUrlOf('https://youtu.be/xyz')).toContain('/embed/xyz');
    expect(embedUrlOf('https://youtube.com/')).toBeNull();
  });
});
