import fs from 'node:fs';
import path from 'node:path';
import type { DatasetCategory, DatasetEntry } from '../lib/ai-pipeline';
import {
  EXPANDED_SEED_DATASET_ENTRIES,
  auditDatasetAccuracy,
  buildChatMlDatasetRow,
  buildJsonlDownloadPackage,
  buildJsonlPackZip,
  countSystemPromptVariants,
  detectDatasetEntryLanguage,
  type DatasetPromptLanguage,
} from '../lib/unul-dataset-library';
import type {
  StaticCategoryManifest,
  StaticChunkDescriptor,
  StaticDatasetManifest,
} from '../lib/unul-static-chunks';
import { DEEP_STATIC_CODEGEN_ENTRIES } from './deep-static-codegen';
import { DEEP_STATIC_OTHER_ENTRIES } from './deep-static-other';
import { DEEP_STATIC_V2_TRIINTERFACE_ENTRIES } from './deep-static-v2-triinterface';
import { DEEP_STATIC_V3_RAYLIB_TUI_IMAH_ENTRIES } from './deep-static-v3-raylib-tui-imah';
import { DEEP_STATIC_V4_CLI_TUI_GUI_IMAH_ENTRIES } from './deep-static-v4-cli-tui-gui-imah';
import { DEEP_STATIC_V5_CODEGEN_ENTRIES } from './deep-static-v5-codegen';
import { DEEP_STATIC_V5_OTHER_ENTRIES } from './deep-static-v5-other';
import { DEEP_STATIC_V6_CODEGEN_ENTRIES } from './deep-static-v6-codegen';
import { DEEP_STATIC_V6_OTHER_ENTRIES } from './deep-static-v6-other';
import { DEEP_STATIC_V7_CODEGEN_ENTRIES } from './deep-static-v7-codegen';
import { DEEP_STATIC_V7_TRANSLATION_ENTRIES } from './deep-static-v7-translation';
import { DEEP_STATIC_V7_DEBUGGING_QA_ENTRIES } from './deep-static-v7-debugging-qa';
import { DEEP_STATIC_V8_CODEGEN_ENTRIES } from './deep-static-v8-codegen';
import { DEEP_STATIC_V8_TRANSLATION_ENTRIES } from './deep-static-v8-translation';
import { DEEP_STATIC_V8_DEBUGGING_ENTRIES } from './deep-static-v8-debugging';
import { DEEP_STATIC_V8_QA_ENTRIES } from './deep-static-v8-qa';
import { DEEP_STATIC_V9_CODEGEN_PART_A } from './deep-static-v9-codegen-a';
import { DEEP_STATIC_V9_CODEGEN_PART_B } from './deep-static-v9-codegen-b';
import { DEEP_STATIC_V9_TRANSLATION_ENTRIES } from './deep-static-v9-translation';
import { DEEP_STATIC_V9_DEBUGGING_ENTRIES } from './deep-static-v9-debugging';
import { DEEP_STATIC_V9_QA_ENTRIES } from './deep-static-v9-qa';
import { DEEP_STATIC_V10_CODEGEN_ENTRIES } from './deep-static-v10-codegen';
import { DEEP_STATIC_V10_TRANSLATION_ENTRIES } from './deep-static-v10-translation';
import { DEEP_STATIC_V10_DEBUGGING_ENTRIES } from './deep-static-v10-debugging';
import { DEEP_STATIC_V10_QA_ENTRIES } from './deep-static-v10-qa';
import { DEEP_STATIC_V11_CODEGEN_ENTRIES } from './deep-static-v11-codegen';
import { DEEP_STATIC_V11_TRANSLATION_ENTRIES } from './deep-static-v11-translation';
import { DEEP_STATIC_V11_DEBUGGING_ENTRIES } from './deep-static-v11-debugging';
import { DEEP_STATIC_V11_QA_ENTRIES } from './deep-static-v11-qa';
import { DEEP_STATIC_V12_CODEGEN_ENTRIES } from './deep-static-v12-codegen';
import { DEEP_STATIC_V12_TRANSLATION_ENTRIES } from './deep-static-v12-translation';
import { DEEP_STATIC_V12_DEBUGGING_ENTRIES } from './deep-static-v12-debugging';
import { DEEP_STATIC_V12_QA_ENTRIES } from './deep-static-v12-qa';

const CHUNK_SIZE = 100;
const PUBLIC_DATASETS_DIR = path.resolve(process.cwd(), 'public', 'datasets');
const CHUNKS_DIR = path.join(PUBLIC_DATASETS_DIR, 'chunks');
const BUNDLES_DIR = path.join(PUBLIC_DATASETS_DIR, 'bundles');

const CATEGORY_META: Record<
  DatasetCategory,
  { label: string; bundleFile: string; expectedInstant: number; expectedStatic: number }
> = {
  code_gen: {
    label: 'Generasi Kode',
    bundleFile: '01_generasi_kode.jsonl',
    expectedInstant: 48,
    expectedStatic: 1152,
  },
  translation: {
    label: 'Translasi C/Python',
    bundleFile: '02_translasi_c_python.jsonl',
    expectedInstant: 30,
    expectedStatic: 720,
  },
  debugging: {
    label: 'Perbaikan Kiamat',
    bundleFile: '03_perbaikan_kiamat.jsonl',
    expectedInstant: 24,
    expectedStatic: 576,
  },
  qa: {
    label: 'Konsep & Arsitektur',
    bundleFile: '04_konsep_arsitektur.jsonl',
    expectedInstant: 18,
    expectedStatic: 432,
  },
};

function serializeStaticChunkRow(entry: DatasetEntry): string {
  return JSON.stringify(buildChatMlDatasetRow(entry, { includeExtendedMetadata: true }));
}

function countLanguages(entries: DatasetEntry[]): Record<DatasetPromptLanguage, number> {
  const counts: Record<DatasetPromptLanguage, number> = {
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
  for (const entry of entries) {
    counts[detectDatasetEntryLanguage(entry)] += 1;
  }
  return counts;
}

function main() {
  const instantEntries: DatasetEntry[] = [...EXPANDED_SEED_DATASET_ENTRIES];
  const staticEntries: DatasetEntry[] = [
    ...DEEP_STATIC_CODEGEN_ENTRIES,
    ...DEEP_STATIC_OTHER_ENTRIES,
    ...DEEP_STATIC_V2_TRIINTERFACE_ENTRIES,
    ...DEEP_STATIC_V3_RAYLIB_TUI_IMAH_ENTRIES,
    ...DEEP_STATIC_V4_CLI_TUI_GUI_IMAH_ENTRIES,
    ...DEEP_STATIC_V5_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V5_OTHER_ENTRIES,
    ...DEEP_STATIC_V6_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V6_OTHER_ENTRIES,
    ...DEEP_STATIC_V7_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V7_TRANSLATION_ENTRIES,
    ...DEEP_STATIC_V7_DEBUGGING_QA_ENTRIES,
    ...DEEP_STATIC_V8_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V8_TRANSLATION_ENTRIES,
    ...DEEP_STATIC_V8_DEBUGGING_ENTRIES,
    ...DEEP_STATIC_V8_QA_ENTRIES,
    ...DEEP_STATIC_V9_CODEGEN_PART_A,
    ...DEEP_STATIC_V9_CODEGEN_PART_B,
    ...DEEP_STATIC_V9_TRANSLATION_ENTRIES,
    ...DEEP_STATIC_V9_DEBUGGING_ENTRIES,
    ...DEEP_STATIC_V9_QA_ENTRIES,
    ...DEEP_STATIC_V10_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V10_TRANSLATION_ENTRIES,
    ...DEEP_STATIC_V10_DEBUGGING_ENTRIES,
    ...DEEP_STATIC_V10_QA_ENTRIES,
    ...DEEP_STATIC_V11_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V11_TRANSLATION_ENTRIES,
    ...DEEP_STATIC_V11_DEBUGGING_ENTRIES,
    ...DEEP_STATIC_V11_QA_ENTRIES,
    ...DEEP_STATIC_V12_CODEGEN_ENTRIES,
    ...DEEP_STATIC_V12_TRANSLATION_ENTRIES,
    ...DEEP_STATIC_V12_DEBUGGING_ENTRIES,
    ...DEEP_STATIC_V12_QA_ENTRIES,
  ];
  const allEntries: DatasetEntry[] = [...instantEntries, ...staticEntries];

  console.log(
    `Validating hybrid dataset: ${instantEntries.length} instant TS + ${staticEntries.length} static .jsonl.txt = ${allEntries.length} total rows...`
  );

  // 1. Validate unique IDs
  const seenIds = new Set<string>();
  const duplicateIds: string[] = [];
  for (const entry of allEntries) {
    if (seenIds.has(entry.id)) {
      duplicateIds.push(entry.id);
    }
    seenIds.add(entry.id);
  }
  if (duplicateIds.length > 0) {
    throw new Error(`Duplicate dataset entry IDs detected: ${duplicateIds.join(', ')}`);
  }

  // 2. Validate exact counts & zero forbidden temporary links
  if (instantEntries.length !== 120) {
    throw new Error(`Expected 120 instant TS rows, got ${instantEntries.length}`);
  }
  if (staticEntries.length !== 2880) {
    throw new Error(`Expected 2880 static chunk rows, got ${staticEntries.length}`);
  }

  const failures: string[] = [];
  for (const entry of allEntries) {
    const serializedRaw = JSON.stringify(entry);
    if (/tkpaduharapankitagadingan/i.test(serializedRaw)) {
      failures.push(`[${entry.id}] Contains forbidden temporary repository link.`);
      continue;
    }

    const report = auditDatasetAccuracy({
      category: entry.category,
      code: entry.unulCode,
      userPrompt: entry.userPrompt,
      assistantResponse: entry.assistantResponse,
    });

    if (report.errorCount > 0) {
      const failedChecks = report.checks
        .filter((c) => !c.passed && c.severity === 'error')
        .map((c) => `${c.id}: ${c.detail}`)
        .join(' | ');
      failures.push(`[${entry.id}] ${entry.title} -> ${failedChecks}`);
    }
  }

  if (failures.length > 0) {
    console.error(`\nEnki Audit FAILED on ${failures.length} entries:\n`);
    for (const msg of failures) {
      console.error(`  - ${msg}`);
    }
    process.exit(1);
  }

  console.log(`Enki Accuracy Audit PASSED: ${allEntries.length}/${allEntries.length} rows (0 critical errors).`);

  // 3. Clean & create /public/datasets directories
  fs.rmSync(PUBLIC_DATASETS_DIR, { recursive: true, force: true });
  fs.mkdirSync(CHUNKS_DIR, { recursive: true });
  fs.mkdirSync(BUNDLES_DIR, { recursive: true });

  // 4. Write full 240-row category bundles + unified ZIP archive
  const fullPackageFiles = buildJsonlDownloadPackage(allEntries, {
    onlyVerified: false,
    prefix: 'unul',
  });
  const fullZipBytes = buildJsonlPackZip(fullPackageFiles);
  const allZipDiskPath = path.join(BUNDLES_DIR, 'unul-dataset-all.zip');
  fs.writeFileSync(allZipDiskPath, fullZipBytes);

  const bundleSizes: Partial<Record<DatasetCategory, number>> = {};
  for (const pkgFile of fullPackageFiles) {
    if (!pkgFile.category) continue;
    const bundleFileName = CATEGORY_META[pkgFile.category].bundleFile;
    const bundleDiskPath = path.join(BUNDLES_DIR, bundleFileName);
    fs.writeFileSync(bundleDiskPath, pkgFile.content, 'utf8');
    bundleSizes[pkgFile.category] = Buffer.byteLength(pkgFile.content, 'utf8');
  }

  // 5. Write chunked .jsonl.txt files per category (rows beyond the 120 instant TS seed)
  const categoriesManifest = {} as Record<DatasetCategory, StaticCategoryManifest>;
  const categoryOrder: DatasetCategory[] = ['code_gen', 'translation', 'debugging', 'qa'];

  for (const cat of categoryOrder) {
    const meta = CATEGORY_META[cat];
    const catInstant = instantEntries.filter((e) => e.category === cat);
    const catStatic = staticEntries.filter((e) => e.category === cat);

    if (catInstant.length !== meta.expectedInstant) {
      throw new Error(`Category ${cat}: expected ${meta.expectedInstant} instant rows, got ${catInstant.length}`);
    }
    if (catStatic.length !== meta.expectedStatic) {
      throw new Error(`Category ${cat}: expected ${meta.expectedStatic} static rows, got ${catStatic.length}`);
    }

    const catChunkDir = path.join(CHUNKS_DIR, cat);
    fs.mkdirSync(catChunkDir, { recursive: true });

    const chunkDescriptors: StaticChunkDescriptor[] = [];
    for (let offset = 0; offset < catStatic.length; offset += CHUNK_SIZE) {
      const slice = catStatic.slice(offset, offset + CHUNK_SIZE);
      const chunkNum = Math.floor(offset / CHUNK_SIZE) + 1;
      const chunkFileName = `p${String(chunkNum).padStart(3, '0')}.jsonl.txt`;
      const chunkDiskPath = path.join(catChunkDir, chunkFileName);
      const chunkPublicPath = `/datasets/chunks/${cat}/${chunkFileName}`;

      const chunkText = slice.map(serializeStaticChunkRow).join('\n');
      fs.writeFileSync(chunkDiskPath, chunkText, 'utf8');
      const sizeBytes = Buffer.byteLength(chunkText, 'utf8');

      chunkDescriptors.push({
        id: `${cat}-p${String(chunkNum).padStart(3, '0')}`,
        category: cat,
        path: chunkPublicPath,
        startIndex: offset,
        rowCount: slice.length,
        sizeBytes,
        langCounts: countLanguages(slice),
      });
    }

    categoriesManifest[cat] = {
      category: cat,
      label: meta.label,
      instantRowCount: catInstant.length,
      staticRowCount: catStatic.length,
      totalRowCount: catInstant.length + catStatic.length,
      bundlePath: `/datasets/bundles/${meta.bundleFile}`,
      bundleSizeBytes: bundleSizes[cat] ?? 0,
      chunks: chunkDescriptors,
    };
  }

  // 6. Write manifest.json
  const systemPromptVariants = countSystemPromptVariants(allEntries);
  const manifest: StaticDatasetManifest = {
    version: '2.7.0',
    generatedAt: '2026-12-07',
    chunkSize: CHUNK_SIZE,
    instantRowCount: instantEntries.length,
    staticRowCount: staticEntries.length,
    totalRowCount: allEntries.length,
    allZipPath: '/datasets/bundles/unul-dataset-all.zip',
    allZipSizeBytes: fullZipBytes.byteLength,
    languages: ['id', 'en', 'ja', 'es', 'fr', 'de', 'zh', 'ko', 'ar', 'jv', 'su', 'hi'],
    systemPromptVariants,
    categories: categoriesManifest,
  };

  const manifestDiskPath = path.join(PUBLIC_DATASETS_DIR, 'manifest.json');
  fs.writeFileSync(manifestDiskPath, JSON.stringify(manifest, null, 2), 'utf8');

  const staticLangTotals = countLanguages(staticEntries);
  const pct = (n: number) => ((n / allEntries.length) * 100).toFixed(2);
  console.log('\nStatic dataset build complete:');
  console.log(`  Manifest: public/datasets/manifest.json`);
  console.log(`  All ZIP:  public/datasets/bundles/unul-dataset-all.zip (${(fullZipBytes.byteLength / 1024).toFixed(1)} KB)`);
  console.log(
    `  System Prompt Variants (3000 rows): minimal_localized=${systemPromptVariants.minimal_localized} (${pct(systemPromptVariants.minimal_localized)}%), generic=${systemPromptVariants.generic} (${pct(systemPromptVariants.generic)}%), omitted=${systemPromptVariants.omitted} (${pct(systemPromptVariants.omitted)}%), full_ground_truth=${systemPromptVariants.full_ground_truth} (${pct(systemPromptVariants.full_ground_truth)}%)`
  );
  console.log(
    `  Static languages: ID=${staticLangTotals.id}, EN=${staticLangTotals.en}, JA=${staticLangTotals.ja}, ES=${staticLangTotals.es}, FR=${staticLangTotals.fr}, DE=${staticLangTotals.de}, ZH=${staticLangTotals.zh}, KO=${staticLangTotals.ko}, AR=${staticLangTotals.ar}, JV=${staticLangTotals.jv}, SU=${staticLangTotals.su}, HI=${staticLangTotals.hi}`
  );
  for (const cat of categoryOrder) {
    const cm = categoriesManifest[cat];
    console.log(
      `  - ${cat}: ${cm.instantRowCount} instant + ${cm.staticRowCount} static = ${cm.totalRowCount} rows (${cm.chunks.length} chunk .jsonl.txt, bundle ${(cm.bundleSizeBytes / 1024).toFixed(1)} KB)`
    );
  }
}

main();
