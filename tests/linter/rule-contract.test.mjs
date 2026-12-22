import assert from 'node:assert/strict';

import { test } from 'vite-plus/test';

import { readRuleTestData } from './data.mjs';

const { contract, fixtures } = await readRuleTestData();

/**
 * @param {'eslint' | 'oxlint' | 'stylelint' | 'markdownlint'} engine
 * @param {{ name: string, expected: string[] }} fixture
 */
function verifyFixtureMapping(engine, fixture) {
  for (const rule of fixture.expected) {
    assert.ok(
      contract.rules[rule]?.[engine],
      `${fixture.name}: manca la mappatura ${rule} per ${engine}.`,
    );
  }
}

test('ogni regola verificata è mappata al suo linter', () => {
  for (const fixture of fixtures.eslint) {
    verifyFixtureMapping('eslint', fixture);
  }
  for (const fixture of fixtures.oxlint) {
    verifyFixtureMapping('oxlint', fixture);
  }
  for (const fixture of fixtures.stylelint) {
    verifyFixtureMapping('stylelint', fixture);
  }
  for (const fixture of fixtures.markdownlint) {
    verifyFixtureMapping('markdownlint', fixture);
  }
  for (const engine of Object.keys(contract.engines)) {
    assert.equal(contract.engines[engine], 'active');
  }
});
