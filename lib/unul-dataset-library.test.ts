import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EXPANDED_SEED_DATASET_ENTRIES,
  UNUL_REFERENCE_TEMPLATES,
  auditDatasetAccuracy,
  buildJsonlDownloadPackage,
  buildJsonlPackZip,
  detectDatasetEntryLanguage,
  findRelevantReferences,
  getCategoryJsonlFiles,
} from './unul-dataset-library';
import { computeDatasetComposition, type DatasetCategory, type DatasetEntry } from './ai-pipeline';
import { parseStaticChunkJsonlText, type StaticDatasetManifest } from './unul-static-chunks';

test('expanded curated dataset has 120 rows with exact 40/25/20/15% distribution and ID/EN/JA/ES prompts', () => {
  assert.equal(
    EXPANDED_SEED_DATASET_ENTRIES.length,
    120,
    `Expected 120 curated rows, got ${EXPANDED_SEED_DATASET_ENTRIES.length}`
  );
  const ids = new Set(EXPANDED_SEED_DATASET_ENTRIES.map((e) => e.id));
  assert.equal(ids.size, EXPANDED_SEED_DATASET_ENTRIES.length, 'All seed IDs must be unique');

  const stats = computeDatasetComposition(EXPANDED_SEED_DATASET_ENTRIES);
  for (const stat of stats) {
    assert.equal(
      stat.actualPercent,
      stat.targetPercent,
      `Category ${stat.category} (${stat.actualPercent}%) should match exact target ${stat.targetPercent}%`
    );
  }

  const langCounts = { id: 0, en: 0, ja: 0, es: 0 };
  for (const entry of EXPANDED_SEED_DATASET_ENTRIES) {
    langCounts[detectDatasetEntryLanguage(entry)] += 1;
  }
  assert.ok(langCounts.id >= 15, `Expected >= 15 Indonesian rows, got ${langCounts.id}`);
  assert.ok(langCounts.en >= 15, `Expected >= 15 English rows, got ${langCounts.en}`);
  assert.ok(langCounts.ja >= 15, `Expected >= 15 Japanese rows, got ${langCounts.ja}`);
  assert.ok(langCounts.es >= 15, `Expected >= 15 Spanish rows, got ${langCounts.es}`);
});

test('every curated seed dataset entry passes deterministic Enki & accuracy audit with 0 critical errors', () => {
  for (const entry of EXPANDED_SEED_DATASET_ENTRIES) {
    const report = auditDatasetAccuracy({
      category: entry.category,
      code: entry.unulCode,
      userPrompt: entry.userPrompt,
      assistantResponse: entry.assistantResponse,
    });
    assert.equal(
      report.errorCount,
      0,
      `Seed ${entry.id} (${entry.title}) failed accuracy audit: ${JSON.stringify(
        report.checks.filter((c) => !c.passed)
      )}`
    );
  }
});

test('every GitHub/Docs reference template passes Enki accuracy audit cleanly', () => {
  assert.ok(UNUL_REFERENCE_TEMPLATES.length >= 12);
  for (const ref of UNUL_REFERENCE_TEMPLATES) {
    const report = auditDatasetAccuracy({
      category: ref.category,
      code: ref.code,
      userPrompt: ref.suggestedPrompt,
    });
    assert.equal(
      report.errorCount,
      0,
      `Reference ${ref.id} (${ref.sourcePath}) failed audit: ${JSON.stringify(
        report.checks.filter((c) => !c.passed)
      )}`
    );
  }
});

test('auditDatasetAccuracy catches foreign Python/JS leakage, missing pragma, and bad sowan .unul', () => {
  const leaked = auditDatasetAccuracy({
    category: 'code_gen',
    code: `datang
// komentar gaya C yang salah
def hitung():
    print("bocor")
pergi`,
  });
  assert.equal(leaked.verdict, 'failed');
  assert.ok(leaked.errorCount >= 1);
  const foreignCheck = leaked.checks.find((c) => c.id === 'zero_foreign_leakage');
  assert.equal(foreignCheck?.passed, false);

  const missingPragma = auditDatasetAccuracy({
    category: 'code_gen',
    code: `datang
takdir.soft x = ko("A", "B")
ketik(x)
pergi`,
  });
  assert.equal(missingPragma.verdict, 'failed');
  assert.equal(missingPragma.checks.find((c) => c.id === 'pragma_compliance')?.passed, false);

  const badSowan = auditDatasetAccuracy({
    category: 'code_gen',
    code: `datang
sowan "modul.unul"
pergi`,
  });
  assert.equal(badSowan.verdict, 'failed');
  assert.equal(badSowan.checks.find((c) => c.id === 'sowan_dimension')?.passed, false);
});

test('buildJsonlDownloadPackage creates 4 category JSONL splits + 1 combined JSONL + DATASET_CARD in PKZIP', () => {
  const files = buildJsonlDownloadPackage(EXPANDED_SEED_DATASET_ENTRIES, {
    onlyVerified: true,
    prefix: 'unul',
  });
  assert.equal(files.length, 6);

  const categoryFiles = getCategoryJsonlFiles(files);
  assert.equal(categoryFiles.length, 4);
  for (const cf of categoryFiles) {
    assert.ok(cf.category);
    assert.equal(cf.entries?.length, cf.rowCount);
  }

  const jsonlFiles = files.filter((f) => f.path.endsWith('.jsonl'));
  assert.equal(jsonlFiles.length, 5); // 4 categories + 1 combined
  assert.ok(files.some((f) => f.path === 'DATASET_CARD.md'));
  assert.ok(files.some((f) => f.path === 'unul_all_dataset.jsonl'));

  for (const jf of jsonlFiles) {
    assert.ok(jf.rowCount > 0, `${jf.path} should contain at least 1 row`);
    const lines = jf.content.split('\n').filter(Boolean);
    assert.equal(lines.length, jf.rowCount);
    for (const line of lines) {
      const parsed = JSON.parse(line);
      assert.equal(Array.isArray(parsed.messages), true);
      assert.equal(parsed.messages.length, 3);
      assert.ok(parsed.metadata.source_ref);
    }
  }

  const zipBytes = buildJsonlPackZip(files);
  assert.equal(zipBytes[0], 0x50); // P
  assert.equal(zipBytes[1], 0x4b); // K
  assert.ok(zipBytes.length > 5000);
});

test('findRelevantReferences selects exact reference or topic-matched ground truth', () => {
  const exact = findRelevantReferences('code_gen', '', 'ref-tes-imah');
  assert.equal(exact[0]?.id, 'ref-tes-imah');

  const byTopic = findRelevantReferences('code_gen', 'portal utas paralel');
  assert.equal(byTopic[0]?.id, 'ref-tes-portal-utas');
});

test('hybrid static .jsonl.txt chunks + manifest.json deliver 1400 total rows (120 TS + 1280 static) with 0 critical errors', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestPath = path.join(publicDir, 'datasets', 'manifest.json');
  assert.equal(fs.existsSync(manifestPath), true, 'public/datasets/manifest.json must exist');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as StaticDatasetManifest;
  assert.equal(manifest.instantRowCount, 120);
  assert.equal(manifest.staticRowCount, 1280);
  assert.equal(manifest.totalRowCount, 1400);
  assert.equal(manifest.categories.code_gen.chunks.length, 6, 'code_gen static rows (512) must span 6 chunks (p001..p006)');
  assert.equal(manifest.categories.translation.chunks.length, 4, 'translation static rows (320) must span 4 chunks (p001..p004)');
  assert.equal(manifest.categories.debugging.chunks.length, 3, 'debugging static rows (256) must span 3 chunks (p001..p003)');
  assert.equal(manifest.categories.qa.chunks.length, 2, 'qa static rows (192) must span 2 chunks (p001..p002)');

  const staticEntries: DatasetEntry[] = [];
  const categories: DatasetCategory[] = ['code_gen', 'translation', 'debugging', 'qa'];
  const expectedTotals: Record<DatasetCategory, number> = {
    code_gen: 560,
    translation: 350,
    debugging: 280,
    qa: 210,
  };

  for (const cat of categories) {
    const catMeta = manifest.categories[cat];
    assert.equal(catMeta.totalRowCount, expectedTotals[cat]);
    assert.ok(catMeta.chunks.length >= 2);

    // Verify pre-built static category bundle exists and has exact total row count
    const bundleDiskPath = path.join(publicDir, catMeta.bundlePath.replace(/^\/+/, ''));
    assert.equal(fs.existsSync(bundleDiskPath), true, `Bundle ${catMeta.bundlePath} must exist`);
    const bundleText = fs.readFileSync(bundleDiskPath, 'utf8');
    assert.equal(
      /tkpaduharapankitagadingan/i.test(bundleText),
      false,
      `Bundle ${catMeta.bundlePath} must not contain temporary repo links`
    );
    const bundleLines = bundleText.split('\n').filter(Boolean);
    assert.equal(bundleLines.length, expectedTotals[cat]);

    for (const chunk of catMeta.chunks) {
      assert.ok(chunk.path.endsWith('.jsonl.txt'));
      const chunkDiskPath = path.join(publicDir, chunk.path.replace(/^\/+/, ''));
      assert.equal(fs.existsSync(chunkDiskPath), true, `Chunk ${chunk.path} must exist`);
      const chunkText = fs.readFileSync(chunkDiskPath, 'utf8');
      assert.equal(/tkpaduharapankitagadingan/i.test(chunkText), false);
      const parsed = parseStaticChunkJsonlText(chunkText);
      assert.equal(parsed.length, chunk.rowCount);
      staticEntries.push(...parsed);
    }
  }

  assert.equal(staticEntries.length, 1280);

  // Verify exact 320 ID / 320 EN / 320 JA / 320 ES split across static deep rows
  const staticLangs = { id: 0, en: 0, ja: 0, es: 0 };
  for (const entry of staticEntries) {
    staticLangs[detectDatasetEntryLanguage(entry)] += 1;
    const report = auditDatasetAccuracy({
      category: entry.category,
      code: entry.unulCode,
      userPrompt: entry.userPrompt,
      assistantResponse: entry.assistantResponse,
    });
    assert.equal(
      report.errorCount,
      0,
      `Static chunk entry ${entry.id} (${entry.title}) failed Enki audit: ${JSON.stringify(
        report.checks.filter((c) => !c.passed)
      )}`
    );
  }
  assert.deepEqual(staticLangs, { id: 320, en: 320, ja: 320, es: 320 });

  // Verify combined 1,400 rows exact 40/25/20/15% split & unique IDs
  const combined = [...EXPANDED_SEED_DATASET_ENTRIES, ...staticEntries];
  assert.equal(combined.length, 1400);
  assert.equal(new Set(combined.map((e) => e.id)).size, 1400);
  const stats = computeDatasetComposition(combined);
  for (const stat of stats) {
    assert.equal(stat.actualPercent, stat.targetPercent);
  }

  // Verify V7 creative expansion + V8 spectrum (beginner -> extreme, C patches, pentest, LLVM IR)
  const corpusBlob = combined.map((e) => `${e.userPrompt}\n${e.assistantResponse}`).join('\n');
  for (const token of [
    'eksekusi(',
    'waktu(',
    'ubah(',
    'enkripsi(',
    'dekripsi(',
    'ke_ascii(',
    'dari_ascii(',
    'bulatkan(',
    'ke_angka(',
    'huruf_kecil(',
    'ambil_array(',
    'tambah_array(',
    'debug(',
    'evaluasi(',
    'layar_kursor(',
    // V8 coverage: Enki C patches, pentest/sanitizers, LLVM IR, & beginner spectrum
    'patch_bug09_sowan_uaf.c',
    'atomic_fetch_add',
    'enki_tidur_ms',
    'evaluasi_literal_imah',
    '-fsanitize=address,undefined',
    'BUG-ENKI-10',
    'BUG-ENKI-14',
    'define i64 @unul_',
    'LLVMVerifyModule',
    'libunul_rt',
    'Halo Dunia UNUL!',
    '[Sangat Sederhana]',
  ]) {
    assert.ok(corpusBlob.includes(token), `Corpus must cover required UNUL/V8 token ${token}`);
  }

  // Verify pre-built 1,400-row ZIP archive
  const zipDiskPath = path.join(publicDir, manifest.allZipPath.replace(/^\/+/, ''));
  assert.equal(fs.existsSync(zipDiskPath), true, 'Pre-built 1,400-row ZIP archive must exist');
  const zipBuf = fs.readFileSync(zipDiskPath);
  assert.equal(zipBuf[0], 0x50); // P
  assert.equal(zipBuf[1], 0x4b); // K
  assert.ok(zipBuf.length > 50000);
});

