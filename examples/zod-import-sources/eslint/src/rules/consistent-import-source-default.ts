import z from 'zod';

// `#zod-default` provides zod's namespace as its default export, so this import is offered a switch to it.
export const NameSchema = z.string();
