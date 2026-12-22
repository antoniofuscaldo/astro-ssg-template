import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Completa la CSP applicata con gli hash degli script inline generati da Astro.
 * Il template resta in public; dist/_headers viene rigenerato a ogni build.
 * @returns {import('astro').AstroIntegration}
 */
export default function securityHeaders() {
  return {
    name: 'security-headers',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const directory = fileURLToPath(dir);
        const template = await readFile(
          new URL('../public/_headers', import.meta.url),
          'utf8',
        );
        const hashes = new Set();
        const entries = await readdir(directory, {
          recursive: true,
          withFileTypes: true,
        });

        for (const entry of entries) {
          if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
          // stats.html è un report locale, non una pagina del sito da autorizzare.
          if (entry.name === 'stats.html') continue;
          const html = await readFile(
            join(entry.parentPath, entry.name),
            'utf8',
          );
          const scripts = html.matchAll(
            /<script\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/script\s*>/giu,
          );
          for (const [, attributes, source] of scripts) {
            if (/(?:^|\s)src\s*=/iu.test(attributes) || !source.trim())
              continue;
            const digest = createHash('sha256').update(source).digest('base64');
            hashes.add(`'sha256-${digest}'`);
          }
        }

        const directive = "script-src 'self'";
        if (template.split(directive).length !== 2) {
          throw new Error(
            'Impossibile generare la CSP: verifica il template degli header.',
          );
        }
        const headers = template.replace(
          directive,
          `${directive} ${[...hashes].sort().join(' ')}`,
        );
        if (headers.split('\n').some((line) => line.length > 2000)) {
          throw new Error(
            'Una riga di _headers supera il limite di 2000 caratteri di Cloudflare Pages.',
          );
        }

        await writeFile(new URL('_headers', dir), headers);
        logger.info(`CSP generata con ${String(hashes.size)} hash inline.`);
      },
    },
  };
}
