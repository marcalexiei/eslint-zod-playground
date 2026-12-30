import * as z from 'zod';

z.string().trim().min(5).max(2);

const nameSchema = z.string().trim().min(5);
nameSchema.max(2);
