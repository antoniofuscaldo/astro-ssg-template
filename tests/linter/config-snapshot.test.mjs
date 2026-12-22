import assert from 'node:assert/strict';

import { test } from 'vite-plus/test';

import { createConfigSnapshot, snapshotPath } from './config-snapshot.mjs';
import { readConfigSnapshot } from './data.mjs';

test('le configurazioni risolte dei linter rispettano la baseline', async () => {
  const expected = await readConfigSnapshot(snapshotPath());
  const actual = await createConfigSnapshot();

  assert.deepEqual(
    actual,
    expected,
    'La configurazione effettiva dei linter è cambiata. Rivedi il diff prima di aggiornare la baseline con pnpm run test:linter:update-snapshots.',
  );
});
