import * as z from 'zod/mini';

z.string().check(z.trim(), z.minLength(1), z.trim());

// should not error: each brand adds to the output type
z.string().brand<'Foo'>().brand<'Bar'>();
