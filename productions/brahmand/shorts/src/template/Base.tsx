import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from "remotion";
import { V4 } from "../v4/tokens";
import { clamp, easeOut, useEpisode } from "./context";
import { FPS, SceneSpec, Transition, f } from "./spec";

/** One scene's HeyGen footage. `fit` stretches the clip over its window; its own ambience stays in the mix. */
export const Shot: React.FC<{ sc: SceneSpec; style?: React.CSSProperties; muted?: boolean }> = ({ sc, style, muted }) => {
  const { media, spec } = useEpisode();
  const rate = sc.fit ? spec.clipDurS[sc.clip!] / (sc.to - sc.from) : sc.rate ?? 1;
  return (
    <OffthreadVideo
      src={media(`${sc.clip}.mp4`)}
      playbackRate={rate}
      trimBefore={sc.fromS ? Math.round(sc.fromS * FPS) : undefined}
      volume={muted ? 0 : sc.volume}
      muted={muted}
      style={{ width: 1080, height: 1920, objectFit: "cover", ...style }}
    />
  );
};

/** The shot folds into a tilted photo card (top-left) while a blurred copy of itself fills the frame. */
const CardFold: React.FC<{ sc: SceneSpec }> = ({ sc }) => {
  const fr = useCurrentFrame();
  const t = interpolate(fr, [0, 10], [0, 1], { ...clamp, easing: easeOut });
  const CROP_Y = 430, CROP_H = 900, CARD_Y = 380; // card top clears the pinned title (y ≈ 270–315)
  const m = (a: number, b: number) => a + (b - a) * t;
  return (
    <AbsoluteFill>
      <Shot sc={sc} muted style={{ transform: "scale(1.25)", filter: `blur(${24 * t}px) brightness(${1 - 0.45 * t})` }} />
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: 1080, height: CROP_H, overflow: "hidden", transformOrigin: "0 0",
          transform: `translate(${m(0, 44)}px, ${m(CROP_Y, CARD_Y)}px) rotate(${m(0, -5)}deg) scale(${m(1, 0.62)})`,
          outline: `${12 * t}px solid ${V4.cream}`, boxShadow: `${18 * t}px ${22 * t}px 0 ${V4.navy}`, borderRadius: 6 * t,
        }}
      >
        <div style={{ position: "absolute", left: 0, top: -CROP_Y }}>
          <Shot sc={sc} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Punchy cut transitions (no flash, no strobe): the outgoing shot blurs away in its last frames, the
 * incoming one lands out of the same move, and the hard cut sits at peak blur. */
const IN = 7, OUT = 5;
const move = (kind: Transition, k: number, dir: 1 | -1): string => {
  // k: 0 = settled, 1 = full move; dir -1 = exiting
  if (kind === "zoom") return `scale(${1 + 0.32 * k})`;
  // scale always covers the move, so no frame edge ever shows
  if (kind === "whip") return `translateX(${-dir * 170 * k}px) scale(${1 + 0.36 * k})`;
  return `rotate(${dir * -12 * k}deg) scale(${1 + 0.4 * k})`;
};
const TransitionWrap: React.FC<{ len: number; tin?: Transition; tout?: Transition; children: React.ReactNode }> = ({ len, tin, tout, children }) => {
  const fr = useCurrentFrame();
  let tf = "", blur = 0;
  if (tin && fr < IN) {
    const k = interpolate(fr, [0, IN], [1, 0], { ...clamp, easing: easeOut });
    tf = move(tin, k, 1);
    blur = 18 * k;
  } else if (tout && fr >= len - OUT) {
    const k = interpolate(fr, [len - OUT, len], [0, 1], { ...clamp, easing: (x) => x * x });
    tf = move(tout, k, -1);
    blur = 18 * k;
  }
  return <AbsoluteFill style={{ transform: tf || undefined, filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** A drawn scene from the episode's art registry. */
const Art: React.FC<{ name: string }> = ({ name }) => {
  const { art } = useEpisode();
  const C = art[name];
  if (!C) throw new Error(`no art scene "${name}" in the registry`);
  return <C />;
};

export const BaseLayer: React.FC = () => {
  const { spec } = useEpisode();
  return (
    <>
      {spec.scenes.map((sc, i) => {
        const len = f(sc.to) - f(sc.from);
        return (
          <Sequence key={sc.id} name={`base ${sc.id}`} from={f(sc.from)} durationInFrames={len}>
            <TransitionWrap len={len} tin={sc.tin} tout={spec.scenes[i + 1]?.tin}>
              {sc.art ? <Art name={sc.art} /> : sc.fx === "cardFold" ? <CardFold sc={sc} /> : <Shot sc={sc} />}
            </TransitionWrap>
          </Sequence>
        );
      })}
    </>
  );
};
