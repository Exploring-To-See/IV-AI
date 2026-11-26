/**
 * Font files for expo-font. Each weight is its own family name (see `fonts` in
 * tokens.ts). Import single weights, not the package index, so only these seven
 * files are bundled.
 *
 * On web, `useFonts` from expo-font (not the one re-exported by
 * @expo-google-fonts) is statically optimised: the export writes the
 * `@font-face` rules and `<link rel="preload">` tags into every HTML file.
 * `display: swap` means text is never invisible while a font loads.
 */
import { BigShoulders_700Bold } from '@expo-google-fonts/big-shoulders/700Bold';
import { BigShoulders_800ExtraBold } from '@expo-google-fonts/big-shoulders/800ExtraBold';
import { BigShoulders_900Black } from '@expo-google-fonts/big-shoulders/900Black';
import { InstrumentSans_400Regular } from '@expo-google-fonts/instrument-sans/400Regular';
import { InstrumentSans_500Medium } from '@expo-google-fonts/instrument-sans/500Medium';
import { InstrumentSans_600SemiBold } from '@expo-google-fonts/instrument-sans/600SemiBold';
import { InstrumentSans_700Bold } from '@expo-google-fonts/instrument-sans/700Bold';
import { FontDisplay, type FontSource } from 'expo-font';

import { fonts } from './tokens';

const swap = (file: number): FontSource => ({ uri: file, display: FontDisplay.SWAP });

export const fontMap: Record<string, FontSource> = {
  [fonts.display]: swap(BigShoulders_700Bold),
  [fonts.displayHeavy]: swap(BigShoulders_800ExtraBold),
  [fonts.displayBlack]: swap(BigShoulders_900Black),
  [fonts.text]: swap(InstrumentSans_400Regular),
  [fonts.textMedium]: swap(InstrumentSans_500Medium),
  [fonts.textSemibold]: swap(InstrumentSans_600SemiBold),
  [fonts.textBold]: swap(InstrumentSans_700Bold),
};
