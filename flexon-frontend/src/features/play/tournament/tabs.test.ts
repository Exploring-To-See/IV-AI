import { defaultTab, tabsFor } from './tabs';

const cat = (hasDraw: boolean) => ({ hasDraw }) as Parameters<typeof tabsFor>[0]['categories'][number];

describe('tournament tabs (C-23, NEW-008)', () => {
  it('offers Standings and Bracket only once a draw exists', () => {
    expect(tabsFor({ type: 'doubles', categories: [cat(false)], schedulePublishedAt: null })).toEqual(['overview', 'schedule', 'rules']);
    expect(tabsFor({ type: 'doubles', categories: [cat(true), cat(false)], schedulePublishedAt: '2026-09-24T12:30:00.000Z' })).toEqual([
      'overview',
      'schedule',
      'standings',
      'bracket',
      'rules',
    ]);
  });

  it('gives a league its table, and no bracket', () => {
    expect(tabsFor({ type: 'league', categories: [cat(false)], schedulePublishedAt: '2026-09-25T13:00:00.000Z' })).toEqual(['overview', 'schedule', 'standings', 'rules']);
  });

  it('opens on the tab that fits the state', () => {
    expect(defaultTab({ status: 'upcoming' })).toBe('overview');
    expect(defaultTab({ status: 'live' })).toBe('schedule');
    expect(defaultTab({ status: 'completed' })).toBe('overview');
  });
});
