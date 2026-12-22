import process from 'node:process';

const expectedPackageManager = 'pnpm';

const userAgent = process.env.npm_config_user_agent ?? '';
const execPath = process.env.npm_execpath ?? '';

/** @param {string} value */
function usesPnpm(value) {
  return (
    /(^|\s)pnpm\//.test(value) ||
    /[/\\]pnpm(?:\.cjs)?$/.test(value) ||
    value === expectedPackageManager
  );
}

if (usesPnpm(userAgent) || usesPnpm(execPath)) {
  process.exit(0);
}

const detectedPackageManager = userAgent || execPath || 'sconosciuto';

process.stderr.write(
  `\nQuesto progetto deve essere installato con ${expectedPackageManager}.\n`,
);
process.stderr.write(`Package manager rilevato: ${detectedPackageManager}\n`);
process.stderr.write(`Usa: ${expectedPackageManager} install\n\n`);

process.exit(1);
