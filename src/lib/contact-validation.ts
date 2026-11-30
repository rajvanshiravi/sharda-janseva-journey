import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9() .-]{7,20}$/),
  email: z.string().trim().max(254).email().or(z.literal("")),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(2).max(3000),
  website: z.string().max(0),
});

export type EnquiryFields = z.infer<typeof enquirySchema>;
