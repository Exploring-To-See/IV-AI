import { useState } from 'react';
import { Pressable, View } from 'react-native';
import type { CSSAnimationKeyframes } from 'react-native-reanimated';

import { kit } from '@/copy/en';
import { useReducedMotion } from '@/theme';

import { Ball } from './art/Ball';
import { Icon } from './art/Icon';
import { Avatar, type AvatarTone } from './Avatar';
import { Button } from './Button';
import { AnimatedView } from './motion/animated';
import { cssEasing } from './motion/easing';
import { Badge } from './Tag';
import { Text } from './Text';

const spin: CSSAnimationKeyframes = {
  from: { transform: [{ rotate: '0deg' }] },
  to: { transform: [{ rotate: '360deg' }] },
};

// The logo ball spins once per visit, on the first bar that mounts.
let logoSpun = false;

export type AppBarVariant = 'home' | 'play' | 'organiser' | 'owner';

export type AppBarUser = { name: string; tone?: AvatarTone };

export type AppBarProps = {
  variant: AppBarVariant;
  /** Signed-in person; omit for the Log in pill (Play) or nothing (home). */
  user?: AppBarUser;
  /** Unread alerts on the bell (Play only). */
  unread?: number;
  onHome?: () => void;
  onBell?: () => void;
  onLogin?: () => void;
  onAccount?: () => void;
  testID?: string;
};

/**
 * The black top bar: the ball and FLEXON wordmark (PLAY in yellow on Play, a
 * role name for organiser and team owner), the bell with its badge, and Log in
 * or the account.
 */
export function AppBar({ variant, user, unread = 0, onHome, onBell, onLogin, onAccount, testID }: AppBarProps) {
  const reduced = useReducedMotion();
  const [spinNow] = useState(() => {
    const first = !logoSpun;
    logoSpun = true;
    return first;
  });
  const isPlay = variant === 'play';
  const role = variant === 'organiser' ? kit.brand.organiser : variant === 'owner' ? kit.brand.teamOwner : null;
  const brandLabel = isPlay ? `${kit.brand.flexon} ${kit.brand.play}` : kit.brand.flexon;

  return (
    <View testID={testID} role="banner" className="h-14 flex-row items-center gap-2.5 bg-slab px-4 md:px-6 lg:h-[60px] lg:px-8">
      <Pressable
        role="link"
        accessibilityLabel={kit.appBar.home(brandLabel)}
        onPress={onHome}
        className="min-h-[44px] flex-row items-center gap-2"
      >
        <AnimatedView
          style={
            spinNow && !reduced
              ? { animationName: spin, animationDuration: 900, animationTimingFunction: cssEasing.out }
              : undefined
          }
        >
          <Ball size={26} />
        </AnimatedView>
        <Text variant="display-lg" tone="on-slab" className="font-display-black text-[27px] leading-[27px] tracking-[0.7px]">
          {kit.brand.flexon}
          {isPlay ? (
            <Text variant="display-lg" tone="ball" className="font-display-black text-[27px] leading-[27px] tracking-[0.7px]">
              {` ${kit.brand.play}`}
            </Text>
          ) : null}
        </Text>
        {role ? (
          <Text variant="label" tone="on-slab-muted" className="pt-[5px] text-[12px]">
            {role}
          </Text>
        ) : null}
      </Pressable>
      <View className="flex-1" />
      {role ? (
        user ? (
          <Pressable
            role="button"
            accessibilityLabel={kit.appBar.account(user.name)}
            onPress={onAccount}
            className="min-h-[44px] flex-row items-center gap-2"
          >
            <Text variant="label" tone="on-slab-muted" className="text-[13px]" numberOfLines={1}>
              {user.name}
            </Text>
            <Avatar name={user.name} tone={user.tone ?? (variant === 'organiser' ? 'black' : 'green')} size="sm" />
          </Pressable>
        ) : null
      ) : (
        <>
          {isPlay ? (
            <Pressable
              role="button"
              accessibilityLabel={kit.appBar.alerts(unread)}
              onPress={onBell}
              testID={testID ? `${testID}-bell` : undefined}
              className="h-11 w-11 items-center justify-center rounded-full"
            >
              <Icon name="bell" size={22} tone="on-slab" />
              <View className="absolute right-1 top-[5px]">
                <Badge count={unread} />
              </View>
            </Pressable>
          ) : null}
          {user ? (
            <Pressable
              role="button"
              accessibilityLabel={kit.appBar.account(user.name)}
              onPress={onAccount}
              className="h-11 w-11 items-center justify-center rounded-full"
            >
              <Avatar name={user.name} tone={user.tone ?? 'green'} size="sm" />
            </Pressable>
          ) : onLogin ? (
            <Button label={kit.appBar.logIn} variant="outline-light" size="sm" onPress={onLogin} />
          ) : null}
        </>
      )}
    </View>
  );
}
