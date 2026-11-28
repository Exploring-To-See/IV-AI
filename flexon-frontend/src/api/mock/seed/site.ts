import { type BusinessKey, MediaIdSchema, MediaSchema } from '../../../contract';

import type { Builder } from './builder';
import { ORGANISER } from './people';
import type { BusinessRecord } from './schema';

/**
 * The FLEXON home (D-31): the four businesses of `reference/docs/ecosystem.jpg`, in its order, with its lines.
 * PLAY's line drops the image's "App" (L-15) and names live scores. PLAY is active; BUILDS, EVENTS and VENUES
 * take enquiries (L-01). Each has its picture (the night stills of `docs/design/directions/home-v3/photos`, D-33, copied
 * into `assets/images/home`) as a seed photo of the organiser.
 */
const BUSINESSES: { key: BusinessKey; title: string; line: string; status: BusinessRecord['status']; bytes: number }[] = [
  { key: 'play', title: 'FLEXON PLAY', line: 'Tournaments, player profiles, registrations, live scores and rankings.', status: 'active', bytes: 105_184 },
  { key: 'builds', title: 'FLEXON BUILDS', line: 'Sports court construction, design, flooring, lighting and infrastructure.', status: 'enquire', bytes: 168_018 },
  { key: 'events', title: 'FLEXON EVENTS', line: 'Tournament planning, leagues, competitions and sports events.', status: 'enquire', bytes: 143_216 },
  { key: 'venues', title: 'FLEXON VENUES', line: 'Venue listings, court discovery, bookings and venue partnerships.', status: 'enquire', bytes: 122_376 },
];

/** The seed picture of a business is the photo with this id; its URL comes from `site-photos` (the file where it is served). */
const PREFIX = 'media-home-';
export const sitePhotoId = (key: BusinessKey): string => `${PREFIX}${key}`;
/** The business whose seed picture this media id is, or null. */
export function siteKeyOfPhoto(mediaId: string): BusinessKey | null {
  const key = mediaId.startsWith(PREFIX) ? mediaId.slice(PREFIX.length) : '';
  return BUSINESSES.some((b) => b.key === key) ? (key as BusinessKey) : null;
}

export function seedSite(b: Builder): void {
  const { clock, seed } = b;
  const at = clock.at(-30, '10:00');
  for (const { bytes, ...business } of BUSINESSES) {
    const id = MediaIdSchema.parse(sitePhotoId(business.key));
    seed.media.push(MediaSchema.parse({ id, purpose: 'site_photo', ownerId: business.key, mime: 'image/webp', bytes, width: 1024, height: 768, createdBy: ORGANISER.userId, createdAt: at }));
    seed.site.push({ ...business, photoId: id, actionLabel: null, updatedAt: at });
  }
}
