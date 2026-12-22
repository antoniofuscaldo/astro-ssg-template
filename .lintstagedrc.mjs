export default {
  '*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}': [
    'vp lint --fix --deny-warnings',
    'vp fmt --check',
  ],
  '*.astro': [
    'eslint --fix --max-warnings 0',
    'stylelint --fix',
    'vp fmt --check',
  ],
  '*.css': ['stylelint --fix', 'vp fmt --check'],
  '*.{json,yaml,yml}': ['vp fmt --check --no-error-on-unmatched-pattern'],
  '*.md': ['markdownlint-cli2 --fix', 'vp fmt --check'],
};
