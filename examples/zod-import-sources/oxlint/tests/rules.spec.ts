import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import { runOxlint } from './test-utils.ts';

const rulesPath = path.join(import.meta.dirname, '../src/rules');

for (const file of fs.readdirSync(rulesPath)) {
  describe(path.parse(file).name, () => {
    const filePath = path.join(rulesPath, file);

    it('oxlint.config.ts', (t) => {
      t.assert.snapshot(runOxlint(filePath).diagnostics);
    });

    it('oxlintrc.json reads the same settings', () => {
      assert.deepEqual(runOxlint(filePath, 'oxlintrc.json'), runOxlint(filePath));
    });
  });
}
