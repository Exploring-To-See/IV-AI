import { useState } from 'react';
import { View } from 'react-native';
import type { CSSAnimationKeyframes } from 'react-native-reanimated';
import Svg, { Defs, Pattern, Rect } from 'react-native-svg';

import { kit } from '@/copy/en';
import { motion, useReducedMotion, useTheme } from '@/theme';

import { Ball } from './art/Ball';
import { useSvgId } from './art/useSvgId';
import { cx } from './cx';
import { AnimatedView } from './motion/animated';
import { cssEasing } from './motion/easing';
import { RollingNumber, type RollDirection } from './motion/RollingNumber';
import type { GameScore, Side } from './ScoreLines';
import { Text } from './Text';

export type ScoreboardTeam = {
  /** Player names, one per line. */
  players: readonly string[];
  /** Short name for calls and flags: "Sen / Mehta". */
  short: string;
};

export type ScoreMoment = {
  /** Change to replay the panel. */
  key: number;
  /** "Game 2 to" or "Final". */
  small: string;
  /** The team: "Sen / Mehta". */
  big: string;
  /** "11-9" or "won 2-0". */
  sub: string;
};

export type ScoreboardProps = {
  a: ScoreboardTeam;
  b: ScoreboardTeam;
  /** Finished games, oldest first. */
  games: readonly GameScore[];
  /** Current game points; games won when final. */
  points: GameScore;
  serving: Side | null;
  /** 1 = first server, 2 = second server, 0 = singles or none. */
  server?: 0 | 1 | 2;
  /** Score call shown big under the board: "6-6-2". */
  call: string;
  /** Status line: "Game 2. Sen / Mehta serving, second server". */
  status: string;
  /** Side on game point (or match point). */
  gamePoint?: Side | null;
  matchPoint?: boolean;
  /** Set when the match is over. */
  winner?: Side | null;
  /** The newest game chip pops in. */
  newGame?: boolean;
  /** The ball-yellow panel that wipes across when a game or the match is won. */
  moment?: ScoreMoment | null;
  /** Undo rolls numbers down. */
  direction?: RollDirection;
  testID?: string;
};

const chipIn: CSSAnimationKeyframes = {
  from: { transform: [{ scale: 0.6 }], opacity: 0 },
  to: { transform: [{ scale: 1 }], opacity: 1 },
};
const flagIn: CSSAnimationKeyframes = {
  from: { transform: [{ translateX: -14 }, { skewX: '-12deg' }], opacity: 0 },
  to: { transform: [{ translateX: 0 }, { skewX: '-12deg' }], opacity: 1 },
};
const bandsSweep: CSSAnimationKeyframes = {
  from: { transform: [{ translateX: '-100%' }] },
  to: { transform: [{ translateX: '100%' }] },
};
const wipe: CSSAnimationKeyframes = {
  '0%': { transform: [{ translateX: '-101%' }] },
  '18%': { transform: [{ translateX: '0%' }] },
  '80%': { transform: [{ translateX: '0%' }] },
  '100%': { transform: [{ translateX: '101%' }] },
};

/** The game-point flag: a slanted yellow label. */
export function GamePointFlag({ match = false }: { match?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <AnimatedView
      className="h-[22px] justify-center bg-ball pl-2 pr-[9px]"
      style={[
        { transform: [{ skewX: '-12deg' }] },
        reduced ? null : { animationName: flagIn, animationDuration: motion.duration.slow, animationTimingFunction: cssEasing.spring },
      ]}
    >
      <View style={{ transform: [{ skewX: '12deg' }] }}>
        <Text variant="display-2xs" tone="on-ball" className="uppercase tracking-[0.84px] text-[14px] leading-[14px]">
          {match ? kit.score.matchPoint : kit.score.gamePoint}
        </Text>
      </View>
    </AnimatedView>
  );
}

function Bands() {
  const { colors } = useTheme();
  const id = useSvgId('bands');
  return (
    <Svg width="100%" height="100%" aria-hidden>
      <Defs>
        <Pattern id={id} width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <Rect x={16} y={0} width={10} height={26} fill={colors.ball} />
        </Pattern>
      </Defs>
      <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/**
 * The match centre scoreboard on the dark slab: team bars, game chips, huge
 * rolling points, the serving ball that slides to the other side on a side out,
 * the score call, the game-point flag with one sweep of yellow bands, and the
 * game-won panel.
 */
export function Scoreboard({
  a,
  b,
  games,
  points,
  serving,
  server = 0,
  call,
  status,
  gamePoint = null,
  matchPoint = false,
  winner = null,
  newGame = false,
  moment = null,
  direction,
  testID,
}: ScoreboardProps) {
  const reduced = useReducedMotion();
  const [bigWidths, setBigWidths] = useState({ a: 56, b: 56 });
  const bigWidth = Math.max(bigWidths.a, bigWidths.b);
  const done = winner !== null;
  const live = !done && serving !== null;

  const side = (s: Side) => {
    const team = s === 'a' ? a : b;
    const value = s === 'a' ? points.a : points.b;
    const lost = done && winner !== s;
    const bandsOn = gamePoint === s && !reduced;
    return (
      <View className={cx('relative h-[112px] flex-row items-center gap-3 overflow-hidden px-3.5 md:h-[124px]', s === 'b' && 'border-t border-slab-line')}>
        {bandsOn ? (
          <AnimatedView
            key={`bands-${value}`}
            aria-hidden
            pointerEvents="none"
            className="absolute inset-0 opacity-50"
            style={{ animationName: bandsSweep, animationDuration: 700, animationTimingFunction: cssEasing.out, animationFillMode: 'both' }}
          >
            <Bands />
          </AnimatedView>
        ) : null}
        <View className={cx('my-4 w-1 self-stretch', s === 'a' ? 'bg-side-a' : 'bg-side-b')} />
        <View className="min-w-0 flex-1">
          <Text variant="body-strong" tone={lost ? 'on-slab-muted' : 'on-slab'} className="text-[17px] leading-[21px]">
            {team.players.join('\n')}
          </Text>
          <View className="mt-2 min-h-[24px] flex-row gap-1.5">
            {games.map((g, i) => {
              const mine = s === 'a' ? g.a : g.b;
              const theirs = s === 'a' ? g.b : g.a;
              const won = mine > theirs;
              const pop = newGame && i === games.length - 1 && !reduced;
              return (
                <AnimatedView
                  key={i}
                  className={cx('rounded-box px-2 pb-1 pt-[5px]', won ? 'bg-paper' : 'bg-slab-2')}
                  style={pop ? { animationName: chipIn, animationDuration: motion.duration.slow, animationTimingFunction: cssEasing.spring } : undefined}
                >
                  <Text variant="display-2xs" tone={won ? 'ink' : 'on-slab-muted'}>
                    {mine}
                  </Text>
                </AnimatedView>
              );
            })}
          </View>
        </View>
        <View
          onLayout={(e) => {
            const w = Math.max(40, Math.round(e.nativeEvent.layout.width));
            setBigWidths((prev) => (prev[s] === w ? prev : { ...prev, [s]: w }));
          }}
          className="items-end pr-0.5"
        >
          <RollingNumber
            value={value}
            direction={direction}
            variant="score"
            tone={done && lost ? 'on-slab-muted' : 'ball'}
            textClassName="tracking-normal"
            clipPad={8}
            testID={testID ? `${testID}-points-${s}` : undefined}
          />
        </View>
      </View>
    );
  };

  return (
    <View testID={testID}>
      <View className={cx('relative overflow-hidden border-slab-line', gamePoint && !done ? 'border-2 border-ball' : 'border')}>
        {side('a')}
        {side('b')}
        {live ? (
          <AnimatedView
            aria-hidden
            pointerEvents="none"
            testID={testID ? `${testID}-serve-${serving}` : undefined}
            className="absolute top-0 h-[112px] w-[26px] items-center justify-center gap-1.5 md:h-[124px]"
            style={{
              right: 14 + bigWidth + 14,
              transform: [{ translateY: serving === 'b' ? '100%' : '0%' }],
              transitionProperty: 'transform',
              transitionDuration: reduced ? 0 : motion.duration.serve,
              transitionTimingFunction: cssEasing.spring,
            }}
          >
            <AnimatedView
              style={{
                transform: [{ rotate: serving === 'b' ? '210deg' : '0deg' }],
                transitionProperty: 'transform',
                transitionDuration: reduced ? 0 : motion.duration.serve,
                transitionTimingFunction: cssEasing.out,
              }}
            >
              <Ball size={24} />
            </AnimatedView>
            <View className={cx('flex-row gap-1', server === 0 && 'opacity-0')}>
              {[1, 2].map((n) => (
                <View
                  key={n}
                  className={cx('h-[7px] w-[7px] rounded-full', server >= n ? 'bg-ball' : 'border-[1.5px] border-on-slab-muted')}
                />
              ))}
            </View>
          </AnimatedView>
        ) : null}
        {moment && !reduced ? (
          <AnimatedView
            key={moment.key}
            aria-hidden
            pointerEvents="none"
            testID={testID ? `${testID}-moment` : undefined}
            className="absolute inset-0 z-10 justify-center overflow-hidden bg-ball px-[18px]"
            style={{ animationName: wipe, animationDuration: motion.duration.moment, animationTimingFunction: cssEasing.inOut, animationFillMode: 'both' }}
          >
            <View className="absolute -right-[84px] top-1/2 -mt-[120px] opacity-[0.55]">
              <Ball size={240} bright />
            </View>
            <Text variant="label-strong" tone="on-ball" className="text-[13px]">
              {moment.small}
            </Text>
            <Text variant="display-xl" tone="on-ball" className="mt-1.5 font-display-black uppercase text-[56px] leading-[52px] md:text-[64px] md:leading-[58px]">
              {moment.big}
            </Text>
            <Text variant="display-md" tone="on-ball" className="mt-2">
              {moment.sub}
            </Text>
          </AnimatedView>
        ) : null}
      </View>
      <View className="mt-3 min-h-[36px] flex-row items-center justify-between gap-2.5">
        <View className="min-w-0 flex-1 flex-row flex-wrap items-center gap-x-2 gap-y-1.5">
          <Text variant="body-sm" tone="on-slab-muted" className="text-[13px]">
            {status}
          </Text>
          {gamePoint && !done ? <GamePointFlag match={matchPoint} /> : null}
        </View>
        <RollingNumber value={call} direction={direction} variant="display-lg" tone="on-slab" textClassName="tracking-[0.7px]" accessibilityLabel={call} />
      </View>
      <Text role="status" aria-live="polite" className="absolute h-px w-px overflow-hidden opacity-0" tone="inherit">
        {`${kit.score.summary(a.short, points.a, b.short, points.b)}. ${status}`}
      </Text>
    </View>
  );
}
