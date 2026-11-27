/**
 * NEW-019: the court board for a venue screen. Read-only and full-screen: every court with the names and
 * live score, or who is called, and the next match. Built from public reads only, so it shows no entry,
 * money or PIN data, works on a screen nobody is logged in on, and offers no organiser action.
 */
import Head from 'expo-router/head';
import { ScrollView, View } from 'react-native';

import { useApiQuery } from '@/api/hooks';
import { orgOps } from '@/copy/organiser-ops';
import { formatTime } from '@/lib/format';
import { Ball, LiveStatus, ScoreLines, Tag, Text } from '@/ui';

import { categoryLine, games, sideNames, versus } from './model';

const POLL = 30_000;

function CourtTile({ court }: { court: number }) {
  const live = useApiQuery('matches', 'list', { court, status: 'live', limit: 1 }, { refetchInterval: POLL });
  const called = useApiQuery('matches', 'list', { court, status: 'called', limit: 1 }, { refetchInterval: POLL });
  const queue = useApiQuery('matches', 'list', { court, status: 'scheduled', limit: 1 }, { refetchInterval: POLL });
  const now = live.data?.items[0] ?? called.data?.items[0] ?? null;
  const next = queue.data?.items[0] ?? null;
  const over = now?.status === 'live' && now.score.matchOver;
  const [a, b] = now ? sideNames(now) : ['', ''];

  return (
    <View testID={`board-court-${court}`} role="group" accessibilityLabel={`Court ${court}`} className="min-h-[220px] min-w-0 flex-1 justify-between border border-slab-line bg-slab-2 p-5 lg:p-7">
      <View className="gap-4">
        <View className="flex-row items-center justify-between gap-2">
          <Text variant="display-xl" tone="on-slab" className="text-[44px] leading-[44px] lg:text-[64px] lg:leading-[64px]">
            {`Court ${court}`}
          </Text>
          {now?.status === 'live' && !over ? <LiveStatus onSlab /> : over ? <Tag label={orgOps.board.final} tone="white" /> : now ? <Tag label={orgOps.board.called} tone="open" /> : <Tag label={orgOps.board.free} tone="white" />}
        </View>
        {now ? (
          <View className="gap-2">
            {now.status === 'live' ? (
              <ScoreLines
                a={a}
                b={b}
                state={over ? 'final' : 'live'}
                games={games(now.score.games)}
                points={over ? { a: now.score.gamesWon[0], b: now.score.gamesWon[1] } : { a: now.score.points[0], b: now.score.points[1] }}
                serving={over ? null : now.score.server === 0 ? 'a' : 'b'}
                winner={over && now.score.winner !== null ? (now.score.winner === 0 ? 'a' : 'b') : null}
                size="row"
                onSlab
                testID={`board-score-${court}`}
              />
            ) : (
              <Text variant="display-md" tone="on-slab" className="text-[28px] leading-[32px]">
                {`${a}\n${b}`}
              </Text>
            )}
            <Text variant="meta" tone="on-slab-muted">
              {categoryLine(now)}
            </Text>
          </View>
        ) : (
          <Text variant="body" tone="on-slab-muted">
            {next ? orgOps.board.free : orgOps.board.nothing}
          </Text>
        )}
      </View>
      <View className="mt-5 border-t border-slab-line pt-3" testID={`board-next-${court}`}>
        {next ? (
          <Text variant="body" tone="on-slab" numberOfLines={2}>
            <Text variant="label-strong" tone="ball">{`${orgOps.board.next} ${formatTime(next.scheduledAt)}  `}</Text>
            {versus(next)}
          </Text>
        ) : (
          <Text variant="meta" tone="on-slab-muted">
            {orgOps.board.nothing}
          </Text>
        )}
      </View>
    </View>
  );
}

export function BoardScreen() {
  const courts = useApiQuery('matches', 'listCourts', undefined, { refetchInterval: POLL });
  const numbers = (courts.data ?? []).map((c) => c.number);
  const rows: number[][] = [];
  for (let i = 0; i < numbers.length; i += 2) rows.push(numbers.slice(i, i + 2));
  return (
    <View testID="venue-board" className="flex-1 bg-slab">
      <Head>
        <title>{`${orgOps.board.title}, FLEXON`}</title>
      </Head>
      <View className="flex-row items-center gap-3 px-5 py-4 lg:px-10 lg:py-6">
        <Ball size={34} />
        <Text variant="display-lg" tone="on-slab" className="font-display-black text-[34px] leading-[34px]">
          FLEXON
        </Text>
        <Text variant="display-md" tone="ball" heading={1} className="text-[28px] leading-[34px]">
          {orgOps.board.title}
        </Text>
      </View>
      <ScrollView className="flex-1" contentContainerClassName="grow gap-3 px-5 pb-5 lg:gap-4 lg:px-10 lg:pb-10">
        {courts.error ? (
          <Text variant="body" tone="on-slab-muted" role="alert">
            {orgOps.board.error}
          </Text>
        ) : courts.isPending ? (
          <Text variant="body" tone="on-slab-muted" role="status">
            {orgOps.board.loading}
          </Text>
        ) : (
          rows.map((row) => (
            <View key={row.join('-')} className="flex-1 gap-3 md:flex-row lg:gap-4">
              {row.map((n) => (
                <CourtTile key={n} court={n} />
              ))}
              {row.length === 1 ? <View className="hidden min-w-0 flex-1 md:flex" /> : null}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}
