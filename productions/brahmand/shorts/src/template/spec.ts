// BitSense episode template: one JSON choreography per episode drives every layer.
// Pictures come from HeyGen (heygen-video-1 clips, Avatar V transparent cutout); this engine only layers
// them. Research behind the rules: content/research/template-research-*.md. Changes: docs/TEMPLATE-CHANGELOG.md.

export const FPS = 30;
export const f = (s: number) => Math.round(s * FPS);

/** A time reference: seconds, a word start/end, or a scene edge, each with an optional offset `d`. */
export type T = number | { w: number; d?: number } | { we: number; d?: number } | { scene: string; edge: "from" | "to"; d?: number };

export type Word = { w: string; s: number; e: number };
export type Look = "stroke" | "box" | "condensed";

export type SceneSpec = {
  id: string;
  from: number;
  to: number;
  clip?: string; // file in media.dir (no extension); omit when the scene is drawn (`art`)
  art?: string; // a drawn scene: key into the episode's art registry (Ep 2 on: stills-driven episodes)
  fit?: boolean; // stretch the clip over the window (else plays at `rate`)
  rate?: number;
  fromS?: number; // start mid-clip (seconds of source)
  volume: number; // the clip's own ambience, set ~16 dB under the voice
  look: Look; // caption look for this act
  fx?: "cardFold"; // the shot folds into a tilted photo card (presenter pops in front)
  tin?: Transition; // how this shot arrives (the outgoing shot gets the matching exit); never a flash
};
export type Transition = "zoom" | "whip" | "spin";

export type Pose = { t: T; x: number; y: number; s: number; rot?: number; o?: number };
/** Presenter frames (rule T9: no two consecutive presenter beats share a frame). */
export type Frame = "bust" | "circle" | "coin" | "lens" | "facecam" | "news" | "phone";
export type CutSpec = {
  seg?: string; // cutout segment id (default "full": the whole narration, lip-synced)
  from: T;
  to: T;
  keys: Pose[]; // x, y = where the face centre lands on screen; s = scale of the source
  frame?: Frame;
  label?: string; // facecam / news label
  glowAt?: T;
  point?: { at: T; to: T; x: number; y: number }; // drawn arrow from the head to a target
  shake?: { at: T; to: T };
};
export type CutSegment = { id: string; narrFrom: number; narrTo: number; cutFrom: number };

export type ImpactStyle = "slam" | "wobble" | "crack" | "scramble" | "stamp" | "join" | "shake" | "behind";
export type ImpactSpec = { at: T; to?: T; text: string; style: ImpactStyle; x: number; y: number; size: number; rot?: number; color?: string };

export type ChipSpec = { at: T; to: T; text: string; row?: number };

export type AccentSpec =
  | { kind: "ring"; at: T; to: T; cx: number; cy: number; rx: number; ry: number }
  | { kind: "listCard"; at: T; to: T; x: number; y: number; items: { text: string; at: T }[]; color?: string; mark?: "?" | "check"; size?: number; w?: number } // Brahmand: mark/size/w optional (default = BitSense "?" card)
  | { kind: "exchange"; at: T; to: T; y: number; a: string; b: string; bAt: T }
  | { kind: "badge"; at: T; to: T; y: number; text: string }
  | { kind: "chipRow"; at: T; to: T; y: number; items: { text: string; at: T }[]; flipAt?: T }
  | { kind: "bos"; at: T; to: T; label: string; title: string; sub?: string; flyTitle?: boolean; box?: { x: number; y: number; w: number }; titleSize?: number; strike: { text: string; at: T; strikeAt: T }; answer: { text: string; at: T; note?: string; noteAt?: T } }
  | { kind: "follow"; at: T; to: T; x: number; y: number }
  // reaction sticker (Gen Z / millennial voice): a reaction, never a claim; text must not add facts
  | { kind: "sticker"; at: T; to: T; text: string; x: number; y: number; rot?: number; shape?: "tag" | "burst" | "bubble"; bg?: string; color?: string };

export type SfxSpec = { at: T; sfx: string; v: number };

/** A presenter still (the user's own rendered expression), shown as the cream-bordered sticker. Never mirrored:
 * pick the still whose gaze points at the beat's prop. x, y = top-left on the canvas; w = width. */
export type StillSpec = { id: string; from: T; to: T; x: number; y: number; w: number; rot?: number; bob?: boolean };

export type EpisodeSpec = {
  episode: number;
  of: number;
  hook: string; // the episode's hook question: frame-0 headline, then the EP chip title
  next: { n: number; title: string }; // end screen tease (curriculum title, never invented)
  media: { dir: string; narration: string; roomtone: string; cutout: string; nextStill: string; presenterStill: string; sfxDir: string; bed?: string; endArt?: string; endBg?: { clip: string; fromS?: number; y?: number; scale?: number }; stillsDir?: string;
    /** maps a cutout with different framing onto Ep 1's source framing (face ≈ 520, 640; head top ≈ 240):
     * translate(x, y) scale(s) from the top-left. Omit for Ep 1-framed cutouts. */
    cutoutFit?: { x: number; y: number; s: number } };
  endAt: number; // narration out; end screen starts
  endS: number; // end screen length (keep ≤ ~2 s: the loop does the closing)
  frame0: { clip?: string; art?: string; t: number }; // the loop target: the last frames push into this shot (a clip, or a drawn scene held at t)
  intro: { morphAt: T; accent?: string; fit?: number }; // when the frame-0 headline flies into the EP chip; `accent` = word in saffron; `fit` = frame-0 headline scale for long titles (default 1)
  end: {
    tagline: string;
    cta: string;
    save: string;
    disclaimer: string;
    /** the presenter sticker's pose: from = the last pose of the episode's final beat (seamless), to = its end-card spot */
    presenter?: { from: { x: number; y: number; s: number }; to: { x: number; y: number; s: number } };
    /** stills-driven episodes: the presenter is this still (not the talking cutout), and the card folds this drawn scene */
    still?: { id: string; x: number; y: number; w: number; rot?: number };
    art?: string;
  };
  bosAt: T; // Bit of Sense start: music off from here (series rule)
  /** Optional on-screen series marks. Both are OFF unless an episode turns them on: the user found the
   * "EP n/101 · title" chip and the top progress bar distracting (2026-10-09), overriding the kickoff marks. */
  hud?: {
    epChip?: boolean;
    ledger?: boolean;
    /** "pin" (default): after the hook the frame-0 headline shrinks into a small title pinned top-centre for
     * the whole episode (user, 2026-10-10). "lift": it lifts away. */
    title?: "pin" | "lift";
    /** Windows where the pinned title steps aside (e.g. the Bit of Sense card takes it as its headline). */
    titleHide?: [T, T][];
  };
  scenes: SceneSpec[];
  cutoutSegments: CutSegment[];
  cuts: CutSpec[];
  stills?: StillSpec[];
  impacts: ImpactSpec[];
  chips: ChipSpec[];
  accents: AccentSpec[];
  pillHide: [T, T][];
  sfx: SfxSpec[];
  /** Visual changes baked into the footage itself (a title in the clip, a prop entering); the pace check counts them. */
  clipEvents?: { at: T; what: string }[];
  clipDurS: Record<string, number>;
};

/** Caption band (template rule T1): one fixed position for every look. Safe column x 60–950. */
export const BAND = { cy: 1262, cx: 505, maxW: 820 } as const;
/** HUD positions: era chips stack top-left under the platform header (at the safe-zone top, or under the
 * EP chip when an episode turns that on). */
export const HUD = { epY: 270, chipY: 270, chipYUnderEp: 336, chipYUnderTitle: 345, chipRowH: 80, x: 60, ledgerY: 252 } as const;
/** The pinned episode title: top-centre, small (the frame-0 headline at 0.29×). */
export const TITLE_PIN = { cx: 540, cy: 292, scale: 0.29 } as const;

export const makeResolver = (spec: EpisodeSpec, words: Word[]) => {
  const scene = (id: string) => {
    const sc = spec.scenes.find((s) => s.id === id);
    if (!sc) throw new Error(`unknown scene ${id}`);
    return sc;
  };
  const r = (t: T): number => {
    if (typeof t === "number") return t;
    if ("w" in t) return words[t.w].s + (t.d ?? 0);
    if ("we" in t) return words[t.we].e + (t.d ?? 0);
    return scene(t.scene)[t.edge] + (t.d ?? 0);
  };
  return { r, scene };
};

export const durationFrames = (spec: EpisodeSpec) => f(spec.endAt + spec.endS);
