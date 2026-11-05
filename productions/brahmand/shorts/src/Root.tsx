import "./index.css";
import React from "react";
import { Composition, Folder } from "remotion";
import { CANVAS } from "./brand/tokens";
import { BrahmandR1, BrahmandR1Music, BRAHMAND_R1_FRAMES } from "./episodes/brahmand-r1/BrahmandR1";

// IV-AI Brahmand on the BitSense template (copied from Exploring-To-See/Bitsense, shorts/src/template, 5 Nov 2026):
// faceless explainer, IV-AI's satellite as the sticker host, cinematic HeyGen clips, Manav narrating.
const base = { width: CANVAS.width, height: CANVAS.height, fps: CANVAS.fps } as const;

export const RemotionRoot: React.FC = () => (
  <Folder name="Brahmand">
    <Composition id="BrahmandR1" component={BrahmandR1} durationInFrames={BRAHMAND_R1_FRAMES} {...base} />
    <Composition id="BrahmandR1Music" component={BrahmandR1Music} durationInFrames={BRAHMAND_R1_FRAMES} {...base} />
  </Folder>
);
