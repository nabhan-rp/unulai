import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENKI_ENGINE_BUGS,
  ENGINE_COMPARISON_ROWS,
  LLVM_MIGRATION_PHASES,
  buildBugContributionMarkdown,
  buildGitHubNewIssueUrl,
  filterEngineBugs,
  summarizeBugMetrics,
} from './engine-bugs-llvm-data';

test('ENKI_ENGINE_BUGS catalogs 8 verified C engine bugs linked to official wisatamasalalu/unul repo', () => {
  assert.equal(ENKI_ENGINE_BUGS.length, 8);
  const ids = new Set(ENKI_ENGINE_BUGS.map((b) => b.id));
  assert.equal(ids.size, 8);

  for (const bug of ENKI_ENGINE_BUGS) {
    assert.ok(bug.githubUrl.startsWith('https://github.com/wisatamasalalu/unul/blob/main/'));
    assert.ok(bug.filePath.startsWith('src/'));
    assert.ok(bug.unulRepro.includes('datang') && bug.unulRepro.includes('pergi'));
    assert.ok(bug.cFixProposal.length > 20);
    assert.ok(bug.llvmResolution.length > 20);
  }

  const metrics = summarizeBugMetrics(ENKI_ENGINE_BUGS);
  assert.equal(metrics.total, 8);
  assert.equal(metrics.kritis + metrics.tinggi + metrics.sedang, 8);
  assert.ok(metrics.kritis >= 3);
  assert.ok(metrics.goodFirstIssueCount >= 4);
});

test('filterEngineBugs filters accurately by severity, subsystem, and keyword search', () => {
  const criticalOnly = filterEngineBugs(ENKI_ENGINE_BUGS, { severity: 'kritis' });
  assert.ok(criticalOnly.length >= 3);
  assert.ok(criticalOnly.every((b) => b.severity === 'kritis'));

  const lexerOnly = filterEngineBugs(ENKI_ENGINE_BUGS, { subsystem: 'Lexer' });
  assert.equal(lexerOnly.length, 2);

  const bukanHits = filterEngineBugs(ENKI_ENGINE_BUGS, { query: 'AST_OPERASI_BUKAN' });
  assert.equal(bukanHits.length, 1);
  assert.equal(bukanHits[0].id, 'BUG-ENKI-01');

  const noneHits = filterEngineBugs(ENKI_ENGINE_BUGS, { query: 'tidak-ada-bug-ini-xyz' });
  assert.equal(noneHits.length, 0);
});

test('buildBugContributionMarkdown & buildGitHubNewIssueUrl produce valid community PR templates', () => {
  const firstBug = ENKI_ENGINE_BUGS[0];
  const md = buildBugContributionMarkdown(firstBug);
  assert.match(md, /## \[BUG-ENKI-01\]/);
  assert.match(md, /src\/core_c\/enki_interpreter\.c/);
  assert.match(md, /```unul/);
  assert.match(md, /Checklist Pull Request/);

  const url = buildGitHubNewIssueUrl(firstBug);
  assert.ok(url.startsWith('https://github.com/wisatamasalalu/unul/issues/new?title='));
  assert.ok(url.includes('BUG-ENKI-01'));
});

test('LLVM_MIGRATION_PHASES & ENGINE_COMPARISON_ROWS provide complete C-to-LLVM technical blueprint', () => {
  assert.equal(LLVM_MIGRATION_PHASES.length, 4);
  assert.ok(ENGINE_COMPARISON_ROWS.length >= 5);
  for (const phase of LLVM_MIGRATION_PHASES) {
    assert.ok(phase.deliverables.length >= 3);
    assert.ok(phase.unulAiRole.length > 20);
    assert.ok(phase.sampleLlvmIr.length > 20);
  }
});
