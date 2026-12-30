import * as z from 'zod/mini';

z.string().check(z.minLength(5), z.maxLength(2));

const nameSchema = z.string().check(z.minLength(5));
nameSchema.check(z.maxLength(2));
