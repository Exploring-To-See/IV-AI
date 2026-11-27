import { z } from 'zod';

import { InstantSchema, PhoneSchema, UrlSchema } from './common';
import { CourtNumberSchema } from './ids';

/** A referee's 4-digit PIN. It only ever travels inwards: no read schema has a PIN or its hash. */
export const PinSchema = z.string().regex(/^\d{4}$/);

/** A court's live stream: a YouTube link, nothing else (C-38: it is embedded beside the score). */
export const StreamUrlSchema = UrlSchema.regex(/^https:\/\/((www|m)\.)?(youtube\.com|youtu\.be)\//, { message: 'Use a YouTube link' });

/** What organisers see in Setup. */
export const CourtSchema = z.object({
  number: CourtNumberSchema,
  refereeName: z.string().min(1).max(80),
  refereeMobile: PhoneSchema.nullable(),
  /** The court's YouTube live link. */
  streamUrl: StreamUrlSchema.nullable(),
  hasPin: z.boolean(),
  pinSetAt: InstantSchema.nullable(),
});
export type Court = z.infer<typeof CourtSchema>;

/** What everyone may see: the referee login picker and the Watch tab. */
export const CourtPublicSchema = CourtSchema.pick({ number: true, streamUrl: true });
export type CourtPublic = z.infer<typeof CourtPublicSchema>;

export const UpsertCourtInputSchema = z.object({
  court: CourtNumberSchema,
  refereeName: CourtSchema.shape.refereeName,
  refereeMobile: PhoneSchema.nullable(),
});

/** With `pin`: set it. Without: the backend makes one and sends it to the referee's mobile (C-22). */
export const SetPinInputSchema = z.object({ court: CourtNumberSchema, pin: PinSchema.optional() });

export const RemoveCourtInputSchema = z.object({ court: CourtNumberSchema });

export const UpdateStreamsInputSchema = z.object({
  streams: z.array(z.object({ court: CourtNumberSchema, streamUrl: StreamUrlSchema.nullable() })),
});
