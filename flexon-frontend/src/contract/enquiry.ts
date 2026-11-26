import { z } from 'zod';

import { EmailSchema, InstantSchema, PhoneSchema } from './common';
import { EnquiryIdSchema } from './ids';

/** L-01: Builds, Events and Venues each take enquiries; Play has none. */
export const EnquiryPillarSchema = z.enum(['builds', 'events', 'venues']);

export const CreateEnquiryInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  mobile: PhoneSchema,
  email: EmailSchema,
  message: z.string().trim().min(10).max(2000),
  pillar: EnquiryPillarSchema,
});
export type CreateEnquiryInput = z.infer<typeof CreateEnquiryInputSchema>;

export const EnquirySchema = CreateEnquiryInputSchema.extend({ id: EnquiryIdSchema, createdAt: InstantSchema });
export type Enquiry = z.infer<typeof EnquirySchema>;

export const EnquiryFilterSchema = z.object({ pillar: EnquiryPillarSchema.optional() });
