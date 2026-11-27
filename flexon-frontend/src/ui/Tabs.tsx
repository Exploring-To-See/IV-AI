import { Pressable, View } from 'react-native';

import { cx } from './cx';
import { SlidingIndicator } from './motion/SlidingIndicator';
import { Text } from './Text';

export type TabItem<T extends string> = { value: T; label: string; accessibilityLabel?: string };

export type TabsProps<T extends string> = {
  items: readonly TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel: string;
  /** On the dark slab the underline is ball yellow. */
  onSlab?: boolean;
  testID?: string;
};

/** In-page tabs with an underline that slides to the chosen tab. */
export function Tabs<T extends string>({ items, value, onChange, accessibilityLabel, onSlab = false, testID }: TabsProps<T>) {
  const index = Math.max(
    0,
    items.findIndex((i) => i.value === value),
  );
  return (
    <View
      testID={testID}
      role="tablist"
      accessibilityLabel={accessibilityLabel}
      className={cx('relative flex-row border-b', onSlab ? 'border-slab-line' : 'border-line')}
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <Pressable
            key={item.value}
            role="tab"
            aria-selected={selected}
            accessibilityLabel={item.accessibilityLabel ?? item.label}
            onPress={() => onChange(item.value)}
            className="min-h-[48px] flex-1 items-center justify-center px-2"
          >
            <Text
              variant="label"
              tone={onSlab ? (selected ? 'on-slab' : 'on-slab-muted') : selected ? 'default' : 'muted'}
              className={cx('text-[14.5px]', selected ? 'font-sans-bold' : undefined)}
              numberOfLines={1}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
      <SlidingIndicator
        index={index}
        count={items.length}
        trackClassName="left-0 right-0 -bottom-px h-[3px]"
        className={onSlab ? 'bg-ball' : 'bg-text'}
      />
    </View>
  );
}
