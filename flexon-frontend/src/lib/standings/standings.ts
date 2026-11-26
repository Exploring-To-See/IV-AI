import type { Pair, StandingRow, StandingsMatch, StandingsOptions } from '@/contract/rules';

import { buildTable, type Criterion } from './table';

/** L-10: game difference, then point difference; audit question 7 adds points scored. */
const GROUP_CRITERIA: readonly Criterion[] = [
  ['gameDiff', 'game_difference'],
  ['pointDiff', 'point_difference'],
  ['pointsFor', 'points_scored'],
];

export const sumGames = (games: readonly Pair[]): Pair =>
  games.reduce<Pair>((sum, g) => [sum[0] + g[0], sum[1] + g[1]], [0, 0]);

/**
 * The table of a group (or of a round robin) from its finished matches.
 * A walkover counts like any other result: a win, the table points and the
 * straight games at nil it was recorded with (C-27). Entries that have not
 * played are listed with zeros, so an unfinished round robin still has a table.
 */
export function standings(
  entryIds: readonly string[],
  matches: readonly StandingsMatch[],
  options: StandingsOptions = {},
): StandingRow[] {
  const contests = matches.map((m) => ({
    sides: m.sides,
    winner: m.result.winner,
    matches: [0, 0] as Pair,
    games: m.result.gamesWon,
    points: sumGames(m.result.games),
  }));
  return buildTable(entryIds, contests, GROUP_CRITERIA, options).map((row) => ({
    id: row.id,
    rank: row.rank,
    played: row.played,
    won: row.won,
    lost: row.lost,
    gamesFor: row.gamesFor,
    gamesAgainst: row.gamesAgainst,
    gameDiff: row.gameDiff,
    pointsFor: row.pointsFor,
    pointsAgainst: row.pointsAgainst,
    pointDiff: row.pointDiff,
    tablePoints: row.tablePoints,
    qualifies: row.qualifies,
    decidedBy: row.decidedBy,
  }));
}
