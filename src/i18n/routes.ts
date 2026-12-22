import { defaultLocale } from '@/i18n/config';

import type { Locale } from '@/i18n/config';

/**
 * Mappa degli slug localizzati.
 * Chiave: slug in lingua default (it), Valore: mappa locale → slug tradotto.
 *
 * Esempio:
 *   'pagina-esempio': { en: 'sample-page' }
 *
 * La lingua default non va inserita nella mappa: lo slug è già in italiano.
 */
const slugMap: Record<string, Partial<Record<Locale, string>>> = {
  // 'pagina-esempio': { en: 'sample-page' },
};

/**
 * Dato uno slug nella lingua default, restituisce lo slug tradotto
 * per la lingua indicata.
 */
export function getLocalizedSlug(slug: string, locale: Locale): string {
  const normalizedSlug = slug.trim().replace(/^\/+|\/+$/g, '');

  if (locale === defaultLocale) return normalizedSlug;
  return slugMap[normalizedSlug]?.[locale] ?? normalizedSlug;
}

/**
 * Dato il path della pagina in lingua default, restituisce il path
 * localizzato completo. Il path può includere slash iniziali/finali: vengono
 * normalizzati prima di generare l'URL.
 *
 * Esempi:
 *   getLocalizedPath('', 'it')              → '/'
 *   getLocalizedPath('', 'en')              → '/en/'
 *   getLocalizedPath('/pagina-esempio/', 'it') → '/pagina-esempio/'
 *   getLocalizedPath('pagina-esempio', 'en')   → '/en/pagina-esempio/'
 *   getLocalizedPath('blog/novita', 'en')   → '/en/blog/novita/'
 *
 * Se slugMap contiene { 'pagina-esempio': { en: 'sample-page' } },
 * getLocalizedPath('pagina-esempio', 'en') restituisce '/en/sample-page/'.
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  const localizedPathSegments = path
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean)
    .map((segment) => getLocalizedSlug(segment, locale));

  const segments = [
    locale === defaultLocale ? '' : locale,
    ...localizedPathSegments,
  ]
    .filter(Boolean)
    .join('/');

  return `/${segments}${segments ? '/' : ''}`;
}
