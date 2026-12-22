import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { stdout } from 'node:process';

import {
  createConfigSnapshot,
  serializeSnapshot,
  snapshotPath,
} from './config-snapshot.mjs';

const snapshot = await createConfigSnapshot();
const file = snapshotPath();
const formatted = execFileSync(
  'pnpm',
  ['exec', 'vp', 'fmt', '--stdin-filepath', file],
  { encoding: 'utf8', input: serializeSnapshot(snapshot) },
);
await writeFile(file, formatted);
stdout.write(`Snapshot dei linter aggiornato: ${snapshotPath()}\n`);
