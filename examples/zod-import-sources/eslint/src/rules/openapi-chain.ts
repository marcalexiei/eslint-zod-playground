import { z } from '@hono/zod-openapi';

// `.openapi()` reads `.meta()` differently depending on where it is called,
// so a misplaced `.meta()` is reported without a fix.
export const UserSchema = z
  .object({
    name: z.string().meta({ description: 'Name' }).openapi({ example: 'John Doe' }),
    role: z.string().meta({ title: 'Role' }).openapi('Role'),
  })
  .openapi('User');
