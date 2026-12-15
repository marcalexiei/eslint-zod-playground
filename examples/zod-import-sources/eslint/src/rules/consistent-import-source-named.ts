import { z } from 'zod';

// `@hono/zod-openapi` provides `z`, so this import is offered a switch to it.
// `consistent-import` leaves the configured source alone once switched.
export const NameSchema = z.string();
