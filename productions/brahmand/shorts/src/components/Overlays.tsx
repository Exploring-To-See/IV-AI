import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, SAFE } from "../brand/tokens";
import { INTER } from "../brand/fonts";
import { EASE } from "../brand/motion";
import { useGlobalFrame } from "./timeline";

/** (a) The Ledger Line as top progress bar — fills across the episode, 100% on the last frame. */
export const LedgerProgressBar: React.FC<{ y?: number }> = ({ y = 226 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const w = 1000 - SAFE.left;
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: y,
        width: w,
        height: 6,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 3,
          background: "rgba(245,239,230,0.14)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: w * p,
          borderRadius: 3,
          background: COLORS.orange,
          boxShadow: `0 0 14px 2px rgba(247,147,26,0.65)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: w * p - 7,
          top: -4,
          width: 14,
          height: 14,
          borderRadius: 7,
          background: "#FFD39A",
          boxShadow: `0 0 18px 6px rgba(247,147,26,0.8)`,
        }}
      />
    </div>
  );
};

export const EpisodeChip: React.FC<{ n: number; total?: number }> = ({
  n,
  total = 101,
}) => (
  <div
    style={{
      position: "absolute",
      left: SAFE.left,
      top: 250,
      padding: "8px 18px",
      borderRadius: 999,
      border: "2px solid rgba(245,239,230,0.28)",
      fontFamily: INTER,
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: 1.5,
      color: "rgba(245,239,230,0.85)",
      background: "rgba(11,20,38,0.55)",
    }}
  >
    EP {n}/{total}
  </div>
);

export const SourceTag: React.FC<{
  text: string;
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ text, dark, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "6px 14px",
      borderRadius: 999,
      fontFamily: INTER,
      fontSize: 24,
      color: dark ? "rgba(245,239,230,0.75)" : "rgba(27,34,51,0.7)",
      background: dark ? "rgba(245,239,230,0.08)" : "rgba(27,34,51,0.06)",
      border: dark
        ? "1px solid rgba(245,239,230,0.18)"
        : "1px solid rgba(27,34,51,0.14)",
      ...style,
    }}
  >
    <span
      style={{ fontWeight: 600, fontSize: 18, letterSpacing: 2, opacity: 0.8 }}
    >
      SOURCE
    </span>
    <span>{text}</span>
  </div>
);

/** Ambient layer: drifting dust, slow light breathing, film grain ≈ 7%. */
export const Ambient: React.FC<{
  warm?: number;
  grain?: number;
  dust?: number;
}> = ({ warm = 0, grain = 0.07, dust = 26 }) => {
  const frame = useGlobalFrame();
  const breath = 0.5 + 0.5 * Math.sin((frame / 30) * ((2 * Math.PI) / 6.5));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* light breathing */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 45% at 50% 40%, rgba(${warm ? "255,190,120" : "120,150,210"},${0.1 + 0.05 * breath}) 0%, rgba(0,0,0,0) 70%)`,
        }}
      />
      {/* dust */}
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", inset: 0 }}
      >
        {new Array(dust).fill(0).map((_, i) => {
          const x0 = random(`dx${i}`) * 1080;
          const y0 = random(`dy${i}`) * 1920;
          const sp = 0.15 + random(`ds${i}`) * 0.35;
          const r = 1.2 + random(`dr${i}`) * 2.4;
          const x = (x0 + Math.sin((frame + i * 40) / 90) * 22 + 1080) % 1080;
          const y = (((y0 - frame * sp) % 1920) + 1920) % 1920;
          const tw = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame / 25 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="#F5EFE6"
              opacity={tw * 0.45}
            />
          );
        })}
      </svg>
      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(3,7,15,0.55) 100%)",
        }}
      />
      {/* film grain — new seed every 2 frames */}
      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          opacity: grain,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={2}
            seed={Math.floor(frame / 2) % 97}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Ledger wipe: the orange line sweeps top→bottom at −6° in 15 frames, revealing the next scene
 *  behind it. Wrap the INCOMING scene; `start` is the frame (local) the wipe begins. */
export const WipeIn: React.FC<{
  start: number;
  dur?: number;
  children: React.ReactNode;
}> = ({ start, dur = 15, children }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  if (t >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const tilt = Math.tan((6 * Math.PI) / 180) * 1080; // ≈113 px across the width
  const y = -tilt + t * (1920 + 2 * tilt);
  const yl = y + tilt / 2; // −6°: the line rises to the right
  const yr = y - tilt / 2;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `polygon(0px 0px, 1080px 0px, 1080px ${yr}px, 0px ${yl}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
      {t > 0 && (
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0 }}
        >
          <line
            x1={-20}
            y1={yl + 2}
            x2={1100}
            y2={yr - 2}
            stroke={COLORS.orange}
            strokeWidth={6}
            style={{
              filter:
                "drop-shadow(0 0 10px rgba(247,147,26,0.9)) drop-shadow(0 0 26px rgba(247,147,26,0.6))",
            }}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Deterministic camera shake (e.g. 4 frames on the 1971 chain snap). No flash. */
export const shakeOffset = (
  frame: number,
  start: number,
  frames = 4,
  amp = 14,
) => {
  if (frame < start || frame >= start + frames) return "0px 0px";
  const k = 1 - (frame - start) / frames;
  return `${(random(`sx${frame}`) - 0.5) * 2 * amp * k}px ${(random(`sy${frame}`) - 0.5) * 2 * amp * k}px`;
};

/** Contact shadow under an object (secondary layer). */
export const ContactShadow: React.FC<{
  x: number;
  y: number;
  w: number;
  opacity?: number;
}> = ({ x, y, w, opacity = 0.45 }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - w * 0.07,
      width: w,
      height: w * 0.14,
      borderRadius: "50%",
      background: `rgba(0,0,0,${opacity})`,
      filter: `blur(${w * 0.05}px)`,
    }}
  />
);
