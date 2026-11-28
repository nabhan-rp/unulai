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
  type DatasetPromptLanguage,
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

  const langCounts: Record<DatasetPromptLanguage, number> = {
    id: 0,
    en: 0,
    ja: 0,
    es: 0,
    fr: 0,
    de: 0,
    zh: 0,
    ko: 0,
    ar: 0,
    jv: 0,
    su: 0,
    hi: 0,
  };
  for (const entry of EXPANDED_SEED_DATASET_ENTRIES) {
    langCounts[detectDatasetEntryLanguage(entry)] += 1;
  }
  assert.ok(langCounts.id >= 15, `Expected >= 15 Indonesian rows, got ${langCounts.id}`);
  assert.ok(langCounts.en >= 15, `Expected >= 15 English rows, got ${langCounts.en}`);
  assert.ok(langCounts.ja >= 15, `Expected >= 15 Japanese rows, got ${langCounts.ja}`);
  assert.ok(langCounts.es >= 15, `Expected >= 15 Spanish rows, got ${langCounts.es}`);
});

test('detectDatasetEntryLanguage cleanly separates all 12 languages (including AR/JV/SU/HI & FR/DE/ZH/KO)', () => {
  assert.equal(detectDatasetEntryLanguage({ title: '[ZH] [V10 · 极高复杂度] 使用 .unll 构建引擎', userPrompt: '请编写完整的 UNUL 程序。' }), 'zh');
  assert.equal(detectDatasetEntryLanguage({ title: '[JA] 量子シミュレーション', userPrompt: 'UNULで書いてください。' }), 'ja');
  assert.equal(detectDatasetEntryLanguage({ title: '[KO] [V10 · 초고급 복잡] UNUL 동시성 엔진', userPrompt: '완전한 UNUL 코드를 작성하세요.' }), 'ko');
  assert.equal(detectDatasetEntryLanguage({ title: '[FR] [V10 · Semi-Complexe] Pipeline CSV', userPrompt: 'Écrivez un programme UNUL complet.' }), 'fr');
  assert.equal(detectDatasetEntryLanguage({ title: '[DE] [V10 · Ultra-Komplex] Enki C Audit', userPrompt: 'Erstellen Sie ein vollständiges UNUL-Programm.' }), 'de');
  assert.equal(detectDatasetEntryLanguage({ title: '[AR] [V11 · متعدد اللغات] خزينة .anu', userPrompt: 'اكتب برنامج UNUL معياريًا.' }), 'ar');
  assert.equal(detectDatasetEntryLanguage({ title: '[JV] [V11 · Basa Jawa] Rekonsiliasi Buku Kas', userPrompt: 'Gawekna program UNUL modular.' }), 'jv');
  assert.equal(detectDatasetEntryLanguage({ title: '[SU] [V11 · Basa Sunda] Brankas .anu', userPrompt: 'Jieun program UNUL modular.' }), 'su');
  assert.equal(detectDatasetEntryLanguage({ title: '[HI] [V11 · हिन्दी] मॉड्यूलर IoT पाइपलाइन', userPrompt: 'एक UNUL प्रोग्राम लिखें।' }), 'hi');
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

test('hybrid static .jsonl.txt chunks + manifest.json deliver 3000 total rows (120 TS + 2880 static) across 12 languages with 0 critical errors', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const manifestPath = path.join(publicDir, 'datasets', 'manifest.json');
  assert.equal(fs.existsSync(manifestPath), true, 'public/datasets/manifest.json must exist');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as StaticDatasetManifest;
  assert.equal(manifest.version, '2.7.0');
  assert.equal(manifest.instantRowCount, 120);
  assert.equal(manifest.staticRowCount, 2880);
  assert.equal(manifest.totalRowCount, 3000);
  assert.deepEqual(manifest.languages, ['id', 'en', 'ja', 'es', 'fr', 'de', 'zh', 'ko', 'ar', 'jv', 'su', 'hi']);
  assert.equal(manifest.categories.code_gen.chunks.length, 12, 'code_gen static rows (1152) must span 12 chunks (p001..p012)');
  assert.equal(manifest.categories.translation.chunks.length, 8, 'translation static rows (720) must span 8 chunks (p001..p008)');
  assert.equal(manifest.categories.debugging.chunks.length, 6, 'debugging static rows (576) must span 6 chunks (p001..p006)');
  assert.equal(manifest.categories.qa.chunks.length, 5, 'qa static rows (432) must span 5 chunks (p001..p005)');

  const staticEntries: DatasetEntry[] = [];
  const categories: DatasetCategory[] = ['code_gen', 'translation', 'debugging', 'qa'];
  const expectedTotals: Record<DatasetCategory, number> = {
    code_gen: 1200,
    translation: 750,
    debugging: 600,
    qa: 450,
  };

  for (const cat of categories) {
    const catMeta = manifest.categories[cat];
    assert.equal(catMeta.totalRowCount, expectedTotals[cat]);
    assert.ok(catMeta.chunks.length >= 4);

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

  assert.equal(staticEntries.length, 2880);

  // Verify exact 12-language split across 2,880 static deep rows (V12 adds +50 rows to every one of the 12 languages)
  const staticLangs: Record<DatasetPromptLanguage, number> = {
    id: 0,
    en: 0,
    ja: 0,
    es: 0,
    fr: 0,
    de: 0,
    zh: 0,
    ko: 0,
    ar: 0,
    jv: 0,
    su: 0,
    hi: 0,
  };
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
  assert.deepEqual(staticLangs, {
    id: 590,
    en: 590,
    ja: 390,
    es: 390,
    fr: 120,
    de: 120,
    zh: 120,
    ko: 120,
    ar: 110,
    jv: 110,
    su: 110,
    hi: 110,
  });

  // Verify combined 3,000 rows exact 40/25/20/15% split & unique IDs
  const combined = [...EXPANDED_SEED_DATASET_ENTRIES, ...staticEntries];
  assert.equal(combined.length, 3000);
  assert.equal(new Set(combined.map((e) => e.id)).size, 3000);
  const stats = computeDatasetComposition(combined);
  for (const stat of stats) {
    assert.equal(stat.actualPercent, stat.targetPercent);
  }

  // Verify V7 creative + V8 spectrum + V9 intermediate + V10 multilingual high-complexity (FR/DE/ZH/KO, 4 tiers)
  const corpusBlob = combined.map((e) => `${e.title}\n${e.userPrompt}\n${e.assistantResponse}`).join('\n');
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
    // V9 intermediate coverage (5 balanced daily domains)
    '[Menengah · Algoritma & Teks]',
    '[Intermediate · CLI, .unll & .imah]',
    '[Menengah · HTTP, Auth & Kripto]',
    '[Intermediate · Refactoring & Clean Patterns]',
    '[Menengah · Komponen TUI & OTIM/SNUL]',
    'render_progress(',
    'tugas.otim',
    'saring_imah.unul',
    // V10 multilingual high-complexity coverage (FR, DE, ZH, KO across 4 tiers)
    '[V10 · Semi-Complexe]',
    '[V10 · Semi-Komplex]',
    '[V10 · 半复杂]',
    '[V10 · 세미 복잡]',
    '[V10 · Complexe]',
    '[V10 · Komplex]',
    '[V10 · 复杂]',
    '[V10 · 복잡]',
    '[V10 · Complexité Élevée]',
    '[V10 · Hochkomplex]',
    '[V10 · 高复杂度]',
    '[V10 · 고급 복잡]',
    '[V10 · Ultra-Complexe]',
    '[V10 · Ultra-Komplex]',
    '[V10 · 极高复杂度]',
    '[V10 · 초고급 복잡]',
    // V11 12-language coverage (including AR, JV, SU, HI)
    '[V11 · متعدد اللغات]',
    '[V11 · Basa Jawa]',
    '[V11 · Basa Sunda]',
    '[V11 · हिन्दी]',
    'BUG-ENKI-19',
    'BUG-ENKI-22',
    'BUG-ENKI-23',
    'BUG-ENKI-24',
    // V12 12-language (+600 rows, 50/lang) verified Enki C coverage
    '[V12',
    'enkripsi_berkas(',
    'dekripsi_berkas(',
    'layar_cetak(',
  ]) {
    assert.ok(corpusBlob.includes(token), `Corpus must cover required UNUL/V8/V9/V10/V11/V12 token ${token}`);
  }

  // Verify pre-built 3,000-row ZIP archive
  const zipDiskPath = path.join(publicDir, manifest.allZipPath.replace(/^\/+/, ''));
  assert.equal(fs.existsSync(zipDiskPath), true, 'Pre-built 3,000-row ZIP archive must exist');
  const zipBuf = fs.readFileSync(zipDiskPath);
  assert.equal(zipBuf[0], 0x50); // P
  assert.equal(zipBuf[1], 0x4b); // K
  assert.ok(zipBuf.length > 50000);
});

