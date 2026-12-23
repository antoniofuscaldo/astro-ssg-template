# Setup del template Astro SSG

## Requisiti

Usare Node.js 26.15.1 da `.nvmrc` e pnpm 12.30.1 da `packageManager` in
`package.json`. I vincoli ammessi sono `>=26.15.1 <27.0.0` per Node e
`>=11.0.0` per pnpm; `.npmrc` abilita `engine-strict`.

## Installazione

Con fnm e la versione pnpm richiesta già disponibili:

```bash
git clone https://github.com/antoniofuscaldo/astro-ssg-template.git
cd astro-ssg-template
fnm install
fnm use
pnpm install --frozen-lockfile
pnpm run dev
```

Con nvm, sostituire i due comandi fnm con `nvm install` e `nvm use`.
Non si presume che Corepack sia incluso nell’installazione Node.

Lo script `dev` usa `portless astro-ssg-template astro dev`. Aprire l’URL
stampato dal comando; non assumere una porta fissa. Per avviare direttamente
Astro senza il proxy locale è disponibile `pnpm exec astro dev`.
Lo script `prepare` configura gli hook Husky durante l’installazione. Vite+
è installato localmente; si può invocare con `pnpm exec vp`.

## Controlli e anteprima

```bash
pnpm run check:all
pnpm run test
pnpm run preview
```

`check:all` esegue TypeScript/Astro, lint Vite+ (Oxlint), ESLint limitato ai
componenti Astro, Stylelint, Markdownlint, formattazione Vite+ e build.
`pnpm run test` usa Vitest fornito da Vite+; i test della build sono eseguiti
anche al termine della build. I comandi `vp dev` e `vp build` sono quelli
built-in per app Vite, non per Astro: usare `pnpm run dev`/`pnpm run build`,
oppure `pnpm exec vp run dev`/`pnpm exec vp run build` per eseguire gli script
Astro tramite il task runner. L’anteprima serve l’output
`dist/` e non applica header HTTP del provider. I controlli delle dipendenze
sono separati: `pnpm run deps:scan`.

## Cloudflare Pages

Il progetto genera file statici in `dist/`. Prima di un rilascio, confrontare
le impostazioni del pannello Cloudflare con il repository:

- Versione Node da `.nvmrc` e versione pnpm da `packageManager`.
- Comando di build: `pnpm run build` genera il sito; `pnpm run check:all`
  esegue anche i controlli. Verificare dove vengono eseguiti prima del deploy.
- Directory di output `dist`, ramo di produzione e rami di anteprima.
- Variabili, domini personalizzati e protezione Cloudflare Access, gestiti
  esternamente al repository.

`public/_headers` contiene un template di header; la build genera
`dist/_headers` con gli hash inline della CSP tramite
`scripts/security-headers.mjs`. Il formato è applicato solo dagli hosting che
lo supportano: per altri provider configurare gli header secondo la relativa
documentazione e verificarli sulle risposte pubblicate. Distribuire l'intera
directory `dist/`. Consultare [SEO](SEO.md) per canonical, sitemap e robots.

La build verifica i metadati, il JSON-LD se presente, gli ID e le risorse locali.
Non sono presenti workflow GitHub Actions. Dependabot propone aggiornamenti
delle dipendenze e non sostituisce le verifiche funzionali. Il repository non
versiona una procedura generale di rilascio: definire e documentare quella
richiesta dal provider scelto.
