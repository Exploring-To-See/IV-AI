import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { BARLOW, POPPINS } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { Episode } from "./Episode";
import { clamp, easeOut } from "./context";
import { EpisodeSpec, FPS, Word, f } from "./spec";

// A trailer cut from the finished episode: each clip replays a window of the real episode (picture, captions,
// narration, SFX), cut on word boundaries, then a title slate. No new footage, no new claims.
export type TrailerSpec = {
  clips: { from: number; to: number; note?: string }[]; // seconds of the episode
  slateS: number;
  sfx: { at: number; sfx: string; v: number }[]; // seconds of the trailer
};
export const trailerFrames = (t: TrailerSpec) => t.clips.reduce((n, c) => n + f(c.to) - f(c.from), 0) + f(t.slateS);

/** Each clip lands with a small punch-in (no flash). */
const Punch: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const fr = useCurrentFrame();
  const k = interpolate(fr, [0, 5], [1, 0], { ...clamp, easing: easeOut });
  return <AbsoluteFill style={{ transform: `scale(${1 + 0.12 * k})`, filter: k > 0.05 ? `blur(${8 * k}px)` : undefined }}>{children}</AbsoluteFill>;
};

const Slate: React.FC<{ spec: EpisodeSpec }> = ({ spec }) => {
  const fr = useCurrentFrame();
  const words = spec.hook.toUpperCase().split(" ");
  const k = spring({ frame: fr, fps: FPS, config: { damping: 12, stiffness: 260, mass: 0.6 } });
  const chip = spring({ frame: fr - 6, fps: FPS, config: { damping: 14, stiffness: 240 } });
  const mark = spring({ frame: fr - 11, fps: FPS, config: { damping: 14, stiffness: 240 } });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 50% 42%, #1E3358 0%, ${V4.navy} 72%)` }}>
      <AbsoluteFill style={{ backgroundImage: `repeating-linear-gradient(-28deg, rgba(247,147,26,0.08) 0 26px, transparent 26px 70px)`, transform: `translateX(${-fr * 3}px)` }} />
      <div style={{ position: "absolute", left: 505, top: 760, transform: `translate(-50%, -50%) rotate(-3deg) scale(${0.5 + 0.5 * k})`, opacity: Math.min(1, k * 2), textAlign: "center",
        fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic", fontSize: 210, lineHeight: 0.88, color: V4.cream, textShadow: `10px 12px 0 ${V4.navy}`, whiteSpace: "nowrap" }}>
        <div>{words.slice(0, -1).join(" ")}</div>
        <div style={{ color: V4.saffron }}>{words[words.length - 1]}</div>
      </div>
      <div style={{ position: "absolute", left: 505, top: 1035, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * chip})`, opacity: Math.min(1, chip * 2), display: "flex", borderRadius: 12, overflow: "hidden",
        fontFamily: BARLOW, fontWeight: 800, fontSize: 56, letterSpacing: 4, boxShadow: `8px 9px 0 ${V4.navy}`, whiteSpace: "nowrap" }}>
        <span style={{ background: V4.saffron, color: V4.navy, padding: "8px 22px 4px" }}>MONEY 101</span>
        <span style={{ background: V4.cream, color: V4.navy, padding: "8px 22px 4px" }}>EP {spec.episode}/{spec.of}</span>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1010, top: 1150, textAlign: "center", opacity: Math.min(1, mark * 1.6), transform: `translateY(${(1 - mark) * 30}px)` }}>
        <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 96, letterSpacing: -2, color: V4.cream, textShadow: `7px 8px 0 ${V4.navy}` }}>
          <span style={{ color: V4.saffron }}>Bit</span>Sense
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Trailer: React.FC<{ spec: EpisodeSpec; words: Word[]; trailer: TrailerSpec }> = ({ spec, words, trailer }) => {
  let at = 0;
  const parts = trailer.clips.map((c, i) => {
    const len = f(c.to) - f(c.from);
    const el = (
      <Sequence key={i} name={`clip ${c.note ?? i}`} from={at} durationInFrames={len}>
        <Punch>
          <Sequence from={-f(c.from)}>
            <Episode spec={spec} words={words} ledger={false} />
          </Sequence>
        </Punch>
      </Sequence>
    );
    at += len;
    return el;
  });
  return (
    <AbsoluteFill style={{ background: V4.navy }}>
      {parts}
      <Sequence name="slate" from={at} durationInFrames={f(trailer.slateS)}>
        <Slate spec={spec} />
      </Sequence>
      {trailer.sfx.map((s, i) => (
        <Sequence key={i} name={`sfx ${s.sfx}`} from={f(s.at)}>
          <Audio src={staticFile(`${spec.media.sfxDir.replace(/^\//, "")}/sfx-${s.sfx}.mp3`)} volume={s.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
