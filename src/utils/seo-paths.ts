/** Percorsi normalizzati come l'output statico a cartelle di Astro. */
export function getPagePath(path: string): string {
  const slug = (path.split(/[?#]/u)[0] ?? '').replace(/^\/+|\/+$/gu, '');
  return slug ? `/${slug}/` : '/';
}

/** Elenco condiviso dal layout e dalla sitemap per le pagine tecniche. */
export const excludedSeoPaths = new Set(['/404/', '/404.html/']);

export function isIndexablePath(path: string): boolean {
  return !excludedSeoPaths.has(getPagePath(path));
}
