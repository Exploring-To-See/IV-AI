import type { Pair, Side, StandingsOptions, TieBreak } from '@/contract/rules';

/** One finished contest between two table entries, whatever it is made of. */
export interface Contest {
  sides: readonly [string, string];
  /** Null for a drawn league tie. */
  winner: Side | null;
  matches: Pair;
  games: Pair;
  points: Pair;
}

export interface Tally {
  id: string;
  played: number;
  won: number;
  lost: number;
  drawn: number;
  matchesFor: number;
  matchesAgainst: number;
  matchDiff: number;
  gamesFor: number;
  gamesAgainst: number;
  gameDiff: number;
  pointsFor: number;
  pointsAgainst: number;
  pointDiff: number;
  tablePoints: number;
}

export type Ranked = Tally & { rank: number; qualifies: boolean; decidedBy: TieBreak | null };

/** A column that splits level rows (higher is better) and the name it is reported under. */
export type Criterion = readonly [
  column: 'matchDiff' | 'gameDiff' | 'pointDiff' | 'pointsFor',
  name: TieBreak,
];

const blank = (id: string): Tally => ({
  id,
  played: 0,
  won: 0,
  lost: 0,
  drawn: 0,
  matchesFor: 0,
  matchesAgainst: 0,
  matchDiff: 0,
  gamesFor: 0,
  gamesAgainst: 0,
  gameDiff: 0,
  pointsFor: 0,
  pointsAgainst: 0,
  pointDiff: 0,
  tablePoints: 0,
});

const pairKey = (winner: string, loser: string) => JSON.stringify([winner, loser]);

/**
 * Builds a ranked table. Order: table points; head to head when exactly two
 * rows are level (audit question 7); then each criterion in turn; then the
 * organiser's order; rows nothing separates are listed by id and marked
 * `unresolved`. The result does not depend on the order of the inputs.
 */
export function buildTable(
  ids: readonly string[],
  contests: readonly Contest[],
  criteria: readonly Criterion[],
  options: StandingsOptions = {},
): Ranked[] {
  const { pointsPerWin = 2, pointsPerDraw = 1, qualifiers = 2, manualOrder = [] } = options;
  const tallies = new Map(ids.map((id) => [id, blank(id)]));
  const beat = new Map<string, number>();

  for (const contest of contests) {
    const rows = [tallies.get(contest.sides[0]), tallies.get(contest.sides[1])] as const;
    // A contest against an entry outside this table does not count.
    if (!rows[0] || !rows[1]) continue;
    ([0, 1] as const).forEach((side) => {
      const row = rows[side] as Tally;
      const other: Side = side === 0 ? 1 : 0;
      row.played += 1;
      if (contest.winner === null) row.drawn += 1;
      else if (contest.winner === side) row.won += 1;
      else row.lost += 1;
      row.matchesFor += contest.matches[side];
      row.matchesAgainst += contest.matches[other];
      row.gamesFor += contest.games[side];
      row.gamesAgainst += contest.games[other];
      row.pointsFor += contest.points[side];
      row.pointsAgainst += contest.points[other];
    });
    if (contest.winner !== null) {
      const loser: Side = contest.winner === 0 ? 1 : 0;
      const key = pairKey(contest.sides[contest.winner], contest.sides[loser]);
      beat.set(key, (beat.get(key) ?? 0) + 1);
    }
  }

  for (const row of tallies.values()) {
    row.matchDiff = row.matchesFor - row.matchesAgainst;
    row.gameDiff = row.gamesFor - row.gamesAgainst;
    row.pointDiff = row.pointsFor - row.pointsAgainst;
    row.tablePoints = row.won * pointsPerWin + row.drawn * pointsPerDraw;
  }

  const wins = (x: Tally, y: Tally) => beat.get(pairKey(x.id, y.id)) ?? 0;
  const manualRank = (row: Tally) => {
    const at = manualOrder.indexOf(row.id);
    return at === -1 ? Number.POSITIVE_INFINITY : at;
  };

  /** Negative when `x` goes above `y`, and the reason. Never zero: ids are unique. */
  const compare = (x: Tally, y: Tally, level: number): [number, TieBreak] => {
    if (level === 2 && wins(x, y) !== wins(y, x)) return [wins(y, x) - wins(x, y), 'head_to_head'];
    for (const [column, name] of criteria) {
      if (x[column] !== y[column]) return [y[column] - x[column], name];
    }
    const [mx, my] = [manualRank(x), manualRank(y)];
    if (Number.isFinite(mx) && Number.isFinite(my)) return [mx - my, 'manual'];
    if (mx !== my) return [mx < my ? -1 : 1, 'unresolved'];
    return [x.id < y.id ? -1 : 1, 'unresolved'];
  };

  const byPoints = new Map<number, Tally[]>();
  for (const row of tallies.values()) {
    byPoints.set(row.tablePoints, [...(byPoints.get(row.tablePoints) ?? []), row]);
  }

  const ranked: Ranked[] = [];
  for (const points of [...byPoints.keys()].sort((a, b) => b - a)) {
    const level = byPoints.get(points) as Tally[];
    const sorted = [...level].sort((x, y) => compare(x, y, level.length)[0]);
    sorted.forEach((row, i) => {
      const above = sorted[i - 1];
      ranked.push({
        ...row,
        rank: ranked.length + 1,
        qualifies: ranked.length < qualifiers,
        decidedBy: above ? compare(above, row, level.length)[1] : null,
      });
    });
  }
  return ranked;
}
