import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_BENCHMARK_SUITES,
  AI_DOC_GROUPS,
  AI_DOC_PAGES,
  AI_PR_CHECKLIST_ITEMS,
  getAiDocBySlug,
  getAiDocNeighbors,
  searchAiDocs,
} from './ai-docs-data';
import {
  buildAiDocsBundleFiles,
  buildAiDocsZip,
  buildEvalBenchmarkJson,
  generatePrMarkdownTemplate,
} from './ai-docs-export';
import { formatGeminiApiError, isTransientUnavailableError } from './gemini';

test('AI_DOC_PAGES covers all 5 groups and complete bilingual ID/EN fields', () => {
  assert.equal(AI_DOC_GROUPS.length, 5);
  assert.equal(AI_DOC_PAGES.length, 8);

  for (const page of AI_DOC_PAGES) {
    assert.ok(page.title.id.length > 5);
    assert.ok(page.title.en.length > 5);
    assert.ok(page.description.id.length > 10);
    assert.ok(page.description.en.length > 10);
    assert.ok(page.sections.length >= 1);
    assert.ok(AI_DOC_GROUPS.some((g) => g.id === page.groupId));
  }

  assert.ok(getAiDocBySlug('dataset-compiler-loop'));
  assert.ok(getAiDocBySlug('engine-c-ke-llvm'));
  const neighbors = getAiDocNeighbors('finetuning-qlora-unsloth');
  assert.equal(neighbors.prev?.slug, 'dataset-compiler-loop');
  assert.equal(neighbors.next?.slug, 'huggingface-gguf-inference');
});

test('searchAiDocs matches Indonesian, English, and universal technical keywords', () => {
  const ggufHits = searchAiDocs('gguf ollama', 'id');
  assert.ok(ggufHits.length >= 1);
  assert.equal(ggufHits[0].page.slug, 'huggingface-gguf-inference');

  const kiamatHits = searchAiDocs('kiamat enki', 'en');
  assert.ok(kiamatHits.length >= 1);
  assert.ok(kiamatHits.some((h) => h.page.slug === 'dataset-compiler-loop'));

  const llvmHits = searchAiDocs('llvm libunul_rt', 'id');
  assert.ok(llvmHits.length >= 1);
  assert.equal(llvmHits[0].page.slug, 'engine-c-ke-llvm');

  const n8nHits = searchAiDocs('vectorize n8n', 'id');
  assert.ok(n8nHits.length >= 1);
  assert.equal(n8nHits[0].page.slug, 'workers-rag-n8n');

  const emptyHits = searchAiDocs('zzznonexistenttoken999', 'id');
  assert.equal(emptyHits.length, 0);
});

test('generatePrMarkdownTemplate reflects checked checklist items in both languages', () => {
  const checked = ['ds-chatml-schema', 'ds-enki-pass'];
  const mdId = generatePrMarkdownTemplate('dataset-pr', checked, 'id');
  const mdEn = generatePrMarkdownTemplate('dataset-pr', checked, 'en');

  assert.match(mdId, /- \[x\] Format ChatML JSONL valid/);
  assert.match(mdId, /- \[x\] 100% contoh kode positif lulus compiler Enki/);
  assert.match(mdId, /- \[ \] Bebas duplikasi/);

  assert.match(mdEn, /- \[x\] Valid ChatML JSONL schema/);
  assert.match(mdEn, /- \[ \] Deduplicated & isolated/);

  const hfItems = AI_PR_CHECKLIST_ITEMS.filter((i) => i.track === 'model-release');
  assert.ok(hfItems.length >= 4);
});

test('buildAiDocsBundleFiles & buildAiDocsZip produce deterministic repository bundles', () => {
  const bothFiles = buildAiDocsBundleFiles('both');
  // 4 root files + 7 ID mdx + 7 EN mdx = 18 files
  assert.equal(bothFiles.length, 4 + AI_DOC_PAGES.length * 2);
  assert.ok(bothFiles.some((f) => f.path === 'CONTRIBUTING.md'));
  assert.ok(bothFiles.some((f) => f.path === 'MODEL_CARD_TEMPLATE.md'));
  assert.ok(bothFiles.some((f) => f.path === 'eval_benchmark.json'));
  assert.ok(bothFiles.some((f) => f.path === 'docs/id/finetuning-qlora-unsloth.mdx'));
  assert.ok(bothFiles.some((f) => f.path === 'docs/en/finetuning-qlora-unsloth.mdx'));

  const idFiles = buildAiDocsBundleFiles('id');
  assert.equal(idFiles.length, 4 + AI_DOC_PAGES.length);

  const parsedEval = JSON.parse(buildEvalBenchmarkJson());
  assert.equal(parsedEval.cases.length, AI_BENCHMARK_SUITES.length);

  const zipBytes = buildAiDocsZip('both');
  // Valid PKZIP magic bytes: PK\x03\x04
  assert.equal(zipBytes[0], 0x50);
  assert.equal(zipBytes[1], 0x4b);
  assert.equal(zipBytes[2], 0x03);
  assert.equal(zipBytes[3], 0x04);
  assert.ok(zipBytes.length > 5000);
});

test('formatGeminiApiError detects 503 high-demand JSON and returns clean Indonesian message', () => {
  const raw503 = new Error(
    '{"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}'
  );
  assert.equal(isTransientUnavailableError(raw503), true);
  const formatted = formatGeminiApiError(raw503);
  assert.equal(formatted.status, 503);
  assert.ok(!formatted.message.startsWith('{'));
  assert.match(formatted.message, /lonjakan trafik sementara/i);
});
