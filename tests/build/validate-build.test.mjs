import assert from 'node:assert/strict';
import {
  mkdtemp,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { stdout } from 'node:process';

import { html, parse } from 'parse5';
import { test } from 'vite-plus/test';

/**
 * @param {import('parse5').DefaultTreeAdapterTypes.Node} node
 */
function elements(node) {
  /** @type {import('parse5').DefaultTreeAdapterTypes.Element[]} */
  const result = [];
  if ('tagName' in node) result.push(node);
  if ('childNodes' in node) {
    for (const child of node.childNodes) result.push(...elements(child));
  }
  return result;
}

/**
 * Controlla l'artefatto pubblicato, senza dipendere dalla struttura dei componenti.
 * @param {string} directory
 */
async function validateBuild(directory) {
  const root = resolve(directory);
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const files = entries.filter(
    (entry) =>
      entry.isFile() &&
      entry.name.endsWith('.html') &&
      entry.name !== 'stats.html',
  );
  if (!files.length) throw new Error('La build non contiene pagine HTML.');
  const home = parse(await readFile(join(root, 'index.html'), 'utf8'));
  const canonicalLink = elements(home).find(
    (node) =>
      node.tagName === 'link' &&
      node.attrs.some((a) => a.name === 'rel' && a.value === 'canonical'),
  );
  const origin = new URL(
    canonicalLink?.attrs.find((a) => a.name === 'href')?.value ?? '',
  ).origin;
  if (!origin.startsWith('https://'))
    throw new Error('Il dominio canonico deve usare HTTPS.');
  /** @type {Map<string, {nodes: import('parse5').DefaultTreeAdapterTypes.Element[], ids: Set<string>}>} */
  const pages = new Map();
  for (const entry of files) {
    const file = join(entry.parentPath, entry.name);
    const route =
      entry.name === 'index.html'
        ? `/${relative(root, dirname(file)).split(sep).filter(Boolean).join('/')}${dirname(file) === root ? '' : '/'}`
        : `/${relative(root, file).split(sep).join('/')}`;
    const nodes = elements(parse(await readFile(file, 'utf8')));
    /** @type {Set<string>} */
    const ids = new Set();
    for (const node of nodes) {
      const id = node.attrs.find((a) => a.name === 'id')?.value;
      if (id && ids.has(id)) throw new Error(`${route}: ID duplicato ${id}.`);
      if (id) ids.add(id);
    }
    pages.set(route, { nodes, ids });
    const meta = (/** @type {string} */ name) =>
      nodes
        .filter(
          (node) =>
            node.tagName === 'meta' &&
            node.attrs.some(
              (a) => ['name', 'property'].includes(a.name) && a.value === name,
            ),
        )
        .map(
          (node) => node.attrs.find((a) => a.name === 'content')?.value ?? '',
        );
    if (nodes.filter((node) => node.tagName === 'h1').length !== 1)
      throw new Error(`${route}: è richiesto un solo h1.`);
    const titles = nodes.filter(
      (node) => node.tagName === 'title' && node.namespaceURI === html.NS.HTML,
    );
    if (
      titles.length !== 1 ||
      !titles[0]?.childNodes.some(
        (node) =>
          node.nodeName === '#text' && 'value' in node && node.value.trim(),
      )
    )
      throw new Error(`${route}: titolo assente o duplicato.`);
    const canonicals = nodes.filter(
      (node) =>
        node.tagName === 'link' &&
        node.attrs.some((a) => a.name === 'rel' && a.value === 'canonical'),
    );
    if (route === '/404.html') {
      if (
        !meta('robots').some((value) => /\bnoindex\b/u.test(value)) ||
        canonicals.length
      )
        throw new Error('La 404 deve essere noindex e senza canonical.');
    } else {
      for (const name of [
        'description',
        'og:title',
        'og:description',
        'og:image',
        'og:image:alt',
        'twitter:card',
        'twitter:image',
      ]) {
        const values = meta(name);
        if (values.length !== 1 || !values[0]?.trim())
          throw new Error(`${route}: metadato ${name} assente o duplicato.`);
      }
      if (meta('robots').some((value) => /\bnoindex\b/u.test(value)))
        throw new Error(`${route}: noindex inatteso.`);
      if (
        canonicals.length !== 1 ||
        canonicals[0]?.attrs.find((a) => a.name === 'href')?.value !==
          new URL(route, origin).href
      )
        throw new Error(`${route}: canonical incoerente.`);
      if (meta('twitter:image')[0] !== meta('og:image')[0])
        throw new Error(`${route}: immagini social incoerenti.`);
    }
    const json = nodes.filter(
      (node) =>
        node.tagName === 'script' &&
        node.attrs.some(
          (a) => a.name === 'type' && a.value === 'application/ld+json',
        ),
    );
    for (const node of json)
      JSON.parse(
        node.childNodes
          .map((child) => ('value' in child ? child.value : ''))
          .join(''),
      );
  }
  for (const [route, { nodes }] of pages) {
    for (const node of nodes) {
      for (const attr of node.attrs.filter((a) =>
        ['href', 'src'].includes(a.name),
      )) {
        if (
          !attr.value ||
          /^(?:data:|tel:|mailto:|javascript:)/iu.test(attr.value)
        )
          continue;
        const url = new URL(attr.value, new URL(route, origin));
        if (url.origin !== origin) continue;
        const pathname = decodeURIComponent(url.pathname);
        const file = resolve(root, `.${pathname}`);
        if (file !== root && !file.startsWith(root + sep))
          throw new Error(`${route}: percorso esterno alla build.`);
        const target =
          pages.get(pathname) ?? pages.get(pathname.replace(/\/$/u, '') + '/');
        if (target) {
          if (
            url.hash &&
            !target.ids.has(decodeURIComponent(url.hash.slice(1)))
          )
            throw new Error(`${route}: frammento mancante ${attr.value}.`);
        } else {
          try {
            await stat(file);
          } catch {
            throw new Error(`${route}: risorsa mancante ${attr.value}.`);
          }
        }
      }
    }
  }
  stdout.write(
    `Artefatto verificato: ${String(pages.size)} pagine, metadati, JSON-LD (se presente), ID, link e risorse locali.\n`,
  );
}

test('l’artefatto generato supera i controlli', async (context) => {
  try {
    await stat('dist');
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      context.skip('Esegui pnpm run build per generare dist/.');
      return;
    }
    throw error;
  }
  await validateBuild('dist');
});

const valid = `<!doctype html><html lang="it"><head><title>Pagina</title>
<link rel="canonical" href="https://example.com/">
<meta name="description" content="Descrizione">
<meta property="og:title" content="Pagina"><meta property="og:description" content="Descrizione">
<meta property="og:image" content="https://example.com/poster.jpg"><meta property="og:image:alt" content="Locandina">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://example.com/poster.jpg">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script>
</head><body><h1 id="pagina">Pagina</h1><svg><title>Logo</title></svg><a href="#pagina">Vai</a></body></html>`;

test('l’artefatto accetta JSON-LD assente e rifiuta dati non validi', async () => {
  const directory = await mkdtemp(
    join(tmpdir(), 'astro-ssg-template-validate-'),
  );
  try {
    await writeFile(join(directory, 'index.html'), valid);
    await validateBuild(directory);
    await writeFile(
      join(directory, 'index.html'),
      valid.replace(/<script type="application\/ld\+json">.*?<\/script>/u, ''),
    );
    await validateBuild(directory);
    for (const html of [
      valid.replace('<meta name="description" content="Descrizione">', ''),
      valid.replace('href="#pagina"', 'href="#assente"'),
      valid.replace('href="#pagina"', 'href="/pagina-assente/"'),
      valid.replace(
        '<h1 id="pagina">',
        '<h1 id="pagina"><span id="pagina"></span>',
      ),
      valid.replace('"@type":"WebPage"', 'JSON non valido'),
      valid.replace('</head>', '<meta name="robots" content="noindex"></head>'),
    ]) {
      await writeFile(join(directory, 'index.html'), html);
      await assert.rejects(validateBuild(directory));
    }
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
