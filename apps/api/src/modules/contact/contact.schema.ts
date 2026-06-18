import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short').max(80),
  email: z.string().trim().email('Enter a valid email').max(120),
  message: z.string().trim().min(10, 'Message is too short').max(2000),
  // Honeypot: real users never fill this; bots do. Must stay empty.
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
