/** Logins (L-11, C-21): codes for players, owners and organisers; court and PIN for referees. */
import { CODE_POLICY, CodeRequestIdSchema, PlayerContactSchema, PlayerSchema, type Session, SessionSchema, UserSchema } from '../../../contract';
import type { mockOnlySpec } from '../../client';
import { type Ctx, fail, failKeeping, maskEmail, maskMobile, need, nextId, notify, userOf } from '../ctx';
import type { CodeRequestRecord } from '../db';
import { ownerTeams, rolesOf } from '../domain/session';
import { DEMO, hashPin } from '../seed';
import { DAY, addDays, iso, venueDate, venueInstant } from '../time';

import type { Handler, Handlers } from './types';

const SECOND = 1000;
const SESSION_DAYS = 30;

const publicOf = ({ id, channel, sentTo, expiresAt, resendAvailableAt, attemptsLeft, resendsLeft, isNewAccount }: CodeRequestRecord) => ({ id, channel, sentTo, expiresAt, resendAvailableAt, attemptsLeft, resendsLeft, isNewAccount });

function send(ctx: Ctx, request: CodeRequestRecord): void {
  request.expiresAt = iso(ctx.now + CODE_POLICY.expiresInSeconds * SECOND);
  request.resendAvailableAt = iso(ctx.now + CODE_POLICY.resendAfterSeconds * SECOND);
  notify(ctx, { kind: 'login_code', channel: request.channel, to: request.destination });
}

function startSession(ctx: Ctx, session: Session): Session {
  ctx.db.runtime.sessions[session.role] = session;
  ctx.db.runtime.lastRole = session.role;
  ctx.actAs(session.role);
  return session;
}

export const auth: Handlers<'auth'> & { demoCodeHint: Handler<(typeof mockOnlySpec)['auth']['demoCodeHint']> } = {
  getSession: (_input, ctx) => ctx.session,

  getLoginChannels: (_input, ctx) => ({ channels: ctx.db.settings.loginCodes.channels.filter((c) => c.isOn).map((c) => c.channel) }),

  requestCode: (input, ctx) => {
    const { db } = ctx;
    const destination = input.channel === 'email' ? input.email.toLowerCase() : input.mobile;
    const owned = input.channel === 'email' ? { teamIds: [], pausedTeamIds: [] } : ownerTeams(db, { id: '', mobile: input.mobile });
    const isOwner = owned.teamIds.length + owned.pausedTeamIds.length > 0;
    const isOrganiserEmail = input.channel === 'email' && db.organisers.some((o) => o.email.toLowerCase() === destination);
    const isKnownPlayer = db.contacts.some((c) => c.mobile === destination);
    // No role chosen (the one log-in entry): go by what the mobile or email is registered as.
    const role = input.role ?? (isOrganiserEmail ? 'organiser' : isOwner && !isKnownPlayer ? 'owner' : 'player');
    if (role === 'organiser' && !isOrganiserEmail) fail('not_registered', 'This email is not on the organiser list', 'email');
    if (role === 'owner') {
      if (!isOwner) fail('not_registered', 'This mobile is not registered for a team', 'mobile');
      if (owned.teamIds.length === 0) fail('access_paused', 'The organiser paused access for this team');
    }
    // C-21: the setting governs player logins only; owners always use WhatsApp, organisers email.
    if (role === 'player' && !db.settings.loginCodes.channels.some((c) => c.channel === input.channel && c.isOn)) {
      fail('validation', 'This login channel is switched off', 'channel');
    }
    const open = db.runtime.codeRequests.find((r) => r.destination === destination && r.role === role && !r.isUsed && r.attemptsLeft > 0 && ctx.now < Date.parse(r.expiresAt));
    if (open && ctx.now < Date.parse(open.resendAvailableAt)) fail('rate_limited', 'A code was just sent: wait for the resend timer', undefined, { retryAt: open.resendAvailableAt });
    if (open) open.isUsed = true;
    const request: CodeRequestRecord = {
      id: CodeRequestIdSchema.parse(nextId(db, 'codeRequest', 'code')),
      channel: input.channel,
      sentTo: input.channel === 'email' ? maskEmail(destination) : maskMobile(destination),
      expiresAt: ctx.at,
      resendAvailableAt: ctx.at,
      attemptsLeft: CODE_POLICY.maxAttempts,
      resendsLeft: CODE_POLICY.maxResends,
      role,
      destination,
      // shortcut: every demo code is the prototype's 482913 (questions-log 9); the backend makes a new one each time.
      code: DEMO.loginCode,
      isUsed: false,
      // Ask for the name before the code (PLAY "new mobile"): nobody has logged in or been registered with it.
      isNewAccount: !db.users.some((u) => (input.channel === 'email' ? u.email?.toLowerCase() === destination : u.mobile === destination)) && !db.contacts.some((c) => (input.channel === 'email' ? c.email?.toLowerCase() === destination : c.mobile === destination)) && !isOwner,
    };
    send(ctx, request);
    db.runtime.codeRequests.push(request);
    return publicOf(request);
  },

  resendCode: (input, ctx) => {
    const request = need(ctx.db.runtime.codeRequests.find((r) => r.id === input.requestId), 'code request');
    if (request.isUsed || request.attemptsLeft === 0) fail('code_expired', 'This code request has ended: ask for a new code');
    if (request.resendsLeft === 0) fail('too_many_attempts', 'No resend is left: ask for a new code');
    if (ctx.now < Date.parse(request.resendAvailableAt)) fail('rate_limited', 'Wait for the resend timer', undefined, { retryAt: request.resendAvailableAt });
    request.resendsLeft -= 1;
    send(ctx, request);
    return publicOf(request);
  },

  verifyCode: (input, ctx) => {
    const { db } = ctx;
    const request = need(db.runtime.codeRequests.find((r) => r.id === input.requestId), 'code request');
    if (request.attemptsLeft === 0) fail('too_many_attempts', 'Too many wrong codes: ask for a new code');
    if (request.isUsed || ctx.now >= Date.parse(request.expiresAt)) fail('code_expired', 'This code has expired: ask for a new one');
    if (input.code !== request.code) {
      request.attemptsLeft -= 1;
      if (request.attemptsLeft === 0) failKeeping('too_many_attempts', 'Too many wrong codes: ask for a new code');
      failKeeping('code_invalid', 'That code is not right', { attemptsLeft: request.attemptsLeft });
    }
    request.isUsed = true;
    const isEmail = request.channel === 'email';
    let user = db.users.find((u) => (isEmail ? u.email?.toLowerCase() === request.destination : u.mobile === request.destination));
    // A player who logs in by email: the address is on their profile.
    if (!user && isEmail) user = db.users.find((u) => db.contacts.some((c) => c.playerId === u.playerId && c.email?.toLowerCase() === request.destination));
    if (!user) {
      // A first login makes the account: a profile for a player, an account with no profile for an owner the organiser registered.
      const id = nextId(db, 'player', 'p');
      // An owner the organiser registered keeps the name they were registered with.
      const registered = isEmail ? undefined : db.teams.find((t) => t.owner?.mobile === request.destination)?.owner?.name;
      const name = input.name ?? registered ?? request.sentTo;
      const playerId = request.role === 'player' ? id : null;
      if (playerId) {
        db.players.push(PlayerSchema.parse({ id, name, area: '', gender: 'M', rating: 3, duprId: null, photoUrl: null, stats: { played: 0, won: 0, titles: 0 }, isMobileVerified: !isEmail, createdAt: ctx.at }));
        db.contacts.push(PlayerContactSchema.parse({ playerId: id, mobile: isEmail ? null : request.destination, mobileVerifiedAt: null, email: isEmail ? request.destination : null, emailVerifiedAt: null, dateOfBirth: null, tshirtSize: null, club: null, emergencyContact: null }));
      }
      user = UserSchema.parse({ id: `u-${id}`, name, roles: [request.role], playerId, mobile: isEmail ? null : request.destination, email: isEmail ? request.destination : null, createdAt: ctx.at });
      db.users.push(user);
    }
    const contact = db.contacts.find((c) => c.playerId === user.playerId);
    const player = db.players.find((p) => p.id === user.playerId);
    if (contact && isEmail) contact.emailVerifiedAt = ctx.at;
    if (contact && !isEmail) contact.mobileVerifiedAt = ctx.at;
    if (player && !isEmail) player.isMobileVerified = true;
    for (const team of db.teams) if (team.owner && team.owner.mobile === user.mobile && team.owner.userId === null) team.owner.userId = user.id;
    const availableRoles = rolesOf(db, user);
    if (!availableRoles.includes(request.role)) fail('forbidden', `This account cannot act as ${request.role}`);
    return startSession(
      ctx,
      SessionSchema.parse({
        role: request.role,
        availableRoles,
        userId: user.id,
        displayName: user.name,
        playerId: user.playerId,
        ...ownerTeams(db, user),
        court: null,
        startedAt: ctx.at,
        expiresAt: iso(ctx.now + SESSION_DAYS * DAY),
      }),
    );
  },

  loginReferee: (input, ctx) => {
    const { db } = ctx;
    const court = need(db.courts.find((c) => c.number === input.court), `court ${input.court}`);
    const attempts = (db.runtime.pinAttempts[String(court.number)] ??= { failed: 0, lockedUntil: null });
    if (attempts.lockedUntil && ctx.now < Date.parse(attempts.lockedUntil)) fail('too_many_attempts', 'Too many wrong PINs: this court is locked for a few minutes', undefined, { retryAt: attempts.lockedUntil });
    if (court.pinHash === null || hashPin(court.number, input.pin) !== court.pinHash) {
      attempts.failed += 1;
      if (attempts.failed >= CODE_POLICY.pinMaxAttempts) {
        attempts.failed = 0;
        attempts.lockedUntil = iso(ctx.now + CODE_POLICY.pinLockSeconds * SECOND);
        failKeeping('too_many_attempts', 'Too many wrong PINs: this court is locked for a few minutes', { retryAt: attempts.lockedUntil });
      }
      failKeeping('pin_invalid', 'That PIN is not right', { attemptsLeft: CODE_POLICY.pinMaxAttempts - attempts.failed });
    }
    db.runtime.pinAttempts[String(court.number)] = { failed: 0, lockedUntil: null };
    // The session is tied to the court for the day (C-33): it ends at midnight at the venue.
    const timeZone = db.anchor.timeZone;
    return startSession(ctx, {
      role: 'referee',
      availableRoles: ['referee'],
      userId: null,
      displayName: court.refereeName,
      playerId: null,
      teamIds: [],
      pausedTeamIds: [],
      court: court.number,
      startedAt: ctx.at,
      expiresAt: iso(venueInstant(addDays(venueDate(ctx.now, timeZone), 1), '00:00', timeZone)),
    });
  },

  switchRole: (input, ctx) => {
    const session = ctx.session ?? fail('unauthenticated', 'Log in first');
    // The role the session already acts in: nothing to do (safe to repeat; a referee has only this one).
    if (input.role === session.role) return session;
    if (!session.availableRoles.includes(input.role)) fail('forbidden', `This account cannot act as ${input.role}`);
    userOf(ctx);
    return startSession(ctx, { ...session, role: input.role });
  },

  logout: (_input, ctx) => {
    if (ctx.session) delete ctx.db.runtime.sessions[ctx.session.role];
    ctx.actAs(null);
    return { done: true };
  },

  demoCodeHint: (input, ctx) => {
    if (input.kind === 'court_pin') {
      const court = need(ctx.db.courts.find((c) => c.number === input.court), `court ${input.court}`);
      const pin = ctx.db.runtime.demoPins[String(court.number)] ?? DEMO.courtPin;
      return { code: court.pinHash === hashPin(court.number, pin) ? pin : fail('not_found', 'This court has no PIN') };
    }
    return { code: need(ctx.db.runtime.codeRequests.find((r) => r.id === input.requestId), 'code request').code };
  },
};
