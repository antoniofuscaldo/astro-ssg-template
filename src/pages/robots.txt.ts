import type { APIRoute } from 'astro';

/**
 * Genera il file robots.txt a build time.
 * L'URL della sitemap è ricavato automaticamente da `Astro.site`
 * (impostato in astro.config.mjs).
 */
export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error(
      'Astro.site non è configurato. Imposta la proprietà "site" in astro.config.mjs.',
    );
  }

  const sitemapUrl = new URL('sitemap-index.xml', site).href;

  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
