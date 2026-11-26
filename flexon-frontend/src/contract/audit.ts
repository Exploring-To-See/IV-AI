import { z } from 'zod';

import { InstantSchema } from './common';
import { RoleSchema } from './auth';
import { AuditIdSchema, CourtNumberSchema, EntryIdSchema, MatchIdSchema, PaymentIdSchema, TeamIdSchema, TournamentIdSchema, UserIdSchema } from './ids';

/** Rallies are their own log (`RallyLogEntry`); everything else that changes a result or money is here. */
export const AuditActionSchema = z.enum([
  'match_start',
  'undo',
  'timeout',
  'confirm',
  'correct',
  'move',
  'walkover',
  'entry_approve',
  'entry_reject',
  'entry_withdraw',
  'entry_edit',
  'waitlist_promote',
  'refund_request',
  'refund',
  'pin_reset',
  'access_change',
  'owner_assign',
  'squad_change',
  'lineup_submit',
  'lineup_reject',
  'tournament_publish',
  'tournament_edit',
  'entries_close',
  'entries_reopen',
  'draw_confirm',
  'schedule_publish',
  'results_publish',
  'settings_change',
]);
export type AuditAction = z.infer<typeof AuditActionSchema>;

export const ActorSchema = z.object({
  role: z.union([RoleSchema, z.literal('system')]),
  userId: UserIdSchema.nullable(),
  name: z.string(),
  court: CourtNumberSchema.nullable(),
});

export const AuditEntrySchema = z.object({
  id: AuditIdSchema,
  at: InstantSchema,
  actor: ActorSchema,
  action: AuditActionSchema,
  tournamentId: TournamentIdSchema.nullable(),
  matchId: MatchIdSchema.nullable(),
  entryId: EntryIdSchema.nullable(),
  teamId: TeamIdSchema.nullable(),
  paymentId: PaymentIdSchema.nullable(),
  reason: z.string().nullable(),
  /** The values before and after, where the action changed something. Never a PIN or a code. */
  before: z.json().nullable(),
  after: z.json().nullable(),
});
export type AuditEntry = z.infer<typeof AuditEntrySchema>;

export const AuditFilterSchema = z.object({
  tournamentId: TournamentIdSchema.optional(),
  matchId: MatchIdSchema.optional(),
  entryId: EntryIdSchema.optional(),
  teamId: TeamIdSchema.optional(),
  action: AuditActionSchema.optional(),
});
