import React from "react";
import { COLORS } from "../brand/tokens";
import { INTER, POPPINS } from "../brand/fonts";
import { glyphText } from "./Glyphs";

/* GenericPhone — a generic "Paid ✓" screen. No real app UI, logo or colours. `paid` 0→1. */
export const GenericPhone: React.FC<{
  width?: number;
  amount?: string;
  paid?: number;
  press?: number;
}> = ({ width = 380, amount = "₹500", paid = 0, press = 0 }) => {
  const h = width * 2;
  return (
    <div style={{ position: "relative", width, height: h }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: width * 0.14,
          background: "#0A1122",
          boxShadow: "0 50px 90px rgba(0,0,0,0.55), 0 0 0 3px #2A3550 inset",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: width * 0.045,
          borderRadius: width * 0.1,
          background: `linear-gradient(180deg, #1B2A48 0%, #111C33 100%)`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            marginTop: width * 0.06,
            width: width * 0.28,
            height: width * 0.06,
            borderRadius: 99,
            background: "#0A1122",
          }}
        />
        <div
          style={{
            marginTop: width * 0.22,
            fontFamily: INTER,
            fontWeight: 600,
            fontSize: width * 0.07,
            letterSpacing: 3,
            color: "rgba(245,239,230,0.6)",
          }}
        >
          PAY
        </div>
        <div
          style={{
            marginTop: width * 0.04,
            fontFamily: POPPINS,
            fontWeight: 800,
            fontSize: width * 0.25,
            color: COLORS.cream,
            letterSpacing: -2,
            opacity: 1 - paid * 0.2,
          }}
        >
          {amount}
        </div>
        {/* button → paid state */}
        <div
          style={{
            position: "relative",
            marginTop: width * 0.16,
            width: width * 0.62,
            height: width * 0.2,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 99,
              border: `3px solid ${COLORS.teal}`,
              background: `rgba(46,196,182,${0.12 + paid * 0.88})`,
              scale: String(1 - press * 0.05),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: POPPINS,
              fontWeight: 700,
              fontSize: width * 0.085,
              color: paid > 0.5 ? COLORS.navy : COLORS.teal,
            }}
          >
            {paid > 0.5 ? glyphText("Paid ✓") : "Pay"}
          </div>
        </div>
        <div
          style={{
            marginTop: width * 0.14,
            width: width * 0.3,
            height: width * 0.3,
            borderRadius: "50%",
            background: COLORS.teal,
            opacity: paid,
            scale: String(0.9 + 0.1 * paid),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width={width * 0.16} height={width * 0.16} viewBox="0 0 24 24">
            <path
              d="M4 12.5 L9.5 18 L20 6.5"
              fill="none"
              stroke={COLORS.navy}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="26"
              strokeDashoffset={26 * (1 - paid)}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

/* Fingertip that taps. */
export const Finger: React.FC<{ width?: number }> = ({ width = 150 }) => (
  <svg width={width} height={width * 2} viewBox="0 0 150 300">
    <path d="M40 300 L40 70 C40 30 110 30 110 70 L110 300 Z" fill="#C98E62" />
    <path
      d="M52 60 C54 40 96 40 98 60 L98 92 C84 100 66 100 52 92 Z"
      fill="#E7B89A"
      opacity="0.8"
    />
  </svg>
);

/* Unbranded shop items. */
export const MilkPacket: React.FC<{ size?: number }> = ({ size = 170 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 170 204">
    <path
      d="M20 30 L150 30 L160 190 Q160 200 150 200 L20 200 Q10 200 10 190 Z"
      fill="#F7F7F4"
    />
    <path d="M20 30 L40 8 L130 8 L150 30 Z" fill="#E4E7EA" />
    <rect x="12" y="104" width="146" height="42" fill="#5B8BD6" />
    <path
      d="M85 66 C98 82 104 92 104 100 C104 112 95 118 85 118 C75 118 66 112 66 100 C66 92 72 82 85 66 Z"
      fill="#5B8BD6"
      transform="translate(0 -38)"
    />
    <text
      x="85"
      y="134"
      textAnchor="middle"
      fontFamily={POPPINS}
      fontWeight={800}
      fontSize="26"
      fill="#fff"
    >
      MILK
    </text>
  </svg>
);

export const VegBasket: React.FC<{ size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 220 187">
    <ellipse cx="70" cy="70" rx="34" ry="32" fill="#D64545" />
    <path d="M62 40 q8 -14 18 0" stroke="#3E8E4F" strokeWidth="6" fill="none" />
    <ellipse
      cx="140"
      cy="62"
      rx="26"
      ry="46"
      fill="#6B3E8A"
      transform="rotate(28 140 62)"
    />
    <path
      d="M150 20 l14 -10"
      stroke="#3E8E4F"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M100 70 C96 30 118 14 130 18 C126 40 118 60 100 70 Z"
      fill="#4FA35F"
    />
    <path
      d="M20 90 L200 90 L180 180 Q178 186 170 186 L50 186 Q42 186 40 180 Z"
      fill="#B7834F"
    />
    {[112, 134, 156].map((y) => (
      <line
        key={y}
        x1="30"
        y1={y}
        x2="192"
        y2={y}
        stroke="#8E6036"
        strokeWidth="5"
      />
    ))}
    {[60, 90, 120, 150, 180].map((x) => (
      <line
        key={x}
        x1={x}
        y1="92"
        x2={x - 8}
        y2="184"
        stroke="#8E6036"
        strokeWidth="4"
        opacity="0.7"
      />
    ))}
  </svg>
);

export const ChaiPouch: React.FC<{ size?: number }> = ({ size = 150 }) => (
  <svg width={size} height={size * 1.35} viewBox="0 0 150 202">
    <path
      d="M18 20 L132 20 L140 190 Q140 200 130 200 L20 200 Q10 200 10 190 Z"
      fill="#B5652F"
    />
    <rect x="18" y="8" width="114" height="18" rx="4" fill="#8E4B20" />
    <circle cx="75" cy="104" r="38" fill="#F5EFE6" />
    <path
      d="M58 104 C58 86 92 86 92 104 L90 120 Q75 128 60 120 Z"
      fill="#8E4B20"
    />
    <path
      d="M92 100 q12 2 10 12 q-2 8 -12 6"
      stroke="#8E4B20"
      strokeWidth="5"
      fill="none"
    />
    <path
      d="M70 80 q-6 -12 4 -20 M80 80 q-6 -12 4 -20"
      stroke="#8E4B20"
      strokeWidth="3"
      fill="none"
      opacity="0.7"
    />
    <text
      x="75"
      y="178"
      textAnchor="middle"
      fontFamily={POPPINS}
      fontWeight={800}
      fontSize="26"
      fill="#F5EFE6"
    >
      CHAI
    </text>
  </svg>
);

/* Cart piled with heavy coins; `crack` 0→1 cracks the wheel (brick red). */
export const Cart: React.FC<{
  width?: number;
  crack?: number;
  coins?: number;
}> = ({ width = 520, crack = 0, coins = 1 }) => (
  <svg
    width={width}
    height={(width * 320) / 520}
    viewBox="0 0 520 320"
    style={{ overflow: "visible" }}
  >
    {/* coin mound */}
    <g opacity={coins}>
      {new Array(34).fill(0).map((_, i) => {
        const row = Math.floor(Math.sqrt(i * 2));
        const x = 120 + ((i * 53) % 260) + (row % 2) * 12;
        const y = 150 - row * 16 - (Math.sin(i * 1.7) + 1) * 8;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="26"
            ry="10"
            fill={i % 3 ? COLORS.gold : COLORS.goldLight}
            stroke="#8C6E14"
            strokeWidth="2"
          />
        );
      })}
    </g>
    {/* bed */}
    <rect x="70" y="150" width="380" height="54" rx="8" fill={COLORS.wood} />
    <rect x="70" y="150" width="380" height="12" rx="6" fill="#B07A52" />
    <line
      x1="450"
      y1="170"
      x2="520"
      y2="140"
      stroke={COLORS.woodDark}
      strokeWidth="12"
      strokeLinecap="round"
    />
    {/* wheels */}
    {[150, 370].map((cx, k) => (
      <g key={cx} transform={`translate(${cx} 238)`}>
        <circle r="58" fill="none" stroke={COLORS.woodDark} strokeWidth="14" />
        {new Array(8).fill(0).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={Math.cos(a) * 52}
              y2={Math.sin(a) * 52}
              stroke={COLORS.woodDark}
              strokeWidth="6"
            />
          );
        })}
        <circle r="10" fill="#3A2718" />
        {k === 0 && crack > 0 && (
          <path
            d="M -10 -58 L 6 -30 L -8 -8 L 12 18 L -2 40 L 10 58"
            fill="none"
            stroke={COLORS.brick}
            strokeWidth="7"
            strokeLinejoin="round"
            strokeDasharray="200"
            strokeDashoffset={200 * (1 - crack)}
          />
        )}
      </g>
    ))}
  </svg>
);

/* Mini chalkboard: chalk goat + rice sack with a big "?" between. `draw` 0→1 draws the chalk. */
export const Chalkboard: React.FC<{
  width?: number;
  draw?: number;
  q?: number;
  children?: React.ReactNode;
}> = ({ width = 860, draw = 1, q = 1, children }) => {
  const h = (width * 620) / 860;
  const chalk = {
    fill: "none",
    stroke: COLORS.chalk,
    strokeWidth: 6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeDasharray: 1600,
    strokeDashoffset: 1600 * (1 - draw),
    filter: "url(#chalky)",
  };
  return (
    <div style={{ position: "relative", width, height: h }}>
      <svg
        width={width}
        height={h}
        viewBox="0 0 860 620"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <filter id="chalky">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.2"
              numOctaves={1}
              seed={3}
              result="n"
            />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
          </filter>
        </defs>
        <rect x="0" y="0" width="860" height="620" rx="26" fill="#6E4A2E" />
        <rect
          x="22"
          y="22"
          width="816"
          height="576"
          rx="12"
          fill={COLORS.board}
        />
        {/* goat */}
        <g transform="translate(90 250)">
          <path
            d="M40 120 C30 70 70 50 130 56 C180 60 220 70 226 110 C230 140 200 160 150 160 C100 162 50 158 40 120 Z"
            {...chalk}
          />
          <path
            d="M210 80 C226 40 250 30 272 44 C286 54 284 80 262 88 C246 94 232 96 222 104"
            {...chalk}
          />
          <path
            d="M252 40 C246 18 232 8 218 12 M266 42 C268 18 282 8 294 14"
            {...chalk}
          />
          <path d="M270 84 l6 26" {...chalk} />
          <path
            d="M70 158 l-6 70 M110 162 l-2 70 M170 160 l4 70 M206 150 l8 70"
            {...chalk}
          />
          <path d="M40 110 C22 104 14 90 18 78" {...chalk} />
          <circle cx="262" cy="58" r="3" fill={COLORS.chalk} opacity={draw} />
        </g>
        {/* rice sack */}
        <g transform="translate(560 230)">
          <path
            d="M40 60 C20 120 10 200 30 250 C60 270 170 270 200 250 C220 200 210 120 190 60 Z"
            {...chalk}
          />
          <path
            d="M60 60 C80 40 150 40 170 60 M90 44 C96 26 136 26 142 44"
            {...chalk}
          />
          <path
            d="M70 160 l6 4 M110 150 l6 4 M150 170 l6 4 M90 200 l6 4 M130 210 l6 4 M160 130 l6 4"
            {...chalk}
          />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: h * 0.45,
          textAlign: "center",
          fontFamily: POPPINS,
          fontWeight: 800,
          fontSize: 190,
          color: COLORS.orange,
          opacity: q,
          scale: String(0.94 + 0.06 * q),
        }}
      >
        ?
      </div>
      {children}
    </div>
  );
};
