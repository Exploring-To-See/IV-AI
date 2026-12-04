"use client";

// Adapted from beUI's NotificationBell (MIT), commit 149769a. See README.md in this folder.
// Nightwatch changes: renders only the bell glyph (the header supplies the link and badge), rings once
// shortly after load when there is something unread and again whenever the count goes up; no sound or i18n.
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
// A bell's swing: wide at first, each pass a little smaller, settling at rest.
const SWING = [0, 18, -14, 10, -6, 3, 0];
// The clapper lags the bell, so it swings the other way.
const CLAPPER = [0, -2.5, 2.2, -1.4, 0.8, 0];
const RING = { duration: 0.8, ease: EASE_OUT };
const WAVE = { duration: 0.6, ease: EASE_OUT, times: [0, 0.35, 1] };

export function RingingBell({ count, className }: { count: number; className?: string }) {
  const reduce = Boolean(useReducedMotion());
  const bell = useAnimationControls();
  const clapper = useAnimationControls();
  const [rings, setRings] = useState(0);
  const [seen, setSeen] = useState(count);
  if (seen !== count) {
    if (count > seen) setRings((r) => r + 1);
    setSeen(count);
  }

  // First ring a beat after load, so people notice there is something new.
  useEffect(() => {
    if (count === 0) return;
    const t = setTimeout(() => setRings((r) => r + 1), 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (rings === 0 || reduce) return;
    bell.start({ rotate: SWING, transition: RING });
    clapper.start({ x: CLAPPER, transition: RING });
  }, [rings, reduce, bell, clapper]);

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className ?? "h-4 w-4 overflow-visible"}>
      {/* The bell hangs from the middle of its top edge, so it swings from there. */}
      <motion.g animate={bell} style={{ transformBox: "fill-box", originX: 0.5, originY: 0 }}>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <motion.path animate={clapper} d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </motion.g>
      {rings > 0 && !reduce ? (
        <g key={rings} className="text-strobe">
          <motion.path d="M3.5 3.5A9 9 0 0 0 1.5 9" initial={{ pathLength: 0, opacity: 0, x: 0 }} animate={{ pathLength: 1, opacity: [0, 0.8, 0], x: -1.5 }} transition={{ ...WAVE, pathLength: { duration: 0.3, ease: EASE_OUT } }} />
          <motion.path d="M20.5 3.5A9 9 0 0 1 22.5 9" initial={{ pathLength: 0, opacity: 0, x: 0 }} animate={{ pathLength: 1, opacity: [0, 0.8, 0], x: 1.5 }} transition={{ ...WAVE, pathLength: { duration: 0.3, ease: EASE_OUT } }} />
        </g>
      ) : null}
    </svg>
  );
}
