import {
  breakpoints,
  colors,
  contrastRatio,
  cssVariables,
  hexToChannels,
  pillarNames,
  pillars,
  radii,
  semanticColorNames,
  type SemanticColorName,
} from './tokens';

const schemes = ['light', 'dark'] as const;
const hexColour = /^#[0-9A-F]{6}$/;

describe('theme tokens', () => {
  it('defines every semantic colour in both schemes, as 6-digit hex', () => {
    expect(Object.keys(colors.dark).sort()).toEqual(Object.keys(colors.light).sort());
    expect(semanticColorNames.length).toBeGreaterThan(20);
    for (const scheme of schemes) {
      for (const name of semanticColorNames) {
        expect(colors[scheme][name]).toMatch(hexColour);
      }
    }
  });

  it('keeps the approved brand colours', () => {
    expect(colors.light.accent).toBe('#1F4FD1');
    expect(colors.light.ball).toBe('#DDF33B');
    expect(colors.dark.ball).toBe('#DDF33B');
    expect(colors.light.slab).toBe('#111111');
  });

  // Foreground on background pairs that carry text. All must reach WCAG AA (4.5:1).
  const textPairs: [SemanticColorName, SemanticColorName][] = [
    ['text', 'bg'],
    ['text', 'surface'],
    ['muted', 'bg'],
    ['muted', 'surface'],
    ['on-slab', 'slab'],
    ['on-slab', 'slab-2'],
    ['on-slab-muted', 'slab'],
    ['on-slab-muted', 'slab-2'],
    ['ball', 'slab'],
    ['on-ball', 'ball'],
    ['on-accent', 'accent'],
    ['accent-text', 'bg'],
    ['accent-text', 'surface'],
    ['live', 'bg'],
    ['live', 'surface'],
    ['success', 'bg'],
    ['success', 'surface'],
    ['play', 'bg'],
    ['play', 'play-tint'],
    ['builds', 'bg'],
    ['builds', 'builds-tint'],
    ['events', 'bg'],
    ['events', 'events-tint'],
    ['venues', 'bg'],
    ['venues', 'venues-tint'],
    ['text', 'play-tint'],
    ['text', 'builds-tint'],
    ['text', 'events-tint'],
    ['text', 'venues-tint'],
  ];

  it.each(schemes)('has at least 4.5:1 contrast for text pairs in %s', (scheme) => {
    const palette = colors[scheme];
    const failures = textPairs
      .map(([fg, bg]) => ({
        pair: `${fg} on ${bg}`,
        ratio: contrastRatio(palette[fg], palette[bg]),
      }))
      .filter(({ ratio }) => ratio < 4.5);
    expect(failures).toEqual([]);
  });

  it.each(schemes)('keeps the live fill label at 3:1 or better in %s', (scheme) => {
    // Prototype parity: white on live red is 3.3:1 in dark. Bold labels only.
    const palette = colors[scheme];
    expect(contrastRatio(palette['on-live'], palette.live)).toBeGreaterThanOrEqual(3);
  });

  it('gives each pillar a solid that takes white text and a bright for near-black', () => {
    for (const name of pillarNames) {
      const pillar = pillars[name];
      expect(contrastRatio('#FFFFFF', pillar.solid)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(pillar.bright, '#111111')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(pillar.bright, colors.dark.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(pillar.bright, colors.light['slab-2'])).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('exposes one CSS variable per semantic colour, as RGB channels', () => {
    for (const scheme of schemes) {
      const variables = cssVariables(scheme);
      expect(Object.keys(variables)).toHaveLength(semanticColorNames.length);
      expect(variables['--color-bg']).toBe(hexToChannels(colors[scheme].bg));
    }
    expect(cssVariables('light')['--color-accent']).toBe('31 79 209');
  });

  it('has square corners and phone-first breakpoints', () => {
    expect(radii.none).toBe(0);
    expect(breakpoints).toEqual({ md: 768, lg: 1024, xl: 1440 });
  });

  it('computes contrast like WCAG', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#777777')).toBe(1);
  });
});
