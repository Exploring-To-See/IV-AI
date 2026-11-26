import type {
  LeagueRow,
  LeagueTie,
  MatchResult,
  Pair,
  Side,
  StandingsOptions,
  TieResult,
} from '@/contract/rules';

import { sumGames } from './standings';
import { buildTable, type Criterion } from './table';

const LEAGUE_CRITERIA: readonly Criterion[] = [
  ['matchDiff', 'match_difference'],
  ['gameDiff', 'game_difference'],
  ['pointDiff', 'point_difference'],
  ['pointsFor', 'points_scored'],
];

const leader = (pair: Pair): Side | null => (pair[0] === pair[1] ? null : pair[0] > pair[1] ? 0 : 1);

/**
 * The result of a league tie from its matches. The winner is the team with
 * more matches; if they are level (only possible with an even number of
 * matches) more games, then more points; level on all three is a draw.
 */
export function tieResult(matches: readonly MatchResult[]): TieResult {
  const matchesWon: Pair = [0, 0];
  const gamesWon: Pair = [0, 0];
  let points: Pair = [0, 0];
  for (const match of matches) {
    matchesWon[match.winner] += 1;
    gamesWon[0] += match.gamesWon[0];
    gamesWon[1] += match.gamesWon[1];
    const scored = sumGames(match.games);
    points = [points[0] + scored[0], points[1] + scored[1]];
  }
  const winner = leader(matchesWon) ?? leader(gamesWon) ?? leader(points);
  return { matchesWon, gamesWon, points, winner };
}

/**
 * The league table from finished ties (C-30). Two points a tie win by default.
 * Level teams: head to head when exactly two are level, then match difference,
 * game difference, point difference, points scored, the organiser's order.
 */
export function leagueStandings(
  teamIds: readonly string[],
  ties: readonly LeagueTie[],
  options: StandingsOptions = {},
): LeagueRow[] {
  const contests = ties.map((tie) => {
    const result = tieResult(tie.matches);
    return {
      sides: tie.sides,
      winner: result.winner,
      matches: result.matchesWon,
      games: result.gamesWon,
      points: result.points,
    };
  });
  return buildTable(teamIds, contests, LEAGUE_CRITERIA, options);
}
