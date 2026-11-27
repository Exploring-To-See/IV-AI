import type { EnquiriesApi } from '../client';

import { NotImplemented } from './not-implemented';

/** Enquiries from FLEXON BUILDS, EVENTS and VENUES. */
export const enquiries = {
  /**
   * Edge Function: `create-enquiry` (rate limit by device and IP) inserts into `enquiries`, unique on `client_id`.
   * Access: anyone. Realtime: `organiser:entries` (`enquiry`).
   */
  create: () => {
    throw new NotImplemented('enquiries.create');
  },
  /**
   * Tables: `enquiries`. Access: organiser role (`is_organiser()`). Realtime: `organiser:entries` (`enquiry`).
   */
  list: () => {
    throw new NotImplemented('enquiries.list');
  },
} satisfies EnquiriesApi;
