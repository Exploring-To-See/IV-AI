import type { TournamentView } from '../shared/types';

export type TournamentTab = 'overview' | 'schedule' | 'standings' | 'bracket' | 'rules';

/** C-23: Standings and Bracket appear once a draw exists (a league's table once its schedule is out). */
export function tabsFor(t: Pick<TournamentView, 'type' | 'categories' | 'schedulePublishedAt'>): TournamentTab[] {
  const hasDraw = t.categories.some((c) => c.hasDraw);
  if (t.type === 'league') return t.schedulePublishedAt ? ['overview', 'schedule', 'standings', 'rules'] : ['overview', 'schedule', 'rules'];
  return hasDraw ? ['overview', 'schedule', 'standings', 'bracket', 'rules'] : ['overview', 'schedule', 'rules'];
}

/** NEW-008: the tab that fits the state; a tab named in the URL always wins. */
export function defaultTab(t: Pick<TournamentView, 'status'>): TournamentTab {
  return t.status === 'live' ? 'schedule' : 'overview';
}
