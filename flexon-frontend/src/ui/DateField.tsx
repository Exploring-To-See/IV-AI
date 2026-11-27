import { createElement, useId, useState } from 'react';
import { Platform, View } from 'react-native';

import { kit } from '@/copy/en';

import { cx } from './cx';
import { Field } from './Field';
import { Text } from './Text';

export type DateFieldProps = {
  label: string;
  /** A calendar date, `2026-12-13`, or '' when none is chosen. */
  value: string;
  onChange: (date: string) => void;
  /** Earliest and latest dates the picker offers (`YYYY-MM-DD`). */
  min?: string;
  max?: string;
  hint?: string;
  /** Error text: shown under the field and announced. */
  error?: string;
  testID?: string;
};

/**
 * A date with the same look as `Field`: the browser's own date picker on the web (keyboard and screen
 * reader friendly), a plain `YYYY-MM-DD` field on native until a native picker is added.
 */
export function DateField({
  label,
  value,
  onChange,
  min,
  max,
  hint,
  error,
  testID,
}: DateFieldProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  if (Platform.OS !== 'web') {
    return (
      <Field
        label={label}
        value={value}
        onChangeText={onChange}
        placeholder={kit.date.placeholder}
        hint={hint}
        error={error}
        testID={testID}
      />
    );
  }
  const described = error || hint ? `${id}-note` : undefined;
  return (
    <View testID={testID} className="gap-1.5">
      <Text variant="label-strong" className="text-[13px]" nativeID={`${id}-label`}>
        {label}
      </Text>
      {createElement('input', {
        id,
        type: 'date',
        value,
        min,
        max,
        'aria-labelledby': `${id}-label`,
        'aria-invalid': Boolean(error),
        'aria-describedby': described,
        'data-testid': testID ? `${testID}-input` : undefined,
        onChange: (e: { target: { value: string } }) => onChange(e.target.value),
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        className: cx(
          'min-h-[48px] w-full min-w-0 rounded-field border-control border-solid bg-bg px-3 py-2.5 font-sans text-lg text-text',
          error ? 'border-live' : focused ? 'border-focus' : 'border-outline',
        ),
        style: { colorScheme: 'light dark', boxSizing: 'border-box' },
      })}
      {error ? (
        <Text
          nativeID={described}
          role="alert"
          aria-live="assertive"
          variant="label"
          tone="live"
          className="text-[13.5px]"
        >
          {error}
        </Text>
      ) : hint ? (
        <Text nativeID={described} variant="meta" tone="muted">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
