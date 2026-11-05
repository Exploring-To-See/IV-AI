import { continueRender, delayRender, staticFile } from "remotion";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadRajdhani } from "@remotion/google-fonts/Rajdhani";
import manifest from "../../public/fonts/manifest.json";

// Poppins 700/800 — captions + headlines. Inter 400/600 — labels + source tags.
// V4 (Ep 1 handoff): Rajdhani 600 — display; Poppins 500 — captions.
// Default: @remotion/google-fonts (kickoff rule). Set REMOTION_LOCAL_FONTS=1 to use the
// self-hosted copies in public/fonts/ (run `node pipeline/fonts/fetch-fonts.mjs`) for offline renders.
// Note: Poppins keeps ₹ (U+20B9) in its *devanagari* subset, so that subset is always loaded.
const LOCAL = process.env.REMOTION_LOCAL_FONTS === "1";

function loadLocal() {
  const handle = delayRender("Loading local brand fonts");
  Promise.all(
    manifest.map((m) => {
      const face = new FontFace(
        m.family,
        `url(${staticFile(`fonts/${m.file}`)}) format('woff2')`,
        {
          weight: m.weight,
          style: (m as { style?: string }).style ?? "normal",
          unicodeRange: m.unicodeRange,
          display: "block",
        },
      );
      document.fonts.add(face);
      return face.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
  return { POPPINS: "Poppins", INTER: "Inter", RAJDHANI: "Rajdhani" };
}

function loadGoogle() {
  const p = loadPoppins("normal", {
    weights: ["500", "700", "800"],
    subsets: ["latin", "latin-ext", "devanagari"],
  });
  const r = loadRajdhani("normal", {
    weights: ["600"],
    subsets: ["latin", "latin-ext", "devanagari"],
  });
  const i = loadInter("normal", {
    weights: ["400", "600"],
    subsets: ["latin", "latin-ext"],
  });
  return { POPPINS: p.fontFamily, INTER: i.fontFamily, RAJDHANI: r.fontFamily };
}

export const { POPPINS, INTER, RAJDHANI } = LOCAL ? loadLocal() : loadGoogle();

/** Self-hosted families (always from public/fonts, also on the Google path): Barlow Condensed 700/800 (+800
 * italic) for impact words, Playfair Display 800 for end-card titles, Kalam and IBM Plex Mono for the chalkboard and
 * blueprint looks. Under REMOTION_LOCAL_FONTS=1 the
 * whole manifest is already loaded above. */
function loadSelfHosted(family: string) {
  if (LOCAL) return family;
  const handle = delayRender(`Loading ${family}`);
  Promise.all(
    manifest
      .filter((m) => m.family === family)
      .map((m) => {
        const face = new FontFace(m.family, `url(${staticFile(`fonts/${m.file}`)}) format('woff2')`, {
          weight: m.weight,
          style: (m as { style?: string }).style ?? "normal",
          unicodeRange: m.unicodeRange,
          display: "block",
        });
        document.fonts.add(face);
        return face.load();
      }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
  return family;
}
export const BARLOW = loadSelfHosted("Barlow Condensed");
export const PLAYFAIR = loadSelfHosted("Playfair Display");
/** Ep 2 chapter looks: Kalam (chalk lettering, Latin + Devanagari) and IBM Plex Mono (blueprint labels). */
export const KALAM = loadSelfHosted("Kalam");
export const PLEX_MONO = loadSelfHosted("IBM Plex Mono");
