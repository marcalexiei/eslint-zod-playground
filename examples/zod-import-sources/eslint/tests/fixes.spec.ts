import path from 'node:path';
import { it } from 'node:test';

import { fix } from './test-utils.ts';

for (const name of ['type-reference']) {
  it(name, async (t) => {
    t.assert.snapshot(await fix(path.join(import.meta.dirname, `../src/rules/${name}.ts`)));
  });
}
