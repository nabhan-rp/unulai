import type { DatasetCategory, DatasetEntry } from './ai-pipeline';
import { withBasePath, getClientBasePath } from './deploy-config';
import type { DatasetPromptLanguage } from './unul-dataset-library';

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
  categories: Record<DatasetCategory, StaticCategoryManifest>;
}

/**
 * Metadata ringan (< 2 KB) yang mencerminkan arsip statis pre-built di /public/datasets/.
 * Tidak memuat satu pun isi kode/prompt chunk statis ke dalam JS bundle.
 */
export const STATIC_MANIFEST_FALLBACK: StaticDatasetManifest = {
  version: '2.5.0',
  generatedAt: '2026-11-26',
  chunkSize: 100,
  instantRowCount: 120,
  staticRowCount: 1880,
  totalRowCount: 2000,
  allZipPath: '/datasets/bundles/unul-dataset-all.zip',
  allZipSizeBytes: 8857398,
  languages: ['id', 'en', 'ja', 'es', 'fr', 'de', 'zh', 'ko'],
  categories: {
    code_gen: {
      category: 'code_gen',
      label: 'Generasi Kode',
      instantRowCount: 48,
      staticRowCount: 752,
      totalRowCount: 800,
      bundlePath: '/datasets/bundles/01_generasi_kode.jsonl',
      bundleSizeBytes: 2136519,
      chunks: [
        {
          id: 'code_gen-p001',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 353002,
          langCounts: { id: 28, en: 28, ja: 22, es: 22, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'code_gen-p002',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 393111,
          langCounts: { id: 28, en: 20, ja: 26, es: 26, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'code_gen-p003',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 411122,
          langCounts: { id: 32, en: 40, ja: 28, es: 0, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'code_gen-p004',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 100,
          sizeBytes: 285466,
          langCounts: { id: 12, en: 12, ja: 24, es: 52, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'code_gen-p005',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p005.jsonl.txt',
          startIndex: 400,
          rowCount: 100,
          sizeBytes: 205110,
          langCounts: { id: 25, en: 25, ja: 25, es: 25, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'code_gen-p006',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p006.jsonl.txt',
          startIndex: 500,
          rowCount: 100,
          sizeBytes: 210989,
          langCounts: { id: 47, en: 47, ja: 3, es: 3, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'code_gen-p007',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p007.jsonl.txt',
          startIndex: 600,
          rowCount: 100,
          sizeBytes: 222465,
          langCounts: { id: 36, en: 36, ja: 0, es: 0, fr: 7, de: 7, zh: 7, ko: 7 },
        },
        {
          id: 'code_gen-p008',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p008.jsonl.txt',
          startIndex: 700,
          rowCount: 52,
          sizeBytes: 147269,
          langCounts: { id: 0, en: 0, ja: 0, es: 0, fr: 13, de: 13, zh: 13, ko: 13 },
        },
      ],
    },
    translation: {
      category: 'translation',
      label: 'Translasi C/Python',
      instantRowCount: 30,
      staticRowCount: 470,
      totalRowCount: 500,
      bundlePath: '/datasets/bundles/02_translasi_c_python.jsonl',
      bundleSizeBytes: 1105674,
      chunks: [
        {
          id: 'translation-p001',
          category: 'translation',
          path: '/datasets/chunks/translation/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 300144,
          langCounts: { id: 30, en: 25, ja: 23, es: 22, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'translation-p002',
          category: 'translation',
          path: '/datasets/chunks/translation/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 344103,
          langCounts: { id: 22, en: 26, ja: 26, es: 26, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'translation-p003',
          category: 'translation',
          path: '/datasets/chunks/translation/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 208714,
          langCounts: { id: 25, en: 25, ja: 25, es: 25, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'translation-p004',
          category: 'translation',
          path: '/datasets/chunks/translation/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 100,
          sizeBytes: 180512,
          langCounts: { id: 45, en: 45, ja: 5, es: 5, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'translation-p005',
          category: 'translation',
          path: '/datasets/chunks/translation/p005.jsonl.txt',
          startIndex: 400,
          rowCount: 70,
          sizeBytes: 135475,
          langCounts: { id: 10, en: 10, ja: 0, es: 0, fr: 13, de: 13, zh: 12, ko: 12 },
        },
      ],
    },
    debugging: {
      category: 'debugging',
      label: 'Perbaikan Kiamat',
      instantRowCount: 24,
      staticRowCount: 376,
      totalRowCount: 400,
      bundlePath: '/datasets/bundles/03_perbaikan_kiamat.jsonl',
      bundleSizeBytes: 749593,
      chunks: [
        {
          id: 'debugging-p001',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 236951,
          langCounts: { id: 28, en: 24, ja: 24, es: 24, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'debugging-p002',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 202486,
          langCounts: { id: 22, en: 26, ja: 26, es: 26, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'debugging-p003',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 100,
          sizeBytes: 214467,
          langCounts: { id: 36, en: 36, ja: 14, es: 14, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'debugging-p004',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p004.jsonl.txt',
          startIndex: 300,
          rowCount: 76,
          sizeBytes: 142196,
          langCounts: { id: 18, en: 18, ja: 0, es: 0, fr: 10, de: 10, zh: 10, ko: 10 },
        },
      ],
    },
    qa: {
      category: 'qa',
      label: 'Konsep & Arsitektur',
      instantRowCount: 18,
      staticRowCount: 282,
      totalRowCount: 300,
      bundlePath: '/datasets/bundles/04_konsep_arsitektur.jsonl',
      bundleSizeBytes: 435591,
      chunks: [
        {
          id: 'qa-p001',
          category: 'qa',
          path: '/datasets/chunks/qa/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 181759,
          langCounts: { id: 31, en: 30, ja: 19, es: 20, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'qa-p002',
          category: 'qa',
          path: '/datasets/chunks/qa/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 100,
          sizeBytes: 154307,
          langCounts: { id: 19, en: 21, ja: 30, es: 30, fr: 0, de: 0, zh: 0, ko: 0 },
        },
        {
          id: 'qa-p003',
          category: 'qa',
          path: '/datasets/chunks/qa/p003.jsonl.txt',
          startIndex: 200,
          rowCount: 82,
          sizeBytes: 133256,
          langCounts: { id: 26, en: 26, ja: 0, es: 0, fr: 7, de: 7, zh: 8, ko: 8 },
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
          compiler_summary?: string;
          created_at?: string;
        };
      };
      const userMsg = parsed.messages?.find((m) => m.role === 'user')?.content ?? '';
      const assistantMsg = parsed.messages?.find((m) => m.role === 'assistant')?.content ?? '';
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
        sourceRef: meta.source_ref ?? 'github.com/wisatamasalalu/unul',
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
