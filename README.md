# eslint-plugin-zod-playground

Repository for "e2e" testing of

- [eslint-plugin-zod](https://npmx.dev/package/eslint-plugin-zod).
- [eslint-plugin-zod-mini](https://npmx.dev/package/eslint-plugin-zod-mini).
- [eslint-plugin-zod-core](https://npmx.dev/package/eslint-plugin-zod-core).

## Structure

Each plugin has one package per linter under `examples/<plugin>/`:

- `eslint` owns the fixtures in `src`;
- `oxlint` symlinks `src` to the ESLint one and does not depend on ESLint.

`examples/zod-import-sources/` follows the same layout for the `importSources` setting of `eslint-plugin-zod`:
it lints schemas imported through [`@hono/zod-openapi`](https://github.com/honojs/middleware/tree/main/packages/zod-openapi) and through project re-exports (`#zod` mirrors zod, `#zod-default` exports it as default).
Its Oxlint package also checks that `oxlintrc.json` reads the same settings as `oxlint.config.ts`.
