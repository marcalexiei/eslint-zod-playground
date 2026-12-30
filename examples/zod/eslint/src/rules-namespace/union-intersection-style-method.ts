import * as z from 'zod';

z.union([z.string().trim(), z.number()]);

z.intersection(z.looseObject({ id: z.uuid() }), z.looseObject({ name: z.string().trim() }));

// should not error: `.or()` takes a single schema
z.union([z.string().trim(), z.number(), z.boolean()]);
