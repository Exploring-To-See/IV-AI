import React from "react";
import { interpolate } from "remotion";
import { useGlobalFrame } from "./timeline";
import { COLORS } from "../brand/tokens";
import { INTER, POPPINS } from "../brand/fonts";
import { enter } from "../brand/motion";
import { glyphText } from "./Glyphs";

export const Wordmark: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <div
    style={{
      fontFamily: POPPINS,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: -2,
      lineHeight: 1,
      color: COLORS.cream,
    }}
  >
    <span style={{ color: COLORS.orange }}>Bit</span>Sense
  </div>
);

/** End card: follow CTA, BitSense wordmark (the only place it appears), disclaimer. */
export const EndCard: React.FC<{
  at: number;
  y?: number;
  nextTease?: string;
}> = ({ at, y = 760 }) => {
  const frame = useGlobalFrame();
  const line = interpolate(frame, [at + 6, at + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        width: 920,
        top: y,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 26,
      }}
    >
      <div
        style={{
          ...enter(frame, at),
          fontFamily: POPPINS,
          fontWeight: 800,
          fontSize: 64,
          color: COLORS.cream,
          letterSpacing: -1,
        }}
      >
        Follow <span style={{ color: COLORS.orange }}>{glyphText("→")}</span>
      </div>
      <div
        style={{
          ...enter(frame, at + 3),
          fontFamily: INTER,
          fontWeight: 600,
          fontSize: 36,
          color: "rgba(245,239,230,0.85)",
        }}
      >
        Money 101 · daily episodes
      </div>
      <div
        style={{
          width: 520 * line,
          height: 5,
          borderRadius: 3,
          background: COLORS.orange,
          boxShadow: "0 0 14px rgba(247,147,26,0.7)",
          marginTop: 12,
        }}
      />
      <div style={{ ...enter(frame, at + 8) }}>
        <Wordmark size={104} />
      </div>
      <div
        style={{
          ...enter(frame, at + 11),
          fontFamily: INTER,
          fontWeight: 400,
          fontSize: 30,
          color: "rgba(245,239,230,0.75)",
        }}
      >
        Everyone needs a bit of sense.
      </div>
      <div
        style={{
          ...enter(frame, at + 14),
          fontFamily: INTER,
          fontWeight: 400,
          fontSize: 27,
          color: "rgba(245,239,230,0.66)",
          marginTop: 18,
        }}
      >
        Educational content, not investment advice.
      </div>
    </div>
  );
};
