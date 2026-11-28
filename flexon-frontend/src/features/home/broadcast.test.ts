import { actionOf, daysBetween, nameOf, statusOf, tickerOf, tilesOf, type TickerMatch, type TickerTournament } from './broadcast';

type B = Parameters<typeof actionOf>[0];
const biz = (key: B['key'], status: B['status'], over: Partial<B> = {}): B => ({ key, status, actionLabel: null, ...over });

const tour = (id: string, over: Partial<TickerTournament> = {}): TickerTournament => ({
  id,
  name: `${id} 2026`,
  status: 'upcoming',
  entryPhase: 'not_open',
  liveMatchCount: 0,
  startsOn: '2026-11-21',
  day: null,
  venue: { name: 'Flexon Arena, Salt Lake' },
  places: { left: 30, isFull: false },
  share: { feeFromPaise: 140_000, feeUnit: 'pair' },
  ...over,
});
const match = (id: string, court: number, over: Partial<TickerMatch> = {}): TickerMatch => ({
  id,
  tournamentId: 'kol',
  status: 'live',
  court,
  categoryName: "Men's doubles open",
  round: { kind: 'quarter_final', group: null, number: court },
  ...over,
});

describe('tilesOf', () => {
  it('puts the first open business on the big tile and keeps the organiser order for the rest', () => {
    const list = [biz('builds', 'enquire'), biz('play', 'active'), biz('events', 'coming_soon'), biz('venues', 'enquire')];
    expect(tilesOf(list).map((b) => b.key)).toEqual(['play', 'builds', 'events', 'venues']);
    const moved = [biz('play', 'active'), biz('builds', 'enquire'), biz('venues', 'enquire'), biz('events', 'enquire')];
    expect(tilesOf(moved).map((b) => b.key)).toEqual(['play', 'builds', 'venues', 'events']);
  });

  it('falls back to the first business when none is open, and is empty for no businesses', () => {
    expect(tilesOf([biz('builds', 'enquire'), biz('events', 'enquire')]).map((b) => b.key)).toEqual(['builds', 'events']);
    expect(tilesOf([])).toEqual([]);
  });
});

describe('nameOf, statusOf, actionOf', () => {
  it('splits FLEXON off the name as the channel tag', () => {
    expect(nameOf('FLEXON PLAY')).toEqual({ tag: 'FLEXON', word: 'PLAY' });
    expect(nameOf('  flexon  Venues ')).toEqual({ tag: 'FLEXON', word: 'Venues' });
    expect(nameOf('Court hire')).toEqual({ tag: null, word: 'Court hire' });
    expect(nameOf('FLEXON')).toEqual({ tag: null, word: 'FLEXON' });
  });

  it('says the status in the approved words (D-33)', () => {
    expect(statusOf('active')).toBe('Open now');
    expect(statusOf('enquire')).toBe('Taking enquiries');
    expect(statusOf('coming_soon')).toBe('Coming soon');
  });

  it("uses the organiser's button label, else the status's", () => {
    expect(actionOf(biz('play', 'active'))).toBe('Enter PLAY');
    expect(actionOf(biz('builds', 'active'))).toBe('Find out more');
    expect(actionOf(biz('events', 'enquire'))).toBe('Enquire');
    expect(actionOf(biz('venues', 'coming_soon'))).toBe('Coming soon');
    expect(actionOf(biz('venues', 'enquire', { actionLabel: 'Ask us' }))).toBe('Ask us');
  });
});

describe('daysBetween', () => {
  it('counts calendar days', () => {
    expect(daysBetween('2026-10-28', '2026-11-21')).toBe(24);
    expect(daysBetween('2026-10-28', '2026-10-28')).toBe(0);
    expect(daysBetween('2026-12-31', '2027-01-01')).toBe(1);
  });
});

describe('tickerOf', () => {
  it('reads the live tournament, its courts, the day so far, other live events and what is next', () => {
    const items = tickerOf({
      tournaments: [
        tour('diwali', { entryPhase: 'open' }),
        tour('league', { status: 'live', liveMatchCount: 0, day: { number: 2, of: 9 } }),
        tour('kol', { status: 'live', liveMatchCount: 2, entryPhase: 'closed', day: { number: 3, of: 4 } }),
        tour('old', { status: 'completed' }),
      ],
      live: [match('m2', 2, { categoryName: "Women's doubles" }), match('m1', 1), match('x', 1, { tournamentId: 'other' })],
      today: { done: 19, of: 42 },
      venueDate: '2026-10-28',
    });
    expect(items.map((i) => [i.kind, i.title, i.detail])).toEqual([
      ['event', 'kol 2026', 'Day 3 of 4 · Flexon Arena, Salt Lake'],
      ['live', 'Live', "Court 1 · Men's doubles open · Quarter-final 1"],
      ['live', 'Live', "Court 2 · Women's doubles · Quarter-final 2"],
      ['event', 'Today', '19 of 42 matches played'],
      ['event', 'league 2026', 'Day 2 of 9 · Flexon Arena, Salt Lake'],
      ['event', 'Next up', 'diwali 2026 · in 24 days'],
      ['event', 'Entries open', '₹1,400 per pair · 30 places left'],
    ]);
    expect(new Set(items.map((i) => i.key)).size).toBe(items.length);
  });

  it('leaves out what it does not know, and says when entries are full', () => {
    const items = tickerOf({
      tournaments: [tour('diwali', { entryPhase: 'open', places: { left: 0, isFull: true }, share: { feeFromPaise: null, feeUnit: null } })],
      live: [],
      today: null,
      venueDate: null,
    });
    expect(items.map((i) => [i.title, i.detail])).toEqual([
      ['Next up', 'diwali 2026'],
      ['Entries open', 'Full'],
    ]);
    expect(tickerOf({ tournaments: [], live: [], today: null, venueDate: null })).toEqual([]);
  });

  it('says tomorrow and today for the next tournament', () => {
    const next = (startsOn: string) => tickerOf({ tournaments: [tour('t', { startsOn })], live: [], today: null, venueDate: '2026-10-28' })[0]?.detail;
    expect(next('2026-10-29')).toBe('t 2026 · tomorrow');
    expect(next('2026-10-28')).toBe('t 2026 · today');
  });
});
