import path from 'node:path';
import { it } from 'node:test';

import { fix } from './test-utils.ts';

it('openapi-chain', async (t) => {
  t.assert.snapshot(await fix(path.join(import.meta.dirname, '../src/rules/openapi-chain.ts')));
});
