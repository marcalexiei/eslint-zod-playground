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
      files: ['src/rules/type-reference.ts', 'src/rules/type-only-import.ts'],
      rules: {
        'zod/consistent-schema-output-type-style': 'error',
      },
    },
    {
      files: ['src/rules/openapi-chain.ts'],
      rules: {
        'zod/prefer-meta-last': 'error',
      },
    },
    {
      files: [
        'src/rules/consistent-import-source.ts',
        'src/rules/consistent-import-source-default.ts',
        'src/rules/consistent-import-source-named.ts',
      ],
      rules: {
        'zod/consistent-import-source': [
          'error',
          { sources: ['#zod-default', '@hono/zod-openapi'] },
        ],
      },
    },
  ],
});
