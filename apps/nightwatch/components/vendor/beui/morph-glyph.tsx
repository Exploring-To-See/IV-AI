"use client";

// Adapted from beUI's FollowButton glyph (MIT), commit 149769a. See README.md in this folder.
// Every glyph is two strokes with the same commands (M, L), so plus morphs into check and back.
import { motion, useReducedMotion } from "motion/react";

const GLYPHS = {
  plus: ["M12 5L12 19", "M5 12L19 12"],
  check: ["M5 12.5L9.5 17", "M9.5 17L19 7"],
} as const;
const SPRING_SWAP = { type: "spring", stiffness: 460, damping: 30, mass: 0.55 } as const;

export function MorphGlyph({ on, className }: { on: boolean; className?: string }) {
  const reduce = Boolean(useReducedMotion());
  const glyph = on ? GLYPHS.check : GLYPHS.plus;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className ?? "h-3.5 w-3.5"}>
      {glyph.map((d, i) => (
        <motion.path key={i} initial={false} animate={{ d }} transition={reduce ? { duration: 0 } : SPRING_SWAP} />
      ))}
    </svg>
  );
}
