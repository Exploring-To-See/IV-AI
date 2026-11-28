import type { SiteApi } from '../client';

import { NotImplemented } from './not-implemented';

/** The FLEXON home's four businesses (D-31). */
export const site = {
  /**
   * Tables: `site_businesses` ordered by `position`, with each `photo_media_id`'s public URL from the `site-media`
   * bucket. Access: anyone (`select` for `anon` and `authenticated`). Realtime: `site:home` (`home`).
   */
  getHome: () => {
    throw new NotImplemented('site.getHome');
  },
  /**
   * RPC `update_site_business(key, title, line, status, photo_id, action_label)` (security definer): refuses a status
   * other than `active` for `play` (`play_status_locked`, also a check constraint), checks the photo is a
   * `site_photo` of the key, updates the row and writes `audit_log` (`site_edit`, before and after).
   * Access: organiser role (`is_organiser()`). Realtime: `site:home` (`home`, from the table's trigger).
   */
  updateBusiness: () => {
    throw new NotImplemented('site.updateBusiness');
  },
  /**
   * RPC `reorder_site_businesses(keys)` (security definer): sets `position` for the four keys in one statement
   * (each key once) and writes `audit_log` (`site_edit`, the order before and after). Access: organiser role
   * (`is_organiser()`). Realtime: `site:home` (`home`, from the table's trigger).
   */
  reorderBusinesses: () => {
    throw new NotImplemented('site.reorderBusinesses');
  },
} satisfies SiteApi;
