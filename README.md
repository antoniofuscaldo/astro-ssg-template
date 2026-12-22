<!-- markdownlint-disable  MD033 MD041-->
<div data-importer="image" align="center">
  <img data-importer="image" height="150" src="src/assets/astro-logo-light-gradient.png" alt="Astro Logo" />
</div>

<h1 data-importer="text" align="center">Astro SSG Template</h1>

<div align="center">
  <img src="https://img.shields.io/badge/Latest-v3.1.0-green?style=flat&labelColor=blue" height="25" alt="latest version"  />
  <img src="https://img.shields.io/badge/License-Apache--2.0-green?style=flat&labelColor=grey" height="25" alt="license"  />
  <img src="https://img.shields.io/badge/pnpm-%3E12.x-orange?style=flat&logo=pnpm&color=orange" height="25" alt="pnpm logo"  />
  <img src="https://img.shields.io/badge/node-%3E%3D26.15.1_%26%26_%3C27-green?style=flat&logo=node.js&color=green" height="25" alt="node.js logo"  />
</div>

---

## Descrizione

Template per la creazione di siti statici con Astro.

---

## Stack

<div data-importer="techs" align="left">
  <img src="https://cdn.simpleicons.org/astro/FF5D01" height="40" alt="astro logo"  />
  <img width="12" alt=""/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" height="40" alt="html5 logo"  />
  <img width="12" alt=""/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" height="40" alt="css logo"  />
  <img width="12" alt=""/>
  <img src="https://skillicons.dev/icons?i=js" height="40" alt="javascript logo"  />
  <img width="12" alt=""/>
  <img src="https://skillicons.dev/icons?i=ts" height="40" alt="typescript logo"  />
  <img width="12" alt=""/>
  <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" height="40" alt="tailwindcss logo"  />
</div>

###

_Stack completo e relativa documentazione in: [docs/STACK.md](docs/STACK.md)._

---

## Requisiti

- [Node.js >= 26.15.1 && < 27](https://nodejs.org/en/download/current)
- [pnpm >= 12.x](https://pnpm.io/it/installation)
- [fnm](https://github.com/Schniz/fnm)
- [Git >= 2.x](https://git-scm.com/)

---

## Ambiente di sviluppo

> **Documentazione completa in:** [docs/SETUP.md](docs/SETUP.md).

Clona la repository

```bash
    git clone https://github.com/fubit-dev/astro-ssg-template.git
```

Spostati nella cartella del progetto

```bash
    cd astro-ssg-template
```

Usa la versione di Node.js specificata nel file [.nvmrc](.nvmrc)

```bash
    fnm use
```

Installa le dipendenze

```bash
    pnpm install
```

Avvia il server di sviluppo

```bash
    pnpm run dev
```

La toolchain locale Vite+ fornisce lint, formattazione e test con `vp`. Per
Astro, `pnpm run dev` e `pnpm run build` restano i comandi applicativi:
`vp dev` e `vp build` avviano/buildano un'app Vite e non sostituiscono Astro.
Per eseguire gli script di progetto tramite Vite+ usare `pnpm exec vp run dev`
o `pnpm exec vp run build`.

---

## Test e controlli dei linter

Esegui le verifiche di regressione per Oxlint, i controlli Astro con ESLint,
Stylelint e markdownlint:

```bash
pnpm run test:linter
```

Le baseline delle configurazioni risolte si aggiornano solo esplicitamente:
prima di conservarle, revisiona il diff generato.

```bash
pnpm run test:linter:update-snapshots
```

---

## Documentazione

Tutta la documentazione di progetto è disponibile nella cartella [docs](docs/README.md).

---

## Demo

- [DEMO](https://www.example.com)
- [STAGING](https://www.example.com)
- [PRODUZIONE](https://www.example.com)

---

## Contributing

Consulta i file [CONTRIBUTING.md](CONTRIBUTING.md) e [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## Licenza

**&copy;2027 Antonio Fuscaldo | [APACHE-2.0](https://choosealicense.com/licenses/apache-2.0/)**

_Consulta il file [LICENSE](LICENSE)._

---

## Supporto

Apri un ticket nella sezione [ISSUES](https://github.com/fubit-dev/astro-ssg-template/issues).

---

## Autori

- [@antoniofuscaldo](https://github.com/antoniofuscaldo)
