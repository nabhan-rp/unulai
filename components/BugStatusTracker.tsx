'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Paperclip,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  BUG_CATEGORIES,
  filterBugStatusRecords,
  summarizeBugCategories,
  summarizeBugStatuses,
  type BugCategory,
  type BugStatusRecord,
  type BugTrackingStatus,
  type CloudflareInfraStatus,
} from '@/lib/engine-bug-tracker';

interface BugStatusTrackerProps {
  records: BugStatusRecord[];
  isLoading: boolean;
  errorMessage: string | null;
  updatedAt: string | null;
  infraStatus: CloudflareInfraStatus | null;
  searchQuery: string;
  selectedBugId: string | null;
  updatingBugId?: string | null;
  onSelectBug: (bugId: string) => void;
  onOpenDiscussion: (bugId: string) => void;
  onUpdateStatus: (bugId: string, nextStatus: BugTrackingStatus) => void;
  onRefresh: () => void;
  onClearSearch?: () => void;
}

const STATUS_TABS: Array<{ value: BugTrackingStatus | 'all'; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 'Verified', label: 'Verified' },
  { value: 'Fixing', label: 'Fixing' },
  { value: 'Closed', label: 'Closed' },
];

export function BugStatusBadge({ status }: { status: BugTrackingStatus }) {
  if (status === 'Closed') {
    return (
      <span
        data-status-badge="Closed"
        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 whitespace-nowrap dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300"
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Closed</span>
      </span>
    );
  }
  if (status === 'Fixing') {
    return (
      <span
        data-status-badge="Fixing"
        className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 whitespace-nowrap dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-300"
      >
        <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Fixing</span>
      </span>
    );
  }
  return (
    <span
      data-status-badge="Verified"
      className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800 whitespace-nowrap dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300"
    >
      <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Verified</span>
    </span>
  );
}

export function BugStatusTracker({
  records,
  isLoading,
  errorMessage,
  updatedAt,
  infraStatus,
  searchQuery,
  selectedBugId,
  updatingBugId,
  onSelectBug,
  onOpenDiscussion,
  onUpdateStatus,
  onRefresh,
  onClearSearch,
}: BugStatusTrackerProps) {
  const [statusFilter, setStatusFilter] = useState<BugTrackingStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<BugCategory | 'all'>('all');
  const [showAllRows, setShowAllRows] = useState(false);

  const summary = useMemo(() => summarizeBugStatuses(records), [records]);
  const categorySummary = useMemo(() => summarizeBugCategories(records), [records]);

  const filteredRecords = useMemo(
    () =>
      filterBugStatusRecords(records, {
        status: statusFilter,
        category: categoryFilter,
        query: searchQuery,
      }),
    [records, statusFilter, categoryFilter, searchQuery]
  );

  const hasActiveFilter =
    statusFilter !== 'all' || categoryFilter !== 'all' || searchQuery.trim().length > 0;
  const isExpanded = showAllRows || hasActiveFilter;
  const visibleRecords = isExpanded ? filteredRecords : filteredRecords.slice(0, 8);

  const storageLabel = useMemo(() => {
    if (!infraStatus) return 'Sinkronisasi server';
    const d1Label = infraStatus.d1 === 'live' ? 'D1 Live' : 'D1 Local Fallback';
    const kvLabel =
      infraStatus.kv === 'live'
        ? infraStatus.cacheHit
          ? 'KV Hit'
          : 'KV Live'
        : infraStatus.cacheHit
          ? 'KV Cache Hit'
          : 'KV Local';
    const r2Label = infraStatus.r2 === 'live' ? 'R2 Live' : 'R2 Local';
    return `${d1Label} · ${kvLabel} · ${r2Label}`;
  }, [infraStatus]);

  return (
    <section
      id="status-bug-tracker"
      data-testid="bug-status-tracker"
      aria-label="Pelacak status real-time bug Enki Engine"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B0D11]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              02. Status Real-Time &amp; Filter Kategori Enki Engine
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem] dark:text-white">
              Bug Status Tracker
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Dikelola persisten lewat infrastruktur Cloudflare (D1, KV cache baca, R2 lampiran, dan
              Turnstile). Saring berdasarkan kategori teknis maupun status perbaikan, lalu buka
              diskusi developer langsung pada setiap entri bug.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p
              data-testid="cloudflare-infra-meta"
              className="text-xs text-slate-500 tabular-nums dark:text-slate-400"
            >
              {storageLabel}
              {updatedAt && (
                <>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>Sinkron {updatedAt.slice(0, 10)}</span>
                </>
              )}
            </p>
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Segarkan Data</span>
            </button>
          </div>
        </div>

        {/* Summary Strip + Status Filter Tabs */}
        <div className="mt-7 flex flex-col gap-4 border-t border-slate-200 pt-6 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:flex-wrap sm:items-center">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Dipantau</p>
              <p className="font-mono text-lg font-bold text-slate-950 tabular-nums dark:text-white">
                {summary.total}
              </p>
            </div>
            <div>
              <p className="text-xs text-rose-700 dark:text-rose-400">Verified</p>
              <p
                data-testid="status-count-verified"
                className="font-mono text-lg font-bold text-rose-700 tabular-nums dark:text-rose-400"
              >
                {summary.verified}
              </p>
            </div>
            <div>
              <p className="text-xs text-amber-700 dark:text-amber-400">Fixing</p>
              <p
                data-testid="status-count-fixing"
                className="font-mono text-lg font-bold text-amber-700 tabular-nums dark:text-amber-400"
              >
                {summary.fixing}
              </p>
            </div>
            <div>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">Closed</p>
              <p
                data-testid="status-count-closed"
                className="font-mono text-lg font-bold text-emerald-700 tabular-nums dark:text-emerald-400"
              >
                {summary.closed}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter status bug real-time"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1 lg:self-auto dark:bg-slate-900"
          >
            {STATUS_TABS.map((tab) => {
              const isActive = statusFilter === tab.value;
              const count =
                tab.value === 'all'
                  ? summary.total
                  : tab.value === 'Verified'
                    ? summary.verified
                    : tab.value === 'Fixing'
                      ? summary.fixing
                      : summary.closed;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStatusFilter(tab.value)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] opacity-70 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          data-testid="bug-category-filter-bar"
          className="mt-4 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter kategori bug Enki Engine"
        >
          <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Kategori:
          </span>
          <button
            type="button"
            aria-pressed={categoryFilter === 'all'}
            onClick={() => setCategoryFilter('all')}
            className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              categoryFilter === 'all'
                ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-600 dark:bg-emerald-600'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
            }`}
          >
            <span>Semua Kategori</span>
            <span className="font-mono text-[11px] opacity-80 tabular-nums">{records.length}</span>
          </button>

          {BUG_CATEGORIES.map((category) => {
            const isActive = categoryFilter === category;
            const count = categorySummary[category] ?? 0;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategoryFilter(category)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-600 dark:bg-emerald-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span className="font-mono text-[11px] opacity-80 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Loading, Error, Empty, or Populated Table */}
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]">
          {isLoading && records.length === 0 ? (
            <div className="divide-y divide-slate-200 dark:divide-slate-800" aria-busy="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 animate-pulse"
                >
                  <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-36 rounded bg-slate-100 dark:bg-slate-800/80" />
                  <div className="h-4 flex-1 rounded bg-slate-100 dark:bg-slate-800/70" />
                  <div className="h-5 w-20 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ))}
            </div>
          ) : errorMessage && records.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <AlertCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <p className="mt-2 font-display text-sm font-semibold text-slate-950 dark:text-white">
                Tidak dapat memuat data bug tracker
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{errorMessage}</p>
              <button
                type="button"
                onClick={onRefresh}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                Tidak ada status bug yang cocok dengan kategori, status, atau pencarian ini
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ubah pilihan kategori/status atau bersihkan kata kunci pencarian di bagian atas.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setCategoryFilter('all');
                  onClearSearch?.();
                }}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Semua Filter</span>
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[940px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                      <th className="w-32 px-4 py-3">ID Bug</th>
                      <th className="w-44 px-4 py-3">Kategori &amp; Kode</th>
                      <th className="px-4 py-3">Masalah &amp; Modul</th>
                      <th className="w-36 px-4 py-3">Status</th>
                      <th className="w-48 px-4 py-3 text-right">Diskusi &amp; Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {visibleRecords.map((row) => {
                      const isSelected = selectedBugId === row.id;
                      const isUpdating = updatingBugId === row.id;
                      const commentCount = row.commentCount ?? 0;
                      const attachmentCount = row.attachmentCount ?? 0;

                      return (
                        <tr
                          key={row.id}
                          data-bug-row-id={row.id}
                          className={`transition-colors ${
                            isSelected
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/20'
                              : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                          }`}
                        >
                          <td className="px-4 py-3 align-middle font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap dark:text-slate-100">
                            <div>{row.id}</div>
                            {row.isLocal && (
                              <span className="font-sans text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                                {row.reporterHandle ?? '@developer'}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 align-middle">
                            <p className="font-semibold text-slate-900 dark:text-slate-100">
                              {row.category}
                            </p>
                            <code className="mt-0.5 block max-w-[175px] truncate font-mono text-[11px] text-slate-600 dark:text-slate-400">
                              {row.errorCode}
                            </code>
                          </td>
                          <td className="px-4 py-3 align-middle">
                            <p className="font-medium text-slate-950 dark:text-white">{row.title}</p>
                            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              <span>{row.subsystem}</span>
                              <span aria-hidden="true" className="mx-1.5">
                                ·
                              </span>
                              <span className="font-mono">{row.filePath}</span>
                              <span aria-hidden="true" className="mx-1.5">
                                ·
                              </span>
                              <span className="tabular-nums">{row.updatedAt}</span>
                              {attachmentCount > 0 && (
                                <>
                                  <span aria-hidden="true" className="mx-1.5">
                                    ·
                                  </span>
                                  <span className="inline-flex items-center gap-0.5 text-slate-600 dark:text-slate-300">
                                    <Paperclip className="h-3 w-3" aria-hidden="true" />
                                    <span className="tabular-nums">{attachmentCount}</span>
                                  </span>
                                </>
                              )}
                            </p>
                          </td>
                          <td className="px-4 py-3 align-middle">
                            <div className="flex flex-col gap-1.5">
                              <BugStatusBadge status={row.status} />
                              <select
                                aria-label={`Ubah status untuk ${row.id}`}
                                value={row.status}
                                disabled={isUpdating}
                                onChange={(e) =>
                                  onUpdateStatus(row.id, e.target.value as BugTrackingStatus)
                                }
                                className="h-7 w-28 rounded border border-slate-200 bg-white px-1.5 text-[11px] font-medium text-slate-800 focus:border-emerald-600 focus:outline-none disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                              >
                                <option value="Verified">Verified</option>
                                <option value="Fixing">Fixing</option>
                                <option value="Closed">Closed</option>
                              </select>
                            </div>
                          </td>
                          <td className="px-4 py-3 align-middle text-right">
                            <div className="inline-flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => onOpenDiscussion(row.id)}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                              >
                                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Diskusi</span>
                                <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                                  ({commentCount})
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectBug(row.id)}
                                className="inline-flex h-8 items-center rounded-md border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                              >
                                Inspeksi
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredRecords.length > 8 && !hasActiveFilter && (
                <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/50 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/30 dark:text-slate-400">
                  <span className="tabular-nums">
                    Menampilkan {visibleRecords.length} dari {filteredRecords.length} bug terpantau
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllRows((prev) => !prev)}
                    className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    {showAllRows ? (
                      <>
                        <span>Ringkas Daftar</span>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Tampilkan Semua ({filteredRecords.length})</span>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
