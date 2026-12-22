# Oxlint e copertura Astro

## Ambito

Oxlint è il linter predefinito per JavaScript, TypeScript, JSX e TSX, incluse
le estensioni MJS, CJS, MTS e CTS. La configurazione migrata da
`.oxlintrc.json` si trova nel blocco `lint` di `vite.config.ts`. Le regole
type-aware sono abilitate nella toolchain Vite+.
React, accessibilità JSX e la maggior parte dei controlli sugli import usano i
plugin nativi Oxlint. `eslint-plugin-import-x` è caricato come JS plugin per
mantenere la regola `import-x/order`, non ancora disponibile nativamente.

## Eccezione per i componenti Astro

I file `.astro` non sono analizzati da Oxlint: il relativo parser/processor
personalizzato non è supportato. ESLint rimane attivo esclusivamente per
`src/**/*.astro`, così da conservare il parser Astro, i controlli di
accessibilità, le regole sui template e l'analisi del frontmatter. Le stesse
regole CSS dei blocchi `<style>` sono verificate da Stylelint.

Questa configurazione ibrida segue il percorso di migrazione incrementale
raccomandato dalla [documentazione ufficiale](https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint.html):
Oxlint gestisce i file supportati e ESLint resta limitato alle funzionalità
Astro non ancora disponibili nel nuovo linter.

## Comandi

```bash
pnpm run lint
pnpm run lint:fix
pnpm run test:linter
```

`lint` esegue Oxlint tramite Vite+ su JavaScript e TypeScript, quindi ESLint
sui componenti Astro. Lo script `lint:fix` applica i fix disponibili; Oxfmt continua a
gestire formattazione e ordinamento delle classi Tailwind. Lo script ESLint
non deve essere esteso ad altri formati senza verificare prima il supporto
Oxlint e aggiornare i test di regressione.

VS Code raccomanda l'estensione Oxc per Oxlint e mantiene l'estensione ESLint
per i soli file Astro. Vite+ integra Oxlint; ESLint resta una dipendenza locale
per i file Astro. La modalità fix al salvataggio è configurata in
`.vscode/settings.json`.

## Test di regressione

`pnpm run test:linter` verifica fixture positive e negative per le regole
essenziali Oxlint, Astro/ESLint, Stylelint e markdownlint. La baseline include
la configurazione effettiva Oxlint risolta da Vite+, i profili ESLint Astro,
le configurazioni CSS e Markdown e le versioni degli strumenti.

Per aggiornare intenzionalmente la baseline:

```bash
pnpm run test:linter:update-snapshots
```

Revisionare sempre il diff prodotto; i test ordinari non aggiornano la
baseline.

## Riferimenti ufficiali

- [Migrazione da ESLint](https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint.html)
- [Configurazione Oxlint](https://oxc.rs/docs/guide/usage/linter/config-file-reference.html)
- [Regole type-aware](https://oxc.rs/docs/guide/usage/linter/type-aware.html)
- [JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html)
- [Estensioni per gli editor](https://oxc.rs/docs/guide/usage/linter/editors.html)
- [Plugin ESLint per Astro](https://ota-meshi.github.io/eslint-plugin-astro/user-guide/)
