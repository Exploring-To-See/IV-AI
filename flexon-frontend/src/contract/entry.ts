import { z } from 'zod';

import { InstantSchema, PaiseSchema, PhoneSchema } from './common';
import {
  CategoryIdSchema,
  EntryIdSchema,
  PaymentIdSchema,
  PlayerIdSchema,
  TeamIdSchema,
  TieIdSchema,
  TournamentIdSchema,
  UserIdSchema,
} from './ids';
import { PlayerRefSchema } from './player';

/**
 * pending_payment: created, fee not paid yet. seeking_partner: asked the organiser for a partner.
 * pending_partner: paid, place held until the partner confirms. pending_review: waiting for the organiser.
 */
export const EntryStatusSchema = z.enum([
  'pending_payment',
  'seeking_partner',
  'pending_partner',
  'pending_review',
  'confirmed',
  'waitlist',
  'withdrawn',
  'rejected',
]);
export type EntryStatus = z.infer<typeof EntryStatusSchema>;

export const PartnerInviteSchema = z.object({
  name: z.string().min(1).max(80),
  mobile: PhoneSchema,
  holdUntil: InstantSchema,
  confirmedAt: InstantSchema.nullable(),
});

/**
 * One entry of one category: a player (singles), a pair (doubles, mixed) or a league team (`teamId`, no players).
 * `answers` is keyed by form field key or own question id.
 */
export const EntrySchema = z
  .object({
    id: EntryIdSchema,
    /** Shown to people as "#FX-2471". */
    number: z.string().regex(/^FX-\d{4,6}$/),
    tournamentId: TournamentIdSchema,
    categoryId: CategoryIdSchema,
    playerIds: z.array(PlayerIdSchema).max(2),
    teamId: TeamIdSchema.nullable(),
    seed: z.number().int().min(1).nullable(),
    status: EntryStatusSchema,
    partnerInvite: PartnerInviteSchema.nullable(),
    wantsPartner: z.boolean(),
    answers: z.record(z.string(), z.string().max(500)),
    acceptedRulesAt: InstantSchema.nullable(),
    paymentId: PaymentIdSchema.nullable(),
    isPaidAtDesk: z.boolean(),
    createdBy: UserIdSchema,
    createdAt: InstantSchema,
    updatedAt: InstantSchema,
  })
  .refine((e) => (e.teamId === null) !== (e.playerIds.length === 0), {
    message: 'An entry is either a team or one or two players',
    path: ['playerIds'],
  });
export type Entry = z.infer<typeof EntrySchema>;

export const EntryViewSchema = EntrySchema.extend({
  players: z.array(PlayerRefSchema),
  teamName: z.string().nullable(),
  tournamentName: z.string(),
  categoryName: z.string(),
  feePaise: PaiseSchema,
  waitlistPosition: z.number().int().min(1).nullable(),
});
export type EntryView = z.infer<typeof EntryViewSchema>;

export const EntryFilterSchema = z.object({
  tournamentId: TournamentIdSchema.optional(),
  categoryId: CategoryIdSchema.optional(),
  status: EntryStatusSchema.optional(),
  playerId: PlayerIdSchema.optional(),
});

const PersonSchema = z.object({ name: z.string().min(1).max(80), mobile: PhoneSchema });

/**
 * Steps 1, 2, 4 and 5 of the entry flow in one write; step 3 is `auth.verifyCode`. A full category answers
 * with a `waitlist` entry when the tournament allows it, otherwise `category_full`.
 */
export const CreateEntryInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  categoryId: CategoryIdSchema,
  answers: EntrySchema.shape.answers,
  partner: PersonSchema.nullable(),
  wantsPartner: z.boolean(),
  team: z.object({ name: z.string().min(2).max(60) }).nullable(),
  acceptsRules: z.literal(true),
});
export type CreateEntryInput = z.infer<typeof CreateEntryInputSchema>;

/** A desk sign-up by the organiser. */
export const DeskEntryInputSchema = z.object({
  tournamentId: TournamentIdSchema,
  categoryId: CategoryIdSchema,
  players: z.array(PersonSchema).max(2),
  teamName: z.string().min(2).max(60).nullable(),
  isPaidAtDesk: z.boolean(),
});

export const EditEntryInputSchema = z.object({
  entryId: EntryIdSchema,
  partner: PersonSchema.optional(),
  status: z.enum(['confirmed', 'waitlist', 'withdrawn']).optional(),
  /** With `withdrawn`: also create the refund. */
  refund: z.boolean().optional(),
  reason: z.string().max(200).optional(),
});

/** The link a partner opens (C-22). The token is the only secret and is never listed anywhere. */
export const PartnerTokenSchema = z.string().min(16).max(200);
export const PartnerInviteViewSchema = z.object({
  entryId: EntryIdSchema,
  tournamentName: z.string(),
  categoryName: z.string(),
  invitedByName: z.string(),
  partnerName: z.string(),
  holdUntil: InstantSchema,
  isConfirmed: z.boolean(),
});

/** One row of the organiser's "To review" list: an entry, a league team or a submitted lineup (C-25). */
export const ReviewItemSchema = z.object({
  kind: z.enum(['entry', 'team', 'lineup']),
  entryId: EntryIdSchema.nullable(),
  teamId: TeamIdSchema.nullable(),
  tieId: TieIdSchema.nullable(),
  tournamentId: TournamentIdSchema,
  tournamentName: z.string(),
  categoryName: z.string().nullable(),
  names: z.array(z.string()),
  opponentName: z.string().nullable(),
  amountPaise: PaiseSchema,
  at: InstantSchema,
});
export type ReviewItem = z.infer<typeof ReviewItemSchema>;
