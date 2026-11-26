import { z } from 'zod';

import { InstantSchema, PhoneSchema, UrlSchema } from './common';
import { LineupWindowSchema, StandingRowSchema } from './engine-shapes';
import { CourtNumberSchema, EntryIdSchema, MatchIdSchema, PlayerIdSchema, TeamIdSchema, TieIdSchema, TournamentIdSchema, UserIdSchema } from './ids';

/** Decides which tie matches a squad player may be picked for; everyone may play mixed. */
export const PlaysInSchema = z.enum(['mens', 'womens']);
export type PlaysIn = z.infer<typeof PlaysInSchema>;

export const SquadMemberSchema = z.object({
  playerId: PlayerIdSchema,
  playsIn: PlaysInSchema,
  /** The player confirms on WhatsApp; only confirmed players are eligible for a lineup. */
  inviteStatus: z.enum(['sent', 'confirmed']),
  invitedAt: InstantSchema,
  confirmedAt: InstantSchema.nullable(),
});
export type SquadMember = z.infer<typeof SquadMemberSchema>;

/** Colours come from theme tokens, never hex. */
export const CrestSchema = z.object({
  initials: z.string().min(1).max(3),
  tone: z.enum(['ball', 'white', 'play', 'builds', 'events', 'venues']),
});

/** The owner logs in with this mobile (L-11). `userId` is null until their first login. */
export const TeamOwnerSchema = z.object({
  userId: UserIdSchema.nullable(),
  name: z.string().min(1).max(80),
  mobile: PhoneSchema,
});

export const TeamSchema = z.object({
  id: TeamIdSchema,
  tournamentId: TournamentIdSchema,
  /** The team's place in the league: fee, approval and waitlist live on this entry. */
  entryId: EntryIdSchema,
  name: z.string().min(2).max(60),
  crest: CrestSchema,
  owner: TeamOwnerSchema.nullable(),
  /** The organiser's access switch: off pauses the owner's login. */
  isAccessOn: z.boolean(),
  squad: z.array(SquadMemberSchema),
  createdAt: InstantSchema,
  updatedAt: InstantSchema,
});
export type Team = z.infer<typeof TeamSchema>;

export const TeamRefSchema = TeamSchema.pick({ id: true, name: true, crest: true });
export type TeamRef = z.infer<typeof TeamRefSchema>;

/** `owner.mobile` and squad mobiles are sent only to the team's owner and to organisers; others get null. */
export const TeamViewSchema = TeamSchema.extend({
  owner: TeamOwnerSchema.extend({ mobile: PhoneSchema.nullable() }).nullable(),
  squad: z.array(
    SquadMemberSchema.extend({
      name: z.string(),
      photoUrl: UrlSchema.nullable(),
      mobile: PhoneSchema.nullable(),
      isInNextLineup: z.boolean(),
    }),
  ),
  squadMin: z.number().int(),
  squadMax: z.number().int(),
  feeStatus: z.enum(['paid', 'due', 'not_required']),
});
export type TeamView = z.infer<typeof TeamViewSchema>;

export const TieStatusSchema = z.enum(['scheduled', 'live', 'completed']);

/** A league tie: one match per `league.tieMatches` entry, played in `matchIds` order. */
export const TieSchema = z.object({
  id: TieIdSchema,
  tournamentId: TournamentIdSchema,
  round: z.number().int().min(1),
  stage: z.enum(['round_robin', 'semi_final', 'final']),
  teamAId: TeamIdSchema,
  teamBId: TeamIdSchema,
  startsAt: InstantSchema,
  court: CourtNumberSchema,
  status: TieStatusSchema,
  movedFrom: z.object({ startsAt: InstantSchema, court: CourtNumberSchema, movedAt: InstantSchema }).nullable(),
  matchIds: z.array(MatchIdSchema),
  /** Matches won by team A and team B; null until the tie is completed. */
  result: z.object({ a: z.number().int().min(0), b: z.number().int().min(0) }).nullable(),
});
export type Tie = z.infer<typeof TieSchema>;

export const TieViewSchema = TieSchema.extend({
  teamA: TeamRefSchema,
  teamB: TeamRefSchema,
  window: LineupWindowSchema,
});
export type TieView = z.infer<typeof TieViewSchema>;

export const TieFilterSchema = z.object({
  tournamentId: TournamentIdSchema.optional(),
  teamId: TeamIdSchema.optional(),
  status: TieStatusSchema.optional(),
});

/** C-25: a submitted lineup is valid at once; `rejected` asks the owner to resubmit; `locked` at the start. */
export const LineupStatusSchema = z.enum(['submitted', 'rejected', 'locked']);
export const LineupPickSchema = z.object({
  matchKey: z.string().min(1).max(40),
  playerIds: z.array(PlayerIdSchema).min(1).max(2),
});
export const LineupSchema = z.object({
  tieId: TieIdSchema,
  teamId: TeamIdSchema,
  picks: z.array(LineupPickSchema),
  status: LineupStatusSchema,
  submittedAt: InstantSchema,
  submittedBy: UserIdSchema,
  rejectedReason: z.string().max(200).nullable(),
});
export type Lineup = z.infer<typeof LineupSchema>;

/** The owner's "Next tie" view in one read. `opponentLineup` stays null until the tie starts (L-13). */
export const NextTieSchema = z.object({
  tie: TieViewSchema.nullable(),
  lineup: LineupSchema.nullable(),
  opponentLineup: LineupSchema.nullable(),
});

export const SubmitLineupInputSchema = LineupSchema.pick({ tieId: true, teamId: true, picks: true });

export const LeagueTableSchema = z.object({
  tournamentId: TournamentIdSchema,
  playoffTeamCount: z.number().int().min(0),
  pointsPerWin: z.number().int(),
  rows: z.array(StandingRowSchema.extend({ team: TeamRefSchema })),
});

const OwnerInputSchema = TeamOwnerSchema.pick({ name: true, mobile: true });
export const CreateTeamInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  name: TeamSchema.shape.name,
  owner: OwnerInputSchema.nullable(),
});
export const UpdateTeamInputSchema = z.object({
  teamId: TeamIdSchema,
  name: TeamSchema.shape.name.optional(),
  crest: CrestSchema.optional(),
});
export const AssignOwnerInputSchema = z.object({ teamId: TeamIdSchema, owner: OwnerInputSchema });
export const AddSquadPlayerInputSchema = z.object({
  teamId: TeamIdSchema,
  name: z.string().min(1).max(80),
  mobile: PhoneSchema,
  playsIn: PlaysInSchema,
  photoUrl: UrlSchema.nullable(),
});
/** "Only the player can change their number": no mobile here. */
export const UpdateSquadPlayerInputSchema = z.object({
  teamId: TeamIdSchema,
  playerId: PlayerIdSchema,
  name: z.string().min(1).max(80).optional(),
  playsIn: PlaysInSchema.optional(),
  photoUrl: UrlSchema.nullable().optional(),
});
