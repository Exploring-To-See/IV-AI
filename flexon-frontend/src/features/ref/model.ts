/**
 * Pure helpers of the referee views: labels from API shapes, the Undo label, the rallies "Undo to" lists,
 * the time-out clock and the penalty preview. Rules maths stays in `src/lib/scoring`; this only reads the
 * state the API and the rally queue return.
 */
import { roundCopyRef, scorerCopy } from '@/copy/ref';
import type { FeedItem, MatchView, Round } from '@/contract';
import type { MatchState, PenaltyApplied, PenaltyLevel, PlayerIndex, ScoringRules, Side, TimeoutRecord } from '@/contract/rules';
import { applyEvent, summary, usesServerNumber } from '@/lib/scoring';

export const other = (side: Side): Side => (side === 0 ? 1 : 0);

/** "Quarter-final 1", "Group A". */
export function roundText(round: Round): string {
  switch (round.kind) {
    case 'group':
      return roundCopyRef.group(round.group);
    case 'knockout':
      return roundCopyRef.knockout;
    case 'quarter_final':
      return roundCopyRef.quarter(round.number);
    case 'semi_final':
      return roundCopyRef.semi(round.number);
    case 'final':
      return roundCopyRef.final;
    case 'tie':
      return roundCopyRef.tie(round.number);
  }
}

type Named = Pick<MatchView, 'sideNames' | 'players'>;

/** "Sen / Mehta", or "To be decided". */
export const sideName = (m: Pick<MatchView, 'sideNames'>, side: Side): string => m.sideNames[side] ?? scorerCopy.tbd;
/** Every player's full name: ["Aarav Sen", "Kabir Mehta"]; the short name when the players are unknown. */
export const fullNames = (m: Named, side: Side): string[] => {
  const names = m.players[side].map((p) => p.name);
  return names.length > 0 ? names : [sideName(m, side)];
};
/** "Aarav Sen and Kabir Mehta". */
export const fullLine = (m: Named, side: Side): string => fullNames(m, side).join(' and ');
/** One player's name, or the side's when the index is unknown (singles). */
export const playerName = (m: Named, side: Side, player: number | null | undefined): string => m.players[side][player ?? 0]?.name ?? sideName(m, side);

/** "Best of 3 games to 11, side-out scoring, win by 2". */
export const formatLine = (rules: Pick<ScoringRules, 'bestOf' | 'target' | 'scoring' | 'winBy'>): string => scorerCopy.format(rules.bestOf, rules.target, rules.scoring, rules.winBy);

/** "11–5", "11–5, 8–11": finished games, side A first; null before the first game ends. */
export const earlierGames = (score: Pick<MatchState, 'games' | 'matchOver'>): string | null => {
  const games = score.matchOver ? score.games.slice(0, -1) : score.games;
  return games.length > 0 ? games.map(([a, b]) => scorerCopy.pair(a, b)).join(', ') : null;
};

/** "Serving, second server", "Serving", "Receiving", or "Won" once the match is over. */
export function servingText(score: MatchState, rules: Pick<ScoringRules, 'scoring' | 'format'>, side: Side): string {
  if (score.matchOver) return score.winner === side ? scorerCopy.won : '';
  if (score.server !== side) return scorerCopy.receiving;
  return scorerCopy.serving(usesServerNumber(rules) ? score.serverNumber : null);
}

/** "Das won 15–7"; "Sen / Mehta won 2–0, 11–5, 11–8"; "…, Shah / Iyer retired". Null while live. */
export function resultLine(score: Pick<MatchState, 'winner' | 'games' | 'gamesWon' | 'outcome'>, rules: Pick<ScoringRules, 'bestOf'>, names: readonly [string, string]): string | null {
  if (score.winner === null) return null;
  if (rules.bestOf === 1 && (score.outcome === 'played' || score.outcome === 'retired' || score.outcome === null)) {
    const w = score.winner;
    const games = score.games.map((g) => scorerCopy.pair(g[w], g[other(w)])).join(', ');
    const retired = score.outcome === 'retired' ? `, ${names[other(w)]} retired` : '';
    return `${scorerCopy.wonLine(names[w], games)}${retired}`;
  }
  return summary({ winner: score.winner, games: score.games, gamesWon: score.gamesWon, outcome: score.outcome }, names);
}

/** Enough of a state to tell whether two states are the same point of the match. */
export const stateKey = (s: MatchState): string =>
  JSON.stringify([s.counted, s.points, s.games, s.gameNumber, s.server, s.serverNumber, s.ends, s.penalties.length, s.timeouts.length, s.matchOver, s.offCourt]);

export type RallyRow = {
  clientId: string;
  winner: Side;
  /** The call before the rally: "at 6–6–2". Null when it is the first event loaded. */
  before: string | null;
  /** The call after it, or "11–5, game 1" when it ended a game. */
  after: string;
  at: string;
  /** The state after it, as `stateKey`. */
  key: string;
};

/** The rallies of a feed page (newest first), each with the call before and after it. */
export function rallyRows(items: readonly FeedItem[]): RallyRow[] {
  const rows: RallyRow[] = [];
  items.forEach((item, i) => {
    if (item.event.type !== 'rally') return;
    const older = items[i + 1];
    const ended = item.state.gameEnded;
    const after = ended ? `${scorerCopy.pair(ended.score[0], ended.score[1])}, game ${ended.number}` : item.state.call;
    rows.push({ clientId: item.event.clientId, winner: item.event.winner, before: older ? older.state.call : null, after, at: item.event.at, key: stateKey(item.state) });
  });
  return rows;
}

export type TapRecord = { winner: Side; before: string; key: string };

/**
 * What Undo removes, named: the last rally from the feed when the feed is at the score on screen, or the
 * last rally tapped on this screen when that one gave the score; otherwise a plain "Undo last rally".
 */
export function undoLabel(opts: { score: MatchState | null; feed: readonly FeedItem[]; taps: readonly TapRecord[]; names: readonly [string, string] }): { text: string; enabled: boolean } {
  const { score, feed, taps, names } = opts;
  if (!score) return { text: scorerCopy.undoNone, enabled: false };
  const now = stateKey(score);
  const newest = feed[0];
  if (newest && stateKey(newest.state) === now) {
    const last = rallyRows(feed)[0];
    if (!last) return { text: scorerCopy.undoNone, enabled: false };
    return { text: scorerCopy.undoNamed(names[last.winner], last.before), enabled: true };
  }
  const tap = taps[taps.length - 1];
  if (tap && tap.key === now) return { text: scorerCopy.undoNamed(names[tap.winner], tap.before), enabled: true };
  if (feed.length === 0 && score.counted === 0) return { text: scorerCopy.undoNone, enabled: false };
  return { text: scorerCopy.undoLast, enabled: true };
}

export type ClockPhase = 'running' | 'warning' | 'time_in' | 'open';
/** The time-out clock: seconds left (or elapsed for one with no limit) and its phase (17.D.16: "15 seconds", "time in"). */
export function timeoutClock(active: Pick<TimeoutRecord, 'at' | 'seconds'>, nowMs: number): { seconds: number; phase: ClockPhase } {
  const elapsed = Math.max(0, Math.floor((nowMs - Date.parse(active.at)) / 1000));
  if (active.seconds === null) return { seconds: elapsed, phase: 'open' };
  const left = Math.max(0, active.seconds - elapsed);
  if (left === 0) return { seconds: 0, phase: 'time_in' };
  return { seconds: left, phase: left <= 15 ? 'warning' : 'running' };
}

/** `75` -> "1:15". */
export const clockText = (seconds: number): string => {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
};

/** Standard time-outs a side has used in this game, of the game's allowance. */
export const standardUsed = (score: Pick<MatchState, 'timeoutsLeft'>, rules: Pick<ScoringRules, 'timeoutsPerGame'>, side: Side) => ({
  used: Math.max(0, rules.timeoutsPerGame - score.timeoutsLeft[side]),
  of: rules.timeoutsPerGame,
});

/**
 * What a penalty would become and the call after it, before it is given: the engine's own step on the state
 * on screen, so the escalations of 22.B to 22.I are never written again here.
 */
export function previewPenalty(score: MatchState, rules: ScoringRules, penalty: { side: Side; level: PenaltyLevel; reason: string; player?: PlayerIndex }): { applied: PenaltyApplied; call: string; changesScore: boolean } {
  const after = applyEvent(score, { type: 'penalty', ...penalty, clientId: 'preview', seq: 0, at: new Date(0).toISOString() }, rules);
  const applied = after.penalties[after.penalties.length - 1]?.applied ?? penalty.level;
  const changesScore = stateKey({ ...after, penalties: score.penalties }) !== stateKey(score);
  return { applied, call: after.call, changesScore };
}

/** The side the ends step is about: the one that reached the end-change point (the leader). */
export const leaderOf = (score: Pick<MatchState, 'points'>): Side => (score.points[0] >= score.points[1] ? 0 : 1);

/** The phase the scorer is in, which decides the main panel. */
export type ScorerPhase = 'between_games' | 'end_change' | 'play' | 'over';
export function phaseOf(score: MatchState): ScorerPhase {
  if (score.matchOver) return 'over';
  if (score.endChangeDue && score.gameRallies === 0 && score.gameNumber > 1) return 'between_games';
  // The end-change point of this game was just reached (a missed change between games is only a reminder).
  // A change missed earlier is only a reminder ("Change ends now").
  if (score.endChangeDue && score.endChangePassed && score.gameRallies > 0 && Math.max(...score.points) === score.endChangeAt) return 'end_change';
  return 'play';
}
