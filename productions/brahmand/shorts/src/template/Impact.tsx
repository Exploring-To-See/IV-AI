import React from "react";
import { Sequence, interpolate, random, spring, useCurrentFrame } from "remotion";
import { BARLOW } from "../brand/fonts";
import { V4 } from "../v4/tokens";
import { clamp, easeOut, useEpisode } from "./context";
import { FPS, ImpactSpec, f } from "./spec";

// Impact words: the spoken word becomes the hero type for a beat (the caption band steps aside).
const SHADOW = `10px 12px 0 ${V4.navy}`;

const ImpactWord: React.FC<{ it: ImpactSpec; len: number }> = ({ it, len }) => {
  const fr = useCurrentFrame();
  const out = interpolate(fr, [len - 5, len], [1, 0], clamp);
  const sp = spring({ frame: fr, fps: FPS, config: { damping: 12, stiffness: 260, mass: 0.6 } });
  const letters = it.text.split("");
  const common: React.CSSProperties = {
    position: "absolute", left: it.x, top: it.y, fontFamily: BARLOW, fontWeight: 800, fontStyle: "italic",
    fontSize: it.size, lineHeight: 0.9, letterSpacing: 2, color: it.color ?? V4.cream, whiteSpace: "nowrap",
    textShadow: SHADOW, opacity: out,
  };
  const at = (extra: string) => `translate(-50%, -50%) rotate(${it.rot ?? 0}deg) ${extra}`;

  if (it.style === "slam" || it.style === "behind") {
    const s = interpolate(fr, [0, 6], [2.1, 1], { ...clamp, easing: easeOut });
    const blur = interpolate(fr, [0, 6], [10, 0], clamp);
    const glow = it.style === "behind" ? `, 0 0 70px rgba(247,147,26,${0.7 * interpolate(fr, [0, 8, 30], [0, 1, 0.4], clamp)})` : "";
    return <div style={{ ...common, transform: at(`scale(${s})`), filter: `blur(${blur}px)`, textShadow: SHADOW + glow }}>{it.text}</div>;
  }
  if (it.style === "wobble") {
    return (
      <div style={{ ...common, transform: at(`scale(${0.6 + 0.4 * sp})`) }}>
        {letters.map((ch, i) => (
          <span key={i} style={{ display: "inline-block", transform: `rotate(${Math.sin(fr / 3 + i * 1.3) * 7 * (1 - Math.min(1, fr / 30) * 0.5)}deg) translateY(${Math.sin(fr / 4 + i) * 6}px)` }}>
            {ch}
          </span>
        ))}
      </div>
    );
  }
  if (it.style === "crack") {
    const split = interpolate(fr, [7, 16], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
    const s = interpolate(fr, [0, 5], [1.8, 1], clamp);
    const half = (top: boolean) => (
      <div
        style={{
          ...common, transform: at(`scale(${s}) translate(${(top ? -1 : 1) * 26 * split}px, ${(top ? -1 : 1) * 30 * split}px) rotate(${(top ? -3 : 3) * split}deg)`),
          clipPath: top ? "polygon(0 0,100% 0,100% 46%,78% 54%,55% 44%,34% 56%,12% 46%,0 55%)" : "polygon(0 55%,12% 46%,34% 56%,55% 44%,78% 54%,100% 46%,100% 100%,0 100%)",
        }}
      >
        {it.text}
      </div>
    );
    return <>{half(true)}{half(false)}</>;
  }
  if (it.style === "scramble") {
    const glyphs = "0123456789₹%#";
    const shown = letters.map((ch, i) => (fr >= 4 + i * 2 ? ch : glyphs[Math.floor(random(`sc${fr}-${i}`) * glyphs.length)])).join("");
    return <div style={{ ...common, fontStyle: "normal", transform: at(`scale(${0.85 + 0.15 * sp})`), color: fr >= 4 + letters.length * 2 ? it.color : V4.saffron }}>{shown}</div>;
  }
  if (it.style === "stamp") {
    const s = interpolate(fr, [0, 5], [1.7, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 4) });
    const o = interpolate(fr, [0, 2], [0, 1], clamp);
    return (
      <div
        style={{
          ...common, fontStyle: "normal", textShadow: "none", opacity: out * o * 0.95, transform: at(`scale(${s})`),
          border: `10px solid ${it.color}`, borderRadius: 14, padding: "6px 22px 0", background: "rgba(11,20,38,0.25)",
        }}
      >
        {it.text}
      </div>
    );
  }
  if (it.style === "join") {
    const mid = Math.ceil(letters.length / 2);
    const k = 1 - spring({ frame: fr, fps: FPS, config: { damping: 15, stiffness: 420, mass: 0.5 } });
    return (
      <div style={{ ...common, transform: at("") }}>
        <span style={{ display: "inline-block", transform: `translateX(${-420 * k}px)`, opacity: Math.min(1, (1 - k) * 2) }}>{letters.slice(0, mid).join("")}</span>
        <span style={{ display: "inline-block", transform: `translateX(${420 * k}px)`, opacity: Math.min(1, (1 - k) * 2) }}>{letters.slice(mid).join("")}</span>
      </div>
    );
  }
  const jx = (random(`jx${fr}`) - 0.5) * 22 * (1 - Math.min(1, fr / 24) * 0.6);
  const jy = (random(`jy${fr}`) - 0.5) * 16 * (1 - Math.min(1, fr / 24) * 0.6);
  return <div style={{ ...common, transform: at(`translate(${jx}px, ${jy}px) scale(${0.7 + 0.3 * sp})`) }}>{it.text}</div>;
};

/** `behind` impacts render under the presenter (depth); the rest float above everything. */
export const ImpactLayer: React.FC<{ behind: boolean }> = ({ behind }) => {
  const { spec, r } = useEpisode();
  return (
    <>
      {spec.impacts.filter((it) => (it.style === "behind") === behind).map((it, i) => {
        const a = r(it.at);
        const len = Math.max(6, f(it.to !== undefined ? r(it.to) : a + 0.8) - f(a));
        return (
          <Sequence key={i} name={`impact ${it.text}`} from={f(a)} durationInFrames={len}>
            <ImpactWord it={it} len={len} />
          </Sequence>
        );
      })}
    </>
  );
};
