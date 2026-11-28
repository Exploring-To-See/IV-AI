import { View } from 'react-native';

import { kit } from '@/copy/en';

import { cx } from './cx';
import { Text } from './Text';

export type StandingsRow = {
  rank: number;
  team: string;
  played: number;
  won: number;
  lost: number;
  /** Game difference, signed. */
  gameDiff: number;
  points: number;
  /** Goes through to the knockout: a green edge on the left. */
  qualifies?: boolean;
  /** The viewer's own team, in bold. */
  mine?: boolean;
  /** Point difference, signed: shown when the table has `showPointDiff`. */
  pointDiff?: number;
};

export type StandingsTableProps = {
  title: string;
  rows: readonly StandingsRow[];
  /** Adds the point difference column before the points (a tie-break the table states). */
  showPointDiff?: boolean;
  testID?: string;
};

const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

const cols = [
  { key: 'played', label: kit.standings.played },
  { key: 'won', label: kit.standings.won },
  { key: 'lost', label: kit.standings.lost },
  { key: 'gameDiff', label: kit.standings.gameDiff },
  { key: 'points', label: kit.standings.points },
] as const;

/** A group table: rank, team, played, won, lost, game difference, points; qualifiers have a green edge. */
export function StandingsTable({ title, rows, showPointDiff = false, testID }: StandingsTableProps) {
  const shown = showPointDiff ? [...cols.slice(0, 4), { key: 'pointDiff', label: kit.standings.pointDiff } as const, cols[4]] : cols;
  return (
    <View testID={testID} role="table" accessibilityLabel={title} className="border-t border-line">
      <View role="row" className="h-9 flex-row items-center border-b border-line pl-3">
        <Text role="columnheader" variant="meta" tone="muted" className="w-6">
          #
        </Text>
        <Text role="columnheader" variant="meta" tone="muted" className="flex-1">
          {kit.standings.team}
        </Text>
        {shown.map((c) => (
          <Text key={c.key} role="columnheader" variant="meta-strong" tone="muted" className="w-9 text-right md:w-12">
            {c.label}
          </Text>
        ))}
      </View>
      {rows.map((row) => (
        <View
          key={row.team}
          role="row"
          accessibilityLabel={`${row.rank}. ${row.team}${row.qualifies ? `, ${kit.standings.qualifies}` : ''}`}
          className="min-h-[48px] flex-row items-center border-b border-line-soft pl-3"
        >
          <View className={cx('absolute bottom-0 left-0 top-0 w-1', row.qualifies ? 'bg-ok-fill' : undefined)} />
          <Text role="cell" variant="display-xs" tone="muted" className="w-6">
            {row.rank}
          </Text>
          <Text role="cell" variant="body" numberOfLines={2} className={cx('min-w-0 flex-1 text-[14.5px]', row.mine && 'font-sans-bold')}>
            {row.team}
          </Text>
          {shown.map((c) => (
            <Text key={c.key} role="cell" variant={c.key === 'points' ? 'display-md' : 'display-xs'} className="w-9 text-right md:w-12">
              {c.key === 'gameDiff' ? signed(row.gameDiff) : c.key === 'pointDiff' ? signed(row.pointDiff ?? 0) : row[c.key]}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}
