import { z } from 'zod';

/**
 * Where a match sits in its category. Views write the label ("Quarter-final 3", "Group B") from this with
 * the format engine, so no English label travels through the API.
 */
export const RoundSchema = z.object({
  kind: z.enum(['group', 'quarter_final', 'semi_final', 'final', 'tie']),
  /** 0-based group index for group matches, as in the engines: 0 is Group A. */
  group: z.number().int().min(0).nullable(),
  /** 1-based number inside the round: quarter-final 3, semi-final 1. Null for groups, finals and tie matches. */
  number: z.number().int().min(1).nullable(),
});
export type Round = z.infer<typeof RoundSchema>;
