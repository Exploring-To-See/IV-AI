import React from "react";
import { useVideoConfig } from "remotion";
import { useGlobalFrame } from "../components/timeline";
import { RAJDHANI } from "../brand/fonts";
import { SAFE, V4 } from "./tokens";

/** Series marks kept flat for V4 (docs/qa.md D5): a thin saffron progress line and a plain EP label. */
export const V4Chrome: React.FC<{ episode: number; totalFrames?: number }> = ({
  episode,
  totalFrames,
}) => {
  const f = useGlobalFrame();
  const { durationInFrames } = useVideoConfig();
  const total = totalFrames ?? durationInFrames;
  const prog = Math.min(1, f / Math.max(1, total - 1));
  const w = SAFE.x1 - SAFE.x0;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: SAFE.x0,
          top: 224,
          width: w,
          height: 3,
          background: "rgba(245,239,230,0.14)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: SAFE.x0,
          top: 223,
          width: w * prog,
          height: 5,
          background: V4.saffron,
          boxShadow: "0 0 10px rgba(247,147,26,0.55)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: SAFE.x0,
          top: 244,
          fontFamily: RAJDHANI,
          fontWeight: 600,
          fontSize: 30,
          letterSpacing: 3,
          color: "rgba(245,239,230,0.72)",
        }}
      >
        EP {episode}/101
      </div>
    </>
  );
};
