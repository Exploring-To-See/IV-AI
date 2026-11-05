import React from "react";
import { COLORS } from "../brand/tokens";

const SKIN = "#C98E62";
const SKIN_D = "#A87048";

/* KIRANA UNCLE — round face, white vest, pencil behind his ear, red khata book on the counter.
   Drawn from the counter up; `blink` 0→1 closes the eyes briefly, `nod` tilts the head (deg). */
export const KiranaUncle: React.FC<{
  width?: number;
  blink?: number;
  nod?: number;
  smile?: number;
}> = ({ width = 520, blink = 0, nod = 0, smile = 1 }) => (
  <svg width={width} height={(width * 560) / 520} viewBox="0 0 520 560">
    {/* body in white vest */}
    <path
      d="M110 560 C110 430 170 360 260 360 C350 360 410 430 410 560 Z"
      fill={SKIN}
    />
    <path
      d="M150 560 C150 450 190 392 216 380 L230 420 C236 440 284 440 290 420 L304 380 C330 392 370 450 370 560 Z"
      fill="#F7F4EE"
    />
    <path
      d="M216 380 C220 404 240 418 260 418 C280 418 300 404 304 380"
      fill="none"
      stroke="#DCD6CB"
      strokeWidth="5"
    />
    {/* neck */}
    <rect x="232" y="318" width="56" height="56" rx="18" fill={SKIN_D} />
    <g transform={`rotate(${nod} 260 300)`}>
      {/* ears */}
      <ellipse cx="160" cy="226" rx="22" ry="30" fill={SKIN_D} />
      <ellipse cx="360" cy="226" rx="22" ry="30" fill={SKIN_D} />
      {/* pencil behind the right ear */}
      <g transform="rotate(-38 372 190)">
        <rect x="330" y="182" width="120" height="16" rx="3" fill="#F2C94C" />
        <rect x="438" y="182" width="16" height="16" fill="#E8A0A0" />
        <path d="M330 182 L312 190 L330 198 Z" fill="#E9D3B0" />
        <path d="M318 188 L312 190 L318 192 Z" fill="#333" />
      </g>
      {/* head */}
      <circle cx="260" cy="220" r="104" fill={SKIN} />
      {/* side hair, bald crown */}
      <path
        d="M160 220 C156 170 176 136 200 124 C186 150 182 186 186 232 Z"
        fill="#6B6B6B"
      />
      <path
        d="M360 220 C364 170 344 136 320 124 C334 150 338 186 334 232 Z"
        fill="#6B6B6B"
      />
      <ellipse cx="236" cy="150" rx="40" ry="16" fill="#fff" opacity="0.18" />
      {/* brows */}
      <path
        d="M204 188 q20 -12 40 0"
        stroke="#4A3B30"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M276 188 q20 -12 40 0"
        stroke="#4A3B30"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      {/* eyes */}
      <ellipse
        cx="224"
        cy="214"
        rx="9"
        ry={9 * (1 - blink) + 1}
        fill="#2A2320"
      />
      <ellipse
        cx="296"
        cy="214"
        rx="9"
        ry={9 * (1 - blink) + 1}
        fill="#2A2320"
      />
      {/* nose + moustache-free smile */}
      <path
        d="M260 226 q-12 26 4 30"
        stroke={SKIN_D}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M226 272 q34 ${22 * smile} 68 0`}
        stroke="#6E3B2A"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="200" cy="254" r="16" fill="#E07A5F" opacity="0.25" />
      <circle cx="320" cy="254" r="16" fill="#E07A5F" opacity="0.25" />
    </g>
  </svg>
);

/* Wooden counter with the red khata book. */
export const Counter: React.FC<{ width?: number }> = ({ width = 1000 }) => (
  <svg width={width} height={(width * 300) / 1000} viewBox="0 0 1000 300">
    <defs>
      <linearGradient id="ctrTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#B07A52" />
        <stop offset="1" stopColor={COLORS.wood} />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="1000" height="44" rx="10" fill="url(#ctrTop)" />
    <rect x="20" y="44" width="960" height="256" fill={COLORS.woodDark} />
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        x={50 + i * 240}
        y="80"
        width="200"
        height="180"
        rx="12"
        fill="none"
        stroke="#4A2F1E"
        strokeWidth="6"
        opacity="0.6"
      />
    ))}
    {/* khata book */}
    <g transform="translate(90 -34)">
      <rect x="0" y="0" width="190" height="40" rx="6" fill="#B23A3A" />
      <rect x="0" y="0" width="22" height="40" rx="4" fill="#8E2B2B" />
      <rect
        x="30"
        y="12"
        width="120"
        height="6"
        rx="3"
        fill="#F2C9A0"
        opacity="0.7"
      />
    </g>
  </svg>
);

/* A hanging bulb with a warm light cone (the shop lamp). */
export const WarmLamp: React.FC<{ x: number; flicker?: number }> = ({
  x,
  flicker = 0,
}) => (
  <>
    <div
      style={{
        position: "absolute",
        left: x - 520,
        top: 300,
        width: 1040,
        height: 1200,
        background:
          "radial-gradient(ellipse 45% 55% at 50% 6%, rgba(255,196,120,0.36) 0%, rgba(255,170,90,0.14) 45%, rgba(0,0,0,0) 75%)",
        opacity: 0.92 + flicker * 0.08,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: x - 2,
        top: 240,
        width: 4,
        height: 70,
        background: "#2A3246",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: x - 34,
        top: 300,
        width: 68,
        height: 30,
        borderRadius: "34px 34px 6px 6px",
        background: "#3A4460",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: x - 20,
        top: 326,
        width: 40,
        height: 40,
        borderRadius: 20,
        background: "#FFE2B0",
        boxShadow: "0 0 40px 18px rgba(255,200,120,0.55)",
      }}
    />
  </>
);

/* Tiny person for crowds and ledger diagrams. */
export const TinyFigure: React.FC<{ color?: string; size?: number }> = ({
  color = COLORS.teal,
  size = 60,
}) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 60 96">
    <circle cx="30" cy="18" r="15" fill={SKIN} />
    <path d="M6 96 C6 60 16 40 30 40 C44 40 54 60 54 96 Z" fill={color} />
  </svg>
);

const CROWD_COLORS = [
  COLORS.teal,
  COLORS.orange,
  COLORS.gold,
  "#7A8CC2",
  COLORS.brick,
  "#9BB57A",
  "#C98BB9",
];
export const Crowd: React.FC<{
  count?: number;
  size?: number;
  reveal?: number;
}> = ({ count = 14, size = 54, reveal = 1 }) => (
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      width: size * 7.4,
      gap: `${size * 0.1}px ${size * 0.08}px`,
      justifyContent: "center",
    }}
  >
    {new Array(count).fill(0).map((_, i) => {
      const t = Math.max(0, Math.min(1, reveal * count - i));
      return (
        <div key={i} style={{ opacity: t, translate: `0px ${(1 - t) * 14}px` }}>
          <TinyFigure
            color={CROWD_COLORS[i % CROWD_COLORS.length]}
            size={size}
          />
        </div>
      );
    })}
  </div>
);

/* One reaching hand + sleeve, pointing right. Mirror with scaleX(-1). */
export const Hand: React.FC<{
  sleeve?: string;
  skin?: string;
  width?: number;
}> = ({ sleeve = "#3D5A99", skin = SKIN, width = 440 }) => (
  <svg width={width} height={(width * 200) / 440} viewBox="0 0 440 200">
    <rect x="0" y="62" width="210" height="84" rx="20" fill={sleeve} />
    <rect
      x="190"
      y="58"
      width="30"
      height="92"
      rx="12"
      fill={sleeve}
      opacity="0.85"
    />
    {/* palm facing in, fingers together, thumb up */}
    <path
      d="M214 70 C250 62 300 62 350 70 C388 76 404 90 404 104 C404 120 388 130 352 134 C300 140 250 140 214 136 Z"
      fill={skin}
    />
    <path
      d="M250 70 C258 38 282 26 298 34 C308 40 300 56 290 68 Z"
      fill={skin}
    />
    <g stroke={SKIN_D} strokeWidth="4" strokeLinecap="round" opacity="0.7">
      <line x1="300" y1="96" x2="384" y2="98" />
      <line x1="300" y1="114" x2="380" y2="118" />
    </g>
  </svg>
);
