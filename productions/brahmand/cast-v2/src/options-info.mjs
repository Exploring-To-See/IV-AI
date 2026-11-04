// The four Ishu options in words (for the sheets and the README). Judgements are ours; render times are measured in build-report.json.
export const RECOMMENDED = 'B';
export const OPTIONS_INFO = {
  A: {
    dir: 'option-A-painted', short: 'Lit painted 2D',
    what: 'The style-frame rooftop repaint carried to a man: no outlines, soft form shadow away from the warm key, a crisp cool rim from the sky, film grain. About 5.5 heads tall. Drawn in code from the shared 3D rig, so every turn and pose is a parameter.',
    pitch: 'Closest to the rooftop Ishan liked; a calm, grown-up look. Small face in wide shots.',
    score: ['good: the same painted language as the style-frame rooftop; flat next to the 3D foil', 'fair: small face in wide shots; needs mid shots for dialogue', 'fast: PNG layers per pose + mouth, nothing per frame', 'good: realistic proportions carry face shape, hair, beard, glasses'],
  },
  B: {
    dir: 'option-B-3d-toy', short: 'Stylised 3D toy',
    what: 'Built in three.js from the same rig numbers: soft vinyl skin, sheen cloth, a painted face wrapped round the head (eyes, brows and the 9 mouths are textures). About 3.4 heads tall. He stands in the same light and environment as IV-AI.',
    pitch: 'Shares IV-AI\'s light and materials; the biggest, clearest face for lip sync on a phone.',
    score: ['best: same renderer, same light, same reflections as IV-AI', 'best: big face; mouths swap as textures, readable at Shorts size', 'slowest: one WebGL render per frame (fast on a GPU)', 'good: head shape, hair, brows, beard, glasses as a friendly caricature'],
    why: 'He shares IV-AI\'s light and reflections (the pair reads as one world), his face is the largest and clearest for lip sync on a phone, every mouth and expression is a texture swap, and a photo carries through the dials as a caricature (hair, brows, beard, glasses, face shape). The cost is render time: one WebGL render per frame, still a few seconds a frame here and much faster on a GPU. Runner-up: A, if Ishan prefers the painted rooftop look.',
  },
  C: {
    dir: 'option-C-flat', short: 'Flat vector',
    what: 'Clean Kurzgesagt-like vector: flat fills, one hard shadow shape, a crisp cool rim line, dot eyes, a big round head (about 4 heads tall).',
    pitch: 'Clean and fast; closest to the Kurzgesagt reference. Reads as flat next to 3D IV-AI.',
    score: ['fair: flat shapes next to a lit 3D probe', 'good: big head, simple mouths', 'fast: PNG layers', 'weak: dot eyes and simple shapes carry little likeness'],
  },
  D: {
    dir: 'option-D-comic', short: 'Comic line',
    what: 'Bold graphic line: ink outlines on every part, cel shadow with halftone dots, a warm marigold rim, inked features. About 7 heads tall.',
    pitch: 'Most graphic and distinctive; ink lines are a caricaturist\'s tool for likeness.',
    score: ['fair: ink lines next to a lit 3D probe', 'fair: small head in wide shots; inked mouths read well up close', 'fast: PNG layers', 'best: line caricature carries a face well'],
  },
};
