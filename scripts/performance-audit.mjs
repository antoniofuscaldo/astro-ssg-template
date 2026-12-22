// @ts-check
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, resolve, sep } from 'node:path';
import { parseArgs, promisify } from 'node:util';
import { gzip } from 'node:zlib';

import { z } from 'zod';

import { getAuditRoutes, getReportName } from './performance-routes.mjs';

const metricSchema = z.looseObject({ numericValue: z.number() });
const reportSchema = z.object({
  lighthouseVersion: z.string(),
  fetchTime: z.string(),
  environment: z.unknown(),
  configSettings: z.unknown(),
  categories: z.object({
    performance: z.object({ score: z.number().nullable() }),
  }),
  audits: z
    .object({
      'first-contentful-paint': metricSchema,
      'largest-contentful-paint': metricSchema,
      'cumulative-layout-shift': metricSchema,
      'total-blocking-time': metricSchema,
      'speed-index': metricSchema,
      'total-byte-weight': metricSchema,
    })
    .catchall(z.looseObject({ scoreDisplayMode: z.string().optional() })),
  runWarnings: z.array(z.string()),
});

const { values } = parseArgs({
  options: {
    lighthouse: { type: 'string' },
    chrome: { type: 'string' },
    output: { type: 'string' },
    samples: { type: 'string', default: '3' },
    routes: {
      type: 'string',
      default: '/,/en/',
    },
    method: { type: 'string', default: 'simulate' },
  },
});

if (!values.lighthouse) {
  throw new Error(
    'Specificare --lighthouse con il percorso della CLI Lighthouse.',
  );
}
const cli = resolve(values.lighthouse);
const samples = Number(values.samples);
if (!Number.isSafeInteger(samples) || samples < 1 || samples > 10) {
  throw new Error('--samples deve essere un intero compreso tra 1 e 10.');
}
const routes = getAuditRoutes(values.routes);
if (!['simulate', 'devtools'].includes(values.method)) {
  throw new Error('--method deve essere simulate oppure devtools.');
}

const root = resolve('dist');
const output = resolve(
  values.output ?? `${tmpdir()}/astro-ssg-template-performance`,
);
if (output === root || output.startsWith(`${root}${sep}`)) {
  throw new Error('Salvare i report fuori dalla directory pubblicata dist.');
}
await stat(cli);
await stat(resolve(root, 'index.html'));
for (const route of routes)
  await stat(resolve(root, `.${route}`, 'index.html'));
await mkdir(output, { recursive: true });

const compress = promisify(gzip);
const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.json', 'application/json'],
  ['.webmanifest', 'application/manifest+json'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.xml', 'application/xml'],
  ['.avif', 'image/avif'],
  ['.webp', 'image/webp'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.ico', 'image/x-icon'],
  ['.woff2', 'font/woff2'],
]);

// Applica le regole comuni della build; HSTS sul dominio remoto non è simulato.
/** @type {Map<string, string>} */
const headers = new Map();
let common = false;
for (const line of (await readFile(resolve(root, '_headers'), 'utf8')).split(
  '\n',
)) {
  if (!line.trim() || line.startsWith('#')) continue;
  if (!line.startsWith(' ')) {
    common = line === '/*';
  } else if (common) {
    const colon = line.indexOf(':');
    headers.set(line.slice(0, colon).trim(), line.slice(colon + 1).trim());
  }
}

const server = createServer((request, response) => {
  // Un errore di lettura deve chiudere la risposta, senza promesse non gestite.
  void (async () => {
    const pathname = decodeURIComponent(
      new URL(request.url ?? '/', 'http://localhost').pathname,
    );
    let file = resolve(root, `.${pathname}`);
    if (
      (file !== root && !file.startsWith(`${root}${sep}`)) ||
      pathname
        .split('/')
        .some((part) => part.startsWith('_') && part !== '_astro')
    ) {
      response.writeHead(404).end();
      return;
    }
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
      await stat(file);
    } catch {
      file = resolve(root, '404.html');
      response.statusCode = 404;
    }
    for (const [key, value] of headers) response.setHeader(key, value);
    const extension = extname(file);
    response.setHeader(
      'Content-Type',
      mimeTypes.get(extension) ?? 'application/octet-stream',
    );
    response.setHeader('Cache-Control', 'no-cache');
    response.setHeader('Vary', 'Accept-Encoding');
    let body = await readFile(file);
    if (
      /\bgzip\b/u.test(request.headers['accept-encoding'] ?? '') &&
      /\.(?:html|js|css|svg|json|webmanifest|txt|xml)$/u.test(file)
    ) {
      body = await compress(body);
      response.setHeader('Content-Encoding', 'gzip');
    }
    response.setHeader('Content-Length', body.length);
    response.end(body);
  })().catch(() => {
    if (!response.headersSent) response.writeHead(500);
    response.end();
  });
});

await new Promise((done, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => {
    done(undefined);
  });
});
const address = server.address();
if (!address || typeof address === 'string')
  throw new Error('Porta non disponibile.');

/** @type {Record<string, unknown>[]} */
const runs = [];
try {
  // Campioni sequenziali: processi browser concorrenti falserebbero il carico CPU.
  for (let sample = 1; sample <= samples; sample++) {
    for (const route of routes) {
      const name = getReportName(route, sample);
      const reportPath = resolve(output, `${name}.json`);
      const url = `http://127.0.0.1:${String(address.port)}${route}`;
      const args = [
        cli,
        url,
        '--only-categories=performance',
        '--form-factor=mobile',
        `--throttling-method=${values.method}`,
        '--throttling.rttMs=150',
        '--throttling.throughputKbps=1638.4',
        '--throttling.cpuSlowdownMultiplier=4',
        '--chrome-flags=--headless=new',
        '--output=json',
        `--output-path=${reportPath}`,
        '--no-enable-error-reporting',
        '--quiet',
      ];
      /** @type {string} */
      const log = await new Promise((done, reject) => {
        const child = spawn(process.execPath, args, {
          env: {
            ...process.env,
            ...(values.chrome ? { CHROME_PATH: values.chrome } : {}),
          },
          stdio: ['ignore', 'pipe', 'pipe'],
        });
        let text = '';
        child.stdout.on('data', (chunk) => {
          text += String(chunk);
        });
        child.stderr.on('data', (chunk) => {
          text += String(chunk);
        });
        child.once('error', reject);
        child.once('exit', (code) => {
          if (code !== 0) reject(new Error(`Lighthouse ${name}: ${text}`));
          else done(text);
        });
      });
      await writeFile(resolve(output, `${name}.log`), log);
      const rawReport = z
        .looseObject({ runtimeError: z.unknown().optional() })
        .parse(JSON.parse(await readFile(reportPath, 'utf8')));
      if (rawReport.runtimeError)
        throw new Error(JSON.stringify(rawReport.runtimeError));
      const report = reportSchema.parse(rawReport);
      const audits = report.audits;
      const entry = {
        route,
        sample,
        lighthouseVersion: report.lighthouseVersion,
        fetchTime: report.fetchTime,
        environment: report.environment,
        settings: report.configSettings,
        score: report.categories.performance.score,
        fcp: audits['first-contentful-paint'].numericValue,
        lcp: audits['largest-contentful-paint'].numericValue,
        cls: audits['cumulative-layout-shift'].numericValue,
        tbt: audits['total-blocking-time'].numericValue,
        speedIndex: audits['speed-index'].numericValue,
        transferBytes: audits['total-byte-weight'].numericValue,
        warnings: report.runWarnings,
        auditErrors: Object.values(audits).filter(
          (audit) =>
            'scoreDisplayMode' in audit && audit.scoreDisplayMode === 'error',
        ),
        htmlSha256: createHash('sha256')
          .update(await readFile(resolve(root, `.${route}`, 'index.html')))
          .digest('hex'),
      };
      runs.push(entry);
      await writeFile(
        resolve(output, 'summary.json'),
        JSON.stringify(runs, null, 2) + '\n',
      );
      console.log(
        JSON.stringify({
          route,
          sample,
          score: entry.score,
          lcp: entry.lcp,
          cls: entry.cls,
          tbt: entry.tbt,
        }),
      );
    }
  }
  console.log(`Report salvati in ${output}`);
} finally {
  server.closeAllConnections();
  await new Promise((done) => server.close(done));
}
