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
} satisfies PlayersApi;
