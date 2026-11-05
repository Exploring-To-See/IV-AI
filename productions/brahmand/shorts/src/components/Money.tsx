import React from "react";
import { COLORS } from "../brand/tokens";
import { POPPINS } from "../brand/fonts";

/* ------------------------------------------------------------------ */
/* StylizedNote — our own ₹ note. No portrait, emblem, "Reserve Bank"  */
/* text, signature or serial. `drain` 0→1 fades it to plain paper.     */
/* ------------------------------------------------------------------ */
export const StylizedNote: React.FC<{
  amount?: string;
  width?: number;
  drain?: number;
  face?: "front" | "back";
  style?: React.CSSProperties;
}> = ({ amount = "500", width = 600, drain = 0, face = "front", style }) => {
  const h = (width * 280) / 600;
  return (
    <svg
      width={width}
      height={h}
      viewBox="0 0 600 280"
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <linearGradient id="noteFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8F0E2" />
          <stop offset="1" stopColor="#F0DDC0" />
        </linearGradient>
        <linearGradient id="notePaper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EEEAE2" />
          <stop offset="1" stopColor="#DCD6CB" />
        </linearGradient>
        <pattern
          id="fibres"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M3 8 q8 -3 14 1 M22 30 q6 3 12 -1 M8 26 q3 5 9 6 M28 10 q4 -4 9 -2"
            stroke="#B9B1A3"
            strokeWidth="0.8"
            fill="none"
            opacity="0.55"
          />
        </pattern>
      </defs>
      {/* paper base (always there — the "just paper" underneath) */}
      <rect
        x="0"
        y="0"
        width="600"
        height="280"
        rx="16"
        fill="url(#notePaper)"
      />
      <rect x="0" y="0" width="600" height="280" rx="16" fill="url(#fibres)" />
      {face === "front" && (
        <g opacity={1 - drain}>
          <rect
            x="0"
            y="0"
            width="600"
            height="280"
            rx="16"
            fill="url(#noteFront)"
          />
          <rect
            x="14"
            y="14"
            width="572"
            height="252"
            rx="10"
            fill="none"
            stroke={COLORS.orange}
            strokeWidth="2"
            opacity="0.55"
          />
          {/* abstract rosette (not an emblem) */}
          <g
            transform="translate(118 140)"
            fill="none"
            stroke={COLORS.orange}
            strokeWidth="1.4"
            opacity="0.5"
          >
            {new Array(12).fill(0).map((_, i) => (
              <ellipse
                key={i}
                rx="64"
                ry="24"
                transform={`rotate(${i * 15})`}
              />
            ))}
            <circle r="18" stroke={COLORS.gold} strokeWidth="2" />
          </g>
          {/* wave lines */}
          <g
            fill="none"
            stroke={COLORS.orange}
            strokeWidth="1.3"
            opacity="0.35"
          >
            {[0, 1, 2].map((k) => (
              <path
                key={k}
                d={`M 220 ${214 + k * 10} q 40 -14 80 0 t 80 0 t 80 0 t 80 0 t 40 0`}
              />
            ))}
          </g>
          {/* generic thread strip */}
          <rect
            x="206"
            y="14"
            width="8"
            height="252"
            fill={COLORS.teal}
            opacity="0.45"
          />
          <rect x="206" y="14" width="8" height="252" fill="url(#fibres)" />
          <text
            x="560"
            y="58"
            textAnchor="end"
            fontFamily={POPPINS}
            fontWeight={800}
            fontSize="30"
            fill={COLORS.ink}
            opacity="0.55"
          >
            {amount}
          </text>
          <text
            x="40"
            y="250"
            fontFamily={POPPINS}
            fontWeight={800}
            fontSize="26"
            fill={COLORS.ink}
            opacity="0.4"
          >
            {amount}
          </text>
          <text
            x="560"
            y="182"
            textAnchor="end"
            fontFamily={POPPINS}
            fontWeight={800}
            fontSize="118"
            letterSpacing="-4"
            fill={COLORS.ink}
          >
            <tspan fill={COLORS.orange}>₹</tspan>
            {amount}
          </text>
        </g>
      )}
      <rect
        x="1"
        y="1"
        width="598"
        height="278"
        rx="16"
        fill="none"
        stroke="rgba(0,0,0,0.12)"
        strokeWidth="2"
      />
    </svg>
  );
};

/* Lydian-style coin with a stylised lion head; `spin` in degrees around Y (use a wrapper). */
export const Coin: React.FC<{
  size?: number;
  motif?: "lion" | "rupee" | "plain";
  shade?: number;
}> = ({ size = 220, motif = "lion", shade = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220">
    <defs>
      <radialGradient id={`coinG${motif}`} cx="0.38" cy="0.32" r="0.8">
        <stop offset="0" stopColor="#F4DA86" />
        <stop offset="0.55" stopColor={COLORS.gold} />
        <stop offset="1" stopColor="#8C6E14" />
      </radialGradient>
    </defs>
    {/* slightly lumpy electrum blank */}
    <path
      d="M110 8 C165 6 214 50 212 110 C210 170 168 213 108 212 C50 211 7 168 9 108 C11 52 55 10 110 8 Z"
      fill={`url(#coinG${motif})`}
    />
    <path
      d="M110 22 C158 21 198 60 197 110 C196 160 160 198 109 197 C60 196 23 159 24 109 C25 61 62 23 110 22 Z"
      fill="none"
      stroke="#8C6E14"
      strokeWidth="3"
      opacity="0.5"
    />
    {motif === "lion" && (
      <g transform="translate(112 112)" fill="#8C6E14" opacity="0.85">
        {/* mane */}
        <path
          d={
            new Array(14)
              .fill(0)
              .map((_, i) => {
                const a = (i / 14) * Math.PI * 2;
                const r1 = 62,
                  r2 = 44;
                const a2 = a + Math.PI / 14;
                return `${i ? "L" : "M"} ${Math.cos(a) * r1} ${Math.sin(a) * r1} L ${Math.cos(a2) * r2} ${Math.sin(a2) * r2}`;
              })
              .join(" ") + " Z"
          }
          opacity="0.75"
        />
        {/* head + open jaw facing right */}
        <path
          d="M -30 -20 C -10 -44 34 -38 44 -10 L 58 -4 L 40 6 L 56 18 C 30 30 -6 36 -28 18 C -40 8 -40 -8 -30 -20 Z"
          fill="#6F5510"
        />
        <circle cx="18" cy="-14" r="5" fill={COLORS.goldLight} />
      </g>
    )}
    {motif === "rupee" && (
      <text
        x="110"
        y="142"
        textAnchor="middle"
        fontFamily={POPPINS}
        fontWeight={800}
        fontSize="100"
        fill="#7A5E0F"
        opacity="0.85"
      >
        ₹
      </text>
    )}
    <ellipse
      cx="80"
      cy="60"
      rx="40"
      ry="16"
      fill="#fff"
      opacity={0.25 - shade * 0.2}
      transform="rotate(-30 80 60)"
    />
    <rect
      width="220"
      height="220"
      fill="#000"
      opacity={shade * 0.35}
      style={{ mixBlendMode: "multiply" }}
    />
  </svg>
);

/* Square punch-marked coin (India) with simple sun + wheel symbols. */
export const PunchCoin: React.FC<{ size?: number }> = ({ size = 170 }) => (
  <svg width={size} height={size} viewBox="0 0 170 170">
    <defs>
      <linearGradient id="pcG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E3E6EA" />
        <stop offset="1" stopColor="#8F979F" />
      </linearGradient>
    </defs>
    <path
      d="M20 14 L150 10 Q160 10 160 22 L156 150 Q156 160 146 160 L18 156 Q8 156 9 146 L12 24 Q12 14 20 14 Z"
      fill="url(#pcG)"
    />
    <g stroke="#5E666E" strokeWidth="5" fill="none" strokeLinecap="round">
      {/* sun */}
      <circle cx="58" cy="60" r="16" />
      {new Array(8).fill(0).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={58 + Math.cos(a) * 24}
            y1={60 + Math.sin(a) * 24}
            x2={58 + Math.cos(a) * 34}
            y2={60 + Math.sin(a) * 34}
          />
        );
      })}
      {/* wheel */}
      <circle cx="112" cy="112" r="26" />
      {new Array(6).fill(0).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={112}
            y1={112}
            x2={112 + Math.cos(a) * 26}
            y2={112 + Math.sin(a) * 26}
          />
        );
      })}
      {/* small hill mark */}
      <path d="M 32 128 q 10 -18 20 0 q 10 -18 20 0" />
    </g>
  </svg>
);

/* Cowrie shell, underside view (the slit with teeth). */
export const KauriShell: React.FC<{ size?: number; rot?: number }> = ({
  size = 110,
  rot = 0,
}) => (
  <svg
    width={size}
    height={size * 1.3}
    viewBox="0 0 110 143"
    style={{ rotate: `${rot}deg` }}
  >
    <defs>
      <radialGradient id="cowG" cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#FFFDF7" />
        <stop offset="0.6" stopColor="#EFE3C9" />
        <stop offset="1" stopColor="#C9B48C" />
      </radialGradient>
    </defs>
    <path
      d="M55 4 C92 6 106 44 104 78 C102 114 84 139 55 139 C26 139 8 114 6 78 C4 44 18 6 55 4 Z"
      fill="url(#cowG)"
    />
    <path
      d="M55 22 C60 50 60 96 55 124"
      stroke="#8B7550"
      strokeWidth="6"
      fill="none"
      strokeLinecap="round"
    />
    <g stroke="#A58E63" strokeWidth="3" strokeLinecap="round">
      {new Array(9).fill(0).map((_, i) => {
        const y = 32 + i * 10.5;
        return (
          <g key={i}>
            <line x1={48} y1={y} x2={40} y2={y + 2} />
            <line x1={62} y1={y} x2={70} y2={y + 2} />
          </g>
        );
      })}
    </g>
    <ellipse
      cx="36"
      cy="30"
      rx="14"
      ry="7"
      fill="#fff"
      opacity="0.6"
      transform="rotate(-35 36 30)"
    />
  </svg>
);

/* Clay tablet — wedge marks appear with `progress` 0→1. */
export const ClayTablet: React.FC<{ width?: number; progress?: number }> = ({
  width = 420,
  progress = 1,
}) => {
  const marks: { x: number; y: number; kind: "wedge" | "tally" }[] = [];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 6; c++)
      marks.push({
        x: 60 + c * 55 + (r % 2) * 10,
        y: 70 + r * 62,
        kind: c % 3 === 2 ? "tally" : "wedge",
      });
  const shown = Math.floor(progress * marks.length);
  return (
    <svg width={width} height={(width * 340) / 420} viewBox="0 0 420 340">
      <defs>
        <radialGradient id="clayG" cx="0.4" cy="0.35" r="0.85">
          <stop offset="0" stopColor="#D1A07A" />
          <stop offset="0.7" stopColor={COLORS.clay} />
          <stop offset="1" stopColor={COLORS.clayDark} />
        </radialGradient>
      </defs>
      <rect x="10" y="10" width="400" height="320" rx="46" fill="url(#clayG)" />
      <rect
        x="10"
        y="10"
        width="400"
        height="320"
        rx="46"
        fill="none"
        stroke="#6E4629"
        strokeWidth="4"
        opacity="0.4"
      />
      {marks.slice(0, shown).map((m, i) =>
        m.kind === "wedge" ? (
          <g key={i} fill="#6B4325">
            <path d={`M ${m.x} ${m.y} l 18 0 l -9 14 z`} />
            <rect x={m.x + 7.5} y={m.y + 12} width="3" height="16" />
          </g>
        ) : (
          <g key={i} stroke="#6B4325" strokeWidth="4" strokeLinecap="round">
            {[0, 8, 16].map((d) => (
              <line key={d} x1={m.x + d} y1={m.y} x2={m.x + d} y2={m.y + 26} />
            ))}
          </g>
        ),
      )}
    </svg>
  );
};

export const MetalBar: React.FC<{
  metal?: "gold" | "silver";
  width?: number;
}> = ({ metal = "gold", width = 240 }) => {
  const [a, b, c] =
    metal === "gold"
      ? ["#F6DE8A", COLORS.gold, "#8C6E14"]
      : ["#F1F3F5", COLORS.silver, "#6F7780"];
  return (
    <svg width={width} height={(width * 110) / 240} viewBox="0 0 240 110">
      <defs>
        <linearGradient id={`bar${metal}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.5" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      <path d="M40 10 L200 10 L232 100 L8 100 Z" fill={`url(#bar${metal})`} />
      <path d="M40 10 L200 10 L188 34 L52 34 Z" fill="#fff" opacity="0.28" />
    </svg>
  );
};

/* Chain between two points (horizontal). `snap` 0→1 breaks it in the middle. */
export const Chain: React.FC<{
  length?: number;
  snap?: number;
  color?: string;
}> = ({ length = 300, snap = 0, color = "#A7ADB5" }) => {
  const n = Math.round(length / 34);
  return (
    <svg
      width={length}
      height={60}
      viewBox={`0 0 ${length} 60`}
      style={{ overflow: "visible" }}
    >
      {new Array(n).fill(0).map((_, i) => {
        const left = i < n / 2;
        const off = snap * (left ? -1 : 1) * (18 + Math.abs(i - n / 2) * 2);
        const drop = snap * snap * 60 * (left ? 1 : 0.6);
        const rot = snap * (left ? -18 : 22);
        const x = i * 34 + 17;
        return (
          <g
            key={i}
            transform={`translate(${x + off} ${30 + drop}) rotate(${rot})`}
          >
            {i % 2 === 0 ? (
              <rect
                x="-20"
                y="-10"
                width="40"
                height="20"
                rx="10"
                fill="none"
                stroke={color}
                strokeWidth="6"
              />
            ) : (
              <rect x="-20" y="-4" width="40" height="8" rx="4" fill={color} />
            )}
          </g>
        );
      })}
    </svg>
  );
};
