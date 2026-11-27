import { z } from 'zod';

import { InstantSchema, LocalDateSchema, LocalTimeSchema, PaiseSchema, SportKeySchema, TimeZoneSchema } from './common';
import { EntryStateSchema } from './entry';
import { RegistrationFormSchema } from './form';
import {
  CategoryIdSchema,
  CourtNumberSchema,
  EntryIdSchema,
  MatchIdSchema,
  MediaIdSchema,
  PlayerIdSchema,
  TeamIdSchema,
  TournamentIdSchema,
} from './ids';
import { GALLERY_MAX, MediaRefSchema } from './media';
import { RoundSchema } from './round';
import {
  EntryOfferSchema,
  EntryPhaseSchema,
  PlacesSchema,
  ScoringRulesSchema,
  TieMatchSpecSchema,
  TournamentProgressSchema,
} from './rules';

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
export type FeeUnit = z.infer<typeof FeeUnitSchema>;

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

/**
 * A category as read methods return it. The one category picker of the tournament page (schedule,
 * standings, bracket) is drawn from this list; `hasDraw` says whether standings and bracket exist yet.
 */
export const CategoryViewSchema = CategorySchema.extend({
  /** Derived from entries by the places engine (C-13). */
  places: PlacesSchema,
  /** What a player is offered right now: enter, join the waitlist, full, not open or closed. */
  offer: EntryOfferSchema,
  hasDraw: z.boolean(),
});
export type CategoryView = z.infer<typeof CategoryViewSchema>;

/** The wizard's choices: 1, 2 or 4 groups; the top 1, 2 or (a league's playoffs) 4 go through. */
export const GroupCountSchema = z.union([z.literal(1), z.literal(2), z.literal(4)]);
export const QualifiersSchema = z.union([z.literal(1), z.literal(2), z.literal(4)]);

export const FormatSchema = z.object({
  stage: StageSchema,
  /** Defaults for a new draw; each category's draw keeps its own numbers. */
  groupCount: GroupCountSchema,
  qualifiersPerGroup: QualifiersSchema,
  matchMinutes: z.number().int().min(10).max(120),
  pointsPerWin: z.number().int().min(1).max(3),
  firstMatchTime: LocalTimeSchema,
  walkoverAfterMinutes: z.number().int().min(0).max(60),
});
export type Format = z.infer<typeof FormatSchema>;

/** One match of a league tie: the engine's spec (`id`, `category`, `players`) plus the name people see. */
export const LeagueTieMatchSchema = TieMatchSpecSchema.extend({ name: z.string().min(1).max(60) });
export type LeagueTieMatch = z.infer<typeof LeagueTieMatchSchema>;

/** C-20: the squad limits are the rule; "Teams of 6 to 10 players" is derived copy. */
export const LeagueSettingsSchema = z.object({
  teamCount: z.number().int().min(2).max(32),
  squadMin: z.number().int().min(1).max(30),
  squadMax: z.number().int().min(1).max(30),
  tieMatches: z.array(LeagueTieMatchSchema).min(1).max(7),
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

/**
 * The stored tournament. Dates are calendar days at the venue; every instant elsewhere is UTC and is shown
 * in `venue.timeZone`. The scoring and standings lines of the Rules tab are derived; `extraRules` is free text.
 */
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
  /** D-25: the photo on tiles, the header and share cards; null shows the court art. */
  coverPhotoId: MediaIdSchema.nullable(),
  /** D-25: venue, courts, past editions and match-day photos, in the organiser's order. */
  galleryIds: z.array(MediaIdSchema).max(GALLERY_MAX),
  publishedAt: InstantSchema.nullable(),
  schedulePublishedAt: InstantSchema.nullable(),
  resultsPublishedAt: InstantSchema.nullable(),
  createdAt: InstantSchema,
  updatedAt: InstantSchema,
});
export type Tournament = z.infer<typeof TournamentSchema>;

/**
 * The one thing the tournament page's action bar shows for the person looking (research 4.4): the way in
 * (fee, places left, closing date) or, once they are in, their entry or their next match.
 */
export const TournamentActionSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('enter'),
    /** `waitlist` when every offered category is full and the tournament runs a waitlist. */
    offer: z.enum(['enter', 'waitlist']),
    /** The lowest fee among the offered categories. */
    feeFromPaise: PaiseSchema,
    feeUnit: FeeUnitSchema,
    placesLeft: z.number().int().min(0),
    closesAt: InstantSchema,
  }),
  z.object({ kind: z.literal('not_open'), opensAt: InstantSchema }),
  z.object({
    kind: z.literal('your_next_match'),
    matchId: MatchIdSchema,
    round: RoundSchema,
    scheduledAt: InstantSchema,
    court: CourtNumberSchema,
    opponentNames: z.array(z.string()),
  }),
  /** Entered, with no match to play yet (or none left). */
  z.object({ kind: z.literal('your_entry'), entryId: EntryIdSchema, status: EntryStateSchema }),
  z.object({ kind: z.literal('none') }),
]);
export type TournamentAction = z.infer<typeof TournamentActionSchema>;

/**
 * The registration link (D-25) as paths: the web app puts its own origin in front. The QR code and the
 * share sheet are drawn by the web app from `entry`.
 */
export const TournamentLinksSchema = z.object({
  /** The public tournament page, with Enter. */
  page: z.string().regex(/^\/play\/t\/[^/]+$/),
  /** Straight into the five-step entry for this tournament. */
  entry: z.string().regex(/^\/play\/enter\/[^/]+$/),
});
/** What the share message is made of; the sentence itself lives in `src/copy`, with the link from `links.entry`. */
export const TournamentShareSchema = z.object({
  name: z.string(),
  startsOn: LocalDateSchema,
  endsOn: LocalDateSchema,
  venueName: z.string(),
  /** The lowest fee among the offered categories; null when none is offered. */
  feeFromPaise: PaiseSchema.nullable(),
  feeUnit: FeeUnitSchema.nullable(),
});

/** What read methods return: the stored tournament plus everything that is derived (C-13, C-17, C-36). */
export const TournamentViewSchema = TournamentSchema.omit({ coverPhotoId: true, galleryIds: true }).extend({
  coverPhoto: MediaRefSchema.nullable(),
  gallery: z.array(MediaRefSchema).max(GALLERY_MAX),
  links: TournamentLinksSchema,
  share: TournamentShareSchema,
  categories: z.array(CategoryViewSchema),
  /** The whole tournament: the sum of its categories. */
  places: PlacesSchema,
  /** C-36: one entry state for every view. */
  entryPhase: EntryPhaseSchema,
  entriesOpenAt: InstantSchema,
  entriesCloseAt: InstantSchema,
  disciplines: z.array(TournamentTypeSchema),
  day: z.object({ number: z.number().int().min(1), of: z.number().int().min(1) }).nullable(),
  /** The six organiser steps, from the entries engine. */
  progress: TournamentProgressSchema,
  liveMatchCount: z.number().int().min(0),
  isFollowed: z.boolean(),
  action: TournamentActionSchema,
});
export type TournamentView = z.infer<typeof TournamentViewSchema>;

export const TournamentFilterSchema = z.object({
  status: TournamentStatusSchema.optional(),
  type: TournamentTypeSchema.optional(),
  /** Only tournaments whose entries are open now. */
  isOpenForEntry: z.boolean().optional(),
});

/** A category as the wizard sends it; rules default from the discipline (C-18) when left out. */
export const CategoryDraftSchema = CategorySchema.omit({ id: true, tournamentId: true }).partial({
  rules: true,
  isOffered: true,
});
export type CategoryDraft = z.infer<typeof CategoryDraftSchema>;

/**
 * The six wizard steps in one payload; publishing creates the tournament with entries per the form's dates.
 * `clientId` is made once when the wizard opens: publishing the same draft twice gives one tournament.
 */
export const TournamentDraftSchema = z.object({
  clientId: z.string().min(8).max(80),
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
  /** D-25: photos uploaded in the wizard with the draft's `clientId` as their owner. */
  coverPhotoId: TournamentSchema.shape.coverPhotoId.optional(),
  galleryIds: TournamentSchema.shape.galleryIds.optional(),
});
export type TournamentDraft = z.infer<typeof TournamentDraftSchema>;

/**
 * Partial update of the details and format after publishing. Photos are free at any time, also after the
 * event (records): `coverPhotoId` sets or (null) removes the cover; `galleryIds` is the whole gallery in order,
 * so adding, reordering and removing are one call.
 */
export const TournamentPatchSchema = z.object({
  tournamentId: TournamentIdSchema,
  patch: TournamentDraftSchema.omit({ clientId: true, type: true, categories: true, form: true })
    .extend({ extraRules: TournamentSchema.shape.extraRules })
    .partial(),
});

/** Replaces the category list: an item with `id` updates that category, one without adds a category. */
export const SaveCategoriesInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  categories: z.array(CategoryDraftSchema.extend({ id: CategoryIdSchema.optional() })).min(1),
});
export const UpdateFormInputSchema = z.object({ tournamentId: TournamentIdSchema, form: RegistrationFormSchema });
/** Reopening after the closing date has passed needs a new one (`closesAt`); otherwise leave it out. */
export const SetEntriesClosedInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  isClosed: z.boolean(),
  closesAt: InstantSchema.optional(),
});
export const CancelTournamentInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  reason: z.string().min(3).max(200),
});
export const TournamentRefInputSchema = z.object({ tournamentId: TournamentIdSchema });
export const CategoryRefInputSchema = z.object({ categoryId: CategoryIdSchema });

export const FormatCountSchema = z.object({ type: TournamentTypeSchema, tournamentCount: z.number().int().min(0) });
