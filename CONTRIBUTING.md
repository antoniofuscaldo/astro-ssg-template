# Index

- [English](#contributing)
- [Italiano](#contribuzione)

---

## CONTRIBUTING

**Effective Date:** 2027-01-01  
**Primary language:** English  
**Organization:** fubit-dev

---

## Purpose

This document describes how to contribute to fubit-dev repositories. It defines who may contribute, the required workflows and quality standards, security and privacy requirements, legal requirements for contributions, and the review and merge process. Follow this document together with **README.md**, **LICENSE.md**, **CODE_OF_CONDUCT.md**, and **docs/CODE-STYLES.md**.

---

## Scope and who may contribute

- **Applies to:** internal personnel and external contributors who have been explicitly authorized.
- **Repository visibility:** repositories are **private**. Opening an issue or creating a pull request in a private repository implies you are authorized personnel. External contributors must obtain authorization before contributing; see _Access and onboarding_ below.

---

## Access and onboarding

- To request contributor access, contact the Team Admins at **<fubit-dev@protonmail.com>**.
- External contributors must receive explicit authorization before opening issues or PRs in private repositories. Unauthorized public disclosures must be reported privately to Team Admins at **<fubit-dev@protonmail.com>**; no `SECURITY.md` is currently versioned.
- New contributors should follow the repository **README.md** for local setup and initial checks.

---

## Accepted contribution types

All contribution types are accepted, including but not limited to:

- **New features**
- **Bug fixes**
- **Documentation**
- **Refactors**
- **Performance improvements**
- **Tests**
- **CI / build changes**
- **Design assets**

---

## Git workflow and branch strategy

- We follow **Gitflow**. Use feature branches off `develop` and create release branches from `develop` when preparing a release. Hotfixes branch from `main` as per Gitflow conventions.
- **Branch naming convention:** use the following prefixes (lowercase, hyphen-separated description):

  - `feat/<short-description>` — new feature
  - `fix/<short-description>` — bug fix
  - `docs/<short-description>` — documentation changes
  - `style/<short-description>` — formatting, whitespace, non-functional changes
  - `refactor/<short-description>` — code refactor without new features or bug fixes
  - `perf/<short-description>` — performance improvements
  - `test/<short-description>` — tests added or fixed
  - `build/<short-description>` — build system or dependency changes
  - `ci/<short-description>` — CI configuration changes
  - `chore/<short-description>` — maintenance tasks not affecting src or tests
  - `revert/<short-description>` — revert a previous commit

---

## Commit messages and conventions

- Use the **type** prefixes above in commit messages (e.g., `feat: add user login endpoint`, `fix: correct null pointer in parser`).
- Keep messages clear and concise. Include a short subject line and, if needed, a longer body explaining the rationale.
- All commits must be **verified** (GPG/commit signing enabled) and authors must have **2FA** active on their GitHub account.

---

## Pull requests

### Minimum PR requirements

Every pull request must include:

- A clear **title** and **description** explaining the change and rationale.
- A reference to the related **issue** (if applicable).
- Evidence that the local quality checks pass, plus any checks configured externally (see _CI, tests, and quality gates_).
- A statement of any **backwards-incompatible** changes or migration steps.
- A list of files or areas reviewers should focus on (if applicable).

### Review and approvals

- Each PR must be reviewed by the **Reviewers** team.
- At least **one approval** from an authorized reviewer is required before merge.
- For sensitive areas or code owned by a team, approvals from the relevant **CODEOWNERS** are required. No `CODEOWNERS` file is currently versioned; request review from the responsible team explicitly.

### Merge policy

- We use **merge commits only** (no squash or rebase merges).
- Only **Maintainers** (members of the Maintainers group) or Team Admins may perform merges to protected branches.
- Merges are performed after all required approvals and documented checks pass, including any CI checks configured externally.

---

## CI, tests, and quality gates

Run `pnpm run check:all` before proposing a merge: it checks Astro/TypeScript,
ESLint, CSS, Markdown, formatting, and the production build. Include results
and relevant functional checks in the PR.

The repository includes a Node.js test suite (`pnpm run test`), organized by
area under `tests/`, for audit route parsing and build-artifact validation; it
is not a browser or end-to-end suite. No GitHub Actions workflow is versioned.
`.github/dependabot.yml` configures dependency updates, not a build or test
pipeline. Husky checks run locally. Verify any external build checks in the
hosting provider; do not assume they exist. For behavior changes, provide
reproducible validation and add meaningful automated tests when appropriate.

---

## Code style and static checks

- Follow the rules in **docs/CODE-STYLES.md**. Linters and formatters configured in the repository must be used.
- Automated formatters should be run before committing. Local hooks apply checks; remote CI enforcement is not defined in this repository.

---

## Security and sensitive data

- Do **not** include secrets, private keys, credentials, or personal data in commits or PRs. Use secret management solutions for credentials.
- For vulnerability disclosures or sensitive security issues, contact Team Admins privately at **<fubit-dev@protonmail.com>**. Do not open public issues for sensitive reports.
- If a PR accidentally contains secrets, contact Team Admins immediately and follow the repository incident response process.

---

## Signing, authentication, and account security

- All contributors must have **2FA enabled** on their accounts.
- All commits must be **signed** (GPG/SSH commit verification) so authorship can be verified.
- Team Admins may require additional verification for external contributors.

---

## Legal and contributor agreements

### Contributor License Agreement (CLA) / Rights assignment

- To contribute, contributors must **assign copyright and related rights** for their contributions to the fubit-dev organization. This assignment enables the organization to enforce the proprietary LICENSE and to manage distribution and enforcement as required.
- The organization uses a simple **Contributor Agreement** that documents the assignment of rights. External contributors will be required to sign the agreement before their first accepted contribution is merged. Internal contributors will be asked to confirm assignment via the internal onboarding process.
- To request the CLA or to complete the assignment process, contact **<fubit-dev@protonmail.com>**. The Team Admins will provide the agreement and instructions.

### Why this is required

- fubit-dev repositories are proprietary. Assigning rights ensures the organization can maintain, enforce, and license the code consistently with **LICENSE.md**.

---

## Attribution and recognition

- Contributors will be listed in the repository’s **CONTRIBUTORS** or **MAINTAINERS** section depending on role and level of contribution.
- Significant contributions may be acknowledged in release notes or the project’s documentation at the discretion of the maintainers.

---

## Issue and PR templates

- No issue or PR templates are currently versioned. Include reproduction steps, environment, expected behavior, changes, and validation results manually.

---

## Labels, triage, and issue management

- Standard labels used include: `bug`, `enhancement`, `security`, `docs`, `help wanted`, `triage`, `wontfix`.
- Team Admins and maintainers are responsible for initial triage and labeling. Contributors may suggest labels when opening issues.

---

## Releases and changelog

- Releases are created **manually** following the repository release process.
- The repository maintains a `CHANGELOG.md` (Keep a Changelog format). Contributors should add relevant entries for user-visible changes when appropriate; maintainers are responsible for final changelog curation.

---

## Automation and code owners

- No `CODEOWNERS` file is currently versioned. Request the relevant reviewers explicitly.
- Automated bots (dependabot, labeler, etc.) may be used; follow the bot guidance in the repository when interacting with automated PRs.

---

## Onboarding checklist for first contribution

1. Read **README.md**, **CONTRIBUTING.md**, **docs/CODE-STYLES.md**, and **LICENSE.md**.
2. Request access if you are an external contributor (email **<fubit-dev@protonmail.com>**).
3. Set up your local environment following `README.md`.
4. Enable **2FA** on your account and configure commit signing.
5. Create a branch using the Gitflow model and the branch naming conventions above.
6. Run `pnpm run check:all` and validate the affected behavior locally.
7. Open a PR with the information listed above and request review from the Reviewers team.

---

## Enforcement and non-compliance

- Failure to follow these contribution rules may result in rejection of the contribution, revocation of access, or other enforcement actions as described in **LICENSE.md** and **CODE_OF_CONDUCT.md**.
- If a contributor refuses to remove sensitive or unauthorized content after request, Team Admins may suspend access and pursue further actions.

---

## Contacts and escalation

- **Primary contact for contribution questions:** `fubit-dev@protonmail.com`
- **Responsible groups:** Team Admins; Reviewers for code review and approvals.

---

## Document governance

- This document is maintained in the repository. Changes must be proposed via pull request and require at least one approval from the Reviewers team.
- The document is written in English. Translations may be provided as separate files but the English version is authoritative.

---

**Version:** 1.0  
**Effective Date:** 2027-01-01

---

## CONTRIBUZIONE

**Data di entrata in vigore:** 01/01/2027  
**Lingua principale:** inglese  
**Organizzazione:** fubit-dev

---

## Scopo

Il presente documento descrive come contribuire ai repository di fubit-dev. Definisce chi può contribuire, i flussi di lavoro e gli standard di qualità richiesti, i requisiti di sicurezza e privacy, i requisiti legali per i contributi e il processo di revisione e unione. Seguire questo documento insieme a **README.md**, **LICENSE.md**, **CODE_OF_CONDUCT.md** e **docs/CODE-STYLES.md**.

---

## Ambito di applicazione e chi può contribuire

- **Si applica a:** personale interno e collaboratori esterni che sono stati esplicitamente autorizzati.
- **Visibilità del repository:** i repository sono **privati**. Aprire un issue o creare una pull request in un repository privato implica che siate personale autorizzato. I collaboratori esterni devono ottenere l'autorizzazione prima di contribuire; consultate _Accesso e onboarding_ di seguito.

---

## Accesso e inserimento

- Per richiedere l'accesso come collaboratore, contattare gli amministratori del team all'indirizzo **<fubit-dev@protonmail.com>**.
- I collaboratori esterni devono ricevere un'autorizzazione esplicita prima di aprire issue o PR nei repository privati. Le divulgazioni pubbliche non autorizzate devono essere segnalate in privato agli amministratori del team tramite **<fubit-dev@protonmail.com>**; non è presente un file `SECURITY.md` versionato.
- I nuovi collaboratori devono seguire il file **README.md** del repository per la configurazione locale e i controlli iniziali.

---

## Tipi di contributi accettati

Sono accettati tutti i tipi di contributi, inclusi, a titolo esemplificativo ma non esaustivo:

- **Nuove funzionalità**
- **Correzioni di bug**
- **Documentazione**
- **Rifattorizzazioni**
- **Miglioramenti delle prestazioni**
- **Test**
- **Modifiche CI / build**
- **Risorse di progettazione**

---

## Flusso di lavoro Git e strategia dei rami

- Seguiamo **Gitflow**. Utilizza rami di funzionalità da `develop` e crea rami di rilascio da `develop` quando prepari un rilascio. Le correzioni urgenti derivano da `main` secondo le convenzioni di Gitflow.
- **Convenzioni di denominazione dei rami:** utilizzare i seguenti prefissi (minuscolo, descrizione separata da trattini):

  - `feat/<breve-descrizione>` — nuova funzionalità
  - `fix/<breve-descrizione>` — correzione di bug
  - `docs/<breve-descrizione>` — modifiche alla documentazione
  - `style/<breve-descrizione>` — modifiche di formattazione, spazi bianchi, non funzionali
  - `refactor/<breve-descrizione>` — rifattorizzazione del codice senza nuove funzionalità o correzioni di bug
  - `perf/<breve-descrizione>` — miglioramenti delle prestazioni
  - `test/<breve-descrizione>` — test aggiunti o corretti
  - `build/<breve-descrizione>` — modifiche al sistema di compilazione o alle dipendenze
  - `ci/<breve-descrizione>` — modifiche alla configurazione CI
  - `chore/<breve-descrizione>` — attività di manutenzione che non influiscono su src o sui test
  - `revert/<breve-descrizione>` — ripristino di un commit precedente

---

## Messaggi di commit e convenzioni

- Scrivi i commit in inglese e utilizza i prefissi **type** sopra indicati nei messaggi di commit (ad es., `feat: add service prices`, `fix: correct slider thumb count`).
- Mantieni i messaggi chiari e concisi. Includi un breve oggetto e, se necessario, un corpo più lungo che spieghi la motivazione.
- Tutti i commit devono essere **verificati** (firma GPG/commit abilitata) e gli autori devono avere l'**autenticazione a due fattori (2FA)** attiva sul proprio account GitHub.

---

## Richieste di pull

### Requisiti minimi per le PR

Ogni richiesta di pull deve includere:

- Un **titolo** e una **descrizione** chiari che spieghino la modifica e la motivazione.
- Un riferimento all'**issue** correlata (se applicabile).
- Prova del superamento dei controlli locali e degli eventuali controlli configurati esternamente (vedi _CI, test e controlli di qualità_).
- Una dichiarazione relativa a eventuali modifiche **incompatibili con le versioni precedenti** o passaggi di migrazione.
- Un elenco di file o aree su cui i revisori dovrebbero concentrarsi (se applicabile).

### Revisione e approvazioni

- Ogni PR deve essere revisionata dal team dei **Revisori**.
- Prima del merge è richiesta almeno **un'approvazione** da parte di un revisore autorizzato.
- Per le aree sensibili o il codice di proprietà di un team, sono necessarie le approvazioni dei relativi **CODEOWNERS**. Non è presente un file `CODEOWNERS` versionato: richiedere esplicitamente la revisione al team responsabile.

### Politica di merge

- Utilizziamo **solo merge commit** (nessun merge squash o rebase).
- Solo i **Maintainers** (membri del gruppo Maintainers) o gli amministratori di team possono eseguire merge su rami protetti.
- I merge vengono eseguiti dopo le approvazioni richieste e il superamento dei controlli documentati, inclusi gli eventuali controlli CI configurati esternamente.

---

## CI, test e controlli di qualità

Prima di proporre un merge eseguire `pnpm run check:all`: controlla
Astro/TypeScript, ESLint, CSS, Markdown, formattazione e build di produzione.
Riportare nella PR esiti e verifiche funzionali pertinenti.

Il repository include una suite di test Node.js (`pnpm run test`), organizzata
per area in `tests/`, per le route di audit e la validazione dell’artefatto; non
è una suite browser o end-to-end. Non sono versionati workflow GitHub Actions.
`.github/dependabot.yml` configura gli aggiornamenti delle dipendenze, non una
pipeline di build o test. Husky opera localmente. Verificare gli eventuali
controlli esterni del provider di hosting, senza presumerli attivi. Per
modifiche al comportamento, fornire una verifica riproducibile e aggiungere
test automatici significativi quando opportuno.

---

## Stile del codice e controlli statici

- Seguire le regole contenute in **docs/CODE-STYLES.md**. È necessario utilizzare i linter e i formattatori configurati nel repository.
- I formattatori automatici devono essere eseguiti prima del commit. Gli hook locali applicano i controlli; il repository non definisce un blocco CI remoto.

---

## Sicurezza e dati sensibili

- **Non** includere segreti, chiavi private, credenziali o dati personali nei commit o nelle PR. Utilizza soluzioni di gestione dei segreti per le credenziali.
- Per la segnalazione di vulnerabilità o problemi di sicurezza sensibili, contatta in privato gli amministratori del team tramite **<fubit-dev@protonmail.com>**. Non aprire issue pubbliche per segnalazioni sensibili.
- Se una PR contiene accidentalmente segreti, contatta immediatamente gli amministratori del team e segui la procedura di risposta agli incidenti del repository.

---

## Firma, autenticazione e sicurezza dell'account

- Tutti i contributori devono avere **l'autenticazione a due fattori (2FA) abilitata** sui propri account.
- Tutti i commit devono essere **firmati** (verifica del commit tramite GPG/SSH) in modo che sia possibile verificare l'autore.
- Gli amministratori del team possono richiedere una verifica aggiuntiva per i contributori esterni.

---

## Accordi legali e accordi con i collaboratori

### Accordo di licenza per i collaboratori (CLA) / Cessione dei diritti

- Per poter contribuire, i collaboratori devono **cedere il copyright e i diritti connessi** relativi ai propri contributi all'organizzazione fubit-dev. Tale cessione consente all'organizzazione di far rispettare la LICENZA proprietaria e di gestire la distribuzione e l'applicazione della stessa secondo necessità.
- L'organizzazione utilizza un semplice **Accordo per i collaboratori** che documenta la cessione dei diritti. Ai collaboratori esterni sarà richiesto di firmare l'accordo prima che il loro primo contributo accettato venga integrato. Ai collaboratori interni sarà chiesto di confermare la cessione tramite il processo di inserimento interno.
- Per richiedere il CLA o per completare il processo di cessione, contattare **<fubit-dev@protonmail.com>**. Gli amministratori del team forniranno l'accordo e le istruzioni.

### Perché è necessario

- I repository fubit-dev sono proprietari. La cessione dei diritti garantisce che l'organizzazione possa mantenere, far rispettare e concedere in licenza il codice in modo coerente con **LICENSE.md**.

---

## Attribuzione e riconoscimento

- I contributori saranno elencati nella sezione **CONTRIBUTORS** o **MAINTAINERS** del repository, a seconda del ruolo e del livello di contributo.
- I contributi significativi potranno essere menzionati nelle note di rilascio o nella documentazione del progetto, a discrezione dei manutentori.

---

## Modelli per issue e PR

- Non sono presenti modelli versionati per issue o PR. Inserire manualmente riproduzione, ambiente, comportamento atteso, modifiche ed esiti delle verifiche.

---

## Etichette, triage e gestione dei ticket

- Le etichette standard utilizzate includono: `bug`, `enhancement`, `security`, `docs`, `help wanted`, `triage`, `wontfix`.
- Gli amministratori del team e i manutentori sono responsabili del triage iniziale e dell'assegnazione delle etichette. I collaboratori possono suggerire delle etichette al momento dell'apertura dei ticket.

---

## Release e changelog

- Le versioni vengono create **manualmente** seguendo la procedura di rilascio del repository.
- Il repository mantiene un file `CHANGELOG.md` (formato Keep a Changelog). I contributori dovrebbero aggiungere voci pertinenti per le modifiche visibili agli utenti quando opportuno; i manutentori sono responsabili della curatela finale del log delle modifiche.

---

## Automazione e responsabili del codice

- Non è presente un file `CODEOWNERS` versionato. Richiedere esplicitamente la revisione ai responsabili pertinenti.
- È possibile utilizzare bot automatizzati (dependabot, labeler, ecc.); segui le linee guida sui bot presenti nel repository quando interagisci con PR automatizzate.

---

## Lista di controllo per il primo contributo

1. Leggi **README.md**, **CONTRIBUTING.md**, **docs/CODE-STYLES.md**, **LICENSE.md**.
2. Richiedi l'accesso se sei un collaboratore esterno (invia un'e-mail a **<fubit-dev@protonmail.com>**).
3. Configura il tuo ambiente locale seguendo le istruzioni di `README.md`.
4. Abilita l'**autenticazione a due fattori (2FA)** sul tuo account e configura la firma dei commit.
5. Crea un ramo utilizzando il modello Gitflow e le convenzioni di denominazione dei rami sopra indicate.
6. Esegui `pnpm run check:all` e verifica localmente il comportamento interessato.
7. Apri una PR includendo le informazioni descritte sopra e richiedi la revisione al team dei revisori.

---

## Applicazione delle regole e inadempienza

- Il mancato rispetto delle presenti regole di contribuzione può comportare il rifiuto del contributo, la revoca dell'accesso o altre misure coercitive, come descritto nei file **LICENSE.md** e **CODE_OF_CONDUCT.md**.
- Se un contributore si rifiuta di rimuovere contenuti sensibili o non autorizzati dopo averne ricevuto richiesta, gli amministratori del team possono sospendere l'accesso e intraprendere ulteriori azioni.

---

## Contatti ed escalation

- **Contatto principale per domande relative ai contributi:** `fubit-dev@protonmail.com`
- **Gruppi responsabili:** Amministratori del team; Revisori per la revisione e l'approvazione del codice.

---

## Gestione dei documenti

- Il presente documento è conservato nel repository. Le modifiche devono essere proposte tramite pull request e richiedono almeno un'approvazione da parte del team di revisori.
- Il documento è redatto in inglese. È possibile fornire traduzioni in file separati, ma la versione inglese è quella ufficiale.

---

**Versione:** 1.0  
**Data di entrata in vigore:** 01/01/2027

---
