import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENKI_ENGINE_BUGS, filterEngineBugs } from './engine-bugs-llvm-data';
import {
  BUG_CATEGORIES,
  buildBugStatusTrendSeries,
  createLocalBugReport,
  filterBugStatusRecords,
  getNextBugId,
  parseBugStatusFeed,
  sanitizeDeveloperHandle,
  summarizeBugCategories,
  summarizeBugStatuses,
  validateAttachmentMeta,
  validateBugCommentInput,
  validateNewBugReportInput,
  type BugStatusEventRecord,
  type NewBugReportInput,
} from './engine-bug-tracker';

test('public/data/enki-bug-status.json parses cleanly and covers all 29 known Enki bugs with categories and statuses', () => {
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

  const catSummary = summarizeBugCategories(feed.bugs);
  for (const cat of BUG_CATEGORIES) {
    assert.ok(catSummary[cat] > 0, `Category ${cat} should have at least 1 bug`);
  }

  const feedIds = new Set(feed.bugs.map((b) => b.id));
  for (const bug of ENKI_ENGINE_BUGS) {
    assert.ok(feedIds.has(bug.id), `Status JSON feed must include ${bug.id}`);
  }
});

test('filterBugStatusRecords filters accurately by status badge, category, and error code or keyword', () => {
  const jsonPath = path.resolve(process.cwd(), 'public', 'data', 'enki-bug-status.json');
  const feed = parseBugStatusFeed(JSON.parse(fs.readFileSync(jsonPath, 'utf8')));

  const memoryLeaks = filterBugStatusRecords(feed.bugs, { category: 'Memory Leak' });
  assert.ok(memoryLeaks.length >= 4);
  assert.ok(memoryLeaks.every((b) => b.category === 'Memory Leak'));

  const parserErrors = filterBugStatusRecords(feed.bugs, { category: 'Parser Error' });
  assert.ok(parserErrors.length >= 2);
  assert.ok(parserErrors.every((b) => b.category === 'Parser Error'));

  const optimizations = filterBugStatusRecords(feed.bugs, { category: 'Optimization' });
  assert.ok(optimizations.length >= 2);
  assert.ok(optimizations.every((b) => b.category === 'Optimization'));

  const fixingMemoryLeaks = filterBugStatusRecords(feed.bugs, {
    category: 'Memory Leak',
    status: 'Fixing',
  });
  assert.ok(fixingMemoryLeaks.length > 0);
  assert.ok(
    fixingMemoryLeaks.every((b) => b.category === 'Memory Leak' && b.status === 'Fixing')
  );

  const byErrorCode = filterBugStatusRecords(feed.bugs, { query: 'KIAMAT_LEX_SCIENTIFIC_EXP' });
  assert.equal(byErrorCode.length, 1);
  assert.equal(byErrorCode[0]?.id, 'BUG-ENKI-25');
});

test('buildBugStatusTrendSeries generates accurate daily (30), weekly (4), and monthly (6) buckets', () => {
  const refDate = new Date('2026-11-30T12:00:00Z');
  const bugs = [
    {
      id: 'BUG-ENKI-01',
      title: 'Bug 1',
      category: 'Memory Leak' as const,
      subsystem: 'Memori' as const,
      severity: 'kritis' as const,
      status: 'Closed' as const,
      errorCode: 'ERR_1',
      filePath: 'src/a.c',
      targetBranch: 'main',
      updatedAt: '2026-11-28',
      note: 'Fixed',
    },
    {
      id: 'BUG-ENKI-02',
      title: 'Bug 2',
      category: 'Parser Error' as const,
      subsystem: 'Parser' as const,
      severity: 'tinggi' as const,
      status: 'Fixing' as const,
      errorCode: 'ERR_2',
      filePath: 'src/b.c',
      targetBranch: 'fix/2',
      updatedAt: '2026-11-29',
      note: 'In progress',
    },
  ];
  const events: BugStatusEventRecord[] = [
    {
      id: 'e1',
      bugId: 'BUG-ENKI-01',
      status: 'Verified',
      actorHandle: '@dev',
      recordedAt: '2026-10-15T10:00:00Z',
    },
    {
      id: 'e2',
      bugId: 'BUG-ENKI-01',
      status: 'Closed',
      actorHandle: '@dev',
      recordedAt: '2026-11-28T10:00:00Z',
    },
    {
      id: 'e3',
      bugId: 'BUG-ENKI-02',
      status: 'Verified',
      actorHandle: '@dev',
      recordedAt: '2026-11-20T10:00:00Z',
    },
    {
      id: 'e4',
      bugId: 'BUG-ENKI-02',
      status: 'Fixing',
      actorHandle: '@dev',
      recordedAt: '2026-11-29T10:00:00Z',
    },
  ];

  const daily = buildBugStatusTrendSeries(events, bugs, 'daily', refDate);
  assert.equal(daily.length, 30);
  const lastDay = daily[daily.length - 1];
  assert.equal(lastDay.Closed, 1);
  assert.equal(lastDay.Fixing, 1);
  assert.equal(lastDay.Verified, 0);

  const weekly = buildBugStatusTrendSeries(events, bugs, 'weekly', refDate);
  assert.equal(weekly.length, 4);
  assert.equal(weekly[weekly.length - 1].total, 2);

  const monthly = buildBugStatusTrendSeries(events, bugs, 'monthly', refDate);
  assert.equal(monthly.length, 6);
  assert.equal(monthly[monthly.length - 1].Closed, 1);
});

test('validateNewBugReportInput, validateBugCommentInput, and validateAttachmentMeta enforce strict validation', () => {
  const emptyInput: NewBugReportInput = {
    reporterHandle: 'a',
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
  assert.ok(errors.reporterHandle);
  assert.ok(errors.title);
  assert.ok(errors.errorCode);
  assert.ok(errors.unulRepro);
  assert.ok(errors.observedOutput);
  assert.ok(errors.summary);

  const commentErrors = validateBugCommentInput({ authorHandle: '@', body: 'hi' });
  assert.ok(commentErrors.authorHandle);
  assert.ok(commentErrors.body);
  assert.deepEqual(
    validateBugCommentInput({ authorHandle: '@rafli-c', body: 'Patch diverifikasi di ASan.' }),
    {}
  );

  assert.equal(sanitizeDeveloperHandle('  rafli_dev!@# '), '@rafli_dev');
  assert.equal(validateAttachmentMeta('repro.unul', 'text/plain', 512), null);
  assert.ok(validateAttachmentMeta('malware.exe', 'application/octet-stream', 512));
  assert.ok(validateAttachmentMeta('huge.log', 'text/plain', 6 * 1024 * 1024));
});

test('createLocalBugReport generates sequential BUG-ENKI-30 ID with category and integrates with filterEngineBugs', () => {
  assert.equal(getNextBugId(ENKI_ENGINE_BUGS), 'BUG-ENKI-30');

  const { report, statusRecord } = createLocalBugReport(
    {
      reporterHandle: '@rafli-c',
      title: 'Kegagalan parsing komentar multibyte UTF-8',
      errorCode: 'ERR_LEX_UTF8',
      category: 'Lexer Error',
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
    '2026-11-30T12:55:00Z'
  );

  assert.equal(report.id, 'BUG-ENKI-30');
  assert.equal(report.errorCode, 'ERR_LEX_UTF8');
  assert.equal(statusRecord.category, 'Lexer Error');
  assert.equal(statusRecord.reporterHandle, '@rafli-c');
  assert.equal(statusRecord.status, 'Verified');

  const combined = [...ENKI_ENGINE_BUGS, report];
  const matched = filterEngineBugs(combined, { query: 'ERR_LEX_UTF8' });
  assert.equal(matched.length, 1);
  assert.equal(matched[0]?.id, 'BUG-ENKI-30');
});
