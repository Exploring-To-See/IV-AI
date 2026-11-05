import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { useGlobalFrame } from "../components/timeline";

const TILE = 512;
const COLS = 4; // 4 × 5 tiles of 512 cover 1080 × 1920 plus the offset margin
const ROWS = 5;

/** A plate tiled with <Img> (Remotion waits for every <Img> to load before capturing a frame). */
const Tiled: React.FC<{
  src: string;
  ox: number;
  oy: number;
  style?: React.CSSProperties;
}> = ({ src, ox, oy, style }) => (
  <div
    style={{
      position: "absolute",
      left: -ox,
      top: -oy,
      width: COLS * TILE,
      height: ROWS * TILE,
      ...style,
    }}
  >
    {new Array(COLS * ROWS).fill(0).map((_, i) => (
      <Img
        key={i}
        src={src}
        style={{
          position: "absolute",
          left: (i % COLS) * TILE,
          top: Math.floor(i / COLS) * TILE,
          width: TILE,
          height: TILE,
        }}
      />
    ))}
  </div>
);

/** Screenprint texture as separate low-opacity raster layers (handoff: "Keep texture as separate
 *  low-opacity raster layers"). Seeded offsets jump every 2 frames: alive but deterministic. */
export const TextureOverlay: React.FC<{ grain?: number; wear?: number }> = ({
  grain = 0.085,
  wear = 0.07,
}) => {
  const f = useGlobalFrame();
  const k = Math.floor(f / 2);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <Tiled
        src={staticFile("textures/inkwear-512.png")}
        ox={(k % 3) * 7}
        oy={(k % 2) * 5}
        style={{ opacity: wear }}
      />
      <Tiled
        src={staticFile("textures/grain-512.png")}
        ox={Math.floor(random(`gx${k}`) * TILE)}
        oy={Math.floor(random(`gy${k}`) * TILE)}
        style={{ opacity: grain, mixBlendMode: "overlay" }}
      />
    </AbsoluteFill>
  );
};

/** Hidden <Img> so Remotion waits for the paper-fibre plate that SVG <pattern>s reference. */
export const TexturePreload: React.FC = () => (
  <Img
    src={staticFile("textures/paperfibre-512.png")}
    style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
  />
);
