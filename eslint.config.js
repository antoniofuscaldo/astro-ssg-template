import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { configs as astroConfigs } from 'eslint-plugin-astro';
import { importX } from 'eslint-plugin-import-x';
import * as tseslint from 'typescript-eslint';

const astroFiles = ['**/*.astro'];
const clientScriptFiles = ['**/*.astro/*.{js,ts}'];

const astroConfig = [
  ...astroConfigs.recommended,
  ...astroConfigs['jsx-a11y-strict'],
].map((config) => (config.files ? config : { ...config, files: astroFiles }));

export default defineConfig([
  globalIgnores([
    'dist/',
    'node_modules/',
    '.astro/',
    '.github/modernize/.runtime/',
  ]),

  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
  },

  {
    files: astroFiles,
    plugins: { js },
    extends: ['js/recommended'],
    rules: {
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },

  {
    files: astroFiles,
    extends: [
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ['.lintstagedrc.mjs'],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  ...astroConfig,

  {
    files: astroFiles,
    languageOptions: {
      parserOptions: {
        parser: tsParser,
        extraFileExtensions: ['.astro'],
        projectService: false,
        project: true,
      },
    },
    rules: {
      ...tseslint.configs.eslintRecommended.rules,
      'astro/no-set-html-directive': 'error',
      'astro/no-set-text-directive': 'error',
      'astro/no-unsafe-inline-scripts': 'error',
      'astro/no-unused-css-selector': 'error',
      'astro/prefer-class-list-directive': 'error',
      'astro/prefer-object-class-list': 'error',
      'astro/prefer-split-class-list': 'error',
      'astro/semi': 'error',
      'astro/sort-attributes': 'error',
      'astro/jsx-a11y/anchor-ambiguous-text': 'error',
      'astro/jsx-a11y/lang': 'error',
      'astro/jsx-a11y/no-aria-hidden-on-focusable': 'error',
      'astro/jsx-a11y/prefer-tag-over-role': 'error',
    },
  },

  {
    files: clientScriptFiles,
    extends: [tseslint.configs.disableTypeChecked],
  },

  {
    files: astroFiles,
    extends: [importX.flatConfigs.recommended, importX.flatConfigs.typescript],
    settings: {
      'import-x/core-modules': ['astro:assets'],
      'import-x/ignore': ['\\.astro$'],
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: `${import.meta.dirname}/tsconfig.json`,
        }),
      ],
    },
    rules: {
      'import-x/no-named-as-default': 'error',
      'import-x/no-named-as-default-member': 'error',
      'import-x/no-duplicates': 'error',
    },
  },

  eslintConfigPrettier,
]);
