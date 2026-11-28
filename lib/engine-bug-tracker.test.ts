import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENKI_ENGINE_BUGS, filterEngineBugs } from './engine-bugs-llvm-data';
import {
  createLocalBugReport,
  filterBugStatusRecords,
  getNextBugId,
  parseBugStatusFeed,
  summarizeBugStatuses,
  validateNewBugReportInput,
  type NewBugReportInput,
} from './engine-bug-tracker';

test('public/data/enki-bug-status.json parses cleanly and covers all 29 known Enki bugs with Verified, Fixing, and Closed statuses', () => {
  const jsonPath = path.resolve(process.cwd(), 'public', 'data', 'enki-bug-status.json');
  assert.equal(fs.existsSync(jsonPath), true, 'public/data/enki-bug-status.json must exist');

  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const feed = parseBugStatusFeed(raw);

  assert.equal(feed.bugs.length, ENKI_ENGINE_BUGS.length);
  const summary = summarizeBugStatuses(feed.bugs);
  assert.equal(summary.total, 29);
  assert.ok(summary.verified > 0, 'Must contain Verified bugs');
  assert.ok(summary.fixing > 0, 'Must contain Fixing bugs');
  assert.ok(summary.closed > 0, 'Must contain Closed bugs');
  assert.equal(summary.verified + summary.fixing + summary.closed, summary.total);

  const feedIds = new Set(feed.bugs.map((b) => b.id));
  for (const bug of ENKI_ENGINE_BUGS) {
    assert.ok(feedIds.has(bug.id), `Status JSON feed must include ${bug.id}`);
  }
});

test('filterBugStatusRecords filters accurately by status badge and error code or keyword', () => {
  const jsonPath = path.resolve(process.cwd(), 'public', 'data', 'enki-bug-status.json');
  const feed = parseBugStatusFeed(JSON.parse(fs.readFileSync(jsonPath, 'utf8')));

  const fixingOnly = filterBugStatusRecords(feed.bugs, { status: 'Fixing' });
  assert.ok(fixingOnly.length > 0);
  assert.ok(fixingOnly.every((b) => b.status === 'Fixing'));

  const closedOnly = filterBugStatusRecords(feed.bugs, { status: 'Closed' });
  assert.ok(closedOnly.length > 0);
  assert.ok(closedOnly.every((b) => b.status === 'Closed'));

  const byErrorCode = filterBugStatusRecords(feed.bugs, { query: 'KIAMAT_LEX_SCIENTIFIC_EXP' });
  assert.equal(byErrorCode.length, 1);
  assert.equal(byErrorCode[0]?.id, 'BUG-ENKI-25');

  const bySignal = filterBugStatusRecords(feed.bugs, { query: 'SIGABRT' });
  assert.ok(bySignal.some((b) => b.id === 'BUG-ENKI-19'));
  assert.ok(bySignal.some((b) => b.id === 'BUG-ENKI-20'));
});

test('validateNewBugReportInput catches empty or short required fields and passes valid reports', () => {
  const emptyInput: NewBugReportInput = {
    title: '',
    errorCode: '',
    subsystem: 'Lexer',
    severity: 'tinggi',
    filePath: '',
    lineRange: '',
    unulRepro: '',
    observedOutput: '',
    expectedBehavior: '',
    summary: '',
  };
  const errors = validateNewBugReportInput(emptyInput);
  assert.ok(errors.title);
  assert.ok(errors.errorCode);
  assert.ok(errors.unulRepro);
  assert.ok(errors.observedOutput);
  assert.ok(errors.summary);

  const validInput: NewBugReportInput = {
    title: 'Lexer gagal memproses literal UTF-8 multibyte di komentar',
    errorCode: 'ERR_LEX_UTF8_COMMENT',
    subsystem: 'Lexer',
    severity: 'tinggi',
    filePath: 'src/core_c/enki_lexer.c',
    lineRange: 'L120-L135',
    unulRepro: 'datang\n  ^^ Komentar UTF-8: 日本語\n  ketik("OK")\npergi',
    observedOutput: 'KIAMAT SINTAKSIS: Token tidak dikenal (exit 1)',
    expectedBehavior: 'Harus mencetak OK dengan exit code 0.',
    summary: 'Komentar multibyte UTF-8 memotong pembacaan baris berikutnya pada lexer.',
  };
  assert.deepEqual(validateNewBugReportInput(validInput), {});
});

test('createLocalBugReport generates sequential BUG-ENKI-30 ID and integrates with filterEngineBugs by error code', () => {
  assert.equal(getNextBugId(ENKI_ENGINE_BUGS), 'BUG-ENKI-30');

  const { report, statusRecord } = createLocalBugReport(
    {
      title: 'Kegagalan parsing komentar multibyte UTF-8',
      errorCode: 'ERR_LEX_UTF8',
      subsystem: 'Lexer',
      severity: 'tinggi',
      filePath: 'src/core_c/enki_lexer.c',
      lineRange: 'L120-L135',
      unulRepro: 'datang\n  ^^ Tes UTF-8\n  ketik("OK")\npergi',
      observedOutput: 'KIAMAT SINTAKSIS: Token tidak dikenal',
      expectedBehavior: 'Mencetak OK',
      summary: 'Lexer berhenti prematur ketika menemui karakter multibyte pada komentar.',
    },
    ENKI_ENGINE_BUGS,
    '2026-11-28T12:55:00Z'
  );

  assert.equal(report.id, 'BUG-ENKI-30');
  assert.equal(report.errorCode, 'ERR_LEX_UTF8');
  assert.equal(report.isLocalSubmission, true);
  assert.equal(statusRecord.id, 'BUG-ENKI-30');
  assert.equal(statusRecord.status, 'Verified');
  assert.equal(statusRecord.isLocal, true);

  const combined = [...ENKI_ENGINE_BUGS, report];
  const matched = filterEngineBugs(combined, { query: 'ERR_LEX_UTF8' });
  assert.equal(matched.length, 1);
  assert.equal(matched[0]?.id, 'BUG-ENKI-30');
});
