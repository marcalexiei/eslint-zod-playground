import { defineConfig } from 'oxlint';

export default defineConfig({
  jsPlugins: ['eslint-plugin-zod'],
  categories: {
    correctness: 'off',
  },
  settings: {
    zod: {
      importSources: [
        '#zod',
        { source: '#zod-default', export: 'default' },
        { source: '@hono/zod-openapi', export: 'z' },
      ],
    },
  },
  rules: {
    'zod/no-any-schema': 'error',
    'zod/no-coerce-boolean': 'error',
  },
  overrides: [
    {
      files: ['src/rules/consistent-import.ts'],
      rules: {
        'zod/consistent-import': 'error',
      },
    },
    {
      files: ['src/rules/consistent-import-source.ts'],
      rules: {
        'zod/consistent-import-source': ['error', { sources: ['@hono/zod-openapi'] }],
      },
    },
  ],
});
