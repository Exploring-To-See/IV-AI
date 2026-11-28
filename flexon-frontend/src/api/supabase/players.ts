import type { PlayersApi } from '../client';

import { NotImplemented } from './not-implemented';

/** Public profiles, and the logged-in player's private details. */
export const players = {
  /**
   * Tables: `players`. View `player_views` adds form and the live match. Access: RLS select for anyone; contact
   * columns live in `player_contacts`, never here. Realtime: none.
   */
  list: () => {
    throw new NotImplemented('players.list');
  },
  /**
   * Tables: `players`. View `player_views`. Access: RLS select for anyone. Realtime: none.
   */
  get: () => {
    throw new NotImplemented('players.get');
  },
  /**
   * Tables: `matches` (completed), `entries`, `entry_players`. View `player_results`. Access: RLS select for anyone.
   * Realtime: none.
   */
  listResults: () => {
    throw new NotImplemented('players.listResults');
  },
  /**
   * Tables: `entries`, `entry_players`, `tournaments`, `matches`. View `player_tournaments`. Access: RLS select for
   * anyone. Realtime: none.
   */
  listTournaments: () => {
    throw new NotImplemented('players.listTournaments');
  },
  /**
   * Tables: `players`, `player_contacts`. Access: RLS: own rows (`user_id = auth.uid()`). Realtime: none.
   */
  getMe: () => {
    throw new NotImplemented('players.getMe');
  },
  /**
   * Tables: `players`, `player_contacts` (update). The mobile column is not updatable. Access: RLS: own rows.
   * Realtime: none.
   */
  updateMe: () => {
    throw new NotImplemented('players.updateMe');
  },
  /**
   * View: `player_directory` (`players` joined with `player_contacts`), searched by name, mobile or area. Access: organiser
   * role only (`is_organiser()`); `player_contacts` has no other select policy. Realtime: none.
   */
  listAll: () => {
    throw new NotImplemented('players.listAll');
  },
  /**
   * Tables: `players`, `player_contacts` (only the fields sent), `users.name`; writes `audit_log` (`player_edit`) with
   * before and after. Access: organiser role (`is_organiser()`). Realtime: none.
   */
  update: () => {
    throw new NotImplemented('players.update');
  },
  /**
   * Edge Function: `change-mobile` checks no other `player_contacts.mobile` has the number (`conflict`), updates
   * `player_contacts.mobile`, `users.mobile` and the auth identity, ends that user's sessions, writes `audit_log`
   * (`player_edit`, reason), and queues `login_changed` in `outbox` to the old and the new number and the profile
   * email (SEC-17). Needs a fresh email code from the organiser first (SEC-11). Access: organiser role (`is_organiser()`). Realtime: none.
   */
  changeMobile: () => {
    throw new NotImplemented('players.changeMobile');
  },
} satisfies PlayersApi;
