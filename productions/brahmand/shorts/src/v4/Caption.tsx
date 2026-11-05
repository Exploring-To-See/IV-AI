import React from "react";
import { interpolate } from "remotion";
import { useGlobalFrame } from "../components/timeline";
import { POPPINS } from "../brand/fonts";
import { glyphText } from "../components/Glyphs";
import { CAPTION_BAND, EASE_V4, ENTER, V4 } from "./tokens";

export type CaptionChunk = {
  text: string;
  from: number;
  to: number;
  highlight?: string[];
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** V4 caption: Poppins Medium, ≥ 58 px (we use 66), max two lines, live text, separate from art.
 *  Words stagger in (2 frames apart, 10-frame rise, no overshoot) and hold; a chunk exits in 6 frames. */
export const V4Caption: React.FC<{ chunks: CaptionChunk[]; size?: number }> = ({
  chunks,
  size = 66,
}) => {
  const f = useGlobalFrame();
  const c = chunks.find((x) => f >= x.from && f < x.to);
  if (!c) return null;
  const out = interpolate(f, [c.to - 6, c.to], [1, 0], clamp);
  const words = c.text.split(" ");
  const hl = new Set((c.highlight ?? []).map((w) => w.toLowerCase()));
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        width: 880,
        top: (CAPTION_BAND.y0 + CAPTION_BAND.y1) / 2,
        translate: "0 -50%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: size * 0.26,
        rowGap: 2,
        opacity: out,
      }}
    >
      {words.map((w, i) => {
        const t = interpolate(
          f,
          [c.from + i * 2, c.from + i * 2 + ENTER.std - 2],
          [0, 1],
          { ...clamp, easing: EASE_V4 },
        );
        const isHl =
          hl.has(w.toLowerCase().replace(/[.,:?!—]/g, "")) ||
          hl.has(w.toLowerCase());
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: POPPINS,
              fontWeight: 500,
              fontSize: size,
              lineHeight: 1.18,
              color: isHl ? V4.saffron : V4.cream,
              WebkitTextStroke: `10px ${V4.navy}`,
              paintOrder: "stroke fill",
              opacity: t,
              translate: `0px ${(1 - t) * 16}px`,
            }}
          >
            {glyphText(w)}
          </span>
        );
      })}
    </div>
  );
};
