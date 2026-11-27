import { type Category, type CourtNumber, DeviceIdSchema, type Discipline, type Eligibility, type EntryId, type Pair, type Round, type ScoringRules, type SlotSource } from '../../../contract';

import { type Builder, cid, DOUBLES_RULES, type MatchPlay, placeInSlots, ROUND_ROBIN, SINGLES_RULES, type SideSpec, tid } from './builder';
import { iso, VENUE_TIME_ZONE } from './clock';
import { entryForm } from './forms';

const T = tid('kol26');

const group = (g: number): Round => ({ kind: 'group', group: g, number: null });
const quarter = (n: number): Round => ({ kind: 'quarter_final', group: null, number: n });
const semi = (n: number): Round => ({ kind: 'semi_final', group: null, number: n });
const FINAL: Round = { kind: 'final', group: null, number: null };
const fromGroup = (g: number, position: number): SlotSource => ({ type: 'group', group: g, position });
const winnerOf = (bracketMatchId: string): SlotSource => ({ type: 'winner', matchId: bracketMatchId });

/**
 * Kolkata Open 2026: live, day 3 of 4, four courts, groups then knockout. Rebuilt as entries with one pair
 * per player per category (C-16); the prototype's match ids, live scores and visible results are kept where
 * they are possible (D-C5 lists what moved).
 */
export function seedKolkata(b: Builder): void {
  const { clock, seed } = b;
  const category = (key: string, name: string, discipline: Discipline, eligibility: Eligibility, rules: ScoringRules): Category => ({
    id: cid(`kol26-${key}`),
    tournamentId: T,
    name,
    discipline,
    eligibility,
    maxEntries: 24,
    feePaise: 140_000,
    feeUnit: discipline === 'singles' ? 'player' : 'pair',
    isOffered: true,
    rules,
  });
  const md = category('md', "Men's doubles open", 'doubles', 'men', DOUBLES_RULES);
  const wd = category('wd', "Women's doubles", 'doubles', 'women', DOUBLES_RULES);
  const xd = category('xd35', 'Mixed doubles 3.5', 'mixed', 'mixed', DOUBLES_RULES);
  const ms = category('ms', "Men's singles", 'singles', 'men', SINGLES_RULES);

  seed.tournaments.push({
    id: T,
    name: 'Kolkata Open 2026',
    sport: 'pickleball',
    type: 'doubles',
    status: 'live',
    venue: { name: 'Flexon Arena, Salt Lake', timeZone: VENUE_TIME_ZONE },
    courtCount: 4,
    startsOn: clock.day(-2),
    endsOn: clock.day(1),
    format: { stage: 'groups', groupCount: 4, qualifiersPerGroup: 2, matchMinutes: 30, pointsPerWin: 2, firstMatchTime: '09:00', walkoverAfterMinutes: 10 },
    league: null,
    categories: [md, wd, xd, ms],
    extraRules: [{ label: 'Paddles', text: 'Approved paddles only, checked before play' }],
    champions: [],
    publishedAt: clock.at(-45, '10:00'),
    schedulePublishedAt: clock.at(-6, '18:00'),
    resultsPublishedAt: null,
    createdAt: clock.at(-46, '16:00'),
    updatedAt: clock.at(-6, '18:00'),
  });
  seed.forms.push({
    tournamentId: T,
    form: entryForm('doubles', {
      opensAt: clock.at(-41, '09:00'),
      closesAt: clock.at(-10, '23:59'),
      closedByOrganiserAt: null,
      approval: 'auto',
      whenFull: 'waitlist',
      collectsFee: true,
      refundPolicy: 'until_close',
      allowsPartnerRequests: true,
      partnerHoldHours: 48,
    }),
  });
  b.addAudit({ at: clock.at(-45, '10:00'), action: 'tournament_publish', tournamentId: T });
  b.addAudit({ at: clock.at(-10, '23:59'), action: 'entries_close', by: 'system', tournamentId: T });

  // Groups, each in finishing order where the group is over: the first two went through.
  let made = 0;
  const enter = (cat: Category, players: string[]): EntryId => {
    made += 1;
    // Two pairs paid at the desk; everyone else paid online.
    return b.addEntry({ tournamentId: T, category: cat, players, made: [-40 + (made % 28), `${10 + (made % 9)}:${made % 2 ? '15' : '40'}`], paid: made % 19 === 0 ? 'desk' : 'online' });
  };
  const groupsOf = (cat: Category, groups: string[][][]) => groups.map((g) => g.map((players) => enter(cat, players)));
  const mdGroups = groupsOf(md, [
    [['as', 'km'], ['rd', 'aj'], ['arnab-ghosh', 'sourav-dutta']],
    [['nb', 'dm'], ['vr', 'an'], ['joy-paul', 'ritwik-sarkar']],
    [['rahul-chatterjee', 'sayan-dey'], ['anirban-mitra', 'debojit-sen'], ['karan-bhatt', 'nikhil-lal']],
    [['subho-basu', 'tanmoy-kar'], ['abhishek-sinha', 'pritam-nag'], ['suman-saha', 'bikram-pal']],
  ]);
  const wdGroups = groupsOf(wd, [
    [['shreya-ray', 'diya-bose'], ['payel-mukherjee', 'rimi-ganguly'], ['sneha-banik', 'ankita-majumdar']],
    [['trisha-dasgupta', 'aditi-roy'], ['zoya-khan', 'farah-ahmed'], ['neha-agarwal', 'priya-jalan']],
    [['rk', 'ab'], ['kp', 'pg'], ['lakshmi-reddy', 'divya-menon']],
    [['ir', 'sq'], ['ts', 'mi'], ['mou-chakraborty', 'riddhi-biswas']],
  ]);
  // Group A is still being played. "Qureshi / Gupta" is Sana Qureshi with Rohit Gupta: a mixed pair (C-16).
  const xdGroups = groupsOf(xd, [
    [['rd', 'ir'], ['sq', 'rohit-gupta'], ['dm', 'ab'], ['aj', 'kp']],
    [['arnab-ghosh', 'shreya-ray'], ['sourav-dutta', 'payel-mukherjee'], ['joy-paul', 'rimi-ganguly'], ['ritwik-sarkar', 'sneha-banik']],
  ]);
  // Group B is still being played.
  const msGroups = groupsOf(ms, [
    [['anirban-mitra'], ['subho-basu'], ['rahul-chatterjee'], ['abhishek-sinha']],
    [['nb'], ['rd'], ['dm'], ['aj']],
  ]);

  for (const [cat, groups] of [[md, mdGroups], [wd, wdGroups], [xd, xdGroups], [ms, msGroups]] as const) {
    seed.draws.push({
      tournamentId: T,
      categoryId: cat.id,
      groupCount: groups.length === 4 ? 4 : 2,
      qualifiersPerGroup: 2,
      groups,
      manualOrder: [],
      status: 'confirmed',
      generatedAt: clock.at(-9, '11:00'),
      confirmedAt: clock.at(-8, '17:30'),
    });
    b.addAudit({ at: clock.at(-8, '17:30'), action: 'draw_confirm', tournamentId: T, after: { category: cat.name } });
  }
  b.addAudit({ at: clock.at(-6, '18:00'), action: 'schedule_publish', tournamentId: T });

  let number = 0;
  const nextId = () => `m${String((number += 1)).padStart(3, '0')}`;
  type Fixture = { cat: Category; round: Round; a: EntryId; b: EntryId; games: Pair[]; players: string[] };
  let fixtureCount = 0;
  /** A group match that was played, between two positions of the group. The better-placed entry won. */
  const played = (cat: Category, g: number, entries: EntryId[], first: number, second: number): Fixture => {
    fixtureCount += 1;
    // Every other match lists the pair the other way round, so side A does not always win.
    const [i, j] = fixtureCount % 2 === 0 ? [second, first] : [first, second];
    const [a, bEntry] = [entries[i], entries[j]];
    if (!a || !bEntry) throw new RangeError('kol26 seed: no such entry in the group');
    return {
      cat,
      round: group(g),
      a,
      b: bEntry,
      games: b.scoreline(i < j ? 0 : 1, cat.rules, fixtureCount),
      players: [...(b.entryPlayers.get(a) ?? []), ...(b.entryPlayers.get(bEntry) ?? [])],
    };
  };
  const addPlayed = (fixtures: Fixture[], day: number) =>
    placeInSlots(fixtures, clock.ms(day, '09:00'), 45, 4).forEach((f) =>
      b.addMatch({ id: nextId(), tournamentId: T, category: f.cat, round: f.round, court: f.court, startMs: f.startMs, sides: [{ entryId: f.a }, { entryId: f.b }], play: { state: 'done', games: f.games } }),
    );

  // Day 1: every group match of both doubles categories (groups of three).
  const dayOne: Fixture[] = [];
  (ROUND_ROBIN[3] ?? []).forEach((round) => {
    for (const [cat, groups] of [[md, mdGroups], [wd, wdGroups]] as const) {
      groups.forEach((entries, g) => round.forEach(([i, j]) => dayOne.push(played(cat, g, entries, i, j))));
    }
  });
  addPlayed(dayOne, -2);

  // Day 2: mixed Group B and singles Group A in full; three matches each of mixed Group A and singles Group B.
  const dayTwo: Fixture[] = [];
  const xdA = xdGroups[0] ?? [];
  const msB = msGroups[1] ?? [];
  const partDone: Fixture[][] = [
    [played(xd, 0, xdA, 0, 1), played(ms, 1, msB, 2, 3)], // Das / Roy beat Qureshi / Gupta; Malhotra beat Jain
    [played(xd, 0, xdA, 2, 3), played(ms, 1, msB, 0, 2)], // Malhotra / Bose beat Jain / Pillai; Banerjee beat Malhotra
    [played(xd, 0, xdA, 1, 2), played(ms, 1, msB, 1, 3)], // Qureshi / Gupta beat Malhotra / Bose; Das beat Jain
  ];
  (ROUND_ROBIN[4] ?? []).forEach((round, r) => {
    round.forEach(([i, j]) => dayTwo.push(played(xd, 1, xdGroups[1] ?? [], i, j), played(ms, 0, msGroups[0] ?? [], i, j)));
    dayTwo.push(...(partDone[r] ?? []));
  });
  addPlayed(dayTwo, -1);

  // Day 3, today, as the prototype shows it at 12:06 PM.
  const entry = (groups: EntryId[][], g: number, position: number): EntryId => {
    const found = groups[g]?.[position - 1];
    if (!found) throw new RangeError('kol26 seed: no such qualifier');
    return found;
  };
  /** A knockout side whose group is over: the entry, and where it came from. */
  const qualifier = (groups: EntryId[][], g: number, position: number): SideSpec => ({ entryId: entry(groups, g, position), source: fromGroup(g, position) });
  const today = (id: string, cat: Category, round: Round, court: CourtNumber, time: string, sides: [SideSpec, SideSpec], play: MatchPlay, extra: { bracketMatchId?: string; movedFrom?: [time: string, court: CourtNumber, movedAt: string] } = {}) =>
    b.addMatch({
      id,
      tournamentId: T,
      category: cat,
      round,
      court,
      startMs: clock.ms(0, time),
      sides,
      play,
      bracketMatchId: extra.bracketMatchId,
      movedFrom: extra.movedFrom ? { scheduledAt: clock.at(0, extra.movedFrom[0]), court: extra.movedFrom[1], movedAt: clock.at(0, extra.movedFrom[2]) } : null,
    });
  const xdSide = (position: number): SideSpec => ({ entryId: entry(xdGroups, 0, position) });
  const msSide = (position: number): SideSpec => ({ entryId: entry(msGroups, 1, position) });

  today('m091', md, quarter(2), 1, '09:30', [qualifier(mdGroups, 2, 1), qualifier(mdGroups, 3, 2)], { state: 'done', games: [[11, 4], [9, 11], [11, 8]] }, { bracketMatchId: 'r1m2' });
  today('m092', wd, quarter(1), 2, '09:30', [qualifier(wdGroups, 0, 1), qualifier(wdGroups, 1, 2)], { state: 'done', games: [[11, 6], [11, 3]] }, { bracketMatchId: 'r1m1' });
  today('m090', xd, group(0), 4, '09:30', [xdSide(1), xdSide(4)], { state: 'done', games: [[11, 7], [11, 9]] });
  today('m093', ms, group(1), 3, '10:15', [msSide(1), msSide(2)], { state: 'done', games: [[15, 12]] });
  today('m109', wd, quarter(3), 4, '10:30', [qualifier(wdGroups, 1, 1), qualifier(wdGroups, 0, 2)], { state: 'done', games: [[11, 9], [7, 11], [11, 6]] }, { bracketMatchId: 'r1m3' });
  // The three live matches, with the prototype's own rally sequences (audit section 4).
  today('m101', md, quarter(1), 1, '11:30', [qualifier(mdGroups, 0, 1), qualifier(mdGroups, 1, 2)], { state: 'live', rallies: '001001010101010110010110100100000010000101011101111001' }, { bracketMatchId: 'r1m1' });
  today('m102', wd, quarter(2), 2, '11:45', [qualifier(wdGroups, 2, 1), qualifier(wdGroups, 3, 2)], { state: 'live', rallies: '00100000011111000' }, { bracketMatchId: 'r1m2' });
  today('m103', ms, group(1), 3, '11:50', [msSide(2), msSide(3)], { state: 'live', rallies: '0000000111000101101' });
  today('m104', xd, group(0), 4, '12:30', [xdSide(4), xdSide(2)], { state: 'scheduled' });
  today('m106', wd, quarter(4), 2, '13:15', [qualifier(wdGroups, 3, 1), qualifier(wdGroups, 2, 2)], { state: 'scheduled' }, { bracketMatchId: 'r1m4' });
  // C-14: the court change and the move behind the prototype's two alerts are real events.
  today('m107', ms, group(1), 3, '14:00', [msSide(1), msSide(4)], { state: 'scheduled' }, { movedFrom: ['14:00', 4, '11:40'] });
  today('m108', md, quarter(4), 1, '14:45', [qualifier(mdGroups, 3, 1), qualifier(mdGroups, 2, 2)], { state: 'scheduled' }, { bracketMatchId: 'r1m4' });
  today('m105', md, quarter(3), 2, '15:00', [qualifier(mdGroups, 1, 1), qualifier(mdGroups, 0, 2)], { state: 'scheduled' }, { bracketMatchId: 'r1m3', movedFrom: ['13:15', 1, '12:05'] });
  today('m110', xd, group(0), 3, '17:00', [xdSide(1), xdSide(3)], { state: 'scheduled' });

  b.addAudit({ at: clock.at(0, '11:40'), action: 'move', tournamentId: T, matchId: seed.matches.find((m) => m.id === 'm107')?.id, before: { court: 4 }, after: { court: 3 }, reason: 'Court 4 is kept for the league tie' });
  b.addAudit({ at: clock.at(0, '12:05'), action: 'move', tournamentId: T, matchId: seed.matches.find((m) => m.id === 'm105')?.id, before: { court: 1, scheduledAt: clock.at(0, '13:15') }, after: { court: 2, scheduledAt: clock.at(0, '15:00') }, reason: 'Players asked for a later start' });
  for (const match of seed.matches.filter((m) => m.tournamentId === T && m.startedAt && Date.parse(m.scheduledAt) >= clock.ms(0, '00:00'))) {
    b.addAudit({ at: match.startedAt ?? match.scheduledAt, action: 'match_start', tournamentId: T, matchId: match.id });
    if (match.result) b.addAudit({ at: match.result.confirmedAt, action: 'confirm', by: { court: match.court }, tournamentId: T, matchId: match.id });
  }

  // Day 4, tomorrow: semi-finals and finals. A side is filled in once its group or its match is over.
  let lastId = 110;
  const tomorrow = (cat: Category, round: Round, bracketMatchId: string, court: CourtNumber, time: string, sides: [SideSpec, SideSpec]) =>
    b.addMatch({ id: `m${(lastId += 1)}`, tournamentId: T, category: cat, round, bracketMatchId, court, startMs: clock.ms(1, time), sides, play: { state: 'scheduled' } });
  const waits = (source: SlotSource): SideSpec => ({ entryId: null, source });
  tomorrow(md, semi(1), 'r2m1', 1, '10:00', [waits(winnerOf('r1m1')), { entryId: entry(mdGroups, 2, 1), source: winnerOf('r1m2') }]);
  tomorrow(md, semi(2), 'r2m2', 2, '10:00', [waits(winnerOf('r1m3')), waits(winnerOf('r1m4'))]);
  tomorrow(wd, semi(1), 'r2m1', 3, '10:00', [{ entryId: entry(wdGroups, 0, 1), source: winnerOf('r1m1') }, waits(winnerOf('r1m2'))]);
  tomorrow(wd, semi(2), 'r2m2', 4, '10:00', [{ entryId: entry(wdGroups, 1, 1), source: winnerOf('r1m3') }, waits(winnerOf('r1m4'))]);
  tomorrow(xd, semi(1), 'r1m1', 1, '11:00', [waits(fromGroup(0, 1)), qualifier(xdGroups, 1, 2)]);
  tomorrow(xd, semi(2), 'r1m2', 2, '11:00', [qualifier(xdGroups, 1, 1), waits(fromGroup(0, 2))]);
  tomorrow(ms, semi(1), 'r1m1', 3, '11:00', [qualifier(msGroups, 0, 1), waits(fromGroup(1, 2))]);
  tomorrow(ms, semi(2), 'r1m2', 4, '11:00', [waits(fromGroup(1, 1)), qualifier(msGroups, 0, 2)]);
  tomorrow(ms, FINAL, 'r2m1', 1, '14:00', [waits(winnerOf('r1m1')), waits(winnerOf('r1m2'))]);
  tomorrow(xd, FINAL, 'r2m1', 2, '14:30', [waits(winnerOf('r1m1')), waits(winnerOf('r1m2'))]);
  tomorrow(wd, FINAL, 'r3m1', 1, '15:15', [waits(winnerOf('r2m1')), waits(winnerOf('r2m2'))]);
  tomorrow(md, FINAL, 'r3m1', 1, '16:00', [waits(winnerOf('r2m1')), waits(winnerOf('r2m2'))]);

  // Courts 1 to 3 have a scorer online; nobody has opened Court 4's yet.
  seed.presence.push(
    ...([1, 2, 3] as const).map((court) => ({
      court,
      deviceId: DeviceIdSchema.parse(`device-court-${court}`),
      lastSeenAt: iso(clock.snapshotMs - 4000 - court * 1000),
      queuedCount: 0,
    })),
  );
}
