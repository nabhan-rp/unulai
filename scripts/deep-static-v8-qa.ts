import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

type Lang = 'id' | 'en' | 'ja' | 'es';

interface V8QaSpec {
  key: string;
  tierLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  question: Record<Lang, string>;
  answer: Record<Lang, string>;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

// 15 archetypes (3 Very Simple, 3 Simple, 3 Pentest/ASan, 3 C Patch Design, 3 LLVM Architecture) x 4 langs = 60 rows
const V8_QA_SPECS: V8QaSpec[] = [
  // --- 3 SANGAT SEDERHANA ---
  {
    key: 'qa_v8_01_datang_pergi',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Apa Fungsi Kata Kunci datang, pergi, dan Komentar ^^ di UNUL?',
      en: 'What Do datang, pergi, and ^^ Comments Do in UNUL?',
      ja: 'UNULにおけるdatang・pergi・^^コメントの役割とは？',
      es: '¿Qué Hacen datang, pergi y los Comentarios ^^ en UNUL?',
    },
    question: {
      id: 'Saya baru mulai belajar UNUL. Mengapa setiap program harus dimulai dengan datang, diakhiri pergi, dan memakai ^^ untuk komentar?',
      en: 'I just started learning UNUL. Why must every program start with datang, end with pergi, and use ^^ for comments?',
      ja: 'UNULを始めたばかりです。なぜ全プログラムを datang と pergi で囲み、コメントに ^^ を使うのですか？',
      es: 'Recién empiezo con UNUL. ¿Por qué cada programa debe abrir con datang, cerrar con pergi y comentar con ^^?',
    },
    answer: {
      id: 'Di bahasa UNUL, `datang` menandai gerbang masuk (entry point) program utama — mirip `int main() {` di C — sementara `pergi` menutup eksekusi program secara bersih. Tanda `^^` dipakai sebagai komentar satu baris (bukan `//` atau `#`) agar tidak bentrok dengan operator pembagian atau simbol lain di lexer Enki C.',
      en: 'In UNUL, `datang` marks the main entry point (like `main()` in C) and `pergi` closes execution cleanly. Single-line comments use `^^` instead of `//` or `#` to stay unambiguous in the Enki C lexer.',
      ja: 'UNULでは `datang` がエントリポイント、`pergi` が終了境界を示します。コメントに `^^` を採用することで、レキサー上の演算子との衝突を避けています。',
      es: 'En UNUL, `datang` define el punto de entrada y `pergi` cierra el programa. Los comentarios usan `^^` para evitar conflictos con operadores en el lexer.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/struktur',
  },
  {
    key: 'qa_v8_02_takdir_soft_vs_hard',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Perbedaan takdir.soft dan takdir.hard Bagi Pemula UNUL',
      en: 'Difference Between takdir.soft and takdir.hard for Beginners',
      ja: '初心者向け：takdir.softとtakdir.hardの違い',
      es: 'Diferencia entre takdir.soft y takdir.hard para Principiantes',
    },
    question: {
      id: 'Kapan saya harus memakai takdir.soft dan kapan harus memakai takdir.hard di UNUL?',
      en: 'When should I use takdir.soft versus takdir.hard in UNUL?',
      ja: 'UNULで takdir.soft と takdir.hard はどう使い分ければよいですか？',
      es: '¿Cuándo debo usar takdir.soft y cuándo takdir.hard en UNUL?',
    },
    answer: {
      id: 'Gunakan `takdir.soft` untuk data yang nilainya berubah-ubah selama program berjalan (seperti `skor`, `counter`, atau input pengguna). Gunakan `takdir.hard` untuk konstanta tetap (seperti `PI`, `GARAM`, atau `BATAS_RETRY`). Catatan penting: karena ada BUG-ENKI-16 di Engine C saat ini, jangan mendeklarasikan ulang nama konstanta `takdir.hard` memakai `takdir.soft`.',
      en: 'Use `takdir.soft` for mutable state (counters, scores, user input) and `takdir.hard` for immutable constants (`PI`, `MAX_RETRY`). Note: until BUG-ENKI-16 is patched in Enki C, never redeclare a `takdir.hard` name using `takdir.soft`.',
      ja: '変化する値（スコアやカウンタ）には `takdir.soft`、不変定数（`PI` や上限値）には `takdir.hard` を使います。なお BUG-ENKI-16 修正前は同名で `takdir.soft` 再宣言しないよう注意してください。',
      es: 'Usa `takdir.soft` para estado mutable y `takdir.hard` para constantes inmutables. Por BUG-ENKI-16, evita redeclarar un nombre `takdir.hard` con `takdir.soft`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/variabel-takdir',
  },
  {
    key: 'qa_v8_03_array_1_indexed',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Mengapa Array UNUL Dimulai dari Indeks 1 (1-Indexed), Bukan 0?',
      en: 'Why Are UNUL Arrays 1-Indexed Instead of 0-Indexed?',
      ja: 'なぜUNULの配列は0始まりではなく1始まりなのですか？',
      es: '¿Por Qué los Arreglos en UNUL Empiezan en el Índice 1?',
    },
    question: {
      id: 'Kenapa saat mengakses elemen pertama array UNUL kita memakai indeks 1 (ambil_array(daftar, 1)), bukan 0 seperti Python atau C?',
      en: 'Why does accessing the first element of an UNUL array use index 1 (ambil_array(daftar, 1)) instead of 0 like Python or C?',
      ja: 'PythonやCと違い、なぜUNUL配列の先頭要素は0ではなく1（ambil_array(daftar, 1)）で取り出すのですか？',
      es: '¿Por qué el primer elemento de un arreglo UNUL usa el índice 1 en vez de 0 como en Python o C?',
    },
    answer: {
      id: 'UNUL mengikuti konvensi penghitungan alami manusia (seperti Lua dan MATLAB): elemen ke-1 berada di posisi `1`, dan elemen terakhir berada di posisi `panjang(daftar)`. Saat menerjemahkan kode C/Python ke UNUL, selalu ubah loop `0 .. n-1` menjadi `1 .. panjang(daftar)`.',
      en: 'UNUL follows human natural counting (like Lua and MATLAB): item 1 is at index `1` and the last item is at `panjang(daftar)`. When porting C/Python loops, shift `0..n-1` to `1..panjang(daftar)`.',
      ja: 'UNULはLuaやMATLABと同様に自然な1始まりを採用しています。先頭が `1`、末尾が `panjang(daftar)` になるため、C/Python移植時は1つずらします。',
      es: 'UNUL sigue el conteo natural (como Lua o MATLAB): el primer elemento está en `1` y el último en `panjang(daftar)`. Al portar de C/Python, desplaza los índices en +1.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/array-1-indexed',
  },

  // --- 3 SEDERHANA ---
  {
    key: 'qa_v8_04_ekstensi_ekosistem_unul',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Peran 5 Ekstensi Berkas Resmi UNUL: .unul, .unll, .imah, .choe, dan .anu',
      en: 'Roles of the 5 Official UNUL File Extensions: .unul, .unll, .imah, .choe, and .anu',
      ja: 'UNUL公式5拡張子（.unul/.unll/.imah/.choe/.anu）の役割整理',
      es: 'Rol de las 5 Extensiones Oficiales de UNUL: .unul, .unll, .imah, .choe y .anu',
    },
    question: {
      id: 'Jelaskan secara ringkas perbedaan kegunaan berkas .unul, .unll, .imah, .choe, dan .anu pada ekosistem UNUL.',
      en: 'Briefly explain the differences between .unul, .unll, .imah, .choe, and .anu files in the UNUL ecosystem.',
      ja: 'UNULエコシステムにおける .unul・.unll・.imah・.choe・.anu の違いを簡潔に教えてください。',
      es: 'Explica brevemente para qué sirve cada extensión: .unul, .unll, .imah, .choe y .anu.',
    },
    answer: {
      id: '1) `.unul` adalah program utama (`datang...pergi`). 2) `.unll` adalah pustaka fungsi yang dimuat lewat `sowan` (Hukum Dimensi melarang `sowan` memuat `.unul`). 3) `.imah` adalah kapsul penyimpanan data terstruktur (`ekspor`/`impor`/`tanam_imah`). 4) `.choe` adalah arsip terenkripsi (`enkripsi_berkas`/`dekripsi_berkas`). 5) `.anu` adalah brankas rahasia environment yang wajib diakses dengan pragma `butuh .anu`.',
      en: '1) `.unul`: executable main scripts (`datang...pergi`). 2) `.unll`: reusable libraries loaded via `sowan`. 3) `.imah`: structured data storage (`ekspor`/`impor`/`tanam_imah`). 4) `.choe`: encrypted file capsules (`enkripsi_berkas`). 5) `.anu`: secret vault accessed via `butuh .anu` + `tarik_rahasia()`.',
      ja: '1) `.unul` 実行本体、2) `.unll` `sowan`専用ライブラリ、3) `.imah` 構造化データ保存、4) `.choe` 暗号化ファイル、5) `.anu` `butuh .anu` で扱う秘密情報保管庫です。',
      es: '1) `.unul`: programa principal; 2) `.unll`: librería importable con `sowan`; 3) `.imah`: almacén de datos; 4) `.choe`: archivo cifrado; 5) `.anu`: bóveda de secretos con `butuh .anu`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/ekstensi-berkas',
  },
  {
    key: 'qa_v8_05_pragma_memori_eksplisit',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Mengapa UNUL Mewajibkan Pragma untuk array.dinamis & untuk array.statis?',
      en: 'Why Does UNUL Require Explicit Memory Pragmas (array.dinamis & array.statis)?',
      ja: 'なぜUNULは明示的なメモリプラグマ（array.dinamis / array.statis）を要求するのか？',
      es: '¿Por Qué UNUL Exige Pragmas de Memoria Explícitos (array.dinamis y array.statis)?',
    },
    question: {
      id: 'Mengapa memanggil ko() atau ku() tanpa pragma memicu Kiamat Sihir Array Tertidur?',
      en: 'Why does calling ko() or ku() without a pragma trigger the Sihir Array Tertidur Kiamat error?',
      ja: 'プラグマ無しで ko() や ku() を呼ぶと「Sihir Array Tertidur」Kiamatになる理由は何ですか？',
      es: '¿Por qué llamar a ko() o ku() sin pragma dispara el error Kiamat Sihir Array Tertidur?',
    },
    answer: {
      id: 'UNUL dirancang agar programmer sadar biaya memori sejak baris pertama: `untuk array.dinamis` mengaktifkan alokasi heap fleksibel (`ko()`), sedangkan `untuk array.statis` mengaktifkan kolam arena cepat (`ku()`). Jika pragma lupa ditulis, Enki sengaja menghentikan eksekusi dengan Kiamat `Sihir Array Tertidur`.',
      en: 'UNUL makes memory allocation strategy explicit from line 1: `untuk array.dinamis` opts into heap arrays (`ko()`), while `untuk array.statis` opts into the static arena (`ku()`). Omitting the pragma intentionally halts with `Sihir Array Tertidur`.',
      ja: 'UNULはメモリ戦略をコード冒頭で明示させる設計です。ヒープ配列 `ko()` には `untuk array.dinamis`、静的アリーナ `ku()` には `untuk array.statis` が必須です。',
      es: 'UNUL hace explícita la estrategia de memoria: `untuk array.dinamis` habilita heap (`ko()`) y `untuk array.statis` habilita la arena estática (`ku()`).',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/memori/pragma',
  },
  {
    key: 'qa_v8_06_hukum_tabu_alur',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Alur Kerja Hukum Tabu (coba / tabu / tebus / pasrah) dan Batasan BUG-ENKI-15',
      en: 'How Hukum Tabu (coba / tabu / tebus / pasrah) Works & BUG-ENKI-15 Caveat',
      ja: 'Hukum Tabu（coba/tabu/tebus/pasrah）の動作とBUG-ENKI-15の注意点',
      es: 'Cómo Funciona Hukum Tabu (coba/tabu/tebus/pasrah) y el Límite de BUG-ENKI-15',
    },
    question: {
      id: 'Bagaimana urutan eksekusi blok coba, tabu, tebus, dan pasrah di UNUL, dan apa yang harus diwaspadai di Engine C saat ini?',
      en: 'What is the execution order of coba, tabu, tebus, and pasrah in UNUL, and what Engine C caveat should developers know?',
      ja: 'UNULの coba・tabu・tebus・pasrah の実行順序と現行Enki Cエンジン上の注意点を教えてください。',
      es: '¿Cuál es el orden de ejecución de coba, tabu, tebus y pasrah en UNUL y qué cuidado requiere el Engine C actual?',
    },
    answer: {
      id: '`coba` menjalankan blok berisiko; bila terjadi Kiamat (seperti bagi nol), eksekusi melompat ke `tabu melanggar ralat`; lalu blok `tebus` selalu dijalankan terakhir untuk pembersihan (baik sukses maupun gagal) sebelum ditutup `pasrah`. Catatan penting BUG-ENKI-15: di Engine C saat ini, taruh `coba/tabu` langsung di dalam fungsi yang berisiko karena Kiamat belum merambat melintasi batas frame fungsi.',
      en: '`coba` runs risky code; any Kiamat jumps to `tabu melanggar ralat`; `tebus` always runs cleanup before `pasrah`. Important BUG-ENKI-15 caveat: until patched in Enki C, place `coba/tabu` inside the callee function because errors do not unwind across function frames yet.',
      ja: '`coba` で例外が起きると `tabu` へ移り、最後に必ず `tebus` が実行され `pasrah` で閉じます。BUG-ENKI-15の制約上、現在は関数内部に `coba/tabu` を配置する必要があります。',
      es: '`coba` ejecuta código riesgoso, `tabu` captura el Kiamat y `tebus` siempre limpia antes de `pasrah`. Por BUG-ENKI-15, colócalo dentro de la función que puede fallar.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-15',
  },

  // --- 3 PENTESTER & AUDIT ENGINE C ENKI ---
  {
    key: 'qa_v8_07_pentest_asan_ubsan_enki',
    tierLabel: { id: 'Pentester Engine C', en: 'C Engine Pentesting', ja: 'Cエンジン診断', es: 'Pentesting Engine C' },
    title: {
      id: 'Metodologi Pentest Engine C Enki dengan AddressSanitizer (ASan) & UBSan',
      en: 'Pentesting Enki Engine C with AddressSanitizer (ASan) & UBSan',
      ja: 'AddressSanitizer（ASan）とUBSanによるEnki Cエンジン脆弱性診断手法',
      es: 'Metodología de Pentesting en Enki Engine C con ASan y UBSan',
    },
    question: {
      id: 'Bagaimana langkah kompilasi dan menjalankan fuzzing/pentest pada kode sumber C Enki (github.com/wisatamasalalu/unul) menggunakan ASan dan UBSan untuk menemukan bug memori baru?',
      en: 'How do you compile and fuzz the Enki C engine (github.com/wisatamasalalu/unul) with ASan and UBSan to uncover memory safety bugs?',
      ja: 'github.com/wisatamasalalu/unul のCエンジンをASan・UBSan有効でビルドし、メモリバグを発見するための手順を教えてください。',
      es: '¿Cómo compilar y hacer fuzzing al motor C Enki con ASan y UBSan para descubrir errores de memoria?',
    },
    answer: {
      id: 'Kompilasi ulang semua berkas `src/core/*.c` dan `src/core_c/*.c` menggunakan bendera `-g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer`, lalu jalankan seluruh korpus skrip `.unul` dengan `timeout 2s` dan `ASAN_OPTIONS=detect_leaks=0:halt_on_error=1`. Teknik inilah yang mengungkap BUG-ENKI-09 (`sowan` UAF 128 hit), BUG-ENKI-12 (`ganti_teks` stack overflow), BUG-ENKI-14 (`potong_biner` wrap-around), serta 8.274 hit UBSan pada BUG-ENKI-04.',
      en: 'Compile `src/core/*.c` and `src/core_c/*.c` with `-g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer`, then execute your `.unul` corpus under `timeout 2s`. This exact harness uncovered BUG-ENKI-09 (128 UAF hits), BUG-ENKI-12, BUG-ENKI-14, and 8,274 UBSan alignment hits on BUG-ENKI-04.',
      ja: '`-g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer` でビルドし、全 `.unul` コーパスを `timeout 2s` 付きで実行します。この手法でBUG-ENKI-09〜18およびBUG-ENKI-04の8,274件のUBSan警告が特定されました。',
      es: 'Compila `src/core/*.c` y `src/core_c/*.c` con `-g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer` y ejecuta el corpus `.unul` con `timeout 2s`. Así se descubrieron BUG-ENKI-09..18 y 8.274 fallos UBSan.',
    },
    extraFiles: [
      {
        filename: 'build_enki_pentest.sh',
        lang: 'bash',
        content: `gcc -g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer \\
  src/main.c src/core/*.c src/core_c/*.c -o bin/unul_asan -lm -lpthread -lcurl
ASAN_OPTIONS=halt_on_error=1 timeout 2s ./bin/unul_asan repro_uji.unul`,
      },
    ],
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine',
  },
  {
    key: 'qa_v8_08_pentest_audit_imah_anu',
    tierLabel: { id: 'Pentester Keamanan', en: 'Security Pentesting', ja: 'セキュリティ監査', es: 'Pentesting Seguridad' },
    title: {
      id: 'Checklist Audit Keamanan Defensif untuk Berkas .imah, .anu, dan eksekusi()',
      en: 'Defensive Security Audit Checklist for .imah, .anu, and eksekusi()',
      ja: '.imah・.anu・eksekusi()に対する防御的セキュリティ監査チェックリスト',
      es: 'Lista de Auditoría Defensiva para .imah, .anu y eksekusi()',
    },
    question: {
      id: 'Sebagai pentester atau code reviewer aplikasi UNUL, celah keamanan kritis apa saja yang wajib diaudit terkait .imah, .anu, HTTP, dan eksekusi()?',
      en: 'As a pentester or code reviewer for UNUL apps, what critical security surfaces must be audited around .imah, .anu, HTTP, and eksekusi()?',
      ja: 'UNULアプリのコードレビュー・セキュリティ監査で、.imah・.anu・HTTP・eksekusi()周りに確認すべき重要項目は何ですか？',
      es: 'Como pentester o revisor de código UNUL, ¿qué superficies críticas se deben auditar en .imah, .anu, HTTP y eksekusi()?',
    },
    answer: {
      id: 'Empat permukaan serangan utama pada Enki C saat ini: (1) **Deserialisasi `.imah` (BUG-ENKI-10)**: jangan pernah memanggil `impor()`/`cari_imah()` pada berkas dari pengguna luar karena evaluator masih mengeksekusi panggilan fungsi. (2) **Brankas `.anu` (BUG-ENKI-11)**: pastikan skrip mendeklarasikan `butuh .anu`, tidak mencetak rahasia ke stdout/interpolasi, dan tidak mengizinkan path traversal. (3) **Injeksi Shell `eksekusi()`**: hindari menggabung input pengguna langsung ke string perintah OS. (4) **SSRF `file://` (BUG-ENKI-08)**: validasi skema URL hanya `http://` atau `https://` sebelum memanggil `ambil()`/`ubah()`.',
      en: 'Audit four primary surfaces on current Enki C: (1) **`.imah` deserialization (BUG-ENKI-10)**: never run `impor()` on untrusted files until literal-only parsing lands. (2) **`.anu` vault (BUG-ENKI-11)**: enforce `butuh .anu` and forbid logging plaintext secrets. (3) **`eksekusi()` command injection**: never concatenate user input into shell strings. (4) **`file://` SSRF (BUG-ENKI-08)**: allowlist `http://`/`https://` URLs before calling `ambil()`/`ubah()`.',
      ja: '主要監査ポイント4点：(1) `.imah` の任意評価（BUG-ENKI-10）、(2) `.anu` 秘密の平文出力と `butuh .anu` 徹底（BUG-ENKI-11）、(3) `eksekusi()` への外部入力連結禁止、(4) `ambil()`/`ubah()` の `file://` SSRF検証（BUG-ENKI-08）。',
      es: 'Audita cuatro superficies: (1) deserialización `.imah` (BUG-ENKI-10), (2) bóveda `.anu` sin fugas en logs (BUG-ENKI-11), (3) inyección de comandos en `eksekusi()`, y (4) SSRF `file://` en `ambil()`/`ubah()` (BUG-ENKI-08).',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-10',
  },
  {
    key: 'qa_v8_09_membaca_asan_stacktrace_pr',
    tierLabel: { id: 'Pentester Engine C', en: 'C Engine Pentesting', ja: 'Cエンジン診断', es: 'Pentesting Engine C' },
    title: {
      id: 'Cara Membaca Stack Trace AddressSanitizer Enki C & Menyusun PR Patch Bersih',
      en: 'Reading Enki C AddressSanitizer Stack Traces & Submitting Clean PR Patches',
      ja: 'Enki CのASanスタックトレース読解とクリーンなPRパッチ作成手順',
      es: 'Cómo Leer Stack Traces de ASan en Enki C y Enviar un PR de Parche Limpio',
    },
    question: {
      id: 'Ketika ASan melaporkan heap-use-after-free atau stack-buffer-overflow di enki_interpreter.c, bagaimana alur kerja kontributor dari temuan sampai Pull Request diterima?',
      en: 'When ASan reports a heap-use-after-free or stack-buffer-overflow in enki_interpreter.c, what is the contributor workflow from trace to accepted PR?',
      ja: 'ASanが enki_interpreter.c でUAFやスタック溢れを報告した際、原因特定からPR提出までの推奨フローを教えてください。',
      es: 'Cuando ASan reporta un UAF o desborde de pila en enki_interpreter.c, ¿cuál es el flujo recomendado hasta enviar el PR?',
    },
    answer: {
      id: 'Ikuti 4 langkah disiplin: (1) **Minimalkan reproduksi** menjadi berkas `.unul` <= 15 baris yang konsisten memicu crash. (2) **Baca 3 blok ASan**: baris *READ/WRITE* (lokasi crash), baris *freed by* (siapa yang membebaskan duluan), dan baris *previously allocated by* (asal objek). (3) **Tulis patch C terisolasi** (misalnya salin string sebelum `hancurkan_objek` atau ganti stack buffer ke `realloc`). (4) **Verifikasi ulang** dengan `-Wall -Wextra -fsanitize=address,undefined` agar 0 error dan tambahkan kasus regresi di `tests/c/`.',
      en: 'Follow 4 disciplined steps: (1) **Minimize** the repro to <= 15 lines of `.unul`. (2) **Read all 3 ASan stacks**: crash site, `freed by`, and `allocated by`. (3) **Write a minimal C fix** (defer free, add bounds/ref-count, or grow dynamically). (4) **Re-verify** under `-Wall -Wextra -fsanitize=address,undefined` and add a regression test under `tests/c/`.',
      ja: '4手順で進めます：(1)15行以下の最小 `.unul` 再現作成、(2)ASanの3トレース（発生箇所・解放箇所・確保箇所）読解、(3)最小限のCパッチ実装、(4)`-Wall -Wextra -fsanitize=address,undefined` で再検証し `tests/c/` へ回帰テスト追加。',
      es: 'Sigue 4 pasos: (1) minimiza la reproducción `.unul`, (2) lee los 3 bloques de ASan (fallo, liberación, asignación), (3) aplica un parche C focalizado y (4) verifica con `-Wall -Wextra -fsanitize=address,undefined` añadiendo prueba en `tests/c/`.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/kontributor-pr-benchmark',
  },

  // --- 3 DESAIN PATCH C ENGINE ENKI ---
  {
    key: 'qa_v8_10_patch_c_refcount_portal',
    tierLabel: { id: 'Arsitektur Patch C', en: 'C Patch Design', ja: 'Cパッチ設計', es: 'Diseño Parche C' },
    title: {
      id: 'Desain Reference Counting Atomik untuk Memperbaiki ENKI_PORTAL (BUG-ENKI-13)',
      en: 'Designing Atomic Reference Counting to Fix ENKI_PORTAL (BUG-ENKI-13)',
      ja: 'ENKI_PORTAL（BUG-ENKI-13）修正のためのアトミック参照カウント設計',
      es: 'Diseño de Conteo de Referencias Atómico para ENKI_PORTAL (BUG-ENKI-13)',
    },
    question: {
      id: 'Mengapa perbaikan BUG-ENKI-13 pada ENKI_PORTAL harus memakai atomic_int ref_count, bukan integer int biasa?',
      en: 'Why must the BUG-ENKI-13 fix for ENKI_PORTAL use atomic_int ref_count rather than a plain int counter?',
      ja: 'BUG-ENKI-13の ENKI_PORTAL 修正で通常の int ではなく atomic_int 参照カウントが必須な理由は何ですか？',
      es: '¿Por qué el parche de BUG-ENKI-13 en ENKI_PORTAL requiere atomic_int y no un int normal?',
    },
    answer: {
      id: 'Karena `ENKI_PORTAL` dibagikan lintas thread `utas` (`pthread`). Jika dua thread menyalin atau menghancurkan pegangan portal bersamaan memakai `ref_count++` / `ref_count--` biasa, terjadi *data race* yang dapat menyebabkan double-free atau memory leak. Menggunakan `<stdatomic.h>` (`atomic_fetch_add` dan `atomic_fetch_sub` dengan memory order acquire/release) menjamin tepat satu thread terakhir yang menghancurkan mutex dan membebaskan struktur portal.',
      en: 'Because `ENKI_PORTAL` handles are shared across `utas` pthreads. Plain `int` increments/decrements race under concurrent destruction, causing leaks or double-frees. `<stdatomic.h>` (`atomic_fetch_add`/`atomic_fetch_sub`) guarantees that exactly the last owner destroys the mutex and frees memory.',
      ja: '`ENKI_PORTAL` は複数の `utas` スレッド間で共有されるため、通常の `int` 増減はデータ競合や二重解放を招きます。`<stdatomic.h>` により最後の1スレッドのみが安全に解放できます。',
      es: 'Los `ENKI_PORTAL` se comparten entre hilos `utas`. Un `int` normal produce carreras de datos y doble liberación; `<stdatomic.h>` asegura que solo el último dueño libere la memoria.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-13',
  },
  {
    key: 'qa_v8_11_patch_c_imah_parser_murni',
    tierLabel: { id: 'Arsitektur Patch C', en: 'C Patch Design', ja: 'Cパッチ設計', es: 'Diseño Parche C' },
    title: {
      id: 'Merancang Parser Data .imah Non-Eksekusi untuk Menutup RCE BUG-ENKI-10',
      en: 'Designing a Non-Executing .imah Data Parser to Eliminate BUG-ENKI-10 RCE',
      ja: 'BUG-ENKI-10（RCE）を根絶する非実行.imahデータパーサー設計',
      es: 'Diseñando un Parser .imah de Solo Datos para Eliminar el RCE de BUG-ENKI-10',
    },
    question: {
      id: 'Bagaimana prinsip arsitektur parser .imah yang aman di C agar berkas .imah tetap kompatibel dengan format lama namun mustahil mengeksekusi kode seperti eksekusi()?',
      en: 'How should a safe C `.imah` parser be designed so existing `.imah` data files remain compatible while making code execution like `eksekusi()` impossible?',
      ja: '既存の `.imah` データ形式との互換性を保ちつつ、`eksekusi()` 等のコード実行を完全に不可能にするCパーサー設計原則を教えてください。',
      es: '¿Cómo diseñar en C un parser `.imah` compatible con datos existentes pero incapaz de ejecutar funciones como `eksekusi()`?',
    },
    answer: {
      id: 'Pisahkan jalur *data deserialization* dari *code evaluation*: parser `.imah` hanya boleh mengenali 6 token nilai (string, angka, boolean, `kosong`, array `[...]`, dan objek `{...}`) dengan batas kedalaman rekursi maksimum (misal `MAX_DEPTH = 64`) dan tanpa akses ke tabel fungsi atau `EnkiRAM`. Dengan pemisahan ini, string `eksekusi("rm -rf")` di luar tanda kutip langsung ditolak sebagai *syntax error* data sebelum pernah mencapai interpreter.',
      en: 'Decouple data deserialization from code evaluation: parse strictly 6 value types (string, number, boolean, `kosong`, `[...]`, `{...}`) with a `MAX_DEPTH = 64` cap and zero access to the function dispatch table. Any unquoted function call immediately fails as a data syntax error.',
      ja: 'データ読込を式評価から完全に切り離し、6種類のデータリテラル（文字列・数値・真偽・kosong・配列・オブジェクト）と最大再帰深度64のみを受理する専用パーサーにします。',
      es: 'Separa la deserialización de la evaluación de código: acepta solo 6 literales de datos con profundidad máxima 64 y sin acceso a la tabla de funciones.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-10',
  },
  {
    key: 'qa_v8_12_patch_c_ganti_setjmp',
    tierLabel: { id: 'Arsitektur Patch C', en: 'C Patch Design', ja: 'Cパッチ設計', es: 'Diseño Parche C' },
    title: {
      id: 'Mengganti setjmp/longjmp dengan Propagasi Error Unwind Bersih (BUG-ENKI-15)',
      en: 'Replacing setjmp/longjmp with Clean Error Unwinding in Enki C (BUG-ENKI-15)',
      ja: 'setjmp/longjmpから安全なエラー巻き戻しへの移行設計（BUG-ENKI-15）',
      es: 'Reemplazar setjmp/longjmp por Propagación Limpia de Errores (BUG-ENKI-15)',
    },
    question: {
      id: 'Mengapa memcpy(jmp_buf) dan longjmp() di Enki C berbahaya, dan bagaimana pola penggantinya yang lebih aman di C?',
      en: 'Why are `memcpy(jmp_buf)` and `longjmp()` hazardous in Enki C, and what C pattern replaces them safely?',
      ja: 'Enki Cでの `memcpy(jmp_buf)` や `longjmp()` が危険な理由と、安全な代替C設計を教えてください。',
      es: '¿Por qué son peligrosos `memcpy(jmp_buf)` y `longjmp()` en Enki C y qué patrón C los reemplaza con seguridad?',
    },
    answer: {
      id: 'Standar ISO C melarang menyalin `jmp_buf` dengan `memcpy` (undefined behavior), dan `longjmp()` melompati pembersihan `ram_lokal` sehingga membocorkan memori pada setiap Kiamat. Pengganti yang bersih di C adalah status terpusat `EnkiExecState { int ada_kiamat; char pesan[512]; }` yang diperiksa setelah setiap pernyataan/ekspresi: fungsi langsung mengembalikan `NULL`, membebaskan `ram_lokal`, lalu naik hingga bertemu blok `coba ... tabu ... tebus ... pasrah` terdekat.',
      en: 'ISO C makes copying `jmp_buf` via `memcpy` undefined behavior, and `longjmp()` skips freeing local frames. Replace it with an explicit `EnkiExecState { int has_error; char msg[512]; }` checked after each statement so every frame cleans up `ram_lokal` cleanly while unwinding to the nearest `coba/tabu`.',
      ja: 'ISO Cでは `jmp_buf` の `memcpy` は未定義動作であり、`longjmp()` はローカルRAMの解放を飛ばします。明示的エラー状態構造体を返却・巻き戻しする方式なら安全に解放できます。',
      es: 'En ISO C copiar `jmp_buf` con `memcpy` es comportamiento indefinido y `longjmp()` fuga `ram_lokal`. Usar un estado `EnkiExecState` propagado permite liberar cada marco limpiamente.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-15',
  },

  // --- 3 CUPLIKAN & ARSITEKTUR LLVM ---
  {
    key: 'qa_v8_13_llvm_hybrid_libunul_rt',
    tierLabel: { id: 'Arsitektur LLVM', en: 'LLVM Architecture', ja: 'LLVMアーキテクチャ', es: 'Arquitectura LLVM' },
    title: {
      id: 'Mengapa Migrasi UNUL ke LLVM Memakai Arsitektur Hibrida (LLVM IR + libunul_rt.a)?',
      en: 'Why UNUL’s LLVM Upgrade Uses a Hybrid Architecture (LLVM IR + libunul_rt.a)',
      ja: 'なぜUNULのLLVM移行はハイブリッド構成（LLVM IR＋libunul_rt.a）を採るのか？',
      es: '¿Por Qué la Migración UNUL a LLVM Usa Arquitectura Híbrida (LLVM IR + libunul_rt.a)?',
    },
    question: {
      id: 'Saat meng-upgrade Engine C Enki ke LLVM, apakah seluruh fitur .imah, .choe, HTTP, dan Raylib harus ditulis ulang dalam LLVM IR mentah?',
      en: 'When upgrading Enki Engine C to LLVM, do `.imah`, `.choe`, HTTP, and Raylib all need to be rewritten in raw LLVM IR?',
      ja: 'Enki CからLLVMへ移行する際、.imah・.choe・HTTP・Raylibまで全て生のLLVM IRで書き直す必要がありますか？',
      es: 'Al migrar Enki C a LLVM, ¿hay que reescribir `.imah`, `.choe`, HTTP y Raylib en LLVM IR puro?',
    },
    answer: {
      id: 'Tidak! Menulis ulang pustaka jaringan/GUI dalam LLVM IR mentah adalah kesalahan arsitektur yang membuang waktu. Pendekatan hibrida UNUL-LLVM hanya menurunkan **logika inti** (fungsi, loop, percabangan, aritmetika, pipa `|>`, cek konstanta `takdir.hard`) ke LLVM IR melalui LLVM C-API atau Rust Inkwell, sementara fitur ekosistem (`.imah`, `.choe`, `.anu`, `buka_portal`, HTTP, Raylib/OTIM/SNUL) dibungkus dalam pustaka runtime tipis **`libunul_rt.a`** dengan C ABI stabil lalu ditautkan via LLD.',
      en: 'No! Rewriting I/O or GUI libraries in raw LLVM IR is unnecessary. UNUL-LLVM lowers only **core language semantics** (control flow, functions, arithmetic, pipes, `takdir.hard`) to LLVM IR, while linking `.imah`, `.choe`, `.anu`, portals, HTTP, and Raylib/OTIM/SNUL from a thin C-ABI runtime library **`libunul_rt.a`** via LLD.',
      ja: 'いいえ。制御構造・関数・演算・パイプのみをLLVM IRへ降下し、`.imah`/`.choe`/HTTP/Raylib等は安定したC ABIを持つ薄いランタイム `libunul_rt.a` としてLLDでリンクするのが最も現実的かつ堅牢です。',
      es: 'No. Solo se compila la lógica núcleo (bucles, funciones, aritmética, pipes) a LLVM IR, mientras `.imah`, `.choe`, HTTP y Raylib viven en una librería runtime `libunul_rt.a` con C ABI enlazada con LLD.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
  },
  {
    key: 'qa_v8_14_llvm_ir_ssa_lowering_example',
    tierLabel: { id: 'Cuplikan LLVM IR', en: 'LLVM IR Snippet', ja: 'LLVM IR実例', es: 'Fragmento LLVM IR' },
    title: {
      id: 'Contoh Konkret Lowering Fungsi UNUL ke LLVM IR SSA (alloca/icmp/br/ret)',
      en: 'Concrete Example: Lowering an UNUL Function to SSA LLVM IR (icmp/br/phi)',
      ja: '具体例：UNUL関数からSSA形式LLVM IR（icmp/br/phi）への降下',
      es: 'Ejemplo Concreto: Bajada de una Función UNUL a LLVM IR SSA',
    },
    question: {
      id: 'Berikan cuplikan singkat bagaimana sebuah fungsi UNUL dengan percabangan jika dan aritmetika diturunkan menjadi LLVM IR serta bagaimana LLVM mencegah BUG-ENKI-01.',
      en: 'Give a concise snippet showing how an UNUL function with `jika` branching lowers to LLVM IR and how LLVM structurally eliminates BUG-ENKI-01.',
      ja: '`jika` 分岐を含むUNUL関数がLLVM IRへどう変換され、BUG-ENKI-01を構造的に防ぐのか具体例を見せてください。',
      es: 'Muestra un fragmento concreto de cómo una función UNUL con `jika` baja a LLVM IR y cómo elimina BUG-ENKI-01.',
    },
    answer: {
      id: 'Pada frontend UNUL-LLVM, setiap ekspresi kondisi wajib menghasilkan nilai bertipe `i1` (boolean 1-bit) sebelum diumpankan ke `br i1 %cond`. Operator `bukan` wajib diturunkan ke `xor i1 %cond, true`. Jika ada node AST/HIR yang belum ditangani, compiler Rust/C++ langsung menolak build saat kompilasi — tidak mungkin diam-diam mengembalikan `false` di runtime seperti BUG-ENKI-01.',
      en: 'In the UNUL-LLVM frontend, every branch condition must type-check to `i1` before `br i1 %cond`, and `bukan` emits `xor i1 %cond, true`. Exhaustive HIR lowering makes it impossible to silently fall through to `return 0` like BUG-ENKI-01.',
      ja: 'UNUL-LLVMでは条件式は必ず `i1` 型に型検査され、`bukan` は `xor i1 %cond, true` へ網羅的に降下されるため、BUG-ENKI-01のようなサイレントな `false` 落下は構造的に発生しません。',
      es: 'En UNUL-LLVM cada condición debe producir `i1` antes de `br i1 %cond` y `bukan` emite `xor i1 %cond, true`, impidiendo la omisión silenciosa de BUG-ENKI-01.',
    },
    extraFiles: [
      {
        filename: 'diskon_lowered.ll',
        lang: 'llvm',
        content: `; UNUL: jika bukan harga < 100 maka pulang harga - 10 lain pulang harga
define i64 @unul_diskon(i64 %harga) {
entry:
  %kurang = icmp slt i64 %harga, 100
  %bukan_kurang = xor i1 %kurang, true
  br i1 %bukan_kurang, label %beri_diskon, label %normal

beri_diskon:
  %potong = sub nsw i64 %harga, 10
  ret i64 %potong

normal:
  ret i64 %harga
}`,
      },
    ],
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
  },
  {
    key: 'qa_v8_15_llvm_verifier_differential_testing',
    tierLabel: { id: 'Verifikasi LLVM', en: 'LLVM Verification', ja: 'LLVM検証戦略', es: 'Verificación LLVM' },
    title: {
      id: 'Strategi LLVMVerifyModule() & Differential Testing Korpus 1.400 Baris UNUL',
      en: 'LLVMVerifyModule() & Differential Testing Across the 1,400-Row UNUL Corpus',
      ja: 'LLVMVerifyModule()と1,400件UNULコーパスによる差分テスト戦略',
      es: 'LLVMVerifyModule() y Pruebas Diferenciales en el Corpus UNUL de 1.400 Filas',
    },
    question: {
      id: 'Bagaimana cara memastikan biner hasil kompilasi UNUL-LLVM menghasilkan output yang 100% identik dengan Engine C Enki tanpa regresi?',
      en: 'How can we guarantee that UNUL-LLVM compiled binaries produce 100% identical outputs to Enki Engine C with zero regressions?',
      ja: 'UNUL-LLVMのコンパイル結果がEnki Cエンジンと100%一致することをどう保証しますか？',
      es: '¿Cómo garantizar que los binarios compilados con UNUL-LLVM produzcan salidas 100% idénticas a Enki Engine C?',
    },
    answer: {
      id: 'Terapkan dua gerbang otomatis di CI: (1) **IR Verifier**: wajib jalankan `LLVMVerifyModule(mod, LLVMAbortProcessAction, &err)` sebelum pass optimisasi `-O2` agar setiap bug tipe/SSA langsung tertangkap. (2) **Differential Testing (Golden Oracle)**: jalankan seluruh 1.400+ korpus UNUL pada Enki C (yang 18 bug-nya sudah di-patch & lulus ASan/UBSan) dan pada biner `unul bangun` (LLVM AOT) maupun `unul` (ORC JIT), lalu bandingkan `stdout` dan `exit_code` byte-demi-byte.',
      en: 'Enforce two automated CI gates: (1) **IR Verifier**: run `LLVMVerifyModule()` prior to `-O2` passes so malformed SSA/types fail fast. (2) **Differential Testing**: execute the 1,400-row UNUL corpus against both patched ASan-clean Enki C and LLVM AOT/ORC JIT binaries, asserting byte-identical `stdout` and `exit_code`.',
      ja: 'CIで2段階検証を強制します：(1)`-O2` 前の `LLVMVerifyModule()` によるSSA/型検証、(2)修正済みEnki CとLLVM AOT/JITで1,400件コーパスを実行し `stdout` と終了コードをバイト単位で比較する差分テスト。',
      es: 'Aplica dos puertas automáticas en CI: (1) `LLVMVerifyModule()` antes de `-O2` y (2) pruebas diferenciales ejecutando las 1.400 filas en Enki C parcheado y en LLVM AOT/JIT comparando `stdout` y `exit_code`.',
    },
    extraFiles: [
      {
        filename: 'diff_test_gate.sh',
        lang: 'bash',
        content: `# Gerbang Differential Testing: Golden Oracle (Enki C) vs UNUL-LLVM
./bin/unul_c_oracle "$FILE" > /tmp/out_c.txt; RC_C=$?
./bin/unul_llvm_jit "$FILE" > /tmp/out_llvm.txt; RC_LLVM=$?
diff -u /tmp/out_c.txt /tmp/out_llvm.txt && [ "$RC_C" -eq "$RC_LLVM" ]`,
      },
    ],
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
  },
];

const LANGS: Lang[] = ['id', 'en', 'ja', 'es'];

export const DEEP_STATIC_V8_QA_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const spec of V8_QA_SPECS) {
    for (const lang of LANGS) {
      out.push(
        makeV5Entry({
          id: `static-v8-qa-${String(seq).padStart(3, '0')}`,
          category: 'qa',
          lang,
          title: `[${spec.tierLabel[lang]}] ${spec.title[lang]}`,
          sourceRef: spec.sourceRef,
          userPrompt: spec.question[lang],
          intro: spec.answer[lang],
          extraFiles: spec.extraFiles,
          summary: `V8 Q&A Konseptual/Pentest/LLVM terverifikasi [${lang.toUpperCase()}].`,
        })
      );
      seq += 1;
    }
  }
  return out;
})();
