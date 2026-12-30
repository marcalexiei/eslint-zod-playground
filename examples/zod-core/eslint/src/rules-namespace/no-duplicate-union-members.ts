import * as core from 'zod/v4/core';

core._enum(core.$ZodEnum, ['admin', 'user', 'admin']);

core._literal(core.$ZodLiteral, ['admin', 'user', 'admin']);

// should not error
core._enum(core.$ZodEnum, ['admin', 'user']);
