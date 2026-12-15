import { z } from '@hono/zod-openapi';

export const ParamsSchema = z.object({
  id: z.coerce.boolean().openapi({ param: { name: 'id', in: 'path' }, example: true }),
});

export const UserSchema = z
  .object({
    name: z.string().meta({ description: 'Name' }).openapi({ example: 'John Doe' }),
    age: z.number().openapi({ example: 42 }).meta({ description: 'Age' }),
  })
  .openapi('User');
