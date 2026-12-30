import * as z from 'zod/mini';

z.union([z.string(), z.number(), z.string()]);

z.enum(['admin', 'user', 'admin']);

z.literal(['admin', 'user', 'admin']);

const catSchema = z.strictObject({ type: z.literal('cat') });
const dogSchema = z.strictObject({ type: z.literal('dog') });
z.discriminatedUnion('type', [catSchema, dogSchema, catSchema]);

// should not error
z.union([z.string(), z.string().check(z.minLength(1))]);
