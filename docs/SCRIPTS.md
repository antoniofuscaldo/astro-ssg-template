# Script

Elenco degli script `pnpm` definiti in `package.json` con una breve
descrizione d'uso. Il progetto richiede `pnpm`; gli script possono
essere eseguiti con `pnpm run <script>`.

| Script                                  | Descrizione                                                                                                          |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `pnpm run astro`                        | Espone la CLI Astro per comandi manuali (`pnpm run astro -- <comando>`)                                              |
| `pnpm run build`                        | Genera `dist/` e verifica metadati, HTML, ID, link e risorse locali                                                  |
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
| `pnpm run lint`                         | Esegue Oxlint e poi ESLint limitato ai componenti Astro, senza warning ammessi                                       |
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
| `pnpm run test:i18n`                    | Esegue il runner Node.js nell’area `tests/i18n/` (attualmente senza test)                                            |
| `pnpm run test:linter`                  | Esegue i test dei linter in `tests/linter/`                                                                          |
| `pnpm run test:linter:update-snapshots` | Aggiorna esplicitamente le baseline delle configurazioni dei linter                                                  |
| `pnpm run test:performance`             | Esegue i test delle prestazioni in `tests/performance/`                                                              |
| `pnpm run toolbar:disable`              | Disabilita la devToolbar di Astro                                                                                    |
| `pnpm run toolbar:enable`               | Abilita la devToolbar di Astro                                                                                       |

## Esempi rapidi

La build include l'integrazione `scripts/security-headers.mjs`: genera
`dist/_headers` con gli hash inline per la CSP applicata. Non sono
necessari comandi aggiuntivi. Dopo Astro, il test
`tests/build/validate-build.test.mjs` verifica l’artefatto HTML e ferma la build
in caso di errori. Dev e preview non applicano gli header Pages;
su Cloudflare Pages consultare la sezione [Setup](SETUP.md#cloudflare-pages).
Con altri provider verificare la configurazione e gli header secondo la
documentazione dell’hosting scelto.

Avvio sviluppo locale:

```bash
pnpm run dev
```

Eseguire una build di produzione e verificarla localmente:

```bash
pnpm run build
pnpm run preview
```

Eseguire tutti i controlli (utile anche in CI):

```bash
pnpm run check:all
```

## Script di controllo qualità

I comandi di quality-check sono pensati per essere usati sia in locale che in
CI/PR checks:

- `pnpm run check` — controlli TypeScript e Astro config.
- `pnpm run check:all` — aggrega tutti i controlli nell'ordine: type-check Astro, Oxlint, ESLint Astro, Stylelint, markdownlint, Oxfmt
  e build.
- `pnpm run format:all` — applica i fix automatici in sequenza e si interrompe
  al primo comando fallito, così un errore non viene mascherato dalla
  formattazione finale.

## Gestione dipendenze

Per le misure Lighthouse ripetibili è disponibile anche l'utilità manuale
`node scripts/performance-audit.mjs`, separata da `check:all` e senza nuove
dipendenze del sito. Richiede la CLI Lighthouse esterna e un browser Chromium;
il valore predefinito analizza le route `/` e `/en/`. Per esempio:

```bash
node scripts/performance-audit.mjs --lighthouse /percorso/lighthouse
```

Puoi specificare un altro elenco di route con `--routes` e il browser con
`--chrome`.

- `pnpm run deps:scan` — controllo completo delle dipendenze: coerenza del lockfile,
  vulnerabilità note e possibili deduplicazioni. Si interrompe al primo errore. Non è incluso in
  `check:all`, così i controlli qualità restano separati dalle verifiche che
  possono richiedere accesso al registry.
- `pnpm run deps:check` — verifica che installazione, lockfile e peer
  dependencies siano coerenti.
- `pnpm run deps:audit` — scansiona le dipendenze con `pnpm audit`.
- `pnpm run deps:audit:moderate` — come `deps:audit`, ma usa `moderate` come soglia per l’esito del comando.
- `pnpm run deps:dedupe:check` — verifica se pnpm riscriverebbe il lockfile,
  anche quando la normalizzazione non cambia le versioni risolte.
- `pnpm run deps:outdated` — mostra le dipendenze con versioni più recenti;
  non modifica nulla.
- `pnpm run deps:list` — elenca le dipendenze dirette installate.

## Pulizia e rebuild

Usa i comandi `clean:*` per rimuovere artefatti locali. `rebuild` pulisce,
reinstalla le dipendenze e ricostruisce il progetto — utile per risolvere
incompatibilità locali.

## Hook Git (Husky)

Il progetto usa `Husky` per i Git hook. Lo script `prepare` in
`package.json` installa i hook (`.husky/*`) quando le dipendenze vengono
installate. Il `pre-commit` esegue `check` e poi
`lint-staged`; il `commit-msg` valida il messaggio tramite `commitlint`.
Evita di bypassare gli hook con `--no-verify` su commit condivisi.

## Package manager

Il lifecycle script `preinstall` esegue `scripts/enforce-pnpm.mjs` per bloccare
installazioni avviate con package manager diversi da pnpm. Il controllo è
locale al repository e non richiede `npx` o download esterni.

## Automazione e rilascio

`pnpm run test` esegue Vitest su tutti i file di test nelle sottocartelle di
`tests/`. I comandi `pnpm run test:<area>` eseguono
solo i test dell’area indicata; `pnpm run build` usa `test:build` dopo aver
generato `dist/`. La baseline dei linter si aggiorna solo su richiesta con
`pnpm run test:linter:update-snapshots`; verificare il diff prima di conservarla.
Non sono presenti workflow GitHub Actions. `.github/dependabot.yml` configura gli
aggiornamenti settimanali delle dipendenze, escludendo le versioni major.
Gli hook Husky sono locali e non garantiscono l’esecuzione dei controlli su CI.

Per una futura pipeline, usare Node da `.nvmrc` e pnpm da `packageManager`,
quindi eseguire almeno:

```bash
pnpm install --frozen-lockfile --strict-peer-dependencies
pnpm run check:all
```

Questi comandi sono una procedura proposta, non un workflow già installato.
La configurazione del deploy Cloudflare Pages si verifica nel relativo
pannello; `build` da solo non esegue lint, formattazione o controllo dei tipi.

## Note e consigli

- Per formattare il repository: `pnpm run format` (Vite+ `vp fmt`).
- Per lint, formattazione e test: `pnpm exec vp check`, `pnpm exec vp fmt` e
  `pnpm exec vp test`. I comandi built-in `vp dev` e `vp build` sono per app
  Vite; per gli script Astro usare `pnpm exec vp run dev` e
  `pnpm exec vp run build`.
- Per applicare fix automatici ai linter: `pnpm run lint:fix`.
- Mantieni il file `package.json` aggiornato se aggiungi nuovi script;
  aggiorna anche `docs/SCRIPTS.md` di conseguenza.
