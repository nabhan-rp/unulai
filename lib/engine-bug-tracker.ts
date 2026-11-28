import type {
  EngineBugReport,
  EngineBugSeverity,
  EngineSubsystem,
} from './engine-bugs-llvm-data';

export type BugTrackingStatus = 'Verified' | 'Fixing' | 'Closed';

export interface BugStatusRecord {
  id: string;
  title: string;
  subsystem: EngineSubsystem;
  severity: EngineBugSeverity;
  status: BugTrackingStatus;
  errorCode: string;
  filePath: string;
  targetBranch: string;
  updatedAt: string;
  note: string;
  isLocal?: boolean;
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
  title: string;
  errorCode: string;
  subsystem: EngineSubsystem;
  severity: EngineBugSeverity;
  filePath: string;
  lineRange: string;
  unulRepro: string;
  observedOutput: string;
  expectedBehavior: string;
  summary: string;
}

export type NewBugValidationErrors = Partial<Record<keyof NewBugReportInput, string>>;

export const BUG_STATUS_FEED_PATH = '/data/enki-bug-status.json';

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
    const status = typeof row.status === 'string' && VALID_STATUSES.has(row.status)
      ? (row.status as BugTrackingStatus)
      : 'Verified';
    const severity = typeof row.severity === 'string' && VALID_SEVERITIES.has(row.severity)
      ? (row.severity as EngineBugSeverity)
      : 'tinggi';
    const subsystem = typeof row.subsystem === 'string' && VALID_SUBSYSTEMS.has(row.subsystem)
      ? (row.subsystem as EngineSubsystem)
      : 'Interpreter';

    if (!id || !title) continue;

    parsedBugs.push({
      id,
      title,
      subsystem,
      severity,
      status,
      errorCode: typeof row.errorCode === 'string' && row.errorCode.trim()
        ? row.errorCode.trim()
        : 'ENKI_UNCLASSIFIED',
      filePath: typeof row.filePath === 'string' && row.filePath.trim()
        ? row.filePath.trim()
        : 'src/core_c/enki_interpreter.c',
      targetBranch: typeof row.targetBranch === 'string' && row.targetBranch.trim()
        ? row.targetBranch.trim()
        : 'open/needs-pr',
      updatedAt: typeof row.updatedAt === 'string' && row.updatedAt.trim()
        ? row.updatedAt.trim()
        : '2026-11-28',
      note: typeof row.note === 'string' ? row.note.trim() : '',
      isLocal: Boolean(row.isLocal),
    });
  }

  return {
    version: typeof obj.version === 'string' ? obj.version : '1.0.0',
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

export function filterBugStatusRecords(
  records: BugStatusRecord[],
  filters: {
    status?: BugTrackingStatus | 'all';
    query?: string;
  }
): BugStatusRecord[] {
  const q = (filters.query ?? '').trim().toLowerCase();
  return records.filter((record) => {
    if (filters.status && filters.status !== 'all' && record.status !== filters.status) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      record.id,
      record.title,
      record.errorCode,
      record.subsystem,
      record.severity,
      record.status,
      record.filePath,
      record.targetBranch,
      record.note,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function validateNewBugReportInput(input: NewBugReportInput): NewBugValidationErrors {
  const errors: NewBugValidationErrors = {};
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

export function getNextBugId(existingBugs: EngineBugReport[]): string {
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
  existingBugs: EngineBugReport[],
  nowIso: string = new Date().toISOString()
): { report: EngineBugReport; statusRecord: BugStatusRecord } {
  const id = getNextBugId(existingBugs);
  const filePath = input.filePath.trim() || 'src/core_c/enki_interpreter.c';
  const lineRange = input.lineRange.trim() || 'Investigasi Lokal';
  const errorCode = input.errorCode.trim().toUpperCase().replace(/\s+/g, '_');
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
    discoverySource: 'Laporan Lokal Developer (Sesi Pelacak /engine)',
    filePath,
    lineRange,
    githubUrl: `https://github.com/wisatamasalalu/unul/blob/main/${filePath.replace(/^\/+/, '')}`,
    summary: input.summary.trim(),
    verificationEvidence: `Dilaporkan melalui formulir Report New Bug pada ${dateOnly} dengan kode error \`${errorCode}\` di \`${filePath}\` (${lineRange}).`,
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
    cRootCause: `Sedang diinvestigasi oleh developer pada \`${filePath}\` (${lineRange}). Kode error teramati: \`${errorCode}\`.`,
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
    subsystem: report.subsystem,
    severity: report.severity,
    status: 'Verified',
    errorCode,
    filePath,
    targetBranch: 'local/session-report',
    updatedAt: dateOnly,
    note: input.summary.trim(),
    isLocal: true,
  };

  return { report, statusRecord };
}
