"use client";
import { Bell, BellRing } from "lucide-react";
import { MorphGlyph } from "./vendor/beui/morph-glyph";
import { useStore } from "./store";
import { cn } from "@/lib/cn";
import { eye } from "@/lib/eye";
import type { FollowKind } from "@/lib/types";

export function FollowButton({ kind, id, label, compact, className, text }: { kind: FollowKind; id: string; label: string; compact?: boolean; className?: string; text?: [string, string] }) {
  const { isFollowing, toggleFollow } = useStore();
  const on = isFollowing(kind, id);
  const [off, onText] = text ?? (kind === "tour" ? ["Alert me", "Alerts on"] : ["Follow", "Following"]);
  return (
    <button
      type="button"
      onClick={() => { if (!on) eye("wink"); toggleFollow(kind, id, label); }}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border text-[13px] font-medium transition-[colors,transform] active:scale-95",
        compact ? "h-10 px-3.5 sm:h-9" : "h-11 px-4",
        on ? "border-bone bg-bone text-ink" : "border-bone/70 text-bone hover:border-bone hover:bg-bone/10",
        className,
      )}
    >
      {kind === "tour" ? (on ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />) : <MorphGlyph on={on} />}
      {on ? onText : off}
    </button>
  );
}
