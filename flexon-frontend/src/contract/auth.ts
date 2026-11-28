import { z } from 'zod';

import { EmailSchema, InstantSchema, PhoneSchema } from './common';
import { PinSchema } from './court';
import { CodeRequestIdSchema, CourtNumberSchema, PlayerIdSchema, TeamIdSchema, UserIdSchema } from './ids';

export const RoleSchema = z.enum(['player', 'owner', 'organiser', 'referee']);
export type Role = z.infer<typeof RoleSchema>;

export const LoginChannelSchema = z.enum(['whatsapp', 'sms', 'email']);
export type LoginChannel = z.infer<typeof LoginChannelSchema>;

/** Limits every adapter enforces (proposal §14). */
export const CODE_POLICY = {
  codeLength: 6,
  expiresInSeconds: 300,
  maxAttempts: 5,
  maxResends: 3,
  resendAfterSeconds: 30,
  pinLength: 4,
  pinMaxAttempts: 5,
  pinLockSeconds: 300,
} as const;

/**
 * L-11, C-21: players by WhatsApp, SMS or email (only the channels the organiser left on); team owners by
 * WhatsApp to the registered mobile; organisers by work email on the allow-list.
 *
 * `role` is the login the person chose. Left out (the one log-in entry of research 4.2), the backend goes
 * by what the mobile or email is registered as, and the session lists every role it may act in.
 */
export const RequestCodeInputSchema = z.discriminatedUnion('channel', [
  z.object({ channel: z.literal('whatsapp'), role: z.enum(['player', 'owner']).optional(), mobile: PhoneSchema }),
  z.object({ channel: z.literal('sms'), role: z.literal('player').optional(), mobile: PhoneSchema }),
  z.object({ channel: z.literal('email'), role: z.enum(['player', 'organiser']).optional(), email: EmailSchema }),
]);
export type RequestCodeInput = z.infer<typeof RequestCodeInputSchema>;

/**
 * The answer to "send me a code". The code itself is never in any response. A wrong code answers
 * `code_invalid` with `params.attemptsLeft`; the resend timer and the limits come from this shape.
 */
export const CodeRequestSchema = z.object({
  id: CodeRequestIdSchema,
  channel: LoginChannelSchema,
  /** Masked destination. */
  sentTo: z.string(),
  expiresAt: InstantSchema,
  resendAvailableAt: InstantSchema,
  attemptsLeft: z.number().int().min(0),
  resendsLeft: z.number().int().min(0),
  /** No account has this mobile or email yet: ask for the name before the code, and send it with `verifyCode`. */
  isNewAccount: z.boolean().default(false),
});
export type CodeRequest = z.infer<typeof CodeRequestSchema>;

export const VerifyCodeInputSchema = z.object({
  requestId: CodeRequestIdSchema,
  code: z.string().regex(/^\d{6}$/),
  /**
   * A player's first login makes their profile: this is its name (entry step 2). Left out, the profile is
   * named after the masked mobile or email until `players.updateMe` sets it. Ignored for a known player.
   */
  name: z.string().trim().min(1).max(80).optional(),
});
export const ResendCodeInputSchema = z.object({ requestId: CodeRequestIdSchema });
/** Five wrong PINs lock the court's login for five minutes (`too_many_attempts` with `params.retryAt`). */
export const RefereeLoginInputSchema = z.object({ court: CourtNumberSchema, pin: PinSchema });
/** For one identity that holds two roles (a player who owns a team): pick the role to act in. */
export const SwitchRoleInputSchema = z.object({ role: z.enum(['player', 'owner', 'organiser']) });

/**
 * Questions-log 9: on the mock backend a labelled demo helper fills in the right login code or court PIN.
 * Only the mock adapter has `auth.demoCodeHint`; the Supabase adapter never offers it, so the helper is
 * not drawn there. This is the one response that carries a code, and it never leaves the mock.
 */
export const DemoCodeHintInputSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('login_code'), requestId: CodeRequestIdSchema }),
  z.object({ kind: z.literal('court_pin'), court: CourtNumberSchema }),
]);
export const DemoCodeHintSchema = z.object({ code: z.string().regex(/^\d{4,6}$/) });

/**
 * Who is using the web app right now, in one role. A referee has no user: only a court.
 * No token is exposed; the adapter keeps it.
 */
export const SessionSchema = z.object({
  role: RoleSchema,
  /** Every role this identity may act in; more than one shows the role switcher. */
  availableRoles: z.array(RoleSchema).min(1),
  userId: UserIdSchema.nullable(),
  displayName: z.string(),
  playerId: PlayerIdSchema.nullable(),
  /** Owner: the teams this mobile is registered for and may manage. */
  teamIds: z.array(TeamIdSchema),
  /** Teams this mobile is registered for whose access the organiser paused: the view says so; nothing of them is readable. */
  pausedTeamIds: z.array(TeamIdSchema),
  /** Referee: the one court they may score. */
  court: CourtNumberSchema.nullable(),
  startedAt: InstantSchema,
  expiresAt: InstantSchema,
});
export type Session = z.infer<typeof SessionSchema>;

/** An account. One person can be a player and an owner; organisers are on the allow-list (L-07). */
export const UserSchema = z.object({
  id: UserIdSchema,
  name: z.string(),
  roles: z.array(z.enum(['player', 'owner', 'organiser'])).min(1),
  playerId: PlayerIdSchema.nullable(),
  mobile: PhoneSchema.nullable(),
  email: EmailSchema.nullable(),
  createdAt: InstantSchema,
});
export type User = z.infer<typeof UserSchema>;

export const OrganiserAccountSchema = z.object({
  userId: UserIdSchema,
  name: z.string().min(1).max(80),
  email: EmailSchema,
  addedAt: InstantSchema,
});
export const AddOrganiserInputSchema = OrganiserAccountSchema.pick({ name: true, email: true });
export const RemoveOrganiserInputSchema = z.object({ userId: UserIdSchema });
