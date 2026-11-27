import type { MatchEvent, ReplayOptions, ScoringRules } from '@/contract/rules';

import { SCORE_DASH } from './call';
import { replay } from './replay';

/**
 * "Undo to …" (Case 3-26, 6.F.4): the log without every rally from `index`
 * on. Penalties, time-outs and every other event logged meanwhile stay, as the
 * casebook rules: "any time-outs taken during the same period remain charged".
 */
export function undoTo(events: readonly MatchEvent[], index: number): MatchEvent[] {
  if (!Number.isInteger(index) || index < 0) throw new RangeError(`undoTo: no position ${index} in the log`);
  return events.filter((event, i) => i < index || event.type !== 'rally');
}

/** The log without one event, whatever its kind: how a mistaken penalty or time-out is taken back. */
export function withoutEvent(events: readonly MatchEvent[], clientId: string): MatchEvent[] {
  return events.filter((event) => event.clientId !== clientId);
}

export interface UndoDescription {
  /** Rallies the undo removes. */
  rallies: number;
  /** The call after each removed rally; a rally that ended a game is named by the game. */
  calls: string[];
  /** "Remove 2 rallies: 4–3–2, 5–3–2". */
  text: string;
}

/** What `undoTo(events, index)` removes, for the confirm step of the scorer (D-12). */
export function describeUndoTo(
  events: readonly MatchEvent[],
  index: number,
  rules: ScoringRules,
  opts: ReplayOptions = {},
): UndoDescription {
  const { states } = replay(events, rules, opts);
  const calls = events.flatMap((event, i) => {
    const state = states[i];
    if (i < index || event.type !== 'rally' || !state) return [];
    const ended = state.gameEnded;
    if (!ended) return [state.call];
    const loser = ended.winner === 0 ? 1 : 0;
    return [`${ended.score[ended.winner]}${SCORE_DASH}${ended.score[loser]}, game ${ended.number}`];
  });
  const noun = calls.length === 1 ? 'rally' : 'rallies';
  const text = calls.length === 0 ? 'Nothing to remove' : `Remove ${calls.length} ${noun}: ${calls.join(', ')}`;
  return { rallies: calls.length, calls, text };
}
