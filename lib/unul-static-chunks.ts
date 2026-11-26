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
  version: '2.0.0',
  generatedAt: '2026-11-25',
  chunkSize: 100,
  instantRowCount: 120,
  staticRowCount: 280,
  totalRowCount: 400,
  allZipPath: '/datasets/bundles/unul-dataset-all.zip',
  allZipSizeBytes: 1627342,
  languages: ['id', 'en', 'ja', 'es'],
  categories: {
    code_gen: {
      category: 'code_gen',
      label: 'Generasi Kode',
      instantRowCount: 48,
      staticRowCount: 112,
      totalRowCount: 160,
      bundlePath: '/datasets/bundles/01_generasi_kode.jsonl',
      bundleSizeBytes: 419034,
      chunks: [
        {
          id: 'code_gen-p001',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 100,
          sizeBytes: 326046,
          langCounts: { id: 28, en: 28, ja: 22, es: 22 },
        },
        {
          id: 'code_gen-p002',
          category: 'code_gen',
          path: '/datasets/chunks/code_gen/p002.jsonl.txt',
          startIndex: 100,
          rowCount: 12,
          sizeBytes: 43697,
          langCounts: { id: 0, en: 0, ja: 6, es: 6 },
        },
      ],
    },
    translation: {
      category: 'translation',
      label: 'Translasi C/Python',
      instantRowCount: 30,
      staticRowCount: 70,
      totalRowCount: 100,
      bundlePath: '/datasets/bundles/02_translasi_c_python.jsonl',
      bundleSizeBytes: 195257,
      chunks: [
        {
          id: 'translation-p001',
          category: 'translation',
          path: '/datasets/chunks/translation/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 70,
          sizeBytes: 172159,
          langCounts: { id: 19, en: 19, ja: 17, es: 15 },
        },
      ],
    },
    debugging: {
      category: 'debugging',
      label: 'Perbaikan Kiamat',
      instantRowCount: 24,
      staticRowCount: 56,
      totalRowCount: 80,
      bundlePath: '/datasets/bundles/03_perbaikan_kiamat.jsonl',
      bundleSizeBytes: 115315,
      chunks: [
        {
          id: 'debugging-p001',
          category: 'debugging',
          path: '/datasets/chunks/debugging/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 56,
          sizeBytes: 96856,
          langCounts: { id: 14, en: 14, ja: 14, es: 14 },
        },
      ],
    },
    qa: {
      category: 'qa',
      label: 'Konsep & Arsitektur',
      instantRowCount: 18,
      staticRowCount: 42,
      totalRowCount: 60,
      bundlePath: '/datasets/bundles/04_konsep_arsitektur.jsonl',
      bundleSizeBytes: 82745,
      chunks: [
        {
          id: 'qa-p001',
          category: 'qa',
          path: '/datasets/chunks/qa/p001.jsonl.txt',
          startIndex: 0,
          rowCount: 42,
          sizeBytes: 68440,
          langCounts: { id: 9, en: 9, ja: 11, es: 13 },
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
