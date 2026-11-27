import { View } from 'react-native';
import type { CSSAnimationKeyframes } from 'react-native-reanimated';

import { useReducedMotion } from '@/theme';

import { cx } from './cx';
import { AnimatedView } from './motion/animated';
import { cssEasing } from './motion/easing';
import { Text } from './Text';

const grow: CSSAnimationKeyframes = {
  from: { transform: [{ scaleX: 0 }] },
  to: { transform: [{ scaleX: 1 }] },
};

export type ProgressBarProps = {
  /** 0 to 1. */
  value: number;
  /** The line under the bar: "50 of 80 places taken, closes 18 Oct". */
  label?: string;
  /** Spoken value when it differs from the label. */
  accessibilityLabel?: string;
  tone?: 'default' | 'ok' | 'court';
  testID?: string;
};

/** The places bar: a 6 px square track that fills on load (800 ms, after 200 ms). */
export function ProgressBar({ value, label, accessibilityLabel, tone = 'default', testID }: ProgressBarProps) {
  const reduced = useReducedMotion();
  const v = Math.min(1, Math.max(0, value));
  return (
    <View testID={testID}>
      <View
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v * 100)}
        accessibilityLabel={accessibilityLabel ?? label}
        className="h-1.5 overflow-hidden rounded-box bg-line"
      >
        <View className="h-full" style={{ width: `${v * 100}%` }}>
          <AnimatedView
            className={cx('h-full', tone === 'ok' ? 'bg-ok-fill' : tone === 'court' ? 'bg-court' : 'bg-text')}
            style={{
              transformOrigin: 'left',
              ...(reduced
                ? null
                : {
                    animationName: grow,
                    animationDuration: 800,
                    animationDelay: 200,
                    animationFillMode: 'both',
                    animationTimingFunction: cssEasing.out,
                  }),
            }}
          />
        </View>
      </View>
      {label ? (
        <Text variant="meta" tone="muted" className="mt-[7px] text-[12.5px]">
          {label}
        </Text>
      ) : null}
    </View>
  );
}
