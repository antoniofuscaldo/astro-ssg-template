import { init as initializeI18next, t as translate } from 'i18next';

import { defaultLocale } from '@/i18n/config';
import en from '@/i18n/locales/en.json';
import it from '@/i18n/locales/it.json';
import { TranslationSchema } from '@/i18n/schema';

import type { Locale } from '@/i18n/config';
import type { Translation } from '@/i18n/schema';
import type { ParseKeys } from 'i18next';

/**
 * Mappa unica locale → dati di traduzione.
 * Tipizzata come Record<Locale, Translation>: TypeScript segnala a compile
 * time se una locale definita in config.ts non è presente in questa mappa.
 * Per aggiungere una nuova lingua è sufficiente aggiungere l'import e
 * la relativa chiave qui; la validazione Zod e i18next vengono aggiornati
 * automaticamente.
 */
const localeModules: Record<Locale, Translation> = { it, en };

for (const [locale, data] of Object.entries(localeModules)) {
  const result = TranslationSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `File di traduzione "${locale}" non conforme allo schema:\n${result.error.message}`,
    );
  }
}

await initializeI18next({
  lng: defaultLocale,
  fallbackLng: defaultLocale,
  interpolation: { escapeValue: false },
  resources: Object.fromEntries(
    Object.entries(localeModules).map(([locale, data]) => [
      locale,
      { translation: data },
    ]),
  ),
});

/**
 * Restituisce la stringa tradotta per la chiave e la lingua indicate.
 * Le chiavi sono tipizzate in base allo schema Zod della locale di default.
 */
export function t(locale: Locale, key: ParseKeys): string {
  return translate(key, { lng: locale });
}
