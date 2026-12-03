"use client";
import { Bell, BellRing, Check } from "lucide-react";
import { useStore } from "./store";
import { cn } from "@/lib/cn";
import type { FollowKind } from "@/lib/types";

export function FollowButton({ kind, id, label, compact, className, text }: { kind: FollowKind; id: string; label: string; compact?: boolean; className?: string; text?: [string, string] }) {
  const { isFollowing, toggleFollow } = useStore();
  const on = isFollowing(kind, id);
  const [off, onText] = text ?? (kind === "tour" ? ["Alert me", "Alerts on"] : ["Follow", "Following"]);
  return (
    <button
      type="button"
      onClick={() => toggleFollow(kind, id, label)}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border text-[13px] font-medium transition-colors",
        compact ? "h-10 px-3.5 sm:h-9" : "h-11 px-4",
        on ? "border-uv bg-uv text-ink" : "border-uv/70 text-uv hover:bg-uv/10",
        className,
      )}
    >
      {on ? (kind === "tour" ? <BellRing className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />) : <Bell className="h-3.5 w-3.5" />}
      {on ? onText : off}
    </button>
  );
}
