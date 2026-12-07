'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Download,
  Plus,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Copy,
  Check,
  Search,
  RotateCcw,
  Loader2,
  Wrench,
  Archive,
  Pencil,
  ShieldCheck,
  XCircle,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import { DatasetDownloadBox } from './DatasetDownloadBox';
import {
  DATASET_CATEGORIES,
  validateDatasetCandidate,
  buildTrainingKitZip,
  type DatasetCategory,
  type DatasetEntry,
  type CandidateValidationResult,
} from '@/lib/ai-pipeline';
import {
  UNUL_REFERENCE_TEMPLATES,
  auditDatasetAccuracy,
  buildChatMlDatasetRow,
  buildJsonlDownloadPackage,
  buildJsonlPackZip,
  normalizeDatasetSourceRef,
  type AccuracyAuditReport,
} from '@/lib/unul-dataset-library';
import {
  STATIC_MANIFEST_FALLBACK,
  fetchSingleStaticChunk,
  fetchStaticDatasetManifest,
  resolveStaticDatasetUrl,
  type StaticDatasetManifest,
} from '@/lib/unul-static-chunks';

function triggerDownload(content: string | Uint8Array, filename: string, mimeType: string) {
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

const PROGRESS_SEGMENTS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

export function DatasetFactoryView() {
  const {
    datasetEntries,
    addDatasetEntries,
    updateDatasetEntry,
    resetDatasetEntries,
    trainingConfig,
  } = useDocsApp();

  const manualSectionRef = useRef<HTMLDivElement | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<'all' | DatasetCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(datasetEntries[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Synthetic Teacher Generator state
  const [genCategory, setGenCategory] = useState<DatasetCategory>('code_gen');
  const [genReferenceId, setGenReferenceId] = useState<string>('');
  const [genTopic, setGenTopic] = useState('');
  const [genCount, setGenCount] = useState<number>(2);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genNotice, setGenNotice] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const [staticManifest, setStaticManifest] = useState<StaticDatasetManifest>(
    STATIC_MANIFEST_FALLBACK
  );
  const [isExportingZip, setIsExportingZip] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchStaticDatasetManifest(controller.signal).then((fresh) => {
      if (!controller.signal.aborted) {
        setStaticManifest(fresh);
      }
    });
    return () => controller.abort();
  }, []);

  const customEntryCount = datasetEntries.filter((e) => e.sourceOrigin !== 'seed').length;
  const seedEntryCount = datasetEntries.filter((e) => e.sourceOrigin === 'seed').length;
  const totalCuratedSeedCount = seedEntryCount + staticManifest.staticRowCount;

  // Manual Entry + Accuracy Auditor state
  const [showManualForm, setShowManualForm] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [editingIsSeed, setEditingIsSeed] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualCategory, setManualCategory] = useState<DatasetCategory>('code_gen');
  const [manualSourceRef, setManualSourceRef] = useState('github.com/wisatamasalalu/unul');
  const [manualPrompt, setManualPrompt] = useState('');
  const [manualExplanation, setManualExplanation] = useState('');
  const [manualCode, setManualCode] = useState(`datang
untuk array.dinamis
^^ Uji langsung di compiler Enki & Audit Ketelitian sebelum disimpan ke JSONL
takdir.soft pesan = "dataset unul siap"
pesan |> huruf_besar() |> ketik()
pergi`);
  const [manualValidation, setManualValidation] = useState<CandidateValidationResult | null>(null);
  const [manualAudit, setManualAudit] = useState<AccuracyAuditReport | null>(null);
  const [manualFormError, setManualFormError] = useState<string | null>(null);

  const composition = useMemo(() => {
    const total = datasetEntries.length + staticManifest.staticRowCount;
    return DATASET_CATEGORIES.map((meta) => {
      const instantCount = datasetEntries.filter((e) => e.category === meta.id).length;
      const staticCount = staticManifest.categories[meta.id]?.staticRowCount ?? 0;
      const count = instantCount + staticCount;
      const actualPercent = total === 0 ? 0 : Math.round((count / total) * 100);
      return {
        category: meta.id,
        label: meta.label,
        instantCount,
        staticCount,
        count,
        actualPercent,
        targetPercent: meta.targetPercent,
        deltaPercent: actualPercent - meta.targetPercent,
      };
    });
  }, [datasetEntries, staticManifest]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return datasetEntries.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.userPrompt.toLowerCase().includes(q) ||
        entry.assistantResponse.toLowerCase().includes(q) ||
        (entry.sourceRef ?? '').toLowerCase().includes(q)
      );
    });
  }, [datasetEntries, categoryFilter, searchQuery]);

  const selectedEntry: DatasetEntry | null =
    filteredEntries.find((e) => e.id === selectedId) ?? filteredEntries[0] ?? null;

  const selectedEntryAudit = useMemo(() => {
    if (!selectedEntry) return null;
    return auditDatasetAccuracy({
      category: selectedEntry.category,
      code: selectedEntry.unulCode,
      userPrompt: selectedEntry.userPrompt,
      assistantResponse: selectedEntry.assistantResponse,
    });
  }, [selectedEntry]);

  const selectedRefObj = useMemo(
    () => UNUL_REFERENCE_TEMPLATES.find((r) => r.id === genReferenceId) ?? null,
    [genReferenceId]
  );

  const runSyntheticGeneration = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setGenNotice(null);

    try {
      const res = await fetch('/api/ai/dataset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: genCategory,
          topic: genTopic,
          referenceId: genReferenceId || undefined,
          count: genCount,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Gagal menyintesis pasangan data latih.');
      }
      const newEntries = (data.entries ?? []) as DatasetEntry[];
      if (newEntries.length > 0) {
        addDatasetEntries(newEntries);
        setSelectedId(newEntries[0].id);
        const modelSuffix = data.usedFallback
          ? ` (via model cadangan ${data.model})`
          : '';
        const refSuffix =
          Array.isArray(data.referencesUsed) && data.referencesUsed.length > 0
            ? ` · Referensi: ${data.referencesUsed.join(', ')}`
            : '';
        setGenNotice({
          type: 'ok',
          text: `${newEntries.length} baris sintetis ditambahkan${modelSuffix}: ${data.verifiedCount} lolos Enki / konseptual, ${data.kiamatCount} tertangkap Kiamat${refSuffix}.`,
        });
        setGenTopic('');
      }
    } catch (err) {
      setGenNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Terjadi kesalahan jaringan saat sintesis.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateSynthetic = async (e: React.FormEvent) => {
    e.preventDefault();
    await runSyntheticGeneration();
  };

  const loadReferenceIntoManualEditor = (refId: string) => {
    const ref = UNUL_REFERENCE_TEMPLATES.find((r) => r.id === refId);
    if (!ref) return;
    setEditingEntryId(null);
    setEditingIsSeed(false);
    setManualTitle(`Variasi: ${ref.title}`);
    setManualCategory(ref.category);
    setManualSourceRef(ref.sourcePath);
    setManualPrompt(ref.suggestedPrompt);
    setManualExplanation(ref.summary);
    setManualCode(ref.code);
    setManualValidation(validateDatasetCandidate(ref.code, 'reference_template.unul'));
    setManualAudit(
      auditDatasetAccuracy({
        category: ref.category,
        code: ref.code,
        userPrompt: ref.suggestedPrompt,
      })
    );
    setManualFormError(null);
    setShowManualForm(true);
    window.requestAnimationFrame(() => {
      manualSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const loadEntryIntoManualEditor = (entry: DatasetEntry) => {
    setEditingEntryId(entry.id);
    setEditingIsSeed(entry.sourceOrigin === 'seed');
    setManualTitle(entry.sourceOrigin === 'seed' ? `${entry.title} (Revisi)` : entry.title);
    setManualCategory(entry.category);
    setManualSourceRef(entry.sourceRef ?? 'ai.unul.dev');
    setManualPrompt(entry.userPrompt);
    const strippedExplanation = entry.unulCode
      ? entry.assistantResponse.replace(/```(?:unul)?[\s\S]*?```/i, '').trim()
      : '';
    setManualExplanation(strippedExplanation);
    setManualCode(entry.category === 'qa' ? entry.assistantResponse : entry.unulCode ?? '');
    if (entry.category !== 'qa' && entry.unulCode) {
      setManualValidation(validateDatasetCandidate(entry.unulCode, 'edit_sample.unul'));
    } else {
      setManualValidation(null);
    }
    setManualAudit(
      auditDatasetAccuracy({
        category: entry.category,
        code: entry.category === 'qa' ? undefined : entry.unulCode,
        userPrompt: entry.userPrompt,
        assistantResponse: entry.assistantResponse,
      })
    );
    setManualFormError(null);
    setShowManualForm(true);
    window.requestAnimationFrame(() => {
      manualSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleValidateAndAuditManual = () => {
    setManualFormError(null);
    if (manualCategory !== 'qa') {
      const res = validateDatasetCandidate(manualCode, 'manual_sample.unul');
      setManualValidation(res);
    } else {
      setManualValidation(null);
    }
    const audit = auditDatasetAccuracy({
      category: manualCategory,
      code: manualCategory === 'qa' ? undefined : manualCode,
      userPrompt: manualPrompt,
      assistantResponse: manualCategory === 'qa' ? manualCode : undefined,
    });
    setManualAudit(audit);
  };

  const handleSaveManual = (asDebuggingPair = false) => {
    setManualFormError(null);
    if (!manualTitle.trim() || !manualPrompt.trim()) {
      setManualFormError('Judul dan instruksi prompt wajib diisi sebelum menyimpan.');
      return;
    }

    const isQa = manualCategory === 'qa';
    const validation = isQa
      ? null
      : validateDatasetCandidate(manualCode, 'manual_sample.unul');
    const audit = auditDatasetAccuracy({
      category: manualCategory,
      code: isQa ? undefined : manualCode,
      userPrompt: manualPrompt,
      assistantResponse: isQa ? manualCode : undefined,
    });

    if (validation) setManualValidation(validation);
    setManualAudit(audit);

    if (asDebuggingPair && validation && !validation.passed) {
      const firstDiag = validation.runResult.diagnostics[0];
      const debugEntry: DatasetEntry = {
        id: `manual-dbg-${Date.now()}`,
        category: 'debugging',
        title: `Debug Kiamat: ${manualTitle.trim()}`,
        userPrompt: `Kode UNUL berikut memicu galat compiler:\n${manualCode.trim()}\n\nPesan Enki: ${firstDiag?.message ?? validation.compilerSummary}\nBagaimana penjelasannya?`,
        assistantResponse: `Penyebab galat: **${firstDiag?.message ?? validation.compilerSummary}**.\n\nPanduan Cerdas Enki: ${firstDiag?.hint ?? 'Periksa pragma dan sintaks blok datang...pergi.'}`,
        unulCode: manualCode.trim(),
        sourceOrigin: 'manual',
        sourceRef: manualSourceRef.trim() || 'manual-kiamat-lab',
        status: 'kiamat_caught',
        compilerSummary: `Disimpan sebagai pasangan Debugging (${validation.compilerSummary})`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      addDatasetEntries([debugEntry]);
      setSelectedId(debugEntry.id);
      setShowManualForm(false);
      setEditingEntryId(null);
      setEditingIsSeed(false);
      setManualTitle('');
      setManualPrompt('');
      setManualExplanation('');
      return;
    }

    const explanationPrefix = manualExplanation.trim() || 'Kode UNUL terverifikasi Enki Engine:';
    const targetId =
      editingEntryId && !editingIsSeed ? editingEntryId : `manual-${Date.now()}`;
    const entryStatus: DatasetEntry['status'] = isQa
      ? 'conceptual'
      : validation?.passed && audit.errorCount === 0
        ? 'verified'
        : 'kiamat_caught';

    const nextEntry: DatasetEntry = {
      id: targetId,
      category: manualCategory,
      title: manualTitle.trim(),
      userPrompt: manualPrompt.trim(),
      assistantResponse: isQa
        ? manualCode.trim()
        : `${explanationPrefix}\n\n\`\`\`unul\n${manualCode.trim()}\n\`\`\``,
      unulCode: isQa ? undefined : manualCode.trim(),
      sourceOrigin: 'manual',
      sourceRef: manualSourceRef.trim() || 'ai.unul.dev',
      status: entryStatus,
      compilerSummary: isQa
        ? `Entri konseptual manual · ${audit.summary}`
        : `${validation?.compilerSummary ?? 'Tervalidasi.'} · Audit ${audit.passedChecks}/${audit.totalChecks} aturan.`,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    if (editingEntryId && !editingIsSeed) {
      updateDatasetEntry(editingEntryId, nextEntry);
    } else {
      addDatasetEntries([nextEntry]);
    }

    setSelectedId(nextEntry.id);
    setShowManualForm(false);
    setEditingEntryId(null);
    setEditingIsSeed(false);
    setManualTitle('');
    setManualPrompt('');
    setManualExplanation('');
  };

  const handleCopyJsonl = async (entry: DatasetEntry) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(buildChatMlDatasetRow(entry)));
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const collectAllEntriesForExport = async (): Promise<DatasetEntry[]> => {
    const chunkPaths = DATASET_CATEGORIES.flatMap(
      (c) => staticManifest.categories[c.id]?.chunks.map((ch) => ch.path) ?? []
    );
    const chunkLists = await Promise.all(chunkPaths.map((p) => fetchSingleStaticChunk(p)));
    return [...datasetEntries, ...chunkLists.flat()];
  };

  const handleDownloadAllJsonlZip = async () => {
    if (isExportingZip) return;
    if (customEntryCount === 0 && staticManifest.allZipPath) {
      const a = document.createElement('a');
      a.href = resolveStaticDatasetUrl(staticManifest.allZipPath);
      a.download = 'unul-dataset-all.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }

    setIsExportingZip(true);
    try {
      const merged = await collectAllEntriesForExport();
      const files = buildJsonlDownloadPackage(merged, { onlyVerified: false, prefix: 'unul' });
      const zipBytes = buildJsonlPackZip(files);
      triggerDownload(zipBytes, 'unul-dataset-all.zip', 'application/zip');
    } finally {
      setIsExportingZip(false);
    }
  };

  const handleDownloadBundleZip = async () => {
    if (isExportingZip) return;
    setIsExportingZip(true);
    try {
      const merged = await collectAllEntriesForExport();
      const zipBytes = buildTrainingKitZip(trainingConfig, merged);
      triggerDownload(zipBytes, 'unul-ai-training-kit.zip', 'application/zip');
    } finally {
      setIsExportingZip(false);
    }
  };

  return (
    <main className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end dark:border-slate-800">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tahap 01
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                /
              </span>
              Kurasi, Sintesis Ground-Truth &amp; Enki Accuracy Validator
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Pabrik Dataset ChatML UNUL
            </h1>
            <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">
              Dilengkapi <strong>{totalCuratedSeedCount} contoh JSONL bawaan</strong> ({seedEntryCount}{' '}
              instan TS + {staticManifest.staticRowCount} chunk statis{' '}
              <span className="font-mono text-xs">.jsonl.txt</span>) dari repositori{' '}
              <a
                href="https://github.com/wisatamasalalu/unul"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
              >
                github.com/wisatamasalalu/unul
              </a>{' '}
              dan dokumentasi{' '}
              <a
                href="https://unul.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
              >
                unul.dev
              </a>
              . Jelajahi seluruh baris per halaman tanpa membebani memori WebView, atau unduh semua
              paket JSONL sekaligus.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isExportingZip}
              onClick={() => void handleDownloadAllJsonlZip()}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh Semua JSONL (.zip)</span>
            </button>
            <button
              type="button"
              disabled={isExportingZip}
              onClick={() => void handleDownloadBundleZip()}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Archive className="h-3.5 w-3.5" />
              <span>Unduh Bundle Training (.zip)</span>
            </button>
          </div>
        </div>

        {/* 4-Category Composition Target Strip (Zero inline styles) */}
        <section
          aria-label="Komposisi kategori dataset"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {composition.map((stat) => (
            <div
              key={stat.category}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-[#11151C]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {stat.label}
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Target {stat.targetPercent}%
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
                  {stat.count}
                  <span className="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                    baris
                  </span>
                </p>
                <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                  Aktual {stat.actualPercent}%
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                {stat.instantCount} instan TS + {stat.staticCount} chunk statis
              </p>
              <div
                aria-hidden="true"
                className="mt-2.5 flex gap-1"
              >
                {PROGRESS_SEGMENTS.map((threshold) => (
                  <div
                    key={threshold}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      stat.actualPercent >= threshold - 5
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Mintlify-Style Ready-to-Download Community JSONL Pack */}
        <div className="mt-8">
          <DatasetDownloadBox entries={datasetEntries} />
        </div>

        {/* Generator + Reference-Grounded Manual Editor & Accuracy Tester */}
        <section
          ref={manualSectionRef}
          className="mt-8 rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#11151C]"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Sintesis Otomatis Berbasis Referensi GitHub/Docs + Editor &amp; Uji Ketelitian
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Pilih contoh kode asli dari{' '}
                <span className="font-mono">github.com/wisatamasalalu/unul</span> atau dokumentasi
                sebagai acuan Teacher Model, lalu uji ketelitiannya secara otomatis maupun manual.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowManualForm((prev) => !prev);
                if (showManualForm) {
                  setEditingEntryId(null);
                  setEditingIsSeed(false);
                }
              }}
              className="inline-flex h-9 items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap sm:self-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showManualForm ? 'Tutup Editor Manual' : 'Editor Manual & Uji Ketelitian'}</span>
            </button>
          </div>

          <form
            onSubmit={handleGenerateSynthetic}
            className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-3">
              <label
                htmlFor="gen-category"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Kategori Target
              </label>
              <select
                id="gen-category"
                value={genCategory}
                onChange={(e) => setGenCategory(e.target.value as DatasetCategory)}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {DATASET_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label} ({c.targetPercent}%)
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="gen-reference"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Referensi Docs &amp; GitHub
              </label>
              <select
                id="gen-reference"
                value={genReferenceId}
                onChange={(e) => setGenReferenceId(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="">Otomatis (Pilih Relevan)</option>
                {UNUL_REFERENCE_TEMPLATES.map((ref) => (
                  <option key={ref.id} value={ref.id}>
                    {ref.sourcePath} — {ref.title.split('(')[0].trim()}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="gen-topic"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Fokus Topik (Opsional)
              </label>
              <input
                id="gen-topic"
                type="text"
                value={genTopic}
                onChange={(e) => setGenTopic(e.target.value)}
                placeholder="Contoh: tic tac toe, database .imah, portal utas"
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="md:col-span-1">
              <label
                htmlFor="gen-count"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Jumlah
              </label>
              <select
                id="gen-count"
                value={genCount}
                onChange={(e) => setGenCount(Number(e.target.value))}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-2 font-mono text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isGenerating}
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Menyintesis...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Bangkitkan</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Active Reference Context Preview Strip */}
          {selectedRefObj && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div className="flex min-w-0 items-center gap-2 text-slate-600 dark:text-slate-300">
                <Code2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="truncate">
                  <strong className="text-slate-900 dark:text-white">
                    {selectedRefObj.sourcePath}
                  </strong>
                  {' — '}
                  {selectedRefObj.summary}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={selectedRefObj.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
                >
                  <span>Lihat Sumber</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => loadReferenceIntoManualEditor(selectedRefObj.id)}
                  className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  Muat ke Editor Manual
                </button>
              </div>
            </div>
          )}

          {genNotice && (
            <div
              role="status"
              className={`mt-4 flex flex-col gap-2 rounded-lg border px-4 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between ${
                genNotice.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
              }`}
            >
              <span>{genNotice.text}</span>
              {genNotice.type === 'error' && (
                <button
                  type="button"
                  onClick={runSyntheticGeneration}
                  disabled={isGenerating}
                  className="inline-flex h-7 items-center justify-center rounded-md border border-rose-300 bg-white px-3 text-[11px] font-semibold text-rose-800 transition-colors hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200 dark:hover:bg-rose-900"
                >
                  Coba Lagi
                </button>
              )}
            </div>
          )}

          {/* Collapsible Manual Editor + Enki Accuracy Auditor */}
          {showManualForm && (
            <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    {editingEntryId
                      ? editingIsSeed
                        ? 'Sunting Salinan Revisi dari Seed Kurasi & Uji Ketelitian'
                        : 'Sunting Entri Kustom & Uji Ketelitian'
                      : 'Editor Manual Dataset & Uji Ketelitian Compiler Enki'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {editingIsSeed
                      ? 'Seed bawaan tetap terlindungi; menyimpan akan menambahkan versi revisi baru ke korpus JSONL Anda.'
                      : 'Muat contoh asli dari repositori UNUL atau tulis pasangan ChatML Anda sendiri, lalu jalankan audit 6 aturan ketelitian.'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="manual-ref-picker" className="sr-only">
                    Muat template dari GitHub atau Docs
                  </label>
                  <select
                    id="manual-ref-picker"
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        loadReferenceIntoManualEditor(e.target.value);
                        e.target.value = '';
                      }
                    }}
                    className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <option value="">Muat Contoh GitHub / Docs...</option>
                    {UNUL_REFERENCE_TEMPLATES.map((ref) => (
                      <option key={ref.id} value={ref.id}>
                        {ref.sourcePath} ({ref.sourceLabel})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="manual-title"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Judul Sampel
                    </label>
                    <input
                      id="manual-title"
                      type="text"
                      value={manualTitle}
                      onChange={(e) => setManualTitle(e.target.value)}
                      placeholder="Contoh: Validasi mutasi takdir.hard atau kapsul .imah"
                      className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="manual-cat"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Kategori
                      </label>
                      <select
                        id="manual-cat"
                        value={manualCategory}
                        onChange={(e) => setManualCategory(e.target.value as DatasetCategory)}
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {DATASET_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="manual-source-ref"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Referensi Sumber
                      </label>
                      <input
                        id="manual-source-ref"
                        type="text"
                        value={manualSourceRef}
                        onChange={(e) => setManualSourceRef(e.target.value)}
                        placeholder="tests/c/tes_imah.unul"
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="manual-prompt"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Instruksi / Prompt Pengguna (role: user)
                    </label>
                    <textarea
                      id="manual-prompt"
                      rows={3}
                      value={manualPrompt}
                      onChange={(e) => setManualPrompt(e.target.value)}
                      placeholder="Tuliskan pertanyaan atau perintah pengguna untuk pasangan ChatML ini..."
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>

                  {manualCategory !== 'qa' && (
                    <div>
                      <label
                        htmlFor="manual-explanation"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Penjelasan Singkat Asisten (Opsional)
                      </label>
                      <input
                        id="manual-explanation"
                        type="text"
                        value={manualExplanation}
                        onChange={(e) => setManualExplanation(e.target.value)}
                        placeholder="Contoh: Gunakan pragma untuk array.dinamis sebelum ko()."
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="manual-code"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {manualCategory === 'qa'
                      ? 'Jawaban Konseptual Asisten (role: assistant)'
                      : 'Kode UNUL (Akan diuji Enki Engine + Audit 6 Aturan Ketelitian)'}
                  </label>
                  <textarea
                    id="manual-code"
                    rows={8}
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-[#0F131A] p-3 font-mono text-xs leading-relaxed text-slate-100 focus:border-emerald-500 focus:outline-none dark:border-slate-700"
                  />

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleValidateAndAuditManual}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Uji Ketelitian &amp; Compiler Enki</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSaveManual(false)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      <span>
                        {editingEntryId && !editingIsSeed
                          ? 'Perbarui Entri Kustom'
                          : 'Simpan ke Korpus JSONL'}
                      </span>
                    </button>

                    {manualValidation && !manualValidation.passed && (
                      <button
                        type="button"
                        onClick={() => handleSaveManual(true)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                      >
                        <Wrench className="h-3.5 w-3.5" />
                        <span>Jadikan Pasangan Debugging</span>
                      </button>
                    )}
                  </div>

                  {manualFormError && (
                    <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                      {manualFormError}
                    </p>
                  )}

                  {/* Deterministic Accuracy Audit Checklist */}
                  {manualAudit && (
                    <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
                        <p
                          className={`font-semibold ${
                            manualAudit.verdict === 'accurate'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : manualAudit.verdict === 'needs_review'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {manualAudit.summary}
                        </p>
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                          {manualAudit.passedChecks}/{manualAudit.totalChecks}
                        </span>
                      </div>

                      <ul className="mt-2.5 space-y-1.5">
                        {manualAudit.checks.map((chk) => (
                          <li key={chk.id} className="flex items-start gap-2">
                            {chk.passed ? (
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : chk.severity === 'warning' ? (
                              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                            ) : (
                              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                            )}
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-900 dark:text-slate-100">
                                {chk.label}:
                              </span>{' '}
                              <span className="text-slate-600 dark:text-slate-400">
                                {chk.detail}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>

                      {manualValidation && manualValidation.runResult.output.length > 0 && (
                        <div className="mt-3 border-t border-slate-200 pt-2.5 dark:border-slate-800">
                          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            Keluaran Enki Simulator:
                          </p>
                          <pre className="mt-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                            {manualValidation.runResult.output.join('\n')}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Filter Bar + Corpus Table & JSONL Inspector Split */}
        <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Searchable Corpus Table */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Segmented Category Filter */}
              <div
                className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
                role="tablist"
                aria-label="Filter kategori dataset"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'all'}
                  onClick={() => setCategoryFilter('all')}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === 'all'
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Semua ({datasetEntries.length})
                </button>
                {DATASET_CATEGORIES.map((c) => {
                  const shortLabel =
                    c.id === 'code_gen'
                      ? 'Kode'
                      : c.id === 'translation'
                        ? 'Translasi'
                        : c.id === 'debugging'
                          ? 'Kiamat'
                          : 'Konsep';
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={categoryFilter === c.id}
                      onClick={() => setCategoryFilter(c.id)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        categoryFilter === c.id
                          ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-52">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    aria-label="Cari baris dataset"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul, prompt, atau path..."
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                {customEntryCount > 0 &&
                  (confirmReset ? (
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                      <span className="whitespace-nowrap">Hapus {customEntryCount} kustom?</span>
                      <button
                        type="button"
                        onClick={() => {
                          resetDatasetEntries();
                          setConfirmReset(false);
                        }}
                        className="font-semibold text-rose-700 hover:underline dark:text-rose-400"
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-slate-600 hover:underline dark:text-slate-300"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      title={`Bersihkan entri tambahan & sisakan ${seedEntryCount} seed bawaan`}
                      aria-label={`Reset entri tambahan ke ${seedEntryCount} seed bawaan`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-900"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Kustom</span>
                    </button>
                  ))}
              </div>
            </div>

            {/* Table (2 Clean Columns — No Delete Button to Protect Curated JSONL Corpus) */}
            <div className="max-h-[720px] overflow-auto rounded-xl border border-slate-200 dark:border-slate-800">
              {filteredEntries.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Tidak ada baris dataset yang cocok.
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Ubah filter kategori, hapus kata kunci pencarian, atau bangkitkan sampel baru.
                  </p>
                </div>
              ) : (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 z-10 bg-slate-50 dark:bg-slate-900">
                    <tr className="border-b border-slate-200 font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      <th className="px-4 py-3">Judul, Kategori &amp; Sumber</th>
                      <th className="px-4 py-3 w-36 text-right">Status Enki</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {filteredEntries.map((entry) => {
                      const isSelected = selectedEntry?.id === entry.id;
                      const catLabel =
                        DATASET_CATEGORIES.find((c) => c.id === entry.category)?.label ??
                        entry.category;
                      return (
                        <tr
                          key={entry.id}
                          className={`transition-colors ${
                            isSelected
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/30'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
                          }`}
                        >
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => setSelectedId(entry.id)}
                              className="block w-full text-left"
                            >
                              <span className="block font-semibold text-slate-950 dark:text-white">
                                {entry.title}
                              </span>
                              <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">
                                {catLabel}
                                <span aria-hidden="true" className="mx-1.5">
                                  ·
                                </span>
                                {entry.sourceOrigin === 'seed'
                                  ? 'Seed Kurasi'
                                  : entry.sourceOrigin === 'synthetic_gemini'
                                    ? 'Sintesis Teacher'
                                    : 'Input Manual'}
                                {entry.sourceRef && (
                                  <>
                                    <span aria-hidden="true" className="mx-1.5">
                                      ·
                                    </span>
                                    <span className="font-mono text-[10px]">
                                      {normalizeDatasetSourceRef(entry.sourceRef).replace(
                                        /^github\.com\/wisatamasalalu\/unul\//,
                                        ''
                                      )}
                                    </span>
                                  </>
                                )}
                              </span>
                            </button>
                          </td>
                          <td className="px-4 py-3 text-right align-middle">
                            {entry.status === 'verified' ? (
                              <span className="inline-flex items-center justify-end gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                <span>Lolos Enki</span>
                              </span>
                            ) : entry.status === 'kiamat_caught' ? (
                              <span className="inline-flex items-center justify-end gap-1 font-medium text-amber-700 dark:text-amber-400">
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                                <span>Kiamat Debug</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-end gap-1 font-medium text-slate-600 dark:text-slate-400">
                                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                                <span>Konseptual</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Right: ChatML JSONL Inspector + Deterministic Accuracy Audit */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#11151C]">
              {selectedEntry ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Inspektor Baris ChatML JSONL
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-slate-950 dark:text-white">
                        {selectedEntry.title}
                      </h3>
                      {selectedEntry.sourceRef && (
                        <p className="mt-1 truncate font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                          Sumber: {normalizeDatasetSourceRef(selectedEntry.sourceRef)}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => loadEntryIntoManualEditor(selectedEntry)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit &amp; Uji</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyJsonl(selectedEntry)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {copiedId === selectedEntry.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin JSONL</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Deterministic Accuracy Audit Summary */}
                  {selectedEntryAudit && (
                    <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-slate-950">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Audit Ketelitian UNUL</span>
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold tabular-nums ${
                            selectedEntryAudit.verdict === 'accurate'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : selectedEntryAudit.verdict === 'needs_review'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {selectedEntryAudit.passedChecks}/{selectedEntryAudit.totalChecks} lolos
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {selectedEntry.compilerSummary}
                      </p>
                    </div>
                  )}

                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">
                      Instruksi Pengguna (role: user)
                    </p>
                    <p className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3 text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                      {selectedEntry.userPrompt}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <p className="font-semibold text-slate-700 dark:text-slate-300">
                        Payload ChatML Siap Unsloth
                      </p>
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        50% minimal 12 bahasa · 20% generik · 10% tanpa system · 20% ground-truth lengkap
                      </span>
                    </div>
                    <pre className="max-h-64 overflow-auto rounded-lg bg-[#0F131A] p-3.5 font-mono text-[11px] leading-relaxed text-slate-100">
                      {JSON.stringify(buildChatMlDatasetRow(selectedEntry), null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                  Pilih salah satu baris korpus untuk melihat format ChatML JSONL.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
