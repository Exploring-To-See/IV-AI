/** The referee's scorer (L-12, state machine 6): one device at a time, idempotent events, confirm locks the result. */
import { type DeviceId, type Match, channels } from '../../../contract';
import { describeUndoTo, resultOf } from '../../../lib/scoring';
import { type Ctx, audit, emit, fail, isOnCourt, logOf, matchOf, need, requireCourt } from '../ctx';
import { applyScore, completeMatch, courtState, holderOf, scorerState } from '../domain/play';
import { matchView, refereeConnection, scoreOf } from '../views';

import type { Handlers } from './types';

function hold(ctx: Ctx, match: Match, deviceId: DeviceId): void {
  const held = holderOf(ctx, match.id);
  ctx.db.runtime.scorers[match.id] = { deviceId, at: ctx.at };
  if (held !== deviceId) emit(ctx, channels.match(match.id), { type: 'scorer', matchId: match.id, lockedBy: deviceId });
}
/** The device must hold the scorer, or take it when nobody does; another device holding it is `scorer_locked`. */
function requireScorer(ctx: Ctx, match: Match, deviceId: DeviceId): void {
  const held = holderOf(ctx, match.id);
  if (held !== null && held !== deviceId) fail('scorer_locked', 'Another device is scoring this match', undefined, { matchId: match.id });
  hold(ctx, match, deviceId);
}

export const scoring: Handlers<'scoring'> = {
  getCourt: (input, ctx) => {
    requireCourt(ctx, input.court);
    const court = need(ctx.db.courts.find((c) => c.number === input.court), `court ${input.court}`);
    const { match, next } = courtState(ctx, court.number);
    // A suspended match is still the court's current match: the scorer shows it, stopped (ORG-075).
    const current = match && isOnCourt(match) ? match : null;
    // A match that is called to the court and not started is what comes next.
    const upcoming = match && !current ? match : next;
    return {
      court: court.number,
      refereeName: court.refereeName,
      current: current ? matchView(ctx, current) : null,
      scorer: current ? scorerState(ctx, current) : null,
      next: upcoming ? matchView(ctx, upcoming) : null,
    };
  },

  claim: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    requireCourt(ctx, match.court);
    if (!isOnCourt(match)) fail('invalid_state', 'Only a live match can be scored');
    const held = holderOf(ctx, match.id);
    if (held !== null && held !== input.deviceId) {
      // Only an organiser takes the scorer from a device that holds it; the referee's device is told.
      if (!input.force || ctx.session?.role !== 'organiser') fail('scorer_locked', 'Another device is scoring this match', undefined, { matchId: match.id });
      audit(ctx, 'scorer_takeover', { tournamentId: match.tournamentId, matchId: match.id, before: { deviceId: held }, after: { deviceId: input.deviceId } });
    }
    hold(ctx, match, input.deviceId);
    return scorerState(ctx, match);
  },

  release: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    requireCourt(ctx, match.court);
    if (holderOf(ctx, match.id) === input.deviceId) {
      delete ctx.db.runtime.scorers[match.id];
      emit(ctx, channels.match(match.id), { type: 'scorer', matchId: match.id, lockedBy: null });
    }
    return scorerState(ctx, match);
  },

  describeUndoTo: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    requireCourt(ctx, match.court);
    const log = logOf(ctx.db, match.id);
    // D-E26: any event of the log can be the one to undo to.
    const index = log.findIndex((e) => e.clientId === input.from);
    if (index === -1) fail('not_found', 'There is no such event in this match');
    const { rallies, removed, calls, text } = describeUndoTo(log, index, match.rules, { firstServer: match.firstServer });
    return { removedCount: rallies + (removed === null ? 0 : 1), calls, text };
  },

  submit: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    requireCourt(ctx, match.court);
    if (match.status === 'completed') fail('match_locked', 'The result is confirmed: only an organiser can correct it');
    requireScorer(ctx, match, input.deviceId);
    applyScore(ctx, match, input.events);
    return scorerState(ctx, match);
  },

  confirm: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    requireCourt(ctx, match.court);
    if (match.status === 'completed') return matchView(ctx, match);
    if (match.status === 'suspended') fail('invalid_state', 'Play is suspended: the organiser resumes it first', undefined, { reason: 'suspended' });
    if (match.status !== 'live') fail('invalid_state', 'Only a live match can be confirmed');
    const result = resultOf(scoreOf(ctx.db, match)) ?? fail('invalid_state', 'The match is not over yet');
    requireScorer(ctx, match, input.deviceId);
    completeMatch(ctx, match, result, { action: 'confirm', by: ctx.session?.displayName ?? '' });
    return matchView(ctx, match);
  },

  heartbeat: (input, ctx) => {
    requireCourt(ctx, input.court);
    const { db } = ctx;
    db.presence = [...db.presence.filter((p) => p.court !== input.court), { court: input.court, deviceId: input.deviceId, lastSeenAt: ctx.at, queuedCount: input.queuedCount }];
    for (const lock of Object.values(db.runtime.scorers)) if (lock.deviceId === input.deviceId) lock.at = ctx.at;
    emit(ctx, channels.organiserToday, { type: 'referee', court: input.court, referee: refereeConnection(ctx, input.court) });
    return { done: true };
  },
};
