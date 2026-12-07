'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Database,
  Download,
  FileCode2,
  Loader2,
  Sparkles,
} from 'lucide-react';
import {
  DATASET_CATEGORIES,
  type DatasetCategory,
  type DatasetEntry,
} from '@/lib/ai-pipeline';
import {
  buildChatMlDatasetRow,
  buildJsonlDownloadPackage,
  buildJsonlPackZip,
  detectDatasetEntryLanguage,
  normalizeDatasetSourceRef,
  type DatasetPromptLanguage,
} from '@/lib/unul-dataset-library';
import {
  STATIC_MANIFEST_FALLBACK,
  fetchSingleStaticChunk,
  fetchStaticDatasetManifest,
  purgeStaleBrowserDatasetCaches,
  resolveStaticDatasetUrl,
  type StaticChunkDescriptor,
  type StaticDatasetManifest,
} from '@/lib/unul-static-chunks';

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;
type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number];

const CATEGORY_ORDER: DatasetCategory[] = ['code_gen', 'translation', 'debugging', 'qa'];

const CATEGORY_DESCRIPTIONS: Record<DatasetCategory, string> = {
  code_gen:
    'Aplikasi penuh Tri-Mode (CLI + TUI + GUI OTIM/SNUL), modul .unll, utas/portal, HTTP, .imah/.choe/.anu.',
  translation:
    'Migrasi arsitektur multi-stack Python/C/C++/Go/Rust/Node (CLI+TUI+GUI) ke dialek asli UNUL.',
  debugging:
    'Diagnostik & perbaikan Kiamat Enki kompleks (DOM 1-indexed, pasrah, pragma, utas/portal, brankas .anu).',
  qa: 'Q&A arsitektur mendalam Tri-Interface CLI+TUI+GUI, Arena 5 MB, Radar Sowan .unll, & siklus Enki.',
};

function triggerClientDownload(content: string | Uint8Array, filename: string, mimeType: string) {
  const blobPart =
    typeof content === 'string'
      ? content
      : new Uint8Array(content.buffer as ArrayBuffer, content.byteOffset, content.byteLength);
  const blob = new Blob([blobPart], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function triggerDirectStaticFileDownload(publicPath: string, filename: string) {
  const a = document.createElement('a');
  a.href = resolveStaticDatasetUrl(publicPath);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function getVisiblePageNumbers(current: number, total: number): number[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages = new Set<number>([1, total, current]);
  if (current > 1) pages.add(current - 1);
  if (current < total) pages.add(current + 1);
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }
  if (current >= total - 2) {
    pages.add(total - 1);
    pages.add(total - 2);
    pages.add(total - 3);
  }
  return Array.from(pages)
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
}

interface LoadedStaticChunk {
  path: string;
  entries: DatasetEntry[];
}

interface ActiveStaticChunkSlot {
  pathsKey: string;
  category: DatasetCategory;
  chunks: LoadedStaticChunk[];
}

interface PageRowItem {
  globalNumber: number; // 1-based position within active category + language filter
  entry: DatasetEntry;
  storageTier: 'instant' | 'static';
  chunkFileName?: string;
}

interface DatasetDownloadBoxProps {
  entries: DatasetEntry[];
  lang?: 'id' | 'en';
  title?: string;
  description?: string;
  compact?: boolean;
}

export function DatasetDownloadBox({
  entries,
  lang = 'id',
  title,
  description,
  compact = false,
}: DatasetDownloadBoxProps) {
  const [manifest, setManifest] = useState<StaticDatasetManifest>(STATIC_MANIFEST_FALLBACK);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [prefix, setPrefix] = useState('unul');
  const [selectedCategory, setSelectedCategory] = useState<DatasetCategory>('code_gen');
  const [downloadCategory, setDownloadCategory] = useState<DatasetCategory>('code_gen');
  const [previewLang, setPreviewLang] = useState<'all' | DatasetPromptLanguage>('all');
  const [pageSize, setPageSize] = useState<PageSizeOption>(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRowId, setSelectedRowId] = useState<string>('');
  const [viewMode, setViewMode] = useState<'readable' | 'raw'>('readable');

  // Minimal RAM cache holding ONLY the 1–2 .jsonl.txt chunks overlapping the active page (auto-evicted on page/category change)
  const [activeChunkSlot, setActiveChunkSlot] = useState<ActiveStaticChunkSlot | null>(null);
  const [isLoadingChunk, setIsLoadingChunk] = useState(false);
  const [chunkError, setChunkError] = useState<string | null>(null);
  const [chunkRetryToken, setChunkRetryToken] = useState(0);
  const [cacheEvictionNotice, setCacheEvictionNotice] = useState<string | null>(null);
  const activeChunkPathsKeyRef = useRef<string | null>(null);

  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);
  const [downloadedZip, setDownloadedZip] = useState(false);
  const [isBuildingZip, setIsBuildingZip] = useState(false);
  const [downloadedCatKey, setDownloadedCatKey] = useState<string | null>(null);
  const [isBuildingCat, setIsBuildingCat] = useState(false);

  // Sync manifest.json & purge any stale Cache Storage entries once on mount
  useEffect(() => {
    const controller = new AbortController();
    void purgeStaleBrowserDatasetCaches();
    fetchStaticDatasetManifest(controller.signal).then((fresh) => {
      if (!controller.signal.aborted) {
        setManifest(fresh);
      }
    });
    return () => controller.abort();
  }, []);

  const hasCustomEntries = useMemo(
    () => entries.some((e) => e.sourceOrigin !== 'seed'),
    [entries]
  );

  // Instant TS + custom user entries filtered by onlyVerified
  const filteredInstantEntries = useMemo(
    () =>
      onlyVerified
        ? entries.filter((e) => e.status === 'verified' || e.status === 'conceptual')
        : entries,
    [entries, onlyVerified]
  );

  // Per-category instant rows map
  const instantByCategory = useMemo(() => {
    const map: Record<DatasetCategory, DatasetEntry[]> = {
      code_gen: [],
      translation: [],
      debugging: [],
      qa: [],
    };
    for (const entry of filteredInstantEntries) {
      map[entry.category].push(entry);
    }
    return map;
  }, [filteredInstantEntries]);

  // Combined 4-category summary (Instant TS + Static .jsonl.txt chunks)
  const categorySummaries = useMemo(() => {
    return CATEGORY_ORDER.map((cat) => {
      const catMeta = DATASET_CATEGORIES.find((c) => c.id === cat)!;
      const staticMeta = manifest.categories[cat];
      const instantCount = instantByCategory[cat].length;
      const staticCount = staticMeta?.staticRowCount ?? 0;
      const totalCount = instantCount + staticCount;
      const bundleFile = staticMeta?.bundlePath.split('/').pop() ?? `${cat}.jsonl`;
      const sizeBytes =
        staticMeta && !hasCustomEntries && !onlyVerified
          ? staticMeta.bundleSizeBytes
          : (staticMeta?.bundleSizeBytes ?? 0) +
            Math.max(0, instantCount - (staticMeta?.instantRowCount ?? 0)) * 900;

      return {
        category: cat,
        label: catMeta.label,
        description: CATEGORY_DESCRIPTIONS[cat],
        bundleFile,
        bundlePath: staticMeta?.bundlePath ?? `/datasets/bundles/${bundleFile}`,
        instantCount,
        staticCount,
        totalCount,
        sizeKb: (sizeBytes / 1024).toFixed(1),
      };
    });
  }, [manifest, instantByCategory, hasCustomEntries, onlyVerified]);

  const activeCategorySummary = useMemo(
    () => categorySummaries.find((c) => c.category === selectedCategory) ?? categorySummaries[0],
    [categorySummaries, selectedCategory]
  );

  const activeStaticCategory = manifest.categories[selectedCategory];

  // Instant rows for active category & language filter
  const activeInstantForLang = useMemo(() => {
    const base = instantByCategory[selectedCategory];
    if (previewLang === 'all') return base;
    return base.filter((entry) => detectDatasetEntryLanguage(entry) === previewLang);
  }, [instantByCategory, selectedCategory, previewLang]);

  // Static row count for active category & language filter (read from lightweight manifest)
  const activeStaticCountForLang = useMemo(() => {
    const chunks = activeStaticCategory?.chunks ?? [];
    if (previewLang === 'all') {
      return activeStaticCategory?.staticRowCount ?? 0;
    }
    return chunks.reduce((sum, ch) => sum + (ch.langCounts[previewLang] ?? 0), 0);
  }, [activeStaticCategory, previewLang]);

  const totalMatchingRows = activeInstantForLang.length + activeStaticCountForLang;
  const totalPages = Math.max(1, Math.ceil(totalMatchingRows / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const pageStartIndex = (safeCurrentPage - 1) * pageSize;
  const pageEndIndex = Math.min(pageStartIndex + pageSize, totalMatchingRows);

  const activeInstantCount = activeInstantForLang.length;

  // Determine the minimal 1–2 static .jsonl.txt chunks overlapping the current page (empty if purely instant TS)
  const requiredStaticChunks = useMemo(() => {
    const needed: Array<{ chunk: StaticChunkDescriptor; chunkOffsetBefore: number }> = [];
    if (pageEndIndex <= activeInstantCount) {
      return needed;
    }
    const staticNeedStart = Math.max(0, pageStartIndex - activeInstantCount);
    const staticNeedEnd = pageEndIndex - activeInstantCount;
    const chunks = activeStaticCategory?.chunks ?? [];
    let runningOffset = 0;

    for (const chunk of chunks) {
      const chunkCount =
        previewLang === 'all' ? chunk.rowCount : (chunk.langCounts[previewLang] ?? 0);
      const chunkStart = runningOffset;
      const chunkEnd = runningOffset + chunkCount;
      if (chunkCount > 0 && chunkStart < staticNeedEnd && chunkEnd > staticNeedStart) {
        needed.push({ chunk, chunkOffsetBefore: chunkStart });
      }
      runningOffset = chunkEnd;
    }

    return needed;
  }, [activeStaticCategory, activeInstantCount, pageStartIndex, pageEndIndex, previewLang]);

  const requiredPathsKey = requiredStaticChunks.map((r) => r.chunk.path).join('|');
  const requiredChunkLeaves = requiredStaticChunks.map(
    (r) => r.chunk.path.split('/').pop() ?? 'p001.jsonl.txt'
  );
  const activeChunkBadgeLabel =
    requiredChunkLeaves.length === 0
      ? ''
      : requiredChunkLeaves.length === 1
        ? requiredChunkLeaves[0]
        : requiredChunkLeaves.map((leaf) => leaf.replace('.jsonl.txt', '')).join('+') + '.jsonl.txt';

  // Lazy-load ONLY the required static chunk(s) for this page and immediately evict prior chunk memory!
  useEffect(() => {
    if (!requiredPathsKey) {
      if (activeChunkPathsKeyRef.current !== null) {
        activeChunkPathsKeyRef.current = null;
        setActiveChunkSlot(null);
        setChunkError(null);
        setIsLoadingChunk(false);
        setCacheEvictionNotice(
          lang === 'id'
            ? 'Cache chunk sebelumnya dibersihkan (kembali ke baris instan TS).'
            : 'Previous chunk cache evicted (returned to instant TS rows).'
        );
      }
      return;
    }

    if (activeChunkPathsKeyRef.current === requiredPathsKey) {
      return;
    }

    const hadPreviousChunk = activeChunkPathsKeyRef.current !== null;
    // Evict previous chunk(s) from RAM BEFORE allocating the next page's chunk(s)
    activeChunkPathsKeyRef.current = null;
    setActiveChunkSlot(null);
    setChunkError(null);
    setIsLoadingChunk(true);

    const paths = requiredPathsKey.split('|');
    const controller = new AbortController();

    Promise.all(paths.map((p) => fetchSingleStaticChunk(p, controller.signal)))
      .then((loadedArrays) => {
        if (controller.signal.aborted) return;
        activeChunkPathsKeyRef.current = requiredPathsKey;
        setActiveChunkSlot({
          pathsKey: requiredPathsKey,
          category: selectedCategory,
          chunks: paths.map((p, idx) => ({
            path: p,
            entries: loadedArrays[idx] ?? [],
          })),
        });
        setIsLoadingChunk(false);
        const leafLabel = paths
          .map((p) => p.split('/').pop() ?? 'p001.jsonl.txt')
          .join(' + ');
        setCacheEvictionNotice(
          hadPreviousChunk
            ? lang === 'id'
              ? `Chunk ${leafLabel} dimuat · cache chunk lama dibersihkan.`
              : `Loaded ${leafLabel} · previous chunk cache evicted.`
            : lang === 'id'
              ? `Chunk statis ${leafLabel} dimuat langsung (tanpa simpan cache browser).`
              : `Static chunk ${leafLabel} streamed on-demand (no browser cache).`
        );
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setIsLoadingChunk(false);
        setChunkError(
          err instanceof Error ? err.message : 'Gagal memuat berkas chunk .jsonl.txt.'
        );
      });

    return () => {
      controller.abort();
    };
  }, [requiredPathsKey, selectedCategory, lang, chunkRetryToken]);

  // Clear static chunk slot on unmount to prevent stale memory retention
  useEffect(() => {
    return () => {
      activeChunkPathsKeyRef.current = null;
    };
  }, []);

  // Build the visible 10 / 25 / 50 / 100 row slice for the active page (supports multi-chunk boundaries)
  const pageRows: PageRowItem[] = useMemo(() => {
    const items: PageRowItem[] = [];
    const instantCount = activeInstantForLang.length;

    // 1. Portion from instant TS entries (0 KB fetch)
    if (pageStartIndex < instantCount) {
      const instantSliceEnd = Math.min(pageEndIndex, instantCount);
      for (let i = pageStartIndex; i < instantSliceEnd; i++) {
        items.push({
          globalNumber: i + 1,
          entry: activeInstantForLang[i],
          storageTier: 'instant',
        });
      }
    }

    // 2. Portion from the 1–2 active lazy-loaded .jsonl.txt chunks overlapping this page
    if (
      pageEndIndex > instantCount &&
      requiredPathsKey &&
      activeChunkSlot &&
      activeChunkSlot.pathsKey === requiredPathsKey
    ) {
      const staticGlobalStart = Math.max(0, pageStartIndex - instantCount);
      const staticGlobalEnd = pageEndIndex - instantCount;

      for (const req of requiredStaticChunks) {
        const loaded = activeChunkSlot.chunks.find((c) => c.path === req.chunk.path);
        if (!loaded) continue;

        const chunkEntriesForLang =
          previewLang === 'all'
            ? loaded.entries
            : loaded.entries.filter((e) => detectDatasetEntryLanguage(e) === previewLang);

        const localStart = Math.max(0, staticGlobalStart - req.chunkOffsetBefore);
        const localEnd = Math.min(
          chunkEntriesForLang.length,
          staticGlobalEnd - req.chunkOffsetBefore
        );
        const chunkLeaf = req.chunk.path.split('/').pop() ?? 'p001.jsonl.txt';

        for (let localIdx = localStart; localIdx < localEnd; localIdx++) {
          const globalPos = instantCount + req.chunkOffsetBefore + localIdx;
          items.push({
            globalNumber: globalPos + 1,
            entry: chunkEntriesForLang[localIdx],
            storageTier: 'static',
            chunkFileName: chunkLeaf,
          });
        }
      }
    }

    return items;
  }, [
    activeInstantForLang,
    pageStartIndex,
    pageEndIndex,
    requiredStaticChunks,
    requiredPathsKey,
    activeChunkSlot,
    previewLang,
  ]);

  // Strictly 1 active entry mounted in the code preview panel
  const activePageRow: PageRowItem | null = useMemo(() => {
    if (pageRows.length === 0) return null;
    return pageRows.find((r) => r.entry.id === selectedRowId) ?? pageRows[0];
  }, [pageRows, selectedRowId]);

  const activeEntry = activePageRow?.entry ?? null;
  const activeEntryLang: DatasetPromptLanguage = activeEntry
    ? detectDatasetEntryLanguage(activeEntry)
    : 'id';

  const activeRawJsonlLine = useMemo(
    () => (activeEntry ? JSON.stringify(buildChatMlDatasetRow(activeEntry)) : ''),
    [activeEntry]
  );

  const totalCombinedRows = useMemo(
    () => categorySummaries.reduce((sum, c) => sum + c.totalCount, 0),
    [categorySummaries]
  );

  const totalZipKb = useMemo(() => {
    if (manifest.allZipSizeBytes > 0 && !hasCustomEntries && !onlyVerified) {
      return (manifest.allZipSizeBytes / 1024).toFixed(1);
    }
    const approxBytes = manifest.allZipSizeBytes + (hasCustomEntries ? 15000 : 0);
    return (approxBytes / 1024).toFixed(1);
  }, [manifest.allZipSizeBytes, hasCustomEntries, onlyVerified]);

  const visiblePageNumbers = useMemo(
    () => getVisiblePageNumbers(safeCurrentPage, totalPages),
    [safeCurrentPage, totalPages]
  );

  const handleSelectCategory = (cat: DatasetCategory) => {
    setSelectedCategory(cat);
    setDownloadCategory(cat);
    setCurrentPage(1);
    setSelectedRowId('');
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setCurrentPage(clamped);
    setSelectedRowId('');
  };

  const handlePageSizeChange = (nextSize: PageSizeOption) => {
    setPageSize(nextSize);
    setCurrentPage(1);
    setSelectedRowId('');
  };

  const handleCopyActiveLine = async () => {
    if (!activeEntry || !activeRawJsonlLine) return;
    try {
      await navigator.clipboard.writeText(activeRawJsonlLine);
      setCopiedRowId(activeEntry.id);
      window.setTimeout(() => setCopiedRowId(null), 1800);
    } catch {
      setCopiedRowId(null);
    }
  };

  const handleDownloadSingleCategoryFile = async (cat: DatasetCategory) => {
    if (isBuildingCat) return;
    const safePrefix = prefix.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'unul';
    const catManifest = manifest.categories[cat];
    const leafName = catManifest?.bundlePath.split('/').pop() ?? `${cat}.jsonl`;
    const downloadName = `${safePrefix}_${leafName}`;

    // Fast 0-RAM streaming path when using default full corpus
    if (!hasCustomEntries && !onlyVerified && catManifest?.bundlePath) {
      triggerDirectStaticFileDownload(catManifest.bundlePath, downloadName);
      setDownloadedCatKey(cat);
      window.setTimeout(() => setDownloadedCatKey(null), 1800);
      return;
    }

    // Custom/filtered path: fetch category chunks transiently, merge, download, then drop memory
    setIsBuildingCat(true);
    try {
      const staticChunks = catManifest?.chunks ?? [];
      const staticArrays = await Promise.all(
        staticChunks.map((ch) => fetchSingleStaticChunk(ch.path))
      );
      const mergedEntries = [...instantByCategory[cat], ...staticArrays.flat()];
      const pkg = buildJsonlDownloadPackage(mergedEntries, {
        onlyVerified,
        prefix: safePrefix,
      });
      const targetFile = pkg.find((f) => f.category === cat);
      if (targetFile) {
        triggerClientDownload(
          targetFile.content,
          downloadName,
          'application/x-ndjson;charset=utf-8'
        );
      }
      setDownloadedCatKey(cat);
      window.setTimeout(() => setDownloadedCatKey(null), 1800);
    } finally {
      setIsBuildingCat(false);
    }
  };

  const handleDownloadAllZip = async () => {
    if (isBuildingZip) return;
    const safePrefix = prefix.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'unul';

    // Fast 0-RAM streaming path for pre-built 240-row ZIP archive
    if (!hasCustomEntries && !onlyVerified && safePrefix === 'unul' && manifest.allZipPath) {
      triggerDirectStaticFileDownload(manifest.allZipPath, 'unul-dataset-all.zip');
      setDownloadedZip(true);
      window.setTimeout(() => setDownloadedZip(false), 2000);
      return;
    }

    // Custom/filtered path: load all static chunks transiently, build ZIP, download, and release RAM
    setIsBuildingZip(true);
    try {
      const allChunkPaths = CATEGORY_ORDER.flatMap(
        (cat) => manifest.categories[cat]?.chunks.map((c) => c.path) ?? []
      );
      const staticArrays = await Promise.all(allChunkPaths.map((p) => fetchSingleStaticChunk(p)));
      const mergedAll = [...entries, ...staticArrays.flat()];
      const zipPackageFiles = buildJsonlDownloadPackage(mergedAll, {
        onlyVerified,
        prefix: safePrefix,
      });
      const zipBytes = buildJsonlPackZip(zipPackageFiles);
      triggerClientDownload(zipBytes, `${safePrefix}-dataset-all.zip`, 'application/zip');
      setDownloadedZip(true);
      window.setTimeout(() => setDownloadedZip(false), 2000);
    } finally {
      setIsBuildingZip(false);
    }
  };

  const headingText =
    title ??
    (lang === 'id'
      ? `Pratinjau & Unduh Dataset JSONL (${totalCombinedRows} Baris · 4 Kategori)`
      : `Preview & Download JSONL Dataset (${totalCombinedRows} Rows · 4 Categories)`);

  const subText =
    description ??
    (lang === 'id'
      ? `${manifest.instantRowCount} baris inti dimuat instan via TypeScript, sedangkan ${manifest.staticRowCount} baris aplikasi penuh lanjutan (gabungan CLI + TUI + GUI OTIM/SNUL, .unll, utas/portal, HTTP, .imah/.choe/.anu) disimpan di berkas statis .jsonl.txt yang dimuat per halaman (10/25/50/100) sambil otomatis menghapus cache chunk lama.`
      : `${manifest.instantRowCount} core rows load instantaneously via TypeScript, while ${manifest.staticRowCount} deep full-app rows (combined CLI + TUI + GUI OTIM/SNUL, .unll, threads/portals, HTTP, .imah/.choe/.anu) live in static .jsonl.txt chunks loaded on demand per page (10/25/50/100) with automatic prior-chunk eviction.`);

  return (
    <section
      aria-label={
        lang === 'id'
          ? 'Kotak unduh paket dataset JSONL komunitas'
          : 'Community JSONL dataset download box'
      }
      className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]"
    >
      {/* Header + Single-Category Dropdown Download + Unified Single-ZIP Download */}
      <div
        className={`flex flex-col gap-4 border-b border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/50 ${
          compact ? '' : 'xl:flex-row xl:items-center xl:justify-between'
        }`}
      >
        <div className="min-w-0 space-y-1">
          <div className="flex items-start gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              {lang === 'id'
                ? `Arsitektur Hybrid · ${manifest.instantRowCount} Instan TS + ${manifest.staticRowCount} Chunk Statis .jsonl.txt · Auto-Evict Cache`
                : `Hybrid Architecture · ${manifest.instantRowCount} Instant TS + ${manifest.staticRowCount} Static .jsonl.txt Chunks · Auto-Evict Cache`}
            </span>
          </div>
          <h2 className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
            {headingText}
          </h2>
          <p className="max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {subText}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Single-category .jsonl download (dropdown + button, non-ZIP) */}
          <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
            <select
              value={downloadCategory}
              onChange={(e) => {
                const nextCat = e.target.value as DatasetCategory;
                handleSelectCategory(nextCat);
              }}
              aria-label={
                lang === 'id'
                  ? 'Pilih 1 kategori JSONL untuk diunduh terpisah'
                  : 'Select 1 JSONL category for single download'
              }
              className="h-10 bg-white pl-3 pr-2 text-xs font-medium text-slate-800 [color-scheme:light] focus:outline-none dark:bg-slate-900 dark:text-slate-100 dark:[color-scheme:dark]"
            >
              {categorySummaries.map((file) => (
                <option
                  key={file.category}
                  value={file.category}
                  className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                >
                  {file.label} ({file.totalCount}) · .jsonl
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={isBuildingCat}
              onClick={() => void handleDownloadSingleCategoryFile(downloadCategory)}
              className="inline-flex h-10 items-center gap-1.5 border-l border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {isBuildingCat ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>{lang === 'id' ? 'Menyiapkan...' : 'Preparing...'}</span>
                </>
              ) : downloadedCatKey === downloadCategory ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{lang === 'id' ? 'Diunduh' : 'Saved'}</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>{lang === 'id' ? 'Unduh .jsonl' : 'Download .jsonl'}</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Action: Always 1 single .zip archive for "Download All" */}
          <button
            type="button"
            disabled={isBuildingZip}
            onClick={() => void handleDownloadAllZip()}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {isBuildingZip ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{lang === 'id' ? 'Mengemas ZIP...' : 'Packing ZIP...'}</span>
              </>
            ) : downloadedZip ? (
              <>
                <Check className="h-4 w-4" />
                <span>{lang === 'id' ? 'ZIP Diunduh' : 'ZIP Downloaded'}</span>
              </>
            ) : (
              <>
                <Archive className="h-4 w-4" />
                <span>{lang === 'id' ? 'Unduh Semua (.zip)' : 'Download All (.zip)'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter, Prefix & Transparent Hybrid Archive Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3 text-xs dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-4">
          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Filter cakupan ekspor JSONL' : 'Filter JSONL export scope'}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!onlyVerified}
              onClick={() => {
                setOnlyVerified(false);
                setCurrentPage(1);
                setSelectedRowId('');
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                !onlyVerified
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {lang === 'id' ? 'Semua Baris Aktif' : 'All Active Rows'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={onlyVerified}
              onClick={() => {
                setOnlyVerified(true);
                setCurrentPage(1);
                setSelectedRowId('');
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                onlyVerified
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {lang === 'id' ? 'Hanya Lolos Enki & Konsep' : 'Enki-Verified Only'}
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <span className="font-medium">{lang === 'id' ? 'Prefiks berkas:' : 'File prefix:'}</span>
            <input
              type="text"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              aria-label={lang === 'id' ? 'Prefiks nama berkas JSONL' : 'JSONL filename prefix'}
              className="h-7 w-24 rounded-md border border-slate-200 bg-white px-2 font-mono text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
        </div>

        <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
          4 {lang === 'id' ? 'kategori' : 'categories'} · {totalCombinedRows}{' '}
          {lang === 'id' ? 'baris' : 'rows'} ({manifest.instantRowCount} TS +{' '}
          {manifest.staticRowCount} .jsonl.txt) · ZIP (~{totalZipKb} KB)
        </span>
      </div>

      {/* 4-Category Selector + Hybrid Page Box + Strictly 1 Active Code Preview */}
      <div className={compact ? 'grid grid-cols-1' : 'grid grid-cols-1 lg:grid-cols-12'}>
        {/* Left: Category File List (Strictly 4 JSONL categories) */}
        <div
          className={
            compact
              ? 'border-b border-slate-200 p-3 dark:border-slate-800'
              : 'border-b border-slate-200 p-3 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-slate-800'
          }
        >
          <p className="px-2 pb-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {lang === 'id'
              ? 'Pilih 1 Kategori JSONL (4 Berkas)'
              : 'Select 1 JSONL Category (4 Files)'}
          </p>
          <ul className={compact ? 'grid grid-cols-1 gap-1.5 sm:grid-cols-2' : 'space-y-1.5'}>
            {categorySummaries.map((file) => {
              const isSelected = activeCategorySummary.category === file.category;
              return (
                <li key={file.category}>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(file.category)}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2">
                      <FileCode2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div className="min-w-0">
                        <span className="block truncate font-mono text-xs font-semibold">
                          {file.bundleFile}
                        </span>
                        <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {file.label} · {file.instantCount} TS + {file.staticCount} chunk
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 text-right font-mono text-[10px] text-slate-500 tabular-nums dark:text-slate-400">
                      <span className="block font-semibold text-slate-700 dark:text-slate-300">
                        {file.totalCount} {lang === 'id' ? 'baris' : 'rows'}
                      </span>
                      <span className="block">{file.sizeKb} KB</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 space-y-2 border-t border-slate-200 px-2 pt-3 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <p>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'id' ? 'Skema Chunk Statis:' : 'Static Chunking:'}
              </span>{' '}
              {lang === 'id'
                ? `Baris 1–${manifest.instantRowCount} dimuat instan dari TS; baris ${manifest.instantRowCount + 1}–${manifest.totalRowCount} disimpan di /datasets/chunks/<kategori>/p001..p00N.jsonl.txt (100 baris/chunk) dan hanya diunduh saat halaman dibuka.`
                : `Rows 1–${manifest.instantRowCount} load instantly from TS; rows ${manifest.instantRowCount + 1}–${manifest.totalRowCount} live in /datasets/chunks/<category>/p001..p00N.jsonl.txt (100 rows/chunk) and fetch only when opened.`}
            </p>
            <p>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'id' ? 'Matriks System Prompt QLoRA:' : 'QLoRA System Prompt Matrix:'}
              </span>{' '}
              {lang === 'id'
                ? '50% minimal 12 bahasa · 20% generik · 10% tanpa system · 20% ground-truth lengkap (deterministik per ID).'
                : '50% minimal 12-lang · 20% generic · 10% no system · 20% full ground-truth (deterministic by ID).'}
            </p>
            <p>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'id' ? 'Isi Unduh Semua (.zip):' : 'Inside Download All (.zip):'}
              </span>{' '}
              {lang === 'id'
                ? `4 berkas kategori (total ${totalCombinedRows} baris) + 1 berkas gabungan (${prefix || 'unul'}_all_dataset.jsonl) + DATASET_CARD.md.`
                : `All 4 category splits (${totalCombinedRows} rows) + 1 combined file (${prefix || 'unul'}_all_dataset.jsonl) + DATASET_CARD.md.`}
            </p>
          </div>
        </div>

        {/* Right: Hybrid Page Box (10/25/50/100) + Compact Row List + Strictly 1 Active Code Preview */}
        <div
          className={`flex min-w-0 flex-col bg-[#0F131A] text-slate-100 ${
            compact ? '' : 'lg:col-span-8'
          }`}
        >
          {/* Preview Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#141923] px-4 py-2.5">
            <div className="min-w-0">
              <p className="truncate font-mono text-xs font-semibold text-slate-100">
                splits/{activeCategorySummary.bundleFile}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                {activeCategorySummary.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                role="tablist"
                aria-label={lang === 'id' ? 'Mode pratinjau item aktif' : 'Active item preview mode'}
                className="inline-flex items-center gap-0.5 rounded-md border border-slate-700 bg-slate-900 p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'readable'}
                  onClick={() => setViewMode('readable')}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    viewMode === 'readable'
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'id' ? 'Pratinjau Kode' : 'Code Preview'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'raw'}
                  onClick={() => setViewMode('raw')}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    viewMode === 'raw'
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'id' ? 'JSONL Mentah' : 'Raw JSONL'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => void handleCopyActiveLine()}
                disabled={!activeEntry}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                {copiedRowId === activeEntry?.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{lang === 'id' ? 'Baris Disalin' : 'Row Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>{lang === 'id' ? 'Salin Baris' : 'Copy Row'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isBuildingCat}
                onClick={() => void handleDownloadSingleCategoryFile(selectedCategory)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-emerald-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {downloadedCatKey === selectedCategory ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Diunduh' : 'Saved'}</span>
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Unduh Kategori (.jsonl)' : 'Download Category (.jsonl)'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Language Filter + Page Size (10/25/50/100) + Page Box Controls */}
          <div className="flex flex-col gap-2.5 border-b border-slate-800/90 bg-[#111620] px-4 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Language Filter (12 Languages: ID, EN, JA, ES, FR, DE, ZH, KO, AR, JV, SU, HI) */}
              <div
                role="tablist"
                aria-label={lang === 'id' ? 'Filter bahasa pratinjau' : 'Filter preview language'}
                className="inline-flex flex-wrap items-center gap-0.5 rounded-md border border-slate-800 bg-slate-950 p-0.5"
              >
                {(
                  [
                    { id: 'all', label: lang === 'id' ? 'Semua' : 'All' },
                    { id: 'id', label: 'ID' },
                    { id: 'en', label: 'EN' },
                    { id: 'ja', label: 'JA' },
                    { id: 'es', label: 'ES' },
                    { id: 'fr', label: 'FR' },
                    { id: 'de', label: 'DE' },
                    { id: 'zh', label: 'ZH' },
                    { id: 'ko', label: 'KO' },
                    { id: 'ar', label: 'AR' },
                    { id: 'jv', label: 'JV' },
                    { id: 'su', label: 'SU' },
                    { id: 'hi', label: 'HI' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={previewLang === tab.id}
                    onClick={() => {
                      setPreviewLang(tab.id);
                      setCurrentPage(1);
                      setSelectedRowId('');
                    }}
                    className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      previewLang === tab.id
                        ? 'bg-emerald-700 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Page Size Selector: 10 | 25 | 50 | 100 */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400 whitespace-nowrap">
                  {lang === 'id' ? 'Per halaman:' : 'Per page:'}
                </span>
                <div
                  role="tablist"
                  aria-label={lang === 'id' ? 'Jumlah baris per halaman' : 'Rows per page'}
                  className="inline-flex items-center gap-0.5 rounded-md border border-slate-800 bg-slate-950 p-0.5"
                >
                  {PAGE_SIZE_OPTIONS.map((sizeOpt) => (
                    <button
                      key={sizeOpt}
                      type="button"
                      role="tab"
                      aria-selected={pageSize === sizeOpt}
                      onClick={() => handlePageSizeChange(sizeOpt)}
                      className={`rounded px-2 py-1 font-mono text-[11px] font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                        pageSize === sizeOpt
                          ? 'bg-slate-700 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {sizeOpt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Page Box Numbered Navigation + Storage Tier Indicator */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <nav
                aria-label={lang === 'id' ? 'Navigasi halaman dataset' : 'Dataset page navigation'}
                className="flex flex-wrap items-center gap-1"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(safeCurrentPage - 1)}
                  disabled={safeCurrentPage <= 1}
                  aria-label={lang === 'id' ? 'Halaman sebelumnya' : 'Previous page'}
                  className="inline-flex h-7 items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{lang === 'id' ? 'Prev' : 'Prev'}</span>
                </button>

                {visiblePageNumbers.map((pageNum, idx) => {
                  const prevNum = visiblePageNumbers[idx - 1];
                  const showGap = prevNum !== undefined && pageNum - prevNum > 1;
                  const pageStartZero = (pageNum - 1) * pageSize;
                  const hitsStatic = pageStartZero + pageSize > activeInstantForLang.length;
                  return (
                    <React.Fragment key={pageNum}>
                      {showGap && (
                        <span className="px-1 font-mono text-[11px] text-slate-500">…</span>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-current={safeCurrentPage === pageNum ? 'page' : undefined}
                        title={
                          hitsStatic
                            ? lang === 'id'
                              ? `Halaman ${pageNum} (memuat chunk statis .jsonl.txt)`
                              : `Page ${pageNum} (loads static .jsonl.txt chunk)`
                            : lang === 'id'
                              ? `Halaman ${pageNum} (baris instan TS)`
                              : `Page ${pageNum} (instant TS rows)`
                        }
                        className={`h-7 min-w-[28px] rounded border px-2 font-mono text-[11px] font-medium tabular-nums transition-colors shrink-0 ${
                          safeCurrentPage === pageNum
                            ? 'border-emerald-600 bg-emerald-700 text-white'
                            : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
                        }`}
                      >
                        {pageNum}
                      </button>
                    </React.Fragment>
                  );
                })}

                <button
                  type="button"
                  onClick={() => handlePageChange(safeCurrentPage + 1)}
                  disabled={safeCurrentPage >= totalPages}
                  aria-label={lang === 'id' ? 'Halaman berikutnya' : 'Next page'}
                  className="inline-flex h-7 items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <span className="hidden sm:inline">{lang === 'id' ? 'Next' : 'Next'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>

                {totalPages > 1 && (
                  <select
                    value={safeCurrentPage}
                    onChange={(e) => handlePageChange(Number(e.target.value))}
                    aria-label={lang === 'id' ? 'Lompat ke halaman' : 'Jump to page'}
                    className="ml-1 h-7 rounded border border-slate-700 bg-slate-900 px-2 font-mono text-[11px] text-slate-200 [color-scheme:dark] focus:border-emerald-500 focus:outline-none"
                  >
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <option key={p} value={p} className="bg-slate-900 text-slate-100">
                        {lang === 'id' ? `Hal ${p}/${totalPages}` : `Page ${p}/${totalPages}`}
                      </option>
                    ))}
                  </select>
                )}
              </nav>

              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 tabular-nums">
                <Database className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>
                  {totalMatchingRows === 0
                    ? '0 / 0'
                    : `#${String(pageStartIndex + 1).padStart(3, '0')}–#${String(pageEndIndex).padStart(3, '0')} / ${totalMatchingRows}`}
                </span>
                <span className="hidden text-slate-500 sm:inline">·</span>
                <span className="hidden text-emerald-400 sm:inline">
                  {activeChunkBadgeLabel
                    ? `Chunk ${activeChunkBadgeLabel}`
                    : lang === 'id'
                      ? 'Instan TS'
                      : 'Instant TS'}
                </span>
              </div>
            </div>

            {cacheEvictionNotice && (
              <p
                data-testid="chunk-cache-status"
                className="font-mono text-[11px] text-slate-400"
              >
                {cacheEvictionNotice}
              </p>
            )}
          </div>

          {/* Compact Clickable Page Row Selector (10/25/50/100 titles, zero <pre> bloat) */}
          <div className="border-b border-slate-800/90 bg-[#0D1118]">
            {isLoadingChunk ? (
              <div className="flex items-center gap-2 px-4 py-4 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-400" />
                <span>
                  {lang === 'id'
                    ? `Memuat chunk statis ${activeChunkBadgeLabel || '.jsonl.txt'}...`
                    : `Loading static chunk ${activeChunkBadgeLabel || '.jsonl.txt'}...`}
                </span>
              </div>
            ) : chunkError ? (
              <div className="flex items-center justify-between gap-2 px-4 py-3 text-xs text-rose-400">
                <span>{chunkError}</span>
                <button
                  type="button"
                  onClick={() => {
                    activeChunkPathsKeyRef.current = null;
                    setChunkError(null);
                    setChunkRetryToken((n) => n + 1);
                  }}
                  className="rounded border border-rose-800 px-2.5 py-1 text-[11px] font-medium text-rose-200 hover:bg-rose-950 whitespace-nowrap"
                >
                  {lang === 'id' ? 'Muat Ulang' : 'Retry'}
                </button>
              </div>
            ) : pageRows.length > 0 ? (
              <div
                role="listbox"
                aria-label={lang === 'id' ? 'Daftar baris pada halaman aktif' : 'Rows on active page'}
                className="max-h-[176px] divide-y divide-slate-800/60 overflow-y-auto"
              >
                {pageRows.map((row) => {
                  const isRowActive = activePageRow?.entry.id === row.entry.id;
                  const rowLang = detectDatasetEntryLanguage(row.entry).toUpperCase();
                  return (
                    <button
                      key={row.entry.id}
                      type="button"
                      role="option"
                      aria-selected={isRowActive}
                      onClick={() => setSelectedRowId(row.entry.id)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-xs transition-colors ${
                        isRowActive
                          ? 'bg-emerald-950/60 text-white'
                          : 'text-slate-300 hover:bg-slate-900/90'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="w-10 shrink-0 font-mono text-[11px] text-emerald-400 tabular-nums">
                          #{String(row.globalNumber).padStart(3, '0')}
                        </span>
                        <span className="truncate font-sans text-xs font-medium">
                          {row.entry.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-slate-400 tabular-nums">
                        <span>{rowLang}</span>
                        <span className="text-slate-600">·</span>
                        <span
                          className={
                            row.storageTier === 'static'
                              ? 'text-emerald-400'
                              : 'text-slate-400'
                          }
                        >
                          {row.storageTier === 'static' ? '.jsonl.txt' : 'TS'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Strictly 1 Active Entry Mounted in DOM (Fast on All Devices & WebViews) */}
          <div
            data-testid="single-jsonl-preview"
            className="min-h-[260px] p-4 font-mono text-xs leading-relaxed text-slate-200"
          >
            {isLoadingChunk ? (
              <div className="flex items-center gap-2 py-8 text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
                <span>
                  {lang === 'id'
                    ? 'Membaca baris kode dari arsip statis .jsonl.txt...'
                    : 'Reading code row from static .jsonl.txt archive...'}
                </span>
              </div>
            ) : !activeEntry || !activePageRow ? (
              <div className="flex flex-col items-start gap-2.5 py-6 text-slate-400">
                <p>
                  {lang === 'id'
                    ? 'Tidak ada baris pada kategori ini untuk filter bahasa atau verifikasi aktif.'
                    : 'No rows in this category for the active language or verification filter.'}
                </p>
                {previewLang !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewLang('all');
                      setCurrentPage(1);
                      setSelectedRowId('');
                    }}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap"
                  >
                    {lang === 'id' ? 'Tampilkan Semua Bahasa' : 'Show All Languages'}
                  </button>
                )}
              </div>
            ) : viewMode === 'readable' ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-emerald-400 tabular-nums">
                    #{String(activePageRow.globalNumber).padStart(3, '0')} ·{' '}
                    {activeCategorySummary.label} · {activeEntryLang.toUpperCase()} ·{' '}
                    {activePageRow.storageTier === 'static'
                      ? `Chunk ${activePageRow.chunkFileName ?? 'p001.jsonl.txt'}`
                      : 'Instan TS'}
                  </span>
                  <span className="truncate text-slate-400">
                    {normalizeDatasetSourceRef(activeEntry.sourceRef)}
                  </span>
                </div>

                <p className="font-sans text-sm font-semibold text-white">{activeEntry.title}</p>

                <p className="text-[11px] leading-relaxed text-slate-300">
                  <span className="font-semibold text-slate-400">USER: </span>
                  {activeEntry.userPrompt}
                </p>

                <pre className="max-h-[320px] overflow-auto rounded-lg border border-slate-800 bg-[#0A0D12] p-3.5 text-[11px] leading-relaxed text-slate-100 whitespace-pre-wrap break-words">
                  <code>{activeEntry.assistantResponse}</code>
                </pre>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="font-semibold text-emerald-400 tabular-nums">
                    {lang === 'id'
                      ? `Baris #${String(activePageRow.globalNumber).padStart(3, '0')} dari ${totalMatchingRows} (1 blok aktif)`
                      : `Line #${String(activePageRow.globalNumber).padStart(3, '0')} of ${totalMatchingRows} (1 active block)`}
                  </span>
                  <span>
                    {lang === 'id'
                      ? 'Unduh berkas kategori untuk seluruh baris'
                      : 'Download category file for all rows'}
                  </span>
                </div>
                <pre className="max-h-[320px] overflow-auto rounded-lg border border-slate-800 bg-[#0A0D12] p-3.5 text-[11px] leading-relaxed text-slate-200 whitespace-pre-wrap break-all">
                  <code>{activeRawJsonlLine}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
