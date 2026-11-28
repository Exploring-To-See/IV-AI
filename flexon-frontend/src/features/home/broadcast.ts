/**
 * What the FLEXON home's first screen shows (D-31, D-32, D-33), worked out from the API's answers: the tile
 * order, each business's name, status and button, and the ticker's facts. Pure: no reads, no clock.
 */
import type { OutputOf } from '@/api/hooks';
import { eco } from '@/copy/eco';
import { play } from '@/copy/play';
import { fee, roundName } from '@/features/play/shared/format';

export type Business = OutputOf<'site', 'getHome'>['businesses'][number];
type TournamentView = OutputOf<'tournaments', 'get'>;
type MatchView = OutputOf<'matches', 'get'>;

/** The first open business takes the big tile; the others follow in the organiser's order (D-33). */
export function tilesOf<B extends Pick<Business, 'status'>>(list: readonly B[]): B[] {
  const open = list.findIndex((b) => b.status === 'active');
  const hero = list[open < 0 ? 0 : open];
  return hero ? [hero, ...list.filter((b) => b !== hero)] : [];
}

/** "FLEXON PLAY" is drawn as the FLEXON channel tag and the big word PLAY; any other name is the big word. */
export function nameOf(title: string): { tag: string | null; word: string } {
  const m = /^FLEXON\s+(\S.*)$/i.exec(title.trim());
  const word = m?.[1];
  return word ? { tag: 'FLEXON', word } : { tag: null, word: title.trim() };
}

export const statusOf = (status: Business['status']): string => eco.home.status[status];

/** The tile's button: the organiser's own label, or the status's (D-31). */
export const actionOf = (b: Pick<Business, 'key' | 'status' | 'actionLabel'>): string =>
  b.actionLabel ??
  (b.status === 'active' ? (b.key === 'play' ? eco.home.action.play : eco.home.action.active) : eco.home.action[b.status]);

/** Whole calendar days from one venue date to another (`YYYY-MM-DD`). */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export type TickerTournament = Pick<TournamentView, 'name' | 'status' | 'entryPhase' | 'liveMatchCount' | 'startsOn' | 'day'> & {
  id: string;
  venue: Pick<TournamentView['venue'], 'name'>;
  places: Pick<TournamentView['places'], 'left' | 'isFull'>;
  share: Pick<TournamentView['share'], 'feeFromPaise' | 'feeUnit'>;
};
export type TickerMatch = Pick<MatchView, 'status' | 'court' | 'categoryName' | 'round'> & { id: string; tournamentId: string };
export type TickerItem = { key: string; kind: 'event' | 'live'; title: string; detail: string };

/**
 * The ticker's facts, all from FLEXON PLAY's API: each live tournament (busiest first) with its day and venue,
 * the busiest one's live courts and how many of today's matches are played, then each upcoming tournament with
 * when it starts and, while entries are open, its fee and places. Nothing that was not read is said.
 */
export function tickerOf({
  tournaments,
  live,
  today,
  venueDate,
}: {
  tournaments: readonly TickerTournament[];
  live: readonly TickerMatch[];
  /** Today's matches of the busiest live tournament: played and in all. */
  today: { done: number; of: number } | null;
  venueDate: string | null;
}): TickerItem[] {
  const t = eco.home.ticker;
  const items: TickerItem[] = [];
  const onNow = tournaments.filter((x) => x.status === 'live').sort((a, b) => b.liveMatchCount - a.liveMatchCount);
  onNow.forEach((x, i) => {
    items.push({ key: `t-${x.id}`, kind: 'event', title: x.name, detail: x.day ? t.day(play.day.ofEvent(x.day.number, x.day.of), x.venue.name) : x.venue.name });
    for (const m of live.filter((m) => m.status === 'live' && m.tournamentId === x.id).sort((a, b) => a.court - b.court)) {
      items.push({ key: `m-${m.id}`, kind: 'live', title: t.live, detail: t.court(m.court, m.categoryName, roundName(m.round)) });
    }
    if (i === 0 && today && today.of > 0) items.push({ key: `d-${x.id}`, kind: 'event', title: t.today, detail: t.played(today.done, today.of) });
  });
  const next = tournaments.filter((x) => x.status === 'upcoming').sort((a, b) => a.startsOn.localeCompare(b.startsOn));
  for (const x of next) {
    items.push({ key: `n-${x.id}`, kind: 'event', title: t.nextUp, detail: venueDate ? t.startsIn(x.name, daysBetween(venueDate, x.startsOn)) : x.name });
    if (x.entryPhase !== 'open') continue;
    const price = x.share.feeFromPaise !== null && x.share.feeUnit ? fee(x.share.feeFromPaise, x.share.feeUnit) : null;
    items.push({ key: `e-${x.id}`, kind: 'event', title: t.entriesOpen, detail: x.places.isFull ? t.full(price) : t.places(price, x.places.left) });
  }
  return items;
}
