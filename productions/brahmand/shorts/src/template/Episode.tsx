import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate } from "remotion";
import { V4 } from "../v4/tokens";
import { AccentLayer } from "./Accents";
import { BaseLayer } from "./Base";
import { Captions, buildCues } from "./Captions";
import { ArtRegistry, EpisodeProvider, useEpisode } from "./context";
import { CutoutLayer } from "./Cutout";
import { StillLayer } from "./Stills";
import { EndScreen } from "./EndScreen";
import { HudLayer, Ledger } from "./Hud";
import { ImpactLayer } from "./Impact";
import { EpisodeSpec, FPS, Word, f } from "./spec";

// One episode = one JSON spec + its word timings. Layers, back to front: footage → impact words that sit
// behind the presenter → presenter → accents & stickers → impact words → HUD → captions → end screen.
// Audio: the one continuous narration, each clip's ambience (in BaseLayer), a room tone so the track never
// drops to digital silence, SFX, and (YT/X master only) a music bed that stops at the Bit of Sense.

/** Seconds from file start to each SFX's transient, so hits land on the word, not before it. */
const PEAK: Record<string, number> = {
  "whoosh-short": 0.11, whoosh: 0.45, paper: 0.84, page: 0.5, clink: 0.1, clatter: 0.58, rattle: 0.05,
  break: 0.33, chime: 0.05, boom: 0.08, rewind: 1.7, riser: 2.52, pop: 0.055, boing: 0.045, tear: 0.125,
};

const Sound: React.FC<{ withMusic: boolean }> = ({ withMusic }) => {
  const { spec, r, media } = useEpisode();
  const bos = r(spec.bosAt);
  return (
    <>
      <Audio src={media(spec.media.narration)} />
      <Audio src={media(spec.media.roomtone)} loop />
      {spec.sfx.map((c, i) => (
        <Sequence key={i} name={`sfx ${c.sfx}`} from={Math.max(0, f(r(c.at) - (PEAK[c.sfx] ?? 0)))}>
          <Audio src={media(`${spec.media.sfxDir}/sfx-${c.sfx}.mp3`)} volume={c.v} />
        </Sequence>
      ))}
      {withMusic && spec.media.bed && (
        <Sequence name="music bed (off from the Bit of Sense)" from={0} durationInFrames={f(bos)}>
          <Audio
            src={media(spec.media.bed)}
            volume={(fr) => interpolate(fr / FPS, [0, 0.6, bos - 1, bos], [0, 0.09, 0.09, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      )}
    </>
  );
};

export type EpisodeProps = { spec: EpisodeSpec; words: Word[]; withMusic?: boolean; ledger?: boolean; art?: ArtRegistry };

export const Episode: React.FC<EpisodeProps> = ({ spec, words, withMusic = false, ledger = true, art }) => {
  const cues = buildCues(words);
  return (
    <EpisodeProvider spec={spec} words={words} art={art}>
      <AbsoluteFill style={{ background: V4.navy, overflow: "hidden" }}>
        <BaseLayer />
        <ImpactLayer behind />
        <CutoutLayer />
        <StillLayer />
        <AccentLayer />
        <ImpactLayer behind={false} />
        <HudLayer />
        <Captions cues={cues} />
        <EndScreen />
        {ledger && spec.hud?.ledger && <Ledger />}
        <Sound withMusic={withMusic} />
      </AbsoluteFill>
    </EpisodeProvider>
  );
};
