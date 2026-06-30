import { z } from 'zod';

export const relaySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255),
  description: z.string().optional(),
  targetUrl: z.string().url('Invalid URL'),
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).default('POST'),
  headers: z.record(z.string()).optional(),
  timeout: z.number().min(1000).default(5000),
  retries: z.number().min(0).default(3),
  enabled: z.boolean().default(true),
});

export type RelayInput = z.infer<typeof relaySchema>;
