import React from "react";
import { interpolate } from "remotion";
import { useGlobalFrame } from "./timeline";
import { COLORS } from "../brand/tokens";
import { INTER, POPPINS } from "../brand/fonts";
import { EASE } from "../brand/motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type YearItem = { label: string; at: number };
export const formatYear = (y: number) =>
  y < 0 ? `${Math.abs(Math.round(y))} BCE` : `${Math.round(y)}`;

/** Odometer-style era counter. Labels roll up (old exits up, new rolls in from below).
 *  Optional numeric `roll` spins years fast (e.g. 2026 → −3000) before the labels take over. */
export const YearCounter: React.FC<{
  items: YearItem[];
  roll?: {
    from: number;
    to: number;
    start: number;
    end: number;
    finalLabel?: string;
  };
  y?: number;
  appearAt?: number;
  outAt?: number;
}> = ({ items, roll, y = 330, appearAt = 0, outAt }) => {
  const frame = useGlobalFrame();
  const show = interpolate(frame, [appearAt, appearAt + 10], [0, 1], {
    ...clamp,
    easing: EASE.out,
  });
  const hide =
    outAt === undefined
      ? 1
      : interpolate(frame, [outAt, outAt + 8], [1, 0], {
          ...clamp,
          easing: EASE.in,
        });
  const ROW = 96;

  let rows: React.ReactNode;
  if (roll && (items.length === 0 || frame < items[0].at)) {
    const t = interpolate(frame, [roll.start, roll.end], [0, 1], {
      ...clamp,
      easing: EASE.inOut,
    });
    const v = roll.from + (roll.to - roll.from) * t;
    const settled = frame >= roll.end;
    const label = settled && roll.finalLabel ? roll.finalLabel : formatYear(v);
    const motionBlur = settled
      ? 0
      : Math.min(6, Math.abs(roll.to - roll.from) / 400) *
        Math.sin(Math.PI * t);
    rows = <Row text={label} y={0} blur={motionBlur} />;
  } else {
    const idx = Math.max(
      0,
      items.findLastIndex((it) => frame >= it.at),
    );
    const cur = items[idx];
    const prev = items[idx - 1];
    const p = interpolate(frame, [cur.at, cur.at + 12], [0, 1], {
      ...clamp,
      easing: EASE.out,
    });
    rows = (
      <>
        {prev && p < 1 && (
          <Row text={prev.label} y={-ROW * p} blur={4 * p} opacity={1 - p} />
        )}
        <Row
          text={cur.label}
          y={prev ? ROW * (1 - p) : 0}
          blur={prev ? 5 * (1 - p) : 0}
          opacity={prev ? p : 1}
        />
      </>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 240,
        width: 600,
        top: y - ROW / 2,
        height: ROW,
        opacity: show * hide,
        translate: `0px ${(1 - show) * 20}px`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: -30,
          textAlign: "center",
          fontFamily: INTER,
          fontWeight: 600,
          fontSize: 20,
          letterSpacing: 6,
          color: "rgba(245,239,230,0.5)",
        }}
      >
        TIME
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          maskImage:
            "linear-gradient(transparent, black 22%, black 78%, transparent)",
        }}
      >
        {rows}
      </div>
      <div
        style={{
          position: "absolute",
          left: 150,
          right: 150,
          bottom: -8,
          height: 3,
          borderRadius: 2,
          background: COLORS.orange,
          opacity: 0.9,
        }}
      />
    </div>
  );
};

const Row: React.FC<{
  text: string;
  y: number;
  blur?: number;
  opacity?: number;
}> = ({ text, y, blur = 0, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      translate: `0px ${y}px`,
      opacity,
      filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
      fontFamily: POPPINS,
      fontWeight: 800,
      fontSize: 66,
      letterSpacing: -1,
      color: COLORS.cream,
      fontVariantNumeric: "tabular-nums",
    }}
  >
    {text}
  </div>
);
