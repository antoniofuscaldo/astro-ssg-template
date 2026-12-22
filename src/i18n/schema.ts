import { z } from 'zod';

/**
 * Stringa di traduzione non vuota.
 * Tutti i valori nei file di traduzione devono essere stringhe non vuote.
 */
const translationValue = z
  .string()
  .min(1, 'Il valore di traduzione non può essere vuoto');

/**
 * Schema Zod per i file di traduzione i18n.
 *
 * Fonte unica di verità per la struttura, i tipi TypeScript e la validazione.
 * Aggiornare questo schema quando si aggiungono o rimuovono chiavi di traduzione.
 *
 * Nota: la radice è in modalità strip (le chiavi sconosciute come $schema
 * vengono ignorate silenziosamente). Gli oggetti annidati sono strict
 * (le chiavi sconosciute causano errori di validazione).
 */
export const TranslationSchema = z.object({
  site: z
    .object({
      title: translationValue,
      description: translationValue,
      socialImageAlt: translationValue,
    })
    .strict(),
  index: z
    .object({
      heading: translationValue,
    })
    .strict(),
  error404: z
    .object({
      title: translationValue,
      heading: translationValue,
      description: translationValue,
      backHome: translationValue,
    })
    .strict(),
});

/**
 * Schema Zod per la validazione dei file JSON di traduzione.
 *
 * Estende TranslationSchema includendo la chiave $schema (obbligatoria
 * per la validazione in editor). Usato dallo script check-i18n.ts per
 * la validazione strict e la generazione del JSON Schema.
 */
export const LocaleFileSchema = TranslationSchema.extend({
  $schema: z.string(),
}).strict();

/**
 * Tipo TypeScript inferito dallo schema Zod.
 * Fonte unica di verità per i tipi delle traduzioni.
 */
export type Translation = z.infer<typeof TranslationSchema>;
