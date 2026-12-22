// @ts-check
import { dirname, resolve as resolvePath } from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { visualizer } from 'rollup-plugin-visualizer';

import securityHeaders from './scripts/security-headers.mjs';
import { defaultLocale, locales } from './src/i18n/config.ts';
import { isIndexablePath } from './src/utils/seo-paths.ts';

const isCloudflarePages = process.env.CF_PAGES === '1';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const siteUrl = 'https://www.example.com';

if (siteUrl.includes('example.com')) {
  console.warn(
    '\x1b[33m[astro.config] ATTENZIONE: la proprietà "site" contiene ancora \'example.com\'.\n' +
      "Aggiornala con l'URL reale del progetto prima del deploy in produzione.\x1b[0m",
  );
}

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  devToolbar: {
    enabled: false,
  },
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      filter: (page) => isIndexablePath(new URL(page).pathname),
    }),
    react(),
    securityHeaders(),
  ],
  vite: {
    plugins: [
      tailwindcss(),
      ...(!isCloudflarePages
        ? [
            visualizer({
              emitFile: true,
              filename: 'stats.html',
            }),
          ]
        : []),
    ],
    resolve: {
      alias: {
        '@': resolvePath(__dirname, 'src'),
      },
    },
  },
});
