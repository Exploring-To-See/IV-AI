/**
 * Pure helpers of the match views: labels from API shapes, the scoreboard's inputs, and the stream link.
 * Rules maths stays in `src/lib/scoring`; this only reads the state the API returns.
 */
import { matchCopy, roundCopy } from '@/copy/play-match';
import type { FeedItem, MatchView, Round } from '@/contract';
import type { MatchState, Pair, ScoringRules, Side as EngineSide } from '@/contract/rules';
import { formatTime } from '@/lib/format';
import { gamesNeeded, usesServerNumber } from '@/lib/scoring';
import type { GameScore, Side } from '@/ui';

export const sideKey = (s: EngineSide): Side => (s === 0 ? 'a' : 'b');
export const gameScore = (p: Pair): GameScore => ({ a: p[0], b: p[1] });

/** "Quarter-final 1", "Group B", "Final". */
export function roundText(round: Round): string {
  switch (round.kind) {
    case 'group':
      return roundCopy.group(round.group);
    case 'knockout':
      return roundCopy.knockout;
    case 'quarter_final':
      return roundCopy.quarter(round.number);
    case 'semi_final':
      return roundCopy.semi(round.number);
    case 'final':
      return roundCopy.final;
    case 'tie':
      return roundCopy.tie(round.number);
  }
}

/** "Men's doubles open, Quarter-final 1". */
export const categoryLine = (m: Pick<MatchView, 'categoryName' | 'round'>) => `${m.categoryName}, ${roundText(m.round)}`;

/** The two sides' short names, or "To be decided". */
export const sideNamesOf = (m: Pick<MatchView, 'sideNames'>, tbd: string): [string, string] => [m.sideNames[0] ?? tbd, m.sideNames[1] ?? tbd];

/**
 * The side on game point: the next rally it wins ends the game. Under side-out scoring only the serving side
 * can score, so only it can be on game point. Null while nobody is, or once the match is over.
 */
export function gamePointOf(state: MatchState, rules: Pick<ScoringRules, 'scoring' | 'target' | 'winBy'>): EngineSide | null {
  if (state.matchOver) return null;
  const wins = (s: EngineSide) => {
    const mine = state.points[s] + 1;
    const theirs = state.points[s === 0 ? 1 : 0];
    return mine >= rules.target && mine - theirs >= rules.winBy;
  };
  if (rules.scoring === 'sideout') return wins(state.server) ? state.server : null;
  return wins(0) ? 0 : wins(1) ? 1 : null;
}

/** True when winning the game on game point also wins the match. */
export const isMatchPoint = (state: MatchState, side: EngineSide, rules: Pick<ScoringRules, 'bestOf'>) => state.gamesWon[side] + 1 >= gamesNeeded(rules);

/** "Game 2. Sen / Mehta serving, second server". */
export function statusLine(m: Pick<MatchView, 'score' | 'rules'>, names: readonly [string, string]): string {
  const { score, rules } = m;
  const server = usesServerNumber(rules) ? score.serverNumber : 0;
  return matchCopy.gameStatus(score.gameNumber, matchCopy.serving(names[score.server], server));
}

/** The game a feed item's rally was played in. */
export const gameOfItem = (item: FeedItem): number => item.state.gameEnded?.number ?? item.state.gameNumber;

/** "11:34 AM" for an event, in the venue's zone. */
export const clockOf = (at: string) => formatTime(at);

/**
 * The embeddable player URL of a court's YouTube link (`/live/ID`, `watch?v=ID`, `youtu.be/ID`), or null
 * when the link has no video id the player can take.
 */
export function embedUrlOf(link: string): string | null {
  const m = /youtu\.be\/([\w-]+)|[?&]v=([\w-]+)|\/(?:live|embed)\/([\w-]+)/.exec(link);
  const id = m?.[1] ?? m?.[2] ?? m?.[3];
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1` : null;
}

/** "11–7, 11–9": the games of a match, side A's points first. */
export const gamesText = (games: readonly Pair[]) => games.map((g) => `${g[0]}–${g[1]}`).join(', ');
