import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { ESLint } from 'eslint';
import { getVersion } from 'markdownlint-cli2/markdownlint';
import { readConfig } from 'markdownlint-cli2/markdownlint/promise';
import markdownlintParsers from 'markdownlint-cli2/parsers';
import stylelint from 'stylelint';
import { z } from 'zod';

const directory = dirname(fileURLToPath(import.meta.url));

export const projectRoot = resolve(directory, '../..');

const eslintTargets = [
  'src/pages/__linter_contract__.astro',
  'src/pages/__linter_contract__.astro/client.ts',
];

const packageNames = [
  '@eslint/js',
  '@typescript-eslint/parser',
  'eslint',
  'eslint-config-prettier',
  'eslint-import-resolver-typescript',
  'eslint-plugin-astro',
  'eslint-plugin-import-x',
  'eslint-plugin-jsx-a11y-x',
  'stylelint',
  'stylelint-config-html',
  'stylelint-config-standard',
  'stylelint-config-tailwindcss',
  'typescript-eslint',
  'markdownlint-cli2',
  'vite-plus',
];

const packageMetadataSchema = z
  .object({ name: z.string(), version: z.string() })
  .loose();
const eslintConfigSchema = z.object({
  linterOptions: z.record(z.string(), z.unknown()).optional(),
  plugins: z.record(z.string(), z.unknown()),
  languageOptions: z.object({
    parser: z.object({
      meta: z.object({ name: z.string(), version: z.string().optional() }),
    }),
    parserOptions: z.record(z.string(), z.unknown()).optional(),
    sourceType: z.string(),
    ecmaVersion: z.union([z.number(), z.string()]),
    globals: z.record(z.string(), z.unknown()).optional(),
  }),
  processor: z.unknown().optional(),
  rules: z.record(z.string(), z.unknown()),
});
const stylelintConfigSchema = z.object({
  rules: z.record(z.string(), z.unknown()),
});

/**
 * @typedef {{ id: string, paths: string[], config: unknown }} ConfigProfile
 */

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * @param {unknown} value
 * @returns {unknown}
 */
function normalize(value) {
  if (value instanceof RegExp)
    return { regexp: value.source, flags: value.flags };
  if (Array.isArray(value)) return value.map(normalize);
  if (isRecord(value))
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, item]) => item !== undefined)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, normalize(item)]),
    );
  if (typeof value === 'function')
    return `[Function:${value.name || 'anonymous'}]`;
  return value;
}

/**
 * @param {unknown} value
 * @returns {string}
 */
function serialize(value) {
  return JSON.stringify(normalize(value));
}

/**
 * @param {unknown} error
 * @returns {boolean}
 */
function isMissingFileError(error) {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}

/**
 * @param {string} packageName
 * @returns {Promise<string>}
 */
async function packageVersion(packageName) {
  let current;
  try {
    current = dirname(fileURLToPath(import.meta.resolve(packageName)));
  } catch {
    current = join(projectRoot, 'node_modules', packageName);
  }
  for (;;) {
    try {
      const metadata = packageMetadataSchema.parse(
        /** @type {unknown} */ (
          JSON.parse(await readFile(join(current, 'package.json'), 'utf8'))
        ),
      );
      if (metadata.name === packageName) return metadata.version;
    } catch (error) {
      if (!isMissingFileError(error)) throw error;
    }
    const parent = dirname(current);
    if (parent === current)
      throw new Error(`Impossibile trovare package.json per ${packageName}.`);
    current = parent;
  }
}

/**
 * @param {z.infer<typeof eslintConfigSchema>} source
 */
function normalizeEslintConfig(source) {
  const config = eslintConfigSchema.parse(source);
  const { languageOptions } = config;
  const parserOptions = languageOptions.parserOptions ?? {};
  const processor = config.processor;
  const processorName =
    typeof processor === 'string'
      ? processor
      : (isRecord(processor) &&
          isRecord(processor.meta) &&
          typeof processor.meta.name === 'string' &&
          processor.meta.name) ||
        null;
  return {
    linterOptions: normalize(config.linterOptions),
    plugins: Object.keys(config.plugins).sort(),
    parser: {
      name: languageOptions.parser.meta.name,
      version: languageOptions.parser.meta.version,
    },
    processor: processorName,
    language: {
      sourceType: languageOptions.sourceType,
      ecmaVersion: languageOptions.ecmaVersion,
      globals: normalize(languageOptions.globals ?? {}),
      parserOptions: normalize({
        ...parserOptions,
        tsconfigRootDir: undefined,
      }),
    },
    rules: Object.fromEntries(
      Object.entries(config.rules)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([name, value]) => [name, serialize(value)]),
    ),
  };
}

/**
 * @param {Map<string, ConfigProfile>} profiles
 * @param {Record<string, string>} contexts
 * @param {string} target
 * @param {unknown} config
 */
function addProfile(profiles, contexts, target, config) {
  const key = serialize(config);
  let profile = profiles.get(key);
  if (!profile) {
    profile = {
      id: `profile-${String(profiles.size + 1).padStart(2, '0')}`,
      paths: [],
      config,
    };
    profiles.set(key, profile);
  }
  profile.paths.push(target);
  contexts[target] = profile.id;
}

export async function createConfigSnapshot() {
  const eslint = new ESLint({ cwd: projectRoot });
  /** @type {Record<string, boolean>} */
  const eslintIgnoredPaths = {};
  for (const target of [
    'dist/__linter_contract__.astro',
    'node_modules/__linter_contract__.astro',
    '.astro/__linter_contract__.astro',
    '.github/modernize/.runtime/__linter_contract__.astro',
    'src/pages/__linter_contract__.astro',
  ]) {
    eslintIgnoredPaths[target] = await eslint.isPathIgnored(target);
  }

  const eslintContexts = {};
  /** @type {Map<string, ConfigProfile>} */
  const eslintProfiles = new Map();
  for (const target of eslintTargets) {
    const rawConfig = await eslint.calculateConfigForFile(target);
    if (!rawConfig)
      throw new Error(
        `ESLint non ha prodotto una configurazione per ${target}.`,
      );
    addProfile(
      eslintProfiles,
      eslintContexts,
      target,
      normalizeEslintConfig(eslintConfigSchema.parse(rawConfig)),
    );
  }

  const oxlintOutput = execFileSync(
    'pnpm',
    ['exec', 'vp', 'lint', '--print-config', 'src/utils/seo-paths.ts'],
    { cwd: projectRoot, encoding: 'utf8' },
  );
  const configStart = oxlintOutput.indexOf('{');
  if (configStart === -1)
    throw new Error('Vite+ non ha restituito la configurazione Oxlint.');
  const oxlintConfig = /** @type {unknown} */ (
    JSON.parse(oxlintOutput.slice(configStart))
  );

  /** @type {Record<string, string>} */
  const stylelintContexts = {};
  /** @type {Map<string, ConfigProfile>} */
  const stylelintProfiles = new Map();
  for (const target of [
    'src/styles/__linter_contract__.css',
    'src/components/__linter_contract__.astro',
  ]) {
    const rawConfig = await stylelint.resolveConfig(join(projectRoot, target));
    if (!rawConfig)
      throw new Error(
        `Stylelint non ha prodotto una configurazione per ${target}.`,
      );
    const config = stylelintConfigSchema.parse(rawConfig);
    const resolved = {
      rules: Object.fromEntries(
        Object.entries(config.rules)
          .sort(([left], [right]) => left.localeCompare(right))
          .map(([name, value]) => [name, serialize(value)]),
      ),
    };
    addProfile(stylelintProfiles, stylelintContexts, target, resolved);
  }

  const markdownlintConfig = await readConfig(
    join(projectRoot, '.markdownlint-cli2.jsonc'),
    markdownlintParsers,
    fs,
  );
  /** @type {Record<string, string>} */
  const versions = {};
  for (const name of packageNames) {
    versions[name] = await packageVersion(name);
  }
  const toolchain =
    /** @type {{ nodes: Array<{ id: string, version?: string }> }} */ (
      JSON.parse(
        execFileSync('pnpm', ['exec', 'vp', 'toolchain', '--json'], {
          cwd: projectRoot,
          encoding: 'utf8',
        }),
      )
    );
  for (const tool of ['vite', 'vitest', 'oxlint', 'oxfmt']) {
    const node = toolchain.nodes.find((item) => item.id === tool);
    if (!node?.version)
      throw new Error(
        `La toolchain Vite+ non dichiara la versione di ${tool}.`,
      );
    versions[tool] = node.version;
  }
  versions.markdownlint = getVersion();

  return {
    schemaVersion: 3,
    versions,
    oxlint: normalize(oxlintConfig),
    eslint: {
      ignoredPaths: eslintIgnoredPaths,
      contexts: eslintContexts,
      profiles: Object.fromEntries(
        [...eslintProfiles.values()].map(({ id, paths, config }) => [
          id,
          { paths, ...config },
        ]),
      ),
    },
    stylelint: {
      contexts: stylelintContexts,
      profiles: Object.fromEntries(
        [...stylelintProfiles.values()].map(({ id, paths, config }) => [
          id,
          { paths, ...config },
        ]),
      ),
    },
    markdownlint: normalize(markdownlintConfig),
  };
}

export function snapshotPath() {
  return join(directory, 'config.snapshot.json');
}

/**
 * @param {unknown} snapshot
 * @returns {string}
 */
export function serializeSnapshot(snapshot) {
  return `${JSON.stringify(snapshot, null, 2)}\n`;
}
