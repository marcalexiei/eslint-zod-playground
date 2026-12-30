import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import { runOxlint } from './test-utils.ts';

const rulesPath = path.join(import.meta.dirname, '../src/rules');

const tsConfig = runOxlint(rulesPath);
const jsonConfig = runOxlint(rulesPath, 'oxlintrc.json');

it('both configs exit with the same code', () => {
  assert.equal(jsonConfig.code, tsConfig.code);
});

for (const file of fs.readdirSync(rulesPath)) {
  describe(path.parse(file).name, () => {
    // Oxlint reports files in no fixed order, so compare them one by one.
    const ofFile = ({ filename }: { filename: string }) => path.basename(filename) === file;
    const diagnostics = tsConfig.diagnostics.filter(ofFile);

    it('oxlint.config.ts', (t) => {
      t.assert.snapshot(diagnostics);
    });

    it('oxlintrc.json reads the same settings', () => {
      assert.deepEqual(jsonConfig.diagnostics.filter(ofFile), diagnostics);
    });
  });
}
