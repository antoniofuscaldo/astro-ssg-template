# CODE-STYLES

Questo documento descrive le regole di formattazione e linting usate
nel progetto e dove modificarle. Le impostazioni sono implementate nei
file di configurazione a radice e applicate tramite gli script `pnpm`
e `lint-staged` in fase di commit.

## Formattazione (Oxfmt)

Il progetto usa Oxfmt tramite Vite+; la configurazione si trova nel blocco
`fmt` di `vite.config.ts`.
Principali opzioni applicate:

- `semi: true` — punto e virgola finali
- `singleQuote: true` — apici singoli
- `trailingComma: 'all'` — trailing comma dove possibile
- `tabWidth: 2`, `useTabs: false` — indentazione a 2 spazi
- `printWidth: 80` — larghezza massima riga
- `endOfLine: 'lf'` — line endings LF
- `astro: {}` — formattazione dei file Astro
- `sortTailwindcss.stylesheet: './src/styles/global.css'` — entry point Tailwind CSS v4
- `sortTailwindcss.functions`: `cn`, `clsx`, `cva` — ordina le classi nelle helper

Override rilevanti:

- File `.astro` → associazione al parser Astro
- File `*.jsonc` → `trailingComma: 'none'`

Oxfmt supporta Astro e ordina le classi Tailwind negli attributi
HTML/JSX/Astro e nelle chiamate alle helper configurate.

Comandi utili:

```bash
pnpm exec vp fmt                    # formatta il repository
pnpm run format:check               # verifica la formattazione
pnpm run format                     # alias: vp fmt
```

## EditorConfig

Il file `.editorconfig` impone coerentemente:

- `indent_style = space`, `indent_size = 2`
- `end_of_line = lf`
- `charset = utf-8`
- `trim_trailing_whitespace = true` (tranne nei `.md`)
- `insert_final_newline = true`

Mantieni l'editor configurato per rispettare questi valori.

## Linting JavaScript e TypeScript

Oxlint è il linter principale per JavaScript, TypeScript, JSX e TSX, comprese
le varianti MJS, CJS, MTS e CTS. La configurazione è nel blocco `lint` di
`vite.config.ts` e abilita le regole basate sui tipi tramite Vite+.
React, accessibilità JSX e regole native sugli import sono configurati qui;
`eslint-plugin-import-x` resta come JS plugin per mantenere l'ordinamento degli
import non ancora implementato nativamente da Oxlint.

I componenti `.astro` sono esclusi da Oxlint e controllati da ESLint tramite
`eslint.config.js`. Il parser/processor Astro non è supportato da Oxlint; si
mantengono quindi il preset Astro raccomandato, i controlli di accessibilità e
le regole esplicite sui template. Il dettaglio della copertura è in
[Oxlint e copertura Astro](OXLINT.md).

Comandi utili:

```bash
pnpm run lint           # Oxlint su JS/TS, poi ESLint sui componenti Astro
pnpm run lint:fix       # applica i fix dei due linter
```

## Stylelint (CSS)

`stylelint` è configurato in `.stylelintrc` e estende:

- `stylelint-config-html/astro`
- `stylelint-config-standard`
- `stylelint-config-tailwindcss`

Comandi:

```bash
pnpm run lint:check:css    # stylelint "src/**/*.{css,astro}"
pnpm run lint:fix:css      # stylelint --fix
```

Gli script analizzano `src/**/*.{css,astro}`, compresi i blocchi `<style>`
dei componenti Astro. La configurazione esistente usa già il parser appropriato.

## Markdown lint

`markdownlint-cli2` usa `.markdownlint-cli2.jsonc` con le seguenti
eccezioni preconfigurate:

- `MD013` (line length) disabilitata: Oxfmt formatta i file Markdown
- `MD024` permette titoli duplicati in sezioni diverse (utile per
  Keep a Changelog)

Comandi:

```bash
pnpm run lint:check:md
pnpm run lint:fix:md
```

## lint-staged & Husky

`lint-staged` è configurato in `.lintstagedrc.mjs` per applicare i fix dei
linter dove previsti e verificare la formattazione, senza riscrivere i file
staged:

- `*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}` → `vp lint --fix --deny-warnings` + `vp fmt --check`
- `*.astro` → ESLint senza warning + `stylelint --fix` + `vp fmt --check`
- `*.css` → `stylelint --fix` + `vp fmt --check`
- `*.json` → `vp fmt --check --no-error-on-unmatched-pattern`
- `*.{yaml,yml}` → `vp fmt --check --no-error-on-unmatched-pattern`
- `*.md` → `markdownlint-cli2 --fix` + `vp fmt --check`

L'opzione `--no-error-on-unmatched-pattern` consente di saltare i file ignorati
intenzionalmente dal formatter, come `pnpm-lock.yaml`.

Husky è abilitato (`prepare` script in `package.json`) e i ganci sono
gestiti in `.husky/` (pre-commit/commit-msg). Il `pre-commit` esegue `pnpm run check` e poi `pnpm exec lint-staged`.
I commit sono validati con `commitlint` (convenzione Conventional Commits).

## Script utili raccolti (rapido promemoria)

```bash
pnpm run format             # Vite+ Oxfmt
pnpm run format:all         # fix automatici in sequenza, stop al primo errore
pnpm run format:check       # verifica con Vite+ Oxfmt
pnpm run lint               # Vite+ Oxlint + ESLint limitato ad Astro
pnpm run lint:fix           # applica i fix automatici
pnpm run lint:check:css     # stylelint "src/**/*.{css,astro}"
pnpm run lint:fix:css       # stylelint --fix
pnpm run lint:check:md      # markdownlint-cli2 "**/*.md"
pnpm run check:all          # TS check + lint + stylelint + md + format + build
```

## Dove modificare le regole

- Per cambiare le regole di formattazione e JS/TS: modifica `vite.config.ts`.
- Per cambiare regole dei template Astro: modifica `eslint.config.js`.
- Per cambiare regole Stylelint: modifica `.stylelintrc`.
- Per cambiare regole Markdown: modifica `.markdownlint-cli2.jsonc`.

## Raccomandazioni per gli sviluppatori

- Esegui `pnpm run format` prima di aprire una PR.
- Esegui `pnpm run lint:fix` se un linter segnala errori correggibili.
- Esegui `pnpm run check:all` localmente; per una futura CI usare lo stesso
  comando. Nel repository non è attualmente presente un workflow CI.
