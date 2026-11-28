/**
 * The five font files on the web: WOFF2 subsets of the same TTFs (Latin, the rupee sign, punctuation; tabular
 * figures kept), about 84 KB in all instead of about 400 KB. How they are made: `assets/fonts/README.md`.
 */
export const fontFiles = {
  displayBold: require('../../assets/fonts/BigShouldersDisplay_700Bold.woff2') as number,
  displayBlack: require('../../assets/fonts/BigShouldersDisplay_900Black.woff2') as number,
  text: require('../../assets/fonts/InstrumentSans_400Regular.woff2') as number,
  textSemibold: require('../../assets/fonts/InstrumentSans_600SemiBold.woff2') as number,
  textBold: require('../../assets/fonts/InstrumentSans_700Bold.woff2') as number,
};
