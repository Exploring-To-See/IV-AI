import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CAPTION, COLORS } from "../brand/tokens";
import { POPPINS } from "../brand/fonts";
import { EASE } from "../brand/motion";
import type { Chunk, Line } from "./timeline";
import { glyphText } from "./Glyphs";

type Props = { lines: Line[]; hideAfterFrame?: number; y?: number };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Karaoke captions: 2–4 word chunks from the script (never ASR). Each word rises in and un-blurs
 *  as it is spoken; the active word lifts 4px and scales 1.05; highlight words are orange with an
 *  underline that draws in. */
export const KineticCaptions: React.FC<Props> = ({
  lines,
  hideAfterFrame,
  y = (CAPTION.top + CAPTION.bottom) / 2,
}) => {
  const frame = useCurrentFrame();
  // flatten chunks with their visible window: from chunk start until the next chunk starts
  const all: { c: Chunk; until: number }[] = [];
  lines.forEach((l, li) => {
    l.chunks.forEach((c, ci) => {
      const next =
        l.chunks[ci + 1]?.startFrame ??
        lines[li + 1]?.chunks[0]?.startFrame ??
        l.nextFrame + 12;
      all.push({ c, until: next });
    });
  });
  const cur = all.find(
    ({ c, until }) => frame >= c.startFrame - 2 && frame < until,
  );
  if (!cur || (hideAfterFrame !== undefined && frame >= hideAfterFrame))
    return null;
  const { c, until } = cur;
  const out = interpolate(frame, [until - 3, until], [1, 0], {
    ...clamp,
    easing: EASE.in,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: (1080 - CAPTION.maxWidth) / 2,
        width: CAPTION.maxWidth,
        top: y,
        translate: "0 -50%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: 22,
        rowGap: 4,
        opacity: out,
      }}
    >
      {c.words.map((w, i) => {
        const t = interpolate(
          frame,
          [w.startFrame - 1, w.startFrame + 5],
          [0, 1],
          { ...clamp, easing: EASE.out },
        );
        const active =
          frame >= w.startFrame &&
          frame < Math.max(w.endFrame, w.startFrame + 6);
        const a = interpolate(
          frame,
          [w.startFrame, w.startFrame + 4, w.endFrame + 2, w.endFrame + 6],
          [0, 1, 1, 0],
          clamp,
        );
        const lift = active
          ? a
          : interpolate(
              frame,
              [w.endFrame + 2, w.endFrame + 6],
              [1, 0],
              clamp,
            ) * (frame > w.startFrame ? 1 : 0);
        const underline = interpolate(
          frame,
          [w.startFrame + 1, w.startFrame + 9],
          [0, 1],
          { ...clamp, easing: EASE.out },
        );
        return (
          <span
            key={i}
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: POPPINS,
              fontWeight: 800,
              fontSize: CAPTION.size,
              lineHeight: 1.12,
              color: w.highlight ? COLORS.orange : COLORS.cream,
              WebkitTextStroke: `12px ${COLORS.navy}`,
              paintOrder: "stroke fill",
              textShadow: "0 6px 18px rgba(0,0,0,0.45)",
              opacity: t,
              filter: t < 1 ? `blur(${(1 - t) * 6}px)` : undefined,
              translate: `0px ${(1 - t) * 18 - 4 * lift}px`,
              scale: String(1 + 0.05 * lift),
            }}
          >
            {glyphText(w.text)}
            {w.highlight && (
              <span
                style={{
                  position: "absolute",
                  left: 4,
                  right: 4,
                  bottom: 2,
                  height: 7,
                  borderRadius: 4,
                  background: COLORS.orange,
                  transformOrigin: "left center",
                  scale: `${underline} 1`,
                  boxShadow: `0 0 0 3px ${COLORS.navy}`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};
