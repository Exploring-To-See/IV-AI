import { z } from 'zod';

import { InstantSchema, LocalDateSchema, UrlSchema } from './common';
import { GameScoreSchema, LiveScoreSchema, ScoringRulesSchema, SideSchema } from './engine-shapes';
import {
  CategoryIdSchema,
  ClientIdSchema,
  CourtNumberSchema,
  EntryIdSchema,
  MatchIdSchema,
  PlayerIdSchema,
  TieIdSchema,
  TournamentIdSchema,
  UserIdSchema,
} from './ids';
import { PlayerRefSchema } from './player';

/** Shown as "Scheduled", "Live, scoring open", "Completed, locked". */
export const MatchStatusSchema = z.enum(['scheduled', 'live', 'completed']);
export type MatchStatus = z.infer<typeof MatchStatusSchema>;

export const RoundSchema = z.object({
  kind: z.enum(['group', 'quarter_final', 'semi_final', 'final', 'tie']),
  /** Group letter for group matches. */
  group: z.string().max(2).nullable(),
  /** 1-based number inside the round: quarter-final 3, semi-final 1. */
  number: z.number().int().min(1).nullable(),
});
export type Round = z.infer<typeof RoundSchema>;

/** Where a knockout side comes from before it is known. */
export const SideSourceSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('group_rank'), group: z.string().max(2), rank: z.number().int().min(1) }),
  z.object({ kind: z.literal('winner_of'), matchId: MatchIdSchema }),
]);
export type SideSource = z.infer<typeof SideSourceSchema>;

/**
 * One side of a match. `entryId` is null until the side is decided (then `source` says how it will be).
 * `playerIds` are the people on court: the entry's players, or the lineup pick of a league tie from its start.
 */
export const MatchSideSchema = z.object({
  entryId: EntryIdSchema.nullable(),
  playerIds: z.array(PlayerIdSchema).max(2),
  source: SideSourceSchema.nullable(),
});
export type MatchSide = z.infer<typeof MatchSideSchema>;

const SlotSchema = z.object({ scheduledAt: InstantSchema, court: CourtNumberSchema });

/** C-27: a walkover is a flag; games are straight games to the category's target at nil. */
export const MatchResultSchema = z.object({
  winner: SideSchema,
  games: z.array(GameScoreSchema).min(1),
  isWalkover: z.boolean(),
  walkoverReason: z.string().max(200).nullable(),
  confirmedAt: InstantSchema,
  confirmedBy: z.string().max(80),
});
export type MatchResult = z.infer<typeof MatchResultSchema>;

/** L-12: only organisers correct a result; every correction is kept. */
export const CorrectionSchema = z.object({
  at: InstantSchema,
  by: UserIdSchema,
  byName: z.string(),
  reason: z.string().min(3).max(200),
  before: MatchResultSchema.pick({ winner: true, games: true }),
  after: MatchResultSchema.pick({ winner: true, games: true }),
});

export const TimeoutSchema = z.object({ side: SideSchema, at: InstantSchema, seconds: z.number().int().min(1) });

/** The stored match. The score is not stored: it is the replay of the rally log (see `LiveScore`). */
export const MatchSchema = z.object({
  id: MatchIdSchema,
  tournamentId: TournamentIdSchema,
  categoryId: CategoryIdSchema,
  /** League tie matches only. */
  tieId: TieIdSchema.nullable(),
  tieMatchKey: z.string().max(40).nullable(),
  round: RoundSchema,
  /** English label of `round`, for example "Quarter-final 3" or "Group B". */
  roundLabel: z.string().min(1).max(60),
  court: CourtNumberSchema,
  scheduledAt: InstantSchema,
  status: MatchStatusSchema,
  sides: z.tuple([MatchSideSchema, MatchSideSchema]),
  rules: ScoringRulesSchema,
  firstServer: SideSchema,
  startedAt: InstantSchema.nullable(),
  completedAt: InstantSchema.nullable(),
  result: MatchResultSchema.nullable(),
  movedFrom: SlotSchema.extend({ movedAt: InstantSchema }).nullable(),
  timeouts: z.array(TimeoutSchema),
  corrections: z.array(CorrectionSchema),
  /** Sequence number of the last accepted score event; the next one must be `lastSeq + 1`. */
  lastSeq: z.number().int().min(0),
});
export type Match = z.infer<typeof MatchSchema>;

export const MatchViewSchema = MatchSchema.extend({
  tournamentName: z.string(),
  categoryName: z.string(),
  players: z.tuple([z.array(PlayerRefSchema), z.array(PlayerRefSchema)]),
  /** League tie matches: the two team names. */
  teamNames: z.tuple([z.string(), z.string()]).nullable(),
  score: LiveScoreSchema,
  refereeName: z.string().nullable(),
  streamUrl: UrlSchema.nullable(),
  /** C-27: true once the scheduled start is `walkoverAfterMinutes` in the past and the match has not started. */
  isWalkoverAvailable: z.boolean(),
  isFollowed: z.boolean(),
});
export type MatchView = z.infer<typeof MatchViewSchema>;

export const MatchFilterSchema = z.object({
  tournamentId: TournamentIdSchema.optional(),
  categoryId: CategoryIdSchema.optional(),
  status: MatchStatusSchema.optional(),
  court: CourtNumberSchema.optional(),
  playerId: PlayerIdSchema.optional(),
  tieId: TieIdSchema.optional(),
  /** A day at the venue. */
  day: LocalDateSchema.optional(),
});

/** One stored rally (proposal §10: each rally is stored on its own). `seq` is the score event that made it. */
export const RallyLogEntrySchema = z.object({
  seq: z.number().int().min(1),
  winner: SideSchema,
  at: InstantSchema,
  clientId: ClientIdSchema,
});
export type RallyLogEntry = z.infer<typeof RallyLogEntrySchema>;

/**
 * One tap on the scorer. Events of a match are numbered 1, 2, 3 ... by the scoring device; an undo and a
 * timeout take a number too, so a replayed offline queue applies exactly once and in order.
 */
export const ScoreEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('rally'), seq: z.number().int().min(1), at: InstantSchema, winner: SideSchema }),
  z.object({ type: z.literal('undo'), seq: z.number().int().min(1), at: InstantSchema }),
  z.object({ type: z.literal('timeout'), seq: z.number().int().min(1), at: InstantSchema, side: SideSchema }),
]);
export type ScoreEvent = z.infer<typeof ScoreEventSchema>;

/**
 * Idempotency key of an event: (`matchId`, `clientId`, `seq`). Sending the same event again is a no-op;
 * the same key with a different body is `idempotency_mismatch`; a skipped number is `sequence_gap`.
 */
export const SubmitScoreInputSchema = z.object({
  matchId: MatchIdSchema,
  clientId: ClientIdSchema,
  events: z.array(ScoreEventSchema).min(1).max(200),
});
export type SubmitScoreInput = z.infer<typeof SubmitScoreInputSchema>;

export const ScorerStateSchema = z.object({
  matchId: MatchIdSchema,
  status: MatchStatusSchema,
  lastSeq: z.number().int().min(0),
  /** The one device that may score this match; null when nobody holds it. */
  lockedBy: ClientIdSchema.nullable(),
  score: LiveScoreSchema,
  timeouts: z.array(TimeoutSchema),
});
export type ScorerState = z.infer<typeof ScorerStateSchema>;

const PairSchema = z.tuple([z.number().int().min(0), z.number().int().min(0)]);
export const MatchStatsSchema = z.object({
  ralliesWon: PairSchema,
  pointsWonOnServe: PairSchema,
  longestRun: PairSchema,
  timeouts: PairSchema,
  durationSeconds: z.number().int().min(0).nullable(),
});

export const StartMatchInputSchema = z.object({ matchId: MatchIdSchema, firstServer: SideSchema });
export const ScorerInputSchema = z.object({ matchId: MatchIdSchema, clientId: ClientIdSchema });
export const MoveMatchInputSchema = z.object({
  matchId: MatchIdSchema,
  scheduledAt: InstantSchema,
  court: CourtNumberSchema,
  reason: z.string().max(200).optional(),
});
export const WalkoverInputSchema = z.object({
  matchId: MatchIdSchema,
  winner: SideSchema,
  reason: z.string().min(3).max(200),
});
export const CorrectResultInputSchema = z.object({
  matchId: MatchIdSchema,
  games: z.array(GameScoreSchema).min(1).max(5),
  reason: z.string().min(3).max(200),
});
