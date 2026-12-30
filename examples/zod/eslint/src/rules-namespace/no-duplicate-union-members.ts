import * as z from 'zod';

z.union([z.string().trim(), z.number(), z.string().trim()]);

z.enum(['admin', 'user', 'admin']);

z.literal(['admin', 'user', 'admin']);

const catSchema = z.strictObject({ type: z.literal('cat') });
const dogSchema = z.strictObject({ type: z.literal('dog') });
z.discriminatedUnion('type', [catSchema, dogSchema, catSchema]);

// should not error
z.union([z.string().trim(), z.string().trim().min(1)]);
