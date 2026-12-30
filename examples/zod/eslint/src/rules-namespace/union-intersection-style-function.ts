import * as z from 'zod';

z.string().trim().or(z.number());

z.looseObject({ id: z.uuid() }).and(z.looseObject({ name: z.string().trim() }));

// should not error
z.union([z.string().trim(), z.number()]);
