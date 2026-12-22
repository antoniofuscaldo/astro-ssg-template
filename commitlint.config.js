export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build', // Modifiche che influenzano il sistema di build o le dipendenze esterne
        'chore', // Altre modifiche che non modificano i file src o test
        'ci', // Modifiche ai file di configurazione e script di integrazione continua
        'docs', // Modifiche alla documentazione
        'feat', // Nuova funzionalità
        'fix', // Correzione di bug
        'perf', // Modifiche al codice che migliorano le prestazioni
        'refactor', // Modifiche al codice che non aggiungono funzionalità né correggono bug
        'revert', // Annulla un commit precedente
        'style', // Modifiche che non influenzano il significato del codice (spazi bianchi, formattazione, ecc.)
        'test', // Aggiunta o correzione di test
      ],
    ],
    'subject-case': [2, 'never', ['start-case', 'pascal-case', 'upper-case']],
    'subject-max-length': [2, 'always', 100],
  },
};
