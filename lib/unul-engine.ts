export interface KiamatDiagnostic {
  severity: 'KIAMAT SINTAKSIS' | 'KIAMAT SISTEM';
  file: string;
  line: number;
  column: number;
  message: string;
  hint: string;
  diaryEntry: string;
}

export interface UnulRunResult {
  success: boolean;
  output: string[];
  diagnostics: KiamatDiagnostic[];
  variables: Record<string, { value: string; immutable: boolean; type: string }>;
  pragmas: string[];
  shieldedByTabu: boolean;
}

export interface UnulSample {
  id: string;
  title: string;
  category: 'valid' | 'broken';
  summary: string;
  code: string;
}

export const UNUL_SANDBOX_SAMPLES: UnulSample[] = [
  {
    id: 'pipa-dasar',
    title: 'Pipa Aliran & Takdir',
    category: 'valid',
    summary: 'Deklarasi variabel lunak/keras dan pemrosesan teks berantai dengan operator pipa (|>).',
    code: `datang
^^ Contoh program valid UNUL dengan Pipa Aliran
takdir.hard SEMESTA = "Enki Engine"
takdir.soft pesan = "halo dunia unul"

ketik("Selamat datang di " + SEMESTA)
pesan |> huruf_besar() |> ketik()
pesan |> udang() |> ketik()
ketik("Hex 255 = " + ke_hex(255))
pergi`,
  },
  {
    id: 'sowan-ditolak',
    title: 'Salah: Sowan .unul',
    category: 'broken',
    summary: 'Memicu Peringatan Dimensi saat mencoba memuat file .unul memakai perintah sowan.',
    code: `datang
^^ Sengaja salah: sowan hanya mengizinkan pustaka .unll
sowan "pustaka.unul"
ketik("Baris ini tidak akan tercapai")
pergi`,
  },
  {
    id: 'bagi-nol',
    title: 'Salah: Bagi Nol (Hukum Enlil)',
    category: 'broken',
    summary: 'Memicu Kehancuran Dimensi saat membagi angka dengan nol tanpa perisai coba/tabu.',
    code: `datang
takdir.soft energi = 100
takdir.soft pembagi = 0
ketik("Menghitung rasio dimensi...")
ketik(energi / pembagi)
pergi`,
  },
  {
    id: 'tabu-perisai',
    title: 'Perisai Hukum Tabu',
    category: 'valid',
    summary: 'Menangkap Kiamat pembagian nol dengan aman menggunakan blok coba ... tabu ... pasrah.',
    code: `datang
ketik("=== MENGUJI PERISAI HUKUM TABU ===")
coba
    ketik("Memasuki zona berbahaya...")
    ketik(10 / 0)
    ketik("Ini tidak akan pernah tercetak!")
tabu
    ketik("Perisai Tabu aktif! OS berhasil diselamatkan dari kiamat.")
    ketik("Sistem dapat melanjutkan operasi dengan aman.")
pasrah
ketik("Program selesai dengan selamat!")
pergi`,
  },
  {
    id: 'takdir-dilanggar',
    title: 'Salah: Ubah takdir.hard',
    category: 'broken',
    summary: 'Memicu Hukum Takdir Dilanggar saat mencoba mengubah konstanta abadi takdir.hard.',
    code: `datang
takdir.hard KUNCI_MUTLAK = "ORVONTON-77"
ketik("Kunci awal: " + KUNCI_MUTLAK)
^^ Sengaja salah: mencoba mutasi takdir.hard
KUNCI_MUTLAK = "RETAS"
pergi`,
  },
  {
    id: 'typo-variabel',
    title: 'Salah: Typo Variabel (Fuzzy Hint)',
    category: 'broken',
    summary: 'Mesin Enki mendeteksi salah ketik nama variabel dan menyarankan nama terdekat.',
    code: `datang
takdir.soft pengguna_utama = "Arsitek Enki"
^^ Sengaja typo: penguna_utama (kurang satu huruf 'g')
ketik(penguna_utama)
pergi`,
  },
  {
    id: 'array-tertidur',
    title: 'Salah: Sihir Array Tertidur',
    category: 'broken',
    summary: 'Memanggil ko(objek) tanpa mengaktifkan pragma "untuk array.dinamis".',
    code: `datang
^^ Lupa menambahkan: untuk array.dinamis
takdir.soft pilihan = { "a": "Batu", "b": "Kertas", "c": "Gunting" }
takdir.soft daftar = ko(pilihan)
ketik(daftar)
pergi`,
  },
  {
    id: 'lupa-putus',
    title: 'Salah: Blok Tanpa putus',
    category: 'broken',
    summary: 'Memicu Kiamat Parser saat blok jika ... maka tidak ditutup dengan kata kunci putus.',
    code: `datang
takdir.soft level = 9
jika level > 5 maka
    ketik("Akses Arsitek diterima")
^^ Lupa menulis kata kunci 'putus' di akhir blok
pergi`,
  },
  {
    id: 'flappy-fisika',
    title: 'Game: Fisika Flappy & Papan',
    category: 'valid',
    summary: 'Simulasi satu tick fisika gravitasi Flappy Kotak Sakti dan alokasi papan Tic-Tac-Toe dinamis.',
    code: `datang
untuk array.dinamis
^^ Fisika gravitasi & lompatan dari example/mini-games/flappy.unul
takdir.soft burung_y = 10
takdir.soft kecepatan_y = -3
takdir.soft pipa_x = 40
takdir.soft skor = 0

^^ Simulasi 1 frame gravitasi & pipa berjalan
kecepatan_y = kecepatan_y + 1
burung_y = burung_y + kecepatan_y
pipa_x = pipa_x - 3
skor = skor + 10

takdir.soft papan = ["X", "O", "-"]
ketik("Posisi burung Y = " + burung_y)
ketik("Posisi pipa X   = " + pipa_x)
ketik("Skor saat ini   = " + skor)
ketik("Papan aktif     = " + papan)
pergi`,
  },
];

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function findTypoSuggestion(target: string, knownNames: string[]): string | null {
  let best: string | null = null;
  let minDistance = 3; // Matches enki_interpreter.c cari_saran_typo threshold (<= 2)
  for (const name of knownNames) {
    const dist = levenshteinDistance(target, name);
    if (dist > 0 && dist < minDistance) {
      minDistance = dist;
      best = name;
    }
  }
  return best;
}

function buildDiaryEntry(
  file: string,
  line: number,
  column: number,
  severity: 'KIAMAT SINTAKSIS' | 'KIAMAT SISTEM',
  message: string,
  hint: string,
  timestamp = 1775371540
): string {
  return [
    `=== [WAKTU KIAMAT: ${timestamp}] ===`,
    `[${file}: Baris ${line}:${column}] ${severity}: ${message}`,
    `   Saran: ${hint}`,
    `====================================`,
  ].join('\n');
}

function stripComment(rawLine: string): string {
  let inQuotes = false;
  let quoteChar = '';
  for (let i = 0; i < rawLine.length; i++) {
    const ch = rawLine[i];
    if ((ch === '"' || ch === "'") && rawLine[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (ch === quoteChar) {
        inQuotes = false;
      }
    }
    if (!inQuotes && ch === '^' && rawLine[i + 1] === '^') {
      return rawLine.slice(0, i).trim();
    }
  }
  return rawLine.trim();
}

function splitTopLevel(expr: string, separator: string): string[] {
  const parts: string[] = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  let depth = 0;

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if ((ch === '"' || ch === "'") && expr[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (ch === quoteChar) {
        inQuotes = false;
      }
    }
    if (!inQuotes) {
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      if (ch === ')' || ch === ']' || ch === '}') depth--;
      if (depth === 0 && expr.slice(i, i + separator.length) === separator) {
        parts.push(current.trim());
        current = '';
        i += separator.length - 1;
        continue;
      }
    }
    current += ch;
  }
  if (current.trim().length > 0) parts.push(current.trim());
  return parts;
}

export function runUnulSnippet(source: string, fileName = 'main.unul'): UnulRunResult {
  const lines = source.split('\n');
  const output: string[] = [];
  const diagnostics: KiamatDiagnostic[] = [];
  const variables: Record<string, { value: string; immutable: boolean; type: string }> = {};
  const pragmas: string[] = [];
  let shieldedByTabu = false;

  const pushError = (
    line: number,
    column: number,
    message: string,
    hint: string,
    severity: 'KIAMAT SINTAKSIS' | 'KIAMAT SISTEM' = 'KIAMAT SINTAKSIS'
  ) => {
    diagnostics.push({
      severity,
      file: fileName,
      line,
      column,
      message,
      hint,
      diaryEntry: buildDiaryEntry(fileName, line, column, severity, message, hint),
    });
  };

  // Phase 1: Structural block validation (matching enki_parser.c)
  const openBlocks: { keyword: string; line: number }[] = [];
  let hasCoba = false;
  let hasTabuOrTebus = false;
  let cobaLine = 0;

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNum = idx + 1;
    const line = stripComment(lines[idx]);
    if (!line) continue;
    if (line === 'pergi') break;

    if (/^(jika|siklus|effort|jadwal|ciptakan\s+fungsi|cocokkan)\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        const kw = line.split(/\s+/)[0];
        pushError(
          lineNum,
          1,
          `Struktur '${kw}' kehilangan gerbang 'maka'!`,
          `Blok perintah '${kw}' WAJIB dibuka dengan kata kunci 'maka' dan ditutup dengan 'putus'.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      // Support single-line blocks such as: effort 32 kali maka sp = sp + " " putus
      if (!/\bputus\s*$/.test(line)) {
        openBlocks.push({ keyword: line.split(/\s+/)[0], line: lineNum });
      }
    } else if (/^kasus\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        pushError(
          lineNum,
          1,
          "Struktur cocokkan cacat!",
          "Harap gunakan 'kasus [nilai] maka', 'lain maka', dan akhiri setiap blok dengan 'putus'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (!/\bputus\s*$/.test(line)) {
        openBlocks.push({ keyword: 'kasus', line: lineNum });
      }
    } else if (/^utas\s+maka\b/.test(line)) {
      pushError(
        lineNum,
        1,
        "Sihir utas cacat!",
        "Sihir 'utas' di Enki C hanya menerima pemanggilan fungsi (contoh: 'utas pekerja()'), bukan blok 'utas maka ... putus'."
      );
      return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
    } else if (/^kecuali\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        pushError(
          lineNum,
          1,
          "Pelanggaran Tata Bahasa Blok 'kecuali'!",
          "Kata 'kecuali' (unless) WAJIB diikuti oleh kata 'maka' dan ditutup 'putus'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      // Di Enki C (enki_parser.c:838), 'kecuali' adalah blok unless mandiri, bukan else-if (gunakan 'lain jika').
      if (!/\bputus\s*$/.test(line)) {
        openBlocks.push({ keyword: 'kecuali', line: lineNum });
      }
    } else if (/^lain\s+jika\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        pushError(
          lineNum,
          1,
          "Struktur percabangan kehilangan gerbang 'maka'!",
          "Cabang 'lain jika' WAJIB diikuti kata kunci 'maka'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
    } else if (/^lain\b/.test(line)) {
      if (!/\bmaka\b/.test(line)) {
        pushError(
          lineNum,
          1,
          "Pelanggaran Tata Bahasa Blok!",
          "Kata 'lain' sebagai pembuka blok perintah WAJIB diikuti oleh kata 'maka'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      // Di Enki C (enki_parser.c:677), blok 'lain maka' di dalam 'cocokkan' wajib ditutup 'putus' sendiri sebelum 'putus' penutup cocokkan.
      const topBlock = openBlocks[openBlocks.length - 1];
      if (topBlock && topBlock.keyword === 'cocokkan' && !/\bputus\s*$/.test(line)) {
        openBlocks.push({ keyword: 'lain', line: lineNum });
      }
    } else if (line === 'putus') {
      if (openBlocks.length > 0) {
        openBlocks.pop();
      }
    } else if (/^coba\b/.test(line)) {
      if (!/\bpasrah\s*$/.test(line)) {
        hasCoba = true;
        hasTabuOrTebus = /\b(tabu|tebus)\b/.test(line);
        cobaLine = lineNum;
      }
    } else if (/^(?:tabu(?:\s+[\s\S]+)?|tebus(?:\s+maka)?)$/.test(line)) {
      if (!hasCoba) {
        pushError(
          lineNum,
          1,
          "Kata kunci Hukum Tabu ditemukan berdiri sendiri!",
          "Gunakan 'tabu' atau 'tebus' hanya di dalam blok 'coba ... pasrah'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (/^tabu\s+(?!melanggar\b|maka\b)[a-zA-Z_]/.test(line)) {
        pushError(
          lineNum,
          1,
          "Sintaksis 'tabu' tanpa kata kunci 'melanggar'!",
          "Untuk menangkap variabel galat di Enki C, gunakan format 'tabu melanggar <nama_var> maka'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      hasTabuOrTebus = true;
    } else if (line === 'pasrah') {
      if (hasCoba && !hasTabuOrTebus) {
        pushError(
          cobaLine,
          1,
          "Blok 'coba' tidak berguna karena tidak memiliki 'tabu' ataupun 'tebus'!",
          "Tambahkan blok 'tabu' untuk menangkap Kiamat, lalu akhiri dengan 'pasrah'."
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      hasCoba = false;
    }
  }

  if (hasCoba) {
    pushError(
      cobaLine,
      1,
      "Hukum Tabu kehilangan ujung ('pasrah')!",
      `Blok 'coba' pada baris ${cobaLine} WAJIB ditutup dengan kata kunci 'pasrah' sebelum 'pergi'.`
    );
    return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
  }

  if (openBlocks.length > 0) {
    const unclosed = openBlocks[openBlocks.length - 1];
    pushError(
      unclosed.line,
      1,
      `Hukum Karma kehilangan ujung ('putus')!`,
      `Blok '${unclosed.keyword}' yang dibuka pada baris ${unclosed.line} WAJIB diakhiri dengan kata kunci 'putus'.`
    );
    return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
  }

  // Known native C runtime functions (from github.com/wisatamasalalu/unul)
  const NATIVE_BUILTINS = new Set([
    'dengar',
    'tanya',
    'bisik',
    'evaluasi',
    'ke_oktal',
    'ke_angka',
    'ke_desimal',
    'bulatkan',
    'ke_ascii',
    'dari_ascii',
    'ganti_teks',
    'pecah_teks',
    'cocok',
    'ambil_array',
    'tambah_array',
    'hash',
    'enkripsi',
    'dekripsi',
    'enkripsi_berkas',
    'dekripsi_berkas',
    'tarik_anu',
    'secret',
    'baca',
    'tulis',
    'baca_biner',
    'tulis_biner',
    'panjang_biner',
    'potong_biner',
    'gabung_biner',
    'ke_base64',
    'dari_base64',
    'ekspor',
    'impor',
    'tanam_imah',
    'tarik_imah',
    'cari_imah',
    'ambil',
    'setor',
    'ubah',
    'jalankan',
    'eksekusi',
    'waktu',
    'waktu_sekarang',
    'acak',
    'muat_otim',
    'muat_snul',
    'tampilkan_gui',
    'tampilkan_tui',
    'retas_memori_dom',
    'layar_alternatif_buka',
    'layar_alternatif_tutup',
    'layar_bersih',
    'layar_kursor',
    'layar_piksel',
    'layar_cetak',
    'layar_baca_tombol',
    'ke_karakter',
    'ke_biner',
    'ke_hex',
    'cari',
    'panjang',
    'buka_portal',
    'lempar',
    'tangkap',
    'jeda',
    'debug',
  ]);
  const definedFunctions = new Set<string>();

  // Expression evaluator helper
  const evalExpr = (
    raw: string,
    lineNum: number,
    inCoba: boolean
  ): { val: string; type: string; tripped?: boolean } => {
    const expr = raw.trim();

    if (expr === 'hampa' || expr === 'kosong' || expr === 'NULL') {
      return { val: 'hampa', type: 'ENKI_KOSONG' };
    }

    // Object or array literal
    if (
      (expr.startsWith('{') && expr.endsWith('}')) ||
      (expr.startsWith('[') && expr.endsWith(']'))
    ) {
      return { val: expr, type: 'ENKI_OBJEK' };
    }

    // Ternary expression: jika cond maka a lain b
    const ternaryMatch = expr.match(/^jika\s+([\s\S]+?)\s+maka\s+([\s\S]+?)\s+lain\s+([\s\S]+)$/);
    if (ternaryMatch) {
      return evalExpr(ternaryMatch[2], lineNum, inCoba);
    }

    // String literal
    if (
      (expr.startsWith('"') && expr.endsWith('"') && splitTopLevel(expr, '+').length === 1) ||
      (expr.startsWith("'") && expr.endsWith("'") && splitTopLevel(expr, '+').length === 1)
    ) {
      return { val: expr.slice(1, -1).replace(/\\n/g, '\n'), type: 'ENKI_TEKS' };
    }

    // Number literal
    if (/^-?\d+(\.\d+)?$/.test(expr)) {
      return { val: expr, type: 'ENKI_ANGKA' };
    }

    // Built-in or user-defined function calls
    const fnMatch = expr.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\(([\s\S]*)\)$/);
    if (fnMatch) {
      const fnName = fnMatch[1];
      const argsRaw = fnMatch[2].trim();
      const args = argsRaw ? splitTopLevel(argsRaw, ',') : [];

      if (fnName === 'ko') {
        if (!pragmas.includes('untuk array.dinamis')) {
          if (inCoba) return { val: '', type: 'ENKI_KOSONG', tripped: true };
          pushError(
            lineNum,
            1,
            'Sihir Array Tertidur!',
            "Fungsi array dinamis ko() membutuhkan pragma 'untuk array.dinamis' di bagian atas kitab."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const evaluated = args.map((a) => evalExpr(a, lineNum, inCoba).val);
        return { val: `[${evaluated.map((v) => `"${v}"`).join(', ')}]`, type: 'ENKI_ARRAY' };
      }

      if (fnName === 'ku') {
        if (!pragmas.includes('untuk array.statis')) {
          if (inCoba) return { val: '', type: 'ENKI_KOSONG', tripped: true };
          pushError(
            lineNum,
            1,
            'Sihir Array Tertidur!',
            "Fungsi array statis ku() membutuhkan pragma 'untuk array.statis' (Arena 5 MB)."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const evaluated = args.map((a) => evalExpr(a, lineNum, inCoba).val);
        return { val: `[${evaluated.join(', ')}]`, type: 'ENKI_ARRAY' };
      }

      if (fnName === 'tarik_rahasia') {
        if (!pragmas.includes('butuh .anu')) {
          if (inCoba) return { val: '', type: 'ENKI_KOSONG', tripped: true };
          pushError(
            lineNum,
            1,
            'Brankas .anu Terkunci!',
            "Tambahkan pragma 'butuh .anu' di bagian atas skrip sebelum memanggil tarik_rahasia()."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const keyArg = args[0] ? evalExpr(args[0], lineNum, inCoba).val : 'KEY';
        return { val: `<rahasia:${keyArg}>`, type: 'ENKI_TEKS' };
      }

      if (fnName === 'huruf_besar') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Fungsi kehilangan objek sasaran!',
            "Fungsi huruf_besar/kecil membutuhkan teks di dalamnya, atau dialiri data dari pipa '|>'."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba);
        if (inner.tripped) return inner;
        return { val: inner.val.toUpperCase(), type: 'ENKI_TEKS' };
      }

      if (fnName === 'huruf_kecil') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Fungsi kehilangan objek sasaran!',
            "Fungsi huruf_besar/kecil membutuhkan teks di dalamnya, atau dialiri data dari pipa '|>'."
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba);
        if (inner.tripped) return inner;
        return { val: inner.val.toLowerCase(), type: 'ENKI_TEKS' };
      }

      if (fnName === 'udang') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Sihir sandi udang butuh teks!',
            'Contoh: udang("halo") -> "olah"'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba);
        if (inner.tripped) return inner;
        return { val: inner.val.split('').reverse().join(''), type: 'ENKI_TEKS' };
      }

      if (fnName === 'ke_hex') {
        if (args.length === 0) {
          pushError(
            lineNum,
            1,
            'Fungsi ke_hex() butuh angka!',
            'Contoh: ke_hex(255) -> "0xFF"'
          );
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        const inner = evalExpr(args[0], lineNum, inCoba);
        if (inner.tripped) return inner;
        const num = Number(inner.val);
        return { val: '0x' + Math.trunc(num).toString(16).toUpperCase(), type: 'ENKI_TEKS' };
      }

      if (fnName === 'ke_oktal') {
        const inner = evalExpr(args[0] ?? '0', lineNum, inCoba);
        const num = Number(inner.val);
        return { val: '0o' + Math.trunc(num).toString(8), type: 'ENKI_TEKS' };
      }

      if (fnName === 'ke_biner') {
        const inner = evalExpr(args[0] ?? '0', lineNum, inCoba);
        const num = Number(inner.val);
        return { val: '0b' + Math.trunc(num).toString(2), type: 'ENKI_TEKS' };
      }

      if (fnName === 'panjang') {
        const inner = evalExpr(args[0] ?? '""', lineNum, inCoba);
        return { val: String(inner.val.length), type: 'ENKI_ANGKA' };
      }

      if (fnName === 'cocok') {
        const textVal = args[0] ? evalExpr(args[0], lineNum, inCoba).val : '';
        const patVal = args[1] ? evalExpr(args[1], lineNum, inCoba).val : '';
        try {
          return { val: new RegExp(patVal).test(textVal) ? '1' : '0', type: 'ENKI_TEKS' };
        } catch {
          return { val: '0', type: 'ENKI_TEKS' };
        }
      }

      if (fnName === 'ke_ascii') {
        const inner = evalExpr(args[0] ?? '"A"', lineNum, inCoba);
        const code = inner.val.length > 0 ? inner.val.charCodeAt(0) : 0;
        return { val: String(code), type: 'ENKI_ANGKA' };
      }

      if (fnName === 'dari_ascii' || fnName === 'ke_karakter') {
        const inner = evalExpr(args[0] ?? '65', lineNum, inCoba);
        const num = Number(inner.val);
        return { val: String.fromCharCode(Number.isFinite(num) ? Math.trunc(num) : 65), type: 'ENKI_TEKS' };
      }

      if (fnName === 'ke_angka' || fnName === 'ke_desimal') {
        const inner = evalExpr(args[0] ?? '0', lineNum, inCoba);
        const num = Number(inner.val);
        return { val: String(Number.isFinite(num) ? num : 0), type: 'ENKI_ANGKA' };
      }

      if (fnName === 'bulatkan') {
        const inner = evalExpr(args[0] ?? '0', lineNum, inCoba);
        const num = Number(inner.val);
        return { val: String(Number.isFinite(num) ? Math.round(num) : 0), type: 'ENKI_ANGKA' };
      }

      if (fnName === 'waktu' || fnName === 'waktu_sekarang') {
        return { val: '1775371540', type: 'ENKI_ANGKA' };
      }

      if (NATIVE_BUILTINS.has(fnName) || definedFunctions.has(fnName)) {
        return { val: `[${fnName}]`, type: 'ENKI_TEKS' };
      }
    }

    // String concatenation or addition (+)
    const addParts = splitTopLevel(expr, '+');
    if (addParts.length > 1) {
      const evaluated = addParts.map((p) => evalExpr(p, lineNum, inCoba));
      if (evaluated.some((e) => e.tripped)) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      const allNums = evaluated.every((e) => e.type === 'ENKI_ANGKA');
      if (allNums) {
        const sum = evaluated.reduce((acc, item) => acc + Number(item.val), 0);
        return { val: String(sum), type: 'ENKI_ANGKA' };
      }
      return { val: evaluated.map((e) => e.val).join(''), type: 'ENKI_TEKS' };
    }

    // Division (/) -> Hukum Enlil check!
    const divParts = splitTopLevel(expr, '/');
    if (divParts.length === 2) {
      const left = evalExpr(divParts[0], lineNum, inCoba);
      const right = evalExpr(divParts[1], lineNum, inCoba);
      if (left.tripped || right.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      const rNum = Number(right.val);
      if (Math.abs(rNum) < 1e-7) {
        if (inCoba) {
          shieldedByTabu = true;
          return { val: '', type: 'ENKI_KOSONG', tripped: true };
        }
        pushError(
          lineNum,
          1,
          'Kehancuran Dimensi!',
          'Pembagian dengan nol (0) dilarang oleh Hukum Enlil! Gunakan blok coba ... tabu ... pasrah untuk menangkap kiamat.'
        );
        return { val: '', type: 'ENKI_KOSONG', tripped: true };
      }
      return { val: String(Number(left.val) / rNum), type: 'ENKI_ANGKA' };
    }

    // Multiplication (*)
    const mulParts = splitTopLevel(expr, '*');
    if (mulParts.length === 2) {
      const left = evalExpr(mulParts[0], lineNum, inCoba);
      const right = evalExpr(mulParts[1], lineNum, inCoba);
      if (left.tripped || right.tripped) return { val: '', type: 'ENKI_KOSONG', tripped: true };
      return { val: String(Number(left.val) * Number(right.val)), type: 'ENKI_ANGKA' };
    }

    // Variable lookup + fuzzy typo suggestion (cari_saran_typo)
    if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expr)) {
      if (variables[expr]) {
        return { val: variables[expr].value, type: variables[expr].type };
      }
      // Allow ALL_CAPS environment keys injected by `butuh .anu`
      if (pragmas.includes('butuh .anu') && /^[A-Z][A-Z0-9_]{2,}$/.test(expr)) {
        return { val: `<env:${expr}>`, type: 'ENKI_TEKS' };
      }
      if (inCoba) {
        shieldedByTabu = true;
        return { val: '', type: 'ENKI_KOSONG', tripped: true };
      }
      const suggestion = findTypoSuggestion(expr, Object.keys(variables));
      if (suggestion) {
        pushError(
          lineNum,
          1,
          `Variabel '${expr}' tidak ditemukan. Apakah maksud Anda '${suggestion}'?`,
          'Pastikan Anda mengetik nama variabel dengan benar tanpa salah eja.'
        );
      } else {
        pushError(
          lineNum,
          1,
          `Variabel '${expr}' belum diciptakan di realita ini. Coba periksa kembali apakah anda menuliskannya kurang/kelebihan tanda kutip.`,
          '1. Jika Anda bermaksud mencetak teks/kalimat, pastikan Anda mengapitnya dengan tanda kutip ganda (").\n   Contoh: ketik("Halo Dunia")\n2. Jika ini variabel, deklarasikan dahulu dengan takdir.soft atau takdir.hard.'
        );
      }
      return { val: '', type: 'ENKI_KOSONG', tripped: true };
    }

    return { val: expr, type: 'ENKI_TEKS' };
  };

  // Phase 2: Line-by-line execution with coba/tabu/tebus/pasrah & function body skip
  let mode: 'normal' | 'coba' | 'coba_skip' | 'tabu_active' | 'tabu_skip' | 'tebus_active' = 'normal';
  let fnBodyDepth = 0;
  let objBraceDepth = 0;

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNum = idx + 1;
    const line = stripComment(lines[idx]);
    if (!line || line === 'datang') continue;
    if (line === 'pergi') break;

    // Skip multi-line nested object literal continuations using brace depth
    if (objBraceDepth > 0) {
      const opens = (line.match(/\{/g) || []).length;
      const closes = (line.match(/\}/g) || []).length;
      objBraceDepth = Math.max(0, objBraceDepth + opens - closes);
      continue;
    }

    // Track user-defined function bodies so parameter references don't false-trigger undefined variable errors
    const fnDefMatch = line.match(/^ciptakan\s+fungsi\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/);
    if (fnDefMatch) {
      definedFunctions.add(fnDefMatch[1]);
      if (!/\bputus\s*$/.test(line)) {
        fnBodyDepth = 1;
      }
      continue;
    }
    if (fnBodyDepth > 0) {
      if (/^(jika|siklus|effort|jadwal|cocokkan|kasus)\b/.test(line) && !/\bputus\s*$/.test(line)) {
        fnBodyDepth++;
      } else if (line === 'putus') {
        fnBodyDepth--;
      }
      continue;
    }

    if (/^coba(?:\s+maka)?$/.test(line)) {
      mode = 'coba';
      continue;
    }
    if (/^tabu(?:\s+[\s\S]+)?$/.test(line)) {
      const catchVarMatch = line.match(/^tabu\s+melanggar\s+([a-zA-Z_][a-zA-Z0-9_]*)\b/);
      if (catchVarMatch) {
        variables[catchVarMatch[1]] = {
          value: '<kiamat>',
          immutable: false,
          type: 'ENKI_TEKS',
        };
      }
      mode = mode === 'coba_skip' ? 'tabu_active' : 'tabu_skip';
      continue;
    }
    if (/^tebus(?:\s+maka)?$/.test(line)) {
      mode = 'tebus_active';
      continue;
    }
    if (line === 'pasrah') {
      mode = 'normal';
      continue;
    }

    if (mode === 'coba_skip' || mode === 'tabu_skip') continue;

    // Pragmas
    if (
      line === 'untuk array.dinamis' ||
      line === 'untuk array.statis' ||
      line === 'butuh .anu'
    ) {
      if (!pragmas.includes(line)) pragmas.push(line);
      continue;
    }

    // Sowan dimension law check
    const sowanMatch = line.match(/^sowan\s+["']?([^"'\s]+)["']?/);
    if (sowanMatch) {
      const target = sowanMatch[1];
      if (target.endsWith('.unul')) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          `Pustaka '${target}' DITOLAK!`,
          `PERINGATAN DIMENSI:\nSesuai Hukum Dasar UNUL, perintah 'sowan' HANYA untuk pustaka (.unll).\nEkstensi '.unul' tidak diizinkan di jalur ini.\nSOLUSI: Gunakan 'baca()' jika ingin mengambil data.\nContoh: takdir.soft data = baca("${target}")`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      if (!target.endsWith('.unll') && !['gui', 'tui', 'matematika'].includes(target)) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          `Pustaka '${target}' tidak ditemukan di alam manapun!`,
          `Radar UNUL sudah menyisir lokasi berikut:\n1. Folder Lokal (./)\n2. Folder Pustaka Aplikasi (./lib/)\n3. Jalur Sistem (/usr/lib/unul/ atau /opt/unul/lib/)\n4. Jalur User (~/.unul/lib/)\n5. Jalur Lokal User (~/.local/lib/unul/)\nHasil: NIHIL. Pastikan file .unll ada atau gunakan 'cari()' untuk melacak koordinatnya.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      output.push(`[sowan] Pustaka '${target}' berhasil dimuat ke RAM Enki.`);
      continue;
    }

    // Variable declaration with pipe: takdir.soft x = a |> fn()
    const declPipeMatch = line.match(
      /^(takdir\.soft|takdir\.hard)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([\s\S]+\|>[\s\S]+)$/
    );
    if (declPipeMatch) {
      const kind = declPipeMatch[1];
      const name = declPipeMatch[2];
      const stages = splitTopLevel(declPipeMatch[3], '|>');
      let piped = evalExpr(stages[0], lineNum, mode === 'coba');
      if (piped.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      for (let s = 1; s < stages.length; s++) {
        const stage = stages[s].trim();
        if (stage === 'huruf_besar()') {
          piped = { val: piped.val.toUpperCase(), type: 'ENKI_TEKS' };
        } else if (stage === 'huruf_kecil()') {
          piped = { val: piped.val.toLowerCase(), type: 'ENKI_TEKS' };
        } else if (stage === 'udang()') {
          piped = { val: piped.val.split('').reverse().join(''), type: 'ENKI_TEKS' };
        } else if (/^[a-zA-Z_][a-zA-Z0-9_]*\(.*\)$/.test(stage)) {
          piped = { val: piped.val, type: 'ENKI_TEKS' };
        } else {
          pushError(
            lineNum,
            1,
            "Tujuan Pipa Aliran '|>' wajib berupa fungsi!",
            `Tahap '${stage}' tidak dikenali sebagai fungsi penerima pipa.`
          );
          return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
        }
      }
      variables[name] = { value: piped.val, immutable: kind === 'takdir.hard', type: piped.type };
      continue;
    }

    // Flow pipe operator (|>)
    if (line.includes('|>')) {
      const stages = splitTopLevel(line, '|>');
      let piped = evalExpr(stages[0], lineNum, mode === 'coba');
      if (piped.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      for (let s = 1; s < stages.length; s++) {
        const stage = stages[s].trim();
        if (stage === 'huruf_besar()') {
          piped = { val: piped.val.toUpperCase(), type: 'ENKI_TEKS' };
        } else if (stage === 'huruf_kecil()') {
          piped = { val: piped.val.toLowerCase(), type: 'ENKI_TEKS' };
        } else if (stage === 'udang()') {
          piped = { val: piped.val.split('').reverse().join(''), type: 'ENKI_TEKS' };
        } else if (stage === 'ketik()') {
          output.push(piped.val);
        } else if (/^[a-zA-Z_][a-zA-Z0-9_]*\(.*\)$/.test(stage)) {
          const stageFn = stage.slice(0, stage.indexOf('('));
          if (NATIVE_BUILTINS.has(stageFn) || definedFunctions.has(stageFn)) {
            piped = { val: piped.val, type: 'ENKI_TEKS' };
          } else {
            pushError(
              lineNum,
              1,
              "Tujuan Pipa Aliran '|>' wajib berupa fungsi!",
              `Tahap '${stage}' tidak dikenali sebagai fungsi penerima pipa.`
            );
            return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
          }
        } else {
          pushError(
            lineNum,
            1,
            "Tujuan Pipa Aliran '|>' wajib berupa fungsi!",
            `Tahap '${stage}' tidak dikenali sebagai fungsi penerima pipa.`
          );
          return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
        }
      }
      continue;
    }

    // Variable declarations: takdir.soft / takdir.hard
    const declMatch = line.match(/^(takdir\.soft|takdir\.hard)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (declMatch) {
      const kind = declMatch[1];
      const name = declMatch[2];
      const rhsRaw = declMatch[3].trim();
      if (rhsRaw === '{') {
        objBraceDepth = 1;
        variables[name] = { value: '{...}', immutable: kind === 'takdir.hard', type: 'ENKI_OBJEK' };
        continue;
      }
      const rhs = evalExpr(rhsRaw, lineNum, mode === 'coba');
      if (rhs.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      variables[name] = {
        value: rhs.val,
        immutable: kind === 'takdir.hard',
        type: rhs.type,
      };
      continue;
    }

    // Variable mutation check (takdir.hard enforcement)
    const assignMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (assignMatch && !line.startsWith('ketik(')) {
      const name = assignMatch[1];
      const existing = variables[name];
      if (existing && existing.immutable) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          shieldedByTabu = true;
          continue;
        }
        pushError(
          lineNum,
          1,
          'Hukum Takdir Dilanggar!',
          `Variabel abadi '${name}' dideklarasikan dengan 'takdir.hard' dan tidak bisa diubah. Gunakan 'takdir.soft' jika nilainya perlu dimutasi.`
        );
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      const rhs = evalExpr(assignMatch[2], lineNum, mode === 'coba');
      if (rhs.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      variables[name] = {
        value: rhs.val,
        immutable: false,
        type: rhs.type,
      };
      continue;
    }

    // ketik(...) statement
    const ketikMatch = line.match(/^ketik\(([\s\S]*)\)$/);
    if (ketikMatch) {
      const evaluated = evalExpr(ketikMatch[1], lineNum, mode === 'coba');
      if (evaluated.tripped) {
        if (mode === 'coba') {
          mode = 'coba_skip';
          continue;
        }
        return { success: false, output, diagnostics, variables, pragmas, shieldedByTabu };
      }
      output.push(evaluated.val);
      continue;
    }
  }

  return {
    success: diagnostics.length === 0,
    output,
    diagnostics,
    variables,
    pragmas,
    shieldedByTabu,
  };
}
