"use client";
import { useState } from "react";
import { useStore } from "./store";
import { Button } from "./ui/button";

/** One lead form for every partner intent. Backend: POST /leads {intent, ...fields}. */
export function LeadForm({ intent, fields, cta }: { intent: string; fields: { name: string; label: string; type?: string; placeholder?: string; options?: string[] }[]; cta: string }) {
  const { notify } = useStore();
  const [sent, setSent] = useState(false);
  if (sent) return <p className="rounded-xl border border-mint/40 p-4 text-sm text-mint">Got it. We'll get back to you within two working days.</p>;
  return (
    <form
      className="grid gap-3"
      onSubmit={(e) => { e.preventDefault(); setSent(true); notify("Sent. We'll be in touch."); }}
    >
      <input type="hidden" name="intent" value={intent} />
      {fields.map((f) => (
        <label key={f.name} htmlFor={`${intent}-${f.name}`} className="grid gap-1.5">
          <span className="eyebrow">{f.label}</span>
          {f.options ? (
            <select id={`${intent}-${f.name}`} name={f.name} className="h-11 rounded-lg border border-line bg-ink px-3 text-sm outline-none focus:border-uv">
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input id={`${intent}-${f.name}`} name={f.name} type={f.type ?? "text"} required placeholder={f.placeholder} className="h-11 rounded-lg border border-line bg-ink px-3 text-sm outline-none placeholder:text-smoke/60 focus:border-uv" />
          )}
        </label>
      ))}
      <Button type="submit" className="mt-1 w-max">{cta}</Button>
    </form>
  );
}
