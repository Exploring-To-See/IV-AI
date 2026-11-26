import { z } from 'zod';

import { InstantSchema, LocalDateSchema, LocalTimeSchema, PaiseSchema, SportKeySchema, TimeZoneSchema } from './common';
import { ScoringRulesSchema } from './engine-shapes';
import { RegistrationFormSchema } from './form';
import { CategoryIdSchema, EntryIdSchema, PlayerIdSchema, TeamIdSchema, TournamentIdSchema } from './ids';

export const TournamentStatusSchema = z.enum(['upcoming', 'live', 'completed', 'cancelled']);
export type TournamentStatus = z.infer<typeof TournamentStatusSchema>;
export const TournamentTypeSchema = z.enum(['singles', 'doubles', 'league']);
export type TournamentType = z.infer<typeof TournamentTypeSchema>;
/** C-19: `rr_playoffs` is "Round robin, then playoffs" for leagues. */
export const StageSchema = z.enum(['rr', 'ko', 'groups', 'rr_playoffs']);
export type Stage = z.infer<typeof StageSchema>;
export const DisciplineSchema = z.enum(['singles', 'doubles', 'mixed', 'team']);
export type Discipline = z.infer<typeof DisciplineSchema>;
/** Who may enter: `mixed` pairs are one man and one woman (C-16). */
export const EligibilitySchema = z.enum(['men', 'women', 'mixed', 'open']);
export type Eligibility = z.infer<typeof EligibilitySchema>;
export const FeeUnitSchema = z.enum(['player', 'pair', 'team']);

/** C-17: every category carries its own scoring rules. Counts are never stored here (C-13). */
export const CategorySchema = z.object({
  id: CategoryIdSchema,
  tournamentId: TournamentIdSchema,
  name: z.string().min(1).max(80),
  discipline: DisciplineSchema,
  eligibility: EligibilitySchema,
  maxEntries: z.number().int().min(1).max(512),
  feePaise: PaiseSchema,
  feeUnit: FeeUnitSchema,
  isOffered: z.boolean(),
  rules: ScoringRulesSchema,
});
export type Category = z.infer<typeof CategorySchema>;

/** Derived from entries: taken places, people waiting, places left. */
export const PlacesSchema = z.object({
  taken: z.number().int().min(0),
  total: z.number().int().min(0),
  left: z.number().int().min(0),
  waitlisted: z.number().int().min(0),
});
export type Places = z.infer<typeof PlacesSchema>;

export const FormatSchema = z.object({
  stage: StageSchema,
  groupCount: z.union([z.literal(1), z.literal(2), z.literal(4)]),
  qualifiersPerGroup: z.union([z.literal(1), z.literal(2), z.literal(4)]),
  matchMinutes: z.number().int().min(10).max(120),
  pointsPerWin: z.number().int().min(1).max(3),
  firstMatchTime: LocalTimeSchema,
  walkoverAfterMinutes: z.number().int().min(0).max(60),
});
export type Format = z.infer<typeof FormatSchema>;

/** One match of a league tie, for example men's doubles. `key` is stable and names the lineup pick. */
export const TieMatchSpecSchema = z.object({
  key: z.string().min(1).max(40),
  name: z.string().min(1).max(60),
  discipline: z.enum(['singles', 'doubles', 'mixed']),
  eligibility: EligibilitySchema,
});
export type TieMatchSpec = z.infer<typeof TieMatchSpecSchema>;

/** C-20: the squad limits are the rule; "Teams of 6 to 10 players" is derived copy. */
export const LeagueSettingsSchema = z.object({
  teamCount: z.number().int().min(2).max(32),
  squadMin: z.number().int().min(1).max(30),
  squadMax: z.number().int().min(1).max(30),
  tieMatches: z.array(TieMatchSpecSchema).min(1).max(7),
  lineupWindowMinutes: z.number().int().min(5).max(240),
  playoffTeamCount: z.number().int().min(0).max(8),
});
export type LeagueSettings = z.infer<typeof LeagueSettingsSchema>;

export const ChampionSchema = z.object({
  categoryId: CategoryIdSchema,
  entryId: EntryIdSchema,
  playerIds: z.array(PlayerIdSchema),
  teamId: TeamIdSchema.nullable(),
});
export type Champion = z.infer<typeof ChampionSchema>;

/** The stored tournament. Scoring and standings lines of the Rules tab are derived; `extraRules` is free text. */
export const TournamentSchema = z.object({
  id: TournamentIdSchema,
  name: z.string().min(1).max(80),
  sport: SportKeySchema,
  type: TournamentTypeSchema,
  status: TournamentStatusSchema,
  venue: z.object({ name: z.string().min(1).max(120), timeZone: TimeZoneSchema }),
  courtCount: z.number().int().min(1).max(24),
  startsOn: LocalDateSchema,
  endsOn: LocalDateSchema,
  format: FormatSchema,
  league: LeagueSettingsSchema.nullable(),
  categories: z.array(CategorySchema),
  extraRules: z.array(z.object({ label: z.string().max(40), text: z.string().max(200) })),
  champions: z.array(ChampionSchema),
  publishedAt: InstantSchema.nullable(),
  schedulePublishedAt: InstantSchema.nullable(),
  resultsPublishedAt: InstantSchema.nullable(),
  createdAt: InstantSchema,
  updatedAt: InstantSchema,
});
export type Tournament = z.infer<typeof TournamentSchema>;

/** C-36: one entry state for every view. */
export const EntryStateSchema = z.enum(['not_open', 'open', 'closed']);

/**
 * What read methods return: the stored tournament plus everything that is derived (C-13, C-17, C-36).
 * `progressStep` is the number of the six organiser steps that are done (0 to 6).
 */
export const TournamentViewSchema = TournamentSchema.extend({
  categories: z.array(CategorySchema.extend({ places: PlacesSchema })),
  places: PlacesSchema,
  entryState: EntryStateSchema,
  entriesCloseAt: InstantSchema,
  disciplines: z.array(TournamentTypeSchema),
  day: z.object({ number: z.number().int().min(1), of: z.number().int().min(1) }).nullable(),
  progressStep: z.number().int().min(0).max(6),
  liveMatchCount: z.number().int().min(0),
  isFollowed: z.boolean(),
});
export type TournamentView = z.infer<typeof TournamentViewSchema>;

export const TournamentFilterSchema = z.object({
  status: TournamentStatusSchema.optional(),
  type: TournamentTypeSchema.optional(),
});

/** A category as the wizard sends it; rules default from the discipline (C-18) when left out. */
export const CategoryDraftSchema = CategorySchema.omit({ id: true, tournamentId: true }).partial({
  rules: true,
  isOffered: true,
});
export type CategoryDraft = z.infer<typeof CategoryDraftSchema>;

/** The six wizard steps in one payload; publishing creates the tournament with entries per the form's dates. */
export const TournamentDraftSchema = z.object({
  name: z.string().min(1).max(80),
  type: TournamentTypeSchema,
  startsOn: LocalDateSchema,
  endsOn: LocalDateSchema,
  venueName: z.string().min(1).max(120),
  courtCount: z.number().int().min(1).max(24),
  format: FormatSchema,
  league: LeagueSettingsSchema.nullable(),
  categories: z.array(CategoryDraftSchema).min(1),
  form: RegistrationFormSchema,
});
export type TournamentDraft = z.infer<typeof TournamentDraftSchema>;

/** Partial update of the details and format after publishing. */
export const TournamentPatchSchema = z.object({
  tournamentId: TournamentIdSchema,
  patch: TournamentDraftSchema.omit({ type: true, categories: true, form: true })
    .extend({ extraRules: TournamentSchema.shape.extraRules })
    .partial(),
});

export const FormatCountSchema = z.object({ type: TournamentTypeSchema, tournamentCount: z.number().int().min(0) });
