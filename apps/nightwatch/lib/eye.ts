/** Moods for the live eye in the header logo. Fire from anywhere in the browser. */
export type EyeMood = "wink" | "book" | "sleepy";

export function eye(mood: EyeMood) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent<EyeMood>("nw:eye", { detail: mood }));
}
