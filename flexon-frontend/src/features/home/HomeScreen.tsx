import { Link, useRouter } from 'expo-router';
import { useCallback, useRef, type ReactNode } from 'react';
import { Pressable, View, type ScrollViewInstance } from 'react-native';

import { useApiQuery, useChannel, useHome, type OutputOf } from '@/api/hooks';
import { eco, type ServicePillar } from '@/copy/eco';
import { kit } from '@/copy/en';
import { play } from '@/copy/play';
import { Column, EcoShell, pillarClass, pillarHref } from '@/features/eco/EcoShell';
import { EnquiryBand } from '@/features/eco/PillarScreen';
import { LiveMatchCard, RailOrGrid } from '@/features/play/shared/cards';
import {
  enterHref,
  fee,
  formatDate,
  firstLiveCourt,
  formatDateRange,
  heroLines,
  matchHref,
  tournamentHref,
} from '@/features/play/shared/format';
import { ErrorState } from '@/features/play/shared/ui';
import { useReducedMotion } from '@/theme';
import {
  Band,
  Button,
  CourtTopDown,
  Hero,
  ProgressBar,
  SectionHead,
  Tag,
  Text,
  TextLink,
  cx,
} from '@/ui';

import { onNowOf } from './onNow';

type TournamentView = OutputOf<'tournaments', 'get'>;

/**
 * Every live match, read once for the hero's court link and the "On court now" band. The page starts it
 * with the tournaments read, and holds the top until both are in, so a reload never flashes a loading block.
 */
const LIVE_READ = { status: 'live', limit: 20 } as const;

function LiveHero({ t, onEnquire }: { t: TournamentView; onEnquire: () => void }) {
  const router = useRouter();
  // The same read as "On court now" and the page, so it is one request.
  const live = useApiQuery('matches', 'list', LIVE_READ);
  const court = firstLiveCourt(live.data?.items ?? [], t.id);
  const day = t.day
    ? play.day.ofEvent(t.day.number, t.day.of)
    : formatDateRange(t.startsOn, t.endsOn);
  return (
    <Hero
      testID="home-hero"
      lines={heroLines(t.name)}
      title={t.name}
      live
      kicker={eco.home.heroKicker(day, t.venue.name)}
      body={eco.home.heroBody(t.name)}
      primary={{ label: eco.home.liveMatches, onPress: () => router.push('/play/matches') }}
      secondary={{ label: eco.home.enquire, onPress: onEnquire }}
      liveLink={court ? { label: kit.hero.courtLive(court.court), onPress: () => router.push(matchHref(court.id)) } : undefined}
    />
  );
}

/** The live tournament's courts, kept current: scores patch in place, a status change reads the list again. */
function OnCourtNow({ t }: { t: TournamentView }) {
  const router = useRouter();
  const live = useApiQuery('matches', 'list', LIVE_READ);
  const refetch = live.refetch;
  const onEvent = useCallback(
    (event: { type: string }) => {
      if (event.type === 'match' || event.type === 'schedule') void refetch();
    },
    [refetch],
  );
  useChannel(`tournament:${t.id}` as const, onEvent);
  const cards = (live.data?.items ?? []).filter((m) => m.status === 'live' && m.tournamentId === t.id);
  return (
    <Band testID="on-court-now">
      <Column>
        <SectionHead
          title={eco.home.onCourtNow}
          onSlab
          trailing={
            <TextLink
              label={eco.home.liveMatches}
              tone="on-slab"
              onPress={() => router.push('/play/matches')}
              testID="home-live-scores"
            />
          }
        />
      </Column>
      {live.isPending ? (
        <Column>
          <View
            role="progressbar"
            accessibilityLabel={eco.home.loading}
            aria-busy
            className="h-[132px] bg-slab-2"
          />
        </Column>
      ) : live.isError ? (
        <Column>
          <ErrorState error={live.error} onRetry={() => void refetch()} />
        </Column>
      ) : cards.length === 0 ? (
        <Column>
          <Text variant="body" tone="on-slab-muted">
            {eco.home.nothingOnCourt}
          </Text>
        </Column>
      ) : (
        <RailOrGrid
          title={eco.home.onCourtNow}
          onSlab
          data={cards}
          keyOf={(m) => m.id}
          itemWidth={300}
          columns="md:w-1/2 lg:w-1/3"
          render={(m) => <LiveMatchCard match={m} />}
        />
      )}
    </Band>
  );
}

/** A tournament open for entry: court art with the date stamp, fee, places left and Enter. */
function OpenCard({ tournament }: { tournament: TournamentView }) {
  const router = useRouter();
  const q = useApiQuery(
    'tournaments',
    'get',
    { tournamentId: tournament.id },
    { initialData: tournament },
  );
  const t = q.data ?? tournament;
  const [day, month] = formatDate(t.startsOn).split(' ');
  const price =
    t.share.feeFromPaise !== null && t.share.feeUnit
      ? fee(t.share.feeFromPaise, t.share.feeUnit)
      : null;
  const p = t.places;
  return (
    <View testID={`open-${t.id}`} className="overflow-hidden bg-surface md:flex-row">
      <View
        aria-hidden
        className="relative h-[168px] overflow-hidden bg-court-deep md:h-auto md:min-h-[220px] md:w-[44%]"
      >
        <CourtTopDown crop="full" />
        <View className="absolute left-3 top-3">
          <Tag label={eco.home.entriesOpen} tone="open" raised />
        </View>
        <View className="absolute bottom-2 right-3 items-end">
          <Text variant="stamp" tone="paper" className="leading-[40px]">
            {day ?? ''}
          </Text>
          <Text variant="display-2xs" tone="paper" className="uppercase tracking-[1.2px]">
            {month ?? ''}
          </Text>
        </View>
      </View>
      <View className="flex-1 gap-3 p-4 md:justify-center md:p-6 lg:px-8">
        <Link href={tournamentHref(t.id)} asChild>
          <Pressable
            role="link"
            accessibilityLabel={eco.home.tournamentLabel(t.name)}
            testID={`open-${t.id}-page`}
            className="min-h-touch justify-center self-start"
          >
            <Text variant="display-lg" heading={3} className="md:text-[40px] md:leading-[40px]">
              {t.name}
            </Text>
          </Pressable>
        </Link>
        <View className="flex-row flex-wrap items-baseline gap-x-4 gap-y-1">
          <Text variant="body">{formatDateRange(t.startsOn, t.endsOn)}</Text>
          {price ? (
            <Text variant="body-strong" numeric testID={`open-${t.id}-fee`}>
              {price}
            </Text>
          ) : null}
        </View>
        {p.max > 0 ? (
          <ProgressBar value={p.taken / p.max} accessibilityLabel={`${p.taken} of ${p.max}`} />
        ) : null}
        <Text variant="body" testID={`open-${t.id}-places`}>
          {p.isFull ? (
            p.waitlisted > 0 ? (
              eco.home.waitlist(p.waitlisted)
            ) : (
              eco.home.full
            )
          ) : (
            <>
              <Text variant="body-strong" numeric>
                {eco.home.placesLeft(p.left)}
              </Text>
              <Text variant="body" tone="muted">
                {` ${eco.home.placesOf(p.max, formatDate(t.entriesCloseAt))}`}
              </Text>
            </>
          )}
        </Text>
        <View className="flex-row pt-1">
          <Button
            label={eco.home.enter}
            accessibilityLabel={eco.home.enterLabel(t.name)}
            onPress={() => router.push(enterHref(t.id))}
            testID={`open-${t.id}-enter`}
          />
        </View>
      </View>
    </View>
  );
}

function EntriesOpen({ list }: { list: readonly TournamentView[] }) {
  if (list.length === 0) return null;
  return (
    <Column className="pt-10 md:pt-12" testID="entries-open">
      <SectionHead title={eco.home.entriesOpen} />
      <View className="gap-3">
        {list.map((t) => (
          <OpenCard key={t.id} tournament={t} />
        ))}
      </View>
    </Column>
  );
}

/** A pillar's visible action: the card itself is the link, so this is its label drawn as a pill. */
function ActionPill({ label, tone }: { label: string; tone: 'paper' | 'text' }) {
  return (
    <View
      aria-hidden
      className={cx(
        'min-h-[44px] justify-center self-start rounded-pill px-5',
        tone === 'paper' ? 'bg-paper' : 'border-control border-text',
      )}
    >
      <Text
        variant="label"
        tone={tone === 'paper' ? 'ink' : 'default'}
        className="font-sans-semibold text-[14px]"
      >
        {label}
      </Text>
    </View>
  );
}

type Business = OutputOf<'site', 'getHome'>['businesses'][number];

/** The tile's button: the organiser's own label, or the status's (D-31). */
const actionOf = (b: Business): string =>
  b.actionLabel ?? (b.status === 'active' ? (b.key === 'play' ? eco.home.action.play : eco.home.action.active) : eco.home.action[b.status]);

/** A tile that opens its view, or, while its business is coming soon, the same tile opening nothing. */
function TileLink({ b, className, children }: { b: Business; className: string; children: ReactNode }) {
  const label = eco.pillarLink(b.title, b.line, actionOf(b));
  if (b.status === 'coming_soon') {
    return (
      <View testID={`pillar-${b.key}`} accessibilityLabel={label} className={className}>
        {children}
      </View>
    );
  }
  return (
    <Link href={pillarHref[b.key]} asChild>
      <Pressable role="link" testID={`pillar-${b.key}`} accessibilityLabel={label} className={className}>
        {children}
      </Pressable>
    </Link>
  );
}

function PlayPillar({ b }: { b: Business }) {
  return (
    <TileLink b={b} className="overflow-hidden bg-court md:min-h-[280px] md:flex-row-reverse">
      <View aria-hidden className="relative h-[150px] bg-court-deep md:h-auto md:w-[42%]">
        <CourtTopDown pillar="play" crop="full" />
      </View>
      <View className="flex-1 gap-3 p-5 md:justify-center md:p-8 lg:p-10">
        <Text variant="overline" tone="ball">
          {eco.pillars.play.kind}
        </Text>
        <Text
          variant="hero"
          tone="on-court"
          className="text-[52px] leading-[48px] md:text-[72px] md:leading-[66px] xl:text-[88px] xl:leading-[80px]"
        >
          {b.title}
        </Text>
        <Text variant="body-lg" tone="on-court" className="max-w-[40ch]">
          {b.line}
        </Text>
        <View className="pt-1">
          <ActionPill label={actionOf(b)} tone="paper" />
        </View>
      </View>
    </TileLink>
  );
}

function ServicePillarCard({ b, pillar }: { b: Business; pillar: ServicePillar }) {
  const c = pillarClass[pillar];
  return (
    <TileLink b={b} className="flex-row overflow-hidden bg-surface md:flex-1 md:flex-col">
      <View aria-hidden className="relative w-[34%] md:h-[132px] md:w-full lg:h-[150px]">
        <CourtTopDown pillar={pillar} crop="close" motif={pillar} />
      </View>
      <View className="flex-1 gap-2 p-4 md:p-5">
        <Text variant="overline" className={c.text}>
          {eco.pillars[pillar].kind}
        </Text>
        <Text variant="display-lg" heading={3}>
          {b.title}
        </Text>
        <Text variant="body-sm" tone="muted" className="mb-1">
          {b.line}
        </Text>
        <View className="mt-auto">
          <ActionPill label={actionOf(b)} tone="text" />
        </View>
      </View>
    </TileLink>
  );
}

/** The businesses in the organiser's order: PLAY as the wide tile, the services side by side between it. */
function groupsOf(list: readonly Business[]): (Business | Business[])[] {
  const groups: (Business | Business[])[] = [];
  for (const b of list) {
    const last = groups[groups.length - 1];
    if (b.key === 'play') groups.push(b);
    else if (Array.isArray(last)) last.push(b);
    else groups.push([b]);
  }
  return groups;
}

function Pillars() {
  const home = useHome();
  return (
    <Column className="pt-12 md:pt-16" testID="pillars">
      <Text
        heading={2}
        variant="hero"
        className="max-w-[14ch] text-[52px] leading-[46px] text-text md:max-w-[20ch] md:text-[88px] md:leading-[76px] xl:text-[112px] xl:leading-[96px]"
      >
        {eco.home.ecosystem}
      </Text>
      <Text variant="body-lg" tone="muted" className="mb-6 mt-3">
        {eco.home.ecosystemSub}
      </Text>
      {home.isError ? (
        <ErrorState error={home.error} onRetry={() => void home.refetch()} testID="pillars-error" />
      ) : !home.data ? (
        <View role="progressbar" accessibilityLabel={eco.home.businessesLoading} aria-busy className="gap-2.5">
          <View className="h-[300px] bg-surface md:h-[280px]" />
          <View className="h-[150px] bg-surface md:h-[300px]" />
        </View>
      ) : (
        <View role="list" accessibilityLabel={eco.home.ecosystem} className="gap-2.5" testID="pillars-list">
          {groupsOf(home.data.businesses).map((group) =>
            Array.isArray(group) ? (
              <View key={group.map((b) => b.key).join()} className="gap-2.5 md:flex-row">
                {group.map((b) => (
                  <View key={b.key} role="listitem" className="md:flex-1 md:flex-row">
                    {b.key === 'play' ? null : <ServicePillarCard b={b} pillar={b.key} />}
                  </View>
                ))}
              </View>
            ) : (
              <View key={group.key} role="listitem">
                <PlayPillar b={group} />
              </View>
            ),
          )}
        </View>
      )}
    </Column>
  );
}

/**
 * FLEXON home (`/`): no splash, no intro motion (D-19). Three bands: what is on now from the live API
 * (NEW-005), the four businesses as the organiser set them (ECO-002, D-31: `site.getHome`, kept current by
 * `site:home`), and the enquiry band (ECO-008).
 */
export function HomeScreen() {
  const scroll = useRef<ScrollViewInstance>(null);
  const enquiryY = useRef(0);
  const reduced = useReducedMotion();
  const tournaments = useApiQuery('tournaments', 'list', { limit: 50 });
  const live = useApiQuery('matches', 'list', LIVE_READ);
  const pick = onNowOf(tournaments.data?.items ?? []);
  const holding = tournaments.isPending || (pick?.live != null && live.isPending);
  const toEnquiry = () => scroll.current?.scrollTo({ y: enquiryY.current, animated: !reduced });

  return (
    <EcoShell scrollRef={scroll} title={eco.pageTitle.home} testID="flexon-home">
      {holding ? (
        <View
          role="progressbar"
          accessibilityLabel={eco.home.loading}
          aria-busy
          className="h-[420px] bg-court-deep lg:h-[560px]"
        />
      ) : tournaments.isError ? (
        <Column className="pt-8">
          <ErrorState
            error={tournaments.error}
            onRetry={() => void tournaments.refetch()}
            testID="on-now-error"
          />
        </Column>
      ) : pick ? (
        <View testID="on-now">
          {pick.live ? (
            <>
              <LiveHero t={pick.live} onEnquire={toEnquiry} />
              <OnCourtNow t={pick.live} />
            </>
          ) : null}
          <EntriesOpen list={pick.open} />
        </View>
      ) : null}
      <Pillars />
      <View onLayout={(e) => (enquiryY.current = e.nativeEvent.layout.y)}>
        <EnquiryBand pillar={null} title={eco.home.enquiryTitle} sub={eco.home.enquirySub} />
      </View>
    </EcoShell>
  );
}
