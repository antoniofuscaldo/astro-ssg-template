import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { test } from 'vite-plus/test';

const astroFile = fileURLToPath(
  new URL('../../src/pages/index.astro', import.meta.url),
);

test('Oxfmt ordina le classi Tailwind nei template Astro', () => {
  const source = [
    '<div class="text-xl text-center items-center flex" />',
    '<div class={"text-xl text-center items-center flex"} />',
    '<div class:list="text-xl text-center items-center flex" />',
    '<div class:list={["text-xl text-center items-center flex"]} />',
    '<div class={condition ? "text-xl text-center items-center flex" : ""} />',
  ].join('\n');
  const formatted = execFileSync(
    'pnpm',
    ['exec', 'vp', 'fmt', '--stdin-filepath', astroFile],
    { encoding: 'utf8', input: source },
  );

  assert.match(formatted, /class="flex items-center text-center text-xl"/);
  assert.match(formatted, /class=\{'flex items-center text-center text-xl'\}/);
  assert.match(formatted, /class:list="flex items-center text-center text-xl"/);
  assert.match(
    formatted,
    /class:list={\['flex items-center text-center text-xl'\]}/,
  );
  assert.match(
    formatted,
    /class=\{condition \? 'flex items-center text-center text-xl' : ''\}/,
  );
});
