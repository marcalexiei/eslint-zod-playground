import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import { runOxlint } from './test-utils.ts';

const srcPath = path.join(import.meta.dirname, '../src');

const { code, diagnostics } = runOxlint(srcPath);

it('exits with an error', () => {
  assert.equal(code, 1);
});

for (const folder of fs.readdirSync(srcPath).filter((name) => name.startsWith('rules-'))) {
  describe(folder, () => {
    for (const file of fs.readdirSync(path.join(srcPath, folder))) {
      it(path.parse(file).name, (t) => {
        // Oxlint reports files in no fixed order, so check them one by one.
        const fileDiagnostics = diagnostics.filter(
          ({ filename }) => filename === path.posix.join('src', folder, file),
        );

        assert.notEqual(fileDiagnostics.length, 0);
        t.assert.snapshot(fileDiagnostics);
      });
    }
  });
}
