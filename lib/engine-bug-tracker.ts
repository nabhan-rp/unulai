import type {
  EngineBugReport,
  EngineBugSeverity,
  EngineSubsystem,
} from './engine-bugs-llvm-data';

export type BugTrackingStatus = 'Verified' | 'Fixing' | 'Closed';

export type BugCategory =
  | 'Memory Leak'
  | 'Parser Error'
  | 'Lexer Error'
  | 'Runtime Crash'
  | 'Concurrency'
  | 'Security'
  | 'Optimization';

export const BUG_CATEGORIES: readonly BugCategory[] = [
  'Memory Leak',
  'Parser Error',
  'Lexer Error',
  'Runtime Crash',
  'Concurrency',
  'Security',
  'Optimization',
] as const;

export type ChartGranularity = 'daily' | 'weekly' | 'monthly';
export type ChartDisplayMode = 'stacked' | 'grouped';

export interface BugStatusRecord {
  id: string;
  title: string;
  category: BugCategory;
  subsystem: EngineSubsystem;
  severity: EngineBugSeverity;
  status: BugTrackingStatus;
  errorCode: string;
  filePath: string;
  targetBranch: string;
  updatedAt: string;
  createdAt?: string;
  note: string;
  reporterHandle?: string;
  commentCount?: number;
  attachmentCount?: number;
  isLocal?: boolean;
}

export interface BugCommentRecord {
  id: string;
  bugId: string;
  authorHandle: string;
  body: string;
  attachmentId?: string | null;
  attachment?: BugAttachmentRecord | null;
  createdAt: string;
}

export interface BugAttachmentRecord {
  id: string;
  bugId: string;
  commentId?: string | null;
  objectKey: string;
  filename: string;
  contentType: string;
  sizeBytes: number;
  uploadedBy: string;
  createdAt: string;
}

export interface BugStatusEventRecord {
  id: string;
  bugId: string;
  status: BugTrackingStatus;
  actorHandle: string;
  recordedAt: string;
}

export interface BugStatusTrendPoint {
  periodKey: string;
  label: string;
  Verified: number;
  Fixing: number;
  Closed: number;
  total: number;
}

export interface BugTrendRollups {
  daily: BugStatusTrendPoint[];
  weekly: BugStatusTrendPoint[];
  monthly: BugStatusTrendPoint[];
}

export interface CloudflareInfraStatus {
  d1: 'live' | 'fallback';
  kv: 'live' | 'fallback';
  r2: 'live' | 'fallback';
  turnstile: 'live' | 'test';
  cacheHit: boolean;
}

export interface BugStatusFeed {
  version: string;
  engineRepo: string;
  updatedAt: string;
  bugs: BugStatusRecord[];
}

export interface BugStatusSummary {
  total: number;
  verified: number;
  fixing: number;
  closed: number;
}

export interface NewBugReportInput {
  reporterHandle?: string;
  title: string;
  errorCode: string;
  category?: BugCategory;
  subsystem: EngineSubsystem;
  severity: EngineBugSeverity;
  filePath: string;
  lineRange: string;
  unulRepro: string;
  observedOutput: string;
  expectedBehavior: string;
  summary: string;
  initialComment?: string;
}

export type NewBugValidationErrors = Partial<Record<keyof NewBugReportInput, string>>;

export interface NewBugCommentInput {
  authorHandle: string;
  body: string;
}

export type NewBugCommentValidationErrors = Partial<Record<keyof NewBugCommentInput, string>>;

export const BUG_STATUS_FEED_PATH = '/data/enki-bug-status.json';
export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  '.unul',
  '.log',
  '.txt',
  '.c',
  '.h',
  '.json',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
] as const;

export const ALLOWED_ATTACHMENT_MIME_TYPES: ReadonlySet<string> = new Set([
  'text/plain',
  'text/x-c',
  'text/x-csrc',
  'text/x-chdr',
  'application/json',
  'application/octet-stream',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

const VALID_STATUSES: ReadonlySet<string> = new Set(['Verified', 'Fixing', 'Closed']);
const VALID_SEVERITIES: ReadonlySet<string> = new Set(['kritis', 'tinggi', 'sedang']);
const VALID_SUBSYSTEMS: ReadonlySet<string> = new Set([
  'Lexer',
  'Parser',
  'Interpreter',
  'Memori',
  'Concurrency',
  'Jaringan & FS',
  'Keamanan',
]);
const VALID_CATEGORIES: ReadonlySet<string> = new Set(BUG_CATEGORIES);

const MONTH_LABELS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function isValidBugCategory(value: unknown): value is BugCategory {
  return typeof value === 'string' && VALID_CATEGORIES.has(value);
}

export function isValidBugStatus(value: unknown): value is BugTrackingStatus {
  return typeof value === 'string' && VALID_STATUSES.has(value);
}

export function isValidEngineSubsystem(value: unknown): value is EngineSubsystem {
  return typeof value === 'string' && VALID_SUBSYSTEMS.has(value);
}

export function isValidEngineSeverity(value: unknown): value is EngineBugSeverity {
  return typeof value === 'string' && VALID_SEVERITIES.has(value);
}

export function inferBugCategory(input: {
  category?: unknown;
  subsystem?: string;
  errorCode?: string;
  title?: string;
}): BugCategory {
  if (isValidBugCategory(input.category)) {
    return input.category;
  }

  const combined = `${input.errorCode ?? ''} ${input.title ?? ''}`.toLowerCase();
  if (
    combined.includes('asan_') ||
    combined.includes('arena') ||
    combined.includes('use-after-free') ||
    combined.includes('overflow') ||
    combined.includes('bad_free') ||
    combined.includes('leak') ||
    input.subsystem === 'Memori'
  ) {
    return 'Memory Leak';
  }
  if (input.subsystem === 'Keamanan' || combined.includes('sec_') || combined.includes('bypass')) {
    return 'Security';
  }
  if (input.subsystem === 'Parser' || combined.includes('parse_') || combined.includes('postfix')) {
    return 'Parser Error';
  }
  if (input.subsystem === 'Lexer' || combined.includes('_lex_')) {
    return 'Lexer Error';
  }
  if (input.subsystem === 'Concurrency' || combined.includes('thread') || combined.includes('futex')) {
    return 'Concurrency';
  }
  if (
    combined.includes('cache') ||
    combined.includes('jeda') ||
    combined.includes('diary') ||
    combined.includes('ftell') ||
    combined.includes('optim')
  ) {
    return 'Optimization';
  }
  return 'Runtime Crash';
}

export function sanitizeDeveloperHandle(raw?: string | null): string {
  const cleaned = (raw ?? '')
    .trim()
    .replace(/^@+/, '')
    .replace(/[^a-zA-Z0-9._-]/g, '')
    .slice(0, 32);
  return cleaned ? `@${cleaned}` : '@enki-dev';
}

export function formatFileSizeBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateAttachmentMeta(filename: string, contentType: string, sizeBytes: number): string | null {
  const trimmedName = filename.trim();
  if (!trimmedName || trimmedName.length > 140) {
    return 'Nama file lampiran tidak valid (maksimal 140 karakter).';
  }
  if (sizeBytes <= 0) {
    return 'Berkas lampiran tidak boleh kosong.';
  }
  if (sizeBytes > MAX_ATTACHMENT_BYTES) {
    return 'Ukuran lampiran melebihi batas maksimal 5 MB.';
  }
  const lower = trimmedName.toLowerCase();
  const hasAllowedExt = ALLOWED_ATTACHMENT_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return `Ekstensi tidak diizinkan. Gunakan: ${ALLOWED_ATTACHMENT_EXTENSIONS.join(', ')}.`;
  }
  const normalizedMime = (contentType || 'application/octet-stream').split(';')[0].trim().toLowerCase();
  if (normalizedMime && !ALLOWED_ATTACHMENT_MIME_TYPES.has(normalizedMime)) {
    return `Tipe berkas "${normalizedMime}" tidak didukung.`;
  }
  return null;
}

export function parseBugStatusFeed(raw: unknown): BugStatusFeed {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Format JSON status bug tidak valid.');
  }

  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.bugs)) {
    throw new Error('Daftar "bugs" tidak ditemukan di dalam file status JSON.');
  }

  const parsedBugs: BugStatusRecord[] = [];
  for (const item of obj.bugs) {
    if (!item || typeof item !== 'object') continue;
    const row = item as Record<string, unknown>;
    const id = typeof row.id === 'string' ? row.id.trim() : '';
    const title = typeof row.title === 'string' ? row.title.trim() : '';
    const status = isValidBugStatus(row.status) ? row.status : 'Verified';
    const severity = isValidEngineSeverity(row.severity) ? row.severity : 'tinggi';
    const subsystem = isValidEngineSubsystem(row.subsystem) ? row.subsystem : 'Interpreter';

    if (!id || !title) continue;

    const errorCode =
      typeof row.errorCode === 'string' && row.errorCode.trim()
        ? row.errorCode.trim()
        : 'ENKI_UNCLASSIFIED';

    parsedBugs.push({
      id,
      title,
      category: inferBugCategory({
        category: row.category,
        subsystem,
        errorCode,
        title,
      }),
      subsystem,
      severity,
      status,
      errorCode,
      filePath:
        typeof row.filePath === 'string' && row.filePath.trim()
          ? row.filePath.trim()
          : 'src/core_c/enki_interpreter.c',
      targetBranch:
        typeof row.targetBranch === 'string' && row.targetBranch.trim()
          ? row.targetBranch.trim()
          : 'open/needs-pr',
      updatedAt:
        typeof row.updatedAt === 'string' && row.updatedAt.trim()
          ? row.updatedAt.trim()
          : '2026-11-28',
      createdAt:
        typeof row.createdAt === 'string' && row.createdAt.trim()
          ? row.createdAt.trim()
          : undefined,
      note: typeof row.note === 'string' ? row.note.trim() : '',
      reporterHandle:
        typeof row.reporterHandle === 'string' && row.reporterHandle.trim()
          ? row.reporterHandle.trim()
          : '@enki-audit',
      commentCount: typeof row.commentCount === 'number' ? row.commentCount : 0,
      attachmentCount: typeof row.attachmentCount === 'number' ? row.attachmentCount : 0,
      isLocal: Boolean(row.isLocal),
    });
  }

  return {
    version: typeof obj.version === 'string' ? obj.version : '1.3.0',
    engineRepo:
      typeof obj.engineRepo === 'string' ? obj.engineRepo : 'github.com/wisatamasalalu/unul',
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
    bugs: parsedBugs,
  };
}

export function summarizeBugStatuses(records: BugStatusRecord[]): BugStatusSummary {
  let verified = 0;
  let fixing = 0;
  let closed = 0;
  for (const record of records) {
    if (record.status === 'Verified') verified += 1;
    else if (record.status === 'Fixing') fixing += 1;
    else if (record.status === 'Closed') closed += 1;
  }
  return {
    total: records.length,
    verified,
    fixing,
    closed,
  };
}

export function summarizeBugCategories(records: BugStatusRecord[]): Record<BugCategory, number> {
  const counts: Record<BugCategory, number> = {
    'Memory Leak': 0,
    'Parser Error': 0,
    'Lexer Error': 0,
    'Runtime Crash': 0,
    Concurrency: 0,
    Security: 0,
    Optimization: 0,
  };
  for (const record of records) {
    const cat = inferBugCategory(record);
    counts[cat] += 1;
  }
  return counts;
}

export function filterBugStatusRecords(
  records: BugStatusRecord[],
  filters: {
    status?: BugTrackingStatus | 'all';
    category?: BugCategory | 'all';
    query?: string;
  }
): BugStatusRecord[] {
  const q = (filters.query ?? '').trim().toLowerCase();
  return records.filter((record) => {
    if (filters.status && filters.status !== 'all' && record.status !== filters.status) {
      return false;
    }
    if (filters.category && filters.category !== 'all' && record.category !== filters.category) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      record.id,
      record.title,
      record.category,
      record.errorCode,
      record.subsystem,
      record.severity,
      record.status,
      record.filePath,
      record.targetBranch,
      record.note,
      record.reporterHandle ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function validateNewBugReportInput(input: NewBugReportInput): NewBugValidationErrors {
  const errors: NewBugValidationErrors = {};
  if (input.reporterHandle !== undefined) {
    const cleaned = input.reporterHandle.trim().replace(/^@+/, '');
    if (cleaned.length > 0 && cleaned.length < 2) {
      errors.reporterHandle = 'Handle developer minimal 2 karakter (contoh: @rafli).';
    }
  }
  if (input.title.trim().length < 6) {
    errors.title = 'Judul bug wajib diisi minimal 6 karakter.';
  }
  if (input.errorCode.trim().length < 3) {
    errors.errorCode = 'Kode error / sinyal wajib diisi (contoh: SIGABRT, KIAMAT_LEX_ERR).';
  }
  if (input.unulRepro.trim().length < 10) {
    errors.unulRepro = 'Sertakan kode reproduksi UNUL minimal 10 karakter.';
  }
  if (input.observedOutput.trim().length < 3) {
    errors.observedOutput = 'Tuliskan output error atau crash aktual yang diamati.';
  }
  if (input.summary.trim().length < 10) {
    errors.summary = 'Ringkasan masalah wajib diisi minimal 10 karakter.';
  }
  return errors;
}

export function validateBugCommentInput(input: NewBugCommentInput): NewBugCommentValidationErrors {
  const errors: NewBugCommentValidationErrors = {};
  const handle = input.authorHandle.trim().replace(/^@+/, '');
  if (handle.length < 2) {
    errors.authorHandle = 'Masukkan handle developer minimal 2 karakter (contoh: @nanda).';
  }
  if (input.body.trim().length < 3) {
    errors.body = 'Komentar diskusi minimal 3 karakter.';
  } else if (input.body.trim().length > 2000) {
    errors.body = 'Komentar maksimal 2.000 karakter.';
  }
  return errors;
}

export function getNextBugId(existingBugs: Array<{ id: string }>): string {
  let maxNumber = 0;
  for (const bug of existingBugs) {
    const match = /^BUG-ENKI-(\d+)$/i.exec(bug.id.trim());
    if (match) {
      const n = Number.parseInt(match[1], 10);
      if (Number.isFinite(n) && n > maxNumber) {
        maxNumber = n;
      }
    }
  }
  return `BUG-ENKI-${String(maxNumber + 1).padStart(2, '0')}`;
}

export function createLocalBugReport(
  input: NewBugReportInput,
  existingBugs: Array<{ id: string }>,
  nowIso: string = new Date().toISOString()
): { report: EngineBugReport; statusRecord: BugStatusRecord } {
  const id = getNextBugId(existingBugs);
  const filePath = input.filePath.trim() || 'src/core_c/enki_interpreter.c';
  const lineRange = input.lineRange.trim() || 'Investigasi Developer';
  const errorCode = input.errorCode.trim().toUpperCase().replace(/\s+/g, '_');
  const category = inferBugCategory({
    category: input.category,
    subsystem: input.subsystem,
    errorCode,
    title: input.title,
  });
  const reporterHandle = sanitizeDeveloperHandle(input.reporterHandle);
  const expectedBehavior =
    input.expectedBehavior.trim() ||
    'Program UNUL valid harus tereksekusi tanpa error Kiamat tak terduga atau crash memori.';
  const dateOnly = nowIso.slice(0, 10);
  const reproFilename = `repro_${id.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.unul`;

  const report: EngineBugReport = {
    id,
    title: input.title.trim(),
    subsystem: input.subsystem,
    severity: input.severity,
    status: 'Terbuka — Butuh PR',
    errorCode,
    isLocalSubmission: true,
    discoverySource: `Laporan Developer ${reporterHandle} (Cloudflare D1 /engine)`,
    filePath,
    lineRange,
    githubUrl: `https://github.com/wisatamasalalu/unul/blob/main/${filePath.replace(/^\/+/, '')}`,
    summary: input.summary.trim(),
    verificationEvidence: `Dilaporkan oleh ${reporterHandle} pada ${dateOnly} (${category}) dengan kode error \`${errorCode}\` di \`${filePath}\` (${lineRange}).`,
    unulRepro: input.unulRepro.trim(),
    reproSteps: [
      `Simpan kode UNUL reproduksi di atas ke berkas \`${reproFilename}\`.`,
      `Jalankan \`./bin/unul ${reproFilename}\` pada biner Enki Engine C lokal.`,
      `Verifikasi kemunculan error \`${errorCode}\` pada keluaran terminal.`,
    ],
    runCommand: `cat << 'EOF' > ${reproFilename}\n${input.unulRepro.trim()}\nEOF\n./bin/unul ${reproFilename}`,
    observedOutput: input.observedOutput.trim(),
    expectedOutput: expectedBehavior,
    actualBehavior: input.observedOutput.trim(),
    expectedBehavior,
    cRootCause: `Sedang diinvestigasi oleh ${reporterHandle} pada \`${filePath}\` (${lineRange}). Kode error teramati: \`${errorCode}\`.`,
    workaround:
      'Isolasi cuplikan pemicu atau tambahkan pemeriksaan prasyarat sementara sambil menunggu patch Enki C.',
    cFixProposal: `Tambahkan validasi dan test regresi untuk \`${errorCode}\` di \`${filePath}\` dengan build \`-fsanitize=address,undefined\`.`,
    llvmResolution:
      'Frontend HIR & LLVM Verifier akan menangkap ketidaksesuaian tipe/struktur secara statis sebelum eksekusi.',
    goodFirstIssue: input.severity !== 'kritis',
  };

  const statusRecord: BugStatusRecord = {
    id,
    title: report.title,
    category,
    subsystem: report.subsystem,
    severity: report.severity,
    status: 'Verified',
    errorCode,
    filePath,
    targetBranch: 'open/needs-pr',
    updatedAt: dateOnly,
    createdAt: nowIso,
    note: input.summary.trim(),
    reporterHandle,
    commentCount: input.initialComment?.trim() ? 1 : 0,
    attachmentCount: 0,
    isLocal: true,
  };

  return { report, statusRecord };
}

function toUtcDateStart(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function addUtcDays(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatDayShort(date: Date): string {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const mon = MONTH_LABELS_ID[date.getUTCMonth()] ?? '';
  return `${day} ${mon}`;
}

function formatMonthShort(date: Date): string {
  const mon = MONTH_LABELS_ID[date.getUTCMonth()] ?? '';
  const yr = String(date.getUTCFullYear()).slice(-2);
  return `${mon} '${yr}`;
}

/**
 * Computes snapshot distribution (Verified, Fixing, Closed) as of the end of each time bucket
 * from status transition events so stacked/grouped bars accurately visualize engine stability
 * over the last 30 days (daily), last 4 weeks (weekly), or last 6 months (monthly).
 */
export function buildBugStatusTrendSeries(
  events: BugStatusEventRecord[],
  bugs: BugStatusRecord[],
  granularity: ChartGranularity,
  referenceDate: Date = new Date()
): BugStatusTrendPoint[] {
  const endDay = toUtcDateStart(referenceDate);

  // Build ordered events per bug (fallback to bug.updatedAt if no explicit event exists)
  const eventsByBug = new Map<string, Array<{ ts: number; status: BugTrackingStatus }>>();
  for (const ev of events) {
    const parsed = Date.parse(ev.recordedAt);
    if (!Number.isFinite(parsed)) continue;
    const list = eventsByBug.get(ev.bugId) ?? [];
    list.push({ ts: parsed, status: ev.status });
    eventsByBug.set(ev.bugId, list);
  }
  for (const bug of bugs) {
    if (!eventsByBug.has(bug.id)) {
      const fallbackTs = Date.parse(bug.createdAt ?? `${bug.updatedAt}T12:00:00Z`);
      eventsByBug.set(bug.id, [
        {
          ts: Number.isFinite(fallbackTs) ? fallbackTs : endDay.getTime(),
          status: bug.status,
        },
      ]);
    }
  }
  for (const list of eventsByBug.values()) {
    list.sort((a, b) => a.ts - b.ts);
  }

  const buckets: Array<{ periodKey: string; label: string; endTs: number }> = [];

  if (granularity === 'daily') {
    for (let offset = 29; offset >= 0; offset -= 1) {
      const day = addUtcDays(endDay, -offset);
      const endOfDay = new Date(
        Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 23, 59, 59, 999)
      );
      buckets.push({
        periodKey: toIsoDate(day),
        label: formatDayShort(day),
        endTs: endOfDay.getTime(),
      });
    }
  } else if (granularity === 'weekly') {
    for (let weekIdx = 3; weekIdx >= 0; weekIdx -= 1) {
      const weekEnd = addUtcDays(endDay, -weekIdx * 7);
      const weekStart = addUtcDays(weekEnd, -6);
      const endOfDay = new Date(
        Date.UTC(
          weekEnd.getUTCFullYear(),
          weekEnd.getUTCMonth(),
          weekEnd.getUTCDate(),
          23,
          59,
          59,
          999
        )
      );
      buckets.push({
        periodKey: `${toIsoDate(weekStart)}..${toIsoDate(weekEnd)}`,
        label: `${formatDayShort(weekStart)}–${formatDayShort(weekEnd)}`,
        endTs: endOfDay.getTime(),
      });
    }
  } else {
    // Monthly: last 6 calendar months including current reference month
    for (let mOffset = 5; mOffset >= 0; mOffset -= 1) {
      const monthStart = new Date(
        Date.UTC(endDay.getUTCFullYear(), endDay.getUTCMonth() - mOffset, 1)
      );
      const monthEnd =
        mOffset === 0
          ? new Date(
              Date.UTC(
                endDay.getUTCFullYear(),
                endDay.getUTCMonth(),
                endDay.getUTCDate(),
                23,
                59,
                59,
                999
              )
            )
          : new Date(
              Date.UTC(
                monthStart.getUTCFullYear(),
                monthStart.getUTCMonth() + 1,
                0,
                23,
                59,
                59,
                999
              )
            );
      buckets.push({
        periodKey: `${monthStart.getUTCFullYear()}-${String(monthStart.getUTCMonth() + 1).padStart(2, '0')}`,
        label: formatMonthShort(monthStart),
        endTs: monthEnd.getTime(),
      });
    }
  }

  return buckets.map((bucket) => {
    let Verified = 0;
    let Fixing = 0;
    let Closed = 0;

    for (const history of eventsByBug.values()) {
      let latestStatus: BugTrackingStatus | null = null;
      for (const item of history) {
        if (item.ts <= bucket.endTs) {
          latestStatus = item.status;
        } else {
          break;
        }
      }
      if (latestStatus === 'Verified') Verified += 1;
      else if (latestStatus === 'Fixing') Fixing += 1;
      else if (latestStatus === 'Closed') Closed += 1;
    }

    return {
      periodKey: bucket.periodKey,
      label: bucket.label,
      Verified,
      Fixing,
      Closed,
      total: Verified + Fixing + Closed,
    };
  });
}

export function buildAllTrendRollups(
  events: BugStatusEventRecord[],
  bugs: BugStatusRecord[],
  referenceDate: Date = new Date()
): BugTrendRollups {
  return {
    daily: buildBugStatusTrendSeries(events, bugs, 'daily', referenceDate),
    weekly: buildBugStatusTrendSeries(events, bugs, 'weekly', referenceDate),
    monthly: buildBugStatusTrendSeries(events, bugs, 'monthly', referenceDate),
  };
}
