// @ts-check
import eslint from '@eslint/js';
import eslintPluginZod from 'eslint-plugin-zod';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ['eslint.config.js'],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    settings: {
      zod: {
        importSources: [
          '#zod',
          { source: '#zod-default', export: 'default' },
          { source: '@hono/zod-openapi', export: 'z' },
        ],
      },
    },
  },
  {
    ...eslintPluginZod.configs.recommended,
    files: ['src/**'],
  },
  {
    files: ['src/rules/type-reference.ts', 'src/rules/type-only-import.ts'],
    rules: {
      'zod/consistent-schema-output-type-style': ['error'],
    },
  },
  {
    files: ['src/rules/openapi-chain.ts'],
    rules: {
      'zod/prefer-meta-last': ['error'],
    },
  },
  {
    files: [
      'src/rules/consistent-import-source.ts',
      'src/rules/consistent-import-source-default.ts',
      'src/rules/consistent-import-source-named.ts',
    ],
    rules: {
      'zod/consistent-import-source': ['error', { sources: ['#zod-default', '@hono/zod-openapi'] }],
      // Would also report these zod imports; Oxlint enables it for `consistent-import.ts` only.
      'zod/consistent-import': 'off',
    },
  },
);
