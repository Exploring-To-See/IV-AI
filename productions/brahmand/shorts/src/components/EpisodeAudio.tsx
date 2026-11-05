import React from "react";
import { Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import type { Line, Timeline } from "./timeline";

/** An SFX cue from an episode's episode.config.json. Anchor it to an absolute `frame`, a `scene`
 *  start, a `line` start, or a spoken `word` inside a line, plus an optional frame `offset`. */
export type Cue = {
  file: string;
  frame?: number;
  line?: string;
  word?: string;
  scene?: string;
  offset?: number;
  volume?: number;
};

/** Written by the pipeline (Remotion can't stat files at render time). */
export type Assets = { sfx: string[]; standin?: string[]; music: string[] };

export function cueFrame(c: Cue, t: Timeline) {
  if (typeof c.frame === "number") return c.frame;
  const off = c.offset ?? 0;
  if (c.scene)
    return (t.scenes.find((s) => s.id === c.scene)?.startFrame ?? 0) + off;
  const l = t.lines.find((x) => x.id === c.line) as Line;
  if (c.word) {
    const key = c.word.toLowerCase();
    return (
      (l.voWords.find((w) => w.word.startsWith(key))?.frame ?? l.startFrame) +
      off
    );
  }
  return l.startFrame + off;
}

/** The real file in public/sfx/ wins; otherwise its synthesized stand-in in
 *  public/sfx/standin/<name>.wav; otherwise null (rendered silent, listed in the report). */
export function resolveSfx(file: string, assets: Assets): string | null {
  if (assets.sfx.includes(file)) return `sfx/${file}`;
  const standin = file.replace(/\.[a-z0-9]+$/i, ".wav");
  if (assets.standin?.includes(standin)) return `sfx/standin/${standin}`;
  return null;
}

/** VO lines + SFX cues + the music bed (series rules 1, 2, 4, 5). */
export const EpisodeAudio: React.FC<{
  timeline: Timeline;
  cues: Cue[];
  assets: Assets;
  bed: string;
  withMusic: boolean;
}> = ({ timeline: t, cues, assets, bed, withMusic }) => {
  const sfx = cues
    .map((c) => ({ c, src: resolveSfx(c.file, assets) }))
    .filter((x): x is { c: Cue; src: string } => x.src !== null);
  const hasBed = withMusic && assets.music.includes(bed);
  const voiced = t.lines.filter((l) => l.audio);
  const speaking = (f: number) =>
    voiced.some((l) => f >= l.startFrame - 4 && f <= l.endFrame + 4);
  return (
    <>
      {voiced.map((l) => (
        <Sequence
          key={l.id}
          from={l.startFrame}
          name={`VO ${l.id}`}
          layout="none"
        >
          <Audio src={staticFile(l.audio as string)} />
        </Sequence>
      ))}
      {sfx.map(({ c, src }, i) => (
        <Sequence
          key={i}
          from={Math.max(0, cueFrame(c, t))}
          name={`SFX ${c.file}`}
          layout="none"
        >
          <Audio src={staticFile(src)} volume={() => c.volume ?? 0.6} />
        </Sequence>
      ))}
      {/* music bed: YT-X master only, ducked ~−20 dB under the voice, silent from the Bit of Sense on */}
      {hasBed && (
        <Sequence
          durationInFrames={t.musicFreeFromFrame}
          name="Music bed"
          layout="none"
        >
          <Audio
            src={staticFile(`music/${bed}`)}
            loop
            volume={(f) => {
              const base = speaking(f) ? 0.1 : 0.22;
              const fade = interpolate(
                f,
                [t.musicFreeFromFrame - 36, t.musicFreeFromFrame - 6],
                [1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              return base * fade;
            }}
          />
        </Sequence>
      )}
    </>
  );
};
