/**
 * FLEXON design tokens: the single source of truth.
 *
 * Everything visual derives from this file:
 *   - `tailwind.config.js` reads it to build the semantic colour classes
 *     (`bg-bg text-text border-line bg-accent text-ball text-live` ...), the type
 *     scale, radii and breakpoints, and to write the CSS variables for web.
 *   - `ThemeProvider` reads it to set the same variables on native and to give
 *     JS access to hex values (react-native-svg, charts) through `useTheme()`.
 *   - `scripts/postexport-pwa.mjs` reads it for the manifest colours.
 *
 * Keep this file free of imports and of non-erasable TypeScript (no enums, no
 * namespaces): Node loads it directly from the Tailwind config and build scripts.
 *
 * Colour values come from the approved prototype (`reference/prototype/hub/styles.css`,
 * `:root` and the dark block), decision L-04. Pillar accents are the ecosystem
 * layer added for the FLEXON home (`reference/docs/ecosystem.jpg`).
 */

export type ColorScheme = 'light' | 'dark';

export type ThemePreference = 'system' | ColorScheme;

/** Brand constants that never change with the theme. */
export const brand = {
  nearBlack: '#111111',
  court: '#1F4FD1',
  ball: '#DDF33B',
  white: '#FFFFFF',
} as const;

/**
 * Ecosystem pillar accents (L-04): Play blue, Builds green, Events amber, Venues violet.
 *   solid  : fill for white text, and the text colour on the light tint (>= 4.5:1 both ways)
 *   bright : text colour on near-black, on the slab and on the dark tint (>= 4.5:1)
 *   tint   : quiet card background per theme
 */
export const pillars = {
  play: {
    solid: '#1F4FD1',
    bright: '#8FB1FF',
    tintLight: '#E6EDFD',
    tintDark: '#111B38',
  },
  builds: {
    solid: '#15724A',
    bright: '#4CC38A',
    tintLight: '#E4F3EA',
    tintDark: '#0E2A1D',
  },
  events: {
    solid: '#8F4E00',
    bright: '#F5B544',
    tintLight: '#FDEFD9',
    tintDark: '#33230A',
  },
  venues: {
    solid: '#6A3FC0',
    bright: '#B9A0FF',
    tintLight: '#F0E9FC',
    tintDark: '#221A3D',
  },
} as const;

export type PillarName = keyof typeof pillars;

export const pillarNames = Object.keys(pillars) as PillarName[];

/** Every semantic colour. Light and dark must define exactly the same keys. */
export type SemanticColors = {
  /** Page background. */
  bg: string;
  /** Raised or grouped background: cards, inputs, segmented controls. */
  surface: string;
  /** Primary text. */
  text: string;
  /** Secondary text. */
  muted: string;
  /** Hairlines and input borders. */
  line: string;
  /** Quieter hairlines between rows. */
  'line-soft': string;
  /** The near-black panel (scoreboards, hero, tab bar). Dark in both themes. */
  slab: string;
  'slab-2': string;
  'slab-line': string;
  /** Primary and secondary text on the slab. */
  'on-slab': string;
  'on-slab-muted': string;
  /** Court blue as a fill (buttons, selected states). White text passes on it. */
  accent: string;
  /** Hover and pressed state of the accent fill. */
  'accent-hover': string;
  /** Court blue as text or icon on `bg` and `surface`. */
  'accent-text': string;
  'on-accent': string;
  /** Ball yellow. Use on the slab or as a fill with `on-ball` text; never as text on `bg` in light. */
  ball: string;
  'on-ball': string;
  /** Live red, as text, dot or fill. */
  live: string;
  /** Text on a live fill. 3.3:1 in dark (prototype parity): bold labels only. */
  'on-live': string;
  /** Positive state: won, paid, confirmed. */
  success: string;
  /** Focus ring. */
  focus: string;
  /** Pillar accents: text or icon colour on `bg` and on the pillar's own tint. */
  play: string;
  'play-tint': string;
  builds: string;
  'builds-tint': string;
  events: string;
  'events-tint': string;
  venues: string;
  'venues-tint': string;
};

export type SemanticColorName = keyof SemanticColors;

export const colors: Record<ColorScheme, SemanticColors> = {
  light: {
    bg: '#FFFFFF',
    surface: '#F3F4F0',
    text: '#111111',
    muted: '#5E605B',
    line: '#D6D8D1',
    'line-soft': '#E8E9E4',
    slab: '#111111',
    'slab-2': '#1D1F20',
    'slab-line': '#303334',
    'on-slab': '#FFFFFF',
    'on-slab-muted': '#A9ACA5',
    accent: '#1F4FD1',
    'accent-hover': '#3C6CF0',
    'accent-text': '#1F4FD1',
    'on-accent': '#FFFFFF',
    ball: '#DDF33B',
    'on-ball': '#111111',
    live: '#D30005',
    'on-live': '#FFFFFF',
    success: '#15724A',
    focus: '#1F4FD1',
    play: pillars.play.solid,
    'play-tint': pillars.play.tintLight,
    builds: pillars.builds.solid,
    'builds-tint': pillars.builds.tintLight,
    events: pillars.events.solid,
    'events-tint': pillars.events.tintLight,
    venues: pillars.venues.solid,
    'venues-tint': pillars.venues.tintLight,
  },
  dark: {
    bg: '#0C0E0F',
    surface: '#17191A',
    text: '#F1F2ED',
    muted: '#A4A7A0',
    line: '#2C3031',
    'line-soft': '#1F2324',
    slab: '#000000',
    'slab-2': '#161819',
    'slab-line': '#2A2D2E',
    'on-slab': '#FFFFFF',
    'on-slab-muted': '#A9ACA5',
    accent: '#3A68E8',
    'accent-hover': '#4B78F0',
    'accent-text': '#8FB1FF',
    'on-accent': '#FFFFFF',
    ball: '#DDF33B',
    'on-ball': '#111111',
    live: '#FF4B4B',
    'on-live': '#FFFFFF',
    success: '#34A86F',
    focus: '#8FB1FF',
    play: pillars.play.bright,
    'play-tint': pillars.play.tintDark,
    builds: pillars.builds.bright,
    'builds-tint': pillars.builds.tintDark,
    events: pillars.events.bright,
    'events-tint': pillars.events.tintDark,
    venues: pillars.venues.bright,
    'venues-tint': pillars.venues.tintDark,
  },
};

export const semanticColorNames = Object.keys(colors.light) as SemanticColorName[];

/**
 * Colours that stay the same in both themes, for fills that must not flip:
 * `bg-play-solid text-on-accent`, `text-venues-bright` on the slab.
 */
export const staticColors = {
  'play-solid': pillars.play.solid,
  'play-bright': pillars.play.bright,
  'builds-solid': pillars.builds.solid,
  'builds-bright': pillars.builds.bright,
  'events-solid': pillars.events.solid,
  'events-bright': pillars.events.bright,
  'venues-solid': pillars.venues.solid,
  'venues-bright': pillars.venues.bright,
} as const;

/**
 * Font family names as loaded by expo-font (`src/theme/fonts.ts`). One family
 * name per weight, because Android cannot synthesise weights for a custom font.
 * Pick the weight by picking the family: never combine these with `font-bold`.
 */
export const fonts = {
  display: 'BigShoulders_700Bold',
  displayHeavy: 'BigShoulders_800ExtraBold',
  displayBlack: 'BigShoulders_900Black',
  text: 'InstrumentSans_400Regular',
  textMedium: 'InstrumentSans_500Medium',
  textSemibold: 'InstrumentSans_600SemiBold',
  textBold: 'InstrumentSans_700Bold',
} as const;

/** Web fallback stacks, from the prototype. Native uses the first family only. */
export const fontFallbacks = {
  display: ['Arial Narrow', 'Impact', 'sans-serif'],
  text: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
} as const;

/**
 * Type scale in px: `[fontSize, lineHeight]`. Text sizes are the prototype's UI
 * sizes; display sizes are its Big Shoulders sizes (tight leading, about 0.95-1).
 * Tailwind classes: `text-sm`, `text-display-lg` ...
 */
export const typeScale = {
  '2xs': [11, 14],
  xs: [12, 16],
  sm: [13, 18],
  base: [14, 20],
  md: [15, 22],
  lg: [16, 24],
  xl: [18, 26],
  'display-xs': [16, 18],
  'display-sm': [20, 20],
  'display-md': [24, 24],
  'display-lg': [28, 28],
  'display-xl': [40, 38],
  'display-2xl': [60, 54],
  'display-hero': [96, 82],
} as const satisfies Record<string, readonly [number, number]>;

export type TypeSize = keyof typeof typeScale;

/** Letter spacing in px (prototype values). Tailwind classes: `tracking-wide` ... */
export const letterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1,
  widest: 2,
} as const;

/** Spacing follows a 4px grid; Tailwind's default scale (`p-4` = 16px) is kept. */
export const spacing = {
  unit: 4,
  /** Horizontal page gutter per breakpoint. */
  gutter: { base: 16, md: 24, lg: 32 },
  /** Smallest comfortable touch target. */
  touchTarget: 44,
  /** Prototype control heights. */
  controlHeight: { sm: 36, md: 48, lg: 56 },
  /** Readable maximum content width on wide screens. */
  maxContentWidth: 1200,
} as const;

/**
 * Square corners everywhere (L-04). The only exceptions, as in the prototype:
 * true circles (avatars, dots, the ball) and pill-shaped controls (buttons,
 * chips, tags, segmented controls, search, switches, badges, toasts).
 */
export const radii = {
  none: 0,
  pill: 9999,
  full: 9999,
} as const;

/** Phone-first breakpoints (min-width, px). */
export const breakpoints = {
  md: 768,
  lg: 1024,
  xl: 1440,
} as const;

export type Breakpoint = keyof typeof breakpoints;

/** Motion: durations in ms. All of it collapses under "reduce motion". */
export const motion = {
  duration: { instant: 0, fast: 120, base: 150, slow: 400 },
  easing: {
    standard: [0.2, 0, 0, 1],
    exit: [0.4, 0, 1, 1],
  },
} as const;

// ---------------------------------------------------------------------------
// Helpers (pure, dependency-free)
// ---------------------------------------------------------------------------

/** `#1F4FD1` -> `[31, 79, 209]`. Accepts 3 or 6 digit hex. */
export function hexToRgb(hex: string): [number, number, number] {
  const raw = hex.replace('#', '');
  const full =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    throw new Error(`Not a hex colour: ${hex}`);
  }
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** `#1F4FD1` -> `31 79 209`, the channel form Tailwind needs for opacity modifiers. */
export function hexToChannels(hex: string): string {
  return hexToRgb(hex).join(' ');
}

/** CSS variable name of a semantic colour: `bg` -> `--color-bg`. */
export function colorVarName(name: SemanticColorName): `--color-${SemanticColorName}` {
  return `--color-${name}`;
}

/** The full variable map of one scheme: `{ '--color-bg': '255 255 255', ... }`. */
export function cssVariables(scheme: ColorScheme): Record<string, string> {
  const palette = colors[scheme];
  const out: Record<string, string> = {};
  for (const name of semanticColorNames) {
    out[colorVarName(name)] = hexToChannels(palette[name]);
  }
  return out;
}

/** WCAG 2 relative luminance of a hex colour. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two hex colours (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}
