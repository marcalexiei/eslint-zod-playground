import { z } from '@hono/zod-openapi';

// `.openapi()` reads `.meta()` by position, so a misplaced one is reported without a fix.
export const UserSchema = z
  .object({
    name: z.string().meta({ description: 'Name' }).openapi({ example: 'John Doe' }),
    role: z.string().meta({ title: 'Role' }).openapi('Role'),
  })
  .openapi('User');
