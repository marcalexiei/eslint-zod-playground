import { z } from 'zod';

// `@hono/zod-openapi` provides `z`, so this import is offered a switch to it.
export const NameSchema = z.string();
