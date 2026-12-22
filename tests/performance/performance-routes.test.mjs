import assert from 'node:assert/strict';

import { test } from 'vite-plus/test';

import {
  getAuditRoutes,
  getReportName,
} from '../../scripts/performance-routes.mjs';

test('le route annidate sono accettate senza ammettere URL esterne o traversal', () => {
  assert.deepEqual(getAuditRoutes('/, /catalogo/categoria/,/'), [
    '/',
    '/catalogo/categoria/',
  ]);
  for (const route of [
    'https://example.com/',
    '//example.com/',
    '/../',
    '/a/../',
    '/%2e%2e/',
    '/a?x=1',
    '/a#x',
    '/a//',
    '/a\\b/',
  ])
    assert.throws(() => getAuditRoutes(route));
  assert.notEqual(getReportName('/a/b/', 1), getReportName('/ab/', 1));
  assert.notEqual(getReportName('/', 1), getReportName('/home/', 1));
});
