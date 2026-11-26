import { z } from 'zod';

import { AlertSchema } from './alert';
import { InstantSchema } from './common';
import { LineupWindowSchema, LiveScoreSchema, RallyEventSchema } from './engine-shapes';
import {
  AlertIdSchema,
  CategoryIdSchema,
  ClientIdSchema,
  CourtNumberSchema,
  EnquiryIdSchema,
  MatchIdSchema,
  PaymentIdSchema,
  RefundIdSchema,
  TeamIdSchema,
  TieIdSchema,
  TournamentIdSchema,
} from './ids';
import { MatchResultSchema, MatchStatusSchema, TimeoutSchema } from './match';
import { LineupStatusSchema } from './team';
import { PlacesSchema } from './tournament';

const SlotSchema = z.object({ scheduledAt: InstantSchema, court: CourtNumberSchema });

/** `match:{matchId}`: everything the match centre and the scorer show. */
export const MatchEventSchema = z.discriminatedUnion('type', [
  /** A rally or an undo was accepted. `rally` is null for an undo. */
  z.object({
    type: z.literal('score'),
    matchId: MatchIdSchema,
    lastSeq: z.number().int().min(0),
    score: LiveScoreSchema,
    rally: RallyEventSchema.nullable(),
  }),
  z.object({ type: z.literal('status'), matchId: MatchIdSchema, status: MatchStatusSchema, at: InstantSchema }),
  /** Confirmed, awarded as a walkover, or corrected. */
  z.object({ type: z.literal('result'), matchId: MatchIdSchema, result: MatchResultSchema, isCorrection: z.boolean() }),
  z.object({ type: z.literal('moved'), matchId: MatchIdSchema, from: SlotSchema, to: SlotSchema }),
  z.object({ type: z.literal('timeout'), matchId: MatchIdSchema, timeout: TimeoutSchema }),
  /** The scoring device changed (REF-012). */
  z.object({ type: z.literal('scorer'), matchId: MatchIdSchema, lockedBy: ClientIdSchema.nullable() }),
]);
export type MatchEvent = z.infer<typeof MatchEventSchema>;

/** `court:{n}`: the match events of whatever is on the court, plus what is on it and what is next. */
export const CourtEventSchema = z.discriminatedUnion('type', [
  ...MatchEventSchema.options,
  z.object({
    type: z.literal('assignment'),
    court: CourtNumberSchema,
    liveMatchId: MatchIdSchema.nullable(),
    nextMatchId: MatchIdSchema.nullable(),
  }),
]);
export type CourtEvent = z.infer<typeof CourtEventSchema>;

/** `tournament:{tournamentId}`: small signals; lists refetch or patch their cache. */
export const TournamentEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('updated'), tournamentId: TournamentIdSchema }),
  z.object({ type: z.literal('places'), tournamentId: TournamentIdSchema, categoryId: CategoryIdSchema, places: PlacesSchema }),
  z.object({ type: z.literal('draw'), tournamentId: TournamentIdSchema, categoryId: CategoryIdSchema }),
  z.object({ type: z.literal('schedule'), tournamentId: TournamentIdSchema }),
  z.object({ type: z.literal('standings'), tournamentId: TournamentIdSchema, categoryId: CategoryIdSchema }),
  z.object({
    type: z.literal('match'),
    tournamentId: TournamentIdSchema,
    matchId: MatchIdSchema,
    status: MatchStatusSchema,
    score: LiveScoreSchema,
  }),
]);
export type TournamentEvent = z.infer<typeof TournamentEventSchema>;

/** `alerts:{userId}`: only that user may subscribe. */
export const AlertsEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('alert'), alert: AlertSchema, unread: z.number().int().min(0) }),
  z.object({ type: z.literal('read'), alertIds: z.array(AlertIdSchema), unread: z.number().int().min(0) }),
]);
export type AlertsEvent = z.infer<typeof AlertsEventSchema>;

/** `team:{teamId}`: the team's owner and organisers. Never carries the other team's lineup before the start. */
export const TeamEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('tie'), teamId: TeamIdSchema, tieId: TieIdSchema, window: LineupWindowSchema }),
  z.object({ type: z.literal('lineup'), teamId: TeamIdSchema, tieId: TieIdSchema, status: LineupStatusSchema }),
  z.object({ type: z.literal('squad'), teamId: TeamIdSchema }),
  z.object({ type: z.literal('access'), teamId: TeamIdSchema, isAccessOn: z.boolean() }),
  z.object({ type: z.literal('fee'), teamId: TeamIdSchema, paymentId: PaymentIdSchema }),
]);
export type TeamEvent = z.infer<typeof TeamEventSchema>;

/** `organiser:today` and `organiser:entries`: organisers only. */
export const OrganiserEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('board') }),
  z.object({ type: z.literal('review'), reviewCount: z.number().int().min(0) }),
  z.object({ type: z.literal('payment'), paymentId: PaymentIdSchema }),
  z.object({ type: z.literal('refund'), refundId: RefundIdSchema }),
  z.object({ type: z.literal('enquiry'), enquiryId: EnquiryIdSchema }),
]);
export type OrganiserEvent = z.infer<typeof OrganiserEventSchema>;

/** Event schema by channel prefix (the part before the colon). */
export const channelEventSchemas = {
  match: MatchEventSchema,
  court: CourtEventSchema,
  tournament: TournamentEventSchema,
  alerts: AlertsEventSchema,
  team: TeamEventSchema,
  organiser: OrganiserEventSchema,
} as const;
export type ChannelPrefix = keyof typeof channelEventSchemas;

/** Who may subscribe, and what the name looks like. Printed in docs/api-contract.md. */
export const channelCatalogue: { [P in ChannelPrefix]: { pattern: string; access: string } } = {
  match: { pattern: 'match:{matchId}', access: 'Anyone.' },
  court: { pattern: 'court:{courtNumber}', access: "Anyone. A referee's scorer listens to its own court." },
  tournament: { pattern: 'tournament:{tournamentId}', access: 'Anyone.' },
  alerts: { pattern: 'alerts:{userId}', access: 'That user only.' },
  team: { pattern: 'team:{teamId}', access: "The team's owner, and organisers." },
  organiser: { pattern: 'organiser:today | organiser:entries', access: 'Organisers only.' },
};

export type ChannelName =
  | `match:${string}`
  | `court:${number}`
  | `tournament:${string}`
  | `alerts:${string}`
  | `team:${string}`
  | 'organiser:today'
  | 'organiser:entries';

export type ChannelEvent<C extends ChannelName> = C extends `${infer P}:${string}`
  ? P extends ChannelPrefix
    ? z.infer<(typeof channelEventSchemas)[P]>
    : never
  : never;

/** Build channel names here so a typo cannot subscribe to nothing. */
export const channels = {
  match: (matchId: string): `match:${string}` => `match:${matchId}`,
  court: (court: number): `court:${number}` => `court:${court}`,
  tournament: (tournamentId: string): `tournament:${string}` => `tournament:${tournamentId}`,
  alerts: (userId: string): `alerts:${string}` => `alerts:${userId}`,
  team: (teamId: string): `team:${string}` => `team:${teamId}`,
  organiserToday: 'organiser:today',
  organiserEntries: 'organiser:entries',
} as const;

export type Unsubscribe = () => void;
