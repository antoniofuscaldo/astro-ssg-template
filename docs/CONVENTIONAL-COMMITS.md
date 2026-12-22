# Convenzioni di commit

I messaggi di commit del repository seguono la specifica
[Conventional Commits](https://www.conventionalcommits.org/) e la policy
di progetto che richiede che i messaggi siano scritti in **inglese**.

Formato generale:

```text
type(scope): short description
```

Dove `type` deve essere uno dei tipi ammessi definiti in
`commitlint.config.js`:

- `feat` — nuova funzionalità
- `fix` — correzione di bug
- `docs` — modifiche alla documentazione
- `style` — modifica di stile (non influente sul codice)
- `refactor` — refactor del codice senza nuova funzionalità o fix
- `perf` — miglioramento delle prestazioni
- `test` — aggiunta o modifica di test
- `build` — modifiche allo build system o dipendenze
- `ci` — modifiche alla CI/CD
- `chore` — attività di manutenzione (non user-facing)
- `revert` — revert di un commit precedente

Questi tipi sono applicati tramite `commitlint` (file
`commitlint.config.js`): la regola `type-enum` forza la lista dei tipi
ammessi; la regola `subject-case` vieta `Start-Case`, `PascalCase` e
`UPPER_CASE`; `subject-max-length` impone lunghezza massima 100.

Esempi validi (in inglese):

```text
feat(header): add responsive header
fix(nav): fix mobile menu overlap
docs(readme): update installation steps
chore(deps): bump eslint and oxfmt
```

Esempi non validi (motivi):

- `Feat: Add header` — `type` deve essere lowercase e non verboso
- `fix: BUG FIX` — subject in upper-case vietato
- `docs:` — subject vuoto (descrizione obbligatoria)

## Hook e automazione (Husky + lint-staged)

Il repository usa `Husky` per eseguire i controlli pre-commit e di
commit-message:

- `.husky/pre-commit` esegue`pnpm run check` e poi
  `pnpm exec lint-staged`.
- `.husky/commit-msg` esegue `pnpm exec commitlint --edit "$1"` per
  validare il messaggio di commit.

La configurazione di `lint-staged` è in `.lintstagedrc.mjs`.

Nota: se necessario, è possibile bypassare gli hook con `--no-verify`,
ma non è raccomandato in PR condivise.

## File di configurazione

- `commitlint.config.js` — estende `@commitlint/config-conventional` e
  definisce regole di progetto (`type-enum`, `subject-case`,
  `subject-max-length`).
- `.husky/*` — hook Husky (`pre-commit`, `commit-msg`) che eseguono i controlli Astro, `lint-staged` e `commitlint`.
- `package.json` — contiene gli script `prepare` (Husky) e le devDeps
  per commitlint/husky.

## Come validare i commit localmente

I controlli vengono eseguiti automaticamente al commit. Per validare
un messaggio di commit già presente (file di messaggio), usare:

```bash
pnpm exec commitlint --edit .git/COMMIT_EDITMSG
```

Per eseguire `commitlint` su un range di commit:

```bash
pnpm exec commitlint --from=HEAD~5 --to=HEAD
```

Per forzare l'esecuzione dei controlli sul commit corrente (hook):

```bash
git commit -m "feat(scope): short description"
# husky e commitlint verranno eseguiti automaticamente
```

## Come aggiornare le regole

- Per aggiungere o rimuovere tipi ammessi: modifica la proprietà
  `type-enum` in `commitlint.config.js`.
- Per cambiare la lunghezza massima del subject: modifica
  `subject-max-length`.
- Dopo aver modificato `commitlint.config.js`, esegui un commit di prova
  per verificare il comportamento degli hook.

## Buone pratiche

- Scrivi i messaggi dei commit in inglese (policy di progetto).
- Mantieni il subject breve e imperativo: `fix: correct typo`,
  non `fixed typo`.
- Includi lo scope quando utile (`feat(api): add health check`).
- Se il change è solo styling o formattazione, usa `style`.
- Per revert usa il tipo `revert` e includi riferimento al commit
  ripristinato (es. `revert: feat(api): add health check`).

## Strumenti consigliati

- `commitizen` / `cz-cli` per guidare la scrittura di commit conformi
- Editor/IDE: plugin per Conventional Commits che forniscono template e
  autocompletamento
