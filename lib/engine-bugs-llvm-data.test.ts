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

test('ENKI_ENGINE_BUGS catalogs 29 verified C engine bugs with complete community self-test guides', () => {
  assert.equal(ENKI_ENGINE_BUGS.length, 29);
  const ids = new Set(ENKI_ENGINE_BUGS.map((b) => b.id));
  assert.equal(ids.size, 29);

  for (let i = 1; i <= 29; i++) {
    const expectedId = `BUG-ENKI-${String(i).padStart(2, '0')}`;
    assert.ok(ids.has(expectedId), `Missing expected bug ID ${expectedId}`);
  }

  for (const bug of ENKI_ENGINE_BUGS) {
    assert.ok(bug.githubUrl.startsWith('https://github.com/wisatamasalalu/unul/blob/main/'));
    assert.ok(bug.filePath.startsWith('src/'));
    assert.ok(bug.discoverySource.length > 10);
    assert.ok(bug.verificationEvidence.length > 25);
    assert.ok(bug.unulRepro.includes('datang') && bug.unulRepro.includes('pergi'));
    assert.ok(bug.reproSteps.length >= 2);
    assert.ok(bug.runCommand.length > 15);
    assert.ok(bug.observedOutput.trim().length > 5);
    assert.ok(bug.expectedOutput.trim().length > 0);
    assert.ok(bug.cFixProposal.length > 20);
    assert.ok(bug.llvmResolution.length > 20);
  }

  const metrics = summarizeBugMetrics(ENKI_ENGINE_BUGS);
  assert.equal(metrics.total, 29);
  assert.equal(metrics.kritis, 13);
  assert.equal(metrics.tinggi, 13);
  assert.equal(metrics.sedang, 3);
  assert.equal(metrics.kritis + metrics.tinggi + metrics.sedang, 29);
  assert.ok(metrics.goodFirstIssueCount >= 15);
});

test('filterEngineBugs filters accurately by severity, subsystem (including Keamanan), and keyword search', () => {
  const criticalOnly = filterEngineBugs(ENKI_ENGINE_BUGS, { severity: 'kritis' });
  assert.equal(criticalOnly.length, 13);
  assert.ok(criticalOnly.every((b) => b.severity === 'kritis'));

  const lexerOnly = filterEngineBugs(ENKI_ENGINE_BUGS, { subsystem: 'Lexer' });
  assert.equal(lexerOnly.length, 3);

  const securityOnly = filterEngineBugs(ENKI_ENGINE_BUGS, { subsystem: 'Keamanan' });
  assert.equal(securityOnly.length, 2);
  assert.deepEqual(
    securityOnly.map((b) => b.id),
    ['BUG-ENKI-10', 'BUG-ENKI-11']
  );

  const bukanHits = filterEngineBugs(ENKI_ENGINE_BUGS, { query: 'AST_OPERASI_BUKAN' });
  assert.equal(bukanHits.length, 1);
  assert.equal(bukanHits[0].id, 'BUG-ENKI-01');

  const uafHits = filterEngineBugs(ENKI_ENGINE_BUGS, { query: 'heap-use-after-free' });
  assert.ok(uafHits.some((b) => b.id === 'BUG-ENKI-09'));

  const noneHits = filterEngineBugs(ENKI_ENGINE_BUGS, { query: 'tidak-ada-bug-ini-xyz' });
  assert.equal(noneHits.length, 0);
});

test('buildBugContributionMarkdown & buildGitHubNewIssueUrl produce valid community PR templates with self-test steps', () => {
  const bug09 = ENKI_ENGINE_BUGS.find((b) => b.id === 'BUG-ENKI-09');
  assert.ok(bug09);
  const md = buildBugContributionMarkdown(bug09);
  assert.match(md, /## \[BUG-ENKI-09\]/);
  assert.match(md, /src\/core_c\/enki_interpreter\.c/);
  assert.match(md, /### Bukti Uji Empiris/);
  assert.match(md, /### Langkah Uji Mandiri & Perintah Run/);
  assert.match(md, /### Output Error \/ Crash Aktual di Terminal/);
  assert.match(md, /### Output yang Diharapkan Setelah Patch/);
  assert.match(md, /```unul/);
  assert.match(md, /Checklist Pull Request/);

  const url = buildGitHubNewIssueUrl(bug09);
  assert.ok(url.startsWith('https://github.com/wisatamasalalu/unul/issues/new?title='));
  assert.ok(url.includes('BUG-ENKI-09'));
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
