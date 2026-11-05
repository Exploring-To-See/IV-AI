// BitSense Motion System v2 — easing, durations and the one entrance pattern.
import { Easing, interpolate } from "remotion";

export const EASE = {
  // signature: ease-out quart, ~80% of moves
  out: Easing.bezier(0.25, 1, 0.5, 1),
  // exits: ease-in cubic, shorter than the entrance
  in: Easing.bezier(0.32, 0, 0.67, 0),
  // big reveals: ease-out expo
  expo: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  linear: Easing.linear,
} as const;

export const DUR = { quick: 8, standard: 14, slow: 24 } as const;
export const STAGGER = 2; // frames ≈ 67 ms (spec: 25–70 ms)

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const prog = (
  frame: number,
  start: number,
  dur: number,
  easing = EASE.out,
) => interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** The single entrance pattern: rise 28px, blur 7→0, scale 0.96→1. Never scale from 0. */
export function enter(
  frame: number,
  start: number,
  dur: number = DUR.standard,
  rise = 28,
) {
  const t = prog(frame, start, dur, EASE.out);
  return {
    opacity: t,
    translate: `0px ${lerp(rise, 0, t)}px`,
    scale: String(lerp(0.96, 1, t)),
    filter: t < 1 ? `blur(${lerp(7, 0, t)}px)` : undefined,
  } as const;
}

/** Exit: ease-in cubic, lifts slightly and fades. */
export function exit(
  frame: number,
  start: number,
  dur: number = DUR.quick,
  lift = 20,
) {
  const t = prog(frame, start, dur, EASE.in);
  return {
    opacity: 1 - t,
    translate: `0px ${-lift * t}px`,
    filter: t > 0 ? `blur(${4 * t}px)` : undefined,
  } as const;
}

/** Combine enter + exit on one element. */
export function life(
  frame: number,
  inAt: number,
  outAt: number | null,
  inDur: number = DUR.standard,
  outDur: number = DUR.quick,
) {
  const a = enter(frame, inAt, inDur);
  if (outAt === null || frame < outAt) return a;
  const b = exit(frame, outAt, outDur);
  return { ...b, opacity: a.opacity * b.opacity, scale: a.scale };
}

/** One damped bounce — allowed ONLY for physical objects that drop (coins, shells, shop items). */
export function dropY(frame: number, start: number, fromY: number, dur = 16) {
  const t = Math.max(0, frame - start) / dur;
  if (t >= 1.6) return 0;
  if (t < 1) return fromY * (1 - EASE.in(t)); // falls, accelerating
  const b = (t - 1) / 0.6; // one small damped rebound
  return -Math.abs(fromY) * 0.06 * Math.sin(Math.PI * b) * (1 - b);
}

/** Slow scene push-in (3–6%). */
export const pushIn = (
  frame: number,
  start: number,
  dur: number,
  amount = 0.04,
) =>
  1 +
  amount *
    interpolate(frame, [start, start + dur], [0, 1], {
      ...clamp,
      easing: EASE.inOut,
    });
