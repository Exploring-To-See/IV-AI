import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { INTER } from "../../brand/fonts";
import { Episode } from "../../template/Episode";
import { EpisodeSpec, durationFrames } from "../../template/spec";
import episode from "./episode.json";
import timing from "./words.json";

// IV-AI Brahmand, Week 1 Reel 1 (script v5, "Nobody came to this party"), on the BitSense template.
// Faceless explainer (Ishan, 5 Nov 2026): HeyGen cinematic clips, NASA's real Hawking photo, IV-AI's satellite as the
// sticker host (its screen-face talks; no lips), Manav narrating. Spec: make_spec.py -> episode.json.

/** NASA's photo of Stephen Hawking (NASA/Paul E. Alers, 21 April 2008), a slow push with a warm grade. */
const Hawking: React.FC = () => {
  const fr = useCurrentFrame();
  const s = interpolate(fr, [0, 100], [1.06, 1.16]);
  return (
    <AbsoluteFill style={{ background: "#0B1026" }}>
      <Img src={staticFile("brahmand/r1/hawking.jpg")} style={{ width: 1080, height: 1920, objectFit: "cover", objectPosition: "45% 30%", transform: `scale(${s})`, filter: "saturate(0.9) contrast(1.05)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 40%, rgba(5,8,22,0.7) 100%)" }} />
      <div style={{ position: "absolute", right: 40, bottom: 470, fontFamily: INTER, fontWeight: 600, fontSize: 24, color: "rgba(245,239,230,0.85)", textShadow: "0 2px 6px rgba(0,0,0,0.8)" }}>
        Photo: NASA/Paul E. Alers
      </div>
    </AbsoluteFill>
  );
};

const WORDS = timing.words;
export const BRAHMAND_R1 = episode as unknown as EpisodeSpec;
export const BRAHMAND_R1_FRAMES = durationFrames(BRAHMAND_R1);
const ART = { hawking: Hawking };
/** Instagram master (Reels: add music in-app if wanted). */
export const BrahmandR1: React.FC = () => <Episode spec={BRAHMAND_R1} words={WORDS} art={ART} />;
/** With the documentary bed (off from the big-idea card, the template's rule). */
export const BrahmandR1Music: React.FC = () => <Episode spec={BRAHMAND_R1} words={WORDS} art={ART} withMusic />;
