import React, { createContext, useContext } from "react";
import { Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { EpisodeSpec, FPS, T, Word, f, makeResolver } from "./spec";

/** Drawn scenes by key. Each renders inside its scene's Sequence (local frame 0 = the scene start). */
export type ArtRegistry = Record<string, React.FC>;
type Ctx = { spec: EpisodeSpec; words: Word[]; r: (t: T) => number; media: (file: string) => string; art: ArtRegistry };
const EpisodeCtx = createContext<Ctx | null>(null);

export const EpisodeProvider: React.FC<{ spec: EpisodeSpec; words: Word[]; art?: ArtRegistry; children: React.ReactNode }> = ({ spec, words, art = {}, children }) => {
  const { r } = makeResolver(spec, words);
  // "/x/y" = from the public root; anything else = inside the episode's media dir
  const media = (file: string) => staticFile(file.startsWith("/") ? file.slice(1) : `${spec.media.dir}/${file}`);
  return <EpisodeCtx.Provider value={{ spec, words, r, media, art }}>{children}</EpisodeCtx.Provider>;
};

export const useEpisode = () => {
  const c = useContext(EpisodeCtx);
  if (!c) throw new Error("useEpisode outside EpisodeProvider");
  return c;
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const pop = (fr: number, delay = 0, stiffness = 240) =>
  spring({ frame: fr - delay, fps: FPS, config: { damping: 12, stiffness, mass: 0.6 } });
export const fadeOut = (fr: number, len: number) => interpolate(fr, [len - 5, len], [1, 0], clamp);

/** Mount children for [from, to) seconds; children get the local frame and the window length. */
export const At: React.FC<{ from: number; to: number; name: string; children: (fr: number, len: number) => React.ReactNode }> = ({ from, to, name, children }) => {
  const len = Math.max(1, f(to) - f(from));
  return (
    <Sequence name={name} from={f(from)} durationInFrames={len}>
      <Local len={len}>{children}</Local>
    </Sequence>
  );
};
const Local: React.FC<{ len: number; children: (fr: number, len: number) => React.ReactNode }> = ({ len, children }) => {
  const fr = useCurrentFrame();
  return <>{children(fr, len)}</>;
};
