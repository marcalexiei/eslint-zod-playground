import { z } from '@hono/zod-openapi';

export const ParamsSchema = z.object({
  id: z
    .string()
    .min(3)
    .openapi({ param: { name: 'id', in: 'path' }, example: '1212121' }),
});

// `.openapi()` reads `.meta()` differently depending on where it is called,
// so a misplaced `.meta()` is reported without a fix.
export const UserSchema = z
  .object({
    name: z.string().meta({ description: 'Name' }).openapi({ example: 'John Doe' }),
    age: z.number().openapi({ example: 42 }).meta({ description: 'Age' }),
    role: z.string().meta({ title: 'Role' }).openapi('Role'),
  })
  .openapi('User');
