import { z as hono } from '@hono/zod-openapi';
import * as z from 'zod';

export const NameSchema = z.string();
export const IdSchema = hono.uuid();
