/*
 * The one dataset every style shows. Every value comes from the mock seed (src/api/mock/seed/) built for the
 * matchday 29 Nov 2026 at its 12:06 PM snapshot, and from the scoring engine (src/lib/scoring) replaying the
 * seeded rally logs. Dates follow the rolling matchday (D-04): today is day 3 of the Kolkata Open.
 * Nothing here is invented; where the seed has no value, the screens leave it out.
 */
const D = {
  snapshot: '12:06 PM',
  today: 'Sunday 29 Nov',

  // site.ts: the four businesses (D-32), PLAY active, the other three on enquire (no Coming soon in the seed).
  businesses: [
    { key: 'play', name: 'PLAY', title: 'FLEXON PLAY', line: 'Tournaments, player profiles, registrations, live scores and rankings.', status: 'active', chip: 'Open now', action: 'Enter PLAY', pc: '#1F4FD1', pcs: '#15389C' },
    { key: 'builds', name: 'BUILDS', title: 'FLEXON BUILDS', line: 'Sports court construction, design, flooring, lighting and infrastructure.', status: 'enquire', action: 'Enquire', pc: '#15724A', pcs: '#0E5236' },
    { key: 'events', name: 'EVENTS', title: 'FLEXON EVENTS', line: 'Tournament planning, leagues, competitions and sports events.', status: 'enquire', action: 'Enquire', pc: '#A05600', pcs: '#7A4200' },
    { key: 'venues', name: 'VENUES', title: 'FLEXON VENUES', line: 'Venue listings, court discovery, bookings and venue partnerships.', status: 'enquire', action: 'Enquire', pc: '#6638CC', pcs: '#472498' },
  ],

  // site.ts seedSiteTicker + features/home/broadcast.ts wording (D-35): automatic facts, then the organiser's message.
  ticker: [
    { kind: 'event', title: 'Kolkata Open 2026', detail: 'Day 3 of 4 · Flexon Arena, Salt Lake' },
    { kind: 'live', title: 'Live', detail: "Court 1 · Men's doubles open · Quarter-final 1" },
    { kind: 'live', title: 'Live', detail: "Court 2 · Women's doubles · Quarter-final 2" },
    { kind: 'live', title: 'Live', detail: "Court 3 · Men's singles · Group B" },
    { kind: 'event', title: 'Today', detail: '19 of 42 matches played' },
    { kind: 'event', title: 'Flexon Team League 2026', detail: 'Day 2 of 9 · Flexon Arena, Salt Lake' },
    { kind: 'event', title: 'Next up', detail: 'Diwali Doubles Bash 2026 · in 24 days' },
    { kind: 'event', title: 'Entries open', detail: 'Diwali Doubles Bash 2026 · ₹1,400 per pair · 30 places left' },
    { kind: 'message', title: null, detail: 'Diwali Doubles Bash 2026: entries close 17 Dec' },
  ],

  kolkata: {
    name: 'Kolkata Open 2026', short: 'Kolkata Open', dates: '27 to 30 Nov', day: 'Day 3 of 4', venue: 'Flexon Arena, Salt Lake',
    courts: 4, played: 19, total: 42, onCourt: 3, nextStart: '12:30 PM', onTime: true,
    // tournament categories in seed order; md21 is the seed's one-game category (REF-015)
    categories: ["Men's doubles open", "Women's doubles", 'Mixed doubles 3.5', "Men's singles", "Men's doubles to 21"],
    // matches per day, counted from the seed
    days: [{ d: 'Fri', n: '27', label: 'Day 1', count: 24 }, { d: 'Sat', n: '28', label: 'Day 2', count: 14 }, { d: 'Sun', n: '29', label: 'Day 3', today: true, count: 42 }, { d: 'Mon', n: '30', label: 'Day 4', count: 21 }],
  },

  // The three live matches at 12:06 PM: scores, server and call from replay() of the seeded logs.
  live: [
    {
      id: 'm101', court: 1, cat: "Men's doubles open", round: 'Quarter-final 1', ref: 'S. Ghosh', stream: true, minutes: 34, planned: 30, started: '11:31 AM',
      a: { short: 'Sen / Mehta', players: ['Aarav Sen', 'Kabir Mehta'] }, b: { short: 'Rao / Nair', players: ['Vikram Rao', 'Arjun Nair'] },
      games: [[11, 5]], pts: [6, 6], gamesWon: [1, 0], gameNo: 2, serving: 0, server: 2, call: '6–6–2',
      status: 'Game 2. Sen / Mehta serving, second server', format: 'Best of 3 games to 11, side-out scoring',
    },
    {
      id: 'm102', court: 2, cat: "Women's doubles", round: 'Quarter-final 2', ref: 'P. Dutta', stream: true, minutes: 12, planned: 30, started: '11:54 AM',
      a: { short: 'Kapoor / Bose', players: ['Riya Kapoor', 'Ananya Bose'] }, b: { short: 'Shah / Iyer', players: ['Tanvi Shah', 'Meera Iyer'] },
      games: [], pts: [7, 3], gamesWon: [0, 0], gameNo: 1, serving: 0, server: 1, call: '7–3–1',
      status: 'Game 1. Kapoor / Bose serving, first server', format: 'Best of 3 games to 11, side-out scoring',
    },
    {
      id: 'm103', court: 3, cat: "Men's singles", round: 'Group B', ref: 'A. Paul', stream: true, minutes: 13, planned: 30, started: '11:53 AM',
      a: { short: 'Das', players: ['Rohan Das'] }, b: { short: 'Malhotra', players: ['Dev Malhotra'] },
      games: [], pts: [12, 7], gamesWon: [0, 0], gameNo: 1, serving: 1, server: 1, call: '7–12',
      status: 'One game to 15, rally scoring. Malhotra serving', format: 'One game to 15, rally scoring',
    },
  ],

  // Court 1's next match after the quarter-final (m111).
  court1Next: { time: '1:00 PM', a: 'Ghosh / Ray', b: 'Dutta / Mukherjee', cat: 'Mixed doubles 3.5', round: 'Group B' },
  // Court 4 is free; its next match (m104) and its referee.
  court4: { court: 4, ref: 'R. Sarkar', stream: false, next: { time: '12:30 PM', a: 'Jain / Pillai', b: 'Qureshi / Gupta', cat: 'Mixed doubles 3.5', round: 'Group A' } },

  // m101 in detail: stats() and the last 18 rallies of the log (call after the rally), newest first.
  m101: {
    stats: [
      { label: 'Points won on serve', a: 17, b: 11 },
      { label: 'Longest run of rallies', a: 6, b: 4 },
      { label: 'Side outs won', a: 7, b: 6 },
    ],
    rallies: 54,
    // last 24 rallies: winner side (0 Sen / Mehta, 1 Rao / Nair), P = a point, s = side out or second server
    momentum: ['0P', '0P', '0s', '0P', '1s', '0P', '0P', '0P', '0P', '1s', '0s', '1P', '0s', '1s', '1s', '1P', '0s', '1P', '1P', '1P', '1P', '0s', '0P', '1s'],
    feed: [
      { t: '12:05 PM', w: 1, call: '6–6–2', what: 'Second server' },
      { t: '12:04 PM', w: 0, call: '6–6–1', what: 'Point' },
      { t: '12:04 PM', w: 0, call: '5–6–1', what: 'Side out' },
      { t: '12:04 PM', w: 1, call: '6–5–2', what: 'Point' },
      { t: '12:03 PM', w: 1, call: '5–5–2', what: 'Point' },
      { t: '12:02 PM', w: 1, call: '4–5–2', what: 'Point' },
      { t: '12:02 PM', w: 1, call: '3–5–2', what: 'Point' },
      { t: '12:01 PM', w: 0, call: '2–5–2', what: 'Second server' },
      { t: '12:01 PM', w: 1, call: '2–5–1', what: 'Point' },
      { t: '12:00 PM', w: 1, call: '1–5–1', what: 'Side out' },
      { t: '11:59 AM', w: 1, call: '5–1–2', what: 'Second server' },
      { t: '11:58 AM', w: 0, call: '5–1–1', what: 'Side out' },
      { t: '11:58 AM', w: 1, call: '1–5–2', what: 'Point' },
      { t: '11:57 AM', w: 0, call: '0–5–2', what: 'Second server' },
      { t: '11:57 AM', w: 1, call: '0–5–1', what: 'Side out' },
      { t: '11:56 AM', w: 0, call: '5–0–2', what: 'Point' },
      { t: '11:55 AM', w: 0, call: '4–0–2', what: 'Point' },
      { t: '11:55 AM', w: 0, call: '3–0–2', what: 'Point' },
    ],
  },

  // Today's schedule rows (kolkata.ts), in time order, for the tournament page. s: done | live | next.
  schedule: [
    { t: '9:30 AM', c: 1, cat: "Men's doubles open", round: 'Quarter-final 2', a: 'Chatterjee / Dey', b: 'Sinha / Nag', s: 'done', score: '11–4, 9–11, 11–8', win: 0 },
    { t: '9:30 AM', c: 2, cat: "Women's doubles", round: 'Quarter-final 1', a: 'Ray / Bose', b: 'Khan / Ahmed', s: 'done', score: '11–6, 11–3', win: 0 },
    { t: '10:30 AM', c: 4, cat: "Women's doubles", round: 'Quarter-final 3', a: 'Dasgupta / Roy', b: 'Mukherjee / Ganguly', s: 'done', score: '11–9, 7–11, 11–6', win: 0 },
    { t: '11:15 AM', c: 3, cat: "Men's singles", round: 'Group D', a: 'Verma', b: 'Agarwal', s: 'done', score: '15–9', win: 0 },
    { t: '11:30 AM', c: 1, cat: "Men's doubles open", round: 'Quarter-final 1', a: 'Sen / Mehta', b: 'Rao / Nair', s: 'live', score: '6–6', games: '1–0', serving: 0 },
    { t: '11:45 AM', c: 2, cat: "Women's doubles", round: 'Quarter-final 2', a: 'Kapoor / Bose', b: 'Shah / Iyer', s: 'live', score: '7–3', games: '0–0', serving: 0 },
    { t: '11:50 AM', c: 3, cat: "Men's singles", round: 'Group B', a: 'Das', b: 'Malhotra', s: 'live', score: '12–7', serving: 1 },
    { t: '12:30 PM', c: 4, cat: 'Mixed doubles 3.5', round: 'Group A', a: 'Jain / Pillai', b: 'Qureshi / Gupta', s: 'next' },
    { t: '1:00 PM', c: 1, cat: 'Mixed doubles 3.5', round: 'Group B', a: 'Ghosh / Ray', b: 'Dutta / Mukherjee', s: 'next' },
    { t: '1:00 PM', c: 4, cat: 'Mixed doubles 3.5', round: 'Group B', a: 'Sarkar / Banik', b: 'Paul / Ganguly', s: 'next' },
    { t: '1:15 PM', c: 2, cat: "Women's doubles", round: 'Quarter-final 4', a: 'Chakraborty / Biswas', b: 'Reddy / Menon', s: 'next' },
    { t: '1:30 PM', c: 1, cat: 'Mixed doubles 3.5', round: 'Group C', a: 'Reddy / Bose', b: 'Jalan / Dasgupta', s: 'next' },
  ],

  // Up next for the organiser (Today's upNext): the first four not started.
  upNext: [
    { t: '12:30 PM', c: 4, cat: 'Mixed doubles 3.5, Group A', a: 'Jain / Pillai', b: 'Qureshi / Gupta', start: true },
    { t: '1:00 PM', c: 1, cat: 'Mixed doubles 3.5, Group B', a: 'Ghosh / Ray', b: 'Dutta / Mukherjee' },
    { t: '1:00 PM', c: 4, cat: 'Mixed doubles 3.5, Group B', a: 'Sarkar / Banik', b: 'Paul / Ganguly' },
    { t: '1:15 PM', c: 2, cat: "Women's doubles, Quarter-final 4", a: 'Chakraborty / Biswas', b: 'Reddy / Menon' },
  ],

  // Needs you at 12:06 PM (mock domain/board.ts): the two Diwali entries waiting for review. Refunds: one request.
  needs: [
    { title: 'Gupta / Pillai', meta: "Women's doubles 3.5 · Diwali Doubles Bash 2026", kind: 'Entry to review' },
    { title: 'Banerjee / Roy', meta: 'Mixed doubles open · Diwali Doubles Bash 2026', kind: 'Entry to review' },
  ],
  refund: { who: 'Malhotra / Majumdar', amount: '₹1,400', reason: 'Injury', tournament: 'Diwali Doubles Bash 2026' },
  organiser: { name: 'S. Mukherjee', initials: 'SM' },

  diwali: {
    name: 'Diwali Doubles Bash 2026', dates: '23 to 24 Dec', d: '23', mo: 'Dec', venue: 'Flexon Arena, Salt Lake', fee: '₹1,400', unit: 'per pair',
    taken: 50, places: 80, left: 30, closes: '17 Dec', startsIn: 'in 24 days',
    cats: [{ n: "Men's doubles 3.5", t: 18 }, { n: "Women's doubles 3.5", t: 14 }, { n: 'Mixed doubles open', t: 11 }, { n: 'Mixed doubles 3.0', t: 7 }], max: 20,
  },
  league: {
    name: 'Flexon Team League 2026', dates: '28 Nov to 6 Dec', day: 'Day 2 of 9', teams: 5, of: 8,
    today: [{ t: '3:00 PM', c: 4, a: 'Salt Lake Smashers', b: 'New Town Dinks', moved: 'Moved from 4:00 PM' }, { t: '6:00 PM', c: 1, a: 'Ballygunge Blasters', b: 'Howrah Heat' }],
  },
  // Past champions (history.ts): Summer Slam 2026 and Flexon Invitational 2025.
  champions: [
    { name: 'Summer Slam 2026', when: 'Aug 2026', rows: [["Men's doubles open", 'Rao / Nair'], ["Women's doubles", 'Kapoor / Bose'], ['Mixed doubles open', 'Das / Roy']] },
  ],
};

module.exports = D;
