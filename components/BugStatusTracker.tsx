'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { getClientBasePath, withBasePath } from '@/lib/deploy-config';
import {
  BUG_STATUS_FEED_PATH,
  filterBugStatusRecords,
  parseBugStatusFeed,
  summarizeBugStatuses,
  type BugStatusFeed,
  type BugStatusRecord,
  type BugTrackingStatus,
} from '@/lib/engine-bug-tracker';

interface BugStatusTrackerProps {
  searchQuery: string;
  localRecords: BugStatusRecord[];
  selectedBugId: string | null;
  onSelectBug: (bugId: string) => void;
  onFeedLoaded?: (records: BugStatusRecord[]) => void;
  onUpdateLocalStatus?: (bugId: string, nextStatus: BugTrackingStatus) => void;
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
  searchQuery,
  localRecords,
  selectedBugId,
  onSelectBug,
  onFeedLoaded,
  onUpdateLocalStatus,
  onClearSearch,
}: BugStatusTrackerProps) {
  const [feed, setFeed] = useState<BugStatusFeed | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<BugTrackingStatus | 'all'>('all');
  const [showAllRows, setShowAllRows] = useState(false);

  const fetchFeedData = useCallback(
    async (signal?: AbortSignal) => {
      const url = withBasePath(BUG_STATUS_FEED_PATH, getClientBasePath());
      const res = await fetch(url, { cache: 'no-store', signal });
      if (!res.ok) {
        throw new Error(`Gagal memuat status bug (HTTP ${res.status}).`);
      }
      const json: unknown = await res.json();
      return parseBugStatusFeed(json);
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetchFeedData(controller.signal)
      .then((parsed) => {
        if (!active) return;
        setFeed(parsed);
        setErrorMessage(null);
        onFeedLoaded?.(parsed.bugs);
      })
      .catch((err) => {
        if (!active || controller.signal.aborted) return;
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal mengambil berkas JSON status bug.'
        );
      })
      .finally(() => {
        if (!active) return;
        setIsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [fetchFeedData, onFeedLoaded]);

  const loadFeed = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const parsed = await fetchFeedData();
      setFeed(parsed);
      onFeedLoaded?.(parsed.bugs);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Gagal mengambil berkas JSON status bug.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [fetchFeedData, onFeedLoaded]);

  const combinedRecords = useMemo(() => {
    const feedBugs = feed?.bugs ?? [];
    return [...localRecords, ...feedBugs];
  }, [localRecords, feed]);

  const summary = useMemo(() => summarizeBugStatuses(combinedRecords), [combinedRecords]);

  const filteredRecords = useMemo(
    () =>
      filterBugStatusRecords(combinedRecords, {
        status: statusFilter,
        query: searchQuery,
      }),
    [combinedRecords, statusFilter, searchQuery]
  );

  const isExpanded =
    showAllRows || statusFilter !== 'all' || searchQuery.trim().length > 0 || localRecords.length > 0;
  const visibleRecords = isExpanded ? filteredRecords : filteredRecords.slice(0, 8);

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
              01. Status Real-Time Enki Engine
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem] dark:text-white">
              Bug Status Tracker
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Memuat status perbaikan terkini untuk setiap bug Enki Engine C langsung dari berkas{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                /data/enki-bug-status.json
              </code>{' '}
              beserta laporan lokal yang Anda tambahkan pada sesi ini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {feed && (
              <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Feed v{feed.version}
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                Sinkron {feed.updatedAt.slice(0, 10)}
              </p>
            )}
            <button
              type="button"
              onClick={() => void loadFeed()}
              disabled={isLoading}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Muat Ulang JSON</span>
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

        {/* Loading, Error, Empty, or Populated Table */}
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]">
          {isLoading && !feed ? (
            <div className="divide-y divide-slate-200 dark:divide-slate-800" aria-busy="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 animate-pulse"
                >
                  <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-40 rounded bg-slate-100 dark:bg-slate-800/80" />
                  <div className="h-4 flex-1 rounded bg-slate-100 dark:bg-slate-800/70" />
                  <div className="h-5 w-20 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ))}
            </div>
          ) : errorMessage && combinedRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <AlertCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <p className="mt-2 font-display text-sm font-semibold text-slate-950 dark:text-white">
                Tidak dapat memuat file status bug
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{errorMessage}</p>
              <button
                type="button"
                onClick={() => void loadFeed()}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                Tidak ada status bug yang cocok dengan pencarian atau filter ini
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ubah status filter atau bersihkan kata kunci pencarian di bagian atas halaman.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  onClearSearch?.();
                }}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filter Status</span>
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                      <th className="w-32 px-4 py-3">ID Bug</th>
                      <th className="w-52 px-4 py-3">Kode Error</th>
                      <th className="px-4 py-3">Masalah &amp; Modul</th>
                      <th className="w-44 px-4 py-3">Branch / PR</th>
                      <th className="w-32 px-4 py-3">Status</th>
                      <th className="w-28 px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {visibleRecords.map((row) => {
                      const isSelected = selectedBugId === row.id;
                      return (
                        <tr
                          key={row.id}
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
                                Laporan Lokal
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 align-middle">
                            <code className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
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
                            </p>
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-[11px] text-slate-600 dark:text-slate-400">
                            <span className="block max-w-[168px] truncate" title={row.targetBranch}>
                              {row.targetBranch}
                            </span>
                          </td>
                          <td className="px-4 py-3 align-middle">
                            {row.isLocal && onUpdateLocalStatus ? (
                              <div className="flex flex-col gap-1.5">
                                <BugStatusBadge status={row.status} />
                                <select
                                  aria-label={`Ubah status lokal untuk ${row.id}`}
                                  value={row.status}
                                  onChange={(e) =>
                                    onUpdateLocalStatus(
                                      row.id,
                                      e.target.value as BugTrackingStatus
                                    )
                                  }
                                  className="h-7 rounded border border-slate-200 bg-white px-1.5 text-[11px] font-medium text-slate-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                                >
                                  <option value="Verified">Verified</option>
                                  <option value="Fixing">Fixing</option>
                                  <option value="Closed">Closed</option>
                                </select>
                              </div>
                            ) : (
                              <BugStatusBadge status={row.status} />
                            )}
                          </td>
                          <td className="px-4 py-3 align-middle text-right">
                            <button
                              type="button"
                              onClick={() => onSelectBug(row.id)}
                              className="inline-flex h-8 items-center rounded-md border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                            >
                              Inspeksi
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredRecords.length > 8 &&
                statusFilter === 'all' &&
                searchQuery.trim().length === 0 &&
                localRecords.length === 0 && (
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
