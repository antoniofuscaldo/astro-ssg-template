export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // Nuova funzionalità
        'fix', // Correzione di bug
        'docs', // Modifiche alla documentazione
        'style', // Modifiche che non influenzano il significato del codice (spazi bianchi, formattazione, ecc.)
        'refactor', // Modifiche al codice che non aggiungono funzionalità né correggono bug
        'perf', // Modifiche al codice che migliorano le prestazioni
        'test', // Aggiunta o correzione di test
        'build', // Modifiche che influenzano il sistema di build o le dipendenze esterne
        'ci', // Modifiche ai file di configurazione e script di integrazione continua
        'chore', // Altre modifiche che non modificano i file src o test
        'revert', // Annulla un commit precedente
      ],
    ],
    'subject-case': [2, 'never', ['start-case', 'pascal-case', 'upper-case']],
    'subject-max-length': [2, 'always', 100],
  },
};
