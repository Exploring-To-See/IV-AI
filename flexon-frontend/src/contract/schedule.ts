import { z } from 'zod';

import { InstantSchema, LocalDateSchema, LocalTimeSchema } from './common';
import { CourtSchema } from './court';
import { CategoryIdSchema, CourtNumberSchema, TournamentIdSchema } from './ids';
import { MatchSideSchema, MatchViewSchema, RoundSchema } from './match';

/** A warning on a proposed slot: the court or a player is busy, or a player has no rest before it. */
export const ClashSchema = z.object({ kind: z.enum(['court', 'player', 'rest']), withKey: z.string() });

/** One match of a schedule that is not published yet. `key` is stable while the draft lives. */
export const DraftSlotSchema = z.object({
  key: z.string(),
  categoryId: CategoryIdSchema,
  round: RoundSchema,
  roundLabel: z.string(),
  sides: z.tuple([MatchSideSchema, MatchSideSchema]),
  sideNames: z.tuple([z.string(), z.string()]),
  court: CourtNumberSchema,
  startsAt: InstantSchema,
  clashes: z.array(ClashSchema),
});

/** Publishing turns every slot into a match and alerts followers. */
export const ScheduleDraftSchema = z.object({
  tournamentId: TournamentIdSchema,
  status: z.enum(['draft', 'published']),
  firstMatchTime: LocalTimeSchema,
  matchMinutes: z.number().int(),
  matchCount: z.number().int().min(0),
  roundCount: z.number().int().min(0),
  slots: z.array(DraftSlotSchema),
});

export const BuildScheduleInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  firstMatchTime: LocalTimeSchema,
  matchMinutes: z.number().int().min(10).max(120),
});
export const MoveSlotInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  key: z.string(),
  startsAt: InstantSchema,
  court: CourtNumberSchema,
});

/** One court card: the live match, else the next one; both null shows "Free". */
export const CourtBoardSchema = z.object({
  court: CourtNumberSchema,
  live: MatchViewSchema.nullable(),
  next: MatchViewSchema.nullable(),
});

/** The organiser's Today view in one read. Every tile is counted from matches. */
export const TodayBoardSchema = z.object({
  date: LocalDateSchema,
  playedCount: z.number().int().min(0),
  matchCount: z.number().int().min(0),
  onCourtCount: z.number().int().min(0),
  courtCount: z.number().int().min(0),
  nextStartAt: InstantSchema.nullable(),
  lateCount: z.number().int().min(0),
  courts: z.array(CourtBoardSchema.extend({ refereeName: CourtSchema.shape.refereeName, hasStream: z.boolean() })),
  later: z.array(MatchViewSchema),
});
