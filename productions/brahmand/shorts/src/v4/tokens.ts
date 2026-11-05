// V4 motion + design tokens (Ep 1 corrected handoff, content/episodes/ep001/v4/HANDOFF.md).
import { Easing, interpolate } from "remotion";

export const V4 = {
  navy: "#0B1026", // IV-AI Brahmand Night (was BitSense #0B1426)
  navyLift: "#131F38",
  saffron: "#FFB547", // IV-AI Brahmand marigold (was BitSense #F7931A)
  cream: "#F5EFE6",
  paper: "#EFE6D6",
  paperShade: "#D9CDB8",
  gold: "#C9A227",
  teal: "#2EC4B6",
  brick: "#D64545", // reserved: chain-break only (S10)
  ink: "#1C2A3F", // engraving ink on the illustrative note
  inkSoft: "#3E5468",
  skin: "#B97A52",
  skinShade: "#95603E",
  skinLight: "#D39A6F",
  counterTop: "#E7D6B8",
  counterFront: "#1B2233",
} as const;

// one 1080×1920 coordinate system
export const W = 1080;
export const H = 1920;
export const SAFE = { x0: 80, x1: 1000, y0: 240, y1: 1480 } as const;
export const CAPTION_BAND = { y0: 1250, y1: 1420 } as const;

// preferred easing cubic-bezier(0.22, 1, 0.36, 1); entrances 8–14 frames; overshoot ≤ 1.08×
export const EASE_V4 = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN_V4 = Easing.bezier(0.55, 0, 0.78, 0.25);
export const EASE_INOUT_V4 = Easing.bezier(0.65, 0, 0.35, 1);
export const ENTER = { short: 8, std: 12, long: 14 } as const;
export const MAX_OVERSHOOT = 1.08;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const p = (f: number, a: number, dur: number, easing = EASE_V4) =>
  interpolate(f, [a, a + dur], [0, 1], { ...clamp, easing });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixPt = (a: Pt, b: Pt, t: number): Pt => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];
export type Pt = [number, number];
export const poly = (pts: Pt[]) =>
  pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
