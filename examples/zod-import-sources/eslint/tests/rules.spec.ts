import fs from 'node:fs';
import path from 'node:path';
import { it } from 'node:test';

import { lint } from './test-utils.ts';

const rulesPath = path.join(import.meta.dirname, '../src/rules');

for (const file of fs.readdirSync(rulesPath)) {
  it(path.parse(file).name, async (t) => {
    t.assert.snapshot(await lint(path.join(rulesPath, file)));
  });
}
