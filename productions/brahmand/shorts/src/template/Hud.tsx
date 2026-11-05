import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BARLOW } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { At, clamp, easeOut, fadeOut, useEpisode } from "./context";
import { HUD, TITLE_PIN, f } from "./spec";

// Heads-up layer: the episode title, era chips, and the optional series marks (EP chip, Ledger progress bar),
// which are off by default (spec.hud; user, 2026-10-09). Frame 0 carries the title as an oversized headline;
// at intro.morphAt it shrinks into a small title pinned top-centre for the rest of the episode
// (spec.hud.title = "pin", the default; user, 2026-10-10), or lifts away ("lift"), or flies into the EP chip.

const HOOK = { cx: 505, cy: 400, size: 150 } as const;
type TitleMode = "pin" | "lift" | "chip";

/** The episode title. `k` = 0: the frame-0 headline; 1: arrived (pinned top-centre, gone, or in the chip). */
export const HookTitle: React.FC<{ k?: number; enter?: number; mode?: TitleMode; o?: number }> = ({ k = 0, enter = 1, mode = "pin", o = 1 }) => {
  const { spec } = useEpisode();
  const fr = useCurrentFrame();
  const words = spec.hook.toUpperCase().split(" ");
  const accent = (spec.intro.accent ?? words[words.length - 1]).toUpperCase();
  const to =
    mode === "chip" ? { x: 330, y: HUD.epY + 28, s: 40 / HOOK.size } : mode === "pin" ? { x: TITLE_PIN.cx, y: TITLE_PIN.cy, s: TITLE_PIN.scale } : { x: HOOK.cx, y: HOOK.cy - 150, s: 0.85 };
  const x = HOOK.cx + (to.x - HOOK.cx) * k;
  const y = HOOK.cy + (to.y - HOOK.cy) * k;
  // long titles shrink at frame 0 only (spec.intro.fit); the pinned size stays the series size
  const s0 = spec.intro.fit ?? 1;
  const s = (s0 + (to.s - s0) * k) * (0.6 + 0.4 * enter);
  const breathe = 1 + 0.015 * Math.sin(fr / 9) * (1 - k);
  const fade = mode === "pin" ? 1 : 1 - interpolate(k, [0.75, 1], [0, 1], clamp);
  const pill = mode === "pin" ? interpolate(k, [0.55, 1], [0, 1], clamp) : 0;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s * breathe}) rotate(${-3 * (1 - k)}deg)`,
        fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic", fontSize: HOOK.size, lineHeight: 0.92, letterSpacing: 1 + 5 * pill,
        color: V4.cream, whiteSpace: "nowrap", opacity: Math.min(1, enter * 2) * fade * o,
        textShadow: `${9 * (1 - pill)}px ${11 * (1 - pill)}px 0 ${V4.navy}, 0 0 40px rgba(11,20,38,0.55)`,
      }}
    >
      {/* pinned state: a quiet translucent pill so the title reads on bright footage without shouting */}
      <div style={{ position: "absolute", inset: "-30px -70px -22px -70px", borderRadius: 140, background: "rgba(11,20,38,0.62)", border: "7px solid rgba(245,239,230,0.22)", opacity: pill }} />
      <span style={{ position: "relative" }}>
        {words.map((w, i) => (
          <span key={i} style={{ color: w === accent ? V4.saffron : V4.cream, marginRight: i < words.length - 1 ? "0.22em" : 0 }}>
            {w}
          </span>
        ))}
      </span>
      <div style={{ position: "relative", height: 14, marginTop: 10, borderRadius: 7, background: V4.saffron, transform: `scaleX(${enter})`, transformOrigin: "0 50%", boxShadow: `6px 7px 0 ${V4.navy}`, opacity: 1 - k }} />
    </div>
  );
};

const EpChip: React.FC<{ k: number }> = ({ k }) => {
  const { spec } = useEpisode();
  return (
    <div
      style={{
        position: "absolute", left: HUD.x, top: HUD.epY, height: 56, display: "flex", alignItems: "center", borderRadius: 10, overflow: "hidden",
        boxShadow: `5px 6px 0 rgba(11,20,38,0.75)`, clipPath: `inset(0 ${100 - 100 * k}% 0 0 round 10px)`,
        fontFamily: BARLOW, fontWeight: 700, fontSize: 38, letterSpacing: 2, whiteSpace: "nowrap",
      }}
    >
      <span style={{ background: V4.saffron, color: V4.navy, padding: "0 16px", height: "100%", display: "flex", alignItems: "center" }}>
        EP {spec.episode}/{spec.of}
      </span>
      <span style={{ background: "rgba(11,20,38,0.88)", color: V4.cream, padding: "0 18px", height: "100%", display: "flex", alignItems: "center" }}>
        {spec.hook.toUpperCase()}
      </span>
    </div>
  );
};

/** The Ledger: a thin saffron progress bar that fills to 100 % on the very last frame. */
export const Ledger: React.FC = () => {
  const fr = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Math.min(1, fr / Math.max(1, durationInFrames - 1));
  const W = 950 - HUD.x;
  return (
    <div style={{ position: "absolute", left: HUD.x, top: HUD.ledgerY, width: W, height: 8, borderRadius: 4, background: "rgba(245,239,230,0.28)", boxShadow: "0 2px 6px rgba(0,0,0,0.35)" }}>
      <div style={{ width: W * p, height: 8, borderRadius: 4, background: V4.saffron }} />
      <div style={{ position: "absolute", left: W * p - 8, top: -4, width: 16, height: 16, borderRadius: 8, background: V4.saffron, border: `3px solid ${V4.cream}`, boxSizing: "border-box" }} />
    </div>
  );
};

const titleMode = (spec: ReturnType<typeof useEpisode>["spec"]): TitleMode => (spec.hud?.epChip ? "chip" : spec.hud?.title ?? "pin");
const chipTop = (spec: ReturnType<typeof useEpisode>["spec"]) => {
  const m = titleMode(spec);
  return m === "chip" ? HUD.chipYUnderEp : m === "pin" ? HUD.chipYUnderTitle : HUD.chipY;
};

const EraChips: React.FC = () => {
  const { spec, r } = useEpisode();
  return (
    <>
      {spec.chips.map((c) => (
        <At key={c.text} from={r(c.at)} to={r(c.to)} name={`chip ${c.text}`}>
          {(fr, len) => {
            const k = interpolate(fr, [0, 8], [0, 1], { ...clamp, easing: easeOut });
            return (
              <div
                style={{
                  position: "absolute", left: HUD.x, top: chipTop(spec) + (c.row ?? 0) * HUD.chipRowH, opacity: fadeOut(fr, len),
                  clipPath: `inset(0 ${100 - k * 100}% 0 0)`, background: V4.cream, color: V4.navy, borderRadius: 8,
                  padding: "4px 20px 2px 14px", fontFamily: BARLOW, fontWeight: 800, fontSize: 50, letterSpacing: 5,
                  boxShadow: `6px 7px 0 ${V4.navy}`, display: "flex", alignItems: "center", gap: 12,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: 7, background: V4.saffron, display: "inline-block" }} />
                {c.text}
              </div>
            );
          }}
        </At>
      ))}
    </>
  );
};

export const HudLayer: React.FC = () => {
  const { spec, r } = useEpisode();
  const fr = useCurrentFrame();
  const morph = f(r(spec.intro.morphAt));
  const k = interpolate(fr, [morph, morph + 12], [0, 1], { ...clamp, easing: easeOut });
  const chip = interpolate(fr, [morph + 6, morph + 14], [0, 1], { ...clamp, easing: easeOut });
  const end = f(spec.endAt);
  const mode = titleMode(spec);
  // the pinned title steps aside in its hide windows (5-frame fades) and for the end screen
  let o = interpolate(fr, [end - 5, end], [1, 0], clamp);
  for (const [a, z] of spec.hud?.titleHide ?? []) {
    const fa = f(r(a)), fz = f(r(z));
    o = Math.min(o, fr < fa || fr >= fz + 5 ? 1 : fr < fa + 5 ? 1 - (fr - fa) / 5 : fr < fz ? 0 : (fr - fz) / 5);
  }
  const showTitle = mode === "pin" ? fr < end : fr < morph + 13;
  return (
    <>
      {showTitle && <HookTitle k={k} mode={mode} o={o} />}
      {mode === "chip" && fr < end && fr >= morph + 6 && <EpChip k={chip} />}
      <EraChips />
    </>
  );
};
