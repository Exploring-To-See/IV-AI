import { View } from 'react-native';

import { cx } from './cx';
import { Text } from './Text';

export type StatTileProps = {
  label: string;
  value: string | number;
  /** A short note under the value: "+0.12 this month". */
  note?: string;
  noteTone?: 'muted' | 'ok' | 'live';
  /** On the dark slab (player feature card). */
  onSlab?: boolean;
  /** Draw the number in ball yellow (a rating). */
  highlight?: boolean;
  testID?: string;
};

/** One big number with its label: player stats, money totals. */
export function StatTile({ label, value, note, noteTone = 'muted', onSlab = false, highlight = false, testID }: StatTileProps) {
  return (
    <View
      testID={testID}
      accessible
      accessibilityLabel={`${label}: ${value}${note ? `, ${note}` : ''}`}
      className={cx('min-w-[120px] flex-1 p-4', onSlab ? 'bg-slab-2' : 'bg-surface')}
    >
      <Text variant="meta" tone={onSlab ? 'on-slab-muted' : 'muted'}>
        {label}
      </Text>
      <Text
        variant="stamp"
        tone={highlight ? (onSlab ? 'ball' : 'court') : onSlab ? 'on-slab' : 'default'}
        className="mt-1.5"
      >
        {value}
      </Text>
      {note ? (
        <Text variant="meta" tone={onSlab && noteTone === 'muted' ? 'on-slab-muted' : noteTone} className="mt-1">
          {note}
        </Text>
      ) : null}
    </View>
  );
}
