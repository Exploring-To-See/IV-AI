import type { GamesCheck, MatchResult, MatchState, Pair, ScoringRules, Side } from '@/contract/rules';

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

/** True when a game can end on this score: at the target, or exactly the winning lead past it. */
function isFinalScore(score: Pair, rules: Pick<ScoringRules, 'target' | 'winBy'>): boolean {
  const [high, low] = score[0] > score[1] ? score : [score[1], score[0]];
  const lead = high - low;
  if (high < rules.target || lead < rules.winBy) return false;
  return high === rules.target || (lead === rules.winBy && rules.winBy > 1);
}

/**
 * The result of a match from its game scores, for a correction by the
 * organiser (audit question 5) or a result entered at the desk. Every game
 * must be a score the rules allow a game to end on, and the list must end
 * exactly when one side has won the match.
 */
export function resultFromGames(
  games: readonly Pair[],
  rules: Pick<ScoringRules, 'target' | 'winBy' | 'bestOf'>,
): GamesCheck {
  const needed = gamesNeeded(rules);
  const gamesWon: Pair = [0, 0];
  for (const [i, score] of games.entries()) {
    if (Math.max(gamesWon[0], gamesWon[1]) === needed) {
      return { ok: false, code: 'game_after_match_end', game: i + 1 };
    }
    if (!isFinalScore(score, rules)) return { ok: false, code: 'not_a_final_score', game: i + 1 };
    gamesWon[score[0] > score[1] ? 0 : 1] += 1;
  }
  if (Math.max(gamesWon[0], gamesWon[1]) < needed) {
    return { ok: false, code: 'match_not_finished', game: null };
  }
  return {
    ok: true,
    result: {
      winner: gamesWon[0] > gamesWon[1] ? 0 : 1,
      games: games.map((g): Pair => [g[0], g[1]]),
      gamesWon,
      walkover: false,
    },
  };
}
