import React from "react";
import { spring, useCurrentFrame } from "remotion";
import { BARLOW, POPPINS } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { useEpisode } from "./context";
import { BAND, FPS, Look, Word, f } from "./spec";

// Running captions in the script's Roman-Hinglish spelling. Template rule T1: ONE band (centre y 1262,
// centred in the x 60–950 safe column) for every look, so the eye always knows where to read; the look
// (stroke / box / condensed) rotates by act. Words pop on as spoken; the active word takes the accent.

type Cue = { words: Word[]; start: number; end: number };
const isEnd = (w: string) => /[.?!:,]$/.test(w) || w.endsWith("...");
export const buildCues = (words: Word[]): Cue[] => {
  const cues: Cue[] = [];
  let cur: Word[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const nxt = words[i + 1];
    const gap = nxt ? nxt.s - w.e : 9;
    const closesNext = !!nxt && /[.?!:,]$/.test(nxt.w) && gap < 0.25;
    const full = cur.length >= 5 || (cur.length >= 4 && !closesNext);
    if ((isEnd(w.w) && cur.length >= 2) || gap > 0.35 || full || !nxt || (isEnd(w.w) && gap > 0.2)) {
      cues.push({ words: cur, start: cur[0].s, end: cur[cur.length - 1].e });
      cur = [];
    }
  });
  return cues;
};

const ring = (px: number, c: string) =>
  [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].map(([x, y]) => `${x * px}px ${y * px}px 0 ${c}`).join(", ");

const WordSpan: React.FC<{ w: Word; next?: Word; fr: number; look: Look }> = ({ w, next, fr, look }) => {
  const on = fr >= f(w.s);
  const active = on && (!next || fr < f(next.s));
  // a word spoken on frame 0 is already up on frame 0 (frame 0 is the most loaded frame)
  const pop = on ? (f(w.s) === 0 ? 1 : spring({ frame: fr - f(w.s), fps: FPS, config: { damping: 11, stiffness: 320, mass: 0.5 } })) : 0;
  const text = look === "stroke" ? w.w : w.w.toUpperCase();
  const base: React.CSSProperties = {
    display: "inline-block",
    // the box look keeps the whole line visible (future words dimmed) so the box never shows empty space
    opacity: on ? Math.min(1, pop * 1.6) : look === "box" ? 0.42 : 0,
    transform: look === "box" && !on ? undefined : `translateY(${(1 - pop) * 18 + (active ? -6 : 0)}px) scale(${0.7 + 0.3 * pop + (active ? 0.06 : 0)})`,
    margin: "0 0.12em",
  };
  if (look === "box")
    return (
      <span style={{ ...base, padding: "0 10px", borderRadius: 10, background: active ? V4.saffron : "transparent", color: active ? V4.navy : V4.cream }}>
        {text}
      </span>
    );
  if (look === "condensed")
    return (
      <span style={{ ...base, position: "relative", color: active ? V4.saffron : V4.cream }}>
        {text}
        <span style={{ position: "absolute", left: 0, bottom: -4, height: 8, borderRadius: 4, background: V4.saffron, width: active ? `${Math.min(1, pop) * 100}%` : 0 }} />
      </span>
    );
  return <span style={{ ...base, color: active ? V4.saffron : V4.cream }}>{text}</span>;
};

const FONT: Record<Look, React.CSSProperties> = {
  stroke: { fontFamily: POPPINS, fontWeight: 800, fontSize: 72, textShadow: `${ring(5, V4.navy)}, 0 10px 22px rgba(0,0,0,0.45)` },
  box: { fontFamily: BARLOW, fontWeight: 700, fontSize: 76, letterSpacing: 1, background: "rgba(11,20,38,0.86)", borderRadius: 18, padding: "8px 16px 10px", boxShadow: `8px 10px 0 ${V4.saffron}` },
  condensed: { fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic", fontSize: 86, letterSpacing: 0.5, textShadow: `${ring(4, V4.navy)}, 0 10px 22px rgba(0,0,0,0.5)` },
};

export const Captions: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const { spec, r } = useEpisode();
  const fr = useCurrentFrame();
  const t = fr / FPS;
  if (t >= spec.endAt) return null;
  if (spec.pillHide.some(([a, z]) => t >= r(a) && t < r(z))) return null;
  // an impact word IS the caption for its beat
  if (spec.impacts.some((it) => t >= r(it.at) && t < (it.to !== undefined ? r(it.to) : r(it.at) + 0.8))) return null;
  const i = cues.findIndex((c, k) => t >= c.start - 0.04 && t < (cues[k + 1] ? Math.min(cues[k + 1].start - 0.04, c.end + 0.7) : c.end + 0.7));
  if (i < 0) return null;
  const c = cues[i];
  const sc = spec.scenes.find((s) => c.start >= s.from && c.start < s.to) ?? spec.scenes[spec.scenes.length - 1];
  const enter = f(c.start) === 0 ? 1 : spring({ frame: fr - f(c.start), fps: FPS, config: { damping: 16, stiffness: 260 } });
  return (
    <div
      style={{
        position: "absolute", left: BAND.cx - BAND.maxW / 2, width: BAND.maxW, top: BAND.cy,
        transform: `translateY(-50%) translateY(${(1 - enter) * 22}px)`, display: "flex", justifyContent: "center",
        opacity: Math.min(1, enter * 1.5),
      }}
    >
      <div style={{ ...FONT[sc.look], lineHeight: 1.12, textAlign: "center", color: V4.cream }}>
        {c.words.map((w, k) => (
          <WordSpan key={k} w={w} next={c.words[k + 1]} fr={fr} look={sc.look} />
        ))}
      </div>
    </div>
  );
};
