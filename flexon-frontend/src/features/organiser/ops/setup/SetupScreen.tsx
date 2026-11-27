/**
 * ORG-049: the Setup menu: Courts and referees, Live streams, Login codes, Payments (and the enquiries
 * inbox), the theme switch, and Log out.
 */
import { useRouter, type Href } from 'expo-router';
import { View } from 'react-native';

import { useApiQuery, useSession } from '@/api/hooks';
import { orgOps } from '@/copy/organiser-ops';
import { useTheme, type ThemePreference } from '@/theme';
import { Button, Row, Screen, Seg, Text, type IconName } from '@/ui';

const ITEMS: { key: string; title: string; meta: string; icon: IconName; href: Href }[] = [
  { key: 'courts', title: orgOps.setup.courts, meta: orgOps.setup.courtsMeta, icon: 'whistle', href: '/organiser/setup/courts' },
  { key: 'streams', title: orgOps.setup.streams, meta: orgOps.setup.streamsMeta, icon: 'play', href: '/organiser/setup/streams' },
  { key: 'logins', title: orgOps.setup.logins, meta: orgOps.setup.loginsMeta, icon: 'lock', href: '/organiser/setup/logins' },
  { key: 'payments', title: orgOps.setup.payments, meta: orgOps.setup.paymentsMeta, icon: 'money', href: '/organiser/setup/payments' },
  { key: 'enquiries', title: orgOps.setup.enquiries, meta: orgOps.setup.enquiriesMeta, icon: 'info', href: '/organiser/setup/enquiries' as Href },
];

export function SetupScreen() {
  const router = useRouter();
  const { logout } = useSession();
  const { preference, setPreference } = useTheme();
  // The API has no "new" flag on an enquiry, so the row shows how many have come in.
  const enquiries = useApiQuery('enquiries', 'list', { limit: 1 });
  const received = enquiries.data?.total ?? 0;
  const out = async () => {
    await logout.mutateAsync().catch(() => undefined);
    router.replace('/organiser');
  };
  return (
    <Screen testID="setup-screen" className="pb-16 pt-6 lg:pt-8">
      <Text variant="title" heading={1}>
        {orgOps.setup.title}
      </Text>
      <View className="mt-4 gap-10 lg:flex-row">
        <View role="list" className="border-t border-line lg:flex-1">
          {ITEMS.map((item) => (
            <Row
              key={item.key}
              title={item.title}
              meta={item.key === 'enquiries' && received > 0 ? `${item.meta}. ${orgOps.setup.enquiriesCount(received)}` : item.meta}
              icon={item.icon}
              onPress={() => router.navigate(item.href)}
              testID={`setup-${item.key}`}
            />
          ))}
        </View>
        <View className="gap-6 lg:w-[340px]">
          <View className="gap-2">
            <Text variant="label-strong">{orgOps.setup.theme}</Text>
            <Seg<ThemePreference>
              options={(['light', 'dark', 'system'] as const).map((p) => ({ value: p, label: orgOps.setup.themeOptions[p] }))}
              value={preference}
              onChange={setPreference}
              accessibilityLabel={orgOps.setup.theme}
              testID="setup-theme"
            />
          </View>
          <Button label={orgOps.setup.logout} variant="outline" icon="arrow" loading={logout.isPending} onPress={() => void out()} testID="setup-logout" />
        </View>
      </View>
    </Screen>
  );
}
