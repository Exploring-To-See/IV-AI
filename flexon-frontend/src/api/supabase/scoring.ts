import type { ScoringApi } from '../client';

import { NotImplemented } from './not-implemented';

/** The referee's scorer: one device a match, idempotent score events. */
export const scoring = {
  /**
   * Tables: `matches`, `scorer_locks`, `courts`. RPC `court_scorer(court)`. Access: a referee whose `court` claim
   * equals the court, or the organiser role. Realtime: `court:{courtNumber}`.
   */
  getCourt: () => {
    throw new NotImplemented('scoring.getCourt');
  },
  /**
   * RPC: `claim_scorer(match_id, device_id, force)` inserts into `scorer_locks` (primary key `match_id`); `force`
   * needs the organiser role and writes `audit_log` (`scorer_takeover`). Access: the court's referee, or the
   * organiser role. Realtime: `match:{matchId}` (`scorer`).
   */
  claim: () => {
    throw new NotImplemented('scoring.claim');
  },
  /**
   * Tables: `scorer_locks` (delete where `device_id` matches). Access: the court's referee, or the organiser role.
   * Realtime: `match:{matchId}` (`scorer`).
   */
  release: () => {
    throw new NotImplemented('scoring.release');
  },
  /**
   * Edge Function: `describe-undo` (the scoring engine's `describeUndoTo` over `match_events`); writes nothing.
   * Access: the court's referee, or the organiser role. Realtime: none.
   */
  describeUndoTo: () => {
    throw new NotImplemented('scoring.describeUndoTo');
  },
  /**
   * Edge Function: `submit-score`. Checks the lock, inserts `match_events` with the unique key `(match_id,
   * client_id)` and a body hash, refuses a gap in `seq`, replays the log with the scoring engine and stores
   * `matches.score_cache`; every event kind of the scoring engine is accepted, an event the replay refuses is
   * `invalid_state`, only standard time-outs count against a game's allowance, `undo_to` removes the rallies from
   * `from` on; undo, time-outs, penalties, retirements and forfeits write `audit_log`. Access: the court's referee, or the organiser role;
   * the device must hold the lock. Realtime: `match:{matchId}` (`score`); `court:{courtNumber}`;
   * `tournament:{tournamentId}` (`match`).
   */
  submit: () => {
    throw new NotImplemented('scoring.submit');
  },
  /**
   * Edge Function: `confirm-result` (the scoring, standings, draw and rating engines) stores the result once,
   * advances the winner, completes a tie, updates ratings; writes `audit_log`; alerts players and followers. Access:
   * the court's referee, or the organiser role; the device must hold the lock. Realtime: `match:{matchId}`
   * (`result`, `status`); `court:{courtNumber}` (`assignment`); `tournament:{tournamentId}` (`standings`, `match`);
   * `alerts:{userId}`.
   */
  confirm: () => {
    throw new NotImplemented('scoring.confirm');
  },
  /**
   * Realtime presence on `court:{courtNumber}` with `queued_count`; a database webhook mirrors it to
   * `referee_presence` for the day board. Access: a referee whose `court` claim equals the court. Realtime:
   * `organiser:today` (`referee`).
   */
  heartbeat: () => {
    throw new NotImplemented('scoring.heartbeat');
  },
} satisfies ScoringApi;
