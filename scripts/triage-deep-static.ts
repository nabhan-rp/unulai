import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import type { DatasetEntry } from '../lib/ai-pipeline';
import { detectDatasetEntryLanguage } from '../lib/unul-dataset-library';

import { DEEP_STATIC_CODEGEN_ENTRIES } from './deep-static-codegen';
import { DEEP_STATIC_OTHER_ENTRIES } from './deep-static-other';
import { DEEP_STATIC_V2_TRIINTERFACE_ENTRIES } from './deep-static-v2-triinterface';
import { DEEP_STATIC_V3_RAYLIB_TUI_IMAH_ENTRIES } from './deep-static-v3-raylib-tui-imah';
import { DEEP_STATIC_V4_CLI_TUI_GUI_IMAH_ENTRIES } from './deep-static-v4-cli-tui-gui-imah';
import { DEEP_STATIC_V5_CODEGEN_ENTRIES } from './deep-static-v5-codegen';
import { DEEP_STATIC_V5_OTHER_ENTRIES } from './deep-static-v5-other';
import { DEEP_STATIC_V6_CODEGEN_ENTRIES } from './deep-static-v6-codegen';
import { DEEP_STATIC_V6_OTHER_ENTRIES } from './deep-static-v6-other';
import { V7_BLUEPRINTS } from './deep-static-v7-blueprints';
import { DEEP_STATIC_V7_CODEGEN_ENTRIES } from './deep-static-v7-codegen';
import { DEEP_STATIC_V7_TRANSLATION_ENTRIES } from './deep-static-v7-translation';
import { DEEP_STATIC_V7_DEBUGGING_QA_ENTRIES } from './deep-static-v7-debugging-qa';
import { DEEP_STATIC_V8_CODEGEN_ENTRIES } from './deep-static-v8-codegen';
import { DEEP_STATIC_V8_TRANSLATION_ENTRIES } from './deep-static-v8-translation';
import { DEEP_STATIC_V8_DEBUGGING_ENTRIES } from './deep-static-v8-debugging';
import { DEEP_STATIC_V8_QA_ENTRIES } from './deep-static-v8-qa';
import { DEEP_STATIC_V9_CODEGEN_PART_A } from './deep-static-v9-codegen-a';
import { DEEP_STATIC_V9_CODEGEN_PART_B } from './deep-static-v9-codegen-b';
import { DEEP_STATIC_V9_TRANSLATION_ENTRIES } from './deep-static-v9-translation';
import { DEEP_STATIC_V9_DEBUGGING_ENTRIES } from './deep-static-v9-debugging';
import { DEEP_STATIC_V9_QA_ENTRIES } from './deep-static-v9-qa';
import { DEEP_STATIC_V10_CODEGEN_ENTRIES } from './deep-static-v10-codegen';
import { DEEP_STATIC_V10_TRANSLATION_ENTRIES } from './deep-static-v10-translation';
import { DEEP_STATIC_V10_DEBUGGING_ENTRIES } from './deep-static-v10-debugging';
import { DEEP_STATIC_V10_QA_ENTRIES } from './deep-static-v10-qa';
import { DEEP_STATIC_V11_CODEGEN_ENTRIES } from './deep-static-v11-codegen';
import { DEEP_STATIC_V11_TRANSLATION_ENTRIES } from './deep-static-v11-translation';
import { DEEP_STATIC_V11_DEBUGGING_ENTRIES } from './deep-static-v11-debugging';
import { DEEP_STATIC_V11_QA_ENTRIES } from './deep-static-v11-qa';
import { DEEP_STATIC_V12_CODEGEN_ENTRIES } from './deep-static-v12-codegen';
import { DEEP_STATIC_V12_TRANSLATION_ENTRIES } from './deep-static-v12-translation';
import { DEEP_STATIC_V12_DEBUGGING_ENTRIES } from './deep-static-v12-debugging';
import { DEEP_STATIC_V12_QA_ENTRIES } from './deep-static-v12-qa';

const ENKI_BIN = '/tmp/enki-bin';
if (!fs.existsSync(ENKI_BIN)) {
  console.error('Missing /tmp/enki-bin');
  process.exit(1);
}

interface SourceFileSpec {
  version: string;
  file: string;
  entries: DatasetEntry[];
  isHelper?: boolean;
  helperNote?: string;
}

const SOURCE_FILES: SourceFileSpec[] = [
  { version: 'v1', file: 'scripts/deep-static-codegen.ts', entries: DEEP_STATIC_CODEGEN_ENTRIES },
  { version: 'v1', file: 'scripts/deep-static-other.ts', entries: DEEP_STATIC_OTHER_ENTRIES },
  { version: 'v2', file: 'scripts/deep-static-v2-triinterface.ts', entries: DEEP_STATIC_V2_TRIINTERFACE_ENTRIES },
  { version: 'v3', file: 'scripts/deep-static-v3-raylib-tui-imah.ts', entries: DEEP_STATIC_V3_RAYLIB_TUI_IMAH_ENTRIES },
  { version: 'v4', file: 'scripts/deep-static-v4-cli-tui-gui-imah.ts', entries: DEEP_STATIC_V4_CLI_TUI_GUI_IMAH_ENTRIES },
  { version: 'v5', file: 'scripts/deep-static-v5-codegen.ts', entries: DEEP_STATIC_V5_CODEGEN_ENTRIES },
  { version: 'v5', file: 'scripts/deep-static-v5-other.ts', entries: DEEP_STATIC_V5_OTHER_ENTRIES },
  { version: 'v6', file: 'scripts/deep-static-v6-codegen.ts', entries: DEEP_STATIC_V6_CODEGEN_ENTRIES },
  { version: 'v6', file: 'scripts/deep-static-v6-other.ts', entries: DEEP_STATIC_V6_OTHER_ENTRIES },
  {
    version: 'v7',
    file: 'scripts/deep-static-v7-blueprints.ts',
    entries: [],
    isHelper: true,
    helperNote: `Blueprint source (${V7_BLUEPRINTS.length} domain blueprints consumed by v7 codegen/translation/debugging-qa)`,
  },
  { version: 'v7', file: 'scripts/deep-static-v7-codegen.ts', entries: DEEP_STATIC_V7_CODEGEN_ENTRIES },
  { version: 'v7', file: 'scripts/deep-static-v7-translation.ts', entries: DEEP_STATIC_V7_TRANSLATION_ENTRIES },
  { version: 'v7', file: 'scripts/deep-static-v7-debugging-qa.ts', entries: DEEP_STATIC_V7_DEBUGGING_QA_ENTRIES },
  { version: 'v8', file: 'scripts/deep-static-v8-codegen.ts', entries: DEEP_STATIC_V8_CODEGEN_ENTRIES },
  { version: 'v8', file: 'scripts/deep-static-v8-translation.ts', entries: DEEP_STATIC_V8_TRANSLATION_ENTRIES },
  { version: 'v8', file: 'scripts/deep-static-v8-debugging.ts', entries: DEEP_STATIC_V8_DEBUGGING_ENTRIES },
  { version: 'v8', file: 'scripts/deep-static-v8-qa.ts', entries: DEEP_STATIC_V8_QA_ENTRIES },
  { version: 'v9', file: 'scripts/deep-static-v9-codegen-a.ts', entries: DEEP_STATIC_V9_CODEGEN_PART_A },
  { version: 'v9', file: 'scripts/deep-static-v9-codegen-b.ts', entries: DEEP_STATIC_V9_CODEGEN_PART_B },
  { version: 'v9', file: 'scripts/deep-static-v9-translation.ts', entries: DEEP_STATIC_V9_TRANSLATION_ENTRIES },
  { version: 'v9', file: 'scripts/deep-static-v9-debugging.ts', entries: DEEP_STATIC_V9_DEBUGGING_ENTRIES },
  { version: 'v9', file: 'scripts/deep-static-v9-qa.ts', entries: DEEP_STATIC_V9_QA_ENTRIES },
  { version: 'v10', file: 'scripts/deep-static-v10-codegen.ts', entries: DEEP_STATIC_V10_CODEGEN_ENTRIES },
  { version: 'v10', file: 'scripts/deep-static-v10-translation.ts', entries: DEEP_STATIC_V10_TRANSLATION_ENTRIES },
  { version: 'v10', file: 'scripts/deep-static-v10-debugging.ts', entries: DEEP_STATIC_V10_DEBUGGING_ENTRIES },
  { version: 'v10', file: 'scripts/deep-static-v10-qa.ts', entries: DEEP_STATIC_V10_QA_ENTRIES },
  { version: 'v11', file: 'scripts/deep-static-v11-codegen.ts', entries: DEEP_STATIC_V11_CODEGEN_ENTRIES },
  { version: 'v11', file: 'scripts/deep-static-v11-translation.ts', entries: DEEP_STATIC_V11_TRANSLATION_ENTRIES },
  { version: 'v11', file: 'scripts/deep-static-v11-debugging.ts', entries: DEEP_STATIC_V11_DEBUGGING_ENTRIES },
  { version: 'v11', file: 'scripts/deep-static-v11-qa.ts', entries: DEEP_STATIC_V11_QA_ENTRIES },
  { version: 'v12', file: 'scripts/deep-static-v12-codegen.ts', entries: DEEP_STATIC_V12_CODEGEN_ENTRIES },
  { version: 'v12', file: 'scripts/deep-static-v12-translation.ts', entries: DEEP_STATIC_V12_TRANSLATION_ENTRIES },
  { version: 'v12', file: 'scripts/deep-static-v12-debugging.ts', entries: DEEP_STATIC_V12_DEBUGGING_ENTRIES },
  { version: 'v12', file: 'scripts/deep-static-v12-qa.ts', entries: DEEP_STATIC_V12_QA_ENTRIES },
];

const BASE_FIXTURES_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'enki-base-fixtures-'));
const SAMPLE_BIN = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x01, 0x02, 0x03, 0x45, 0x4e, 0x4b, 0x49]);
const SAMPLE_SNUL = fs.readFileSync('/tmp/unul-enki/src/gui/bawaan.snul', 'utf8');
const SAMPLE_OTIM = fs.readFileSync('/tmp/unul-enki/example/monster-cli/sementara.otim', 'utf8');

{
  const seedScript = `datang
untuk array.dinamis
takdir.soft u1 = {"username": "admin", "password": hash("rahasia123garam_rahasia_2026"), "email": "admin@unul.dev", "nama": "Admin Enki", "id": "USR-1", "status": "aktif"}
ekspor([u1], "sample_list.imah")
ekspor({"versi": 1, "mesin": "enki", "items": ["enki-1", "enki-2"], "daftar": ["item-1", "item-2"], "status": "ok"}, "sample_obj.imah")
pergi
`;
  fs.writeFileSync(path.join(BASE_FIXTURES_DIR, '_seed.unul'), seedScript);
  const res = spawnSync(ENKI_BIN, ['ayo', '_seed.unul'], { cwd: BASE_FIXTURES_DIR, encoding: 'utf8', timeout: 5000 });
  if (res.status !== 0) {
    console.error('Failed to build base .imah fixtures:', res.stdout, res.stderr);
    process.exit(1);
  }
}
const SAMPLE_LIST_IMAH = fs.readFileSync(path.join(BASE_FIXTURES_DIR, 'sample_list.imah'), 'utf8');
const SAMPLE_OBJ_IMAH = fs.readFileSync(path.join(BASE_FIXTURES_DIR, 'sample_obj.imah'), 'utf8');

interface ExtraFile {
  filename: string;
  lang: string;
  content: string;
}

function extractExtraFiles(assistantResponse: string): ExtraFile[] {
  const results: ExtraFile[] = [];
  const re = /\*\*`([^`\n]+)`\*\*[^\n]*\n```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(assistantResponse)) !== null) {
    const filename = m[1].trim();
    const lang = m[2].trim();
    const content = m[3];
    if (filename === 'main.unul' || filename.endsWith('/main.unul')) continue;
    if (filename.includes('..') || path.isAbsolute(filename)) continue;
    results.push({ filename, lang, content });
  }
  return results;
}

function extractUnulBlocks(assistantResponse: string): string[] {
  const blocks: string[] = [];
  const re = /```unul\n([\s\S]*?)```/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(assistantResponse)) !== null) {
    blocks.push(m[1].trim());
  }
  return blocks;
}

function stripCommentsAndStrings(code: string): string {
  let out = '';
  let i = 0;
  while (i < code.length) {
    if (code[i] === '^' && code[i + 1] === '^') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }
    if (code[i] === '"' || code[i] === "'") {
      const q = code[i++];
      out += '""';
      while (i < code.length && code[i] !== q) {
        if (code[i] === '\\' && i + 1 < code.length) i += 2;
        else i++;
      }
      if (i < code.length) i++;
      continue;
    }
    out += code[i++];
  }
  return out;
}

function stripCommentsOnly(code: string): string {
  let out = '';
  let i = 0;
  while (i < code.length) {
    if (code[i] === '^' && code[i + 1] === '^') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }
    if (code[i] === '"' || code[i] === "'") {
      const q = code[i];
      out += code[i++];
      while (i < code.length && code[i] !== q) {
        if (code[i] === '\\' && i + 1 < code.length) {
          out += code[i] + code[i + 1];
          i += 2;
        } else {
          out += code[i++];
        }
      }
      if (i < code.length) out += code[i++];
      continue;
    }
    out += code[i++];
  }
  return out;
}

function detectDirectAnuAccess(code: string, extraFiles: ExtraFile[], enkiErrorText?: string): string[] {
  const issues: string[] = [];
  if (!/\bbutuh\s+\.anu\b/.test(stripCommentsOnly(code))) {
    return issues;
  }

  const declared = new Set<string>();
  const allCode = [code, ...extraFiles.filter((f) => f.filename.endsWith('.unll')).map((f) => f.content)].join('\n');
  const strippedAll = stripCommentsAndStrings(allCode);
  for (const m of strippedAll.matchAll(/\btakdir\.(?:soft|hard)\s+([A-Za-z_][A-Za-z0-9_]*)/g)) {
    declared.add(m[1]);
  }
  for (const m of strippedAll.matchAll(/\bciptakan\s+fungsi\s+[A-Za-z_][A-Za-z0-9_]*\s*\(([^)]*)\)/g)) {
    for (const p of m[1].split(',')) {
      const name = p.trim().split('=')[0].trim();
      if (name) declared.add(name);
    }
  }
  for (const m of strippedAll.matchAll(/\btabu\s+melanggar\s+([A-Za-z_][A-Za-z0-9_]*)/g)) {
    declared.add(m[1]);
  }

  if (enkiErrorText) {
    const m = enkiErrorText.match(/Variabel '([A-Z][A-Z0-9_]{2,})' belum diciptakan/);
    if (m) issues.push(`enki_runtime_bare_anu:${m[1]}`);
  }

  const strippedMain = stripCommentsAndStrings(code);
  const RESERVED_UPPER = new Set(['KIAMAT', 'HTTP', 'HTTPS', 'JSON', 'UTF8', 'ASCII', 'HTML', 'CSS', 'NULL', 'TRUE', 'FALSE']);
  for (const m of strippedMain.matchAll(/\b([A-Z][A-Z0-9_]{2,})\b/g)) {
    const name = m[1];
    if (RESERVED_UPPER.has(name)) continue;
    if (declared.has(name)) continue;
    const idx = m.index ?? 0;
    if (idx > 0 && strippedMain[idx - 1] === '.') continue;
    if (!issues.includes(`bare_anu:${name}`) && !issues.includes(`enki_runtime_bare_anu:${name}`)) {
      issues.push(`bare_anu:${name}`);
    }
  }
  return issues;
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = [];
  let cur = '';
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let quote: string | null = null;
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i];
    if (quote) {
      cur += ch;
      if (ch === '\\' && i + 1 < argStr.length) {
        cur += argStr[++i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen--;
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket--;
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace--;
    else if (ch === ',' && depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      args.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim().length > 0) args.push(cur.trim());
  return args;
}

function detectVariadicKoKu(code: string): string[] {
  const issues: string[] = [];
  const clean = stripCommentsOnly(code);
  const re = /\b(ko|ku)\s*\(/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean)) !== null) {
    const fn = m[1];
    const startIdx = m.index + m[0].length;
    const lineStart = clean.lastIndexOf('\n', m.index) + 1;
    const prefix = clean.slice(lineStart, m.index);
    let inQ: string | null = null;
    for (let k = 0; k < prefix.length; k++) {
      const c = prefix[k];
      if (inQ) {
        if (c === '\\') k++;
        else if (c === inQ) inQ = null;
      } else if (c === '"' || c === "'") {
        inQ = c;
      }
    }
    if (inQ) continue;

    let depth = 1;
    let i = startIdx;
    let q: string | null = null;
    while (i < clean.length && depth > 0) {
      const c = clean[i];
      if (q) {
        if (c === '\\') i++;
        else if (c === q) q = null;
      } else if (c === '"' || c === "'") {
        q = c;
      } else if (c === '(') depth++;
      else if (c === ')') depth--;
      i++;
    }
    const inner = clean.slice(startIdx, i - 1).trim();
    if (!inner) {
      issues.push(`${fn}()_empty_constructor`);
      continue;
    }
    const args = splitTopLevelArgs(inner);
    if (args.length >= 3) {
      issues.push(`${fn}(${args.length}_args)`);
    } else if (args.length === 2) {
      const a0 = args[0];
      const a1 = args[1];
      const firstIsPrimitiveLiteral = /^["']/.test(a0) || /^-?\d+(\.\d+)?$/.test(a0);
      const secondIsNumericLiteral = /^-?\d+(\.\d+)?$/.test(a1);
      if (firstIsPrimitiveLiteral || secondIsNumericLiteral) {
        issues.push(`${fn}(2_args_constructor:${a0},${a1})`);
      }
    } else if (args.length === 1) {
      const a0 = args[0];
      const isPrimitiveLiteral = /^["']/.test(a0) || /^-?\d+(\.\d+)?$/.test(a0);
      if (isPrimitiveLiteral) {
        issues.push(`${fn}(scalar_literal:${a0})`);
      }
    }
  }
  return issues;
}

const ID_LEAK_IN_STRINGS_RE =
  /\b(berhasil|gagal|masukkan|silakan|tidak ditemukan|tidak cocok|tidak valid|tidak boleh|selesai dibuat|sedang memproses|kembali ke|berkas|pengguna|kata sandi|selamat datang|akses diterima|akses ditolak|terima kasih|peringatan:|kesalahan:|langkah selanjutnya|memulai|menyegel|memulihkan|daftar kunci|elemen pertama|ukuran asli|nilai awal|pilihan anda|ketik perintah|laporan harian|terenkripsi|tersegel|dipulihkan|tersimpan|dimuat dari|belum ada|rusak|ditolak|diterima|memproses|menyiapkan|membaca|menyimpan|menghapus|dijalankan|dihentikan|diperbarui|dibuat|terjadi galat|terjadi kesalahan|stok habis|total harga|jumlah item|pesan baru)\b/i;

const ID_PROSE_STOPWORDS_STRICT = [
  'adalah',
  'menggunakan',
  'memastikan',
  'menjalankan',
  'berikut',
  'silakan',
  'karena',
  'sehingga',
  'melalui',
  'sebelum',
  'sesudah',
  'tidak',
  'dengan',
  'berhasil',
  'berkas',
  'pengguna',
  'kesalahan',
  'perbaikan',
  'penjelasan',
];

function detectIndonesianLeakInNonId(entry: DatasetEntry, lang: string): string[] {
  if (lang === 'id') return [];
  const issues: string[] = [];

  if (entry.unulCode) {
    const clean = stripCommentsOnly(entry.unulCode);
    for (const m of clean.matchAll(/\b(?:ketik|tanya|bisik)\s*\(([^\n)]+)\)/g)) {
      const argRegion = m[1];
      for (const sm of argRegion.matchAll(/"([^"\\]*(?:\\.[^"\\]*)*)"/g)) {
        const str = sm[1];
        if (/Brankas \.anu Terkunci|Hukum Takdir Dilanggar|Sihir Array Tertidur|Hukum Enlil|Hukum Tabu|Peringatan Dimensi|Pipa Tersumbat/i.test(str)) {
          continue;
        }
        const leak = str.match(ID_LEAK_IN_STRINGS_RE);
        if (leak) {
          issues.push(`code_output_id_leak:${leak[1].toLowerCase()}`);
          break;
        }
      }
      if (issues.length >= 2) break;
    }
  }

  const proseOnly = entry.assistantResponse
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]+`/g, ' ')
    .replace(/Brankas \.anu Terkunci|Hukum Takdir Dilanggar|Sihir Array Tertidur|Hukum Enlil|Hukum Tabu|Peringatan Dimensi|Pipa Tersumbat|KIAMAT/gi, ' ');

  const matchedWords = new Set<string>();
  for (const w of ID_PROSE_STOPWORDS_STRICT) {
    if (new RegExp(`\\b${w}\\b`, 'i').test(proseOnly)) {
      matchedWords.add(w);
    }
  }
  const threshold = lang === 'jv' || lang === 'su' ? 3 : 2;
  if (matchedWords.size >= threshold) {
    issues.push(`prose_id_leak:${Array.from(matchedWords).slice(0, 4).join(',')}`);
  }

  return issues;
}

function detectSafeUnulViolations(code: string): string[] {
  const issues: string[] = [];
  const noCommentsNoStrings = stripCommentsAndStrings(code);
  const noComments = stripCommentsOnly(code);

  if (/\bbukan\b/.test(noCommentsNoStrings)) {
    issues.push('op_bukan');
  }

  const condRe = /\b(?:lain\s+jika|jika|kecuali|siklus\s+selama)\s+([^\n]+?)\s+maka\b/g;
  let cm: RegExpExecArray | null;
  while ((cm = condRe.exec(noCommentsNoStrings)) !== null) {
    const cond = cm[1].trim();
    if (!/(==|!=|<=|>=|<|>)/.test(cond)) {
      issues.push(`single_cond:${cond.slice(0, 40)}`);
      break;
    }
  }

  if (/\bubah\s*\(/.test(noCommentsNoStrings)) {
    issues.push('fn_ubah');
  }

  for (const sm of noComments.matchAll(/"([^"\\]*(?:\\.[^"\\]*)*)"/g)) {
    const str = sm[1];
    const qm = str.match(/\{\d+(?:,\d*)?\}/);
    if (qm) {
      issues.push(`brace_quantifier_in_string:${qm[0]}`);
      break;
    }
  }

  if (/\bekspor\s*\(/.test(noCommentsNoStrings)) {
    for (const nm of noCommentsNoStrings.matchAll(/\b(\d+(?:\.\d+)?)\b/g)) {
      const val = Number(nm[1]);
      if (Number.isFinite(val) && val >= 1_000_000) {
        issues.push(`large_num_with_ekspor:${nm[1]}`);
        break;
      }
    }
  }

  if (/\buntuk\s+array\.dinamis\b/.test(noCommentsNoStrings) && /\bku\s*\(/.test(noCommentsNoStrings)) {
    issues.push('ku_with_array_dinamis');
  }

  return issues;
}

function runEnkiAsync(
  code: string,
  extraFiles: ExtraFile[],
  timeoutMs: number
): Promise<{ ok: boolean; exitCode: number | null; signal: string | null; timedOut: boolean; errorSnippet: string }> {
  return new Promise((resolve) => {
    const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'enki-triage-'));
    let settled = false;
    const finish = (res: { ok: boolean; exitCode: number | null; signal: string | null; timedOut: boolean; errorSnippet: string }) => {
      if (settled) return;
      settled = true;
      try {
        fs.rmSync(sandbox, { recursive: true, force: true });
      } catch {
        // ignore cleanup errors
      }
      resolve(res);
    };

    try {
      let hasExplicitAnu = false;
      const writtenFiles = new Set<string>();

      for (const ef of extraFiles) {
        const cleanRel = ef.filename.replace(/^\.?\//, '');
        if (!cleanRel || cleanRel.includes('..')) continue;
        const dest = path.join(sandbox, cleanRel);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, ef.content, 'utf8');
        writtenFiles.add(cleanRel);
        if (cleanRel === '.anu') hasExplicitAnu = true;
      }

      if (/\bbutuh\s+\.anu\b/.test(code) && !hasExplicitAnu) {
        const keys = new Set<string>([
          'NAMA_SISTEM',
          'TOKEN_API',
          'GARAM_SANDI',
          'KUNCI_MUTLAK',
          'KUNCI_ARSIP',
          'UNUL_ARCHIVE_KEY',
          'REG_SALT',
          'AUTH_SALT',
          'HF_TOKEN',
          'LEDGER_KEY',
          'API_KEY',
          'SECRET_KEY',
          'DB_KEY',
        ]);
        for (const km of code.matchAll(/(?:tarik_rahasia|tarik_anu|secret)\s*\(\s*"([A-Za-z0-9_]+)"\s*\)/g)) {
          keys.add(km[1]);
        }
        const anuLines = Array.from(keys).map((k) => `${k} = "enki_val_${k.toLowerCase()}"`);
        fs.writeFileSync(path.join(sandbox, '.anu'), anuLines.join('\n') + '\n', 'utf8');
      }

      const cleanCode = stripCommentsOnly(code);
      const createdByScript = new Set<string>();
      for (const m of cleanCode.matchAll(/\b(?:tulis|tulis_biner)\s*\(\s*"([^"]+)"/g)) {
        createdByScript.add(m[1]);
      }
      for (const m of cleanCode.matchAll(/\bekspor\s*\([^,]+,\s*"([^"]+)"/g)) {
        createdByScript.add(m[1]);
      }
      for (const m of cleanCode.matchAll(/\benkripsi_berkas\s*\([^,]+,[^,]+,\s*"([^"]+)"/g)) {
        createdByScript.add(m[1]);
        if (!m[1].includes('.')) createdByScript.add(m[1] + '.choe');
      }

      const seedIfNeeded = (fname: string, kind: 'bin' | 'csv' | 'txt' | 'imah_list' | 'imah_obj') => {
        const cleanRel = fname.replace(/^\.?\//, '');
        if (!cleanRel || cleanRel.includes('..') || path.isAbsolute(cleanRel)) return;
        if (writtenFiles.has(cleanRel) || createdByScript.has(cleanRel)) return;
        const dest = path.join(sandbox, cleanRel);
        if (fs.existsSync(dest)) return;
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        if (kind === 'bin') fs.writeFileSync(dest, SAMPLE_BIN);
        else if (kind === 'csv') fs.writeFileSync(dest, 'id,nama,nilai\n1,enki,100\n2,unul,200\n');
        else if (kind === 'imah_list') fs.writeFileSync(dest, SAMPLE_LIST_IMAH);
        else if (kind === 'imah_obj') fs.writeFileSync(dest, SAMPLE_OBJ_IMAH);
        else fs.writeFileSync(dest, 'LOG ENKI OK\nBARIS 2\n');
      };

      for (const m of cleanCode.matchAll(/\bbaca_biner\s*\(\s*"([^"]+)"/g)) seedIfNeeded(m[1], 'bin');
      for (const m of cleanCode.matchAll(/\bbaca\s*\(\s*"([^"]+)"/g)) seedIfNeeded(m[1], m[1].endsWith('.csv') ? 'csv' : 'txt');
      for (const m of cleanCode.matchAll(/\benkripsi_berkas\s*\(\s*"([^"]+)"/g)) {
        if (!m[1].endsWith('.choe')) seedIfNeeded(m[1], m[1].endsWith('.csv') ? 'csv' : m[1].endsWith('.imah') ? 'imah_obj' : 'txt');
      }
      for (const m of cleanCode.matchAll(/\bcari_imah\s*\(\s*"([^"]+)"/g)) seedIfNeeded(m[1], 'imah_list');
      for (const m of cleanCode.matchAll(/\bimpor\s*\(\s*"([^"]+)"/g)) seedIfNeeded(m[1], 'imah_obj');

      for (const [stdName, stdContent] of [
        ['gaya.snul', SAMPLE_SNUL],
        ['login.otim', SAMPLE_OTIM],
        ['gui.unll', 'ciptakan fungsi buat_tombol(label) maka\n    ketik("Tombol: " + label)\n    pulang label\nputus\n'],
        ['matematika.unll', 'ciptakan fungsi tambah_cepat(a, b) maka\n    pulang a + b\nputus\n'],
      ] as const) {
        if (!writtenFiles.has(stdName) && !fs.existsSync(path.join(sandbox, stdName))) {
          fs.writeFileSync(path.join(sandbox, stdName), stdContent, 'utf8');
        }
      }

      fs.writeFileSync(path.join(sandbox, 'main.unul'), code, 'utf8');

      const child = spawn(ENKI_BIN, ['ayo', 'main.unul'], {
        cwd: sandbox,
        detached: true,
        stdio: ['pipe', 'pipe', 'pipe'],
      });

      let stdout = '';
      let stderr = '';

      child.stdout.on('data', (chunk) => {
        if (stdout.length < 4000) stdout += chunk.toString('utf8');
      });
      child.stderr.on('data', (chunk) => {
        if (stderr.length < 4000) stderr += chunk.toString('utf8');
      });

      child.stdin.on('error', () => {});
      child.stdin.write('admin\nrahasia123\n1\n2\n3\n0\nkeluar\nexit\nq\n');
      child.stdin.end();

      const timer = setTimeout(() => {
        try {
          if (child.pid) process.kill(-child.pid, 'SIGKILL');
        } catch {
          try {
            child.kill('SIGKILL');
          } catch {
            // ignore
          }
        }
        child.stdout.destroy();
        child.stderr.destroy();
        finish({ ok: false, exitCode: null, signal: 'SIGKILL', timedOut: true, errorSnippet: `TIMEOUT (${timeoutMs}ms)` });
      }, timeoutMs);

      child.on('exit', (exitCode, signal) => {
        clearTimeout(timer);
        // Give stdout/stderr tiny 15ms flush window before settling
        setTimeout(() => {
          const crashed = exitCode !== 0 || /KERNEL PANIC|Segmentation fault/i.test(stdout + stderr);
          let errorSnippet = '';
          if (crashed) {
            const combined = (stderr + '\n' + stdout).trim();
            const kiamatLine = combined
              .split('\n')
              .find((l) => /KIAMAT|KERNEL PANIC|GAGAL|ERROR|Segmentation/i.test(l));
            errorSnippet = (kiamatLine || combined.slice(-220)).trim().slice(0, 220);
          }
          finish({ ok: !crashed, exitCode, signal, timedOut: false, errorSnippet });
        }, 15);
      });

      child.on('error', (err) => {
        clearTimeout(timer);
        finish({ ok: false, exitCode: -1, signal: null, timedOut: false, errorSnippet: String(err) });
      });
    } catch (err) {
      finish({ ok: false, exitCode: -1, signal: null, timedOut: false, errorSnippet: String(err) });
    }
  });
}

interface RowTriageResult {
  id: string;
  version: string;
  file: string;
  category: string;
  lang: string;
  hasCode: boolean;
  enkiPassed: boolean | null;
  enkiError?: string;
  defects: {
    directAnuAccess: string[];
    variadicKoKu: string[];
    codeBlockMismatch: boolean;
    indonesianLeak: string[];
    safeUnulViolations: string[];
  };
  hasAnyIssue: boolean;
}

async function runPool<T, R>(items: T[], concurrency: number, fn: (item: T, idx: number) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIdx = 0;
  let completed = 0;
  async function worker() {
    while (true) {
      const idx = nextIdx++;
      if (idx >= items.length) break;
      results[idx] = await fn(items[idx], idx);
      completed++;
      if (completed % 600 === 0 || completed === items.length) {
        console.log(`Progress: ${completed}/${items.length}`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return results;
}

async function main() {
  const startTime = Date.now();
  const args = process.argv.slice(2);
  const versionArg = args.find((a) => a.startsWith('--version='))?.split('=')[1]?.trim();
  const dumpIssues = args.includes('--dump');
  const activeSourceFiles = versionArg
    ? SOURCE_FILES.filter((sf) => sf.version === versionArg)
    : SOURCE_FILES;

  const flatTasks: Array<{ version: string; file: string; entry: DatasetEntry }> = [];
  for (const sf of activeSourceFiles) {
    for (const entry of sf.entries) {
      flatTasks.push({ version: sf.version, file: sf.file, entry });
    }
  }

  console.log(
    `Starting triage of ${flatTasks.length} rows across ${activeSourceFiles.length} files (${versionArg ?? 'v1-v12'})...`
  );

  const rowResults = await runPool(flatTasks, 6, async ({ version, file, entry }) => {
    const lang = detectDatasetEntryLanguage(entry);
    const hasCode = Boolean(entry.unulCode && entry.unulCode.trim().length > 0);
    const extraFiles = extractExtraFiles(entry.assistantResponse);

    let enkiPassed: boolean | null = null;
    let enkiError: string | undefined;

    if (hasCode) {
      const code = entry.unulCode!;
      const needsLonger = /\bjeda\s*\(\s*(?:"[2-9]s"|[2-9]\d{3})\s*\)/.test(code);
      const run = await runEnkiAsync(code, extraFiles, needsLonger ? 4500 : 1500);
      enkiPassed = run.ok;
      if (!run.ok) enkiError = run.errorSnippet;
    }

    const codeBlockMismatch = hasCode
      ? !extractUnulBlocks(entry.assistantResponse).some((b) => b === entry.unulCode!.trim())
      : false;
    const directAnuAccess = hasCode ? detectDirectAnuAccess(entry.unulCode!, extraFiles, enkiError) : [];
    const variadicKoKu = hasCode ? detectVariadicKoKu(entry.unulCode!) : [];
    const indonesianLeak = detectIndonesianLeakInNonId(entry, lang);
    const safeUnulViolations = hasCode ? detectSafeUnulViolations(entry.unulCode!) : [];

    const hasAnyIssue =
      enkiPassed === false ||
      directAnuAccess.length > 0 ||
      variadicKoKu.length > 0 ||
      codeBlockMismatch ||
      indonesianLeak.length > 0 ||
      safeUnulViolations.length > 0;

    return {
      id: entry.id,
      version,
      file,
      category: entry.category,
      lang,
      hasCode,
      enkiPassed,
      enkiError,
      defects: {
        directAnuAccess,
        variadicKoKu,
        codeBlockMismatch,
        indonesianLeak,
        safeUnulViolations,
      },
      hasAnyIssue,
    } satisfies RowTriageResult;
  });

  fs.rmSync(BASE_FIXTURES_DIR, { recursive: true, force: true });

  const byFileMap = new Map<string, RowTriageResult[]>();
  for (const sf of activeSourceFiles) byFileMap.set(sf.file, []);
  for (const r of rowResults) byFileMap.get(r.file)!.push(r);

  const fileReports = activeSourceFiles.map((sf) => {
    const rows = byFileMap.get(sf.file)!;
    const executableRows = rows.filter((r) => r.hasCode);
    const enkiPassed = executableRows.filter((r) => r.enkiPassed === true).length;
    const enkiFailed = executableRows.filter((r) => r.enkiPassed === false).length;
    const directAnuCount = rows.filter((r) => r.defects.directAnuAccess.length > 0).length;
    const variadicKoKuCount = rows.filter((r) => r.defects.variadicKoKu.length > 0).length;
    const codeBlockMismatchCount = rows.filter((r) => r.defects.codeBlockMismatch).length;
    const indonesianLeakCount = rows.filter((r) => r.defects.indonesianLeak.length > 0).length;
    const safeUnulViolationCount = rows.filter((r) => r.defects.safeUnulViolations.length > 0).length;

    const safeSubCounts: Record<string, number> = {
      op_bukan: 0,
      single_cond: 0,
      fn_ubah: 0,
      brace_quantifier_in_string: 0,
      large_num_with_ekspor: 0,
      ku_with_array_dinamis: 0,
    };
    for (const r of rows) {
      for (const v of r.defects.safeUnulViolations) {
        const key = v.split(':')[0];
        if (key in safeSubCounts) safeSubCounts[key]++;
      }
    }

    const problematicRows = rows.filter((r) => r.hasAnyIssue);
    const sortedProblems = [...problematicRows].sort((a, b) => Number(b.enkiPassed === false) - Number(a.enkiPassed === false));
    const sampleProblemIds = sortedProblems.slice(0, 3).map((r) => {
      const tags: string[] = [];
      if (r.enkiPassed === false) tags.push(`enki_fail(${r.enkiError?.slice(0, 90) ?? 'err'})`);
      if (r.defects.directAnuAccess.length) tags.push(`anu(${r.defects.directAnuAccess.join(',')})`);
      if (r.defects.variadicKoKu.length) tags.push(`ko_ku(${r.defects.variadicKoKu.join(',')})`);
      if (r.defects.codeBlockMismatch) tags.push('code_mismatch');
      if (r.defects.indonesianLeak.length) tags.push(`id_leak(${r.defects.indonesianLeak.join(',')})`);
      if (r.defects.safeUnulViolations.length) tags.push(`safe_unul(${r.defects.safeUnulViolations.join(',')})`);
      return { id: r.id, lang: r.lang, category: r.category, issues: tags };
    });

    return {
      version: sf.version,
      file: sf.file,
      ...(sf.isHelper ? { isHelper: true, helperNote: sf.helperNote } : {}),
      totalRows: rows.length,
      executableRows: executableRows.length,
      conceptualQaRows: rows.length - executableRows.length,
      enkiPassed,
      enkiFailed,
      totalProblematicRows: problematicRows.length,
      defects: {
        directAnuAccess: directAnuCount,
        variadicKoKu: variadicKoKuCount,
        codeBlockMismatch: codeBlockMismatchCount,
        indonesianLeakInNonId: indonesianLeakCount,
        safeUnulViolations: safeUnulViolationCount,
        safeUnulBreakdown: safeSubCounts,
      },
      sampleProblemIds,
    };
  });

  const versionOrder = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12'];
  const versionReports = versionOrder.map((v) => {
    const fList = fileReports.filter((f) => f.version === v);
    return {
      version: v,
      fileCount: fList.length,
      files: fList.map((f) => f.file),
      totalRows: fList.reduce((s, f) => s + f.totalRows, 0),
      executableRows: fList.reduce((s, f) => s + f.executableRows, 0),
      enkiPassed: fList.reduce((s, f) => s + f.enkiPassed, 0),
      enkiFailed: fList.reduce((s, f) => s + f.enkiFailed, 0),
      totalProblematicRows: fList.reduce((s, f) => s + f.totalProblematicRows, 0),
      defects: {
        directAnuAccess: fList.reduce((s, f) => s + f.defects.directAnuAccess, 0),
        variadicKoKu: fList.reduce((s, f) => s + f.defects.variadicKoKu, 0),
        codeBlockMismatch: fList.reduce((s, f) => s + f.defects.codeBlockMismatch, 0),
        indonesianLeakInNonId: fList.reduce((s, f) => s + f.defects.indonesianLeakInNonId, 0),
        safeUnulViolations: fList.reduce((s, f) => s + f.defects.safeUnulViolations, 0),
      },
    };
  });

  const summary = {
    generatedAt: new Date().toISOString(),
    durationSeconds: Number(((Date.now() - startTime) / 1000).toFixed(2)),
    enkiBinary: 'Native Enki Engine C (github.com/wisatamasalalu/unul)',
    totalSourceFiles: SOURCE_FILES.length,
    totalRowsScanned: rowResults.length,
    totalExecutableRows: rowResults.filter((r) => r.hasCode).length,
    totalConceptualQaRows: rowResults.filter((r) => !r.hasCode).length,
    totalEnkiPassed: rowResults.filter((r) => r.enkiPassed === true).length,
    totalEnkiFailed: rowResults.filter((r) => r.enkiPassed === false).length,
    totalProblematicRows: rowResults.filter((r) => r.hasAnyIssue).length,
    totalCleanRows: rowResults.filter((r) => !r.hasAnyIssue).length,
    defects: {
      directAnuAccess: rowResults.filter((r) => r.defects.directAnuAccess.length > 0).length,
      variadicKoKu: rowResults.filter((r) => r.defects.variadicKoKu.length > 0).length,
      codeBlockMismatch: rowResults.filter((r) => r.defects.codeBlockMismatch).length,
      indonesianLeakInNonId: rowResults.filter((r) => r.defects.indonesianLeak.length > 0).length,
      safeUnulViolations: rowResults.filter((r) => r.defects.safeUnulViolations.length > 0).length,
    },
  };

  const report = {
    summary,
    byVersion: versionReports,
    byFile: [...fileReports].sort(
      (a, b) => b.totalProblematicRows - a.totalProblematicRows || b.enkiFailed - a.enkiFailed || a.file.localeCompare(b.file)
    ),
  };

  const reportPath = path.join(process.cwd(), 'scripts', 'triage-report.json');
  if (!versionArg) {
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
  }

  console.log('\n=== TRIAGE SUMMARY ===');
  console.log(JSON.stringify(summary, null, 2));
  console.log('\n=== BY FILE (SORTED BY PROBLEM COUNT) ===');
  for (const f of report.byFile) {
    const samples = f.sampleProblemIds.map((s) => s.id).join(', ');
    console.log(
      `${f.version.padEnd(4)} | ${f.file.padEnd(42)} | rows=${String(f.totalRows).padStart(3)} | pass=${String(f.enkiPassed).padStart(3)} | fail=${String(f.enkiFailed).padStart(3)} | prob=${String(f.totalProblematicRows).padStart(3)} | anu=${String(f.defects.directAnuAccess).padStart(2)} koku=${String(f.defects.variadicKoKu).padStart(3)} mis=${String(f.defects.codeBlockMismatch).padStart(2)} id=${String(f.defects.indonesianLeakInNonId).padStart(3)} safe=${String(f.defects.safeUnulViolations).padStart(3)} | samples=[${samples}]`
    );
  }
  if (dumpIssues) {
    console.log('\n=== DETAILED ISSUES DUMP ===');
    for (const r of rowResults.filter((x) => x.hasAnyIssue)) {
      const tags: string[] = [];
      if (r.enkiPassed === false) tags.push(`ENKI_FAIL:${r.enkiError}`);
      if (r.defects.directAnuAccess.length) tags.push(`ANU:${r.defects.directAnuAccess.join(',')}`);
      if (r.defects.variadicKoKu.length) tags.push(`KOKU:${r.defects.variadicKoKu.join(',')}`);
      if (r.defects.codeBlockMismatch) tags.push('MISMATCH');
      if (r.defects.indonesianLeak.length) tags.push(`ID_LEAK:${r.defects.indonesianLeak.join(',')}`);
      if (r.defects.safeUnulViolations.length) tags.push(`SAFE:${r.defects.safeUnulViolations.join(',')}`);
      console.log(`${r.id} [${r.file}][${r.lang}][${r.category}] => ${tags.join(' | ')}`);
    }
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
