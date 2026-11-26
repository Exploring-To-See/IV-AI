/**
 * The component kit. Views import UI from here only: `import { Screen, Text } from '@/ui'`.
 * The kit is built in a later phase; these primitives prove NativeWind, the
 * fonts and the theme work end to end.
 */
export { cx } from './cx';
export { Screen, type ScreenProps } from './Screen';
export { Text, type TextProps, type TextTone, type TextVariant } from './Text';
export { useHydrated } from './useHydrated';
