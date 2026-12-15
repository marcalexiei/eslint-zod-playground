import { createRoute, z } from '@hono/zod-openapi';

export const FlagSchema = z.coerce.boolean();
export const AnythingSchema = z.any();

// Not zod: the module's other exports are left alone.
export const route = createRoute({ method: 'get', path: '/', responses: {} });
