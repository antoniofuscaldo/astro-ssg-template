/**
 * Script di validazione dei file di traduzione i18n.
 *
 * Utilizza Zod per la validazione strutturale e di tipo dei file di traduzione,
 * verifica la coerenza dei placeholder i18next ({{token}}) tra le lingue,
 * controlla l'ordine delle chiavi rispetto alla locale di default (it.json)
 * e verifica che il JSON Schema per l'editor sia aggiornato.
 *
 * Utilizzo: pnpm run i18n:check
 * --fix: riordina le chiavi dei file non conformi e rigenera lo schema JSON
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { z } from 'zod';

import { defaultLocale } from '../src/i18n/config.ts';
import { LocaleFileSchema } from '../src/i18n/schema.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const LOCALES_DIR = join(__dirname, '..', 'src', 'i18n', 'locales');
const SCHEMA_PATH = join(LOCALES_DIR, 'schema.json');
const DEFAULT_LOCALE = defaultLocale;
const FIX_MODE = process.argv.includes('--fix');

type JsonObject = Record<string, unknown>;

/**
 * Legge e analizza un file JSON con gestione degli errori.
 */
function readJson(filePath: string): JsonObject {
  let raw: string;
  try {
    raw = readFileSync(filePath, 'utf-8');
  } catch (err) {
    console.error(
      `✗ Impossibile leggere ${relative(process.cwd(), filePath)}: ${(err as Error).message}`,
    );
    process.exit(1);
  }
  try {
    return JSON.parse(raw) as JsonObject;
  } catch (err) {
    console.error(
      `✗ JSON non valido in ${relative(process.cwd(), filePath)}: ${(err as Error).message}`,
    );
    process.exit(1);
  }
}

/**
 * Estrae ricorsivamente tutte le chiavi in notazione dot-separated.
 * Ignora la chiave $schema.
 */
function extractKeys(obj: JsonObject, prefix = ''): string[] {
  const keys: string[] = [];
  for (const key of Object.keys(obj)) {
    if (!prefix && key === '$schema') continue;
    const fullKey = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      keys.push(...extractKeys(value as JsonObject, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

/**
 * Appiattisce un oggetto di traduzione in una mappa chiave→valore (dot-separated).
 * Ignora la chiave $schema e le chiavi con valori non stringa.
 */
function flattenTranslation(
  obj: JsonObject,
  prefix = '',
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (!prefix && key === '$schema') continue;
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      result[fullKey] = value;
    } else if (
      typeof value === 'object' &&
      value !== null &&
      !Array.isArray(value)
    ) {
      Object.assign(result, flattenTranslation(value as JsonObject, fullKey));
    }
  }
  return result;
}

/**
 * Estrae i placeholder i18next ({{token}}) da una stringa.
 */
function extractInterpolationTokens(value: string): Set<string> {
  const tokens = new Set<string>();
  for (const match of value.matchAll(/\{\{([^}]+)\}\}/g)) {
    if (match[1]) tokens.add(match[1].trim());
  }
  return tokens;
}

/**
 * Riordina ricorsivamente un oggetto in base all'ordine delle chiavi di un riferimento.
 * Preserva $schema come prima chiave.
 */
function reorderByReference(
  obj: JsonObject,
  reference: JsonObject,
): JsonObject {
  const result: JsonObject = {};
  if ('$schema' in obj) {
    result.$schema = obj.$schema;
  }
  for (const key of Object.keys(reference)) {
    if (key === '$schema') continue;
    if (!(key in obj)) continue;
    const refVal = reference[key];
    const objVal = obj[key];
    if (
      typeof refVal === 'object' &&
      refVal !== null &&
      !Array.isArray(refVal) &&
      typeof objVal === 'object' &&
      objVal !== null &&
      !Array.isArray(objVal)
    ) {
      result[key] = reorderByReference(
        objVal as JsonObject,
        refVal as JsonObject,
      );
    } else {
      result[key] = objVal;
    }
  }
  return result;
}

/**
 * Genera il JSON Schema formattato a partire dallo schema Zod (LocaleFileSchema).
 * Il JSON Schema è usato dagli editor per la validazione in tempo reale dei file JSON.
 */
function generateSchemaContent(): string {
  const zodJsonSchema = z.toJSONSchema(LocaleFileSchema);
  const schema = {
    ...zodJsonSchema,
    title: 'File di traduzione i18n',
    description:
      'Schema generato automaticamente da src/i18n/schema.ts. Non modificare manualmente.',
  };
  return execFileSync(
    'pnpm',
    ['exec', 'vp', 'fmt', '--stdin-filepath', SCHEMA_PATH],
    { encoding: 'utf8', input: JSON.stringify(schema, null, 2) },
  );
}

// --- Esecuzione principale ---

const errors: string[] = [];
const warnings: string[] = [];

// Leggi e valida il file di riferimento
const referencePath = join(LOCALES_DIR, `${DEFAULT_LOCALE}.json`);
const reference = readJson(referencePath);
const referenceRelPath = relative(process.cwd(), referencePath);

const referenceValidation = LocaleFileSchema.safeParse(reference);
if (!referenceValidation.success) {
  console.error(
    `✗ ${referenceRelPath}: non conforme allo schema Zod (src/i18n/schema.ts):`,
  );
  for (const issue of referenceValidation.error.issues) {
    const path = issue.path.join('.');
    console.error(`  • ${path ? `"${path}": ` : ''}${issue.message}`);
  }
  process.exit(1);
}

const referenceKeys = extractKeys(reference);
const referenceFlat = flattenTranslation(reference);

// Genera lo schema JSON dal Zod schema e controlla che il file sia allineato.
const generatedSchema = generateSchemaContent();
const schemaRelPath = relative(process.cwd(), SCHEMA_PATH);

if (FIX_MODE) {
  writeFileSync(SCHEMA_PATH, generatedSchema);
  console.log(`✓ Schema JSON rigenerato: ${schemaRelPath}`);
} else {
  let currentSchema: string;
  try {
    currentSchema = readFileSync(SCHEMA_PATH, 'utf-8');
  } catch (err) {
    console.error(
      `✗ Impossibile leggere ${schemaRelPath}: ${(err as Error).message}`,
    );
    process.exit(1);
  }

  if (currentSchema === generatedSchema) {
    console.log(`✓ Schema JSON aggiornato: ${schemaRelPath}`);
  } else {
    errors.push(
      `${schemaRelPath}: schema JSON non aggiornato rispetto a src/i18n/schema.ts. Esegui pnpm run i18n:fix`,
    );
  }
}

// Trova tutti i file di traduzione (escluso schema e riferimento)
const localeFiles = readdirSync(LOCALES_DIR)
  .filter(
    (f) =>
      f.endsWith('.json') &&
      f !== 'schema.json' &&
      f !== `${DEFAULT_LOCALE}.json`,
  )
  .sort();

if (localeFiles.length === 0) {
  warnings.push('Nessun file di traduzione aggiuntivo trovato.');
}

for (const file of localeFiles) {
  const filePath = join(LOCALES_DIR, file);
  const relPath = relative(process.cwd(), filePath);
  const content = readJson(filePath);
  const errorsBeforeFile = errors.length;

  // Validazione strutturale e di tipo con Zod
  const validation = LocaleFileSchema.safeParse(content);
  if (!validation.success) {
    for (const issue of validation.error.issues) {
      const path = issue.path.join('.');
      errors.push(`${relPath}: ${path ? `"${path}": ` : ''}${issue.message}`);
    }
    continue;
  }

  const contentKeys = extractKeys(content);
  const contentFlat = flattenTranslation(content);

  // Verifica chiavi mancanti (dopo Zod, come ridondanza esplicita)
  const missing = referenceKeys.filter((k) => !contentKeys.includes(k));
  for (const key of missing) {
    errors.push(`${relPath}: chiave mancante "${key}"`);
  }

  // Verifica chiavi extra (dopo Zod strict, come ridondanza esplicita)
  const extra = contentKeys.filter((k) => !referenceKeys.includes(k));
  for (const key of extra) {
    errors.push(
      `${relPath}: chiave extra "${key}" (non presente in ${DEFAULT_LOCALE}.json)`,
    );
  }

  // Verifica coerenza placeholder i18next ({{token}})
  for (const [key, refValue] of Object.entries(referenceFlat)) {
    const refTokens = extractInterpolationTokens(refValue);
    if (refTokens.size === 0) continue;

    const localeValue = contentFlat[key];
    if (!localeValue) continue;

    const localeTokens = extractInterpolationTokens(localeValue);

    for (const token of refTokens) {
      if (!localeTokens.has(token)) {
        errors.push(
          `${relPath}: chiave "${key}": placeholder "{{${token}}}" assente (presente in ${DEFAULT_LOCALE}.json)`,
        );
      }
    }
    for (const token of localeTokens) {
      if (!refTokens.has(token)) {
        errors.push(
          `${relPath}: chiave "${key}": placeholder "{{${token}}}" extra (assente in ${DEFAULT_LOCALE}.json)`,
        );
      }
    }
  }

  // Verifica ordine chiavi
  const commonKeys = referenceKeys.filter((k) => contentKeys.includes(k));
  const contentCommon = contentKeys.filter((k) => referenceKeys.includes(k));
  const firstMismatch = commonKeys
    .map((expectedKey, index) => ({
      expectedKey,
      actualKey: contentCommon[index],
    }))
    .find(({ expectedKey, actualKey }) => expectedKey !== actualKey);

  if (firstMismatch) {
    if (FIX_MODE) {
      const reordered = reorderByReference(content, reference);
      writeFileSync(filePath, JSON.stringify(reordered, null, 2) + '\n');
      console.log(`✓ ${relPath}: chiavi riordinate`);
    } else {
      errors.push(
        `${relPath}: ordine chiavi diverso da ${DEFAULT_LOCALE}.json (prima differenza: "${firstMismatch.actualKey ?? '(chiave mancante)'}" invece di "${firstMismatch.expectedKey}"). Usa --fix per correggere`,
      );
    }
    continue;
  }

  if (
    missing.length === 0 &&
    extra.length === 0 &&
    errors.length === errorsBeforeFile
  ) {
    console.log(`✓ ${relPath}: conforme`);
  }
}

// Report finale
if (warnings.length > 0) {
  console.log('\nAvvisi:');
  for (const w of warnings) {
    console.log(`  ⚠ ${w}`);
  }
}

if (errors.length > 0) {
  console.log('\nErrori:');
  for (const e of errors) {
    console.log(`  ✗ ${e}`);
  }
  console.log(`\n${String(errors.length)} errore/i trovato/i.`);
  process.exit(1);
} else {
  console.log('\n✓ Tutti i file di traduzione sono conformi.');
}
