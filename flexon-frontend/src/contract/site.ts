import { z } from 'zod';

import { InstantSchema } from './common';
import { MediaIdSchema } from './ids';
import { MediaRefSchema } from './media';

/**
 * FLEXON home (D-31): the four businesses, in the organiser's order. Anyone reads them (`site.getHome`); an
 * organiser edits each one's name, one line, status, picture and action label from Set-up, and the order.
 * FLEXON PLAY is the live product, so its status is always `active` (`play_status_locked`).
 */
export const BusinessKeySchema = z.enum(['play', 'builds', 'events', 'venues']);
export type BusinessKey = z.infer<typeof BusinessKeySchema>;

/**
 * `active`: open now (PLAY opens `/play`). `enquire`: information and an enquiry form (L-01).
 * `coming_soon`: shown, not yet offered: the tile says "Coming soon" and opens nothing.
 */
export const BusinessStatusSchema = z.enum(['active', 'enquire', 'coming_soon']);
export type BusinessStatus = z.infer<typeof BusinessStatusSchema>;

/** The longest one line a business has: one sentence. */
export const BUSINESS_LINE_MAX = 140;
export const BUSINESS_TITLE_MAX = 40;
export const BUSINESS_ACTION_MAX = 30;

export const BusinessTitleSchema = z.string().trim().min(2).max(BUSINESS_TITLE_MAX);
export const BusinessLineSchema = z.string().trim().min(10).max(BUSINESS_LINE_MAX);
/** The tile's own action label; null uses the status's ("Enter PLAY", "Enquire", "Coming soon"). */
export const BusinessActionSchema = z.string().trim().min(2).max(BUSINESS_ACTION_MAX);

/** One business as every read returns it, with its picture ready to show. */
export const BusinessSchema = z.object({
  key: BusinessKeySchema,
  title: BusinessTitleSchema,
  line: BusinessLineSchema,
  status: BusinessStatusSchema,
  photo: MediaRefSchema.nullable(),
  actionLabel: BusinessActionSchema.nullable(),
  updatedAt: InstantSchema,
});
export type Business = z.infer<typeof BusinessSchema>;

/** The home's businesses, in order: always the four, each once. */
export const SiteHomeSchema = z.object({ businesses: z.array(BusinessSchema).length(4) });
export type SiteHome = z.infer<typeof SiteHomeSchema>;

/**
 * One business's fields, all of them: what the editor's sheet saves. `photoId` is a `site_photo` uploaded for
 * this business (`media.upload` with `ownerId` the key), or null for none.
 */
export const UpdateBusinessInputSchema = z.object({
  key: BusinessKeySchema,
  title: BusinessTitleSchema,
  line: BusinessLineSchema,
  status: BusinessStatusSchema,
  photoId: MediaIdSchema.nullable(),
  actionLabel: BusinessActionSchema.nullable().optional(),
});
export type UpdateBusinessInput = z.infer<typeof UpdateBusinessInputSchema>;

/** The new order: each of the four keys exactly once. */
export const ReorderBusinessesInputSchema = z.object({
  keys: z
    .array(BusinessKeySchema)
    .length(4)
    .refine((keys) => new Set(keys).size === keys.length, 'Each business appears once'),
});
export type ReorderBusinessesInput = z.infer<typeof ReorderBusinessesInputSchema>;
