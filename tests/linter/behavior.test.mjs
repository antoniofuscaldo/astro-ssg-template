import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ESLint } from 'eslint';
import { lint, readConfig } from 'markdownlint-cli2/markdownlint/promise';
import markdownlintParsers from 'markdownlint-cli2/parsers';
import stylelint from 'stylelint';
import { test } from 'vite-plus/test';
import { z } from 'zod';

import { projectRoot } from './config-snapshot.mjs';
import { readRuleTestData } from './data.mjs';

const { contract, fixtures } = await readRuleTestData();
const oxlintResultSchema = z.object({
  diagnostics: z.array(
    z.object({
      code: z.string().optional(),
      severity: z.string(),
      message: z.string(),
    }),
  ),
});

/**
 * @param {'eslint' | 'oxlint' | 'stylelint' | 'markdownlint'} engine
 * @param {string[]} expected
 * @returns {string[]}
 */
function expectedEngineRules(engine, expected) {
  return expected
    .map((semanticRule) => {
      const rule = contract.rules[semanticRule]?.[engine];
      assert.ok(rule, `Manca la mappatura ${semanticRule} per ${engine}.`);
      return rule;
    })
    .sort();
}

/**
 * @param {string} file
 * @returns {Promise<{ diagnostics: Array<{ code?: string, severity: string, message: string }> }>}
 */
function runOxlint(file) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      join(projectRoot, 'node_modules', '.bin', 'vp'),
      ['lint', '--format', 'json', '--deny-warnings', file],
      { cwd: projectRoot },
    );
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      stdout = stdout.concat(String(chunk));
    });
    child.stderr.on('data', (chunk) => {
      stderr = stderr.concat(String(chunk));
    });
    child.on('error', (error) => {
      reject(error instanceof Error ? error : new Error(String(error)));
    });
    child.on('close', (code) => {
      if (code !== 0 && code !== 1) {
        reject(
          new Error(`Oxlint è terminato con codice ${String(code)}: ${stderr}`),
        );
        return;
      }
      try {
        const jsonStart = stdout.indexOf('{');
        if (jsonStart === -1)
          throw new Error('Oxlint non ha restituito un risultato JSON.');
        resolve(
          oxlintResultSchema.parse(
            /** @type {unknown} */ (JSON.parse(stdout.slice(jsonStart))),
          ),
        );
      } catch (error) {
        reject(error instanceof Error ? error : new Error(String(error)));
      }
    });
  });
}

test('ESLint mantiene i controlli Astro coperti dalle fixture', async () => {
  const temporaryDirectory = await mkdtemp(
    join(projectRoot, 'src', 'linter-contract-'),
  );
  try {
    const files = [];
    for (const [index, fixture] of fixtures.eslint.entries()) {
      const file = join(
        temporaryDirectory,
        `fixture-${String(index)}${fixture.extension}`,
      );
      await writeFile(file, fixture.source);
      files.push(file);
    }
    const eslint = new ESLint({ cwd: projectRoot });
    for (const [index, fixture] of fixtures.eslint.entries()) {
      const file = files[index];
      assert.ok(file);
      const [result] = await eslint.lintFiles([file]);
      assert.ok(result, `${fixture.name}: ESLint non ha prodotto risultati.`);
      assert.deepEqual(
        result.messages
          .filter((message) => message.severity > 0)
          .map((message) => message.ruleId ?? `<parser>: ${message.message}`)
          .sort(),
        expectedEngineRules('eslint', fixture.expected),
        fixture.name,
      );
    }
  } finally {
    await rm(temporaryDirectory, { recursive: true, force: true });
  }
});

test('Oxlint mantiene i comportamenti coperti dalle fixture', async () => {
  const temporaryDirectory = await mkdtemp(
    join(projectRoot, 'src', 'linter-contract-'),
  );
  try {
    for (const [index, fixture] of fixtures.oxlint.entries()) {
      const file = join(
        temporaryDirectory,
        `fixture-${String(index)}${fixture.extension}`,
      );
      await writeFile(file, fixture.source);
      const result = await runOxlint(file);
      assert.deepEqual(
        result.diagnostics
          .filter((diagnostic) => diagnostic.severity === 'error')
          .map(
            (diagnostic) =>
              diagnostic.code ?? `<parser>: ${diagnostic.message}`,
          )
          .sort(),
        expectedEngineRules('oxlint', fixture.expected),
        fixture.name,
      );
    }
  } finally {
    await rm(temporaryDirectory, { recursive: true, force: true });
  }
});

test('Stylelint mantiene i comportamenti coperti dalle fixture', async () => {
  for (const fixture of fixtures.stylelint) {
    const file = join(
      projectRoot,
      'tests',
      'linter',
      'fixtures',
      `fixture${fixture.extension}`,
    );
    const result = await stylelint.lint({
      code: fixture.source,
      codeFilename: file,
    });
    assert.deepEqual(
      (result.results[0]?.warnings ?? []).map((warning) => warning.rule).sort(),
      expectedEngineRules('stylelint', fixture.expected),
      fixture.name,
    );
  }
});

test('markdownlint mantiene i comportamenti coperti dalle fixture', async () => {
  const options = await readConfig(
    join(projectRoot, '.markdownlint-cli2.jsonc'),
    markdownlintParsers,
  );
  for (const [index, fixture] of fixtures.markdownlint.entries()) {
    const filename = `fixture-${String(index)}.md`;
    const result = await lint({
      strings: { [filename]: fixture.source },
      config: options.config,
    });
    assert.deepEqual(
      (result[filename] ?? []).map((error) => error.ruleNames[0]).sort(),
      expectedEngineRules('markdownlint', fixture.expected),
      fixture.name,
    );
  }
});
