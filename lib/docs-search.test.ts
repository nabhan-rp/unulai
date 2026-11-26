import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASPECT_RATIO_SPECS,
  filterBuiltinFunctions,
  generateMintlifyDocsJson,
  isValidAspectRatio,
  searchDocs,
} from './docs-search';
import { UNUL_BUILTIN_FUNCTIONS, UNUL_DOC_PAGES } from './unul-docs-data';

test('searchDocs ranks title and keyword matches accurately', () => {
  const results = searchDocs(UNUL_DOC_PAGES, 'imah');
  assert.ok(results.length >= 1);
  assert.equal(results[0].slug, 'imah-kripto-anu');

  const sowanResults = searchDocs(UNUL_DOC_PAGES, 'sowan');
  assert.ok(sowanResults.some((p) => p.slug === 'pustaka-sowan'));
});

test('filterBuiltinFunctions filters by category and search query', () => {
  const imahFns = filterBuiltinFunctions(UNUL_BUILTIN_FUNCTIONS, 'Database Imah', '');
  assert.ok(imahFns.length >= 3);
  assert.ok(imahFns.every((fn) => fn.category === 'Database Imah'));

  const filtered = filterBuiltinFunctions(UNUL_BUILTIN_FUNCTIONS, 'Semua', 'retas_memori_dom');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].name, 'retas_memori_dom');
});

test('all 8 requested aspect ratios are supported and validated', () => {
  const required = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];
  assert.equal(ASPECT_RATIO_SPECS.length, 8);
  for (const ratio of required) {
    assert.equal(isValidAspectRatio(ratio), true);
  }
  assert.equal(isValidAspectRatio('5:7'), false);
});

test('generateMintlifyDocsJson produces valid Mintlify schema JSON', () => {
  const raw = generateMintlifyDocsJson({
    name: 'UNUL Docs',
    primaryColor: '#0D9373',
    githubRepo: 'https://github.com/wisatamasalalu/unul',
    groups: [{ group: 'Mulai Cepat', pages: ['pendahuluan'] }],
  });
  const parsed = JSON.parse(raw);
  assert.equal(parsed.$schema, 'https://mintlify.com/docs.json');
  assert.equal(parsed.name, 'UNUL Docs');
  assert.equal(parsed.colors.primary, '#0D9373');
});
