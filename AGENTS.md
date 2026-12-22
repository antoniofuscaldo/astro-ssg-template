# AGENTS.md — Project Instructions for AI Agents

## Overview

Il progetto è un template per siti statici basato su Astro, con routing
localizzato in italiano e inglese. Non assume un provider di hosting; le
istruzioni specifiche per Cloudflare Pages sono un esempio. Documentazione e
commenti tecnici sono in italiano; messaggi di commit e identificativi del
codice restano in inglese.

**Runtime:** Node.js >=26.15.1 <27.0.0 (see `.nvmrc`), pnpm 12.30.1 da
`packageManager` — ESM (`"type": "module"`).

---

## Project Structure

L’inventario aggiornato di directory e file è in [docs/FOLDERS.md](docs/FOLDERS.md).
Le aree principali sono:

```text
├── docs/        # Guide tecniche
├── public/      # Asset statici e template _headers
├── scripts/     # Validazione, performance e supporto build
└── src/         # Pagine Astro, i18n, layout e utilità
```

---

## Tech Stack and Versions

| Tool                   | Purpose                                    |
| ---------------------- | ------------------------------------------ |
| Astro 7                | Static site framework (`output: 'static'`) |
| Tailwind CSS v4        | Utility-first CSS via `@tailwindcss/vite`  |
| astro-seo              | SEO management (OG, Twitter Card, robots)  |
| TypeScript (strictest) | Static typing                              |
| `@types/node` 26       | Node.js typings matching the runtime line  |
| Vite+ 1                | Unified web toolchain and `vp` CLI         |
| Oxlint 1               | JavaScript/TypeScript linting via Vite+    |
| ESLint 10              | Astro-only linting                         |
| Oxfmt                  | Code formatting via Vite+                  |
| Vitest 5               | JavaScript tests via Vite+                 |
| Stylelint              | CSS linting                                |
| markdownlint-cli2      | Markdown linting                           |
| Husky                  | Git hooks                                  |
| lint-staged            | Run linters on staged files only           |
| commitlint             | Commit message validation                  |
| `@astrojs/sitemap`     | Automatic sitemap generation               |

---

## Code Style and Formatting

### Oxfmt (`vite.config.ts`)

- 2-space indentation, no tabs
- Single quotes, trailing commas (`all`), semicolons
- Print width: 80 characters
- End of line: `lf` (enforced everywhere)
- Astro files use the built-in Astro formatter
- **Tailwind classes are auto-sorted** by Oxfmt

### EditorConfig (`.editorconfig`)

- `indent_style = space`, `indent_size = 2`
- `end_of_line = lf`, `charset = utf-8`
- `trim_trailing_whitespace = true` (except `.md`)
- `insert_final_newline = true`

### General Rules

- All text files must use **LF** line endings (enforced by `.gitattributes`
  and Oxfmt)
- Every file must end with a newline
- No trailing whitespace (except Markdown)

---

## Linting Rules

### Oxlint (`vite.config.ts`)

- Linter principale per JavaScript, TypeScript, JSX, TSX, MJS, CJS, MTS e CTS.
- Regole TypeScript type-aware abilitate tramite Vite+.
- Plugin nativi React e JSX-a11y; `eslint-plugin-import-x` è un JS plugin
  aliasato come `import-x-js` per mantenere la regola `import-x/order`.
- I file `.astro` sono esclusi: il parser/processor Astro non è supportato.

### ESLint Astro (`eslint.config.js`)

- ESLint 10 con i preset `recommended` e `jsx-a11y-strict` di
  `eslint-plugin-astro`, regole esplicite e analisi del frontmatter.
- Usato solo per `src/**/*.astro`; Oxlint sostituisce ESLint negli altri
  formati. Dettagli e motivazione in `docs/OXLINT.md`.

### Stylelint (`.stylelintrc`)

- Extends: `stylelint-config-html/astro` + `stylelint-config-standard` +
  `stylelint-config-tailwindcss`
- Gli script analizzano `src/**/*.{css,astro}`, compresi i blocchi `<style>`

### markdownlint (`.markdownlint-cli2.jsonc`)

- Regole predefinite abilitate; MD024 consente titoli ripetuti in sezioni diverse
- `MD013` (line length) disabled — Oxfmt formats Markdown files
- Ignored paths: `node_modules/`, `dist/`

---

## Git Workflow

### Branching

- Default branch: `main`
- Development branch: `develop`
- Ramo di deploy produzione: `PRODUZIONE`, secondo la configurazione
  comunicata dal responsabile; verificare il collegamento nel pannello Pages.

### Commit Messages (Conventional Commits)

Enforced by commitlint (`@commitlint/config-conventional`).

Format:

```text
type(scope): description
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
`build`, `ci`, `chore`, `revert`.

Rules:

- Subject must not use `start-case`, `PascalCase`, or `UPPER_CASE`
- Subject max length: 100 characters
- Language: **English** for description text

### Git Hooks (Husky)

| Hook         | Action                                     |
| ------------ | ------------------------------------------ |
| `pre-commit` | `pnpm run check` → `pnpm exec lint-staged` |
| `commit-msg` | `pnpm exec commitlint --edit "$1"`         |

### lint-staged (`.lintstagedrc.mjs`)

| Glob                                | Commands                                                               |
| ----------------------------------- | ---------------------------------------------------------------------- |
| `*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}` | `vp lint --fix --deny-warnings` → `vp fmt --check`                     |
| `*.astro`                           | `eslint --fix --max-warnings 0` → `stylelint --fix` → `vp fmt --check` |
| `*.css`                             | `stylelint --fix` → `vp fmt --check`                                   |
| `*.json`                            | `vp fmt --check --no-error-on-unmatched-pattern`                       |
| `*.{yaml,yml}`                      | `vp fmt --check --no-error-on-unmatched-pattern`                       |
| `*.md`                              | `markdownlint-cli2 --fix` → `vp fmt --check`                           |

---

## PNPM Scripts

| Script                                  | Descrizione                                                                                                          |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `pnpm run astro`                        | Espone la CLI Astro per comandi manuali (`pnpm run astro -- <comando>`)                                              |
| `pnpm run build`                        | Genera dist/ e verifica metadati, JSON-LD, ID, link e risorse locali                                                 |
| `pnpm run check`                        | Controlla tipi TypeScript e configurazione Astro                                                                     |
| `pnpm run check:all`                    | Esegue i controlli qualità completi: check, lint, CSS, Markdown, Oxfmt e build                                       |
| `pnpm run clean:all`                    | Rimuove `.astro/`, `dist/` e `node_modules/`                                                                         |
| `pnpm run clean:astro`                  | Rimuove la cache `.astro/`                                                                                           |
| `pnpm run clean:dist`                   | Rimuove la cartella `dist/`                                                                                          |
| `pnpm run clean:node_modules`           | Rimuove `node_modules/`                                                                                              |
| `pnpm run dev`                          | Avvia Astro tramite `portless astro-ssg-template`                                                                    |
| `pnpm run deps:audit`                   | Cerca vulnerabilità note nelle dipendenze                                                                            |
| `pnpm run deps:audit:moderate`          | Cerca vulnerabilità con severità `moderate` o superiore                                                              |
| `pnpm run deps:check`                   | Verifica installazione, lockfile e peer dependencies con `pnpm install --frozen-lockfile --strict-peer-dependencies` |
| `pnpm run deps:dedupe:check`            | Verifica che il lockfile non abbia duplicazioni risolvibili con `pnpm dedupe`                                        |
| `pnpm run deps:list`                    | Elenca le dipendenze installate fino a profondità 1                                                                  |
| `pnpm run deps:outdated`                | Mostra le dipendenze con versioni più recenti disponibili                                                            |
| `pnpm run deps:scan`                    | Esegue `deps:check`, `deps:audit` e `deps:dedupe:check`                                                              |
| `pnpm run format`                       | Formatta tutto il repository con Oxfmt                                                                               |
| `pnpm run format:all`                   | Applica fix lint, stylelint, markdownlint e poi Oxfmt, fermandosi al primo errore                                    |
| `pnpm run format:check`                 | Verifica che tutti i file siano formattati secondo Oxfmt                                                             |
| `pnpm run lint`                         | Esegue Oxlint e ESLint limitato ai componenti Astro, senza warning ammessi                                           |
| `pnpm run lint:check:css`               | Esegue Stylelint sui file CSS e sui blocchi di stile Astro                                                           |
| `pnpm run lint:check:md`                | Esegue markdownlint-cli2 sui file Markdown                                                                           |
| `pnpm run lint:fix`                     | Esegue Oxlint e ESLint Astro con fix automatici, senza warning ammessi                                               |
| `pnpm run lint:fix:css`                 | Esegue Stylelint con fix su CSS e blocchi di stile Astro                                                             |
| `pnpm run lint:fix:md`                  | Esegue markdownlint-cli2 con fix automatici                                                                          |
| `pnpm run preinstall`                   | Lifecycle script locale che blocca package manager diversi da pnpm                                                   |
| `pnpm run prepare`                      | Lifecycle script che abilita gli hook Husky                                                                          |
| `pnpm run preview`                      | Avvia un server per l'anteprima della build di produzione                                                            |
| `pnpm run rebuild`                      | Pulizia completa + reinstallazione dipendenze + formattazione + build                                                |
| `pnpm run test`                         | Esegue con Vitest i test organizzati per area in `tests/`                                                            |
| `pnpm run test:build`                   | Esegue i test di validazione della build in `tests/build/`                                                           |
| `pnpm run test:formatter`               | Esegue i test dei formatter in `tests/formatter/`                                                                    |
| `pnpm run test:i18n`                    | Esegue il runner Node.js in `tests/i18n/` (attualmente senza test)                                                   |
| `pnpm run test:linter`                  | Esegue i test dei linter in `tests/linter/`                                                                          |
| `pnpm run test:linter:update-snapshots` | Aggiorna esplicitamente le baseline delle configurazioni dei linter                                                  |
| `pnpm run test:performance`             | Esegue i test delle prestazioni in `tests/performance/`                                                              |
| `pnpm run toolbar:disable`              | Disabilita la devToolbar di Astro                                                                                    |
| `pnpm run toolbar:enable`               | Abilita la devToolbar di Astro                                                                                       |

---

## File Conventions

### Astro Components

- One component per file
- Props defined via `interface Props` in the frontmatter
- Optional props must have default values
- Conditional rendering for optional meta tags (e.g., `description && <meta>`)

### CSS

- Global styles in `src/styles/global.css` — must import Tailwind:
  `@import 'tailwindcss';`
- Use Tailwind utility classes in templates; avoid custom CSS unless necessary
- Tailwind class order is enforced automatically by Oxfmt

### TypeScript

- Preset: `astro/tsconfigs/strictest`
- All `.ts` and `.astro` files are type-checked via `pnpm run check`
- Prefer explicit types over `any`

### Imports

- Use path aliases (`@/`) for internal imports when configured
- Order enforced by `import-x/order`: builtin → external → internal → parent → sibling
  → index → type
- Blank line between each group
- Alphabetized within each group (case-insensitive)

### SEO (`astro-seo`)

The `Layout.astro` component uses the `<SEO>` component from `astro-seo`
for all meta tag management.

#### Layout Props

| Prop          | Type                                         | Default              | Purpose                                                                     |
| ------------- | -------------------------------------------- | -------------------- | --------------------------------------------------------------------------- |
| `title`       | `string`                                     | `''`                 | Page title (rendered with `titleTemplate`)                                  |
| `description` | `string`                                     | `''`                 | Meta description (omitted when empty)                                       |
| `path`        | `string`                                     | `Astro.url.pathname` | Percorso normalizzato per il canonical                                      |
| `noindex`     | `boolean`                                    | `false`              | Prevents search engine indexing                                             |
| `nofollow`    | `boolean`                                    | `false`              | Prevents search engines from following links                                |
| `ogImage`     | `string` oppure `ImageMetadata`              | assente              | URL HTTPS, percorso dalla radice o immagine importata per i metadati social |
| `ogType`      | `'website' / 'article' / 'book' / 'profile'` | `'website'`          | Open Graph type (`website`, `article`, etc.)                                |

#### Rules for SEO

- Open Graph and Twitter Card tags are **only generated** when `ogImage`
  is provided — do not pass empty strings to enable them
- Use `noindex` for pages that should not be indexed (e.g., 404)
- `path` usa il percorso corrente se omesso; `getPagePath()` normalizza slash,
  query e frammenti. Non vengono generati hreflang: non esistono traduzioni.
- The `titleTemplate` pattern is `%s — {siteTitle}` — do not hardcode
  the site name in individual page titles
- Do **not** pass `title` for pages that should display only the site title
  (e.g., homepage); `titleDefault` handles this automatically. Only pass
  `title` for pages that need a specific title (e.g., "About Us")
- Due to `exactOptionalPropertyTypes: true`, always use conditional spread
  (`...(value ? { key: value } : {})`) instead of `value || undefined`
  when passing optional props to the `<SEO>` component

---

## README.md Standards

The README is written in **Italian** and must follow this structure:

1. **Title and description** — one-line project summary
2. **Requisiti** — Node.js version, fnm/nvm recommendation
3. **Setup** — bash code block with `fnm use` (or equivalent) and `pnpm install`
4. **Script** — markdown table of all `pnpm run` scripts
5. **Struttura del progetto** — tree diagram in a `text` fenced code block
6. **Stack tecnologico** — bulleted list with bold tool names and links
7. **Convenzioni di commit** — Conventional Commits format with examples
8. **Configurazione per un nuovo progetto** — numbered checklist

Rules:

- All fenced code blocks **must** have a language identifier (e.g., `bash`,
  `text`, `json`) — markdownlint rule MD040
- Tables must be aligned with pipes
- Keep the script table in sync with `package.json` scripts
- Keep the stack list in sync with actual dependencies

---

## CHANGELOG.md Standards

Format: [Keep a Changelog v1.1.0](https://keepachangelog.com/it-IT/1.1.0/)
with [Semantic Versioning](https://semver.org/lang/it/).

Language: **Italian**.

### Structure

```markdown
# Changelog

Tutte le modifiche rilevanti del progetto saranno documentate in questo file.

Il formato segue [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/)
e il progetto aderisce al [Semantic Versioning](https://semver.org/lang/it/).

## [Unreleased]

### Added

- ...

## [X.Y.Z] - YYYY-MM-DD

### Added

- ...
```

### Rules

- Unreleased changes always go under `## [Unreleased]`
- When releasing, rename `[Unreleased]` to `[X.Y.Z] - YYYY-MM-DD` and add a
  new empty `[Unreleased]` section above it
- Use only these categories: `Added`, `Changed`, `Deprecated`, `Removed`,
  `Fixed`, `Security`
- Each entry starts with `-` (hyphen + space)
- Entries are written in past tense or imperative form in Italian
- Most recent release appears first (reverse chronological)
- Version numbers follow Semantic Versioning:
  - **MAJOR** — breaking changes
  - **MINOR** — new features (backward-compatible)
  - **PATCH** — bug fixes (backward-compatible)

---

## Validation Checklist

Before considering any task complete, verify:

1. `pnpm run lint` — no Oxlint or Astro ESLint errors
2. `pnpm run lint:check:css` — no Stylelint errors
3. `pnpm run lint:check:md` — no markdownlint errors
4. `pnpm run format:check` — all files formatted
5. `pnpm run check` — no TypeScript errors
6. `pnpm run build` — build succeeds

---

## Rules for AI Agents

1. **Language:** Documentation, comments, and CHANGELOG entries must be in
   **Italian**. Commit messages must be in **English**. Code identifiers and
   config keys stay in English.
2. **Do not modify configuration files** (ESLint, Oxfmt, Stylelint,
   commitlint, markdownlint, tsconfig, editorconfig, Husky hooks) unless
   explicitly asked.
3. **Keep README.md in sync** with any changes to scripts, dependencies, or
   project structure.
4. **Keep CHANGELOG.md updated** — every user-facing change must be recorded
   under `[Unreleased]` with the correct category.
5. **Follow the existing code style.** Do not add semicolons, change quote
   style, or reformat in ways that conflict with Oxfmt.
6. **Tailwind classes must follow canonical order** — run Oxfmt to sort
   them automatically.
7. **All Markdown fenced code blocks must have a language identifier.**
8. **Import order** must follow `import-x/order` in `vite.config.ts`.
9. **Commit messages** must follow Conventional Commits format with allowed
   types only.
10. **Run the validation checklist** after completing any task.
11. **Layout `path`:** Usare il percorso della pagina per il canonical; se
    omesso, il layout usa `Astro.url.pathname`. `getPagePath()` normalizza
    slash, query e frammenti. La home genera alternate `hreflang` per le lingue
    configurate; le altre pagine devono passare `languageAlternates` quando
    esistono traduzioni equivalenti.
12. **SEO:** Use `astro-seo` via the Layout props. Never add manual
    `<meta>` tags for title, description, canonical, OG, or Twitter Card.
13. **SEO optional props:** Due to `exactOptionalPropertyTypes: true`, use
    conditional spread (`...(value ? { key: value } : {})`) instead of
    `value || undefined` when passing optional props to `<SEO>`.

## Stato dei controlli e documentazione

- Node è fissato a 26.15.1 in `.nvmrc`; pnpm a 12.30.1 in `packageManager`.
- `pnpm run test` verifica le route di audit e le regressioni dell’artefatto
  con test Vitest organizzati per area in `tests/`.
  Per un’area specifica usare `pnpm run test:<area>`; la build richiama
  `pnpm run test:build` dopo la generazione di `dist/`.
- Vite+ fornisce lint, formattazione e test; i comandi built-in `vp dev` e
  `vp build` sono per app Vite. Per l'app Astro usare `pnpm run dev` e
  `pnpm run build`, oppure `vp run dev` e `vp run build` per invocare gli
  script dal task runner Vite+.
- `pnpm run test:linter` confronta le configurazioni risolte con le baseline
  e verifica fixture Oxlint, ESLint per Astro, Stylelint e markdownlint.
  Aggiornare le baseline solo dopo averne revisionato le differenze.
  `build` valida anche HTML, JSON-LD, metadati e destinazioni locali.
  Non sono presenti workflow CI, `CODEOWNERS` o modelli PR versionati.
  Dependabot propone aggiornamenti settimanali, esclusi i major.
- Vite+ integra Oxlint e Oxfmt e usa Vitest per i test. Oxlint usa regole
  type-aware per JS/TS e controlli React, Hooks e accessibilità JSX. ESLint è
  limitato ai template Astro e al frontmatter,
  perché il parser Astro non è supportato da Oxlint. Per i dettagli consultare
  `docs/OXLINT.md`.
- Il README va aggiornato insieme alle guide: non è un template immutabile.
- Le lingue e la lingua predefinita sono definite in `src/i18n/config.ts`;
  aggiornare le route e le traduzioni seguendo `docs/I18N.md`.
- Per tutte le props del layout, comprese `ogImageAlt`, dimensioni e testi
  social, consultare `src/utils/seo.ts` e `docs/SEO.md`.
- Le impostazioni del provider di hosting non sono versionate qui: non
  dichiarare attivi controlli remoti o protezioni senza averne verificato la
  configurazione effettiva.
