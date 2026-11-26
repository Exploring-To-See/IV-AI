import type { MatchResult, MatchState, Pair, ScoringRules, Side } from '@/contract/rules';

import { SCORE_DASH } from './call';
import { gamesNeeded } from './replay';

/** The result of a finished match, or null while it is live. This is what "Confirm result" stores. */
export function resultOf(
  state: Pick<MatchState, 'winner' | 'games' | 'gamesWon'>,
): MatchResult | null {
  if (state.winner === null) return null;
  return { winner: state.winner, games: state.games, gamesWon: state.gamesWon, walkover: false };
}

/**
 * A walkover (C-27): the winner gets straight games to the category's target
 * at nil, flagged as a walkover. Best of 3 to 11 gives 11–0, 11–0; one game to
 * 15 gives 15–0.
 */
export function walkoverResult(
  winner: Side,
  rules: Pick<ScoringRules, 'target' | 'bestOf'>,
): MatchResult {
  const needed = gamesNeeded(rules);
  const game: Pair = winner === 0 ? [rules.target, 0] : [0, rules.target];
  return {
    winner,
    games: Array.from({ length: needed }, (): Pair => [game[0], game[1]]),
    gamesWon: winner === 0 ? [needed, 0] : [0, needed],
    walkover: true,
  };
}

interface Summarised {
  winner: Side | null;
  games: readonly Pair[];
  gamesWon: Pair;
  walkover?: boolean;
}

/**
 * One line for a finished match: "Sen / Mehta won 2–0, 11–5, 11–8". Every
 * score is written from the winner's side. Null while the match is live.
 */
export function summary(result: Summarised, names: readonly [string, string]): string | null {
  const { winner } = result;
  if (winner === null) return null;
  if (result.walkover) return `${names[winner]} won by walkover`;
  const loser: Side = winner === 0 ? 1 : 0;
  const scores = [result.gamesWon, ...result.games].map(
    (pair) => `${pair[winner]}${SCORE_DASH}${pair[loser]}`,
  );
  return `${names[winner]} won ${scores.join(', ')}`;
}
