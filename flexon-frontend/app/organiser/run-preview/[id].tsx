/** Dev only: the running tabs on one page until the tournament view's tab shell imports them. Removed once it does. */
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';

import DrawTab from '@/features/organiser/run/DrawTab';
import PlayersTab from '@/features/organiser/run/PlayersTab';
import ScheduleTab from '@/features/organiser/run/ScheduleTab';
import TeamsTab from '@/features/organiser/run/TeamsTab';
import { Chip, useHydrated } from '@/ui';
import { useState } from 'react';

export function generateStaticParams(): { id: string }[] {
  return [{ id: 'diwali' }];
}

const tabs = { players: PlayersTab, teams: TeamsTab, draw: DrawTab, schedule: ScheduleTab } as const;

export default function RunPreview() {
  const hydrated = useHydrated();
  const params = useLocalSearchParams<{ id?: string; tab?: string }>();
  const [tab, setTab] = useState<keyof typeof tabs | null>(null);
  if (!hydrated || typeof params.id !== 'string') return null;
  const current = tab ?? (params.tab && params.tab in tabs ? (params.tab as keyof typeof tabs) : 'players');
  const Tab = tabs[current];
  return (
    <ScrollView contentContainerClassName="w-full max-w-content self-center px-4 pb-16 pt-4 md:px-6 lg:px-8">
      <View className="mb-4 flex-row gap-2">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((k) => (
          <Chip key={k} label={k} selected={k === current} onPress={() => setTab(k)} testID={`preview-${k}`} />
        ))}
      </View>
      <Tab key={`${params.id}-${current}`} tournamentId={params.id} />
    </ScrollView>
  );
}
