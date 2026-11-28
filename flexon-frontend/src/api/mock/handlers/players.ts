/** Public profiles (never a mobile, email or date of birth) and the logged-in player's own profile. */
import type { Player, PlayerContact } from '../../../contract';
import { type Ctx, audit, categoryOf, contactOf, fail, includesText, need, notify, page, playerName, playerOf, tournamentOf } from '../ctx';
import { isOver } from '../domain/entries';
import { photoUrlOf } from '../domain/media';
import { playerView, resultsOf } from '../views';

import type { Handlers } from './types';

const winRate = (player: Player) => (player.stats.played === 0 ? 0 : player.stats.won / player.stats.played);
const me = (ctx: Ctx) => need(ctx.db.players.find((p) => p.id === ctx.session?.playerId), 'player profile');
const myProfile = (ctx: Ctx) => ({ player: me(ctx), contact: contactOf(ctx.db, me(ctx).id) });
/** The profile as read methods give it: an uploaded photo as its URL. */
const shown = (ctx: Ctx) => {
  const { player, contact } = myProfile(ctx);
  return { player: { ...player, photoUrl: photoUrlOf(ctx.db, player.photoUrl) }, contact };
};

/** A profile with its private details, the photo as its URL: what the player and organisers read. */
const profileOf = (ctx: Ctx, player: Player) => ({ player: { ...player, photoUrl: photoUrlOf(ctx.db, player.photoUrl) }, contact: contactOf(ctx.db, player.id) });

/** Puts the fields sent onto the profile and its contact; the account's name follows the profile's. */
function patchProfile(ctx: Ctx, player: Player, contact: PlayerContact, input: { email?: string | null | undefined } & Record<string, unknown>): void {
  const { email, dateOfBirth, tshirtSize, club, emergencyContact, ...profile } = input;
  Object.assign(player, Object.fromEntries(Object.entries(profile).filter(([, value]) => value !== undefined)));
  Object.assign(contact, Object.fromEntries(Object.entries({ email, dateOfBirth, tshirtSize, club, emergencyContact }).filter(([, value]) => value !== undefined)));
  if (email !== undefined) contact.emailVerifiedAt = null;
  const user = ctx.db.users.find((u) => u.playerId === player.id);
  if (user) user.name = player.name;
}

const REACHED = { final: 'final', semi_final: 'semi_final', quarter_final: 'quarter_final', knockout: 'group', group: 'group', tie: 'group' } as const;
const DEPTH = ['group', 'quarter_final', 'semi_final', 'final'] as const;

export const players: Handlers<'players'> = {
  list: (input, ctx) => {
    const sort = input.sort ?? 'win_rate';
    const found = ctx.db.players
      .filter((p) => includesText(`${p.name} ${p.area}`, input.query))
      .sort((a, b) => (sort === 'name' ? 0 : sort === 'rating' ? b.rating - a.rating : winRate(b) - winRate(a)) || (a.name < b.name ? -1 : 1));
    const { items, ...rest } = page(found, input);
    return { items: items.map((p) => playerView(ctx.db, p)), ...rest };
  },

  get: (input, ctx) => playerView(ctx.db, playerOf(ctx.db, input.playerId)),

  listResults: (input, ctx) => {
    const { db } = ctx;
    const { items, ...rest } = page(resultsOf(db, playerOf(db, input.playerId).id), input);
    return {
      items: items.flatMap(({ match, side }) => {
        const { tournament, category } = categoryOf(db, match.categoryId);
        const result = match.result;
        if (!result) return [];
        return [
          {
            matchId: match.id,
            tournamentId: tournament.id,
            tournamentName: tournament.name,
            categoryName: category.name,
            round: match.round,
            opponentNames: match.sides[side === 0 ? 1 : 0].playerIds.map((id) => playerName(db, id)),
            isWin: result.winner === side,
            isWalkover: result.walkover,
            side,
            games: result.games,
            playedAt: match.completedAt ?? match.scheduledAt,
          },
        ];
      }),
      ...rest,
    };
  },

  listTournaments: (input, ctx) => {
    const { db } = ctx;
    const player = playerOf(db, input.playerId);
    const entered = db.entries.filter((e) => e.playerIds.includes(player.id) && !isOver(e) && e.status !== 'pending_payment').sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    const { items, ...rest } = page(entered, input);
    return {
      items: items.map((entry) => {
        const tournament = tournamentOf(db, entry.tournamentId);
        const { category } = categoryOf(db, entry.categoryId);
        const played = db.matches.filter((m) => m.categoryId === category.id && m.sides.some((s) => s.entryId === entry.id));
        const furthest = played.reduce<(typeof DEPTH)[number] | null>((best, m) => {
          const reached = REACHED[m.round.kind];
          return best === null || DEPTH.indexOf(reached) > DEPTH.indexOf(best) ? reached : best;
        }, null);
        const isChampion = tournament.champions.some((c) => c.entryId === entry.id);
        const isPlaying = tournament.status === 'live' && played.some((m) => m.status !== 'completed');
        return {
          tournamentId: tournament.id,
          tournamentName: tournament.name,
          categoryId: category.id,
          categoryName: category.name,
          roundReached: isChampion ? ('champion' as const) : isPlaying ? ('playing' as const) : (furthest ?? ('entered' as const)),
          startsOn: tournament.startsOn,
        };
      }),
      ...rest,
    };
  },

  getMe: (_input, ctx) => shown(ctx),

  updateMe: (input, ctx) => {
    const { player, contact } = myProfile(ctx);
    patchProfile(ctx, player, contact, input);
    return shown(ctx);
  },

  listAll: (input, ctx) => {
    const { db } = ctx;
    const found = db.players
      .filter((p) => {
        // A mobile is found by its digits however it is typed ("98300 12345", "+91 98300 12345").
        const digits = input.query?.replace(/\D/g, '') ?? '';
        const mobile = db.contacts.find((c) => c.playerId === p.id)?.mobile ?? '';
        return includesText(`${p.name} ${p.area}`, input.query) || (digits.length >= 4 && mobile.includes(digits));
      })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    const { items, ...rest } = page(found, input);
    return { items: items.map((p) => profileOf(ctx, p)), ...rest };
  },

  update: (input, ctx) => {
    const player = playerOf(ctx.db, input.playerId);
    const contact = contactOf(ctx.db, player.id);
    const keys = Object.keys(input.patch).filter((key) => (input.patch as Record<string, unknown>)[key] !== undefined);
    const pick = (from: Record<string, unknown>) => Object.fromEntries(keys.map((key) => [key, from[key] ?? null]));
    const before = pick({ ...player, ...contact });
    patchProfile(ctx, player, contact, input.patch);
    audit(ctx, 'player_edit', { before: JSON.parse(JSON.stringify(before)), after: JSON.parse(JSON.stringify(pick({ ...player, ...contact }))), reason: null });
    return profileOf(ctx, player);
  },

  changeMobile: (input, ctx) => {
    const { db } = ctx;
    const player = playerOf(db, input.playerId);
    const contact = contactOf(db, player.id);
    if (contact.mobile === input.mobile) return profileOf(ctx, player);
    if (db.contacts.some((c) => c.mobile === input.mobile) || db.users.some((u) => u.mobile === input.mobile && u.playerId !== player.id)) fail('conflict', 'Another player has this mobile number', 'mobile');
    const old = contact.mobile;
    contact.mobile = input.mobile;
    // Not verified until the player logs in with it; the old number no longer logs in to this account.
    contact.mobileVerifiedAt = null;
    const user = db.users.find((u) => u.playerId === player.id);
    if (user) {
      user.mobile = input.mobile;
      for (const role of ['player', 'owner'] as const) if (db.runtime.sessions[role]?.userId === user.id) delete db.runtime.sessions[role];
    }
    for (const team of db.teams) if (team.owner && old !== null && team.owner.mobile === old) team.owner.mobile = input.mobile;
    audit(ctx, 'player_edit', { reason: input.reason, before: { mobile: old }, after: { mobile: input.mobile } });
    // SEC-17: both numbers hear of it, so a wrong or malicious change does not go unnoticed. The email too, if there is one.
    for (const to of [old, input.mobile]) if (to) notify(ctx, { kind: 'login_changed', channel: 'whatsapp', to });
    if (contact.email) notify(ctx, { kind: 'login_changed', channel: 'email', to: contact.email });
    return profileOf(ctx, player);
  },
};
