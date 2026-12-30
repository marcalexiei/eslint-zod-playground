import { z } from '@hono/zod-openapi';

export const UserSchema = z.object({ id: z.uuid() });

export type User = z.infer<typeof UserSchema>;
