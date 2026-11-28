import { useEffect } from 'react';

import { useApi, useApiQuery } from '@/api/hooks';

import { tickerOf, type TickerItem } from './broadcast';

/** Every live match, for the ticker's courts. */
const LIVE_READ = { status: 'live', limit: 20 } as const;

/**
 * The home ticker's facts (D-33), read from FLEXON PLAY's API: the tournaments, the live matches, the venue's date,
 * and today's matches of the busiest live tournament (two counts: all of them, and the completed ones). Kept current
 * by each live or upcoming tournament's channel: scores patch in place; anything else (a match starting or ending,
 * an entry) reads again. Empty until the first reads are in.
 */
export function useTicker(): TickerItem[] {
  const client = useApi();
  const tournaments = useApiQuery('tournaments', 'list', { limit: 50 });
  const live = useApiQuery('matches', 'list', LIVE_READ);
  const clock = useApiQuery('system', 'now', undefined, { live: false });
  const list = tournaments.data?.items ?? [];
  const main = list.filter((t) => t.status === 'live').sort((a, b) => b.liveMatchCount - a.liveMatchCount)[0];
  const venueDate = clock.data?.venueDate ?? null;
  const day = { tournamentId: main?.id, day: venueDate ?? undefined, limit: 1 };
  const enabled = Boolean(main && venueDate);
  const all = useApiQuery('matches', 'list', day, { enabled });
  const done = useApiQuery('matches', 'list', { ...day, status: 'completed' }, { enabled });

  const watched = list
    .filter((t) => t.status === 'live' || t.status === 'upcoming')
    .map((t) => t.id)
    .join(',');
  const { refetch: t1 } = tournaments;
  const { refetch: t2 } = live;
  const { refetch: t3 } = all;
  const { refetch: t4 } = done;
  useEffect(() => {
    if (!watched) return;
    const again = (event: { type: string }) => {
      if (event.type === 'score') return;
      void t1();
      void t2();
      if (!enabled) return;
      void t3();
      void t4();
    };
    const offs = watched.split(',').map((id) => client.realtime.subscribe(`tournament:${id}`, again));
    return () => offs.forEach((off) => off());
  }, [client, watched, enabled, t1, t2, t3, t4]);

  const today = enabled && all.data && done.data ? { done: done.data.total, of: all.data.total } : null;
  return tickerOf({ tournaments: list, live: live.data?.items ?? [], today, venueDate });
}
