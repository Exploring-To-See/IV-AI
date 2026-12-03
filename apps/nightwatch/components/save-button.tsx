"use client";
import { Heart } from "lucide-react";
import { useStore } from "./store";
import { cn } from "@/lib/cn";

export function SaveButton({ id, className, large }: { id: string; className?: string; large?: boolean }) {
  const { saved, toggleSave } = useStore();
  const on = saved.has(id);
  return (
    <button
      type="button"
      onClick={() => toggleSave(id)}
      aria-pressed={on}
      aria-label={on ? "Remove from saved" : "Save this night"}
      className={cn(
        "grid place-items-center rounded-full border transition-colors",
        large ? "h-12 w-12 border-line" : "h-10 w-10 border-white/10 bg-ink/60 backdrop-blur",
        on ? "text-ember" : "text-bone hover:text-ember",
        className,
      )}
    >
      <Heart className={cn(large ? "h-5 w-5" : "h-4 w-4", on && "fill-current")} />
    </button>
  );
}
