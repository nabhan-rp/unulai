import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEED_DATASET_ENTRIES,
  DEFAULT_TRAINING_CONFIG,
  N8N_WORKFLOW_TEMPLATES,
  computeDatasetComposition,
  validateDatasetCandidate,
  serializeDatasetToJsonl,
  estimateTrainingResources,
  generateColabNotebookJson,
  generateDatasetPipelineScript,
  generateOllamaModelfile,
  buildTrainingKitZip,
  buildInfraAndN8nZip,
} from './ai-pipeline';
import { AI_DOC_PAGES } from './ai-docs-data';

test('seed dataset covers all 4 categories and computes valid composition percentages', () => {
  const stats = computeDatasetComposition(SEED_DATASET_ENTRIES);
  assert.equal(stats.length, 4);
  for (const row of stats) {
    assert.ok(row.count > 0, `Category ${row.category} should have seed entries`);
  }
  const sumTarget = stats.reduce((acc, s) => acc + s.targetPercent, 0);
  assert.equal(sumTarget, 100);
});

test('validateDatasetCandidate approves valid UNUL code and catches Kiamat syntax errors', () => {
  const good = validateDatasetCandidate(`datang
takdir.soft x = 10
ketik("Nilai: " + x)
pergi`);
  assert.equal(good.passed, true);
  assert.equal(good.status, 'verified');

  const broken = validateDatasetCandidate(`datang
takdir.hard K = 1
K = 2
pergi`);
  assert.equal(broken.passed, false);
  assert.equal(broken.status, 'kiamat_caught');
  assert.match(broken.compilerSummary, /Takdir/i);
});

test('serializeDatasetToJsonl outputs valid ChatML JSON lines with deterministic system prompt variants', () => {
  const jsonl = serializeDatasetToJsonl(SEED_DATASET_ENTRIES.slice(0, 20));
  const lines = jsonl.split('\n');
  assert.equal(lines.length, 20);
  for (const line of lines) {
    const parsed = JSON.parse(line);
    assert.equal(Array.isArray(parsed.messages), true);
    const variant = parsed.metadata?.system_prompt_variant;
    assert.ok(
      ['minimal_localized', 'generic', 'omitted', 'full_ground_truth'].includes(variant),
      `Unexpected system_prompt_variant: ${String(variant)}`
    );
    const roles = parsed.messages.map((m: { role: string }) => m.role);
    if (variant === 'omitted') {
      assert.deepEqual(roles, ['user', 'assistant']);
    } else {
      assert.deepEqual(roles, ['system', 'user', 'assistant']);
    }
  }
});

test('estimateTrainingResources scales VRAM and Compute Units by model size and GPU', () => {
  const estL4 = estimateTrainingResources(DEFAULT_TRAINING_CONFIG);
  const estA100 = estimateTrainingResources({ ...DEFAULT_TRAINING_CONFIG, gpu: 'A100' });
  const estSmall = estimateTrainingResources({
    ...DEFAULT_TRAINING_CONFIG,
    baseModel: 'unsloth/Qwen2.5-Coder-1.5B-Instruct-bnb-4bit',
  });

  assert.equal(estL4.fitsInGpu, true);
  assert.ok(estA100.estimatedMinutes < estL4.estimatedMinutes);
  assert.ok(estSmall.estimatedVramGb < estL4.estimatedVramGb);
  assert.ok(estSmall.estimatedArtifactSizeGb < estL4.estimatedArtifactSizeGb);
});

test('generateColabNotebookJson produces valid ipynb with Unsloth, HF push, and optional runtime.unassign', () => {
  const rawWithUnassign = generateColabNotebookJson({
    ...DEFAULT_TRAINING_CONFIG,
    autoUnassign: true,
    hfRepoId: 'wisatamasalalu/unul-coder-7b',
  });
  const parsed = JSON.parse(rawWithUnassign);
  assert.equal(parsed.nbformat, 4);
  assert.ok(Array.isArray(parsed.cells) && parsed.cells.length >= 4);
  const fullText = JSON.stringify(parsed.cells);
  assert.match(fullText, /FastLanguageModel/);
  assert.match(fullText, /push_to_hub_gguf/);
  assert.match(fullText, /runtime\.unassign\(\)/);

  const rawWithoutUnassign = generateColabNotebookJson({
    ...DEFAULT_TRAINING_CONFIG,
    autoUnassign: false,
  });
  assert.doesNotMatch(rawWithoutUnassign, /runtime\.unassign\(\)/);
});

test('all n8n workflow templates contain valid JSON and nodes', () => {
  assert.equal(N8N_WORKFLOW_TEMPLATES.length, 3);
  for (const tpl of N8N_WORKFLOW_TEMPLATES) {
    const parsed = JSON.parse(tpl.workflowJson);
    assert.ok(typeof parsed.name === 'string' && parsed.name.length > 0);
    assert.ok(Array.isArray(parsed.nodes) && parsed.nodes.length >= 3);
  }
});

test('ZIP builders and Modelfile generate non-empty valid PKZIP archives', () => {
  const modelfile = generateOllamaModelfile(DEFAULT_TRAINING_CONFIG);
  assert.match(modelfile, /FROM \.\/models\/unul-coder-7b-q4_k_m\.gguf/);

  const trainingZip = buildTrainingKitZip(DEFAULT_TRAINING_CONFIG, SEED_DATASET_ENTRIES);
  assert.equal(trainingZip[0], 0x50); // 'P'
  assert.equal(trainingZip[1], 0x4b); // 'K'
  assert.ok(trainingZip.length > 1500);

  const infraZip = buildInfraAndN8nZip(DEFAULT_TRAINING_CONFIG);
  assert.equal(infraZip[0], 0x50);
  assert.equal(infraZip[1], 0x4b);
  assert.ok(infraZip.length > 1500);
});

test('generated scripts, n8n templates, and AI docs exclude temporary GitHub repo while preserving official sources', () => {
  const forbiddenAccount = ['tkpadu', 'harapankita', 'gadingan'].join('');
  const forbiddenRepo = ['wisatamasalalu', 'docs'].join('');
  const combinedCorpus = [
    generateDatasetPipelineScript(),
    JSON.stringify(N8N_WORKFLOW_TEMPLATES),
    JSON.stringify(AI_DOC_PAGES),
  ]
    .join('\n')
    .toLowerCase();

  assert.equal(combinedCorpus.includes(forbiddenAccount), false);
  assert.equal(combinedCorpus.includes(forbiddenRepo), false);
  assert.equal(combinedCorpus.includes('https://github.com/wisatamasalalu/unul'), true);
  assert.equal(combinedCorpus.includes('https://unul.dev'), true);
  assert.equal(combinedCorpus.includes('https://ai.unul.dev'), true);
});
