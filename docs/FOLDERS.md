# Struttura del progetto

```text
├── .github/
│   └── dependabot.yml
├── docs/
│   ├── CODE-STYLES.md
│   ├── CONVENTIONAL-COMMITS.md
│   ├── DEPENDENCIES.md
│   ├── OXLINT.md
│   ├── FOLDERS.md
│   ├── GIT-HOOKS.md
│   ├── I18N.md
│   ├── README.md
│   ├── SCRIPTS.md
│   ├── SEO.md
│   ├── SETUP.md
│   └── STACK.md
├── public/
│   ├── _headers
│   └── favicon/
├── scripts/
│   ├── check-i18n.ts
│   ├── enforce-pnpm.mjs
│   ├── performance-audit.mjs
│   ├── performance-routes.mjs
│   └── security-headers.mjs
├── tests/
│   ├── build/
│   │   └── validate-build.test.mjs
│   ├── linter/
│   │   ├── config.snapshot.json
│   │   ├── config-snapshot.test.mjs
│   │   ├── rule-contract.json
│   │   ├── rule-contract.test.mjs
│   │   ├── behavior.test.mjs
│   │   ├── update-config-snapshots.mjs
│   │   └── fixtures/
│   │       └── rule-cases.json
│   └── performance/
│       └── performance-routes.test.mjs
├── src/
│   ├── assets/
│   ├── env.d.ts
│   ├── hooks/
│   ├── i18n/
│   │   └── locales/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   │   └── [locale]/
│   ├── styles/
│   ├── types/
│   └── utils/
├── .nvmrc
├── astro.config.mjs
├── CHANGELOG.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
├── eslint.config.js
├── vite.config.ts
└── tsconfig.json
```

Il progetto genera le pagine statiche in `dist/`; la directory di output non è
versionata. Non sono presenti workflow CI sotto `.github/`: il file
`dependabot.yml` configura soltanto gli aggiornamenti delle dipendenze.
