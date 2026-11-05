import React from "react";
import { interpolate } from "remotion";
import { useGlobalFrame } from "./timeline";
import { COLORS, TYPE } from "../brand/tokens";
import { POPPINS } from "../brand/fonts";
import { EASE } from "../brand/motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Big headline that "hits": scale 1.10→1 and blur 10→0 with ease-out expo. No bounce.
 *  `at` may be negative so frame 0 is already legible (hook on frame 0). */
export const HookSlam: React.FC<{
  text: string;
  accent?: string;
  at: number;
  outAt?: number;
  y: number;
  size?: number;
  color?: string;
}> = ({
  text,
  accent,
  at,
  outAt,
  y,
  size = TYPE.hookSlam,
  color = COLORS.cream,
}) => {
  const frame = useGlobalFrame();
  const t = interpolate(frame, [at, at + 10], [0, 1], {
    ...clamp,
    easing: EASE.expo,
  });
  const o =
    outAt === undefined
      ? 1
      : interpolate(frame, [outAt, outAt + 8], [1, 0], {
          ...clamp,
          easing: EASE.in,
        });
  const parts = accent ? text.split(accent) : [text];
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        width: 920,
        top: y,
        translate: `0px ${-50 + (outAt !== undefined ? -(1 - o) * 30 : 0)}%`,
        textAlign: "center",
        fontFamily: POPPINS,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.02,
        letterSpacing: -2,
        color,
        opacity: Math.min(interpolate(t, [0, 0.35], [0, 1], clamp), o),
        scale: String(1.1 - 0.1 * t),
        filter: t < 1 ? `blur(${(1 - t) * 10}px)` : undefined,
        textShadow: "0 8px 30px rgba(0,0,0,0.35)",
      }}
    >
      {accent ? (
        <>
          {parts[0]}
          <span style={{ color: COLORS.orange }}>{accent}</span>
          {parts[1]}
        </>
      ) : (
        text
      )}
    </div>
  );
};
