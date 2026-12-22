import { readFile } from 'node:fs/promises';

import { z } from 'zod';

const engineStatusSchema = z.enum(['active', 'not-configured']);
const ruleMappingSchema = z.object({
  eslint: z.string().optional(),
  oxlint: z.string().nullable().optional(),
  stylelint: z.string().optional(),
  markdownlint: z.string().optional(),
});
const ruleContractSchema = z.object({
  schemaVersion: z.literal(1),
  engines: z.object({
    eslint: engineStatusSchema,
    oxlint: engineStatusSchema,
    stylelint: engineStatusSchema,
    markdownlint: engineStatusSchema,
  }),
  rules: z.record(z.string(), ruleMappingSchema),
});
const eslintFixtureSchema = z.object({
  name: z.string(),
  extension: z.string(),
  source: z.string(),
  expected: z.array(z.string()),
});
const markdownFixtureSchema = z.object({
  name: z.string(),
  source: z.string(),
  expected: z.array(z.string()),
});
const fixtureSchema = z.object({
  eslint: z.array(eslintFixtureSchema),
  oxlint: z.array(eslintFixtureSchema),
  stylelint: z.array(eslintFixtureSchema),
  markdownlint: z.array(markdownFixtureSchema),
});
const snapshotSchema = z.object({
  schemaVersion: z.literal(3),
  versions: z.record(z.string(), z.string()),
  oxlint: z.unknown(),
  eslint: z.object({
    ignoredPaths: z.record(z.string(), z.boolean()),
    contexts: z.record(z.string(), z.string()),
    profiles: z.record(z.string(), z.unknown()),
  }),
  stylelint: z.object({
    contexts: z.record(z.string(), z.string()),
    profiles: z.record(z.string(), z.unknown()),
  }),
  markdownlint: z.unknown(),
});

/**
 * @param {string} text
 * @returns {unknown}
 */
function parseJson(text) {
  return /** @type {unknown} */ (JSON.parse(text));
}

/**
 * @returns {Promise<{
 *   contract: z.infer<typeof ruleContractSchema>,
 *   fixtures: z.infer<typeof fixtureSchema>
 * }>}
 */
export async function readRuleTestData() {
  const [contractText, fixtureText] = await Promise.all([
    readFile(new URL('./rule-contract.json', import.meta.url), 'utf8'),
    readFile(new URL('./fixtures/rule-cases.json', import.meta.url), 'utf8'),
  ]);
  return {
    contract: ruleContractSchema.parse(parseJson(contractText)),
    fixtures: fixtureSchema.parse(parseJson(fixtureText)),
  };
}

/**
 * @param {string} file
 */
export async function readConfigSnapshot(file) {
  return snapshotSchema.parse(parseJson(await readFile(file, 'utf8')));
}
