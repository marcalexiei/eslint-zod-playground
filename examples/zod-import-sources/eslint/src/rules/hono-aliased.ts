import { z as zod } from '@hono/zod-openapi';

export const FlagSchema = zod.coerce.boolean().openapi({ example: true });
