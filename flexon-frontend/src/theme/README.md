# src/theme

The design tokens and the theme runtime. `tokens.ts` is the single source of truth; `tailwind.config.js`, `ThemeProvider` and the PWA script all read it.

## Rules for anyone building views

1. **Style with semantic classes.** `bg-bg`, `bg-surface`, `text-text`, `text-muted`, `border-line`, `bg-accent text-on-accent`, `bg-slab text-on-slab`, `text-ball`, `text-live`, `text-success`, pillar accents `text-play bg-play-tint` (also `builds`, `events`, `venues`). They flip with the theme on their own.
2. **Never use `dark:` variants or raw hex in classes.** If a colour is missing, add a token.
3. **JS colours** (react-native-svg, charts): `const { colors } = useTheme()` gives hex values of the scheme on screen. The static web export renders them as light and corrects them on hydration, so prefer classes wherever a class works.
4. **Fonts are one family per weight.** `font-display` (Big Shoulders 700), `font-display-heavy` (800), `font-display-black` (900), `font-sans` (Instrument Sans 400), `font-sans-medium`, `font-sans-semibold`, `font-sans-bold`. Never add `font-bold` or `fontWeight`: Android cannot synthesise weights for a custom font and the web would fake them.
5. **Type sizes** come from the token scale: `text-2xs` to `text-xl` for text, `text-display-xs` to `text-display-hero` for Big Shoulders. Use the `Text` primitive's `variant` instead of repeating class pairs.
6. **Corners are square.** `rounded-pill` for pill controls and `rounded-full` for circles are the only radii that exist.
7. **Breakpoints** are phone-first: `md:` 768, `lg:` 1024, `xl:` 1440.
8. **Motion:** use `useMotion()` durations with Reanimated; they become 0 under "reduce motion". CSS transitions on web are collapsed by the stylesheet.

## Theme switching

`useTheme()` returns `{ preference, scheme, colors, setPreference }`. `preference` is `system | light | dark` (default `system`, held in memory until the storage interface lands). On web the stylesheet follows `prefers-color-scheme` and `setPreference` only sets `data-theme` on `<html>`; on native the provider sets the CSS variables with NativeWind `vars()`.
