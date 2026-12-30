import { spawnSync } from 'node:child_process';

interface Diagnostic {
  filename: string;
  message: string;
  code: string;
  severity: string;
  labels: Array<{ span: { line: number } }>;
}

/** Runs Oxlint on a file or folder; `config` picks a config file instead of the discovered `oxlint.config.ts`. */
export function runOxlint(targetPath: string, config?: string) {
  const args = ['oxlint', '--format=json', ...(config ? ['-c', config] : []), targetPath];
  const { status, stdout, stderr } = spawnSync('pnpm', args, { encoding: 'utf8' });
  if (!stdout.startsWith('{')) {
    throw new Error(`oxlint did not report JSON:\n${stdout}${stderr}`);
  }
  const { diagnostics } = JSON.parse(stdout) as { diagnostics: Array<Diagnostic> };

  return {
    code: status,
    diagnostics: diagnostics.map(({ filename, labels, message, code, severity }) => ({
      filename,
      line: labels[0]?.span.line,
      message,
      code,
      severity,
    })),
  };
}
