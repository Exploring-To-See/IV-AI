/** The FLEXON home's businesses (D-31): read by anyone, edited and put in order by an organiser, every change logged. */
import { type Business, channels } from '../../../contract';
import { type Ctx, audit, emit, fail, need } from '../ctx';
import { mediaRefById } from '../domain/media';
import type { BusinessRecord } from '../seed';

import type { Handlers } from './types';

const businessOf = (ctx: Ctx, record: BusinessRecord): Business => {
  const { photoId, ...rest } = record;
  return { ...rest, photo: mediaRefById(ctx.db, photoId) };
};
const homeOf = (ctx: Ctx) => ({ businesses: ctx.db.site.map((b) => businessOf(ctx, b)) });

export const site: Handlers<'site'> = {
  getHome: (_input, ctx) => homeOf(ctx),

  updateBusiness: (input, ctx) => {
    const record = need(ctx.db.site.find((b) => b.key === input.key), `business ${input.key}`);
    // FLEXON PLAY is the live product: it is never enquiry-only or coming soon.
    if (input.key === 'play' && input.status !== 'active') fail('play_status_locked', 'FLEXON PLAY is the live product and stays active', 'status');
    if (input.photoId !== null) {
      const photo = need(ctx.db.media.find((m) => m.id === input.photoId), `photo ${input.photoId}`);
      if (photo.purpose !== 'site_photo' || photo.ownerId !== input.key) fail('validation', 'That photo is not a picture of this business', 'photoId');
    }
    const before = { title: record.title, line: record.line, status: record.status, photoId: record.photoId, actionLabel: record.actionLabel };
    const after = { title: input.title, line: input.line, status: input.status, photoId: input.photoId, actionLabel: input.actionLabel ?? null };
    // A repeat of the same save changes nothing and logs nothing.
    if (JSON.stringify(before) === JSON.stringify(after)) return businessOf(ctx, record);
    Object.assign(record, after, { updatedAt: ctx.at });
    audit(ctx, 'site_edit', { before: { key: record.key, ...before }, after: { key: record.key, ...after } });
    emit(ctx, channels.siteHome, { type: 'home' });
    return businessOf(ctx, record);
  },

  reorderBusinesses: (input, ctx) => {
    const before = ctx.db.site.map((b) => b.key);
    if (before.join() === input.keys.join()) return homeOf(ctx);
    ctx.db.site = input.keys.map((key) => need(ctx.db.site.find((b) => b.key === key), `business ${key}`));
    audit(ctx, 'site_edit', { before: { order: before }, after: { order: input.keys } });
    emit(ctx, channels.siteHome, { type: 'home' });
    return homeOf(ctx);
  },
};
