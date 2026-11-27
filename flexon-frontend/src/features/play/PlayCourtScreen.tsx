import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { useApiQuery, useFollows } from '@/api/hooks';
import { play } from '@/copy/play';
import { Button, Empty, Text, Toast, useHydrated, webStyle } from '@/ui';

import { useNotificationPermission } from './notifications';
import { LiveMatchRow } from './shared/cards';
import { matchHref } from './shared/format';
import { ErrorState, NotFound, PageTitle, Skeleton, Wrap } from './shared/ui';

function NextOnCourt({ court }: { court: number }) {
  const next = useApiQuery('matches', 'list', { court, status: 'scheduled', limit: 1 });
  const { isFollowingMatch, follow, unfollow } = useFollows();
  const permission = useNotificationPermission();
  const [busy, setBusy] = useState(false);
  if (next.isPending) return <Skeleton rows={1} />;
  if (next.isError) return <ErrorState error={next.error} onRetry={() => void next.refetch()} />;
  const m = next.data.items[0];
  if (!m) return <Empty icon="time" message={play.court.nothing} />;
  const following = isFollowingMatch(m.id);
  return (
    <View testID="court-next">
      <Text variant="overline" tone="muted" className="mb-1">
        {play.court.next}
      </Text>
      <LiveMatchRow match={m} testID={`court-next-${m.id}`} />
      <View className="mt-4 flex-row">
        <Button
          testID="court-follow"
          label={following ? play.tournament.following : play.court.follow}
          icon={following ? 'tick' : 'bell'}
          variant="secondary"
          selected={following}
          loading={busy}
          onPress={async () => {
            setBusy(true);
            try {
              if (following) await unfollow({ type: 'match', matchId: m.id });
              else permission.afterFollow((await follow({ type: 'match', matchId: m.id })).isFirstFollow);
            } finally {
              setBusy(false);
            }
          }}
        />
      </View>
      {permission.notice ? (
        <View className="absolute bottom-0 left-0 right-0 items-center" style={webStyle({ position: 'fixed', bottom: '96px' })}>
          <Toast message={permission.notice} onDismiss={permission.dismiss} />
        </View>
      ) : null}
    </View>
  );
}

function Court({ court }: { court: number }) {
  const router = useRouter();
  const live = useApiQuery('matches', 'list', { court, status: 'live', limit: 1 });
  const liveId = live.data?.items[0]?.id;
  useEffect(() => {
    if (liveId) router.replace(matchHref(liveId));
  }, [liveId, router]);
  return (
    <ScrollView testID="court-screen" className="flex-1 bg-bg" contentContainerClassName="pb-12">
      <Wrap className="max-w-[760px]">
        <PageTitle title={play.court.title(court)} />
        {live.isPending || liveId ? (
          <View role="status" accessibilityLabel={play.court.opening}>
            <Skeleton rows={1} />
          </View>
        ) : live.isError ? (
          <ErrorState error={live.error} onRetry={() => void live.refetch()} />
        ) : (
          <NextOnCourt court={court} />
        )}
      </Wrap>
    </ScrollView>
  );
}

/** NEW-004: the court's QR code opens this; it goes to the match on the court, or shows the next one. */
export function PlayCourtScreen() {
  const hydrated = useHydrated();
  const params = useLocalSearchParams<{ n?: string }>();
  const courts = useApiQuery('matches', 'listCourts');
  const n = hydrated && typeof params.n === 'string' && /^\d{1,2}$/.test(params.n) ? Number(params.n) : null;
  if (!hydrated || courts.isPending) {
    return (
      <Wrap className="pt-8">
        <Skeleton rows={2} />
      </Wrap>
    );
  }
  if (courts.isError) {
    return (
      <Wrap className="pt-8">
        <ErrorState error={courts.error} onRetry={() => void courts.refetch()} />
      </Wrap>
    );
  }
  if (n === null || !courts.data.some((c) => c.number === n)) {
    return <NotFound testID="court-not-found" message={play.court.notFound} backLabel={play.home.allMatches} backHref="/play/matches" />;
  }
  return <Court court={n} />;
}
