import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, useWindowDimensions, View, type HostInstance } from 'react-native';
import type { CSSAnimationKeyframes } from 'react-native-reanimated';

import { kit } from '@/copy/en';
import { breakpoints, hero as heroType, heroFontSize, useReducedMotion } from '@/theme';

import { Ball, BallTexture, ServeDot } from './art/Ball';
import { CourtPerspective } from './art/CourtPerspective';
import { HeroRally } from './art/HeroRally';
import { Button } from './Button';
import { cx } from './cx';
import { AnimatedView } from './motion/animated';
import { cssEasing } from './motion/easing';
import type { Side } from './ScoreLines';
import { LivePill } from './Tag';
import { Text } from './Text';

// The brand moment plays once per visit, in the first hero that mounts.
let introPlayed = false;

const sweep: CSSAnimationKeyframes = {
  '0%': { transform: [{ scaleX: 0 }], opacity: 1 },
  '70%': { transform: [{ scaleX: 1 }], opacity: 1 },
  '100%': { transform: [{ scaleX: 1 }], opacity: 0 },
};
const lineUp: CSSAnimationKeyframes = {
  from: { transform: [{ translateY: '104%' }] },
  to: { transform: [{ translateY: '0%' }] },
};
const fade: CSSAnimationKeyframes = { from: { opacity: 0 }, to: { opacity: 1 } };
const t = (y: string, sx = 1, sy = 1) => ({ transform: [{ translateY: y }, { scaleX: sx }, { scaleY: sy }] });
const drop: CSSAnimationKeyframes = {
  '0%': t('-400%'),
  '38%': t('0%', 1.12, 0.86),
  '46%': t('-5%', 0.97, 1.04),
  '64%': t('-77.5%'),
  '82%': t('0%', 1.06, 0.93),
  '90%': t('-12.5%'),
  '100%': t('0%'),
};
const hop: CSSAnimationKeyframes = {
  '0%': t('0%'),
  '12%': t('0%', 1.08, 0.9),
  '45%': t('-42.5%', 0.98, 1.03),
  '78%': t('0%', 1.07, 0.92),
  '88%': t('-6.25%'),
  '100%': t('0%'),
};
const spin: CSSAnimationKeyframes = {
  from: { transform: [{ rotate: '0deg' }] },
  to: { transform: [{ rotate: '360deg' }] },
};
const dropShadow: CSSAnimationKeyframes = {
  '0%': { transform: [{ scale: 0.3 }], opacity: 0 },
  '38%': { transform: [{ scale: 1 }], opacity: 0.5 },
  '64%': { transform: [{ scale: 0.6 }], opacity: 0.25 },
  '82%': { transform: [{ scale: 1 }], opacity: 0.5 },
  '100%': { transform: [{ scale: 1 }], opacity: 0.5 },
};

// Web sizes as CSS (no measuring, right in the static export); native computes the same numbers.
const web = {
  tex: 'right-[-34vw] top-[-30vw] h-[104vw] max-h-[980px] w-[104vw] max-w-[980px] lg:right-[-8vw] lg:top-[-16vw] lg:h-[56vw] lg:w-[56vw]',
  inner:
    'pb-[calc(max(170vw,660px)*0.184_+_18px)] md:pb-[calc(max(120vw,900px)*0.184_+_18px)] lg:pb-[calc(min(84vw,1180px)*0.184_-_44px)]',
  h1: 'text-[clamp(86px,27.6vw,212px)] lg:text-[clamp(132px,11.6vw,188px)] leading-[0.83]',
  ball: 'h-[calc(clamp(86px,27.6vw,212px)*0.8)] w-[calc(clamp(86px,27.6vw,212px)*0.8)] ml-[calc(clamp(86px,27.6vw,212px)*0.12)] lg:h-[calc(clamp(132px,11.6vw,188px)*0.8)] lg:w-[calc(clamp(132px,11.6vw,188px)*0.8)] lg:ml-[calc(clamp(132px,11.6vw,188px)*0.12)]',
  hint: 'lg:bottom-[calc(min(84vw,1180px)*0.142)]',
};

function courtWidth(vw: number): number {
  if (vw >= breakpoints.lg) return Math.min(0.84 * vw, 1180);
  if (vw >= breakpoints.md) return Math.max(1.2 * vw, 900);
  return Math.max(1.7 * vw, 660);
}

/** True while the view is on screen and the tab is visible (web); always true on native. */
function useOnScreen(ref: React.RefObject<HostInstance | null>): boolean {
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof IntersectionObserver === 'undefined') return;
    const node = ref.current;
    if (!(node instanceof Element)) return;
    let visible = true;
    const update = () => setOn(visible && document.visibilityState === 'visible');
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      update();
    }, { threshold: 0.15 });
    io.observe(node);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [ref]);
  return on;
}

export type HeroAction = { label: string; onPress: () => void };

export type HeroRallyEvent = {
  /** Increments with every rally on the featured court. */
  key: number;
  /** The side that lost the rally. */
  loser: Side;
  /** It scored a point: the brand ball hops. */
  point: boolean;
};

export type HeroProps = {
  /** The headline in two lines; the ball sits after the second ("KOLKATA", "OPEN"). */
  lines: readonly [string, string];
  /** The headline as one phrase for assistive technology: "Kolkata Open 2026". */
  title: string;
  /** Line beside the Live pill: "Day 3 of 4, quarter-finals on 4 courts". */
  kicker: string;
  live?: boolean;
  body: string;
  primary: HeroAction;
  secondary?: HeroAction;
  /** Court whose rallies play on the hero court. */
  court?: number;
  rally?: HeroRallyEvent | null;
  testID?: string;
};

/**
 * The big blue hero: condensed headline with the holed ball, Live pill and day
 * line, two pills, and the perspective court where the featured court's rallies
 * play. On the first open the brand moment plays inside it (ball drops, lines
 * rise, court lines draw, a yellow bar sweeps); nothing waits for it.
 */
export function Hero({ lines, title, kicker, live = true, body, primary, secondary, court = 1, rally = null, testID }: HeroProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HostInstance>(null);
  const onScreen = useOnScreen(ref);
  const { width: vw } = useWindowDimensions();
  const [intro] = useState(() => {
    const first = !introPlayed;
    introPlayed = true;
    return first;
  });
  const play = intro && !reduced;
  const [hopKey, setHopKey] = useState(0);
  const [seenRally, setSeenRally] = useState(rally?.key ?? 0);
  // A new point on the featured court makes the brand ball hop (derived during render).
  if (rally && rally.key !== seenRally) {
    setSeenRally(rally.key);
    if (rally.point && onScreen && !reduced) setHopKey(hopKey + 1);
  }

  const isWeb = Platform.OS === 'web';
  const fontSize = heroFontSize(vw);
  const nativeH1 = isWeb ? undefined : { fontSize, lineHeight: Math.round(fontSize * heroType.lineHeight) };
  const nativeBall = isWeb ? undefined : { width: fontSize * 0.8, height: fontSize * 0.8, marginLeft: fontSize * 0.12 };
  const cw = courtWidth(vw);
  const nativeTex = isWeb
    ? undefined
    : vw >= breakpoints.lg
      ? { right: -0.08 * vw, top: -0.16 * vw, width: 0.56 * vw, height: 0.56 * vw }
      : { right: -0.34 * vw, top: -0.3 * vw, width: Math.min(1.04 * vw, 980), height: Math.min(1.04 * vw, 980) };
  const nativeInner = isWeb ? undefined : { paddingBottom: vw >= breakpoints.lg ? cw * 0.184 - 44 : cw * 0.184 + 18 };

  const anim = (frames: CSSAnimationKeyframes, duration: number, delay = 0, timing: 'out' | 'linear' | 'ease' = 'out') =>
    play
      ? {
          animationName: frames,
          animationDuration: duration,
          animationDelay: delay,
          animationFillMode: 'both' as const,
          animationTimingFunction: timing === 'out' ? cssEasing.out : timing,
        }
      : undefined;

  return (
    <View ref={ref} testID={testID} className="relative overflow-hidden bg-court-deep">
      <View aria-hidden pointerEvents="none" className={cx('absolute', isWeb ? web.tex : undefined)} style={nativeTex}>
        <BallTexture />
      </View>
      {play ? (
        <AnimatedView aria-hidden className="absolute left-0 right-0 top-0 h-[3px] bg-ball" style={[{ transformOrigin: 'left', opacity: 0 }, anim(sweep, 900)]} />
      ) : null}
      <CourtPerspective fit="hero" drawIn={play}>
        <HeroRally rallyKey={rally?.key ?? 0} loser={rally?.loser ?? 'a'} paused={!onScreen} />
      </CourtPerspective>

      <View className={cx('w-full max-w-content self-center px-4 pt-5 md:px-6 md:pt-9 lg:px-8 lg:pt-10', isWeb ? web.inner : undefined)} style={nativeInner}>
        <AnimatedView className="flex-row flex-wrap items-center gap-2.5" style={anim(fade, 420, 120, 'ease')}>
          {live ? <LivePill /> : null}
          <Text variant="label-strong" tone="on-court-muted" className="text-[13.5px]">
            {kicker}
          </Text>
        </AnimatedView>

        <View role="heading" aria-level={1} accessibilityLabel={title} className="mb-3.5 mt-3">
          <View aria-hidden className="overflow-hidden">
            <AnimatedView style={anim(lineUp, 520)}>
              <Text variant="hero" tone="on-court" className={isWeb ? web.h1 : undefined} style={nativeH1}>
                {lines[0]}
              </Text>
            </AnimatedView>
          </View>
          <View aria-hidden className="flex-row items-center">
            <View className="overflow-hidden">
              <AnimatedView style={anim(lineUp, 520, 70)}>
                <Text variant="hero" tone="on-court" className={isWeb ? web.h1 : undefined} style={nativeH1}>
                  {lines[1]}
                </Text>
              </AnimatedView>
            </View>
            <Pressable
              role="button"
              accessibilityLabel={kit.hero.ball}
              onPress={() => {
                if (!reduced) setHopKey((k) => k + 1);
              }}
              className={cx('relative', isWeb ? web.ball : undefined)}
              style={nativeBall}
            >
              <AnimatedView
                className="absolute bottom-[-12.5%] left-[12%] right-[12%] h-[12.5%] rounded-full bg-court-shadow"
                style={[{ opacity: 0.5 }, anim(dropShadow, 1150, 120, 'linear')]}
              />
              <AnimatedView
                key={hopKey}
                className="h-full w-full"
                style={[
                  { transformOrigin: 'bottom' },
                  hopKey > 0
                    ? { animationName: hop, animationDuration: 620, animationTimingFunction: 'linear' }
                    : anim(drop, 1150, 120, 'linear'),
                ]}
              >
                <AnimatedView className="h-full w-full" style={anim(spin, 1150, 120)}>
                  <HeroBall />
                </AnimatedView>
              </AnimatedView>
            </Pressable>
          </View>
        </View>

        <AnimatedView style={anim(fade, 420, 120, 'ease')}>
          <Text variant="body-lg" tone="on-court-muted" className="max-w-[33ch] leading-[24px] md:text-[17px] md:leading-[26px] lg:max-w-[40ch]">
            {body}
          </Text>
          <View className="mt-[18px] flex-row flex-wrap gap-2.5">
            <Button label={primary.label} onPress={primary.onPress} variant="on-blue" />
            {secondary ? <Button label={secondary.label} onPress={secondary.onPress} variant="outline-light" /> : null}
          </View>
        </AnimatedView>
      </View>

      <View aria-hidden className={cx('absolute bottom-2.5 right-4 flex-row items-center gap-1.5 md:right-6 lg:right-8', isWeb ? web.hint : undefined)}>
        <ServeDot size={8} />
        <Text variant="caption" tone="on-court-muted" className="font-sans-semibold">
          {kit.hero.courtLive(court)}
        </Text>
      </View>
    </View>
  );
}

/** The headline ball fills its box; the box is sized by the headline. */
function HeroBall() {
  const [size, setSize] = useState(0);
  return (
    <View className="h-full w-full" onLayout={(e) => setSize(Math.round(e.nativeEvent.layout.width))}>
      {size > 0 ? <Ball size={size} /> : null}
    </View>
  );
}
