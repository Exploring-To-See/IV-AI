import { z } from 'zod';

/** The closed set of error codes. Screens switch on `code`; `message` is a readable default in English. */
export const ApiErrorCodeSchema = z.enum([
  // input and identity
  'validation',
  'unauthenticated',
  'forbidden',
  'not_found',
  'conflict',
  'rate_limited',
  // logins
  'code_invalid',
  'code_expired',
  'too_many_attempts',
  'pin_invalid',
  'not_registered',
  'access_paused',
  // entries
  'entries_closed',
  'category_full',
  'duplicate_entry',
  'not_eligible',
  // league
  'window_closed',
  'lineup_invalid',
  'squad_limit',
  // matches and scoring
  'schedule_clash',
  'invalid_state',
  'match_locked',
  'scorer_locked',
  'sequence_gap',
  'idempotency_mismatch',
  // money
  'payment_failed',
  'payment_cancelled',
  'refund_not_allowed',
  // system
  'not_implemented',
  'network',
  'internal',
]);
export type ApiErrorCode = z.infer<typeof ApiErrorCodeSchema>;

/** Every failed call returns this. `field` names the input field at fault, as a dotted path. */
export const ApiErrorSchema = z.object({
  code: ApiErrorCodeSchema,
  message: z.string(),
  field: z.string().optional(),
});
export type ApiError = z.infer<typeof ApiErrorSchema>;

/** Every method resolves to this union; adapters never throw for an expected failure. */
export type Result<T> = { ok: true; data: T } | { ok: false; error: ApiError };

export const resultOf = <T extends z.ZodType>(data: T) =>
  z.discriminatedUnion('ok', [
    z.object({ ok: z.literal(true), data }),
    z.object({ ok: z.literal(false), error: ApiErrorSchema }),
  ]);

export const ok = <T>(data: T): Result<T> => ({ ok: true, data });
export const err = (code: ApiErrorCode, message: string, field?: string): Result<never> => ({
  ok: false,
  error: field === undefined ? { code, message } : { code, message, field },
});

/** Turns a failed zod parse into the `validation` error of the first issue. */
export const validationError = (error: z.ZodError): Result<never> => {
  const issue = error.issues[0];
  return err('validation', issue?.message ?? 'Invalid input', issue?.path.join('.') || undefined);
};
