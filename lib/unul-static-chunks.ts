import type { DatasetCategory, DatasetEntry } from './ai-pipeline';
import { withBasePath, getClientBasePath } from './deploy-config';
import {
  normalizeDatasetSourceRef,
  type DatasetPromptLanguage,
  type SystemPromptVariant,
  type SystemPromptVariantCounts,
} from './unul-dataset-library';

export interface StaticChunkDescriptor {
  id: string;
  category: DatasetCategory;
  path: string;
  startIndex: number; // 0-based offset within the static portion of this category
  rowCount: number;
  sizeBytes: number;
  langCounts: Record<DatasetPromptLanguage, number>;
}

export interface StaticCategoryManifest {
  category: DatasetCategory;
  label: string;
  instantRowCount: number;
  staticRowCount: number;
  totalRowCount: number;
  bundlePath: string;
  bundleSizeBytes: number;
  chunks: StaticChunkDescriptor[];
}

export interface StaticDatasetManifest {
  version: string;
  generatedAt: string;
  chunkSize: number;
  instantRowCount: number;
  staticRowCount: number;
  totalRowCount: number;
  allZipPath: string;
  allZipSizeBytes: number;
  languages: DatasetPromptLanguage[];
  systemPromptVariants?: SystemPromptVariantCounts;
  categories: Record<DatasetCategory, StaticCategoryManifest>;
}

/**
 * Metadata ringan (< 2 KB) yang mencerminkan arsip statis pre-built di /public/datasets/.
 * Tidak memuat satu pun isi kode/prompt chunk statis ke dalam JS bundle.
 */
export const STATIC_MANIFEST_FALLBACK: StaticDatasetManifest = {
  version: '2.7.0',
  generatedAt: '2026-12-07',
  chunkSize: 100,
  instantRowCount: 120,
  staticRowCount: 2880,
  totalRowCount: 3000,
  allZipPath: '/datasets/bundles/unul-dataset-all.zip',
  allZipSizeBytes: 10439390,
  languages: ['id', 'en', 'ja', 'es', 'fr', 'de', 'zh', 'ko', 'ar', 'jv', 'su', 'hi'],
  systemPromptVariants: {
    minimal_localized: 1490,
    generic: 623,
    omitted: 282,
    full_ground_truth: 605,
  },
  categories: {
    code_gen: {
      category: 'code_gen',
      label: 'Generasi Kode',
      instantRowCount: 48,
      staticRowCount: 1152,
      totalRowCount: 1200,
      bundlePath: '/datasets/bundles/01_generasi_kode.jsonl',
      bundleSizeBytes: 2873351,
      chunks: [
        {
          id: 'code_gen-p001',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 353002,
          langCounts: { id: 28, en: 28, ja: 22, es: 22, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p002',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 393111,
          langCounts: { id: 28, en: 20, ja: 26, es: 26, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p003',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 411122,
          langCounts: { id: 32, en: 40, ja: 28, es: 0, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p004',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 100,
          sizeBytes: 285466,
          langCounts: { id: 12, en: 12, ja: 24, es: 52, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p005',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p005.jsonl.txt',
          startIndex: 400,
          rowCount: 100,
          sizeBytes: 205110,
          langCounts: { id: 25, en: 25, ja: 25, es: 25, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p006',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p006.jsonl.txt',
          startIndex: 500,
          rowCount: 100,
          sizeBytes: 210989,
          langCounts: { id: 47, en: 47, ja: 3, es: 3, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p007',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p007.jsonl.txt',
          startIndex: 600,
          rowCount: 100,
          sizeBytes: 222465,
          langCounts: { id: 36, en: 36, ja: 0, es: 0, fr: 7, de: 7, zh: 7, ko: 7, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'code_gen-p008',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p008.jsonl.txt',
          startIndex: 700,
          rowCount: 100,
          sizeBytes: 255499,
          langCounts: { id: 4, en: 4, ja: 4, es: 4, fr: 17, de: 17, zh: 17, ko: 17, ar: 4, jv: 4, su: 4, hi: 4 },
        },
        {
          id: 'code_gen-p009',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p009.jsonl.txt',
          startIndex: 800,
          rowCount: 100,
          sizeBytes: 186337,
          langCounts: { id: 4, en: 4, ja: 4, es: 4, fr: 4, de: 4, zh: 4, ko: 4, ar: 17, jv: 17, su: 17, hi: 17 },
        },
        {
          id: 'code_gen-p010',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p010.jsonl.txt',
          startIndex: 900,
          rowCount: 100,
          sizeBytes: 215109,
          langCounts: { id: 8, en: 8, ja: 8, es: 8, fr: 7, de: 7, zh: 7, ko: 7, ar: 10, jv: 10, su: 10, hi: 10 },
        },
        {
          id: 'code_gen-p011',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p011.jsonl.txt',
          startIndex: 1000,
          rowCount: 100,
          sizeBytes: 199662,
          langCounts: { id: 8, en: 8, ja: 8, es: 8, fr: 9, de: 9, zh: 9, ko: 9, ar: 8, jv: 8, su: 8, hi: 8 },
        },
        {
          id: 'code_gen-p012',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p012.jsonl.txt',
          startIndex: 1100,
          rowCount: 52,
          sizeBytes: 111256,
          langCounts: { id: 4, en: 4, ja: 4, es: 4, fr: 4, de: 4, zh: 4, ko: 4, ar: 5, jv: 5, su: 5, hi: 5 },
        },
      ],
    },
    translation: {
      category: 'translation',
      label: 'Translasi C/Python',
      instantRowCount: 30,
      staticRowCount: 720,
      totalRowCount: 750,
      bundlePath: '/datasets/bundles/02_translasi_c_python.jsonl',
      bundleSizeBytes: 1510328,
      chunks: [
        {
          id: 'translation-p001',
          category: 'translation',
          path: '/datasets/chunks/translation/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 300144,
          langCounts: { id: 30, en: 25, ja: 23, es: 22, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'translation-p002',
          category: 'translation',
          path: '/datasets/chunks/translation/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 344103,
          langCounts: { id: 22, en: 26, ja: 26, es: 26, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'translation-p003',
          category: 'translation',
          path: '/datasets/chunks/translation/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 208714,
          langCounts: { id: 25, en: 25, ja: 25, es: 25, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'translation-p004',
          category: 'translation',
          path: '/datasets/chunks/translation/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 100,
          sizeBytes: 180512,
          langCounts: { id: 45, en: 45, ja: 5, es: 5, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'translation-p005',
          category: 'translation',
          path: '/datasets/chunks/translation/p005.jsonl.txt',
          startIndex: 400,
          rowCount: 100,
          sizeBytes: 195296,
          langCounts: { id: 13, en: 13, ja: 3, es: 3, fr: 16, de: 16, zh: 14, ko: 14, ar: 2, jv: 2, su: 2, hi: 2 },
        },
        {
          id: 'translation-p006',
          category: 'translation',
          path: '/datasets/chunks/translation/p006.jsonl.txt',
          startIndex: 500,
          rowCount: 100,
          sizeBytes: 176744,
          langCounts: { id: 5, en: 5, ja: 5, es: 5, fr: 5, de: 5, zh: 5, ko: 5, ar: 15, jv: 15, su: 15, hi: 15 },
        },
        {
          id: 'translation-p007',
          category: 'translation',
          path: '/datasets/chunks/translation/p007.jsonl.txt',
          startIndex: 600,
          rowCount: 100,
          sizeBytes: 179379,
          langCounts: { id: 8, en: 8, ja: 8, es: 8, fr: 8, de: 8, zh: 9, ko: 9, ar: 9, jv: 9, su: 8, hi: 8 },
        },
        {
          id: 'translation-p008',
          category: 'translation',
          path: '/datasets/chunks/translation/p008.jsonl.txt',
          startIndex: 700,
          rowCount: 20,
          sizeBytes: 39539,
          langCounts: { id: 2, en: 2, ja: 2, es: 2, fr: 2, de: 2, zh: 1, ko: 1, ar: 1, jv: 1, su: 2, hi: 2 },
        },
      ],
    },
    debugging: {
      category: 'debugging',
      label: 'Perbaikan Kiamat',
      instantRowCount: 24,
      staticRowCount: 576,
      totalRowCount: 600,
      bundlePath: '/datasets/bundles/03_perbaikan_kiamat.jsonl',
      bundleSizeBytes: 1066602,
      chunks: [
        {
          id: 'debugging-p001',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 236951,
          langCounts: { id: 28, en: 24, ja: 24, es: 24, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'debugging-p002',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 202486,
          langCounts: { id: 22, en: 26, ja: 26, es: 26, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'debugging-p003',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 214467,
          langCounts: { id: 36, en: 36, ja: 14, es: 14, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'debugging-p004',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 100,
          sizeBytes: 185285,
          langCounts: { id: 20, en: 20, ja: 2, es: 2, fr: 12, de: 12, zh: 12, ko: 12, ar: 2, jv: 2, su: 2, hi: 2 },
        },
        {
          id: 'debugging-p005',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p005.jsonl.txt',
          startIndex: 400,
          rowCount: 100,
          sizeBytes: 177225,
          langCounts: { id: 6, en: 6, ja: 6, es: 6, fr: 6, de: 6, zh: 6, ko: 6, ar: 13, jv: 13, su: 13, hi: 13 },
        },
        {
          id: 'debugging-p006',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p006.jsonl.txt',
          startIndex: 500,
          rowCount: 76,
          sizeBytes: 140852,
          langCounts: { id: 6, en: 6, ja: 6, es: 6, fr: 6, de: 6, zh: 6, ko: 6, ar: 7, jv: 7, su: 7, hi: 7 },
        },
      ],
    },
    qa: {
      category: 'qa',
      label: 'Konsep & Arsitektur',
      instantRowCount: 18,
      staticRowCount: 432,
      totalRowCount: 450,
      bundlePath: '/datasets/bundles/04_konsep_arsitektur.jsonl',
      bundleSizeBytes: 637299,
      chunks: [
        {
          id: 'qa-p001',
          category: 'qa',
          path: '/datasets/chunks/qa/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 181759,
          langCounts: { id: 31, en: 30, ja: 19, es: 20, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'qa-p002',
          category: 'qa',
          path: '/datasets/chunks/qa/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 154307,
          langCounts: { id: 19, en: 21, ja: 30, es: 30, fr: 0, de: 0, zh: 0, ko: 0, ar: 0, jv: 0, su: 0, hi: 0 },
        },
        {
          id: 'qa-p003',
          category: 'qa',
          path: '/datasets/chunks/qa/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 163480,
          langCounts: { id: 28, en: 28, ja: 2, es: 2, fr: 9, de: 9, zh: 9, ko: 9, ar: 1, jv: 1, su: 1, hi: 1 },
        },
        {
          id: 'qa-p004',
          category: 'qa',
          path: '/datasets/chunks/qa/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 100,
          sizeBytes: 154273,
          langCounts: { id: 6, en: 6, ja: 6, es: 6, fr: 6, de: 6, zh: 7, ko: 7, ar: 13, jv: 13, su: 12, hi: 12 },
        },
        {
          id: 'qa-p005',
          category: 'qa',
          path: '/datasets/chunks/qa/p005.jsonl.txt',
          startIndex: 400,
          rowCount: 32,
          sizeBytes: 50070,
          langCounts: { id: 2, en: 2, ja: 2, es: 2, fr: 2, de: 2, zh: 3, ko: 3, ar: 3, jv: 3, su: 4, hi: 4 },
        },
      ],
    },
  },
};

export function resolveStaticDatasetUrl(assetPath: string): string {
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  if (typeof window === 'undefined') return normalized;
  return withBasePath(normalized, getClientBasePath());
}

/**
 * Ekstrak blok kode ```unul ... ``` utama (program datang...pergi) dari jawaban assistant
 * meskipun jawaban multi-file juga menyertakan modul pustaka .unll.
 */
function extractPrimaryUnulBlock(markdown: string): string | undefined {
  const matches = Array.from(markdown.matchAll(/```unul\s*\n([\s\S]*?)```/gi))
    .map((m) => m[1].trim())
    .filter(Boolean);
  if (matches.length === 0) return undefined;
  const executableBlock = matches.find((block) => /\bdatang\b/.test(block) && /\bpergi\b/.test(block));
  return executableBlock ?? matches[matches.length - 1];
}

/**
 * Mengurai berkas chunk .jsonl.txt (ChatML JSONL) menjadi daftar DatasetEntry
 * siap tampil tanpa menyimpan cache jangka panjang.
 */
export function parseStaticChunkJsonlText(jsonlText: string): DatasetEntry[] {
  const lines = jsonlText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const entries: DatasetEntry[] = [];
  for (let i = 0; i < lines.length; i++) {
    try {
      const parsed = JSON.parse(lines[i]) as {
        messages?: Array<{ role: string; content: string }>;
        metadata?: {
          id?: string;
          title?: string;
          category?: DatasetCategory;
          status?: DatasetEntry['status'];
          source?: DatasetEntry['sourceOrigin'];
          source_ref?: string;
          system_prompt_variant?: SystemPromptVariant;
          compiler_summary?: string;
          created_at?: string;
        };
      };
      const msgs = Array.isArray(parsed.messages) ? parsed.messages : [];
      const userMsg = msgs.find((m) => m.role === 'user')?.content ?? '';
      const assistantMsg = msgs.find((m) => m.role === 'assistant')?.content ?? '';
      const meta = parsed.metadata ?? {};
      const category: DatasetCategory = meta.category ?? 'code_gen';
      const unulCode = category === 'qa' ? undefined : extractPrimaryUnulBlock(assistantMsg);

      entries.push({
        id: meta.id ?? `static-row-${i + 1}`,
        category,
        title: meta.title ?? userMsg.slice(0, 88),
        userPrompt: userMsg,
        assistantResponse: assistantMsg,
        unulCode,
        sourceOrigin: meta.source ?? 'seed',
        sourceRef: normalizeDatasetSourceRef(meta.source_ref),
        systemPromptVariant: meta.system_prompt_variant,
        status: meta.status ?? (category === 'qa' ? 'conceptual' : 'verified'),
        compilerSummary:
          meta.compiler_summary ?? 'Terverifikasi Enki Engine (Arsip Chunk Statis .jsonl.txt).',
        createdAt: meta.created_at ?? '2026-11-25',
      });
    } catch {
      // Skip malformed lines cleanly
    }
  }
  return entries;
}

/**
 * Mengambil manifest.json ringan (~2 KB) dengan cache: 'no-store' agar pembaruan chunk
 * selalu segar dan tidak menumpuk di cache WebView.
 */
export async function fetchStaticDatasetManifest(
  signal?: AbortSignal
): Promise<StaticDatasetManifest> {
  try {
    const res = await fetch(resolveStaticDatasetUrl('/datasets/manifest.json'), {
      cache: 'no-store',
      signal,
    });
    if (!res.ok) return STATIC_MANIFEST_FALLBACK;
    const data = (await res.json()) as StaticDatasetManifest;
    if (!data || !data.categories || !data.totalRowCount) {
      return STATIC_MANIFEST_FALLBACK;
    }
    return data;
  } catch {
    return STATIC_MANIFEST_FALLBACK;
  }
}

/**
 * Mengambil tepat 1 berkas chunk .jsonl.txt dengan cache: 'no-store' agar browser
 * tidak menimbun chunk lama di Cache Storage / WebView.
 */
export async function fetchSingleStaticChunk(
  chunkPath: string,
  signal?: AbortSignal
): Promise<DatasetEntry[]> {
  const res = await fetch(resolveStaticDatasetUrl(chunkPath), {
    cache: 'no-store',
    signal,
  });
  if (!res.ok) {
    throw new Error(`Gagal memuat chunk statis (${res.status}): ${chunkPath}`);
  }
  const text = await res.text();
  return parseStaticChunkJsonlText(text);
}

/**
 * Hapus entri lama dari Browser Cache API (jika WebView/PWA pernah menyimpan chunk lama).
 */
export async function purgeStaleBrowserDatasetCaches(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const keys = await window.caches.keys();
    await Promise.all(
      keys
        .filter((k) => /dataset|jsonl|chunk/i.test(k))
        .map((k) => window.caches.delete(k))
    );
  } catch {
    // Ignore restricted WebView environments where Cache API is disabled
  }
}
