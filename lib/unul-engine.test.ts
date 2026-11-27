import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findTypoSuggestion,
  levenshteinDistance,
  runUnulSnippet,
  UNUL_SANDBOX_SAMPLES,
} from './unul-engine';

test('levenshtein and fuzzy variable typo suggestion match Enki C behavior', () => {
  assert.equal(levenshteinDistance('penguna_utama', 'pengguna_utama'), 1);
  assert.equal(
    findTypoSuggestion('penguna_utama', ['skor', 'pengguna_utama', 'energi']),
    'pengguna_utama'
  );
  assert.equal(findTypoSuggestion('sama_sekali_beda', ['skor', 'energi']), null);
});

test('valid pipe and takdir snippet executes cleanly', () => {
  const sample = UNUL_SANDBOX_SAMPLES.find((s) => s.id === 'pipa-dasar');
  assert.ok(sample);
  const res = runUnulSnippet(sample.code);
  assert.equal(res.success, true);
  assert.equal(res.diagnostics.length, 0);
  assert.deepEqual(res.output, [
    'Selamat datang di Enki Engine',
    'HALO DUNIA UNUL',
    'lunu ainud olah',
    'Hex 255 = 0xFF',
  ]);
});

test('sowan on .unul file triggers Peringatan Dimensi Kiamat hint', () => {
  const res = runUnulSnippet(`datang\nsowan "pustaka.unul"\npergi`);
  assert.equal(res.success, false);
  assert.equal(res.diagnostics.length, 1);
  assert.match(res.diagnostics[0].message, /DITOLAK/);
  assert.match(res.diagnostics[0].hint, /\.unll/);
  assert.match(res.diagnostics[0].diaryEntry, /WAKTU KIAMAT/);
});

test('division by zero triggers Hukum Enlil unless shielded by coba/tabu', () => {
  const unshielded = runUnulSnippet(`datang\nketik(10 / 0)\npergi`);
  assert.equal(unshielded.success, false);
  assert.match(unshielded.diagnostics[0].hint, /Hukum Enlil/);

  const shielded = runUnulSnippet(`datang\ncoba\nketik(10 / 0)\ntabu\nketik("Aman")\npasrah\npergi`);
  assert.equal(shielded.success, true);
  assert.equal(shielded.shieldedByTabu, true);
  assert.deepEqual(shielded.output, ['Aman']);
});

test('mutating takdir.hard triggers Hukum Takdir Dilanggar', () => {
  const res = runUnulSnippet(`datang\ntakdir.hard X = 1\nX = 2\npergi`);
  assert.equal(res.success, false);
  assert.match(res.diagnostics[0].message, /Hukum Takdir Dilanggar/);
});

test('calling ko() without untuk array.dinamis triggers Sihir Array Tertidur', () => {
  const failRes = runUnulSnippet(`datang\ntakdir.soft obj = { "a": "x", "b": "y" }\ntakdir.soft a = ko(obj)\npergi`);
  assert.equal(failRes.success, false);
  assert.match(failRes.diagnostics[0].message, /Sihir Array Tertidur/);

  const okRes = runUnulSnippet(`datang\nuntuk array.dinamis\ntakdir.soft obj = { "a": "x", "b": "y" }\ntakdir.soft a = ko(obj)\nketik(a)\npergi`);
  assert.equal(okRes.success, true);
  assert.equal(okRes.output.length, 1);
});

test('missing putus triggers parser Kiamat diagnostic', () => {
  const res = runUnulSnippet(`datang\njika 5 > 1 maka\nketik("Halo")\npergi`);
  assert.equal(res.success, false);
  assert.match(res.diagnostics[0].message, /putus/);
});

test('newly wired official Enki C built-ins evaluate cleanly in sandbox', () => {
  const res = runUnulSnippet(`datang
takdir.soft ascii_a = ke_ascii("A")
takdir.soft huruf_b = dari_ascii(ascii_a + 1)
takdir.soft bulat = bulatkan(ke_angka("42.7"))
takdir.soft cap = waktu()
takdir.soft sandi = enkripsi("halo", "kunci")
takdir.soft buka = dekripsi(sandi, "kunci")
layar_kursor(2, 3)
ketik(ascii_a)
ketik(huruf_b)
ketik(bulat)
ketik(cap)
ketik(buka)
pergi`);
  assert.equal(res.success, true);
  assert.equal(res.diagnostics.length, 0);
  assert.deepEqual(res.output, ['65', 'B', '43', '1775371540', '[dekripsi]']);
});

