import { useReducedMotion } from 'react-native-reanimated';

import { motion } from './tokens';

type Durations = { [K in keyof typeof motion.duration]: number };

/**
 * Motion tokens that respect the device's "reduce motion" setting: every
 * duration becomes 0 when it is on. Use these for Reanimated timings. CSS
 * transitions and animations on web are already collapsed by the stylesheet.
 */
export function useMotion(): { reduced: boolean; duration: Durations } {
  const reduced = useReducedMotion();
  const duration: Durations = reduced
    ? { instant: 0, fast: 0, base: 0, slow: 0 }
    : { ...motion.duration };
  return { reduced, duration };
}
