import { Pressable, View } from 'react-native';

import { SlidingIndicator } from './motion/SlidingIndicator';
import { Text } from './Text';

export type SegOption<T extends string> = { value: T; label: string; accessibilityLabel?: string };

export type SegProps<T extends string> = {
  options: readonly SegOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Spoken name of the group: "Show matches". */
  accessibilityLabel: string;
  testID?: string;
};

/** A segmented pill control: equal segments on a surface track, a thumb with a control outline (3:1 on the track in both themes) slides to the choice. */
export function Seg<T extends string>({ options, value, onChange, accessibilityLabel, testID }: SegProps<T>) {
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  return (
    <View
      testID={testID}
      role="radiogroup"
      accessibilityLabel={accessibilityLabel}
      className="relative flex-row rounded-pill bg-surface p-1"
    >
      <SlidingIndicator
        index={index}
        count={options.length}
        trackClassName="top-1 bottom-1 left-1 right-1"
        className="rounded-pill border-control border-outline bg-bg shadow-sm"
        testID={testID ? `${testID}-thumb` : undefined}
      />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            role="radio"
            aria-checked={selected}
            accessibilityLabel={option.accessibilityLabel ?? option.label}
            onPress={() => {
              if (!selected) onChange(option.value);
            }}
            className="min-h-[44px] flex-1 items-center justify-center rounded-pill px-3"
          >
            <Text variant="label" tone={selected ? 'default' : 'muted'} numberOfLines={1} className="text-[14px]">
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

