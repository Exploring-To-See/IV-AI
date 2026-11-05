import React, { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";

export type Word = {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight: boolean;
};
export type Chunk = {
  text: string;
  startFrame: number;
  endFrame: number;
  words: Word[];
};
export type Line = {
  id: string;
  scene: string;
  vo: string;
  caption: string;
  highlight: string;
  startFrame: number;
  endFrame: number;
  nextFrame: number;
  audio: string | null;
  source: string;
  chunks: Chunk[];
  voWords: { word: string; frame: number }[];
};
export type Timeline = {
  episode: number;
  title: string;
  fps: number;
  draft: boolean;
  durationInFrames: number;
  musicFreeFromFrame: number;
  scenes: { id: string; startFrame: number; lines: string[] }[];
  lines: Line[];
};

const Ctx = createContext<Timeline | null>(null);
const Offset = createContext(0);

export const TimelineProvider: React.FC<{
  timeline: Timeline;
  children: React.ReactNode;
}> = ({ timeline, children }) => (
  <Ctx.Provider value={timeline}>{children}</Ctx.Provider>
);

/** Wrap a scene mounted inside <Sequence from={from}> so children can use global frames. */
export const FrameOffset: React.FC<{
  from: number;
  children: React.ReactNode;
}> = ({ from, children }) => (
  <Offset.Provider value={from}>{children}</Offset.Provider>
);

export const useTimeline = () => {
  const t = useContext(Ctx);
  if (!t) throw new Error("TimelineProvider missing");
  return t;
};

/** Frame on the episode's global timeline (works inside Sequences wrapped in FrameOffset). */
export const useGlobalFrame = () => useCurrentFrame() + useContext(Offset);

export const useLines = () => {
  const t = useTimeline();
  const byId = Object.fromEntries(t.lines.map((l) => [l.id, l]));
  const L = (id: string) => {
    const l = byId[id];
    if (!l) throw new Error(`line ${id} not in timeline`);
    return l;
  };
  /** Frame where `word` is spoken inside line `id` (prefix match, nth occurrence). */
  const word = (id: string, w: string, nth = 0) => {
    const key = w.toLowerCase().replace(/[^\p{L}\p{N}₹]/gu, "");
    const hits = L(id).voWords.filter((v) => v.word.startsWith(key));
    return (hits[nth] ?? hits[0])?.frame ?? L(id).startFrame;
  };
  return { L, word, timeline: t };
};
