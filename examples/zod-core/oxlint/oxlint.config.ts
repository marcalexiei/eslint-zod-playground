import eslintPluginZodCore from 'eslint-plugin-zod-core';
import { defineConfig } from 'oxlint';

export default defineConfig({
  jsPlugins: ['eslint-plugin-zod-core'],
  categories: {
    correctness: 'off',
  },
  rules: eslintPluginZodCore.configs.recommended.rules,
  overrides: [
    {
      files: ['src/rules-namespace/consistent-schema-output-type-style.ts'],
      rules: {
        'zod-core/consistent-schema-output-type-style': ['error'],
      },
    },
    {
      files: ['src/rules-namespace/prefer-validate.ts'],
      rules: {
        'zod-core/prefer-validate': ['error'],
      },
    },
  ],
});
