import { useRef, useState } from 'react';
import { Pressable, TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';

import { kit } from '@/copy/en';
import { useTheme } from '@/theme';

import { cx } from './cx';
import { Text } from './Text';

type InputBase = Omit<TextInputProps, 'style' | 'className' | 'value' | 'onChangeText' | 'placeholderTextColor'>;

export type FieldProps = InputBase & {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  hint?: string;
  /** Error text: shown under the field and announced. */
  error?: string;
  /** White field on the dark slab (the enquiry band). */
  onSlab?: boolean;
  multiline?: boolean;
  /** Something fixed before the input (the +91 block). */
  prefix?: React.ReactNode;
  testID?: string;
};

/** Label over a square input with a 1.5 px outline; hint or error under it. */
export function Field({
  label,
  value,
  onChangeText,
  hint,
  error,
  onSlab = false,
  multiline = false,
  prefix,
  testID,
  ...input
}: FieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View testID={testID} className="gap-1.5">
      <Text variant="label-strong" tone={onSlab ? 'on-slab' : 'default'} className="text-[13px]">
        {label}
      </Text>
      <View className="flex-row">
        {prefix}
        <TextInput
          {...input}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          accessibilityLabel={label}
          aria-invalid={Boolean(error)}
          accessibilityHint={error ?? hint}
          placeholderTextColor={onSlab ? '#80837B' : colors.muted}
          onFocus={(e) => {
            setFocused(true);
            input.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            input.onBlur?.(e);
          }}
          className={cx(
            'min-h-[48px] min-w-0 flex-1 rounded-field border-control px-3 py-2.5 font-sans text-lg',
            onSlab ? 'border-paper bg-paper text-ink' : 'bg-bg text-text',
            error ? 'border-live' : focused ? 'border-focus' : onSlab ? undefined : 'border-outline',
            prefix ? 'border-l-0' : undefined,
            multiline ? 'min-h-[96px]' : undefined,
          )}
          style={multiline ? { textAlignVertical: 'top' } : undefined}
        />
      </View>
      {error ? (
        <Text role="alert" aria-live="assertive" variant="label" tone={onSlab ? 'live-slab' : 'live'} className="text-[13.5px]">
          {error}
        </Text>
      ) : hint ? (
        <Text variant="meta" tone={onSlab ? 'on-slab-muted' : 'muted'}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

/** `9830012345` -> `98300 12345`. */
export function formatIndianMobile(digits: string): string {
  const d = digits.replace(/\D/g, '').slice(0, 10);
  return d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d;
}

export type PhoneInputProps = Omit<FieldProps, 'prefix' | 'value' | 'onChangeText' | 'keyboardType'> & {
  /** Ten digits, no spaces. */
  value: string;
  onChangeDigits: (digits: string) => void;
};

/** A mobile field with the fixed +91 block. Holds digits; shows them as `98300 12345`. */
export function PhoneInput({ value, onChangeDigits, placeholder = kit.field.mobilePlaceholder, ...field }: PhoneInputProps) {
  return (
    <Field
      {...field}
      value={formatIndianMobile(value)}
      onChangeText={(text) => onChangeDigits(text.replace(/\D/g, '').slice(0, 10))}
      inputMode="numeric"
      keyboardType="number-pad"
      autoComplete="tel-national"
      textContentType="telephoneNumber"
      placeholder={placeholder}
      prefix={
        <View
          accessible
          accessibilityLabel={kit.field.countryCodeLabel}
          className="items-center justify-center rounded-field bg-slab-3 px-3"
        >
          <Text variant="label-strong" tone="on-slab" className="text-[14px]">
            {kit.field.countryCode}
          </Text>
        </View>
      }
    />
  );
}

export type OtpInputProps = {
  label: string;
  value: string;
  onChange: (code: string) => void;
  /** Called once every digit is in. */
  onComplete?: (code: string) => void;
  digits?: 4 | 6;
  error?: string;
  hint?: string;
  autoFocus?: boolean;
  testID?: string;
};

/**
 * A one-time code in one input (so paste and the phone's code suggestion work),
 * drawn as one square box per digit.
 */
export function OtpInput({ label, value, onChange, onComplete, digits = 6, error, hint, autoFocus, testID }: OtpInputProps) {
  const ref = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  const code = value.replace(/\D/g, '').slice(0, digits);
  const active = Math.min(code.length, digits - 1);
  return (
    <View testID={testID} className="gap-1.5">
      <Text variant="label-strong" className="text-[13px]">
        {label}
      </Text>
      <Pressable
        onPress={() => ref.current?.focus()}
        accessible={false}
        className="relative flex-row gap-2 self-start"
      >
        {Array.from({ length: digits }, (_, i) => (
          <View
            key={i}
            aria-hidden
            className={cx(
              'h-14 w-12 items-center justify-center rounded-field border-control bg-bg',
              error ? 'border-live' : focused && i === active ? 'border-focus' : 'border-outline',
            )}
          >
            <Text variant="display-md" className="text-[28px] leading-[28px]">
              {code[i] ?? ''}
            </Text>
          </View>
        ))}
        <TextInput
          ref={ref}
          testID={testID ? `${testID}-input` : undefined}
          value={code}
          onChangeText={(text) => {
            const next = text.replace(/\D/g, '').slice(0, digits);
            onChange(next);
            if (next.length === digits) onComplete?.(next);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoFocus={autoFocus}
          maxLength={digits}
          inputMode="numeric"
          keyboardType="number-pad"
          autoComplete="one-time-code"
          textContentType="oneTimeCode"
          accessibilityLabel={`${label}, ${kit.field.otpLabel(digits)}`}
          aria-invalid={Boolean(error)}
          accessibilityHint={error ?? hint}
          caretHidden
          className="absolute inset-0 text-transparent"
          style={{ opacity: 0.011, fontSize: 16 }}
        />
      </Pressable>
      {error ? (
        <Text role="alert" aria-live="assertive" variant="label" tone="live" className="text-[13.5px]">
          {error}
        </Text>
      ) : hint ? (
        <Text variant="meta" tone="muted">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
