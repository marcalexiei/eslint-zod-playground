import * as z from 'zod';

// `@hono/zod-openapi` provides only `z`, so a namespace import is not offered a switch to it.
export const NameSchema = z.string();
