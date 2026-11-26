/**
 * Engine-facing contract (D-10): everything the pure engines in `src/lib` take
 * and return. Zod schemas are the source of truth; types are inferred.
 *
 * Conventions:
 * - Sides are numbers as in the prototype: 0 is side A, 1 is side B.
 * - Instants are ISO-8601 strings with an offset ("2026-10-24T09:30:00.000Z").
 *   Engines never read the clock: "now" is always an argument.
 * - Money is integer paise.
 * - Pairs are `[sideA, sideB]`.
 */
import { z } from 'zod';

// ---------- shared ----------

export const SideSchema = z.union([z.literal(0), z.literal(1)]);
export type Side = z.infer<typeof SideSchema>;

export const IsoDateTimeSchema = z.iso.datetime({ offset: true });
export type IsoDateTime = z.infer<typeof IsoDateTimeSchema>;

const count = z.number().int().min(0);

export const PairSchema = z.tuple([count, count]);
/** `[side A, side B]`. */
export type Pair = z.infer<typeof PairSchema>;

// ---------- scoring ----------

export const ScoringTypeSchema = z.enum(['sideout', 'rally']);
export type ScoringType = z.infer<typeof ScoringTypeSchema>;

export const MatchFormatSchema = z.enum(['singles', 'doubles']);
export type MatchFormat = z.infer<typeof MatchFormatSchema>;

/** Rules of one match. They belong to the category (C-17), with L-10 defaults. */
export const ScoringRulesSchema = z.object({
  scoring: ScoringTypeSchema,
  /** Points to win a game: 11, 15 or 21 in the wizard; any positive number works. */
  target: z.number().int().min(1),
  /** Lead needed to win a game (L-10: every game is won by 2). */
  winBy: z.number().int().min(1).default(2),
  /** Best of N games: 1 or 3 in the wizard; any odd number works. */
  bestOf: z
    .number()
    .int()
    .min(1)
    .refine((n) => n % 2 === 1, { message: 'bestOf must be odd' }),
  format: MatchFormatSchema,
  /** Timeouts each side may take in one game (audit question 12: two). */
  timeoutsPerGame: count.default(2),
  /** Length of a timeout in seconds (audit question 12: 60). */
  timeoutSeconds: count.default(60),
});
export type ScoringRules = z.infer<typeof ScoringRulesSchema>;
export type ScoringRulesInput = z.input<typeof ScoringRulesSchema>;

const eventBase = {
  /** Made on the scoring device; the same event sent twice has the same id. */
  clientId: z.string().min(1),
  /** Order of the event in its match, set by the scoring device. */
  seq: count,
  at: IsoDateTimeSchema,
};

export const RallyEventSchema = z.object({
  type: z.literal('rally'),
  /** The side that won the rally. */
  winner: SideSchema,
  ...eventBase,
});
export type RallyEvent = z.infer<typeof RallyEventSchema>;

export const TimeoutEventSchema = z.object({
  type: z.literal('timeout'),
  /** The side that called the timeout. */
  side: SideSchema,
  ...eventBase,
});
export type TimeoutEvent = z.infer<typeof TimeoutEventSchema>;

/** One entry of a match's log. The log is the only thing stored while a match is live. */
export const MatchEventSchema = z.discriminatedUnion('type', [RallyEventSchema, TimeoutEventSchema]);
export type MatchEvent = z.infer<typeof MatchEventSchema>;

export const ReplayOptionsSchema = z.object({
  /** Side that serves first in game 1 (audit question 13). Default side A. */
  firstServer: SideSchema.optional(),
});
export type ReplayOptions = z.infer<typeof ReplayOptionsSchema>;

/**
 * What the last event did.
 * - `point`: the serving side won the rally and scored.
 * - `second_server`: side-out doubles, server 1 lost the rally; server 2 serves.
 * - `side_out`: the serve passed to the other side, no point.
 * - `side_out_point`: rally scoring, the receiver won: a point and the serve.
 * - `timeout`: a timeout was logged. `timeout_refused`: none were left.
 * - `ignored`: the match was already over.
 */
export const EventNoteSchema = z.enum([
  'point',
  'second_server',
  'side_out',
  'side_out_point',
  'timeout',
  'timeout_refused',
  'ignored',
]);
export type EventNote = z.infer<typeof EventNoteSchema>;

export const GameEndSchema = z.object({
  /** 1-based number of the game that ended. */
  number: z.number().int().min(1),
  score: PairSchema,
  winner: SideSchema,
});
export type GameEnd = z.infer<typeof GameEndSchema>;

export const TimeoutRecordSchema = z.object({
  side: SideSchema,
  at: IsoDateTimeSchema,
  /** 1-based number of the game it was taken in. */
  game: z.number().int().min(1),
  seconds: count,
});
export type TimeoutRecord = z.infer<typeof TimeoutRecordSchema>;

/** The whole state of a match after some events. Derived by `replay`, never stored. */
export const MatchStateSchema = z.object({
  /** Points in the current game. After the match ends this keeps the last game's score. */
  points: PairSchema,
  gamesWon: PairSchema,
  /** Scores of the finished games, in order. */
  games: z.array(PairSchema),
  /** 1-based number of the game in progress (the last game once the match is over). */
  gameNumber: z.number().int().min(1),
  server: SideSchema,
  /** 1 or 2. Only meaningful under side-out scoring in doubles. */
  serverNumber: z.union([z.literal(1), z.literal(2)]),
  /**
   * The court the next serve comes from. Singles and rally scoring: right on an
   * even server score, left on an odd one. Side-out doubles: right after a
   * side-out, swapping on each point; the second server serves from the other side.
   */
  serviceCourt: z.enum(['right', 'left']),
  /** The call after the last event: "6–6–2", "7–4", or "Final". */
  call: z.string(),
  /** Side-outs won by each side: times it took the serve from the other side. */
  sideOuts: PairSchema,
  /** True when the last event ended a game. */
  gameOver: z.boolean(),
  /** The game the last event ended, or null. */
  gameEnded: GameEndSchema.nullable(),
  matchOver: z.boolean(),
  winner: SideSchema.nullable(),
  /** Every timeout that was allowed, in order. */
  timeouts: z.array(TimeoutRecordSchema),
  /** Timeouts each side still has in the current game. */
  timeoutsLeft: PairSchema,
  /** Rallies that counted so far (rallies after the end of the match do not). */
  counted: count,
  /** What the last event did; null before the first event. */
  note: EventNoteSchema.nullable(),
});
export type MatchState = z.infer<typeof MatchStateSchema>;

export const ReplayResultSchema = z.object({
  initial: MatchStateSchema,
  /** `states[i]` is the state after `events[i]`. */
  states: z.array(MatchStateSchema),
  final: MatchStateSchema,
});
export type ReplayResult = z.infer<typeof ReplayResultSchema>;

/** The result of a finished match: what "Confirm result" stores (L-12). */
export const MatchResultSchema = z.object({
  winner: SideSchema,
  games: z.array(PairSchema),
  gamesWon: PairSchema,
  /** True when the match was awarded without play (C-27). */
  walkover: z.boolean().default(false),
});
export type MatchResult = z.infer<typeof MatchResultSchema>;

export const MatchStatsSchema = z.object({
  ralliesWon: PairSchema,
  /** Points scored across all games. */
  points: PairSchema,
  /** Points won while serving, game-winning points included. */
  pointsOnServe: PairSchema,
  /** Longest streak of rallies won in a row, across game boundaries. */
  longestRun: PairSchema,
  sideOuts: PairSchema,
});
export type MatchStats = z.infer<typeof MatchStatsSchema>;

// ---------- standings ----------

/** A finished match between two entries (pairs, players or teams). */
export const StandingsMatchSchema = z.object({
  id: z.string().min(1),
  /** Entry ids of side A and side B. */
  sides: z.tuple([z.string().min(1), z.string().min(1)]),
  result: MatchResultSchema,
});
export type StandingsMatch = z.infer<typeof StandingsMatchSchema>;

export const StandingsOptionsSchema = z.object({
  /** Table points for a win (L-10: 2). */
  pointsPerWin: count.default(2),
  /** Table points for a drawn league tie (only possible with an even number of matches). */
  pointsPerDraw: count.default(1),
  /** How many rows from the top go through. */
  qualifiers: count.default(2),
  /** The organiser's order for entries nothing else separates (audit question 7). */
  manualOrder: z.array(z.string()).default([]),
});
export type StandingsOptions = z.input<typeof StandingsOptionsSchema>;

/**
 * What put a row below the row above it when the two were level on table
 * points. `unresolved`: nothing separates them and the organiser has not
 * decided; they are listed by id until then.
 */
export const TieBreakSchema = z.enum([
  'head_to_head',
  'match_difference',
  'game_difference',
  'point_difference',
  'points_scored',
  'manual',
  'unresolved',
]);
export type TieBreak = z.infer<typeof TieBreakSchema>;

export const StandingRowSchema = z.object({
  /** Entry id. */
  id: z.string(),
  /** 1-based position in the table. */
  rank: z.number().int().min(1),
  played: count,
  won: count,
  lost: count,
  gamesFor: count,
  gamesAgainst: count,
  gameDiff: z.number().int(),
  pointsFor: count,
  pointsAgainst: count,
  pointDiff: z.number().int(),
  /** Table points: wins × points per win. */
  tablePoints: count,
  qualifies: z.boolean(),
  /** Null unless this row is level on table points with the row above. */
  decidedBy: TieBreakSchema.nullable(),
});
export type StandingRow = z.infer<typeof StandingRowSchema>;

/** A league tie: several matches between two teams (men's, women's, mixed doubles ...). */
export const LeagueTieSchema = z.object({
  id: z.string().min(1),
  /** Team ids of side A and side B. */
  sides: z.tuple([z.string().min(1), z.string().min(1)]),
  /** Results of the tie's matches; side A of each match is team A. */
  matches: z.array(MatchResultSchema),
});
export type LeagueTie = z.infer<typeof LeagueTieSchema>;

export const TieResultSchema = z.object({
  matchesWon: PairSchema,
  gamesWon: PairSchema,
  points: PairSchema,
  /** Null when the tie is level on matches, games and points. */
  winner: SideSchema.nullable(),
});
export type TieResult = z.infer<typeof TieResultSchema>;

export const LeagueRowSchema = StandingRowSchema.extend({
  /** Ties drawn. */
  drawn: count,
  /** Matches won and lost inside ties. */
  matchesFor: count,
  matchesAgainst: count,
  matchDiff: z.number().int(),
});
export type LeagueRow = z.infer<typeof LeagueRowSchema>;

// ---------- draw ----------

export const DrawEntrySchema = z.object({
  id: z.string().min(1),
  /** Seed number, 1 is the top seed. Entries without one are drawn at random. */
  seed: z.number().int().min(1).optional(),
});
export type DrawEntry = z.infer<typeof DrawEntrySchema>;

/** Groups of entry ids; group 0 is Group A. */
export const GroupsSchema = z.array(z.array(z.string()));
export type Groups = z.infer<typeof GroupsSchema>;

export const RoundRobinRoundSchema = z.object({
  /** 1-based round number. */
  round: z.number().int().min(1),
  matches: z.array(z.tuple([z.string(), z.string()])),
  /** The entry that sits this round out (odd group sizes), or null. */
  bye: z.string().nullable(),
});
export type RoundRobinRound = z.infer<typeof RoundRobinRoundSchema>;

export const GroupFixtureSchema = z.object({
  /** "g1r2m1": group 1 (A), round 2, match 1. */
  id: z.string(),
  /** 0-based group index. */
  group: count,
  round: z.number().int().min(1),
  sides: z.tuple([z.string(), z.string()]),
});
export type GroupFixture = z.infer<typeof GroupFixtureSchema>;

/** Where a bracket slot's entry comes from. */
export const SlotSourceSchema = z.discriminatedUnion('type', [
  /** Position in a group table: group 0 position 1 is "A1". */
  z.object({ type: z.literal('group'), group: count, position: z.number().int().min(1) }),
  z.object({ type: z.literal('seed'), seed: z.number().int().min(1) }),
  z.object({ type: z.literal('winner'), matchId: z.string() }),
  z.object({ type: z.literal('loser'), matchId: z.string() }),
]);
export type SlotSource = z.infer<typeof SlotSourceSchema>;

export const BracketSlotSchema = z.object({
  /** The entry in the slot, or null while it is not known. */
  entryId: z.string().nullable(),
  source: SlotSourceSchema,
  /** True for an empty slot of a seeded draw: the other side goes through. */
  bye: z.boolean(),
});
export type BracketSlot = z.infer<typeof BracketSlotSchema>;

const slotRefSchema = z.object({ matchId: z.string(), side: SideSchema });

export const BracketMatchSchema = z.object({
  /** "r1m3": round 1, match 3. The third-place match is "third". */
  id: z.string(),
  /** 1-based round; the last round is the final. */
  round: z.number().int().min(1),
  /** 1-based position in the round. */
  index: z.number().int().min(1),
  slots: z.tuple([BracketSlotSchema, BracketSlotSchema]),
  winner: SideSchema.nullable(),
  /** Where the winner goes; null for the final and the third-place match. */
  winnerTo: slotRefSchema.nullable(),
  /** Where the loser goes (semi-finals with a third-place match), else null. */
  loserTo: slotRefSchema.nullable(),
});
export type BracketMatch = z.infer<typeof BracketMatchSchema>;

export const BracketSchema = z.object({
  /** `rounds[0]` is the first round; the last one holds the final. Empty when the table decides. */
  rounds: z.array(z.array(BracketMatchSchema)),
  thirdPlace: BracketMatchSchema.nullable(),
});
export type Bracket = z.infer<typeof BracketSchema>;

export const KnockoutOptionsSchema = z.object({
  /** Play a third-place match between the losing semi-finalists (audit question 6: off). */
  thirdPlace: z.boolean().default(false),
});
export type KnockoutOptions = z.input<typeof KnockoutOptionsSchema>;

// ---------- schedule ----------

export const ScheduleFixtureSchema = z.object({
  id: z.string().min(1),
  /**
   * Everyone who cannot be in two places at once: the two entry or team ids,
   * and player ids when one player is in several entries. Empty while the
   * sides are not known (a knockout match waiting for winners).
   */
  participants: z.array(z.string()),
  /** Fixtures that must be over before this one starts (the matches that feed it). */
  after: z.array(z.string()).default([]),
});
export type ScheduleFixture = z.input<typeof ScheduleFixtureSchema>;

/** One day of play, as two instants. */
export const ScheduleDaySchema = z.object({ startsAt: IsoDateTimeSchema, endsAt: IsoDateTimeSchema });
export type ScheduleDay = z.infer<typeof ScheduleDaySchema>;

export const ScheduleConfigSchema = z.object({
  /** First match time and the time play must end by, for each day, in order. */
  days: z.array(ScheduleDaySchema).min(1),
  /** Length of a slot in minutes (the wizard offers 20, 30, 40). */
  matchMinutes: z.number().int().min(1),
  courts: z.number().int().min(1),
});
export type ScheduleConfig = z.infer<typeof ScheduleConfigSchema>;

export const ScheduleSlotSchema = z.object({
  fixtureId: z.string(),
  /** 1-based court number. */
  court: z.number().int().min(1),
  startsAt: IsoDateTimeSchema,
  endsAt: IsoDateTimeSchema,
  participants: z.array(z.string()),
});
export type ScheduleSlot = z.infer<typeof ScheduleSlotSchema>;

export const ScheduleSchema = z.object({
  slots: z.array(ScheduleSlotSchema),
  /** Fixtures that did not fit into the days given. */
  unscheduled: z.array(z.string()),
});
export type Schedule = z.infer<typeof ScheduleSchema>;

/**
 * - `court`: two matches on one court at the same time.
 * - `participant`: the same player or team on two courts at the same time.
 * - `back_to_back`: the same player or team with no rest between two matches.
 */
export const ClashTypeSchema = z.enum(['court', 'participant', 'back_to_back']);
export type ClashType = z.infer<typeof ClashTypeSchema>;

export const ClashSchema = z.object({
  type: ClashTypeSchema,
  /** The two fixtures that clash, the earlier one first. */
  fixtureIds: z.tuple([z.string(), z.string()]),
  /** The court, for a court clash. */
  court: z.number().int().min(1).nullable(),
  /** Who is double-booked or unrested; empty for a court clash. */
  participants: z.array(z.string()),
});
export type Clash = z.infer<typeof ClashSchema>;

export const ClashOptionsSchema = z.object({
  /** Two matches of one participant closer than this are back to back. Default 0: one starts as the other ends. */
  restMinutes: count.default(0),
});
export type ClashOptions = z.input<typeof ClashOptionsSchema>;

export const MoveResultSchema = z.object({
  slots: z.array(ScheduleSlotSchema),
  /** Clashes the moved match now has. The move is still made: the organiser decides. */
  clashes: z.array(ClashSchema),
});
export type MoveResult = z.infer<typeof MoveResultSchema>;

export const DayMatchSchema = z.object({
  id: z.string(),
  status: z.enum(['upcoming', 'live', 'done']),
  /** Scheduled start. */
  startsAt: IsoDateTimeSchema,
  court: z.number().int().min(1),
});
export type DayMatch = z.infer<typeof DayMatchSchema>;

export const DaySummarySchema = z.object({
  played: count,
  total: count,
  onCourt: count,
  /** Scheduled start of the next match that has not started, or null. */
  nextStart: IsoDateTimeSchema.nullable(),
  onTime: z.boolean(),
  /** Whole minutes the next match is overdue; 0 when on time. */
  lateMinutes: count,
});
export type DaySummary = z.infer<typeof DaySummarySchema>;

// ---------- lineup window and walkover ----------

export const LineupWindowOptionsSchema = z.object({
  /** Minutes before the tie's start that the window opens (L-10: 30). */
  openMinutes: count.default(30),
});
export type LineupWindowOptions = z.input<typeof LineupWindowOptionsSchema>;

export const LineupWindowSchema = z.object({ opensAt: IsoDateTimeSchema, closesAt: IsoDateTimeSchema });
export type LineupWindow = z.infer<typeof LineupWindowSchema>;

export const WindowPhaseSchema = z.enum(['not_open', 'open', 'closed']);
export type WindowPhase = z.infer<typeof WindowPhaseSchema>;

export const WindowStateSchema = LineupWindowSchema.extend({
  state: WindowPhaseSchema,
  /** Milliseconds until the window opens; 0 once it has. */
  msUntilOpen: count,
  /** Milliseconds until the window closes (the tie's start); 0 once closed. */
  msLeft: count,
  /** Share of the window still left, for the countdown ring: 1 before it opens, 0 once closed. */
  progress: z.number().min(0).max(1),
});
export type WindowState = z.infer<typeof WindowStateSchema>;

export const WalkoverOptionsSchema = z.object({
  /** Minutes after the call that a walkover may be awarded (L-10: 10). */
  afterMinutes: count.default(10),
});
export type WalkoverOptions = z.input<typeof WalkoverOptionsSchema>;

export const WalkoverStateSchema = z.object({
  /** True once the organiser may award the walkover. It is never automatic (C-27). */
  eligible: z.boolean(),
  eligibleAt: IsoDateTimeSchema,
  msLeft: count,
});
export type WalkoverState = z.infer<typeof WalkoverStateSchema>;

export const PlaysInSchema = z.enum(['mens', 'womens']);
export type PlaysIn = z.infer<typeof PlaysInSchema>;

export const SquadPlayerSchema = z.object({
  id: z.string().min(1),
  playsIn: PlaysInSchema,
  /** False until the player has confirmed they are on the team (audit question 32). */
  eligible: z.boolean(),
});
export type SquadPlayer = z.infer<typeof SquadPlayerSchema>;

/** One match of a league tie: men's doubles, women's doubles, mixed doubles, a singles ... */
export const TieMatchSpecSchema = z.object({
  id: z.string().min(1),
  category: z.enum(['mens', 'womens', 'mixed']),
  /** Players each team fields: 2 for doubles, 1 for singles. */
  players: z.union([z.literal(1), z.literal(2)]),
});
export type TieMatchSpec = z.infer<typeof TieMatchSpecSchema>;

/** Tie match id to the player ids picked for it. */
export const LineupPicksSchema = z.record(z.string(), z.array(z.string()));
export type LineupPicks = z.infer<typeof LineupPicksSchema>;

export const LineupErrorCodeSchema = z.enum([
  /** Picks for a match that is not part of the tie. */
  'unknown_match',
  /** Not exactly the number of players the match needs (none picked counts too). */
  'wrong_player_count',
  /** The same player twice in one match. */
  'duplicate_player',
  'not_in_squad',
  /** In the squad but not confirmed yet. */
  'not_eligible',
  /** A women's player in a men's match, or the other way round. */
  'wrong_category',
  /** Mixed doubles needs one men's and one women's player. */
  'mixed_needs_man_and_woman',
  /** More than one doubles or singles match, or more than one mixed match. */
  'too_many_matches',
]);
export type LineupErrorCode = z.infer<typeof LineupErrorCodeSchema>;

export const LineupErrorSchema = z.object({
  code: LineupErrorCodeSchema,
  matchId: z.string(),
  playerId: z.string().nullable(),
});
export type LineupError = z.infer<typeof LineupErrorSchema>;

// ---------- entries, places, waitlist, progress ----------

export const EntryStatusSchema = z.enum([
  'pending_partner',
  'pending_review',
  'confirmed',
  'waitlist',
  'withdrawn',
  'rejected',
]);
export type EntryStatus = z.infer<typeof EntryStatusSchema>;

/** The part of an entry the places engine reads. */
export const PlaceEntrySchema = z.object({
  id: z.string().min(1),
  categoryId: z.string().min(1),
  status: EntryStatusSchema,
  /** When the fee was paid; orders the waitlist (audit question 19). */
  paidAt: IsoDateTimeSchema.nullable(),
  createdAt: IsoDateTimeSchema,
});
export type PlaceEntry = z.infer<typeof PlaceEntrySchema>;

export const CategoryLimitSchema = z.object({ id: z.string().min(1), max: count });
export type CategoryLimit = z.infer<typeof CategoryLimitSchema>;

export const PlacesOptionsSchema = z.object({
  /** Statuses that hold a place. Default: confirmed, waiting for partner, waiting for review. */
  holding: z.array(EntryStatusSchema).default(['confirmed', 'pending_partner', 'pending_review']),
});
export type PlacesOptions = z.input<typeof PlacesOptionsSchema>;

export const PlacesSchema = z.object({
  max: count,
  taken: count,
  left: count,
  waitlisted: count,
  isFull: z.boolean(),
});
export type Places = z.infer<typeof PlacesSchema>;

export const PlacesSummarySchema = z.object({
  byCategory: z.record(z.string(), PlacesSchema),
  /** The whole tournament: the sum of its categories (C-13). */
  total: PlacesSchema,
});
export type PlacesSummary = z.infer<typeof PlacesSummarySchema>;

export const EntryWindowSchema = z.object({
  opensAt: IsoDateTimeSchema,
  closesAt: IsoDateTimeSchema,
  /** True once the organiser pressed "Close entries". */
  closedByHand: z.boolean().default(false),
});
export type EntryWindow = z.input<typeof EntryWindowSchema>;

export const EntryPhaseSchema = z.enum(['not_open', 'open', 'closed']);
export type EntryPhase = z.infer<typeof EntryPhaseSchema>;

export const FullPolicySchema = z.enum(['waitlist', 'close']);
export type FullPolicy = z.infer<typeof FullPolicySchema>;

/** What a player is offered for a category right now. */
export const EntryOfferSchema = z.enum(['enter', 'waitlist', 'full', 'not_open', 'closed']);
export type EntryOffer = z.infer<typeof EntryOfferSchema>;

export const ProgressStepKeySchema = z.enum([
  'published',
  'entries_open',
  'close_entries',
  'make_draw',
  'publish_schedule',
  'results',
]);
export type ProgressStepKey = z.infer<typeof ProgressStepKeySchema>;

export const ProgressInputSchema = z.object({
  published: z.boolean(),
  entryPhase: EntryPhaseSchema,
  drawConfirmed: z.boolean(),
  schedulePublished: z.boolean(),
  resultsPublished: z.boolean(),
});
export type ProgressInput = z.infer<typeof ProgressInputSchema>;

export const TournamentProgressSchema = z.object({
  steps: z.array(
    z.object({
      key: ProgressStepKeySchema,
      label: z.string(),
      state: z.enum(['done', 'current', 'todo']),
    }),
  ),
  /** Steps done, 0 to 6. */
  done: count,
  /** The step to do next, or null when all six are done. */
  next: ProgressStepKeySchema.nullable(),
});
export type TournamentProgress = z.infer<typeof TournamentProgressSchema>;
