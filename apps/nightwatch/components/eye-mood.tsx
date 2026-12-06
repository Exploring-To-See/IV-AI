"use client";
import { useEffect } from "react";
import { eye, type EyeMood } from "@/lib/eye";

/** Sets the header eye's mood once a view opens (e.g. sleepy on a sold-out night). */
export function EyeMoodOnMount({ mood }: { mood: EyeMood }) {
  useEffect(() => { const t = setTimeout(() => eye(mood), 900); return () => clearTimeout(t); }, [mood]);
  return null;
}
