# Stack tecnologico

Elenco delle tecnologie usate nel progetto: link alla
documentazione ufficiale e breve descrizione del loro utilizzo.

- **[Astro](https://astro.build)** — Framework per siti statici (SSG). È la base del progetto: gestisce il routing file-based, il rendering statico delle pagine e le integrazioni usate in build e anteprima.
- **[@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)** — Integrazione per la generazione automatica della sitemap.
- **[Astro Check](https://www.npmjs.com/package/@astrojs/check)** — Integrazione/strumento per controlli statici specifici di Astro (usato in `pnpm run check` per verifiche di tipo e qualità specifiche di Astro).
- **[Vite+](https://viteplus.dev/)** — Toolchain locale e CLI `vp`; fornisce Vite, Vitest, Oxlint e Oxfmt. Le configurazioni Oxlint/Oxfmt e i test sono integrati in Vite+, mentre Astro mantiene i propri comandi di sviluppo e build.
- **[Astro SEO](https://github.com/jonasmerlin/astro-seo)** — Componente che centralizza la gestione dei meta tag, Open Graph, Twitter Card, canonical; viene usato da `src/layouts/Layout.astro` per generare i meta comuni delle pagine.
- **[Commitlint](https://commitlint.js.org)** — Strumento per validare i messaggi di commit secondo le Conventional Commits; il progetto usa `@commitlint/cli` + `@commitlint/config-conventional` tramite l'hook `commit-msg`.
- **[esbuild](https://esbuild.github.io)** — Bundler/transpiler usato dalla toolchain; dichiarato come dipendenza diretta per rendere esplicito il requisito.
- **[Oxlint](https://oxc.rs/docs/guide/usage/linter/)** — Linter Vite+ per JavaScript e TypeScript, con regole type-aware e plugin configurati in `vite.config.ts`.
- **[ESLint](https://eslint.org)** — Mantenuto solo per i componenti Astro, poiché Oxlint non supporta il parser/processor Astro. Usa `eslint-plugin-astro`, `eslint-plugin-jsx-a11y-x`, `typescript-eslint`, `eslint-plugin-import-x` e `eslint-config-prettier`; i dettagli sono in [Oxlint e copertura Astro](OXLINT.md).
- **[Husky](https://typicode.github.io/husky)** — Gestore di Git hooks; viene invocato alla preparazione del repository per attivare hook come `pre-commit` e `commit-msg` che eseguono controlli di qualità.
- **[lint-staged](https://github.com/okonet/lint-staged)** — Esegue i linter/formatter solo sui file staged, integrato con Husky per velocizzare i controlli in fase di commit.
- **[markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2)** — Linter per file Markdown; usato negli script di lint per verificare la qualità dei `.md` del repository.
- **[Node.js](https://nodejs.org)** — Runtime JavaScript richiesto dal progetto; la versione target è definita in `.nvmrc` (26.15.1; intervallo ammesso `>=26.15.1 <27.0.0`).
- **[@types/node](https://www.npmjs.com/package/@types/node)** — Definizioni
  TypeScript per Node.js della linea 26, coerenti con il runtime richiesto.
- **[pnpm](https://pnpm.io)** — Package manager usato nel progetto, richiesto
  dal controllo locale `scripts/enforce-pnpm.mjs` e specificato in
  `packageManager`.
- **[Oxfmt](https://oxc.rs/docs/guide/usage/formatter/)** — Formatter Vite+ del codice; supporta Astro e integra l'ordinamento delle classi Tailwind.
- **[rimraf](https://github.com/isaacs/rimraf)** — Utilità cross-platform per rimuovere directory e file (usata negli script `clean:*` come `clean:astro`, `clean:dist`).
- **[Stylelint](https://stylelint.io)** — Linter per CSS usato per verificare la qualità delle regole CSS e delle classi Tailwind nel codice; invocato dagli script `lint:check:css`/`lint:fix:css`.
- **[stylelint-config-html](https://github.com/ota-meshi/stylelint-config-html)** — Configurazione predisposta per Astro; gli script analizzano CSS esterno e blocchi `<style>` dei componenti Astro.
- **[stylelint-config-standard](https://github.com/stylelint/stylelint-config-standard)** — Configurazione base per Stylelint utilizzata come punto di partenza delle regole CSS.
- **[stylelint-config-tailwindcss](https://github.com/tailwindlabs/stylelint-config-tailwindcss)** — Configurazione Stylelint ottimizzata per progetti che usano Tailwind CSS.
- **[Tailwind CSS](https://tailwindcss.com)** — Framework CSS utility-first usato per lo styling; le classi sono usate nelle componenti e importate in `src/styles/global.css`.
- **[@tailwindcss/vite](https://github.com/tailwindlabs/tailwindcss-vite)** — Plugin che integra Tailwind nel processo di build Vite usato da Astro.
- **[TypeScript](https://www.typescriptlang.org)** — Linguaggio con tipizzazione statica; il progetto usa TypeScript (preset `strictest`) per il codice sorgente e gli strumenti di sviluppo.
- **[@typescript-eslint](https://typescript-eslint.io)** — Parser e regole type-checked usati da ESLint nel frontmatter Astro; Vite+ fornisce le regole type-aware Oxlint tramite `tsrs`.
- **[yaml](https://eemeli.org/yaml/)** — Parser YAML usato dalla toolchain e dichiarato come dipendenza diretta.
- **[parse5](https://parse5.js.org/)** — Parser HTML usato per validare l’artefatto finale.
- **[zod](https://zod.dev)** — Libreria per definire e validare schemi runtime/TypeScript.

## Interfaccia e dati

- **React 19** e **@astrojs/react 7** sono configurati per eventuali isole
  interattive. Il template corrente non include componenti React/TSX nelle
  pagine.
- **Base UI**, **shadcn**, **Embla Carousel**, **class-variance-authority**,
  **cn** e **Lucide** sono dipendenze disponibili per i siti derivati; non
  descrivono funzionalità già presenti nel template.
- **Zod** valida lo schema delle traduzioni i18n; **Sharp** è disponibile per
  l’elaborazione immagini Astro.
- **Portless** avvia lo sviluppo con un nome locale stabile.

## Versioni e copertura

Le linee principali dichiarate sono Astro 7, React 19, Tailwind 4,
TypeScript 6, Vite+ 1 (con Oxlint, Oxfmt e Vitest inclusi), ESLint 10 (solo
Astro) e `@types/node` 26. Il package manager fissato è pnpm 12.30.1. Per
versioni esatte consultare `pnpm-lock.yaml`; per gli
intervalli e l’elenco completo consultare `package.json`.

Le dipendenze sono dichiarate in `devDependencies`, incluse quelle usate per
produrre il JavaScript del browser. La presenza di un pacchetto non implica
che sia utilizzato dalle pagine. Il sorgente del template non include
componenti specifici di un dominio; le dipendenze UI sono disponibili per i
siti derivati. I test delle route di audit, dell’artefatto e delle
configurazioni usano Vitest tramite `pnpm run test`; non sono configurati
workflow CI.

## Sicurezza e perimetro delle dipendenze

Le dipendenze dichiarate in `package.json` comprendono sia strumenti di build
sia pacchetti destinati a progetti derivati; la loro presenza non implica che
siano inclusi nell’output browser. `parse5` valida l’HTML finale senza
aggiungere JavaScript al browser.

Gli override effettivi sono dichiarati in `pnpm-workspace.yaml`. Lo stato
dell’audit delle dipendenze è registrato in
[Dipendenze e sicurezza](DEPENDENCIES.md) con la data dell’ultima verifica.
