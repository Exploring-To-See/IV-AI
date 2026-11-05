import React from "react";
import { COLORS } from "../brand/tokens";
import { INTER, POPPINS } from "../brand/fonts";
import { SourceTag } from "./Overlays";

/** Cream era card for the "time elevator": illustration + Inter label + tiny SourceTag. */
export const ObjectCard: React.FC<{
  label: string;
  sub?: string;
  tag: string;
  width?: number;
  height?: number;
  labelColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  label,
  sub,
  tag,
  width = 720,
  height = 560,
  labelColor = COLORS.ink,
  children,
  style,
}) => (
  <div
    style={{
      position: "relative",
      width,
      height,
      borderRadius: 40,
      background: `linear-gradient(180deg, ${COLORS.cream} 0%, #EFE7DA 100%)`,
      boxShadow:
        "0 40px 80px rgba(0,0,0,0.45), 0 2px 0 rgba(255,255,255,0.6) inset",
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: height - 150,
      }}
    >
      {children}
    </div>
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        bottom: 34,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div
        style={{
          fontFamily: POPPINS,
          fontWeight: 700,
          fontSize: 52,
          color: labelColor,
          letterSpacing: -0.5,
          lineHeight: 1.05,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          flexWrap: "wrap",
        }}
      >
        <SourceTag text={tag} />
        {sub && (
          <span
            style={{
              fontFamily: INTER,
              fontWeight: 600,
              fontSize: 30,
              color: COLORS.clayDark,
            }}
          >
            {sub}
          </span>
        )}
      </div>
    </div>
  </div>
);

/** "Aaj ka Bit of Sense" — the music-free takeaway card. */
export const BitOfSenseCard: React.FC<{
  children: React.ReactNode;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, icon, style }) => (
  <div
    style={{
      position: "relative",
      width: 880,
      borderRadius: 44,
      padding: "56px 60px 60px",
      background: COLORS.cream,
      boxShadow: "0 40px 90px rgba(0,0,0,0.5)",
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 34,
      }}
    >
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: 8,
          background: COLORS.teal,
        }}
      />
      <div
        style={{
          fontFamily: INTER,
          fontWeight: 600,
          fontSize: 30,
          letterSpacing: 4,
          color: "rgba(27,34,51,0.65)",
        }}
      >
        AAJ KA BIT OF SENSE
      </div>
      <div style={{ flex: 1 }} />
      {icon}
    </div>
    {children}
  </div>
);
