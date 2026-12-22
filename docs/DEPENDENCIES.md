# Dipendenze e sicurezza — 20 novembre 2026

## Ambiente verificato

- Node.js `26.15.1` (`.nvmrc`)
- pnpm `12.23.0` (`packageManager` in `package.json`)
- Lockfile: `pnpm-lock.yaml`

Le dipendenze usate dalla toolchain e per generare il JavaScript del browser
sono dichiarate in `devDependencies`: il sito è statico e non distribuisce un
runtime Node, ma queste dipendenze restano parte della superficie di build.

## Risultato dell’audit

Il controllo `pnpm audit --json` eseguito il 20 novembre 2026 ha riportato
**zero advisory**: 0 low, moderate, high o critical. Il risultato è uno
snapshot delle vulnerabilità note al registry consultato in quel momento;
non certifica l’assenza di difetti o di advisory futuri.

Il documento precedente riportava advisory per `minimatch` e `deepmerge`.
Questi pacchetti non sono segnalati dall’audit corrente; le valutazioni e i
rischi residui di quel controllo non vanno considerati una descrizione dello
stato attuale. Rieseguire l’audit prima di ogni rilascio.

## Controlli ripetibili

```bash
pnpm install --frozen-lockfile --strict-peer-dependencies
pnpm audit --json
pnpm dedupe --check
pnpm run test
pnpm run check:all
```

`pnpm run deps:scan` aggrega installazione riproducibile, audit e controllo
delle duplicazioni. `pnpm run check:all` non include né `pnpm run test` né
l’audit delle dipendenze: eseguirli separatamente o integrarli nei gate CI.

Dependabot propone aggiornamenti settimanali, ma ignora gli aggiornamenti
major. Valutare questi aggiornamenti esplicitamente e verificare build e test
prima di integrarli.
