import { z } from 'zod';

import { InstantSchema } from './common';
import { GameScoreSchema, SideSchema, StandingRowSchema } from './engine-shapes';
import { CategoryIdSchema, CourtNumberSchema, EntryIdSchema, MatchIdSchema, TournamentIdSchema } from './ids';
import { MatchStatusSchema, RoundSchema, SideSourceSchema } from './match';

export const DrawGroupSchema = z.object({ key: z.string().min(1).max(2), entryIds: z.array(EntryIdSchema) });

/** One draw per category (the prototype had one per tournament). Editable while `draft`. */
export const DrawSchema = z.object({
  tournamentId: TournamentIdSchema,
  categoryId: CategoryIdSchema,
  groupCount: z.union([z.literal(1), z.literal(2), z.literal(4)]),
  qualifiersPerGroup: z.union([z.literal(1), z.literal(2), z.literal(4)]),
  groups: z.array(DrawGroupSchema),
  status: z.enum(['draft', 'confirmed']),
  generatedAt: InstantSchema,
  confirmedAt: InstantSchema.nullable(),
});
export type Draw = z.infer<typeof DrawSchema>;

export const DrawViewSchema = DrawSchema.extend({
  /** Display names by entry id, for example "Sen / Mehta". */
  names: z.record(EntryIdSchema, z.string()),
});

export const CategoryRefInputSchema = z.object({ categoryId: CategoryIdSchema });
export const GenerateDrawInputSchema = DrawSchema.pick({ categoryId: true, groupCount: true, qualifiersPerGroup: true });
const CellSchema = z.object({ group: z.string().max(2), index: z.number().int().min(0) });
export const SwapDrawInputSchema = z.object({ categoryId: CategoryIdSchema, a: CellSchema, b: CellSchema });
export const SetKnockoutSideInputSchema = z.object({ matchId: MatchIdSchema, side: SideSchema, entryId: EntryIdSchema });

/** C-15: computed from confirmed results, never stored. */
export const StandingsSchema = z.object({
  tournamentId: TournamentIdSchema,
  categoryId: CategoryIdSchema,
  pointsPerWin: z.number().int(),
  qualifiersPerGroup: z.number().int(),
  groups: z.array(
    z.object({
      key: z.string(),
      isComplete: z.boolean(),
      rows: z.array(StandingRowSchema.extend({ name: z.string() })),
    }),
  ),
});

const BracketSideSchema = z.object({
  entryId: EntryIdSchema.nullable(),
  /** The pair's name once known, otherwise null and `source` says "Winner QF1" or "Runner-up Group A". */
  name: z.string().nullable(),
  source: SideSourceSchema.nullable(),
});
export const BracketSchema = z.object({
  tournamentId: TournamentIdSchema,
  categoryId: CategoryIdSchema,
  matches: z.array(
    z.object({
      matchId: MatchIdSchema,
      round: RoundSchema,
      sides: z.tuple([BracketSideSchema, BracketSideSchema]),
      status: MatchStatusSchema,
      games: z.array(GameScoreSchema),
      winner: SideSchema.nullable(),
      scheduledAt: InstantSchema,
      court: CourtNumberSchema,
    }),
  ),
});
