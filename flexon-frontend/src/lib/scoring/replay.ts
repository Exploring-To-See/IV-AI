import type {
  EventNote,
  GameEnd,
  MatchEvent,
  MatchState,
  Pair,
  RallyEvent,
  ReplayOptions,
  ReplayResult,
  ScoringRules,
  Side,
  TimeoutEvent,
} from '@/contract/rules';

import { scoreCall, usesServerNumber } from './call';

const otherSide = (side: Side): Side => (side === 0 ? 1 : 0);

const bump = (pair: Pair, side: Side, by: number): Pair =>
  side === 0 ? [pair[0] + by, pair[1]] : [pair[0], pair[1] + by];

/** Games a side needs to win the match: 1 for one game, 2 for best of 3, 3 for best of 5. */
export function gamesNeeded(rules: Pick<ScoringRules, 'bestOf'>): number {
  return Math.ceil(rules.bestOf / 2);
}

/**
 * The server number a game opens on. Side-out doubles opens on server 2
 * ("0–0–2"), so the first rally lost on serve is a side-out. Everything else
 * opens on server 1 and never uses the number.
 */
function openingServerNumber(rules: ScoringRules): 1 | 2 {
  return usesServerNumber(rules) ? 2 : 1;
}

/**
 * Who serves first in a game (0-based index). Game 1: the side the referee
 * chose (default side A). Later games alternate, as the prototype does
 * (`srv = games.length % 2`): A, B, A or B, A, B.
 */
export function firstServerOfGame(gameIndex: number, opts: ReplayOptions = {}): Side {
  const first = opts.firstServer ?? 0;
  return gameIndex % 2 === 0 ? first : otherSide(first);
}

const withCall = (state: Omit<MatchState, 'call'>, rules: ScoringRules): MatchState => ({
  ...state,
  call: scoreCall(state, rules),
});

/** The state before any event. */
export function initialState(rules: ScoringRules, opts: ReplayOptions = {}): MatchState {
  return withCall(
    {
      points: [0, 0],
      gamesWon: [0, 0],
      games: [],
      gameNumber: 1,
      server: firstServerOfGame(0, opts),
      serverNumber: openingServerNumber(rules),
      serviceCourt: 'right',
      sideOuts: [0, 0],
      gameOver: false,
      gameEnded: null,
      matchOver: false,
      winner: null,
      timeouts: [],
      timeoutsLeft: [rules.timeoutsPerGame, rules.timeoutsPerGame],
      counted: 0,
      note: null,
    },
    rules,
  );
}

function applyTimeout(state: MatchState, event: TimeoutEvent, rules: ScoringRules): MatchState {
  if (state.timeoutsLeft[event.side] === 0) return { ...state, note: 'timeout_refused' };
  return {
    ...state,
    timeouts: [
      ...state.timeouts,
      { side: event.side, at: event.at, game: state.gameNumber, seconds: rules.timeoutSeconds },
    ],
    timeoutsLeft: bump(state.timeoutsLeft, event.side, -1),
    note: 'timeout',
  };
}

function applyRally(
  state: MatchState,
  event: RallyEvent,
  rules: ScoringRules,
  opts: ReplayOptions,
): MatchState {
  const rallyWinner = event.winner;
  const numbered = usesServerNumber(rules);
  let { points, server, serverNumber, sideOuts, serviceCourt } = state;
  let note: EventNote;

  if (rules.scoring === 'rally') {
    // Rally scoring: the rally winner always scores; the serve follows the winner.
    points = bump(points, rallyWinner, 1);
    if (rallyWinner === server) {
      note = 'point';
    } else {
      server = rallyWinner;
      sideOuts = bump(sideOuts, rallyWinner, 1);
      note = 'side_out_point';
    }
  } else if (rallyWinner === server) {
    // Side-out scoring: only the serving side scores.
    points = bump(points, rallyWinner, 1);
    note = 'point';
  } else if (numbered && serverNumber === 1) {
    serverNumber = 2;
    note = 'second_server';
  } else {
    server = rallyWinner;
    serverNumber = 1;
    sideOuts = bump(sideOuts, rallyWinner, 1);
    note = 'side_out';
  }

  if (!numbered) serviceCourt = points[server] % 2 === 0 ? 'right' : 'left';
  else if (note === 'side_out') serviceCourt = 'right';
  else serviceCourt = serviceCourt === 'right' ? 'left' : 'right';

  const next = { ...state, points, server, serverNumber, serviceCourt, sideOuts, note };
  next.counted = state.counted + 1;

  const lead = Math.abs(points[0] - points[1]);
  if (Math.max(points[0], points[1]) < rules.target || lead < rules.winBy) {
    return withCall(next, rules);
  }

  // The game is over.
  const gameWinner: Side = points[0] > points[1] ? 0 : 1;
  const games = [...state.games, points];
  const gamesWon = bump(state.gamesWon, gameWinner, 1);
  const gameEnded: GameEnd = { number: games.length, score: points, winner: gameWinner };
  const ended = { ...next, games, gamesWon, gameOver: true, gameEnded };

  if (gamesWon[gameWinner] >= gamesNeeded(rules)) {
    // The match is over: the last game's points, server and number stay as they are.
    return withCall({ ...ended, matchOver: true, winner: gameWinner }, rules);
  }
  return withCall(
    {
      ...ended,
      points: [0, 0],
      gameNumber: games.length + 1,
      server: firstServerOfGame(games.length, opts),
      serverNumber: openingServerNumber(rules),
      serviceCourt: 'right',
      timeoutsLeft: [rules.timeoutsPerGame, rules.timeoutsPerGame],
    },
    rules,
  );
}

/** One step of the fold: the state after `event`. Never changes `state`. */
export function applyEvent(
  state: MatchState,
  event: MatchEvent,
  rules: ScoringRules,
  opts: ReplayOptions = {},
): MatchState {
  const fresh: MatchState = { ...state, gameOver: false, gameEnded: null };
  if (state.matchOver) return { ...fresh, note: 'ignored' };
  if (event.type === 'timeout') return applyTimeout(fresh, event, rules);
  return applyRally(fresh, event, rules, opts);
}

/**
 * The whole match from its log. A pure fold: `states[i]` is the state after
 * `events[i]`, and nothing else is ever stored while a match is live.
 */
export function replay(
  events: readonly MatchEvent[],
  rules: ScoringRules,
  opts: ReplayOptions = {},
): ReplayResult {
  const initial = initialState(rules, opts);
  const states: MatchState[] = [];
  let state = initial;
  for (const event of events) {
    state = applyEvent(state, event, rules, opts);
    states.push(state);
  }
  return { initial, states, final: state };
}

/**
 * Undo: the log without its last rally. Replaying it gives the state before
 * that rally, across game and match boundaries too. Timeouts stay in the log.
 */
export function undo(events: readonly MatchEvent[]): MatchEvent[] {
  let last = -1;
  events.forEach((event, i) => {
    if (event.type === 'rally') last = i;
  });
  return events.filter((_, i) => i !== last);
}
