import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { cx } from './cx';

/** Each variant fixes family (which is also the weight), size and leading. */
const variants = {
  hero: 'font-display-black text-display-2xl md:text-display-hero uppercase tracking-tight',
  'display-2xl': 'font-display text-display-2xl',
  'display-xl': 'font-display text-display-xl',
  'display-lg': 'font-display text-display-lg',
  'display-md': 'font-display text-display-md',
  'display-sm': 'font-display text-display-sm',
  'display-xs': 'font-display text-display-xs',
  'body-lg': 'font-sans text-lg',
  body: 'font-sans text-base',
  'body-strong': 'font-sans-semibold text-base',
  label: 'font-sans-semibold text-sm',
  caption: 'font-sans text-xs',
  overline: 'font-sans-bold text-2xs uppercase tracking-wider',
} as const;

const tones = {
  default: 'text-text',
  muted: 'text-muted',
  accent: 'text-accent-text',
  live: 'text-live',
  success: 'text-success',
  ball: 'text-ball',
  'on-slab': 'text-on-slab',
  'on-slab-muted': 'text-on-slab-muted',
  'on-accent': 'text-on-accent',
  play: 'text-play',
  builds: 'text-builds',
  events: 'text-events',
  venues: 'text-venues',
} as const;

export type TextVariant = keyof typeof variants;
export type TextTone = keyof typeof tones;

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  tone?: TextTone;
  /** Marks the text as a heading for assistive technology (h1-h6 on web). */
  heading?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

/**
 * The only Text the web app uses: it guarantees a token font, size and colour.
 * Pass `className` for layout (margins, alignment); add a variant or tone rather
 * than overriding size or colour by class.
 */
export function Text({
  variant = 'body',
  tone = 'default',
  heading,
  className,
  ...rest
}: TextProps) {
  return (
    <RNText
      role={heading ? 'heading' : undefined}
      aria-level={heading}
      className={cx(variants[variant], tones[tone], className)}
      {...rest}
    />
  );
}
