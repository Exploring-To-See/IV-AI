import type { AuthApi } from '../client';

import { NotImplemented } from './not-implemented';

/** Supabase Auth for players, owners and organisers; a signed court token for referees. */
export const auth = {
  /**
   * Tables: `users`, `teams` (owner mobile), `organisers`. Supabase Auth `getSession()` plus one select for roles
   * and teams; a referee session is the court token kept in storage. Access: the caller's own row (`id =
   * auth.uid()`). Realtime: none.
   */
  getSession: () => {
    throw new NotImplemented('auth.getSession');
  },
  /**
   * Tables: `settings` (key `login_codes`). Access: RLS select for anyone, through the view `player_login_channels`
   * that shows only the channels that are on. Realtime: none.
   */
  getLoginChannels: () => {
    throw new NotImplemented('auth.getLoginChannels');
  },
  /**
   * Edge Function: `request-code` (Supabase Auth OTP by SMS or email; WhatsApp through the provider). Checks
   * `teams.owner_mobile` and `is_access_on` for owners, `organisers.email` for organisers, `settings.login_codes`
   * for players; rate limit in `code_requests`. Access: anyone; the function decides. Realtime: none.
   */
  requestCode: () => {
    throw new NotImplemented('auth.requestCode');
  },
  /**
   * Edge Function: `request-code` with the request id; counts resends in `code_requests`. Access: anyone holding the
   * request id. Realtime: none.
   */
  resendCode: () => {
    throw new NotImplemented('auth.resendCode');
  },
  /**
   * Edge Function: `verify-code` (Supabase Auth `verifyOtp`), counts attempts in `code_requests`, creates `users`
   * and `players` rows on a first login. Access: anyone holding the request id. Realtime: none.
   */
  verifyCode: () => {
    throw new NotImplemented('auth.verifyCode');
  },
  /**
   * Edge Function: `referee-login`. Compares the PIN with `court_pins.pin_hash` (pgcrypto), counts failures in
   * `court_pin_attempts`, signs a JWT with the claim `court` that lasts the venue day. Access: anyone; five wrong
   * PINs lock the court for five minutes. Realtime: none.
   */
  loginReferee: () => {
    throw new NotImplemented('auth.loginReferee');
  },
  /**
   * Tables: `users.active_role`. Update, then refresh the session so the JWT carries the role. Access: own row, and
   * only to a role the user holds. Realtime: none.
   */
  switchRole: () => {
    throw new NotImplemented('auth.switchRole');
  },
  /**
   * Supabase Auth `signOut()`; for a referee, the court token is dropped and `scorer_locks` released. Access:
   * anyone. Realtime: none.
   */
  logout: () => {
    throw new NotImplemented('auth.logout');
  },
} satisfies AuthApi;
