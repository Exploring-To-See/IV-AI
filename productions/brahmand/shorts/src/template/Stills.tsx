import React from "react";
import { Img, Sequence, interpolate, spring, useCurrentFrame } from "remotion";
import { clamp, useEpisode } from "./context";
import { FPS, StillSpec, f } from "./spec";

// Presenter stills (stills-driven episodes, Ep 2 on): the user's own rendered expressions as cream-bordered
// stickers (made by pipeline/avatars/sticker.py --float). One still per beat; a new beat swaps the
// expression with a quick squash-pop, so the presenter "reacts" without a talking cutout. Never mirrored.

const OUT = 4; // frames to pop out at the end of a window, unless the next still takes over in place

const OneStill: React.FC<{ s: StillSpec; len: number; handoff: boolean; enterSoft: boolean; instant: boolean }> = ({ s, len, handoff, enterSoft, instant }) => {
  const { spec, media } = useEpisode();
  const fr = useCurrentFrame();
  // a swap in the same spot is a squash-pop (a reaction), a fresh entrance springs up from below
  // a still that opens the episode is already up on frame 0 (frame 0 is the cover and the loop target)
  const k = instant ? 1 : spring({ frame: fr, fps: FPS, config: enterSoft ? { damping: 10, stiffness: 420, mass: 0.45 } : { damping: 13, stiffness: 210, mass: 0.7 } });
  const out = handoff ? 1 : interpolate(fr, [len - OUT, len], [1, 0], clamp);
  const y = enterSoft ? 0 : (1 - k) * 110;
  const sc = enterSoft ? 0.94 + 0.06 * k : (0.82 + 0.18 * k) * (0.9 + 0.1 * out);
  const bob = s.bob === false ? 0 : Math.sin((fr + s.x) / 13) * 3;
  const dir = spec.media.stillsDir ?? "avatars";
  return (
    <Img
      src={media(`${dir}/${s.id}.png`)}
      style={{
        position: "absolute", left: s.x, top: s.y + y + bob, width: s.w, transformOrigin: "50% 92%",
        transform: `rotate(${(s.rot ?? 0) + (enterSoft ? 0 : (1 - k) * 7)}deg) scale(${sc})`,
        opacity: Math.min(1, (enterSoft ? 1 : k * 1.8)) * out,
      }}
    />
  );
};

/** The still on screen at episode time t, drawn static (the end screen's loop into frame 0). */
export const StillAt: React.FC<{ t: number }> = ({ t }) => {
  const { spec, r, media } = useEpisode();
  const s = (spec.stills ?? []).find((x) => r(x.from) <= t && t < r(x.to));
  if (!s) return null;
  const dir = spec.media.stillsDir ?? "avatars";
  return <Img src={media(`${dir}/${s.id}.png`)} style={{ position: "absolute", left: s.x, top: s.y + (s.bob === false ? 0 : Math.sin((f(t - r(s.from)) + s.x) / 13) * 3), width: s.w, transformOrigin: "50% 92%", transform: `rotate(${s.rot ?? 0}deg)` }} />;
};

export const StillLayer: React.FC = () => {
  const { spec, r } = useEpisode();
  const stills = spec.stills ?? [];
  return (
    <>
      {stills.map((s, i) => {
        const from = f(r(s.from));
        const to = f(r(s.to));
        const next = stills[i + 1];
        const prev = stills[i - 1];
        // same spot (±40 px) and back to back: the expression swaps in place
        const near = (a?: StillSpec) => !!a && Math.abs(a.x - s.x) < 40 && Math.abs(a.y - s.y) < 40;
        const handoff = !!next && f(r(next.from)) <= to && near(next);
        const enterSoft = !!prev && f(r(prev.to)) >= from && near(prev);
        return (
          <Sequence key={i} name={`still ${s.id}`} from={from} durationInFrames={Math.max(1, to - from)}>
            <OneStill s={s} len={to - from} handoff={handoff} enterSoft={enterSoft} instant={from === 0} />
          </Sequence>
        );
      })}
    </>
  );
};
