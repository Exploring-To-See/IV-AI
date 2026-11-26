import type { LineupError, LineupPicks, SquadPlayer, TieMatchSpec } from '@/contract/rules';

/**
 * Checks a lineup against the squad and the tie's matches. An empty list
 * means the lineup can be submitted.
 *
 * Rules (proposal §7, audit 8.3 and question 4): each match takes exactly its
 * number of players; they must be confirmed squad members; men's matches take
 * men's players and women's matches women's players; mixed doubles is one of
 * each; a player may play one doubles (or singles) match plus the mixed.
 */
export function validateLineup(
  picks: LineupPicks,
  squad: readonly SquadPlayer[],
  tieMatches: readonly TieMatchSpec[],
): LineupError[] {
  const players = new Map(squad.map((p) => [p.id, p]));
  const errors: LineupError[] = [];
  /** Player id to how many matches of each kind they are already in. */
  const used = new Map<string, { mixed: number; other: number }>();

  for (const match of tieMatches) {
    const picked = picks[match.id] ?? [];
    const report = (code: LineupError['code'], playerId: string | null = null) =>
      errors.push({ code, matchId: match.id, playerId });

    if (picked.length !== match.players) report('wrong_player_count');

    const unique = [...new Set(picked)];
    picked.filter((id, i) => picked.indexOf(id) !== i).forEach((id) => report('duplicate_player', id));

    const known = unique.flatMap((id) => {
      const player = players.get(id);
      if (!player) report('not_in_squad', id);
      else if (!player.eligible) report('not_eligible', id);
      else if (match.category !== 'mixed' && player.playsIn !== match.category) {
        report('wrong_category', id);
      }
      return player ? [player] : [];
    });

    const complete = known.length === match.players && unique.length === picked.length;
    if (match.category === 'mixed' && match.players === 2 && complete) {
      if (new Set(known.map((p) => p.playsIn)).size !== 2) report('mixed_needs_man_and_woman');
    }

    const kind = match.category === 'mixed' ? 'mixed' : 'other';
    for (const id of unique) {
      const count = used.get(id) ?? { mixed: 0, other: 0 };
      count[kind] += 1;
      used.set(id, count);
      if (count[kind] > 1) report('too_many_matches', id);
    }
  }

  const ids = new Set(tieMatches.map((m) => m.id));
  for (const matchId of Object.keys(picks)) {
    if (!ids.has(matchId)) errors.push({ code: 'unknown_match', matchId, playerId: null });
  }
  return errors;
}
