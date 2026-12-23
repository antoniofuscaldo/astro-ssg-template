# Changelog

Tutte le modifiche rilevanti del progetto saranno documentate in questo file.

Il formato segue [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/)
e il progetto aderisce al [Semantic Versioning](https://semver.org/lang/it/).

## [Unreleased]

## [3.2.0] - 2026-12-23

### Changed

- Aggiornato [License](./LICENSE) a MIT.
- Corretti il badge della versione e l’anno del copyright nel README.

### Added

- Aggiornata la lista delle estensioni VS Code raccomandate per Astro, Tailwind,
  Oxc, ESLint, Stylelint, Markdownlint ed EditorConfig.

## [3.1.0] - 2026-12-22

### Changed

- Integrata la toolchain Vite+ per lint, formattazione e test; mantenuti ESLint
  per i template Astro e i comandi Astro per sviluppo e build.
- Sostituita la lint di JavaScript e TypeScript con Oxlint, includendo regole
  type-aware e regressioni dedicate; ESLint resta limitato ai componenti Astro
  non ancora supportati da Oxlint.
- Aggiornati gli hook, l'integrazione VS Code, le dipendenze e la
  documentazione per la configurazione ibrida dei linter.
- Sostituito Prettier con Oxfmt, mantenendo la formattazione Astro e
  l'ordinamento delle classi Tailwind.

## [3.0.3] - 2026-12-22

### Changed

- Organizzati i test Node.js in `tests/` per area funzionale e attivata la
  scoperta automatica del runner.
- Spostata la verifica dell’artefatto di build in `tests/build/`.
- Aggiunti comandi di test specifici per area e collegato `test:build` alla build.
- Aggiunti snapshot delle configurazioni risolte e fixture di regressione per i
  linter, con aggiornamento esplicito delle baseline.

### Fixed

- Corretto l'ordinamento delle classi Tailwind negli attributi statici e
  dinamici dei template Astro.

## [3.0.2] - 2026-12-15

### Changed

- Esclusi da lint e formattazione gli hook runtime generati dall'estensione
  GitHub Copilot modernization.
- Configurato il plugin Tailwind di Prettier per Tailwind CSS v4 e per ordinare
  le classi nelle helper `cn`, `clsx` e `cva`.
- Aggiornato `.vscode/settings.json`.

## [3.0.1] - 2026-11-28

### Changed

- Generalizzati i metadati, la documentazione SEO, le icone e i default dello
  script prestazioni per il riuso del template.

## [3.0.0] - 2026-11-20

### Changed

- Riallineate le guide al contenuto e alle versioni correnti del template;
  distinti l’ultimo tag pubblicato e la versione di sviluppo in `package.json`.

### Added

- Esposte nel layout tutte le props documentate da `astro-seo` 1.2.0,
  mantenendo le scorciatoie per i metadati social e il supporto alle props
  personalizzate `extend`.

### Fixed

- Allineati lingua HTML, canonical, Open Graph e `hreflang` al locale corrente;
  limitati gli alternates automatici alle route localizzate effettivamente
  presenti.

## [2.0.6] - 2026-09-01

### Changed

- Aggiornamento Node.js alla versione 26.15.1 (vedi `.nvmrc`).
- Aggiornamento pnpm alla versione 11.25.0 (vedi `packageManager`).
- Aggiornamento delle devDependencies di progetto.
- Aggiornamento documentazione.

## [2.0.5] - 2026-08-24

### Changed

- Aggiornato `README.MD`.
- Aggiornata la documentazione.
- Fix minori.

## [2.0.4] - 2026-08-23

### Changed

- Aggiornata la documentazione del template per allineare script, hook Git,
  stack tecnologico, setup, struttura del repository ed esempi i18n allo stato
  attuale del progetto.
- Aggiornato node alla versione 26.15.1.
- Aggiornato pnpm alla versione 11.23.0.
- Aggiornate le devdependencies di progetto.

### Fixed

- Reso `pnpm run i18n:check` un controllo non distruttivo: ora verifica che
  `src/i18n/locales/schema.json` sia aggiornato e delega la rigenerazione a
  `pnpm run i18n:fix`.
- Reso `pnpm run format:all` fail-fast: ora interrompe la sequenza di fix
  automatici al primo comando fallito invece di proseguire fino a Prettier.
- Sostituito l'uso di `npx only-allow pnpm` nello script `preinstall` con un
  controllo locale, evitando download o risoluzioni esterne durante
  l'installazione.
- Allineata la dipendenza `@types/node` alla linea 26 di Node.js dichiarata in
  `engines` e `.nvmrc`.
- Reso più conservativo l'header HSTS del template rimuovendo
  `includeSubDomains` e `preload` dai valori predefiniti.
- Eliminata la sovrapposizione tra i task `lint-staged` per i JSON i18n e il
  formatter JSON generico.
- Resa più robusta `getLocalizedPath()`: ora normalizza slash iniziali/finali e
  localizza anche i segmenti dei percorsi annidati.

## [2.0.3] - 2026-06-22

### Added

- Aggiunto il supporto al linting dei file Astro tramite
  `stylelint-config-html/astro`.
- Aggiunte `esbuild` e `yaml` alle dipendenze di sviluppo dirette per rendere
  espliciti i requisiti della toolchain.

### Changed

- Aggiornato Astro dalla versione 6 alla versione 7 e allineate le relative
  dipendenze, inclusi Tailwind CSS, TypeScript ESLint e i tipi Node.js.
- Aggiornata la versione di pnpm dichiarata dal progetto dalla 10.33.2 alla
  11.6.0 e rigenerato il lockfile.
- Configurate eccezioni puntuali al periodo minimo di pubblicazione per le
  versioni adottate di Astro e Tailwind CSS e rimossi gli override pnpm non
  più necessari.

## [2.0.2] - 2026-06-09

### Removed

- Rimossi i template per gli ISSUE e le PULL REQUEST. Questi file vengono adesso gestiti a livello di Organization su GitHub e non devono essere presenti nel repository del progetto.

## [2.0.1] - 2026-05-31

### Changed

- `package.json`: aggiornata versione a `2.0.1`.
- `eslint.config.js`: glob globals browser esteso da `src/scripts/**/*.js` a `src/scripts/**/*.{js,ts}` per coprire anche gli script TypeScript lato client.
- `astro.config.mjs`: aggiunto `vite.resolve.alias` con `@` → `./src`.
- `package.json`: script `deps:scan` include ora `deps:outdated` tra `deps:audit` e `deps:dedupe:check`.

## [2.0.0] - 2026-05-30

### Added

- `src/pages/robots.txt.ts`: genera `robots.txt` a build time con URL sitemap ricavato automaticamente da `Astro.site`
- `@types/node` aggiunto come dipendenza diretta in `devDependencies`: i tipi Node.js non dipendono più da una transitiva di Astro
- `public/_headers`: security headers di base per Netlify e Cloudflare Pages (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`)
- Schema Zod (`src/i18n/schema.ts`) come fonte unica di verità per struttura, tipi TypeScript e validazione dei file di traduzione i18n
- Validazione Zod fail-fast in `src/i18n/utils.ts`: i file di traduzione sono validati con `TranslationSchema.safeParse()` prima dell'inizializzazione di i18next
- Verifica coerenza dei placeholder i18next (`{{token}}`) tra le lingue nello script di validazione
- Dipendenza devDependency `tsx` per l'esecuzione dello script di validazione TypeScript

### Changed

- `src/i18n/utils.ts`: `localeModules` ora è tipizzato `Record<Locale, Translation>` — aggiungere una locale in `config.ts` senza aggiungerla qui produce un errore TypeScript a compile time
- `src/i18n/utils.ts`: le risorse i18next ora sono costruite dinamicamente da `localeModules`; aggiungere una lingua richiede solo l'import e l'aggiunta all'oggetto, senza modifiche manuali a `i18next.init()`
- `src/i18n/utils.ts`: `i18next.init()` ora è `await`-ato; la Promise di inizializzazione non è più ignorata
- `astro.config.mjs`: aggiunto filtro sitemap per escludere la pagina `/404` dall'indice
- I tipi TypeScript delle chiavi di traduzione ora derivano da `z.infer<typeof TranslationSchema>` (Zod) invece di `typeof it` (import diretto del JSON)
- Script di validazione i18n riscritto in TypeScript (`scripts/check-i18n.ts`) con supporto Zod, sostituisce `scripts/check-i18n.mjs`
- Il file `schema.json` ora è generato da Zod tramite `z.toJSONSchema()` invece di essere costruito manualmente; include `additionalProperties: false` a tutti i livelli
- Script pnpm `i18n:check` e `i18n:fix` aggiornati per usare `tsx scripts/check-i18n.ts`
- `src/i18n/index.ts` esporta `TranslationSchema`, `LocaleFileSchema` e il tipo `Translation`
- Regole ESLint TypeScript strict (`typescript-eslint`) ristrette a `**/*.{ts,tsx}`: i file `.mjs`/`.js` non passano attraverso il type-checker di TypeScript e non devono ricevere regole che lo richiedono
- `pnpm-workspace.yaml`: aggiunto commento esplicativo sulla sezione `allowBuilds`
- `astro.config.mjs`: estratta la costante `siteUrl`; aggiunto avviso a build time (`console.warn`) se `site` contiene ancora `'example.com'`
- `eslint.config.js`: glob globals Node.js esteso da `scripts/**/*.{mjs,ts}` a `['scripts/**/*.{mjs,ts}', '*.config.{mjs,ts}', 'commitlint.config.js']` per coprire tutti i file di configurazione root
- Aggiunto step `actions/setup-node@v4` con `node-version-file: '.nvmrc'` nell'esempio CI di `docs/SCRIPTS.md`: senza di esso `pnpm install` fallisce su `ubuntu-latest` per incompatibilità Node.js con `engine-strict=true`
- Rimossa opzione `"strict": true` ridondante da `tsconfig.json`: già abilitata da `astro/tsconfigs/strictest`
- `astro.config.mjs` ora importa `defaultLocale` e `locales` da `src/i18n/config.ts`: aggiungere una locale a `config.ts` è sufficiente, senza dover aggiornare anche `astro.config.mjs` separatamente
- Prop `ogType` in `Layout.astro` cambiato da `string` a `'article' | 'book' | 'profile' | 'website'`: valori non validi ora producono errori TypeScript a compile time
- Allineata versione Node.js in `AGENTS.md` da `>= 22.12.0` a `>= 26.15.1 <25.0.0`
- Corretti i riferimenti a `check-i18n.mjs` in `AGENTS.md` (Runtime e regola 14): sostituiti con `tsx scripts/check-i18n.ts`
- Aggiunta riga mancante `src/i18n/locales/*.json` nella tabella lint-staged di `docs/GIT-HOOKS.md`
- Aggiornato esempio CI in `docs/SCRIPTS.md`: `pnpm/action-setup@v2` + `version: 8` → `@v4` + `version: 10`
- Sostituito `nvm use` con `fnm use` in `docs/SETUP.md` (coerente con il gestore Node.js consigliato nella stessa pagina)
- Aggiornata versione Node.js placeholder in `.github/ISSUE_TEMPLATE/bug_report.yml` da `22.12.0` a `26.15.1`

### Fixed

- `src/i18n/utils.ts`: rimossa guardia `i18next.isInitialized` dead code nella funzione `t()`: con `await init()` a module scope, la condizione non può mai essere `false`
- Rimosso blocco ESLint globals browser (`src/scripts/**/*.js`) che puntava a una directory inesistente nel progetto
- Rimosso dead code irraggiungibile `if (!isLocale(locale)) return Astro.redirect('/404')` in `src/pages/[locale]/index.astro`: `getStaticPaths` garantisce che `locale` sia sempre un valore valido
- Rimossa proprietà `browserslist` da `package.json`: Tailwind CSS v4 usa Lightning CSS internamente con il proprio targeting dei browser, la proprietà era ignorata
- Corretto falso positivo nel log "conforme" di `scripts/check-i18n.ts`: un file con placeholder i18next errati ma chiavi corrette veniva segnalato come conforme; ora viene verificato anche che nessun errore sia stato aggiunto durante l'elaborazione del file
- Quotato il path `SCHEMA_PATH` nel comando `execSync` di `scripts/check-i18n.ts` per evitare fallimenti con path contenenti spazi
- `getStaticPaths` in `src/pages/[locale]/index.astro` ora deriva le locale da `locales` (filtrate per `defaultLocale`) invece di usare valori hardcoded: aggiungere una locale a `config.ts` è sufficiente senza modifiche manuali alla pagina
- Rimosso codice morto (`topOrderMismatch`) e funzione inutilizzata (`extractTopLevelKeys`) da `scripts/check-i18n.ts`: il rilevamento e la correzione dell'ordine delle sezioni di primo livello era irraggiungibile perché `orderMismatch` (che controlla tutte le chiavi appiattite) scatta sempre per primo e fa `continue`
- Aggiunto `initial-scale=1` alla meta tag `viewport` in `Layout.astro`
- Aggiunta guardia esplicita su `Astro.site` in `Layout.astro`: se non configurato, viene lanciato un errore descrittivo invece di un TypeError silenzioso
- `stdio: 'ignore'` sostituito da `stdio: ['ignore', 'ignore', 'inherit']` in `generateSchema()` di `scripts/check-i18n.ts`: gli errori di Prettier ora sono visibili a terminale
- Rimossa voce `package-lock.json` da `.prettierignore` (residuo dalla migrazione da npm a pnpm)
- Pattern glob ESLint globals aggiornato da `scripts/**/*.mjs` a `scripts/**/*.{mjs,ts}` per coprire `scripts/check-i18n.ts`
- Deduplicata la dipendenza `@types/node` nel lockfile tramite `pnpm dedupe`
- `scripts/check-i18n.ts` ora importa `defaultLocale` da `src/i18n/config.ts` invece di duplicare il valore `'it'` come costante hardcoded
- `src/layouts/Layout.astro`: rimossa type assertion `as Locale` non sicura; sostituita con guardia runtime `isLocale()` che lancia un errore descrittivo se la locale non è valida
- `src/pages/404.astro`: aggiunta type annotation esplicita `const locale: Locale` per evitare l'inferenza del tipo letterale `'it'` al posto del tipo unione `Locale`
- `docs/I18N.md`: aggiornato il passo 3 di "Aggiungere una nuova lingua" per riferirsi a `localeModules` invece dell'obsoleto `resources`/`i18next.init()`

### Removed

- `scripts/check-i18n.mjs` (sostituito da `scripts/check-i18n.ts`)
- Chiave di traduzione `nav.home` rimossa dallo schema Zod e dai file di traduzione (`it.json`, `en.json`): non era usata in nessun componente o pagina

## [1.1.1] - 2026-05-04

### Fixed

- Corretto `canonical` per pagine con `noindex`: ora usa l'URL reale della pagina invece del path localizzato di default
- Migliorata robustezza di `scripts/check-i18n.mjs`: in assenza di locale aggiuntive non termina più prima del report errori finale
- Rimossa conversione ridondante a `Locale` nella pagina `src/pages/[locale]/index.astro` dopo il type guard `isLocale()`
- Allineato il lockfile con deduplicate check della supply chain tramite dedupe delle dipendenze

## [1.1.0] - 2026-05-02

### Changed

- Migrazione della toolchain di progetto a pnpm con lockfile dedicato (`pnpm-lock.yaml`) e configurazione workspace (`pnpm-workspace.yaml`)
- Aggiornati gli hook Husky (`pre-commit`, `commit-msg`) per usare `pnpm exec` al posto di `npx`, migliorando la coerenza della toolchain
- Aggiornato `scripts/check-i18n.mjs` per usare `pnpm exec prettier` durante la generazione dello schema i18n

### Fixed

- Aggiunta dipendenza diretta `globals` in `devDependencies` per compatibilità con la risoluzione rigorosa di pnpm durante l'esecuzione di ESLint

## [1.0.2] - 2026-04-14

### Added

- Aggiunta configurazione globals browser in ESLint per evitare falsi positivi su `window`, `document`, ecc.
- Type safety per le chiavi di traduzione i18n tramite type augmentation di i18next (`src/types/i18next.d.ts`)
- Script di validazione file di traduzione (`scripts/check-i18n.mjs`) con verifica chiavi mancanti, extra e ordine
- Generazione automatica JSON Schema per i file di traduzione (`src/i18n/locales/schema.json`)
- Riferimento `$schema` nei file di traduzione per validazione in tempo reale nell'editor
- Script pnpm `i18n:check` e `i18n:fix` per validazione e auto-fix delle traduzioni
- Integrazione `i18n:check` in `check:all` e in lint-staged per i file di traduzione

### Fixed

- Corretta generazione tag `hreflang` nel Layout: non vengono più emessi per le pagine con `noindex` (es. 404)
- Aggiunta gestione errori per file JSON malformati o mancanti nello script di validazione i18n (`check-i18n.mjs`)
- Aggiunto guard `i18next.isInitialized` nella funzione `t()` per intercettare errori di inizializzazione
- Aggiunta proprietà `$schema` all'array `required` nello schema JSON generato per i file di traduzione
- Reso esplicito il prop `path=""` nelle pagine index per chiarezza
- Migliorato il type guard `isLocale()`: accetta `unknown` e rimuove il cast ridondante
- Aggiunta validazione dei valori nelle traduzioni: lo script segnala valori non stringa (array, numeri, ecc.)
- Corretto duplicato `$schema` nell'array `required` dello schema JSON generato
- Aggiunto prop `path=""` esplicito nella pagina 404 per coerenza con le altre pagine

## [1.0.1] - 2026-04-08

### Added

- Issue template GitHub per bug report, feature request e documentazione (`.github/ISSUE_TEMPLATE/`)

## [1.0.0] - 2026-04-08

### Added

- Gestione SEO tramite `astro-seo` nel Layout con supporto per Open Graph, Twitter Card, canonical, hreflang, robots (noindex/nofollow)
- Template PR GitHub (`.github/PULL_REQUEST_TEMPLATE.md`) per uniformare le pull request
- Integrazione i18n con i18next e routing nativo Astro
- Configurazione multilingua (it + en) con italiano come lingua default
- File di traduzione JSON per locale (`src/i18n/locales/`)
- Utility `t()` per traduzioni, `getLocalizedPath()` per URL localizzati
- Mappa slug localizzati in `src/i18n/routes.ts`
- Tag `hreflang` e `canonical` nel Layout
- Attributo `lang` dinamico su `<html>`
- Pagine localizzate con `[locale]/index.astro`
- Pagina 404 personalizzata
- Documentazione completa i18n nel README.md e AGENTS.md
- Setup iniziale del template Astro SSG
- Configurazione TypeScript con preset `strictest`
- Integrazione Tailwind CSS v4 (via `@tailwindcss/vite`)
- Integrazione `@astrojs/sitemap`
- ESLint con flat config, `eslint-plugin-astro` e `eslint-plugin-jsx-a11y`
- Prettier con plugin per Astro e ordinamento classi Tailwind
- Stylelint con `stylelint-config-standard` e `stylelint-config-tailwindcss`
- markdownlint-cli2 per il linting dei file Markdown
- Husky per i Git hooks (pre-commit, commit-msg)
- lint-staged per linting/formatting sui file staged
- commitlint con `@commitlint/config-conventional`
- `.editorconfig` per coerenza cross-editor
- `.nvmrc` per la versione Node.js
- Layout base con supporto per `title`, `description` e `lang`
- Configurazione condivisa JetBrains (`.idea/`) allineata a VS Code:
  Prettier on save, ESLint fix on save, Stylelint, inspection CSS disabilitate
  per Tailwind, code style di progetto con LF e indent 2 spazi

### Fixed

- Corretto bug titolo duplicato nella homepage ("Titolo — Titolo") quando nessun titolo personalizzato viene passato al Layout

### Removed

- Rimossa dipendenza `tailwind-merge` non utilizzata

[Unreleased]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v2.0.3...HEAD
[2.0.3]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v1.1.1...v2.0.0
[1.1.1]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/antoniofuscaldo/astro-ssg-template/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/antoniofuscaldo/astro-ssg-template/releases/tag/v1.0.0
