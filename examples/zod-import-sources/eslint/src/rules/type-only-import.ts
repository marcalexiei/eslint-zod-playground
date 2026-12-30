import type { z } from '@hono/zod-openapi';

import type { UserSchema } from './type-reference.ts';

export type User = z.infer<typeof UserSchema>;
