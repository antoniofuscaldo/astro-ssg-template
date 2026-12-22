# Git hooks

Il progetto usa Husky per eseguire controlli automatici prima del commit e per
validare il messaggio di commit.

## Pre-commit

Al **pre-commit** Husky esegue, in ordine:

1. `pnpm run check` — esegue il controllo TypeScript/Astro.
2. `pnpm exec lint-staged` — applica i fix dei linter previsti e verifica la
   formattazione dei file staged senza riscriverli.

La configurazione `lint-staged` applica automaticamente:

| File staged                         | Azioni eseguite                                                        |
| ----------------------------------- | ---------------------------------------------------------------------- |
| `*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}` | `vp lint --fix --deny-warnings` → `vp fmt --check`                     |
| `*.astro`                           | `eslint --fix --max-warnings 0` → `stylelint --fix` → `vp fmt --check` |
| `*.css`                             | `stylelint --fix` → `vp fmt --check`                                   |
| `*.json`                            | `vp fmt --check --no-error-on-unmatched-pattern`                       |
| `*.{yaml,yml}`                      | `vp fmt --check --no-error-on-unmatched-pattern`                       |
| `*.md`                              | `markdownlint-cli2 --fix` → `vp fmt --check`                           |

L'opzione `--no-error-on-unmatched-pattern` evita che il hook si blocchi sui
file ignorati intenzionalmente da Oxfmt, come `pnpm-lock.yaml`.

## Commit-msg

Al **commit-msg** viene eseguito `pnpm exec commitlint --edit "$1"` per
validare il messaggio secondo le Conventional Commits.
