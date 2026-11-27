/**
 * Font files for expo-font. Each weight is its own family name (see `fonts` in
 * tokens.ts). Require single files, not the package index, so only these five
 * files are bundled.
 *
 * Display type is Big Shoulders Display (the cut the approved demo loads), not
 * the newer "Big Shoulders" family. Text is Instrument Sans.
 *
 * On web, `useFonts` from expo-font (not the one re-exported by
 * @expo-google-fonts) is statically optimised: the export writes the
 * `@font-face` rules and `<link rel="preload">` tags into every HTML file.
 * `display: swap` means text is never invisible while a font loads.
 */
import { InstrumentSans_400Regular } from '@expo-google-fonts/instrument-sans/400Regular';
import { InstrumentSans_600SemiBold } from '@expo-google-fonts/instrument-sans/600SemiBold';
import { InstrumentSans_700Bold } from '@expo-google-fonts/instrument-sans/700Bold';
import { FontDisplay, type FontSource } from 'expo-font';

import { fonts } from './tokens';

// The package has no per-weight entry points; require the files directly.
/* eslint-disable @typescript-eslint/no-require-imports */
const BigShouldersDisplay_700Bold: number = require('@expo-google-fonts/big-shoulders-display/BigShouldersDisplay_700Bold.ttf');
const BigShouldersDisplay_900Black: number = require('@expo-google-fonts/big-shoulders-display/BigShouldersDisplay_900Black.ttf');
/* eslint-enable @typescript-eslint/no-require-imports */

const swap = (file: number): FontSource => ({ uri: file, display: FontDisplay.SWAP });

export const fontMap: Record<string, FontSource> = {
  [fonts.display]: swap(BigShouldersDisplay_700Bold),
  [fonts.displayBlack]: swap(BigShouldersDisplay_900Black),
  [fonts.text]: swap(InstrumentSans_400Regular),
  [fonts.textSemibold]: swap(InstrumentSans_600SemiBold),
  [fonts.textBold]: swap(InstrumentSans_700Bold),
};
