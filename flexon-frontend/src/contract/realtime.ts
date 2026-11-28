import { z } from 'zod';

import { AlertSchema } from './alert';
import { AuditEntrySchema } from './audit';
import { InstantSchema } from './common';
import {
  AlertIdSchema,
  CategoryIdSchema,
  CourtNumberSchema,
  DeviceIdSchema,
  EnquiryIdSchema,
  MatchIdSchema,
  PaymentIdSchema,
  RefundIdSchema,
  TeamIdSchema,
  TieIdSchema,
  TournamentIdSchema,
} from './ids';
import { ConfirmedResultSchema, MatchSlotSchema, MatchStatusSchema, RefereeConnectionSchema, SuspensionSchema } from './match';
import { CourtStateSchema } from './organiser';
import { LineupStatusSchema, MatchEventSchema, MatchStateSchema, PlacesSchema, WindowStateSchema } from './rules';

/** `match:{matchId}`: everything the match centre and the scorer show. */
export const MatchChannelEventSchema = z.discriminatedUnion('type', [
  /** The log changed. `last` is the event that was added; null when a rally was undone. */
  z.object({
    type: z.literal('score'),
    matchId: MatchIdSchema,
    score: MatchStateSchema,
    eventCount: z.number().int().min(0),
    last: MatchEventSchema.nullable(),
  }),
  z.object({ type: z.literal('status'), matchId: MatchIdSchema, status: MatchStatusSchema, at: InstantSchema }),
  /** Confirmed, awarded as a walkover, or corrected. */
  z.object({ type: z.literal('result'), matchId: MatchIdSchema, result: ConfirmedResultSchema, isCorrection: z.boolean() }),
  z.object({ type: z.literal('moved'), matchId: MatchIdSchema, from: MatchSlotSchema, to: MatchSlotSchema }),
  /** The scoring device changed (REF-012). */
  z.object({ type: z.literal('scorer'), matchId: MatchIdSchema, lockedBy: DeviceIdSchema.nullable() }),
  /** Play was suspended (`suspension`) or resumed (null) by the organiser (ORG-075). */
  z.object({ type: z.literal('suspension'), matchId: MatchIdSchema, suspension: SuspensionSchema.nullable() }),
]);
export type MatchChannelEvent = z.infer<typeof MatchChannelEventSchema>;

/** `court:{n}`: the match events of whatever is on the court, plus what is on it and what is next. */
export const CourtEventSchema = z.discriminatedUnion('type', [
  ...MatchChannelEventSchema.options,
  z.object({
    type: z.literal('assignment'),
    court: CourtNumberSchema,
    state: CourtStateSchema,
    matchId: MatchIdSchema.nullable(),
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
    score: MatchStateSchema,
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
  /** The tie moved or its window changed state. */
  z.object({ type: z.literal('tie'), teamId: TeamIdSchema, tieId: TieIdSchema, window: WindowStateSchema }),
  z.object({ type: z.literal('lineup'), teamId: TeamIdSchema, tieId: TieIdSchema, standing: LineupStatusSchema }),
  z.object({ type: z.literal('squad'), teamId: TeamIdSchema }),
  z.object({ type: z.literal('access'), teamId: TeamIdSchema, isAccessOn: z.boolean() }),
  z.object({ type: z.literal('fee'), teamId: TeamIdSchema, paymentId: PaymentIdSchema }),
]);
export type TeamEvent = z.infer<typeof TeamEventSchema>;

/** `organiser:today` and `organiser:entries`: organisers only. */
export const OrganiserEventSchema = z.discriminatedUnion('type', [
  /** Something on the day board changed: refetch `organiser.getDayBoard`. */
  z.object({ type: z.literal('board') }),
  /** A court's scoring device sent a heartbeat, or missed three. */
  z.object({ type: z.literal('referee'), court: CourtNumberSchema, referee: RefereeConnectionSchema }),
  z.object({ type: z.literal('needs_you'), count: z.number().int().min(0) }),
  /** A new line of the activity log. */
  z.object({ type: z.literal('activity'), entry: AuditEntrySchema }),
  z.object({ type: z.literal('review'), reviewCount: z.number().int().min(0) }),
  z.object({ type: z.literal('payment'), paymentId: PaymentIdSchema }),
  z.object({ type: z.literal('refund'), refundId: RefundIdSchema }),
  z.object({ type: z.literal('enquiry'), enquiryId: EnquiryIdSchema }),
]);
export type OrganiserEvent = z.infer<typeof OrganiserEventSchema>;

/** Event schema by channel prefix (the part before the colon). */
export const channelEventSchemas = {
  match: MatchChannelEventSchema,
  court: CourtEventSchema,
  tournament: TournamentEventSchema,
  alerts: AlertsEventSchema,
  team: TeamEventSchema,
  organiser: OrganiserEventSchema,
} as const;
export type ChannelPrefix = keyof typeof channelEventSchemas;

/** Who may subscribe, and what the name looks like. Printed in docs/api-contract.md. */
export const channelCatalogue: { [P in ChannelPrefix]: { pattern: string; access: string; backend: string } } = {
  match: { pattern: 'match:{matchId}', access: 'Anyone.', backend: 'Realtime broadcast from the `submit-score` Edge Function and triggers on `matches`.' },
  court: {
    pattern: 'court:{courtNumber}',
    access: "Anyone. A referee's scorer listens to its own court.",
    backend: 'Realtime broadcast; `assignment` from a trigger on `matches` (status, court, called_at).',
  },
  tournament: { pattern: 'tournament:{tournamentId}', access: 'Anyone.', backend: 'Realtime broadcast from triggers on `entries`, `draws`, `matches`.' },
  alerts: { pattern: 'alerts:{userId}', access: 'That user only.', backend: 'Postgres changes on `alerts`, RLS `user_id = auth.uid()`.' },
  team: {
    pattern: 'team:{teamId}',
    access: "The team's owner, and organisers.",
    backend: 'Private Realtime channel; authorised by `teams.owner_user_id = auth.uid()` or the organiser role.',
  },
  organiser: {
    pattern: 'organiser:today | organiser:entries',
    access: 'Organisers only.',
    backend: 'Private Realtime channel; authorised by the organiser role. `referee` comes from Realtime presence of the scorer.',
  },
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

/** The state of the realtime connection, for the referee's offline strip and the "reconnecting" hint. */
export const RealtimeStatusSchema = z.enum(['connected', 'reconnecting', 'offline']);
export type RealtimeStatus = z.infer<typeof RealtimeStatusSchema>;
