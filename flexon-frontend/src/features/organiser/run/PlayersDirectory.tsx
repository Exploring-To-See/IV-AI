/**
 * The organiser's players directory (ORG-064): find any player by name or area, and see their entries,
 * payments with receipts, and the teams they own. Two panes from lg; a sheet on smaller screens.
 */
import { useRouter, type Href } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';

import { useApiInfiniteQuery, useApiQuery } from '@/api/hooks';
import { run } from '@/copy/organiser-run';
import { formatDate } from '@/lib/format';
import { formatInr } from '@/lib/money';
import { breakpoints } from '@/theme';
import { Avatar, Button, Empty, Field, PressScale, Sheet, Tag, Text, cx } from '@/ui';

import { Failed, Loading, Note, entryName, useAll, type EntryView, type PlayerView } from './shared';

function Payment({ entry }: { entry: EntryView }) {
  const payment = useApiQuery('payments', 'get', { paymentId: entry.paymentId ?? '' }, { enabled: entry.paymentId !== null });
  if (!payment.data) return null;
  return (
    <View testID={`dir-payment-${payment.data.id}`} className="min-h-touch flex-row items-center gap-3 border-b border-line-soft py-2">
      <View className="min-w-0 flex-1">
        <Text variant="body-strong" numeric>
          {formatInr(payment.data.amountPaise, { wholeRupees: true })}
        </Text>
        <Text variant="meta" tone="muted" numberOfLines={1}>
          {`${entry.tournamentName}, ${formatDate(payment.data.paidAt)}, ${run.directory.receipt(payment.data.receiptNumber)}`}
        </Text>
      </View>
      <Tag label={payment.data.method === 'desk' ? run.players.paidDesk : payment.data.status} tone="line" />
    </View>
  );
}

function Detail({ playerId }: { playerId: string }) {
  const router = useRouter();
  const player = useApiQuery('players', 'get', { playerId });
  const entries = useAll(useApiInfiniteQuery('entries', 'list', { playerId, limit: 100 }));
  const leagues = useAll(useApiInfiniteQuery('tournaments', 'list', { type: 'league', limit: 50 }));
  if (player.isPending) return <Loading rows={3} />;
  if (player.isError) return <Failed error={player.error} onRetry={() => void player.refetch()} />;
  const p = player.data;
  return (
    <View testID="dir-detail">
      <View className="flex-row items-center gap-3">
        <Avatar name={p.name} size="lg" />
        <View className="min-w-0 flex-1">
          <Text variant="card" heading={2} testID="dir-name">
            {p.name}
          </Text>
          <Text variant="body-sm" tone="muted" numeric testID="dir-area">{`${run.directory.area(p.area)}, ${run.players.rating(p.rating)}`}</Text>
        </View>
      </View>
      <View className="mt-3 flex-row">
        <Button label={run.directory.profile} size="sm" variant="outline" onPress={() => router.push(`/play/p/${p.id}` as Href)} testID="dir-profile" />
      </View>
      <Note className="mt-4">{run.directory.editGap}</Note>

      <Text variant="card" heading={3} className="mb-1 mt-6">
        {run.directory.entries}
      </Text>
      {entries.length === 0 ? (
        <Text variant="body-sm" tone="muted">
          {run.directory.noEntries}
        </Text>
      ) : (
        <View role="list" testID="dir-entries">
          {entries.map((e) => (
            <View key={e.id} role="listitem" className="min-h-touch flex-row items-center gap-3 border-b border-line-soft py-2">
              <View className="min-w-0 flex-1">
                <Text variant="body-strong" numberOfLines={1}>
                  {e.tournamentName}
                </Text>
                <Text variant="meta" tone="muted" numberOfLines={1}>{`${e.categoryName}, ${entryName(e)}`}</Text>
              </View>
              <Tag label={run.players.status[e.status]} tone={e.status === 'confirmed' ? 'ok' : 'line'} />
            </View>
          ))}
        </View>
      )}

      <Text variant="card" heading={3} className="mb-1 mt-6">
        {run.directory.payments}
      </Text>
      {entries.some((e) => e.paymentId) ? (
        <View testID="dir-payments">
          {entries.filter((e) => e.paymentId).map((e) => (
            <Payment key={e.id} entry={e} />
          ))}
        </View>
      ) : (
        <Text variant="body-sm" tone="muted">
          {run.directory.noPayments}
        </Text>
      )}

      <Text variant="card" heading={3} className="mb-1 mt-6">
        {run.directory.teams}
      </Text>
      <View testID="dir-teams">
        {leagues.map((t) => (
          <OwnedTeams key={t.id} tournamentId={t.id} tournamentName={t.name} ownerName={p.name} />
        ))}
      </View>
    </View>
  );
}

/** Teams of one league whose owner has this player's name (the API has no teams-by-owner read yet). */
function OwnedTeams({ tournamentId, tournamentName, ownerName }: { tournamentId: string; tournamentName: string; ownerName: string }) {
  const teams = useAll(useApiInfiniteQuery('teams', 'list', { tournamentId, limit: 100 }));
  const mine = teams.filter((t) => t.owner?.name === ownerName);
  return (
    <>
      {mine.map((t) => (
        <View key={t.id} className="min-h-touch justify-center border-b border-line-soft py-2" testID={`dir-team-${t.id}`}>
          <Text variant="body-strong">{t.name}</Text>
          <Text variant="meta" tone="muted">
            {tournamentName}
          </Text>
        </View>
      ))}
    </>
  );
}

function PlayerRow({ player, selected, onPress }: { player: PlayerView; selected: boolean; onPress: () => void }) {
  return (
    <PressScale role="button" aria-pressed={selected} accessibilityLabel={`${player.name}, ${run.directory.area(player.area)}`} onPress={onPress} scaleTo={0.98} testID={`dir-player-${player.id}`} className={cx('min-h-[60px] flex-row items-center gap-3 border-b border-line-soft px-2 py-2', selected && 'bg-surface')}>
      <Avatar name={player.name} size="sm" />
      <View className="min-w-0 flex-1">
        <Text variant="body-strong" numberOfLines={1}>
          {player.name}
        </Text>
        <Text variant="meta" tone="muted" numberOfLines={1}>
          {run.directory.area(player.area)}
        </Text>
      </View>
      <Text variant="display-sm" numeric>
        {run.directory.rating(player.rating)}
      </Text>
    </PressScale>
  );
}

export function PlayersDirectory() {
  const { width } = useWindowDimensions();
  const wide = width >= breakpoints.lg;
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState<string | null>(null);
  const list = useApiInfiniteQuery('players', 'list', { query: query.trim() || undefined, sort: 'name', limit: 50 });
  const players = useMemo(() => list.data?.pages.flatMap((p) => p.items) ?? [], [list.data]);

  const left = (
    <View className="lg:w-[400px]">
      <Text variant="title" heading={1} className="mt-6">
        {run.directory.title}
      </Text>
      <Text variant="body" tone="muted" className="mb-4 mt-1">
        {run.directory.sub}
      </Text>
      <Field label={run.directory.search} value={query} onChangeText={setQuery} autoCorrect={false} autoCapitalize="none" testID="dir-search" />
      <View role="list" className="mt-3" testID="dir-list">
        {list.isPending ? (
          <Loading />
        ) : list.isError ? (
          <Failed error={list.error} onRetry={() => void list.refetch()} />
        ) : players.length === 0 ? (
          <Empty icon="search" message={run.directory.empty} />
        ) : (
          players.map((p) => <PlayerRow key={p.id} player={p} selected={p.id === chosen} onPress={() => setChosen(p.id)} />)
        )}
        {list.hasNextPage ? <Button label={run.directory.more} variant="ghost" onPress={() => void list.fetchNextPage()} loading={list.isFetchingNextPage} /> : null}
      </View>
    </View>
  );

  return (
    <View testID="players-directory" className="flex-1 bg-bg">
      {wide ? (
        <View className="flex-1 flex-row gap-8 px-8">
          <ScrollView className="flex-none" contentContainerClassName="pb-10">
            {left}
          </ScrollView>
          <ScrollView className="flex-1 border-l border-line" contentContainerClassName="px-8 pb-10 pt-8">
            {chosen ? <Detail playerId={chosen} /> : <Empty icon="user" message={run.directory.choose} />}
          </ScrollView>
        </View>
      ) : (
        <ScrollView contentContainerClassName="px-4 pb-10 md:px-6">
          {left}
          <Sheet visible={chosen !== null} onClose={() => setChosen(null)} title={run.directory.title} testID="dir-sheet">
            {chosen ? <Detail playerId={chosen} /> : null}
          </Sheet>
        </ScrollView>
      )}
    </View>
  );
}
