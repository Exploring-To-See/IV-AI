/**
 * ThemeProvider: follows the device by default, with a user override of
 * `light | dark | system`.
 *
 * How the theme reaches the UI:
 *   - Classes (`bg-bg`, `text-muted` ...) read CSS variables.
 *       web:    the variables live in the stylesheet (see tailwind.config.js). This
 *               provider only sets `data-theme` on <html> when the user overrides.
 *       native: this provider sets the variables on its root View with `vars()`.
 *   - JS values (react-native-svg, charts): `useTheme().colors` holds the hex values
 *     of the resolved scheme.
 *
 * The override is held in memory for now. Persistence arrives with the storage
 * interface: pass `initialPreference` and `onPreferenceChange` from there.
 */
import { vars } from 'nativewind';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { Appearance, Platform, View } from 'react-native';

import {
  colors,
  cssVariables,
  type ColorScheme,
  type SemanticColors,
  type ThemePreference,
} from './tokens';

export type ThemeContextValue = {
  /** What the user chose: `system` follows the device. */
  preference: ThemePreference;
  /** The scheme actually on screen. */
  scheme: ColorScheme;
  /** Hex values of the scheme on screen, for SVG and other non-class styling. */
  colors: SemanticColors;
  setPreference: (preference: ThemePreference) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

const nativeVars: Record<ColorScheme, ReturnType<typeof vars>> = {
  light: vars(cssVariables('light')),
  dark: vars(cssVariables('dark')),
};

function subscribeToDevice(onChange: () => void): () => void {
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

function getDeviceScheme(): ColorScheme {
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
}

// The static export is rendered once, as light. Hydration must start from the
// same value, then React re-renders with the device scheme.
function getServerScheme(): ColorScheme {
  return 'light';
}

/** The device colour scheme, safe for static rendering and hydration. */
export function useDeviceScheme(): ColorScheme {
  return useSyncExternalStore(subscribeToDevice, getDeviceScheme, getServerScheme);
}

export type ThemeProviderProps = {
  children: ReactNode;
  /** Restored override, once storage exists. Defaults to `system`. */
  initialPreference?: ThemePreference;
  /** Called when the user changes the override, so storage can persist it. */
  onPreferenceChange?: (preference: ThemePreference) => void;
};

export function ThemeProvider({
  children,
  initialPreference = 'system',
  onPreferenceChange,
}: ThemeProviderProps) {
  const [preference, setPreferenceState] = useState<ThemePreference>(initialPreference);
  const deviceScheme = useDeviceScheme();
  const scheme: ColorScheme = preference === 'system' ? deviceScheme : preference;

  const setPreference = useCallback(
    (next: ThemePreference) => {
      setPreferenceState(next);
      onPreferenceChange?.(next);
    },
    [onPreferenceChange],
  );

  // Web: the stylesheet does the work; the override is one attribute on <html>.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const root = document.documentElement;
    if (preference === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', preference);
    }
  }, [preference]);

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, scheme, colors: colors[scheme], setPreference }),
    [preference, scheme, setPreference],
  );

  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, Platform.OS === 'web' ? null : nativeVars[scheme]]}>
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

export type ThemeScopeProps = {
  scheme: ColorScheme;
  children: ReactNode;
  className?: string;
};

/**
 * Pins a subtree to one scheme, whatever the page uses: classes and
 * `useTheme().colors` inside it are that scheme's. Used by the catalogue to show
 * light and dark side by side.
 */
export function ThemeScope({ scheme, children, className }: ThemeScopeProps) {
  const parent = useContext(ThemeContext);
  const value = useMemo<ThemeContextValue>(
    () => ({
      preference: scheme,
      scheme,
      colors: colors[scheme],
      setPreference: parent?.setPreference ?? (() => {}),
    }),
    [scheme, parent],
  );
  const web = Platform.OS === 'web';
  const scopeProps = web ? { dataSet: { theme: scheme } } : {};
  return (
    <ThemeContext.Provider value={value}>
      <View {...scopeProps} className={className} style={web ? undefined : nativeVars[scheme]}>
        {children}
      </View>
    </ThemeContext.Provider>
  );
}
