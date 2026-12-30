import { z } from '@hono/zod-openapi';

// `consistent-import` reports only Zod's own sources, so this named import is left alone.
export const NameSchema = z.string();
