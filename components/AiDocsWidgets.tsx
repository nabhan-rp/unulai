'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  Download,
  FileCode2,
  RotateCcw,
  Square,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  AI_BENCHMARK_SUITES,
  AI_PR_CHECKLIST_ITEMS,
  type AiDocsLang,
  type BenchmarkCase,
} from '@/lib/ai-docs-data';
import {
  buildAiDocsBundleFiles,
  buildAiDocsZip,
  buildEvalBenchmarkJson,
  generatePrMarkdownTemplate,
  type AiDocsExportScope,
} from '@/lib/ai-docs-export';

// --- SyncExternalStore for Contributor PR Checklist Persistence ---
const CHECKLIST_STORAGE_KEY = 'unul-ai-pr-checklist-v1';
const EMPTY_LIST: string[] = [];
let cachedChecklistRaw: string | null = null;
let cachedChecklistParsed: string[] = EMPTY_LIST;
const checklistListeners = new Set<() => void>();

function notifyChecklistListeners() {
  checklistListeners.forEach((cb) => cb());
}

function subscribeChecklist(callback: () => void) {
  checklistListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CHECKLIST_STORAGE_KEY) {
      cachedChecklistRaw = null;
      callback();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    checklistListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getChecklistSnapshot(): string[] {
  if (typeof window === 'undefined') return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return EMPTY_LIST;
    if (raw === cachedChecklistRaw) return cachedChecklistParsed;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedChecklistRaw = raw;
      cachedChecklistParsed = parsed.filter((x): x is string => typeof x === 'string');
      return cachedChecklistParsed;
    }
  } catch {
    // ignore corrupted storage
  }
  return EMPTY_LIST;
}

function getChecklistServerSnapshot(): string[] {
  return EMPTY_LIST;
}

function writeChecklistStore(next: string[]) {
  const serialized = JSON.stringify(next);
  cachedChecklistRaw = serialized;
  cachedChecklistParsed = next;
  try {
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, serialized);
  } catch {
    // ignore quota errors
  }
  notifyChecklistListeners();
}

function triggerBlobDownload(data: BlobPart, filename: string, mimeType: string) {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function OpenSourcePrChecklist({ lang }: { lang: AiDocsLang }) {
  const checkedIds = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getChecklistServerSnapshot
  );
  const [track, setTrack] = useState<'dataset-pr' | 'model-release'>('dataset-pr');
  const [showTemplate, setShowTemplate] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const trackItems = useMemo(
    () => AI_PR_CHECKLIST_ITEMS.filter((item) => item.track === track),
    [track]
  );

  const completedInTrack = trackItems.filter((item) => checkedIds.includes(item.id)).length;
  const percent =
    trackItems.length > 0 ? Math.round((completedInTrack / trackItems.length) * 100) : 0;

  const prMarkdown = useMemo(
    () => generatePrMarkdownTemplate(track, checkedIds, lang),
    [track, checkedIds, lang]
  );

  const toggleItem = (id: string) => {
    const current = getChecklistSnapshot();
    const exists = current.includes(id);
    const next = exists ? current.filter((x) => x !== id) : [...current, id];
    writeChecklistStore(next);
  };

  const resetCurrentTrack = () => {
    const trackIdSet = new Set(trackItems.map((i) => i.id));
    const current = getChecklistSnapshot();
    writeChecklistStore(current.filter((id) => !trackIdSet.has(id)));
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(prMarkdown);
      setCopiedTemplate(true);
      window.setTimeout(() => setCopiedTemplate(false), 2000);
    } catch {
      setCopiedTemplate(false);
    }
  };

  return (
    <section
      aria-label={lang === 'id' ? 'Checklist kontribusi PR' : 'PR contribution checklist'}
      className="my-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6 dark:border-slate-800 dark:bg-[#11151C]"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Pilih jalur kontribusi' : 'Choose contribution track'}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start dark:bg-slate-800/80"
        >
          <button
            type="button"
            role="tab"
            aria-selected={track === 'dataset-pr'}
            onClick={() => setTrack('dataset-pr')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              track === 'dataset-pr'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {lang === 'id' ? 'PR Dataset GitHub' : 'GitHub Dataset PR'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={track === 'model-release'}
            onClick={() => setTrack('model-release')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              track === 'model-release'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {lang === 'id' ? 'Rilis Model Hugging Face' : 'Hugging Face Model Release'}
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-mono font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {completedInTrack}/{trackItems.length} ({percent}%)
          </span>
          <button
            type="button"
            onClick={resetCurrentTrack}
            className="inline-flex items-center gap-1 text-slate-500 transition-colors hover:text-slate-900 whitespace-nowrap dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'Reset' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Segmented Tailwind progress indicator (zero inline styles) */}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={lang === 'id' ? 'Progres kesiapan PR' : 'PR readiness progress'}
        className="mt-4 flex gap-1.5"
      >
        {trackItems.map((item, idx) => (
          <div
            key={item.id}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx < completedInTrack
                ? 'bg-emerald-600 dark:bg-emerald-500'
                : 'bg-slate-200 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>

      <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
        {trackItems.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id} className="py-3.5 first:pt-2 last:pb-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(item.id)}
                className="group flex w-full items-start gap-3 text-left"
              >
                <span className="mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400">
                  {isChecked ? (
                    <CheckSquare className="h-4.5 w-4.5" />
                  ) : (
                    <Square className="h-4.5 w-4.5 text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300" />
                  )}
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span
                    className={`block text-sm font-semibold transition-colors ${
                      isChecked
                        ? 'text-slate-500 line-through dark:text-slate-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.title[lang]}
                  </span>
                  <span className="block text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail[lang]}
                  </span>
                  {item.commandHint && (
                    <code className="mt-1 inline-block rounded bg-slate-200/70 px-2 py-0.5 font-mono text-[11px] text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {item.commandHint}
                    </code>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={handleCopyTemplate}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          {copiedTemplate ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Template PR Disalin' : 'PR Template Copied'}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>
                {lang === 'id' ? 'Salin Template PR Markdown' : 'Copy Markdown PR Template'}
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowTemplate((prev) => !prev)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {showTemplate ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>
            {showTemplate
              ? lang === 'id'
                ? 'Sembunyikan Pratinjau'
                : 'Hide Preview'
              : lang === 'id'
                ? 'Pratinjau Template PR'
                : 'Preview PR Template'}
          </span>
        </button>
      </div>

      {showTemplate && (
        <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-[#0F131A] p-4 font-mono text-xs leading-relaxed text-slate-200 dark:border-slate-800">
          <code>{prMarkdown}</code>
        </pre>
      )}
    </section>
  );
}

type BenchmarkFilter = 'all' | BenchmarkCase['category'];

export function BenchmarkRubricPanel({ lang }: { lang: AiDocsLang }) {
  const [filter, setFilter] = useState<BenchmarkFilter>('all');
  const [downloaded, setDownloaded] = useState(false);

  const visibleCases = useMemo(
    () =>
      filter === 'all'
        ? AI_BENCHMARK_SUITES
        : AI_BENCHMARK_SUITES.filter((c) => c.category === filter),
    [filter]
  );

  const filterOptions: Array<{ id: BenchmarkFilter; label: { id: string; en: string } }> = [
    { id: 'all', label: { id: 'Semua (4)', en: 'All (4)' } },
    { id: 'syntax', label: { id: 'Sintaks Enki', en: 'Enki Syntax' } },
    { id: 'kiamat', label: { id: 'Kiamat', en: 'Kiamat' } },
    { id: 'translation', label: { id: 'Translasi', en: 'Translation' } },
    { id: 'memory', label: { id: 'OTIM/SNUL', en: 'OTIM/SNUL' } },
  ];

  const handleDownloadEval = () => {
    const content = buildEvalBenchmarkJson();
    triggerBlobDownload(content, 'eval_benchmark.json', 'application/json;charset=utf-8');
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <section
      aria-label={lang === 'id' ? 'Rubrik benchmark evaluasi UNUL-Coder' : 'UNUL-Coder benchmark rubric'}
      className="my-6 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Filter kategori benchmark' : 'Filter benchmark category'}
          className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-slate-800/80"
        >
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              onClick={() => setFilter(opt.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === opt.id
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {opt.label[lang]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleDownloadEval}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          {downloaded ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === 'id' ? 'JSON Diunduh' : 'JSON Downloaded'}</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Unduh eval_benchmark.json' : 'Download eval_benchmark.json'}</span>
            </>
          )}
        </button>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {visibleCases.map((item) => (
          <div key={item.id} className="p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                {item.title[lang]}
              </h4>
              <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                {item.id} · {item.targetPassRate}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-white">
                {lang === 'id' ? 'Prompt uji: ' : 'Eval prompt: '}
              </strong>
              {item.prompt[lang]}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <strong className="font-semibold text-slate-700 dark:text-slate-200">
                {lang === 'id' ? 'Kriteria lulus: ' : 'Pass criteria: '}
              </strong>
              {item.expectedRule[lang]}
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-[#0F131A] px-3.5 py-3 font-mono text-xs leading-relaxed text-slate-100">
              <code>{item.sampleCode}</code>
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AiDocsMdxExporter({ lang }: { lang: AiDocsLang }) {
  const [scope, setScope] = useState<AiDocsExportScope>('both');
  const [selectedPath, setSelectedPath] = useState<string>('README.md');
  const [downloadedZip, setDownloadedZip] = useState(false);
  const [copiedFile, setCopiedFile] = useState(false);

  const bundleFiles = useMemo(() => buildAiDocsBundleFiles(scope), [scope]);

  const activeFile = useMemo(
    () => bundleFiles.find((f) => f.path === selectedPath) ?? bundleFiles[0],
    [bundleFiles, selectedPath]
  );

  const totalKb = useMemo(() => {
    const encoder = new TextEncoder();
    const totalBytes = bundleFiles.reduce(
      (sum, file) => sum + encoder.encode(file.content).length,
      0
    );
    return (totalBytes / 1024).toFixed(1);
  }, [bundleFiles]);

  const handleDownloadZip = () => {
    const zipBytes = buildAiDocsZip(scope);
    const copy = new Uint8Array(zipBytes.byteLength);
    copy.set(zipBytes);
    triggerBlobDownload(copy.buffer, `unul-ai-open-source-docs-${scope}.zip`, 'application/zip');
    setDownloadedZip(true);
    window.setTimeout(() => setDownloadedZip(false), 2200);
  };

  const handleCopyActiveFile = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedFile(true);
      window.setTimeout(() => setCopiedFile(false), 1800);
    } catch {
      setCopiedFile(false);
    }
  };

  return (
    <section
      aria-label={lang === 'id' ? 'Ekspor paket dokumentasi MDX ZIP' : 'MDX ZIP documentation exporter'}
      className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]"
    >
      {/* Top Action Toolbar */}
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Pilih cakupan bahasa ekspor' : 'Select export language scope'}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'both', label: lang === 'id' ? 'Dwibahasa (ID+EN)' : 'Bilingual (ID+EN)' },
                { id: 'id', label: 'Indonesia' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={scope === opt.id}
                onClick={() => setScope(opt.id)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  scope === opt.id
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {bundleFiles.length} {lang === 'id' ? 'berkas' : 'files'} · ~{totalKb} KB
          </span>
        </div>

        <button
          type="button"
          onClick={handleDownloadZip}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          {downloadedZip ? (
            <>
              <Check className="h-4 w-4" />
              <span>{lang === 'id' ? 'Arsip ZIP Diunduh' : 'ZIP Archive Downloaded'}</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              <span>{lang === 'id' ? 'Unduh Paket MDX (.zip)' : 'Download MDX Bundle (.zip)'}</span>
            </>
          )}
        </button>
      </div>

      {/* File Selector + Live Preview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="max-h-[420px] overflow-y-auto border-b border-slate-200 p-3 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-slate-800">
          <p className="px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Daftar Berkas Arsip' : 'Archive File Manifest'}
          </p>
          <ul className="space-y-0.5">
            {bundleFiles.map((file) => {
              const isSelected = activeFile?.path === file.path;
              return (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => setSelectedPath(file.path)}
                    className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                      isSelected
                        ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{file.path}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col bg-[#0F131A] text-slate-100 lg:col-span-8">
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#141923] px-4 py-2.5">
            <span className="truncate font-mono text-xs text-slate-300">
              {activeFile?.path}
            </span>
            <button
              type="button"
              onClick={handleCopyActiveFile}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              {copiedFile ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{lang === 'id' ? 'Disalin' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>{lang === 'id' ? 'Salin Berkas' : 'Copy File'}</span>
                </>
              )}
            </button>
          </div>
          <pre className="max-h-[372px] overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
            <code>{activeFile?.content}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
