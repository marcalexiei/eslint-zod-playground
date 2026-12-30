import * as z from '#zod';
import { any } from '#zod';

export const FlagSchema = z.coerce.boolean();
export const AnythingSchema = any();
