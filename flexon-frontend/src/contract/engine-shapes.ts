import { z } from 'zod';

import { InstantSchema, PaiseSchema } from './common';

/**
 * shortcut: local stand-ins for the engine-facing schemas that `rules.ts` owns (D-10) and the engine tester is
 * still writing. Part 2 replaces the bodies below with re-exports from `./rules`; every other contract file
 * imports these names from here only, so the swap is this one file.
 */

/** 0 is side A, 1 is side B (as in the prototype). */
export const SideSchema = z.union([z.literal(0), z.literal(1)]);
export type Side = z.infer<typeof SideSchema>;

/** L-10, C-17: rules belong to a category. Doubles default: side-out, to 11, best of 3. Singles: rally, to 15, 1 game. */
export const ScoringRulesSchema = z.object({
  scoring: z.enum(['sideout', 'rally']),
  pointsToWin: z.number().int().min(1).max(99),
  bestOf: z.number().int().min(1).max(5),
  winBy: z.literal(2),
  isDoubles: z.boolean(),
});
export type ScoringRules = z.infer<typeof ScoringRulesSchema>;

/** Points of side A, then side B. */
export const GameScoreSchema = z.tuple([z.number().int().min(0), z.number().int().min(0)]);
export type GameScore = z.infer<typeof GameScoreSchema>;

/** The state of a match after replaying its rally log. */
export const LiveScoreSchema = z.object({
  games: z.array(GameScoreSchema),
  points: GameScoreSchema,
  gamesWon: GameScoreSchema,
  server: SideSchema,
  serverNumber: z.union([z.literal(1), z.literal(2)]),
  isDone: z.boolean(),
  winner: SideSchema.nullable(),
});
export type LiveScore = z.infer<typeof LiveScoreSchema>;

/** One rally of the feed with the state after it. */
export const RallyEventSchema = z.object({
  seq: z.number().int().min(1),
  winner: SideSchema,
  at: InstantSchema,
  points: GameScoreSchema,
  server: SideSchema,
  serverNumber: z.union([z.literal(1), z.literal(2)]),
  note: z.enum(['point', 'second_server', 'side_out', 'side_out_point']).nullable(),
  gameWonBy: SideSchema.nullable(),
  gameNumber: z.number().int().min(1).nullable(),
});
export type RallyEvent = z.infer<typeof RallyEventSchema>;

/** One row of a group table or league table. `competitorId` is an entry id or a team id. */
export const StandingRowSchema = z.object({
  rank: z.number().int().min(1),
  competitorId: z.string(),
  played: z.number().int().min(0),
  won: z.number().int().min(0),
  lost: z.number().int().min(0),
  gameDiff: z.number().int(),
  pointDiff: z.number().int(),
  points: z.number().int().min(0),
  qualifies: z.boolean(),
});
export type StandingRow = z.infer<typeof StandingRowSchema>;

/** L-10: opens 30 minutes before the tie, closes at the start, moves with the tie. */
export const LineupWindowSchema = z.object({
  opensAt: InstantSchema,
  closesAt: InstantSchema,
  state: z.enum(['before', 'open', 'closed']),
});
export type LineupWindow = z.infer<typeof LineupWindowSchema>;

/** C-28: totals for a chosen scope, computed from payments. */
export const MoneySummarySchema = z.object({
  collectedPaise: PaiseSchema,
  gatewayFeesPaise: PaiseSchema,
  refundedPaise: PaiseSchema,
});
export type MoneySummary = z.infer<typeof MoneySummarySchema>;
