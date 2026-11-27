import type { RealtimeApi } from '../client';

import { NotImplemented } from './not-implemented';

/**
 * Supabase Realtime. Who may listen to which channel, and what feeds it, is `channelCatalogue` in
 * `src/contract/realtime.ts`; every payload is checked against `channelEventSchemas` before it reaches a handler.
 */
export const realtime: RealtimeApi = {
  /**
   * Realtime: `supabase.channel(name)`; broadcast for `match`, `court`, `tournament` and `organiser`, Postgres
   * changes for `alerts`, private channels for `team` and `organiser`. Access: Realtime authorization
   * (`realtime.messages` RLS) by channel prefix; a refused join reports `forbidden` to `onError`. Until it is
   * written this delivers nothing and reports `not_implemented` to `onError`: it never throws into a view.
   */
  subscribe: (_channel, _handler, onError) => {
    const result = new NotImplemented('realtime.subscribe').toResult();
    if (!result.ok) onError?.(result.error);
    return () => {};
  },
  /**
   * Realtime: the socket's `onOpen`, `onClose` and `onError`, plus the browser's online and offline events.
   * Access: anyone. Until it is written the status is always `offline`.
   */
  onStatus: (handler) => {
    handler('offline');
    return () => {};
  },
};
