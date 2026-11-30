'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bug,
  Check,
  Copy,
  ExternalLink,
  GitPullRequest,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import { getClientBasePath, withBasePath } from '@/lib/deploy-config';
import { NavLink } from './NavLink';
import { BugStatusBadge, BugStatusTracker } from './BugStatusTracker';
import { EngineBugTrendChart } from './EngineBugTrendChart';
import { ReportNewBugModal, type BugModalMode } from './ReportNewBugModal';
import {
  ENKI_ENGINE_BUGS,
  ENGINE_COMPARISON_ROWS,
  LLVM_MIGRATION_PHASES,
  buildBugContributionMarkdown,
  buildGitHubNewIssueUrl,
  filterEngineBugs,
  summarizeBugMetrics,
  type EngineBugReport,
  type EngineBugSeverity,
  type EngineSubsystem,
} from '@/lib/engine-bugs-llvm-data';
import {
  BUG_STATUS_FEED_PATH,
  buildAllTrendRollups,
  getNextBugId,
  parseBugStatusFeed,
  type BugAttachmentRecord,
  type BugStatusRecord,
  type BugTrackingStatus,
  type BugTrendRollups,
  type CloudflareInfraStatus,
} from '@/lib/engine-bug-tracker';

const SEVERITY_OPTIONS: Array<{ value: EngineBugSeverity | 'all'; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 'kritis', label: 'Kritis' },
  { value: 'tinggi', label: 'Tinggi' },
  { value: 'sedang', label: 'Sedang' },
];

const SUBSYSTEM_OPTIONS: Array<EngineSubsystem | 'all'> = [
  'all',
  'Lexer',
  'Parser',
  'Interpreter',
  'Memori',
  'Concurrency',
  'Jaringan & FS',
  'Keamanan',
];

function getSeverityTextClass(severity: EngineBugSeverity): string {
  if (severity === 'kritis') return 'text-rose-700 dark:text-rose-400';
  if (severity === 'tinggi') return 'text-amber-700 dark:text-amber-400';
  return 'text-sky-700 dark:text-sky-400';
}

function getSeverityLabel(severity: EngineBugSeverity): string {
  if (severity === 'kritis') return 'Kritis';
  if (severity === 'tinggi') return 'Tinggi';
  return 'Sedang';
}

function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.88em] font-normal text-slate-900 dark:bg-slate-800 dark:text-slate-100"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

const QUICK_ERROR_QUERIES = [
  'SIGABRT',
  'SIGSEGV',
  'KIAMAT_LEX_SCIENTIFIC_EXP',
  'ASAN_HEAP_USE_AFTER_FREE',
  'ubah',
];

interface EngineApiSnapshot {
  version: string;
  updatedAt: string;
  bugs: BugStatusRecord[];
  customReports: EngineBugReport[];
  attachmentsByBug?: Record<string, BugAttachmentRecord[]>;
  trends: BugTrendRollups;
  infra: CloudflareInfraStatus;
}

export function EngineBugsLlvmView() {
  const [severityFilter, setSeverityFilter] = useState<EngineBugSeverity | 'all'>('all');
  const [subsystemFilter, setSubsystemFilter] = useState<EngineSubsystem | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Persisted Cloudflare D1 / KV / R2 Snapshot State
  const [statusRecords, setStatusRecords] = useState<BugStatusRecord[]>([]);
  const [communityReports, setCommunityReports] = useState<EngineBugReport[]>([]);
  const [trends, setTrends] = useState<BugTrendRollups | null>(null);
  const [infraStatus, setInfraStatus] = useState<CloudflareInfraStatus | null>(null);
  const [snapshotUpdatedAt, setSnapshotUpdatedAt] = useState<string | null>(null);
  const [isLoadingSnapshot, setIsLoadingSnapshot] = useState(true);
  const [snapshotError, setSnapshotError] = useState<string | null>(null);
  const [updatingBugId, setUpdatingBugId] = useState<string | null>(null);

  // Unified Report / Discussion Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<BugModalMode>('create');
  const [discussionBugId, setDiscussionBugId] = useState<string | null>(null);

  const [selectedBugId, setSelectedBugId] = useState<string>(ENKI_ENGINE_BUGS[0].id);
  const [activePhaseId, setActivePhaseId] = useState<string>(LLVM_MIGRATION_PHASES[0].id);
  const [copiedBugId, setCopiedBugId] = useState<string | null>(null);
  const [copiedRunBugId, setCopiedRunBugId] = useState<string | null>(null);
  const [copiedReproBugId, setCopiedReproBugId] = useState<string | null>(null);

  const applySnapshot = useCallback((data: EngineApiSnapshot) => {
    setStatusRecords(Array.isArray(data.bugs) ? data.bugs : []);
    setCommunityReports(Array.isArray(data.customReports) ? data.customReports : []);
    setTrends(data.trends ?? null);
    setInfraStatus(data.infra ?? null);
    setSnapshotUpdatedAt(data.updatedAt ?? null);
    setSnapshotError(null);
  }, []);

  const fetchEngineSnapshot = useCallback(
    async (options?: { refresh?: boolean; signal?: AbortSignal }) => {
      const basePath = getClientBasePath();
      const apiUrl = withBasePath(
        options?.refresh ? '/api/engine/bugs?refresh=1' : '/api/engine/bugs',
        basePath
      );

      try {
        const res = await fetch(apiUrl, { cache: 'no-store', signal: options?.signal });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const json = (await res.json()) as EngineApiSnapshot;
        if (!Array.isArray(json.bugs)) {
          throw new Error('Payload API tidak valid.');
        }
        return json;
      } catch (apiErr) {
        if (options?.signal?.aborted) throw apiErr;
        // Graceful fallback to static JSON feed on static-only deployments (e.g. GitHub Pages)
        const staticUrl = withBasePath(BUG_STATUS_FEED_PATH, basePath);
        const staticRes = await fetch(staticUrl, { cache: 'no-store', signal: options?.signal });
        if (!staticRes.ok) {
          throw new Error(
            apiErr instanceof Error ? apiErr.message : 'Gagal memuat data bug Enki Engine.'
          );
        }
        const feed = parseBugStatusFeed(await staticRes.json());
        return {
          version: feed.version,
          updatedAt: feed.updatedAt,
          bugs: feed.bugs,
          customReports: [],
          trends: buildAllTrendRollups([], feed.bugs, new Date()),
          infra: {
            d1: 'fallback',
            kv: 'fallback',
            r2: 'fallback',
            turnstile: 'test',
            cacheHit: false,
          },
        } satisfies EngineApiSnapshot;
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetchEngineSnapshot({ signal: controller.signal })
      .then((data) => {
        if (!active) return;
        applySnapshot(data);
      })
      .catch((err) => {
        if (!active || controller.signal.aborted) return;
        setSnapshotError(
          err instanceof Error ? err.message : 'Gagal memuat status bug Enki Engine.'
        );
      })
      .finally(() => {
        if (active) setIsLoadingSnapshot(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [fetchEngineSnapshot, applySnapshot]);

  const handleRefreshSnapshot = useCallback(async () => {
    setIsLoadingSnapshot(true);
    setSnapshotError(null);
    try {
      const data = await fetchEngineSnapshot({ refresh: true });
      applySnapshot(data);
    } catch (err) {
      setSnapshotError(
        err instanceof Error ? err.message : 'Gagal menyegarkan data bug Enki Engine.'
      );
    } finally {
      setIsLoadingSnapshot(false);
    }
  }, [fetchEngineSnapshot, applySnapshot]);

  const allBugs = useMemo(() => {
    const existingIds = new Set(communityReports.map((r) => r.id));
    return [...communityReports, ...ENKI_ENGINE_BUGS.filter((b) => !existingIds.has(b.id))];
  }, [communityReports]);

  const statusRecordMap = useMemo(() => {
    const map: Record<string, BugStatusRecord> = {};
    for (const rec of statusRecords) {
      map[rec.id] = rec;
    }
    return map;
  }, [statusRecords]);

  const errorCodeLookup = useMemo(() => {
    const map: Record<string, string> = {};
    for (const rec of statusRecords) {
      map[rec.id] = rec.errorCode;
    }
    return map;
  }, [statusRecords]);

  const statusLookup = useMemo(() => {
    const map: Record<string, BugTrackingStatus> = {};
    for (const rec of statusRecords) {
      map[rec.id] = rec.status;
    }
    return map;
  }, [statusRecords]);

  const metrics = useMemo(() => summarizeBugMetrics(allBugs), [allBugs]);
  const nextBugId = useMemo(
    () => getNextBugId(statusRecords.length > 0 ? statusRecords : allBugs),
    [statusRecords, allBugs]
  );

  const filteredBugs = useMemo(
    () =>
      filterEngineBugs(allBugs, {
        severity: severityFilter,
        subsystem: subsystemFilter,
        query: searchQuery,
        errorCodeLookup,
      }),
    [allBugs, severityFilter, subsystemFilter, searchQuery, errorCodeLookup]
  );

  const activeBug = useMemo(() => {
    if (filteredBugs.length === 0) return null;
    return filteredBugs.find((bug) => bug.id === selectedBugId) ?? filteredBugs[0];
  }, [filteredBugs, selectedBugId]);

  const activeDiscussionBug = useMemo(() => {
    if (!discussionBugId) return null;
    return statusRecordMap[discussionBugId] ?? null;
  }, [discussionBugId, statusRecordMap]);

  const activePhase = useMemo(
    () => LLVM_MIGRATION_PHASES.find((phase) => phase.id === activePhaseId) ?? LLVM_MIGRATION_PHASES[0],
    [activePhaseId]
  );

  const openCreateBugModal = useCallback(() => {
    setModalMode('create');
    setDiscussionBugId(null);
    setIsModalOpen(true);
  }, []);

  const openDiscussionModal = useCallback((bugId: string) => {
    setDiscussionBugId(bugId);
    setModalMode('discuss');
    setIsModalOpen(true);
  }, []);

  const handleBugCreated = useCallback(
    async ({ bugId }: { bugId: string }) => {
      try {
        const fresh = await fetchEngineSnapshot({ refresh: true });
        applySnapshot(fresh);
      } catch {
        // Keep current view if refresh fails transiently
      }
      setSelectedBugId(bugId);
      setSeverityFilter('all');
      setSubsystemFilter('all');
      setSearchQuery('');
    },
    [fetchEngineSnapshot, applySnapshot]
  );

  const handleUpdateBugStatus = useCallback(
    async (bugId: string, nextStatus: BugTrackingStatus) => {
      setUpdatingBugId(bugId);
      // Optimistic update so dropdown responds immediately
      setStatusRecords((prev) =>
        prev.map((rec) => (rec.id === bugId ? { ...rec, status: nextStatus } : rec))
      );
      try {
        const url = withBasePath(
          `/api/engine/bugs/${encodeURIComponent(bugId)}`,
          getClientBasePath()
        );
        const res = await fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: nextStatus }),
        });
        if (res.ok) {
          const data = (await res.json()) as { snapshot?: EngineApiSnapshot };
          if (data.snapshot) {
            applySnapshot(data.snapshot);
          }
        }
      } catch {
        // Keep optimistic UI state on transient offline failure
      } finally {
        setUpdatingBugId(null);
      }
    },
    [applySnapshot]
  );

  const handleRemoveCommunityBug = useCallback(
    async (bugId: string) => {
      try {
        const url = withBasePath(
          `/api/engine/bugs/${encodeURIComponent(bugId)}`,
          getClientBasePath()
        );
        const res = await fetch(url, { method: 'DELETE' });
        if (res.ok) {
          const data = (await res.json()) as { snapshot?: EngineApiSnapshot };
          if (data.snapshot) {
            applySnapshot(data.snapshot);
          }
          setSelectedBugId((prev) => (prev === bugId ? ENKI_ENGINE_BUGS[0].id : prev));
        }
      } catch {
        // Non-fatal delete error
      }
    },
    [applySnapshot]
  );

  const handleCommentPosted = useCallback((bugId: string, commentCount: number) => {
    setStatusRecords((prev) =>
      prev.map((rec) => (rec.id === bugId ? { ...rec, commentCount } : rec))
    );
  }, []);

  const handleSelectBugFromTracker = useCallback((bugId: string) => {
    setSelectedBugId(bugId);
    if (typeof document !== 'undefined') {
      document.getElementById('daftar-bug-enki')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopyPrTemplate = async (bugId: string) => {
    const bug = allBugs.find((item) => item.id === bugId);
    if (!bug || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(buildBugContributionMarkdown(bug));
      setCopiedBugId(bug.id);
      window.setTimeout(() => {
        setCopiedBugId((prev) => (prev === bug.id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard may be blocked in restricted browser contexts
    }
  };

  const handleCopyRunCommand = async (bugId: string, command: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(command);
      setCopiedRunBugId(bugId);
      window.setTimeout(() => {
        setCopiedRunBugId((prev) => (prev === bugId ? null : prev));
      }, 2200);
    } catch {
      // Clipboard may be blocked in restricted browser contexts
    }
  };

  const handleCopyRepro = async (bugId: string, code: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedReproBugId(bugId);
      window.setTimeout(() => {
        setCopiedReproBugId((prev) => (prev === bugId ? null : prev));
      }, 2200);
    } catch {
      // Clipboard may be blocked in restricted browser contexts
    }
  };

  const handleResetFilters = () => {
    setSeverityFilter('all');
    setSubsystemFilter('all');
    setSearchQuery('');
  };

  return (
    <main className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      {/* Hero & Ecosystem Split Context */}
      <section className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between space-y-6 lg:col-span-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Portal Rekayasa Lanjutan
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                    /
                  </span>
                  Enki Engine C &amp; Peta Jalan LLVM
                </p>
                <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] dark:text-white">
                  Daftar Bug Engine C Enki &amp; Blueprint Upgrade ke LLVM
                </h1>
                <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Audit terbuka dan pengujian langsung (AddressSanitizer, UBSan, serta eksekusi 3.000
                  korpus UNUL) pada kode sumber C{' '}
                  <a
                    href="https://github.com/wisatamasalalu/unul"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-700 underline decoration-emerald-700/30 underline-offset-4 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    github.com/wisatamasalalu/unul
                  </a>
                  . Setiap bug disertai bukti uji nyata, perintah terminal siap jalan, dan output error
                  aktual agar komunitas bisa memverifikasi sendiri dan mengirim patch PR.
                </p>
              </div>

              {/* Top Developer Search Bar (Keyword or Error Code) */}
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <label htmlFor="engine-top-search" className="sr-only">
                      Cari bug berdasarkan kata kunci atau kode error
                    </label>
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="engine-top-search"
                      data-testid="engine-top-search"
                      type="search"
                      aria-label="Cari bug berdasarkan kata kunci atau kode error"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari bug berdasarkan kata kunci, kode error (SIGABRT, SIGSEGV, KIAMAT), file C, atau ID..."
                      className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-24 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-[#11151C] dark:text-slate-100"
                    />
                    <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
                      {searchQuery.trim().length > 0 && (
                        <button
                          type="button"
                          aria-label="Bersihkan pencarian"
                          onClick={() => setSearchQuery('')}
                          className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                      <span
                        data-testid="top-search-match-count"
                        className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400"
                      >
                        {filteredBugs.length}/{metrics.total}
                      </span>
                    </div>
                  </div>
                  {searchQuery.trim().length > 0 && (
                    <a
                      href="#daftar-bug-enki"
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-emerald-700/30 bg-emerald-50 px-4 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
                    >
                      <span>Lihat {filteredBugs.length} Hasil</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>Filter cepat kode error:</span>
                  {QUICK_ERROR_QUERIES.map((token) => (
                    <button
                      key={token}
                      type="button"
                      onClick={() => setSearchQuery(token)}
                      className="font-mono text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-emerald-700 hover:decoration-emerald-600 dark:text-slate-300 dark:decoration-slate-700 dark:hover:text-emerald-400"
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openCreateBugModal}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Report New Bug</span>
                </button>
                <a
                  href="#daftar-bug-enki"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                  <span>Telusuri {metrics.total} Bug Terbuka</span>
                </a>
                <a
                  href="#roadmap-llvm"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-[#11151C] dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>Blueprint LLVM</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <NavLink
                  href="/ai-docs/engine-c-ke-llvm"
                  className="inline-flex h-10 items-center gap-1.5 px-2 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Docs Lengkap</span>
                </NavLink>
              </div>
            </div>

            {/* Why This Lives on ai.wisatamasalalu.kaca.blog */}
            <aside
              aria-label="Pemisahan dokumentasi pemula dan pengembang lanjutan"
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-4 dark:border-slate-800 dark:bg-[#11151C]"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Pemisahan Peran Ekosistem Web
                </p>
                <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  Mengapa Ditaruh di Portal UNUL AI, Bukan di Docs Utama?
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Dokumentasi utama di{' '}
                  <a
                    href="https://wisatamasalalu.kaca.blog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-900 underline decoration-slate-300 underline-offset-4 hover:text-emerald-700 dark:text-white dark:decoration-slate-700 dark:hover:text-emerald-400"
                  >
                    wisatamasalalu.kaca.blog
                  </a>{' '}
                  sengaja dijaga tetap ramping, ringan, dan sederhana agar pemula bisa langsung
                  belajar bahasa UNUL tanpa terbebani detail internal C atau compiler.
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Sementara itu, <strong className="font-semibold text-slate-900 dark:text-white">ai.wisatamasalalu.kaca.blog</strong>{' '}
                  menjadi ruang kerja khusus bagi developer, kontributor inti, dan pengguna tingkat
                  lanjut untuk membedah bug Enki C, melatih model AI, serta merancang migrasi LLVM.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Pemula: wisatamasalalu.kaca.blog</span>
                <span>Devs: ai.wisatamasalalu.kaca.blog</span>
              </div>
            </aside>
          </div>

          {/* 4-Column Quantitative Audit Summary */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-7 md:grid-cols-4 dark:border-slate-800">
            <div>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
                {metrics.total} Bug
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Terverifikasi dari audit C &amp; pentest 3.000 dataset UNUL
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-rose-700 tabular-nums dark:text-rose-400">
                {metrics.kritis} Kritis
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Crash memori, bypass privasi/keamanan, atau logika diam-diam salah
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-amber-700 tabular-nums dark:text-amber-400">
                {metrics.tinggi} Tinggi · {metrics.sedang} Sedang
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Celah lexer, parser, ruang lingkup variabel, thread utas, timer &amp; I/O
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                {metrics.goodFirstIssueCount} Ramah PR Awal
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Cakupan terisolasi dan cocok untuk kontributor komunitas baru
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: 30-Day / Weekly / Monthly Recharts Stability Distribution */}
      <EngineBugTrendChart trends={trends} isLoading={isLoadingSnapshot} />

      {/* Section 2: Real-Time Bug Status Tracker (Cloudflare D1 + KV + R2 + Category Filter) */}
      <BugStatusTracker
        records={statusRecords}
        isLoading={isLoadingSnapshot}
        errorMessage={snapshotError}
        updatedAt={snapshotUpdatedAt}
        infraStatus={infraStatus}
        searchQuery={searchQuery}
        selectedBugId={activeBug?.id ?? selectedBugId}
        updatingBugId={updatingBugId}
        onSelectBug={handleSelectBugFromTracker}
        onOpenDiscussion={openDiscussionModal}
        onUpdateStatus={(bugId, nextStatus) => void handleUpdateBugStatus(bugId, nextStatus)}
        onRefresh={() => void handleRefreshSnapshot()}
        onClearSearch={() => setSearchQuery('')}
      />

      {/* Section 3: Public Community Bug Tracker & Cloudflare D1 Persisted Submissions */}
      <section
        id="daftar-bug-enki"
        aria-label="Daftar bug Engine C Enki untuk kontributor komunitas"
        className="border-b border-slate-200 bg-slate-50/40 dark:border-slate-800 dark:bg-[#0D1016]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10 lg:py-16">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                03. Pelacak Bug Terbuka Enki Engine C
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Bug Engine C yang Membuat Kode UNUL Sah Gagal
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Pilih salah satu dari {metrics.total} laporan bug untuk melihat bukti uji empiris,
                langkah reproduksi mandiri lengkap dengan perintah terminal, perbandingan output error
                aktual vs seharusnya, lokasi baris C, diskusi komunitas, serta template PR siap tempel ke GitHub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
              <button
                type="button"
                onClick={openCreateBugModal}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
              >
                <Bug className="h-4 w-4" aria-hidden="true" />
                <span>Report New Bug</span>
              </button>
              <a
                href="https://github.com/wisatamasalalu/unul/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>Repositori Issues UNUL</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Persisted Community Reports List (Backed by Cloudflare D1 + KV + R2) */}
          {communityReports.length > 0 && (
            <div
              data-testid="local-bug-tracking-list"
              className="mt-7 overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/80 px-5 py-3 dark:border-emerald-900/60">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    Laporan Bug Komunitas Tersimpan ({communityReports.length})
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Tersimpan persisten di backend Cloudflare D1 (dengan cache KV &amp; lampiran R2)
                    dan tetap bertahan saat halaman dimuat ulang.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCreateBugModal}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-emerald-700/30 bg-white px-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 whitespace-nowrap dark:border-emerald-500/40 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah Laporan</span>
                </button>
              </div>
              <ul className="divide-y divide-emerald-200/70 dark:divide-emerald-900/50">
                {communityReports.map((bug) => {
                  const rec = statusRecordMap[bug.id];
                  const bugStatus = rec?.status ?? 'Verified';
                  const commentCount = rec?.commentCount ?? 0;
                  return (
                    <li
                      key={bug.id}
                      className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                          <span className="font-mono font-semibold text-slate-950 tabular-nums dark:text-white">
                            {bug.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-emerald-800 dark:text-emerald-300">
                            {bug.errorCode}
                          </span>
                          {rec?.category && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-slate-700 dark:text-slate-300">
                                {rec.category}
                              </span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className={`font-semibold ${getSeverityTextClass(bug.severity)}`}>
                            {getSeverityLabel(bug.severity)}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-950 dark:text-white">
                          {bug.title}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <BugStatusBadge status={bugStatus} />
                        <button
                          type="button"
                          onClick={() => openDiscussionModal(bug.id)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                        >
                          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Diskusi ({commentCount})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedBugId(bug.id)}
                          className="inline-flex h-8 items-center rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                        >
                          Lihat Detail
                        </button>
                        <button
                          type="button"
                          aria-label={`Hapus laporan komunitas ${bug.id}`}
                          onClick={() => void handleRemoveCommunityBug(bug.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-300 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-rose-800 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Interactive Filter Toolbar */}
          <div className="mt-8 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-[#11151C]">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter tingkat keparahan bug"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
              >
                {SEVERITY_OPTIONS.map((opt) => {
                  const isActive = severityFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSeverityFilter(opt.value)}
                      className={`h-8 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span className="whitespace-nowrap">Modul:</span>
                <select
                  aria-label="Filter subsistem engine C"
                  value={subsystemFilter}
                  onChange={(e) => setSubsystemFilter(e.target.value as EngineSubsystem | 'all')}
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {SUBSYSTEM_OPTIONS.map((sub) => (
                    <option
                      key={sub}
                      value={sub}
                      className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {sub === 'all' ? 'Semua Subsistem' : sub}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                aria-label="Cari bug engine C"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari file C, keyword, atau ID bug..."
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Master-Detail Bug Board */}
          {filteredBugs.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-[#11151C]">
              <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Tidak ada bug yang cocok dengan filter saat ini
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Ubah kata kunci pencarian atau atur ulang filter keparahan dan subsistem.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filter</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Selectable Bug List */}
              <div
                role="listbox"
                aria-label="Daftar laporan bug Enki C"
                className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-5 lg:max-h-[1260px] lg:overflow-y-auto dark:divide-slate-800 dark:border-slate-800 dark:bg-[#11151C]"
              >
                {filteredBugs.map((bug) => {
                  const isSelected = activeBug?.id === bug.id;
                  const mappedCode = bug.errorCode ?? errorCodeLookup[bug.id];
                  const trackedStatus = statusLookup[bug.id];
                  return (
                    <button
                      key={bug.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedBugId(bug.id)}
                      className={`block w-full px-5 py-4 text-left transition-colors ${
                        isSelected
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                          {bug.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${getSeverityTextClass(bug.severity)}`}>
                          {getSeverityLabel(bug.severity)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{bug.subsystem}</span>
                        {trackedStatus && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                              {trackedStatus}
                            </span>
                          </>
                        )}
                        {bug.isLocalSubmission && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              Lokal
                            </span>
                          </>
                        )}
                        {!bug.isLocalSubmission && bug.goodFirstIssue && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                              Ramah PR Awal
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm font-semibold leading-snug text-slate-950 dark:text-white">
                        <InlineCodeText text={bug.title} />
                      </p>
                      <p className="mt-1 font-mono text-xs text-slate-500 truncate dark:text-slate-400">
                        {mappedCode ? `${mappedCode} · ` : ''}
                        {bug.filePath} · {bug.lineRange}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Detailed Technical Inspection */}
              {activeBug && (
                <article
                  data-testid="bug-detail-panel"
                  className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 lg:p-7 dark:border-slate-800 dark:bg-[#11151C]"
                >
                  <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                          {activeBug.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${getSeverityTextClass(activeBug.severity)}`}>
                          Prioritas {getSeverityLabel(activeBug.severity)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeBug.subsystem}</span>
                        {(activeBug.errorCode ?? errorCodeLookup[activeBug.id]) && (
                          <>
                            <span aria-hidden="true">·</span>
                            <code className="font-mono text-slate-700 dark:text-slate-300">
                              {activeBug.errorCode ?? errorCodeLookup[activeBug.id]}
                            </code>
                          </>
                        )}
                        {statusLookup[activeBug.id] && (
                          <BugStatusBadge status={statusLookup[activeBug.id]} />
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                        <InlineCodeText text={activeBug.title} />
                      </h3>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        Lokasi:{' '}
                        <a
                          href={activeBug.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          {activeBug.filePath} ({activeBug.lineRange})
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Sumber Temuan:{' '}
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {activeBug.discoverySource}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openDiscussionModal(activeBug.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-700/30 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          Diskusi ({statusRecordMap[activeBug.id]?.commentCount ?? 0})
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyPrTemplate(activeBug.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                      >
                        {copiedBugId === activeBug.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Template Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Template PR</span>
                          </>
                        )}
                      </button>
                      <a
                        href={buildGitHubNewIssueUrl(activeBug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      >
                        <span>Buka Issue GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-5 space-y-6 text-sm leading-relaxed">
                    {/* Empirical Proof Callout */}
                    <div className="rounded-lg border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/25">
                      <h4 className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                        Bukti Uji Empiris (Terverifikasi Langsung di Engine C Enki)
                      </h4>
                      <p className="mt-1.5 text-slate-800 dark:text-slate-200">
                        <InlineCodeText text={activeBug.verificationEvidence} />
                      </p>
                    </div>

                    {/* UNUL Minimal Reproduction */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Reproduksi Kode UNUL (Sintaks Benar, Memicu Bug Engine C)
                        </h4>
                        <button
                          type="button"
                          onClick={() => handleCopyRepro(activeBug.id, activeBug.unulRepro)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          {copiedReproBugId === activeBug.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                              <span>Kode Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Salin Kode</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800">
                        <code>{activeBug.unulRepro}</code>
                      </pre>
                    </div>

                    {/* Community Independent Reproduction Steps & CLI Command */}
                    <div className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                      <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Cara Uji Mandiri oleh Komunitas (Langkah &amp; Perintah Terminal)
                      </h4>
                      <ol className="space-y-1.5 text-slate-700 dark:text-slate-300">
                        {activeBug.reproSteps.map((step, index) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="mt-0.5 font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                              {index + 1}.
                            </span>
                            <span>
                              <InlineCodeText text={step} />
                            </span>
                          </li>
                        ))}
                      </ol>

                      <div className="pt-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                            <Terminal className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                            <span>Perintah Run di Terminal (Salin &amp; Jalankan di Repo Enki)</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyRunCommand(activeBug.id, activeBug.runCommand)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            {copiedRunBugId === activeBug.id ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                <span>Perintah Disalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Salin Perintah</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="mt-2 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-emerald-200 dark:border-slate-800">
                          <code>{activeBug.runCommand}</code>
                        </pre>
                      </div>

                      {/* Observed Crash/Error Output vs Expected Output */}
                      <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                        <div>
                          <h5 className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                            Output Error / Crash Aktual di Terminal
                          </h5>
                          <pre className="mt-1.5 overflow-x-auto rounded-lg border border-rose-200 bg-[#1A0E12] p-3.5 font-mono text-[11px] leading-relaxed text-rose-200 dark:border-rose-900/70">
                            <code>{activeBug.observedOutput}</code>
                          </pre>
                        </div>
                        <div>
                          <h5 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            Output yang Diharapkan Setelah Patch
                          </h5>
                          <pre className="mt-1.5 overflow-x-auto rounded-lg border border-emerald-200 bg-[#0B1712] p-3.5 font-mono text-[11px] leading-relaxed text-emerald-200 dark:border-emerald-900/70">
                            <code>{activeBug.expectedOutput}</code>
                          </pre>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800/80">
                      <div>
                        <h4 className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                          Perilaku Aktual di Enki C
                        </h4>
                        <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                          <InlineCodeText text={activeBug.actualBehavior} />
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          Perilaku yang Seharusnya
                        </h4>
                        <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                          <InlineCodeText text={activeBug.expectedBehavior} />
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Akar Masalah di Kode Sumber C
                        </h4>
                        <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                          <InlineCodeText text={activeBug.cRootCause} />
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Workaround Aman Saat Ini (Untuk Pengguna UNUL)
                        </h4>
                        <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                          <InlineCodeText text={activeBug.workaround} />
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Rencana Patch di Engine C (Untuk Kontributor PR)
                        </h4>
                        <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                          <InlineCodeText text={activeBug.cFixProposal} />
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                        <h4 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          Bagaimana Arsitektur LLVM Menutup Celah Ini Secara Struktural
                        </h4>
                        <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                          <InlineCodeText text={activeBug.llvmResolution} />
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 2: C Engine to LLVM Upgrade Architecture & Interactive Roadmap */}
      <section id="roadmap-llvm" className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10 lg:py-16">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                04. Arsitektur Compiler Mandiri
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Peta Jalan Upgrade Engine C Enki Menuju Backend LLVM
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <InlineCodeText
                  text="Alih-alih membuang seluruh ekosistem UNUL, migrasi ke LLVM dilakukan bertahap: mempertahankan runtime `.imah`, `.choe`, `.anu`, dan Raylib/OTIM/SNUL sebagai pustaka `libunul_rt`, sambil mengganti eksekutor AST C dengan kompilasi native AOT dan LLVM ORC JIT."
                />
              </p>
            </div>
            <NavLink
              href="/ai-docs/engine-c-ke-llvm"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              <span>Buka Versi Dokumentasi AI Docs</span>
              <ArrowRight className="h-4 w-4" />
            </NavLink>
          </div>

          {/* Comparison Table: Enki C vs UNUL-LLVM */}
          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                  <th className="w-48 px-5 py-3.5">Aspek Arsitektur</th>
                  <th className="px-5 py-3.5">Enki Engine C (Saat Ini)</th>
                  <th className="px-5 py-3.5">Target UNUL-LLVM (Mandiri)</th>
                  <th className="px-5 py-3.5">Manfaat Bagi Developer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ENGINE_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.aspect}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-4 align-top font-semibold text-slate-950 dark:text-white">
                      {row.aspect}
                    </td>
                    <td className="px-5 py-4 align-top text-slate-600 dark:text-slate-300">
                      <InlineCodeText text={row.enkiC} />
                    </td>
                    <td className="px-5 py-4 align-top text-slate-800 dark:text-slate-100">
                      <InlineCodeText text={row.unulLlvm} />
                    </td>
                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-emerald-800 dark:text-emerald-300">
                      <InlineCodeText text={row.developerImpact} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive 4-Phase LLVM Stepper */}
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Tahapan migrasi Engine C ke LLVM"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {LLVM_MIGRATION_PHASES.map((phase) => {
                const isActive = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      isActive
                        ? 'border-emerald-600 bg-emerald-50/60 dark:border-emerald-500 dark:bg-emerald-950/30'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-[#11151C] dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                      {phase.order}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-950 dark:text-white">
                      <InlineCodeText text={phase.title} />
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      <InlineCodeText text={phase.subtitle} />
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              data-testid="llvm-phase-panel"
              className="mt-4 rounded-xl border border-slate-200 bg-white p-6 lg:p-8 dark:border-slate-800 dark:bg-[#11151C]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <div>
                    <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {activePhase.order} · <InlineCodeText text={activePhase.subtitle} />
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
                      <InlineCodeText text={activePhase.title} />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      <InlineCodeText text={activePhase.summary} />
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Target Deliverables
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {activePhase.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="font-mono text-slate-400 dark:text-slate-500">
                            —
                          </span>
                          <span>
                            <InlineCodeText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Peran UNUL-Coder AI pada Tahap Ini
                      </h4>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">
                        <InlineCodeText text={activePhase.unulAiRole} />
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Gerbang Verifikasi Wajib
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        <InlineCodeText text={activePhase.verificationGate} />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Sumber UNUL
                    </p>
                    <pre className="mt-1.5 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800">
                      <code>{activePhase.sampleUnul}</code>
                    </pre>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Representasi Target (LLVM IR / Verifikasi)
                    </p>
                    <pre className="mt-1.5 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-200 dark:border-slate-800">
                      <code>{activePhase.sampleLlvmIr}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Contributor Callout */}
      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
          <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8 dark:border-slate-800 dark:bg-[#11151C]">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Kolaborasi Terbuka · C Engine &amp; LLVM Backend
              </p>
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Siap Mengambil Salah Satu Bug C atau Membantu Riset LLVM?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Setiap perbaikan bug Enki C langsung memperkokoh Golden Reference Suite bagi
                migrasi LLVM sekaligus meningkatkan akurasi korpus 3.000 baris UNUL AI.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <NavLink
                href="/ai-docs/engine-c-ke-llvm"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <span>Baca Docs C ke LLVM</span>
                <ArrowRight className="h-4 w-4" />
              </NavLink>
              <NavLink
                href="/datasets"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>Uji di Pabrik Dataset</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      <ReportNewBugModal
        isOpen={isModalOpen}
        mode={modalMode}
        nextBugId={nextBugId}
        activeDiscussionBug={activeDiscussionBug}
        onClose={() => setIsModalOpen(false)}
        onBugCreated={handleBugCreated}
        onCommentPosted={handleCommentPosted}
        onStatusUpdated={handleUpdateBugStatus}
      />
    </main>
  );
}
