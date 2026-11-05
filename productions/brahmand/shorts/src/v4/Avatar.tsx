import React from "react";
import { OffthreadVideo, Sequence, staticFile } from "remotion";
import { FrameOffset, useGlobalFrame } from "../components/timeline";
import { V4, mix } from "./tokens";

/** The HeyGen A-roll (transparent VP9, 1080×1920, 25 fps). Narration plays from the separate WAV, so the
 *  video is always muted. Source framing (measured on the v2 take): face ≈ x 240–770, y 250–1000;
 *  T-shirt text ≈ y 1412–1582 — it must never be visible (series rule: no brands or logos). */
export const AROLL_SRC = "aroll/ep001-aroll-v2.webm";
const FACE: [number, number] = [510, 660]; // source point a circle crop centres on
const FACE_R = 360; // source radius kept inside a circle crop (bottom ≈ y 1020, far above the shirt text)

/** Where the presenter sits. Video: screen = (tx, ty) + s · source. Clip: circle (cx, cy, r). */
export type AvatarPose = {
  s: number;
  tx: number;
  ty: number;
  cx: number;
  cy: number;
  r: number;
  ring: number; // saffron ring opacity (circle crops only)
  o?: number; // overall opacity (circle entrances), default 1
};

/** Full frame, head and shoulders: 1.12× from the top centre. Shirt text lands at y ≥ 1600, under the
 *  navy fade that is fully opaque from y 1470 (the caption band sits on the fade). */
export const FULL_S = 1.12;
export const fullPose = (cx = 540, cy = 760, r = 1500): AvatarPose => ({
  s: FULL_S,
  tx: 540 - 540 * FULL_S,
  ty: 24,
  cx,
  cy,
  r,
  ring: 0,
});

export const circlePose = (cx: number, cy: number, r: number): AvatarPose => {
  const s = r / FACE_R;
  return { s, tx: cx - FACE[0] * s, ty: cy - FACE[1] * s, cx, cy, r, ring: 1 };
};

export const mixPose = (a: AvatarPose, b: AvatarPose, t: number): AvatarPose => ({
  s: mix(a.s, b.s, t),
  tx: mix(a.tx, b.tx, t),
  ty: mix(a.ty, b.ty, t),
  cx: mix(a.cx, b.cx, t),
  cy: mix(a.cy, b.cy, t),
  r: mix(a.r, b.r, t),
  ring: mix(a.ring, b.ring, t),
  o: mix(a.o ?? 1, b.o ?? 1, t),
});

/** Screen y of the top of the shirt text for a pose (used by the KENDU check). */
export const shirtTextTop = (p: AvatarPose) => p.ty + 1400 * p.s;
/** The fade is opaque below this screen y. */
export const FADE_OPAQUE_Y = 1470;
/** Source-space y from which the shirt is fully masked (text starts at ≈ 1412). */
export const SHIRT_MASK_OPAQUE_Y = 1380;

const FADE = `linear-gradient(to bottom, rgba(11,20,38,0) 1180px, rgba(11,20,38,0.82) 1380px, ${V4.navy} ${FADE_OPAQUE_Y}px)`;
const SHIRT_MASK = `linear-gradient(to bottom, rgba(11,20,38,0) 1150px, ${V4.navy} ${SHIRT_MASK_OPAQUE_Y}px)`;
const STAGE = `radial-gradient(ellipse 70% 42% at 50% 30%, ${V4.navyLift} 0%, ${V4.navy} 72%)`;

export const AvatarView: React.FC<{
  pose: AvatarPose;
  trim?: number;
  children?: React.ReactNode;
}> = ({ pose, trim = 0, children }) => {
  const o = pose.o ?? 1;
  if (pose.r <= 0.5 || o <= 0.001) return null;
  const clip = `circle(${pose.r.toFixed(1)}px at ${pose.cx.toFixed(1)}px ${pose.cy.toFixed(1)}px)`;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <div style={{ position: "absolute", inset: 0, clipPath: clip }}>
        <div style={{ position: "absolute", inset: 0, background: STAGE }} />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1920,
            transformOrigin: "0 0",
            transform: `translate(${pose.tx}px, ${pose.ty}px) scale(${pose.s})`,
          }}
        >
          <OffthreadVideo
            src={staticFile(AROLL_SRC)}
            trimBefore={trim}
            muted
            transparent
            style={{ width: 1080, height: 1920 }}
          />
          {/* shirt mask in SOURCE coordinates: moves with the video, so the T-shirt text (source
              y ≥ 1412) is covered in every pose and every transition between poses */}
          <div style={{ position: "absolute", inset: 0, background: SHIRT_MASK }} />
        </div>
        <div style={{ position: "absolute", inset: 0, background: FADE }} />
        {children}
      </div>
      {pose.ring > 0.01 && (
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <circle
            cx={pose.cx}
            cy={pose.cy}
            r={pose.r + 3}
            fill="none"
            stroke={V4.saffron}
            strokeWidth={5}
            opacity={pose.ring}
            style={{ filter: "drop-shadow(0 0 10px rgba(247,147,26,0.45))" }}
          />
        </svg>
      )}
    </div>
  );
};

/** One on-screen appearance of the presenter, [from, to) on the global timeline. The clip is trimmed so
 *  picture stays in sync with the narration WAV. `pose(f)` and `overlay(f)` receive global frames. */
export const AvatarClip: React.FC<{
  from: number;
  to: number;
  pose: (f: number) => AvatarPose;
  overlay?: (f: number) => React.ReactNode;
  name?: string;
}> = ({ from, to, pose, overlay, name }) => (
  <Sequence name={name ?? `avatar ${from}–${to}`} from={from} durationInFrames={to - from}>
    <FrameOffset from={from}>
      <Posed pose={pose} overlay={overlay} trim={from} />
    </FrameOffset>
  </Sequence>
);

const Posed: React.FC<{
  pose: (f: number) => AvatarPose;
  overlay?: (f: number) => React.ReactNode;
  trim: number;
}> = ({ pose, overlay, trim }) => {
  const f = useGlobalFrame();
  return (
    <AvatarView pose={pose(f)} trim={trim}>
      {overlay?.(f)}
    </AvatarView>
  );
};
