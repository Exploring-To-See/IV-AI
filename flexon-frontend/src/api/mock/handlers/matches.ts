/** Matches as everyone reads them, and the organiser's match control (state machine 2). */
import { channels } from '../../../contract';
import { replay, resultFromGames, stats, walkoverResult } from '../../../lib/scoring';
import { walkoverState } from '../../../lib/window';
import { audit, emit, fail, includesText, logOf, matchOf, page, requireCourt, tournamentOf } from '../ctx';
import { completeMatch, correctMatch, emitCourt, moveMatch, previewMove, startMatch } from '../domain/play';
import { venueDate } from '../time';
import { byLiveThenTime, isMatchFollowed, matchView } from '../views';

import type { Handlers } from './types';

export const matches: Handlers<'matches'> = {
  list: (input, ctx) => {
    const { db } = ctx;
    const zoneOf = (tournamentId: string) => db.tournaments.find((t) => t.id === tournamentId)?.venue.timeZone ?? db.anchor.timeZone;
    const found = db.matches
      .filter((m) => (input.tournamentId === undefined || m.tournamentId === input.tournamentId) && (input.categoryId === undefined || m.categoryId === input.categoryId))
      .filter((m) => (input.status === undefined || m.status === input.status) && (input.court === undefined || m.court === input.court) && (input.tieId === undefined || m.tieId === input.tieId))
      .filter((m) => input.playerId === undefined || m.sides.some((s) => s.playerIds.includes(input.playerId as (typeof s.playerIds)[number])))
      .filter((m) => input.day === undefined || venueDate(m.scheduledAt, zoneOf(m.tournamentId)) === input.day)
      .filter((m) => input.isFollowed === undefined || isMatchFollowed(ctx, m) === input.isFollowed)
      .sort(byLiveThenTime);
    // The text filter reads names, so it runs on the views.
    const views = (input.query ? found.map((m) => matchView(ctx, m)).filter((v) => includesText(`${v.sideNames.join(' ')} ${v.teams?.map((t) => t.name).join(' ') ?? ''} ${v.id}`, input.query)) : null);
    if (views) return page(views, input);
    const { items, ...rest } = page(found, input);
    return { items: items.map((m) => matchView(ctx, m)), ...rest };
  },

  get: (input, ctx) => matchView(ctx, matchOf(ctx.db, input.matchId)),

  getFeed: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    const log = logOf(ctx.db, match.id);
    const { states } = replay(log, match.rules, { firstServer: match.firstServer });
    const feed = log.flatMap((event, i) => {
      const state = states[i];
      return state ? [{ event, state }] : [];
    });
    return page(feed.reverse(), input);
  },

  getStats: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    const log = logOf(ctx.db, match.id);
    const taken = log.filter((e) => e.type === 'timeout');
    const end = match.completedAt ? Date.parse(match.completedAt) : ctx.now;
    return {
      ...stats(log, match.rules, { firstServer: match.firstServer }),
      timeoutsTaken: [taken.filter((e) => e.side === 0).length, taken.filter((e) => e.side === 1).length],
      durationSeconds: match.startedAt ? Math.max(0, Math.round((end - Date.parse(match.startedAt)) / 1000)) : null,
    };
  },

  listCourts: (_input, ctx) => ctx.db.courts.map(({ number, streamUrl }) => ({ number, streamUrl })),

  call: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    if (match.status !== 'scheduled') fail('invalid_state', 'Only a scheduled match can be called');
    if (match.calledAt === null) {
      match.calledAt = ctx.at;
      audit(ctx, 'match_call', { tournamentId: match.tournamentId, matchId: match.id, after: { court: match.court } });
      emitCourt(ctx, match.court);
    }
    return matchView(ctx, match);
  },

  start: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    requireCourt(ctx, input.court ?? match.court);
    startMatch(ctx, match, input.firstServer, input.court);
    return matchView(ctx, match);
  },

  move: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    moveMatch(ctx, match, { scheduledAt: input.scheduledAt, court: input.court }, input.reason);
    return matchView(ctx, match);
  },

  previewMove: (input, ctx) => previewMove(ctx, matchOf(ctx.db, input.matchId), { scheduledAt: input.scheduledAt, court: input.court }),

  awardWalkover: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    if (match.status === 'completed') fail('match_locked', 'This match is already completed');
    if (match.sides.some((side) => side.entryId === null)) fail('invalid_state', 'A side of this match is not decided yet');
    if (match.status === 'scheduled') {
      // C-27: available 10 minutes after the call (or the scheduled start), and never awarded by the clock.
      const afterMinutes = tournamentOf(ctx.db, match.tournamentId).format.walkoverAfterMinutes;
      const walkover = walkoverState(ctx.at, match.calledAt ?? match.scheduledAt, { afterMinutes });
      if (!walkover.eligible) fail('invalid_state', 'A walkover is not available yet', undefined, { eligibleAt: walkover.eligibleAt });
    }
    completeMatch(ctx, match, walkoverResult(input.winner, match.rules), { action: 'walkover', by: ctx.session?.displayName ?? '', reason: input.reason });
    return matchView(ctx, match);
  },

  correctResult: (input, ctx) => {
    const match = matchOf(ctx.db, input.matchId);
    if (match.status !== 'completed') fail('invalid_state', 'Only a completed match can be corrected');
    // D-E12: only scores a game can end on under the category's rules, ending exactly when the match is won.
    const check = resultFromGames(input.games, match.rules);
    if (!check.ok) fail('validation', 'These game scores are not a result the rules allow', 'games', { reason: check.code, ...(check.game === null ? {} : { game: check.game }) });
    correctMatch(ctx, match, check.result, input.reason);
    emit(ctx, channels.organiserToday, { type: 'board' });
    return matchView(ctx, match);
  },
};
