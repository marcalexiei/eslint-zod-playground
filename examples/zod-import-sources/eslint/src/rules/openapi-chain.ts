import { z } from '@hono/zod-openapi';

export const ParamsSchema = z.object({
  id: z.coerce.boolean().openapi({ param: { name: 'id', in: 'path' }, example: true }),
});

export const UserSchema = z
  .object({
    name: z.string().meta({ description: 'Name' }).openapi({ example: 'John Doe' }),
    age: z.number().openapi({ example: 42 }).meta({ description: 'Age' }),
    // Both write `example`, so moving `.meta()` would change which one wins: no fix.
    email: z
      .string()
      .meta({ example: 'meta@example.com' })
      .openapi({ example: 'openapi@example.com' }),
    // A name registers a component, which a later `.meta()` would wrap: no fix.
    role: z.string().meta({ title: 'Role' }).openapi('Role'),
  })
  .openapi('User');
