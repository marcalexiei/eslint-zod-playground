import { ESLint } from 'eslint';

const eslint = new ESLint();
const fixer = new ESLint({ fix: true });

export async function lint(filePath: string) {
  const [result] = await eslint.lintFiles([filePath]);

  return result?.messages.map(({ ruleId, line, message }) => ({ ruleId, line, message })) ?? [];
}

export async function fix(filePath: string) {
  const [result] = await fixer.lintFiles([filePath]);

  return result?.output ?? null;
}
