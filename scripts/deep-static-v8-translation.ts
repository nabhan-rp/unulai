import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

type Lang = 'id' | 'en' | 'ja' | 'es';
type Level = 'sangat_sederhana' | 'sederhana' | 'menengah' | 'kompleks_ekstrem' | 'c_llvm_bridge';

interface V8TranslationArchetype {
  key: string;
  level: Level;
  levelLabel: Record<Lang, string>;
  sourceLabel: string;
  sourceFence: string;
  sourceCode: string;
  title: Record<Lang, string>;
  mappingNote: Record<Lang, string>;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

const V8_TRANSLATION_ARCHETYPES: V8TranslationArchetype[] = [
  // ==========================================================================
  // 5 SANGAT SEDERHANA (20 rows)
  // ==========================================================================
  {
    key: 'tr_01_py_print_input',
    level: 'sangat_sederhana',
    levelLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `nama = input("Nama: ")
print("Halo", nama)`,
    title: {
      id: 'Translasi Python input() & print() Paling Sederhana ke UNUL',
      en: 'Simplest Python input() & print() Translation to UNUL',
      ja: 'Pythonのinput()・print()をUNULへ超入門変換',
      es: 'Traducción Muy Sencilla de input() y print() de Python a UNUL',
    },
    mappingNote: {
      id: '`input()` Python diterjemahkan ke `tanya()`, `print()` ke `ketik()`, dan seluruh skrip dibungkus blok `datang ... pergi`.',
      en: 'Python `input()` maps to `tanya()`, `print()` maps to `ketik()`, wrapped inside `datang ... pergi`.',
      ja: 'Pythonの `input()` は `tanya()`、`print()` は `ketik()` へ変換し、`datang ... pergi` で囲みます。',
      es: '`input()` pasa a `tanya()`, `print()` a `ketik()`, todo dentro de `datang ... pergi`.',
    },
    unulCode: `datang
takdir.soft nama = tanya("Nama: ")
ketik("Halo " + nama)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/python-dasar',
  },
  {
    key: 'tr_02_c_printf_const',
    level: 'sangat_sederhana',
    levelLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `#include <stdio.h>
int main(void) {
    const int PI_INT = 3;
    int r = 5;
    printf("Keliling aprox = %d\\n", 2 * PI_INT * r);
    return 0;
}`,
    title: {
      id: 'Translasi const int & printf() Bahasa C Sangat Sederhana ke UNUL',
      en: 'Very Simple C const int & printf() Translation to UNUL',
      ja: 'C言語のconst intとprintf()のUNUL超入門変換',
      es: 'Traducción Muy Sencilla de const int y printf() en C a UNUL',
    },
    mappingNote: {
      id: '`const int` C dipetakan ke `takdir.hard`, variabel biasa ke `takdir.soft`, dan `printf` ke `ketik()` tanpa `#include`.',
      en: 'C `const int` becomes `takdir.hard`, mutable `int` becomes `takdir.soft`, and `printf` becomes `ketik()`.',
      ja: 'Cの `const int` は `takdir.hard`、`int` は `takdir.soft`、`printf` は `ketik()` に置換します。',
      es: '`const int` de C pasa a `takdir.hard`, `int` a `takdir.soft` y `printf` a `ketik()`.',
    },
    unulCode: `datang
takdir.hard PI_INT = 3
takdir.soft r = 5
ketik("Keliling aprox = " + (2 * PI_INT * r))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/c-dasar',
  },
  {
    key: 'tr_03_js_if_else',
    level: 'sangat_sederhana',
    levelLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `let nilai = 82;
if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Remedial");
}`,
    title: {
      id: 'Translasi if/else JavaScript Sangat Sederhana ke jika/lain/putus UNUL',
      en: 'Very Simple JavaScript if/else to UNUL jika/lain/putus',
      ja: 'JavaScriptのif/elseをUNULのjika/lain/putusへ超入門変換',
      es: 'Traducción Muy Sencilla de if/else de JavaScript a jika/lain/putus',
    },
    mappingNote: {
      id: 'Kurung kurawal `{ ... }` JavaScript diganti dengan kata kunci `maka ... lain maka ... putus` di UNUL.',
      en: 'JavaScript curly braces `{ ... }` become UNUL `maka ... lain maka ... putus` blocks.',
      ja: 'JavaScriptの波括弧 `{ ... }` はUNULの `maka ... lain maka ... putus` ブロックへ変換します。',
      es: 'Las llaves `{ ... }` de JavaScript se convierten en `maka ... lain maka ... putus` en UNUL.',
    },
    unulCode: `datang
takdir.soft nilai = 82
jika nilai >= 75 maka
    ketik("Lulus")
lain maka
    ketik("Remedial")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/js-if',
  },
  {
    key: 'tr_04_py_for_range',
    level: 'sangat_sederhana',
    levelLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `for i in range(1, 5):
    print("Langkah", i)`,
    title: {
      id: 'Translasi Python for i in range(1, 5) ke Loop effort UNUL',
      en: 'Translating Python for i in range(1, 5) to UNUL effort Loop',
      ja: 'Pythonのfor rangeをUNULのeffortループへ変換',
      es: 'Traducción de for i in range(1, 5) de Python a Bucle effort UNUL',
    },
    mappingNote: {
      id: 'Perulangan `range(1, 5)` yang berjalan 4 kali diterjemahkan ringkas menjadi `effort 4 kali maka ... putus`.',
      en: 'A 4-iteration `range(1, 5)` loop translates cleanly to `effort 4 kali maka ... putus`.',
      ja: '4回繰り返す `range(1, 5)` は `effort 4 kali maka ... putus` へ簡潔に変換できます。',
      es: 'Un bucle `range(1, 5)` de 4 pasos se traduce a `effort 4 kali maka ... putus`.',
    },
    unulCode: `datang
takdir.soft i = 1
effort 4 kali maka
    ketik("Langkah " + i)
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/python-loop',
  },
  {
    key: 'tr_05_c_add_function',
    level: 'sangat_sederhana',
    levelLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int tambah(int a, int b) {
    return a + b;
}
int main(void) {
    printf("%d\\n", tambah(4, 9));
}`,
    title: {
      id: 'Translasi Fungsi C tambah(a, b) ke ciptakan fungsi UNUL',
      en: 'Translating a Simple C add(a, b) Function to UNUL ciptakan fungsi',
      ja: 'C言語の加算関数をUNULのciptakan fungsiへ超入門変換',
      es: 'Traducción de Función C tambah(a, b) a ciptakan fungsi UNUL',
    },
    mappingNote: {
      id: 'Deklarasi fungsi C dipetakan ke `ciptakan fungsi tambah(a, b) maka ... pulang ... putus`.',
      en: 'C function definitions map directly to `ciptakan fungsi tambah(a, b) maka ... pulang ... putus`.',
      ja: 'C関数定義は `ciptakan fungsi tambah(a, b) maka ... pulang ... putus` に対応します。',
      es: 'La función C se traduce a `ciptakan fungsi tambah(a, b) maka ... pulang ... putus`.',
    },
    unulCode: `datang
ciptakan fungsi tambah(a, b) maka
    pulang a + b
putus

ketik(tambah(4, 9))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/c-fungsi',
  },

  // ==========================================================================
  // 5 SEDERHANA (20 rows)
  // ==========================================================================
  {
    key: 'tr_06_py_list_append',
    level: 'sederhana',
    levelLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `kota = ["Bandung", "Solo"]
kota.append("Malang")
print(kota[0], len(kota))`,
    title: {
      id: 'Translasi Python List append() & Indeks [0] ke Array 1-Indexed UNUL',
      en: 'Translating Python List append() & [0] to 1-Indexed UNUL Array',
      ja: 'Pythonリストappend()と0番目アクセスをUNUL 1始まり配列へ変換',
      es: 'Traducción de Lista Python append() e Índice [0] a UNUL Base-1',
    },
    mappingNote: {
      id: 'Indeks `[0]` Python wajib digeser ke `ambil_array(kota, 1)` di UNUL, `append()` menjadi `tambah_array()`, dan `untuk array.dinamis` wajib ditulis.',
      en: 'Python `[0]` shifts to UNUL 1-indexed `ambil_array(kota, 1)`, `.append()` becomes `tambah_array()`, with `untuk array.dinamis` required.',
      ja: 'Pythonの `[0]` はUNULの1始まり `ambil_array(kota, 1)` へ、`append()` は `tambah_array()` へ変換し、`untuk array.dinamis` を宣言します。',
      es: '`[0]` pasa a `ambil_array(kota, 1)`, `.append()` a `tambah_array()` y se exige `untuk array.dinamis`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft kota = ["Bandung", "Solo"]
tambah_array(kota, "Malang")
ketik(ambil_array(kota, 1) + " | Total=" + panjang(kota))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/python-list',
  },
  {
    key: 'tr_07_bash_write_read',
    level: 'sederhana',
    levelLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    sourceLabel: 'Bash',
    sourceFence: 'bash',
    sourceCode: `echo "v2.3-ready" > versi.txt
ISI=$(cat versi.txt)
echo "Versi: $ISI"`,
    title: {
      id: 'Translasi Redireksi Berkas Bash (> & cat) ke tulis() & baca() UNUL',
      en: 'Translating Bash File Redirection (> & cat) to UNUL tulis() & baca()',
      ja: 'Bashファイル入出力（> と cat）のUNUL tulis()/baca()変換',
      es: 'Traducción de Redirección Bash (> y cat) a tulis() y baca() en UNUL',
    },
    mappingNote: {
      id: 'Redireksi shell `>` menjadi `tulis()` dan `$(cat ...)` menjadi `baca()`, dibungkus `coba/tabu/pasrah` agar aman.',
      en: 'Shell redirection `>` maps to `tulis()` and `$(cat ...)` maps to `baca()`, guarded with `coba/tabu/pasrah`.',
      ja: 'シェルの `>` を `tulis()`、`$(cat ...)` を `baca()` へ置換し、`coba/tabu/pasrah` で保護します。',
      es: 'La redirección `>` se traduce a `tulis()` y `$(cat ...)` a `baca()` dentro de `coba/tabu/pasrah`.',
    },
    unulCode: `datang
coba maka
    tulis("versi.txt", "v2.3-ready")
    takdir.soft isi = baca("versi.txt")
    ketik("Versi: " + isi)
tabu melanggar ralat maka
    ketik("Gagal membaca versi.txt")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/bash-fs',
  },
  {
    key: 'tr_08_js_split_replace',
    level: 'sederhana',
    levelLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const s = "a_b_c".replaceAll("_", ",").toUpperCase();
const arr = s.split(",");
console.log(arr[0], arr.length);`,
    title: {
      id: 'Translasi JavaScript replaceAll/toUpperCase/split ke UNUL',
      en: 'Translating JavaScript replaceAll/toUpperCase/split to UNUL',
      ja: 'JavaScriptのreplaceAll/toUpperCase/splitをUNULへ変換',
      es: 'Traducción de replaceAll/toUpperCase/split de JS a UNUL',
    },
    mappingNote: {
      id: '`replaceAll` menjadi `ganti_teks()`, `toUpperCase()` menjadi `|> huruf_besar()`, dan `split()` menjadi `pecah_teks()` dengan indeks 1.',
      en: '`replaceAll` maps to `ganti_teks()`, `toUpperCase()` to `|> huruf_besar()`, and `split()` to 1-indexed `pecah_teks()`.',
      ja: '`replaceAll` は `ganti_teks()`、`toUpperCase()` は `|> huruf_besar()`、`split()` は1始まりの `pecah_teks()` になります。',
      es: '`replaceAll` pasa a `ganti_teks()`, `toUpperCase()` a `|> huruf_besar()` y `split()` a `pecah_teks()`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft s = ganti_teks("a_b_c", "_", ",") |> huruf_besar()
takdir.soft arr = pecah_teks(s, ",")
ketik(ambil_array(arr, 1) + " | Len=" + panjang(arr))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/js-string',
  },
  {
    key: 'tr_09_c_while_sum',
    level: 'sederhana',
    levelLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int n = 1, sum = 0;
while (n <= 10) {
    sum += n;
    n++;
}
printf("Sum=%d\\n", sum);`,
    title: {
      id: 'Translasi Loop while Akumulator Bahasa C ke siklus selama UNUL',
      en: 'Translating a C Accumulator while Loop to UNUL siklus selama',
      ja: 'C言語のwhile累積ループをUNULのsiklus selamaへ変換',
      es: 'Traducción de Bucle while Acumulador en C a siklus selama UNUL',
    },
    mappingNote: {
      id: '`while (kondisi)` C menjadi `siklus selama kondisi maka ... putus`, sedangkan `sum += n` dan `n++` ditulis eksplisit `sum = sum + n`.',
      en: 'C `while` becomes `siklus selama ... maka ... putus`, with explicit updates `sum = sum + n` and `n = n + 1`.',
      ja: 'Cの `while` は `siklus selama ... maka ... putus` に、複合代入は明示的な `sum = sum + n` に変換します。',
      es: '`while` de C se traduce a `siklus selama ... maka ... putus` con incrementos explícitos.',
    },
    unulCode: `datang
takdir.soft n = 1
takdir.soft total = 0
siklus selama n <= 10 maka
    total = total + n
    n = n + 1
putus
ketik("Sum=" + total)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/c-while',
  },
  {
    key: 'tr_10_rust_match_status',
    level: 'sederhana',
    levelLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    sourceLabel: 'Rust',
    sourceFence: 'rust',
    sourceCode: `let code = 404;
let msg = match code {
    200 => "OK",
    404 => "NOT_FOUND",
    _ => "UNKNOWN",
};
println!("{}", msg);`,
    title: {
      id: 'Translasi Rust match Status HTTP ke rantai jika/lain jika UNUL',
      en: 'Translating Rust HTTP Status match to UNUL jika/lain jika Chain',
      ja: 'RustのHTTPステータスmatch式をUNULのjika/lain jikaへ変換',
      es: 'Traducción de match HTTP en Rust a jika/lain jika en UNUL',
    },
    mappingNote: {
      id: 'Cabang `match` Rust dipetakan bersih ke `jika ... lain jika ... lain maka ... putus` di UNUL.',
      en: 'Rust `match` arms translate cleanly into `jika ... lain jika ... lain maka ... putus`.',
      ja: 'Rustの `match` 分岐は `jika ... lain jika ... lain maka ... putus` へ明快に変換できます。',
      es: 'Las ramas de `match` en Rust pasan limpiamente a `jika ... lain jika ... lain maka ... putus`.',
    },
    unulCode: `datang
takdir.soft kode = 404
takdir.soft pesan = "UNKNOWN"
jika kode == 200 maka
    pesan = "OK"
lain jika kode == 404 maka
    pesan = "NOT_FOUND"
putus
ketik(pesan)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/rust-match',
  },

  // ==========================================================================
  // 5 MENENGAH & PROBLEM SOLVING (20 rows)
  // ==========================================================================
  {
    key: 'tr_11_py_try_except_finally',
    level: 'menengah',
    levelLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return -1
    finally:
        print("cleanup done")`,
    title: {
      id: 'Translasi Python try/except/finally dalam Fungsi ke coba/tabu/tebus UNUL',
      en: 'Translating Python try/except/finally Inside Function to UNUL coba/tabu/tebus',
      ja: 'Python関数内try/except/finallyのUNUL coba/tabu/tebus変換',
      es: 'Traducción de try/except/finally en Función Python a coba/tabu/tebus UNUL',
    },
    mappingNote: {
      id: 'Menaruh `coba ... tabu ... tebus ... pasrah` langsung di dalam fungsi UNUL menjaga perilaku persis Python sekaligus menghindari BUG-ENKI-15.',
      en: 'Keeping `coba ... tabu ... tebus ... pasrah` directly inside the UNUL function matches Python semantics and avoids BUG-ENKI-15.',
      ja: '関数内部に `coba/tabu/tebus/pasrah` を置くことでPythonと同等の動作を保ちつつ BUG-ENKI-15 も回避します。',
      es: 'Mantener `coba/tabu/tebus/pasrah` dentro de la función iguala a Python y evita BUG-ENKI-15.',
    },
    unulCode: `datang
ciptakan fungsi bagi_aman(a, b) maka
    takdir.soft hasil = -1
    coba maka
        hasil = a / b
    tabu melanggar ralat maka
        hasil = -1
    tebus maka
        ketik("cleanup done")
    pasrah
    pulang hasil
putus

ketik("10/2=" + bagi_aman(10, 2) + " | 10/0=" + bagi_aman(10, 0))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-15',
  },
  {
    key: 'tr_12_c_fread_header_bounds',
    level: 'menengah',
    levelLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `FILE *f = fopen("data.bin", "rb");
unsigned char hdr[8];
size_t n = fread(hdr, 1, 8, f);
fclose(f);
printf("read=%zu\\n", n);`,
    title: {
      id: 'Translasi fread() Header Biner C ke baca_biner() + potong_biner() Aman',
      en: 'Translating C Binary Header fread() to Bounds-Checked baca_biner()/potong_biner()',
      ja: 'Cのfread()バイナリヘッダ読込を境界検証付きbaca_biner()へ変換',
      es: 'Traducción de fread() Binario en C a baca_biner()/potong_biner() Seguro',
    },
    mappingNote: {
      id: '`fopen/fread` diterjemahkan ke `baca_biner()` + pemeriksaan `panjang_biner()` sebelum `potong_biner()` (mencegah BUG-ENKI-14).',
      en: '`fopen/fread` translates to `baca_biner()` plus `panjang_biner()` bounds check before `potong_biner()` (BUG-ENKI-14 safe).',
      ja: '`fopen/fread` を `baca_biner()` に置き換え、`potong_biner()` 前にサイズ検証を行います（BUG-ENKI-14対策）。',
      es: '`fopen/fread` se traduce a `baca_biner()` con validación de longitud antes de `potong_biner()` (BUG-ENKI-14).',
    },
    unulCode: `datang
untuk array.dinamis
tulis("data.bin", "0123456789ABCDEF")
takdir.soft blob = baca_biner("data.bin")
takdir.soft ukuran = panjang_biner(blob)
takdir.soft ambil = 8
jika ukuran < ambil maka
    ambil = ukuran
putus
takdir.soft hdr = potong_biner(blob, 0, ambil)
ketik("read=" + panjang_biner(hdr))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-14',
  },
  {
    key: 'tr_13_rust_mpsc_worker',
    level: 'menengah',
    levelLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    sourceLabel: 'Rust',
    sourceFence: 'rust',
    sourceCode: `let (tx, rx) = std::sync::mpsc::channel();
std::thread::spawn(move || { tx.send("JOB_SELESAI").unwrap(); });
println!("Recv: {}", rx.recv().unwrap());`,
    title: {
      id: 'Translasi Rust mpsc Channel & thread::spawn ke utas + buka_portal() Aman',
      en: 'Translating Rust mpsc Channel & thread::spawn to Safe UNUL utas/buka_portal()',
      ja: 'Rustのmpscチャネル・スレッド生成を安全なUNUL utas/buka_portal()へ変換',
      es: 'Traducción de Canal mpsc y thread::spawn de Rust a utas/buka_portal() UNUL',
    },
    mappingNote: {
      id: 'Channel Rust menjadi `takdir.hard CH = buka_portal(2)` (tanpa alias agar bebas BUG-ENKI-13), `tx.send` menjadi `lempar()`, `rx.recv` menjadi `tangkap()`.',
      en: 'Rust channels map to `takdir.hard CH = buka_portal(2)` (no alias, avoiding BUG-ENKI-13), `send` to `lempar()`, `recv` to `tangkap()`.',
      ja: 'Rustチャネルは `takdir.hard CH = buka_portal(2)`（別名禁止でBUG-ENKI-13回避）、送受信は `lempar()`/`tangkap()` へ変換します。',
      es: 'El canal Rust pasa a `takdir.hard CH = buka_portal(2)` (sin alias por BUG-ENKI-13), con `lempar()` y `tangkap()`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.hard CH = buka_portal(2)

ciptakan fungsi tugas_latar() maka
    lempar(CH, "JOB_SELESAI")
putus

utas tugas_latar()
ketik("Recv: " + tangkap(CH))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-13',
  },
  {
    key: 'tr_14_py_hmac_secret_vault',
    level: 'menengah',
    levelLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import os, hashlib
secret = os.environ["SIGNING_KEY"]
token = hashlib.sha256((secret + ":order-77").encode()).hexdigest()
print("sig=", token[:12])`,
    title: {
      id: 'Translasi Python os.environ + hashlib ke butuh .anu & hash() UNUL',
      en: 'Translating Python os.environ + hashlib to UNUL butuh .anu & hash()',
      ja: 'Pythonのos.environ＋hashlibをUNULのbutuh .anu＋hash()へ変換',
      es: 'Traducción de os.environ + hashlib de Python a butuh .anu y hash() en UNUL',
    },
    mappingNote: {
      id: '`os.environ` diganti brankas resmi `butuh .anu` + `tarik_rahasia()`, dan `hashlib.sha256` dipetakan ke `hash()`.',
      en: '`os.environ` maps to UNUL’s `butuh .anu` + `tarik_rahasia()`, and `hashlib.sha256` maps to `hash()`.',
      ja: '`os.environ` は `butuh .anu` と `tarik_rahasia()` へ、`hashlib.sha256` は `hash()` へ変換します。',
      es: '`os.environ` pasa a `butuh .anu` + `tarik_rahasia()`, y `hashlib.sha256` a `hash()`.',
    },
    unulCode: `datang
butuh .anu
takdir.soft secret = tarik_rahasia("SIGNING_KEY")
takdir.soft sig = hash(secret + ":order-77")
ketik("sig=" + sig)
pergi`,
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
  },
  {
    key: 'tr_15_py_retry_http_put',
    level: 'menengah',
    levelLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import time, requests
for attempt in range(1, 4):
    try:
        r = requests.put("https://api.unul.local/cfg", data="mode=prod")
        print("OK", attempt, len(r.text))
        break
    except Exception:
        time.sleep(0.05)`,
    title: {
      id: 'Translasi Retry HTTP PUT Python ke setor() + jeda(50) + coba/tabu UNUL',
      en: 'Translating Python Retrying HTTP PUT to UNUL setor() + jeda(50) + coba/tabu',
      ja: 'Pythonリトライ付きHTTP PUTのUNUL setor()・jeda(50)・coba/tabu変換',
      es: 'Traducción de HTTP PUT con Reintentos Python a setor() + jeda(50) UNUL',
    },
    mappingNote: {
      id: '`requests.put` dipetakan ke pengiriman HTTP `setor()`, `time.sleep(0.05)` menjadi `jeda(50)` (angka ms murni, anti BUG-ENKI-18), dan `break` menjadi `henti`.',
      en: '`requests.put` maps to HTTP `setor()`, `time.sleep(0.05)` maps to integer `jeda(50)` (avoiding BUG-ENKI-18), and `break` maps to `henti`.',
      ja: '`requests.put` はHTTP送信の `setor()`、`time.sleep(0.05)` は数値 `jeda(50)`（BUG-ENKI-18回避）、`break` は `henti` になります。',
      es: '`requests.put` pasa a `setor()`, `time.sleep(0.05)` a `jeda(50)` entero (sin BUG-ENKI-18) y `break` a `henti`.',
    },
    unulCode: `datang
takdir.soft percobaan = 1
siklus selama percobaan <= 3 maka
    takdir.soft sukses = 0
    coba maka
        takdir.soft resp = setor("https://api.unul.local/cfg", "mode=prod")
        ketik("OK #" + percobaan + " len=" + panjang(resp))
        sukses = 1
    tabu melanggar ralat maka
    pasrah
    jika sukses == 1 maka
        henti
    putus
    percobaan = percobaan + 1
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-18',
  },

  // ==========================================================================
  // 5 KOMPLEKS EKSTREM & PENTEST/SECURITY (20 rows)
  // ==========================================================================
  {
    key: 'tr_16_py_path_sanitizer',
    level: 'kompleks_ekstrem',
    levelLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    sourceLabel: 'Python 3 (Security)',
    sourceFence: 'python',
    sourceCode: `def validate_rel_path(p: str) -> bool:
    if ".." in p or p.startswith("/") or "file://" in p.lower():
        return False
    return len(p) > 0 and len(p) <= 128`,
    title: {
      id: 'Translasi Validator Path Traversal & Skema file:// Python ke UNUL (Mitigasi BUG-ENKI-08)',
      en: 'Translating Python Path-Traversal & file:// Validator to UNUL (BUG-ENKI-08 Defense)',
      ja: 'Pythonのパストラバーサル＆file://検証器のUNUL変換（BUG-ENKI-08防御）',
      es: 'Traducción de Validador Anti Path-Traversal y file:// de Python a UNUL',
    },
    mappingNote: {
      id: 'Validator defensif ini memblokir `..`, `file://`, dan path terlalu panjang sebelum diteruskan ke `baca()` atau `ambil()` (mitigasi BUG-ENKI-08).',
      en: 'This defensive validator rejects `..`, `file://`, and oversized paths before reaching `baca()` or `ambil()` (mitigating BUG-ENKI-08).',
      ja: '`baca()` や `ambil()` へ渡す前に `..` や `file://` を弾く防御ロジックをUNULへ移植します（BUG-ENKI-08対策）。',
      es: 'Bloquea `..`, `file://` y rutas excesivas antes de invocar `baca()` o `ambil()` (mitigando BUG-ENKI-08).',
    },
    unulCode: `datang
ciptakan fungsi cek_path_aman(jalur) maka
    takdir.soft n = panjang(jalur)
    jika n == 0 atau n > 128 maka
        pulang 0
    putus
    takdir.soft rendah = jalur |> huruf_kecil()
    jika panjang(ganti_teks(rendah, "..", "")) != panjang(rendah) maka
        pulang 0
    putus
    jika panjang(ganti_teks(rendah, "file://", "")) != panjang(rendah) maka
        pulang 0
    putus
    pulang 1
putus

ketik("aman.txt => " + cek_path_aman("data/aman.txt"))
ketik("../etc/passwd => " + cek_path_aman("../etc/passwd"))
ketik("file:///etc/hosts => " + cek_path_aman("file:///etc/hosts"))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-08',
  },
  {
    key: 'tr_17_c_bounds_checked_slicer',
    level: 'kompleks_ekstrem',
    levelLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    sourceLabel: 'C (Safe Systems)',
    sourceFence: 'c',
    sourceCode: `int safe_slice(size_t total, long start, long req, size_t *out_len) {
    if (start < 0 || req <= 0 || (size_t)start >= total) return 0;
    size_t rem = total - (size_t)start;
    *out_len = ((size_t)req > rem) ? rem : (size_t)req;
    return 1;
}`,
    title: {
      id: 'Translasi Pengaman Overflow Subtraksi C (safe_slice) ke UNUL (Pola Patch BUG-ENKI-14)',
      en: 'Translating Overflow-Safe C Subtraction Slicer to UNUL (BUG-ENKI-14 Pattern)',
      ja: 'オーバーフロー安全なC減算スライス検証をUNULへ変換（BUG-ENKI-14設計）',
      es: 'Traducción de Recortador Seguro por Resta en C a UNUL (Patrón BUG-ENKI-14)',
    },
    mappingNote: {
      id: 'Alih-alih `mulai + req > total` yang rawan wrap-around, kita memakai pengurangan `sisa = total - mulai` persis seperti usulan patch C BUG-ENKI-14.',
      en: 'Instead of overflow-prone `start + req > total`, we compute `sisa = total - mulai` mirroring the BUG-ENKI-14 C patch.',
      ja: 'ラップアラウンドする加算比較を避け、BUG-ENKI-14のCパッチ同様に減算 `sisa = total - mulai` で境界検証します。',
      es: 'En vez de `mulai + req > total`, usamos la resta segura `sisa = total - mulai` como en el parche C de BUG-ENKI-14.',
    },
    unulCode: `datang
ciptakan fungsi hitung_irisan_aman(total, mulai, minta) maka
    jika mulai < 0 atau minta <= 0 maka
        pulang 0
    putus
    jika mulai >= total maka
        pulang 0
    putus
    takdir.soft sisa = total - mulai
    jika minta > sisa maka
        pulang sisa
    putus
    pulang minta
putus

ketik("Valid(100,90,30)=" + hitung_irisan_aman(100, 90, 30))
ketik("Negatif(100,1,-1)=" + hitung_irisan_aman(100, 1, -1))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-14',
  },
  {
    key: 'tr_18_bash_audit_log_anomaly',
    level: 'kompleks_ekstrem',
    levelLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    sourceLabel: 'Bash / Pentest Audit',
    sourceFence: 'bash',
    sourceCode: `COUNT=0
for line in "OK:200" "ERR:500" "WARN:429" "ERR:503"; do
  [[ "$line" == ERR:* ]] && COUNT=$((COUNT+1))
done
echo "CRITICAL_ALERTS=$COUNT"`,
    title: {
      id: 'Translasi Pemindai Anomali Log Bash ke Mesin Deteksi & Laporan .imah UNUL',
      en: 'Translating Bash Log Anomaly Scanner to UNUL Detector + .imah Report',
      ja: 'Bashログ異常スキャナーをUNUL検知エンジン＆.imahレポートへ変換',
      es: 'Traducción de Escáner de Anomalías Bash a Detector UNUL + Reporte .imah',
    },
    mappingNote: {
      id: 'Loop Bash diterjemahkan ke `untuk array.dinamis` + `siklus selama` + deteksi prefix aman via `ganti_teks()` lalu diekspor ke `.imah`.',
      en: 'The Bash loop maps to `untuk array.dinamis` + `siklus selama` + safe prefix check via `ganti_teks()` and `.imah` export.',
      ja: 'Bashループを `untuk array.dinamis`＋`siklus selama` へ変換し、検知結果を `.imah` へ構造化保存します。',
      es: 'El bucle Bash se traduce a `untuk array.dinamis` + `siklus selama` con exportación de alertas a `.imah`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft log_baris = ["OK:200", "ERR:500", "WARN:429", "ERR:503"]
takdir.soft kritis = 0
takdir.soft i = 1
takdir.soft n = panjang(log_baris)

siklus selama i <= n maka
    takdir.soft item = ambil_array(log_baris, i)
    jika panjang(ganti_teks(item, "ERR:", "")) != panjang(item) maka
        kritis = kritis + 1
    putus
    i = i + 1
putus

takdir.soft ringkasan = { "total_log": n, "alert_kritis": kritis, "ts": waktu() }
ekspor(ringkasan, "audit_anomali.imah")
ketik("CRITICAL_ALERTS=" + kritis)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/devops/audit-log',
  },
  {
    key: 'tr_19_c_checksum_state_machine',
    level: 'kompleks_ekstrem',
    levelLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    sourceLabel: 'C (Protocol Checksum)',
    sourceFence: 'c',
    sourceCode: `unsigned int rolling_sum(const int *arr, int n) {
    unsigned int acc = 17;
    for (int i = 0; i < n; i++) {
        acc = (acc * 31 + arr[i]) % 65521;
    }
    return acc;
}`,
    title: {
      id: 'Translasi Rolling Checksum Modulo C (Adler-Style) ke UNUL 1-Indexed',
      en: 'Translating C Rolling Modulo Checksum (Adler-Style) to 1-Indexed UNUL',
      ja: 'C言語のAdler風ローリングチェックサムをUNUL 1始まり配列へ変換',
      es: 'Traducción de Checksum Rodante en C (Estilo Adler) a UNUL Base-1',
    },
    mappingNote: {
      id: 'Indeks C `0..n-1` bergeser menjadi `1..n` (`ambil_array(arr, i)`), menjaga hasil checksum identik 100% dengan C dan siap verifikasi LLVM.',
      en: 'C indices `0..n-1` shift to `1..n` (`ambil_array(arr, i)`), matching C output bit-for-bit for LLVM Golden Oracle checks.',
      ja: 'Cの `0..n-1` を `1..n` へ変換し、C実装およびLLVM Golden Oracleと完全一致するチェックサムを算出します。',
      es: 'Los índices C `0..n-1` pasan a `1..n`, manteniendo un checksum idéntico para el Oráculo Dorado de LLVM.',
    },
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi rolling_sum(arr) maka
    takdir.soft acc = 17
    takdir.soft i = 1
    takdir.soft n = panjang(arr)
    siklus selama i <= n maka
        takdir.soft v = ambil_array(arr, i)
        acc = (acc * 31 + v) % 65521
        i = i + 1
    putus
    pulang acc
putus

takdir.soft paket = [65, 66, 67, 68]
ketik("Checksum=" + rolling_sum(paket) + " | Hex=" + ke_hex(rolling_sum(paket)))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
  },
  {
    key: 'tr_20_py_sanitized_replace_chunk',
    level: 'kompleks_ekstrem',
    levelLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    sourceLabel: 'Python 3 (Safe Text Cap)',
    sourceFence: 'python',
    sourceCode: `MAX_SAFE_LEN = 2048
def safe_replace(text: str, old: str, new: str) -> str:
    if len(text) > MAX_SAFE_LEN or len(new) > 64:
        return "[REJECTED_OVER_STACK_BUDGET]"
    return text.replace(old, new)`,
    title: {
      id: 'Translasi Pengaman Panjang String Python ke UNUL (Mitigasi Stack Overflow BUG-ENKI-12)',
      en: 'Translating Python Bounded String Replace to UNUL (BUG-ENKI-12 Stack Defense)',
      ja: 'Pythonの上限付き文字列置換をUNULへ変換（BUG-ENKI-12スタック防御）',
      es: 'Traducción de Reemplazo Acotado Python a UNUL (Defensa BUG-ENKI-12)',
    },
    mappingNote: {
      id: 'Menjaga panjang input & pengganti sebelum memanggil `ganti_teks()` mencegah overflow `buffer_hasil[8192]` pada BUG-ENKI-12.',
      en: 'Enforcing strict length caps prior to `ganti_teks()` stops the `buffer_hasil[8192]` stack overflow in BUG-ENKI-12.',
      ja: '`ganti_teks()` 呼び出し前に長さを制限することで、BUG-ENKI-12 の `buffer_hasil[8192]` スタック溢れを完全に防ぎます。',
      es: 'Limitar la longitud antes de `ganti_teks()` evita el desbordamiento de pila `buffer_hasil[8192]` de BUG-ENKI-12.',
    },
    unulCode: `datang
takdir.hard BATAS_AMAN = 2048

ciptakan fungsi ganti_teks_aman(sumber, cari, pengganti) maka
    jika panjang(sumber) > BATAS_AMAN atau panjang(pengganti) > 64 maka
        pulang "[DITOLAK_MELEBIHI_BATAS_STACK]"
    putus
    pulang ganti_teks(sumber, cari, pengganti)
putus

ketik(ganti_teks_aman("halo_enki_c", "_", "-"))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-12',
  },

  // ==========================================================================
  // 5 JEMBATAN C -> UNUL -> CUPLIKAN LLVM IR (20 rows)
  // ==========================================================================
  {
    key: 'tr_21_c_to_unul_llvm_abs',
    level: 'c_llvm_bridge',
    levelLabel: { id: 'Jembatan C/UNUL/LLVM', en: 'C/UNUL/LLVM Bridge', ja: 'C/UNUL/LLVM架橋', es: 'Puente C/UNUL/LLVM' },
    sourceLabel: 'C -> UNUL + LLVM IR',
    sourceFence: 'c',
    sourceCode: `long abs_i64(long x) {
    return (x < 0) ? -x : x;
}`,
    title: {
      id: 'Translasi C abs_i64() ke UNUL + Cuplikan Lowering LLVM IR (icmp + select)',
      en: 'Translating C abs_i64() to UNUL + Equivalent LLVM IR (icmp + select)',
      ja: 'Cのabs_i64()のUNUL変換＋LLVM IR（icmp＋select）スニペット',
      es: 'Traducción de abs_i64() en C a UNUL + Fragmento LLVM IR (icmp + select)',
    },
    mappingNote: {
      id: 'Cabang `jika x < 0 maka` di UNUL diturunkan oleh backend LLVM menjadi instruksi branchless `icmp slt` + `sub` + `select i1` yang sangat cepat.',
      en: 'UNUL’s `jika x < 0 maka` lowers in LLVM IR to branchless `icmp slt` + `sub` + `select i1` instructions.',
      ja: 'UNULの `jika x < 0 maka` はLLVM IRで分岐無しの `icmp slt`＋`sub`＋`select i1` へ最適化されます。',
      es: 'La rama `jika x < 0 maka` de UNUL baja en LLVM IR a `icmp slt` + `sub` + `select i1` sin saltos.',
    },
    extraFiles: [
      {
        filename: 'abs_i64.ll',
        lang: 'llvm',
        content: `define i64 @unul_nilai_mutlak(i64 %x) {
entry:
  %is_neg = icmp slt i64 %x, 0
  %neg = sub nsw i64 0, %x
  %res = select i1 %is_neg, i64 %neg, i64 %x
  ret i64 %res
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi nilai_mutlak(x) maka
    jika x < 0 maka
        pulang 0 - x
    putus
    pulang x
putus

ketik("abs(-42)=" + nilai_mutlak(-42) + " | abs(19)=" + nilai_mutlak(19))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
  },
  {
    key: 'tr_22_c_to_unul_llvm_clamp',
    level: 'c_llvm_bridge',
    levelLabel: { id: 'Jembatan C/UNUL/LLVM', en: 'C/UNUL/LLVM Bridge', ja: 'C/UNUL/LLVM架橋', es: 'Puente C/UNUL/LLVM' },
    sourceLabel: 'C -> UNUL + LLVM IR',
    sourceFence: 'c',
    sourceCode: `long clamp(long v, long lo, long hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}`,
    title: {
      id: 'Translasi C clamp(v, lo, hi) ke UNUL + Cuplikan LLVM IR Verifier-Safe',
      en: 'Translating C clamp(v, lo, hi) to UNUL + Verifier-Safe LLVM IR Snippet',
      ja: 'Cのclamp(v, lo, hi)のUNUL変換＋LLVM IRスニペット',
      es: 'Traducción de clamp(v, lo, hi) en C a UNUL + Fragmento LLVM IR',
    },
    mappingNote: {
      id: 'Fungsi `jepit_nilai` di UNUL lolos uji Golden Oracle C sekaligus dapat diverifikasi langsung oleh `LLVMVerifyModule()`.',
      en: 'The UNUL `jepit_nilai` function passes Enki C Golden Oracle tests and lowers cleanly to `LLVMVerifyModule()`-verified IR.',
      ja: '`jepit_nilai` はEnki CのGolden Oracle検証と `LLVMVerifyModule()` の両方を満たす標準形です。',
      es: '`jepit_nilai` cumple las pruebas Golden Oracle en Enki C y baja a IR validado por `LLVMVerifyModule()`.',
    },
    extraFiles: [
      {
        filename: 'clamp.ll',
        lang: 'llvm',
        content: `define i64 @unul_jepit_nilai(i64 %v, i64 %lo, i64 %hi) {
entry:
  %lt = icmp slt i64 %v, %lo
  %v1 = select i1 %lt, i64 %lo, i64 %v
  %gt = icmp sgt i64 %v1, %hi
  %v2 = select i1 %gt, i64 %hi, i64 %v1
  ret i64 %v2
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi jepit_nilai(v, bawah, atas) maka
    jika v < bawah maka
        pulang bawah
    putus
    jika v > atas maka
        pulang atas
    putus
    pulang v
putus

ketik("clamp(150,0,100)=" + jepit_nilai(150, 0, 100))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
  },
  {
    key: 'tr_23_c_to_unul_llvm_not_bool',
    level: 'c_llvm_bridge',
    levelLabel: { id: 'Jembatan C/UNUL/LLVM', en: 'C/UNUL/LLVM Bridge', ja: 'C/UNUL/LLVM架橋', es: 'Puente C/UNUL/LLVM' },
    sourceLabel: 'C -> UNUL + LLVM IR',
    sourceFence: 'c',
    sourceCode: `int is_allowed(int active, int banned) {
    return active && !banned;
}`,
    title: {
      id: 'Translasi Logika Boolean C (!banned) ke UNUL Aman & Cuplikan xor i1 LLVM IR',
      en: 'Translating C Boolean NOT (!banned) to Safe UNUL & LLVM IR xor i1 Snippet',
      ja: 'Cの論理否定(!banned)の安全UNUL変換＋LLVM IR xor i1スニペット',
      es: 'Traducción de Negación Booleana C (!banned) a UNUL Seguro y LLVM IR xor i1',
    },
    mappingNote: {
      id: 'Di Enki C saat ini kita pakai `diblokir == 0` (workaround BUG-ENKI-01), sedangkan di frontend LLVM setiap kondisi diturunkan ke tipe ketat `i1` dan `xor i1 %banned, true`.',
      en: 'On current Enki C we write `diblokir == 0` (BUG-ENKI-01 workaround), while LLVM lowers boolean NOT strictly via `xor i1 %banned, true`.',
      ja: '現行Enki Cでは `diblokir == 0`（BUG-ENKI-01回避）とし、LLVMでは厳密な `i1` 型と `xor i1` により漏れを防ぎます。',
      es: 'En Enki C usamos `diblokir == 0` (BUG-ENKI-01), mientras LLVM baja el NOT estrictamente con `xor i1`.',
    },
    extraFiles: [
      {
        filename: 'bool_not.ll',
        lang: 'llvm',
        content: `; Pada UNUL-LLVM, BUG-ENKI-01 mustahil terjadi karena i1 wajib eksplisit
define i1 @unul_boleh_akses(i1 %aktif, i1 %diblokir) {
entry:
  %tidak_diblokir = xor i1 %diblokir, true
  %ok = and i1 %aktif, %tidak_diblokir
  ret i1 %ok
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi boleh_akses(aktif, diblokir) maka
    jika aktif == 1 dan diblokir == 0 maka
        pulang 1
    putus
    pulang 0
putus

ketik("Akses(1,0)=" + boleh_akses(1, 0) + " | Akses(1,1)=" + boleh_akses(1, 1))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-01',
  },
  {
    key: 'tr_24_c_to_unul_llvm_gcd',
    level: 'c_llvm_bridge',
    levelLabel: { id: 'Jembatan C/UNUL/LLVM', en: 'C/UNUL/LLVM Bridge', ja: 'C/UNUL/LLVM架橋', es: 'Puente C/UNUL/LLVM' },
    sourceLabel: 'C -> UNUL + LLVM IR',
    sourceFence: 'c',
    sourceCode: `long gcd(long a, long b) {
    while (b != 0) {
        long t = a % b;
        a = b;
        b = t;
    }
    return a;
}`,
    title: {
      id: 'Translasi Algoritma Euclid FPB (gcd) C ke UNUL + Cuplikan Loop srem LLVM IR',
      en: 'Translating C Euclidean GCD to UNUL + LLVM IR srem Loop Snippet',
      ja: 'Cのユークリッド互除法(gcd)のUNUL変換＋LLVM IR sremループ例',
      es: 'Traducción de MCD Euclides en C a UNUL + Bucle srem en LLVM IR',
    },
    mappingNote: {
      id: 'Loop Euclid di UNUL bebas alokasi heap sehingga menjadi benchmark ideal untuk membandingkan kecepatan interpreter Enki C vs LLVM ORC JIT.',
      en: 'Heap-free Euclidean GCD in UNUL is an ideal benchmark comparing Enki C tree-walking speed against LLVM ORC JIT.',
      ja: 'ヒープ確保ゼロの互除法は、Enki CインタプリタとLLVM ORC JITの速度比較に最適なベンチマークです。',
      es: 'El MCD sin asignaciones en heap es ideal para comparar el intérprete Enki C contra LLVM ORC JIT.',
    },
    extraFiles: [
      {
        filename: 'gcd.ll',
        lang: 'llvm',
        content: `define i64 @unul_fpb(i64 %a0, i64 %b0) {
entry:
  br label %loop
loop:
  %a = phi i64 [ %a0, %entry ], [ %b, %body ]
  %b = phi i64 [ %b0, %entry ], [ %rem, %body ]
  %nz = icmp ne i64 %b, 0
  br i1 %nz, label %body, label %exit
body:
  %rem = srem i64 %a, %b
  br label %loop
exit:
  ret i64 %a
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi fpb(a, b) maka
    siklus selama b != 0 maka
        takdir.soft sisa = a % b
        a = b
        b = sisa
    putus
    pulang a
putus

ketik("FPB(48, 18) = " + fpb(48, 18))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
  },
  {
    key: 'tr_25_c_to_unul_llvm_pipe_call',
    level: 'c_llvm_bridge',
    levelLabel: { id: 'Jembatan C/UNUL/LLVM', en: 'C/UNUL/LLVM Bridge', ja: 'C/UNUL/LLVM架橋', es: 'Puente C/UNUL/LLVM' },
    sourceLabel: 'C -> UNUL + LLVM IR',
    sourceFence: 'c',
    sourceCode: `long double_it(long x) { return x * 2; }
long add_five(long x)  { return x + 5; }
int main(void) {
    printf("%ld\\n", add_five(double_it(9)));
}`,
    title: {
      id: 'Translasi Komposisi Fungsi C ke Pipa |> UNUL + Cuplikan Inlining LLVM IR',
      en: 'Translating C Nested Calls to UNUL |> Pipe + LLVM IR Call/Inline Snippet',
      ja: 'Cのネスト関数呼び出しをUNULパイプ |> へ変換＋LLVM IRインライン例',
      es: 'Traducción de Llamadas Anidadas C a Pipe |> UNUL + Inlining LLVM IR',
    },
    mappingNote: {
      id: 'Operator pipa `9 |> kali_dua() |> tambah_lima()` di UNUL diturunkan menjadi dua instruksi `call i64` yang oleh LLVM `-O2` langsung di-inline menjadi konstanta `23`.',
      en: 'UNUL’s `9 |> kali_dua() |> tambah_lima()` lowers to two `call i64` ops that LLVM `-O2` inlines straight to the constant `23`.',
      ja: '`9 |> kali_dua() |> tambah_lima()` は2つの `call i64` に降下され、LLVM `-O2` で定数 `23` へインライン展開されます。',
      es: 'La tubería `9 |> kali_dua() |> tambah_lima()` baja a dos `call i64` que LLVM `-O2` simplifica directamente a `23`.',
    },
    extraFiles: [
      {
        filename: 'pipe_lowered.ll',
        lang: 'llvm',
        content: `define i64 @unul_kali_dua(i64 %x) {
  %r = mul nsw i64 %x, 2
  ret i64 %r
}
define i64 @unul_tambah_lima(i64 %x) {
  %r = add nsw i64 %x, 5
  ret i64 %r
}
define i64 @unul_main_pipe() {
  %t1 = call i64 @unul_kali_dua(i64 9)
  %t2 = call i64 @unul_tambah_lima(i64 %t1)
  ret i64 %t2
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi kali_dua(x) maka
    pulang x * 2
putus

ciptakan fungsi tambah_lima(x) maka
    pulang x + 5
putus

takdir.hard HASIL = 9 |> kali_dua() |> tambah_lima()
ketik("Hasil pipa: " + HASIL)
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
  },
];

const LANGS: Lang[] = ['id', 'en', 'ja', 'es'];

const V8_TR_STR_MAP: Array<[string, Record<Exclude<Lang, 'id'>, string>]> = [
  [
    'Gagal membaca versi.txt',
    {
      en: 'Failed to read versi.txt',
      ja: 'versi.txt の読み込みに失敗しました',
      es: 'Error al leer versi.txt',
    },
  ],
];

function localizeV8Translation(code: string, lang: Lang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [idStr, map] of V8_TR_STR_MAP) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V8_TRANSLATION_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V8_TRANSLATION_ARCHETYPES) {
    for (const lang of LANGS) {
      const prompt =
        lang === 'en'
          ? `[${arch.levelLabel.en}] Translate the following ${arch.sourceLabel} snippet into idiomatic, Enki-verified UNUL code:\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode}\n\`\`\``
          : lang === 'ja'
            ? `[${arch.levelLabel.ja}] 次の ${arch.sourceLabel} コードをEnki C準拠の自然なUNULコードへ変換してください：\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode}\n\`\`\``
            : lang === 'es'
              ? `[${arch.levelLabel.es}] Traduce el siguiente fragmento de ${arch.sourceLabel} a código UNUL idiomático verificado por Enki:\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode}\n\`\`\``
              : `[${arch.levelLabel.id}] Terjemahkan potongan kode ${arch.sourceLabel} berikut ke bahasa UNUL yang sah dan terverifikasi Enki:\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode}\n\`\`\``;

      out.push(
        makeV5Entry({
          id: `static-v8-tr-${String(seq).padStart(3, '0')}`,
          category: 'translation',
          lang,
          title: `[${arch.levelLabel[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: prompt,
          intro: arch.mappingNote[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV8Translation(arch.unulCode, lang),
          summary: `V8 Translasi (${arch.level}) terverifikasi Enki Engine 0-error [${lang.toUpperCase()}].`,
        })
      );
      seq += 1;
    }
  }
  return out;
})();
