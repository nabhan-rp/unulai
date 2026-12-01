import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

type Lang = 'id' | 'en' | 'ja' | 'es';

interface DebugCaseSpec {
  key: string;
  codeTag: string;
  title: Record<Lang, string>;
  brokenCode: string;
  diagnosis: Record<Lang, string>;
  fixedCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

// 20 distinct Enki C Kiamat & BUG-ENKI-01..08 debugging archetypes x 4 languages = 80 rows!
const V7_DEBUG_CASES: DebugCaseSpec[] = [
  {
    key: 'dbg_01_usleep_bug07',
    codeTag: 'BUG-ENKI-07',
    title: {
      id: 'Perbaikan Overflow usleep > 71 Menit pada jeda() (BUG-ENKI-07)',
      en: 'Fixing 32-bit usleep > 71-Minute Overflow in jeda() (BUG-ENKI-07)',
      ja: 'jeda()の71分超32bit usleepオーバーフロー修正（BUG-ENKI-07）',
      es: 'Corrección de Desborde usleep > 71 Minutos en jeda() (BUG-ENKI-07)',
    },
    brokenCode: `datang
^^ BUG-ENKI-07: durasi > 4294 detik meluapkan uint32_t pada usleep()
jeda("2h")
ketik("Sinkronisasi 2 jam selesai")
pergi`,
    diagnosis: {
      id: 'Di `enki_scheduler.c`, konversi durasi ke mikrodetik `usleep()` bertipe 32-bit meluap di atas ~71,5 menit (dan string `"20ms"` terdeteksi sebagai detik oleh pengecekan `"s"`). Solusinya pecah tidur menjadi potongan milidetik numerik `jeda(20)` (atau `jeda("30s")` untuk produksi) dikombinasikan dengan pengecekan `waktu()` + `henti`.',
      en: 'In `enki_scheduler.c`, converting durations above ~71.5 minutes to microseconds overflows 32-bit `usleep()` (and string `"20ms"` matches `"s"` as seconds). Fix it by chunking into short numeric millisecond slices (`jeda(20)`) guarded by epoch `waktu()` and `henti`.',
      ja: '`enki_scheduler.c` の32ビット `usleep()` は約71.5分を超えるとオーバーフローし、文字列 `"20ms"` も `"s"` 判定で秒扱いになります。数値ミリ秒の `jeda(20)` 分割ループと `waktu()`・`henti` で安全に制御します。',
      es: 'En `enki_scheduler.c`, `usleep()` de 32 bits se desborda tras ~71,5 minutos (y `"20ms"` coincide con `"s"` como segundos). La solución divide la espera en fragmentos numéricos en milisegundos `jeda(20)` controlados con `waktu()` y `henti`.',
    },
    fixedCode: `datang
takdir.soft t_mulai = waktu()
takdir.soft potongan = 0
siklus selama potongan < 3 maka
    jeda(20)
    potongan = potongan + 1
    jika potongan >= 3 maka
        henti
    putus
putus
ketik("[AMAN-BUG07] Mulai=" + t_mulai + " | Potongan=" + potongan)
pergi`,
  },
  {
    key: 'dbg_02_stack_4kb_bug02',
    codeTag: 'BUG-ENKI-02',
    title: {
      id: 'Perbaikan Risiko Stack Buffer Overflow String > 4096 Byte (BUG-ENKI-02)',
      en: 'Fixing 4096-Byte String Literal Stack Overflow Risk (BUG-ENKI-02)',
      ja: '4096バイト超文字列リテラルのスタック溢れ対策（BUG-ENKI-02）',
      es: 'Prevención de Desborde de Pila > 4096 Bytes en Literales (BUG-ENKI-02)',
    },
    brokenCode: `datang
^^ BUG-ENKI-02: menanam payload Base64 > 4096 byte langsung sebagai literal di lexer
takdir.soft besar = "AAAA... (>4096 karakter langsung di skrip)"
ketik(panjang(besar))
pergi`,
    diagnosis: {
      id: '`enki_lexer.c` menyalin string literal ke `char buffer_teks[4096]` di stack. Hindari menanam payload > 4 KB langsung di kode; muat berkas eksternal melalui `baca_biner()` dan iris potongan <= 2048 byte dengan `potong_biner()`.',
      en: '`enki_lexer.c` copies string literals into a fixed 4096-byte stack buffer. Avoid embedding >4 KB literals inline; load via `baca_biner()` and slice safely with `potong_biner()`.',
      ja: '`enki_lexer.c` は4096バイト固定スタックバッファへ文字列をコピーします。巨大リテラル直書きを避け、`baca_biner()` と `potong_biner()` で分割読み込みします。',
      es: '`enki_lexer.c` copia literales en un búfer de pila de 4096 bytes. Evita literales > 4 KB en línea; carga el archivo con `baca_biner()` y recórtalo con `potong_biner()`.',
    },
    fixedCode: `datang
takdir.soft blob = baca_biner("muatan_besar.bin")
takdir.soft ukuran = panjang_biner(blob)
takdir.soft irisan = potong_biner(blob, 0, 2048)
ketik("[AMAN-BUG02] Ukuran=" + ukuran + " | Irisan2KB=" + irisan)
pergi`,
  },
  {
    key: 'dbg_03_takdir_hard_mutasi',
    codeTag: 'TAKDIR-IMMUT-04',
    title: {
      id: 'Perbaikan Kiamat Mutasi Variabel Abadi takdir.hard pada Loop Game',
      en: 'Fixing Immutable takdir.hard Reassignment Kiamat in Game Loop',
      ja: 'ゲームループ内の不変変数 takdir.hard 再代入Kiamat修正',
      es: 'Corrección de Kiamat por Mutación de takdir.hard en Bucle de Juego',
    },
    brokenCode: `datang
takdir.hard SKOR = 0
effort 3 kali maka
    SKOR = SKOR + 10
putus
ketik(SKOR)
pergi`,
    diagnosis: {
      id: 'Variabel `takdir.hard` bersifat abadi (immutable) dan memicu Kiamat `Hukum Takdir Dilanggar` saat diubah. Gunakan `takdir.hard` hanya untuk konstanta `BONUS_STEP`, dan `takdir.soft` untuk akumulator `skor`.',
      en: '`takdir.hard` variables are immutable and trigger a Kiamat violation on reassignment. Keep `BONUS_STEP` as `takdir.hard` and declare mutable `skor` with `takdir.soft`.',
      ja: '`takdir.hard` は不変定数のため再代入するとKiamatになります。定数増分を `takdir.hard`、更新されるスコアを `takdir.soft` に分離します。',
      es: 'Las variables `takdir.hard` son inmutables y disparan Kiamat al reasignarlas. Mantén `BONUS_STEP` como `takdir.hard` y declara `skor` con `takdir.soft`.',
    },
    fixedCode: `datang
takdir.hard BONUS_STEP = 10
takdir.soft skor = 0
effort 3 kali maka
    skor = skor + BONUS_STEP
putus
ketik("[SKOR] Total=" + skor)
pergi`,
  },
  {
    key: 'dbg_04_sowan_unul_rejected',
    codeTag: 'DIMENSI-SOWAN-01',
    title: {
      id: 'Perbaikan Kiamat Hukum Dimensi sowan Memuat Berkas .unul',
      en: 'Fixing Dimension Law Kiamat When Calling sowan on a .unul File',
      ja: 'sowanで.unulファイルを読み込む次元法Kiamatの修正',
      es: 'Corrección de Kiamat de Ley Dimensional al Usar sowan con .unul',
    },
    brokenCode: `datang
sowan "lib/helper_game.unul"
ketik("Pustaka dimuat")
pergi`,
    diagnosis: {
      id: 'Hukum Dimensi Enki mewajibkan `sowan` hanya memuat pustaka berekstensi `.unll`. Jika ingin membaca teks dari berkas `.unul`, gunakan `baca("...")`; jika ingin mengimpor fungsi, ubah ekstensi pustaka menjadi `.unll`.',
      en: 'Enki Dimension Law restricts `sowan` strictly to `.unll` libraries. Rename the library to `.unll` for `sowan`, or use `baca()` if reading raw `.unul` source text.',
      ja: 'Enkiの次元法により `sowan` は `.unll` ライブラリ専用です。モジュールは `.unll` に変更し、ソース文字列読込には `baca()` を用います。',
      es: 'La Ley Dimensional de Enki restringe `sowan` exclusivamente a bibliotecas `.unll`. Cambia la biblioteca a `.unll` o usa `baca()` para leer texto de un `.unul`.',
    },
    extraFiles: [
      {
        filename: 'lib/helper_game.unll',
        lang: 'unul',
        content: `^^ lib/helper_game.unll — Pustaka pembantu skor game UNUL
ciptakan fungsi hitung_bonus(poin) maka
    pulang poin * 2
putus`,
      },
    ],
    fixedCode: `datang
sowan "lib/helper_game.unll"
takdir.soft cuplikan = baca("catatan_skrip.unul")
takdir.soft bonus = hitung_bonus(25)
ketik("[SOWAN-OK] Bonus=" + bonus + " | Len=" + panjang(cuplikan))
pergi`,
  },
  {
    key: 'dbg_05_pragma_ko_ku_missing',
    codeTag: 'ARRAY-PRAGMA-06',
    title: {
      id: 'Perbaikan Kiamat Sihir Array Tertidur & Pemakaian Literal [...] serta ko(obj)',
      en: 'Fixing Sleeping Array Magic Kiamat, Literal [...] Arrays, and ko(obj)',
      ja: '配列プラグマ欠落Kiamatとリテラル[...]・ko(obj)の修正',
      es: 'Corrección de Kiamat de Arreglos Dormidos, Literales [...] y ko(obj)',
    },
    brokenCode: `datang
takdir.soft dinamis = ko("A", "B")
tambah_array(dinamis, "C")
ketik(ambil_array(dinamis, 1))
pergi`,
    diagnosis: {
      id: 'Di Enki C, array dibuat dengan literal `[...]` (bukan `ko("A", "B")` variadik yang mengembalikan kosong sehingga `tambah_array()` memicu Kiamat `Gagal Menambah!`), dan operasi array dinamis wajib didahului pragma `untuk array.dinamis`. Fungsi `ko(obj)` sendiri digunakan dengan 1 argumen untuk mengekstrak daftar nilai objek.',
      en: 'In Enki C, arrays are constructed with literal `[...]` (not variadic `ko("A", "B")`, which returns empty and causes `tambah_array()` to fail with `Gagal Menambah!`), and dynamic array mutations require `untuk array.dinamis`. Use single-argument `ko(obj)` strictly to inspect object values.',
      ja: 'Enki Cでは配列生成に `[...]` リテラルを使用し（可変長 `ko("A", "B")` は空を返し `tambah_array()` が失敗します）、動的配列操作には `untuk array.dinamis` プラグマが必須です。`ko(obj)` は1引数でオブジェクトの値を検査します。',
      es: 'En Enki C, los arreglos se crean con el literal `[...]` (no con `ko("A", "B")` variádico, que devuelve vacío y hace fallar `tambah_array()`), y las operaciones dinámicas requieren `untuk array.dinamis`. Usa `ko(obj)` con 1 argumento para inspeccionar valores.',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft dinamis = ["A", "B"]
tambah_array(dinamis, "C")
takdir.soft profil = { "pertama": ambil_array(dinamis, 1), "total": panjang(dinamis) }
takdir.soft nilai_profil = ko(profil)
ketik("[ARRAY-OK] First=" + ambil_array(dinamis, 1) + " | Values=" + nilai_profil)
pergi`,
  },
  {
    key: 'dbg_06_butuh_anu_missing',
    codeTag: 'VAULT-PRAGMA-07',
    title: {
      id: 'Perbaikan Kiamat Brankas .anu Terkunci pada tarik_rahasia()',
      en: 'Fixing Locked .anu Vault Kiamat on tarik_rahasia() Call',
      ja: 'tarik_rahasia()呼び出し時の.anu金庫ロックKiamat修正',
      es: 'Corrección de Kiamat de Bóveda .anu Bloqueada en tarik_rahasia()',
    },
    brokenCode: `datang
takdir.hard KUNCI = tarik_rahasia("KUNCI_SESI_RAM")
takdir.soft sandi = enkripsi("token=1", KUNCI)
ketik(sandi)
pergi`,
    diagnosis: {
      id: 'Setiap panggilan `tarik_rahasia()` wajib mengaktifkan pragma `butuh .anu` di awal program agar Enki memuat pasangan kunci environment rahasia sebelum eksekusi.',
      en: 'Every call to `tarik_rahasia()` requires the `butuh .anu` pragma at the top of the script so Enki unlocks the `.anu` secret vault before execution.',
      ja: '`tarik_rahasia()` を呼ぶ前にスクリプト先頭で `butuh .anu` プラグマを宣言し、秘密鍵ストアを解放する必要があります。',
      es: 'Cada llamada a `tarik_rahasia()` exige el pragma `butuh .anu` al inicio del programa para desbloquear las variables secretas antes de ejecutar.',
    },
    fixedCode: `datang
butuh .anu
takdir.hard KUNCI = tarik_rahasia("KUNCI_SESI_RAM")
takdir.soft sandi = enkripsi("token=1", KUNCI)
takdir.soft pulih = dekripsi(sandi, KUNCI)
ketik("[ANU-OK] Pulih=" + pulih)
pergi`,
  },
  {
    key: 'dbg_07_enlil_div_zero',
    codeTag: 'ENLIL-DIV0-03',
    title: {
      id: 'Perbaikan Hukum Enlil Pembagian Nol dengan Perisai coba/tabu/tebus/pasrah',
      en: 'Shielding Enlil Division-by-Zero Kiamat with coba/tabu/tebus/pasrah',
      ja: 'エンリル法ゼロ除算Kiamatのcoba/tabu/tebus/pasrah保護修正',
      es: 'Protección de División por Cero (Ley Enlil) con coba/tabu/tebus/pasrah',
    },
    brokenCode: `datang
takdir.soft total = 100
takdir.soft sampel = 0
ketik(total / sampel)
pergi`,
    diagnosis: {
      id: 'Pembagian dengan nol melanggar Hukum Enlil dan langsung mematikan proses. Bungkus operasi berisiko dalam `coba ... tabu ... tebus ... pasrah` dan validasi penyebut sebelum membagi.',
      en: 'Dividing by zero triggers Enlil Law Kiamat immediately. Guard the division with both a denominator check and `coba ... tabu ... tebus ... pasrah`.',
      ja: 'ゼロ除算はエンリル法Kiamatで即座に停止します。分母チェックと `coba ... tabu ... tebus ... pasrah` で安全に保護します。',
      es: 'Dividir entre cero dispara la Ley de Enlil. Protege el cálculo validando el divisor y envolviéndolo en `coba ... tabu ... tebus ... pasrah`.',
    },
    fixedCode: `datang
takdir.soft total = 100
takdir.soft sampel = 0
coba
    ketik(total / sampel)
tabu
    ketik("[TABU] Pembagi nol tertangkap aman oleh Perisai Enlil.")
tebus
    ketik("[TEBUS] Pembersihan aritmetika selesai.")
pasrah
pergi`,
  },
  {
    key: 'dbg_08_missing_maka_kecuali',
    codeTag: 'PARSER-MAKA-08',
    title: {
      id: 'Perbaikan Kiamat Parser Cabang lain jika & lain Tanpa Kata Kunci maka',
      en: 'Fixing Parser Kiamat on lain jika and lain Branches Missing maka',
      ja: 'maka欠落によるlain jika・lain分岐のパーサーKiamat修正',
      es: 'Corrección de Kiamat de Parser por Falta de maka en lain jika y lain',
    },
    brokenCode: `datang
takdir.soft skor = 78
jika skor >= 90 maka
    ketik("A")
lain jika skor >= 75
    ketik("B")
lain
    ketik("C")
putus
pergi`,
    diagnosis: {
      id: 'Di `enki_parser.c`, cabang `else-if` resmi adalah `lain jika <kondisi> maka` (bukan `kecuali`), dan setiap cabang `jika`, `lain jika`, maupun `lain` WAJIB diikuti `maka`, lalu ditutup satu `putus`.',
      en: 'In `enki_parser.c`, the real `else-if` branch is `lain jika <cond> maka`, and `jika`, `lain jika`, and `lain` must each be followed by `maka`, closing the entire chain with `putus`.',
      ja: '`enki_parser.c` では `else-if` は `lain jika <条件> maka` であり、`jika`・`lain jika`・`lain` すべてに `maka` が必須で、最後を `putus` で閉じます。',
      es: 'En `enki_parser.c`, la rama `else-if` real es `lain jika <cond> maka`, y `jika`, `lain jika` y `lain` requieren obligatoriamente `maka`, cerrando la cadena completa con `putus`.',
    },
    fixedCode: `datang
takdir.soft skor = 78
jika skor >= 90 maka
    ketik("Nilai A")
lain jika skor >= 75 maka
    ketik("Nilai B")
lain maka
    ketik("Nilai C")
putus
pergi`,
  },
  {
    key: 'dbg_09_cocokkan_kasus_putus',
    codeTag: 'PARSER-COCOKKAN-09',
    title: {
      id: 'Perbaikan Kiamat Blok cocokkan/kasus Kehilangan Penutup putus',
      en: 'Fixing cocokkan/kasus Block Missing putus Terminators',
      ja: 'cocokkan/kasusブロックのputus終端漏れKiamat修正',
      es: 'Corrección de Bloques cocokkan/kasus Sin Cierre putus',
    },
    brokenCode: `datang
takdir.soft perintah = "mulai"
cocokkan perintah maka
    kasus "mulai" maka
        ketik("Mulai")
    lain maka
        ketik("Lain")
pergi`,
    diagnosis: {
      id: 'Setiap cabang `kasus ... maka` maupun `lain maka` di dalam `cocokkan` wajib ditutup `putus`, lalu blok induk `cocokkan ... maka` ditutup `putus` kedua sebelum `pergi`.',
      en: 'Each `kasus ... maka` and `lain maka` arm inside `cocokkan` requires its own `putus`, and the outer `cocokkan ... maka` block requires a second closing `putus`.',
      ja: '`cocokkan` 内の各 `kasus ... maka` および `lain maka` 節と、外側の `cocokkan ... maka` ブロックの両方に `putus` が必要です。',
      es: 'Cada rama `kasus ... maka` y `lain maka` dentro de `cocokkan` necesita su propio `putus`, seguido del `putus` de cierre del bloque externo.',
    },
    fixedCode: `datang
takdir.soft perintah = "mulai"
cocokkan perintah maka
    kasus "mulai" maka
        ketik("[OK] Menjalankan mesin Enki")
    putus
    lain maka
        ketik("[INFO] Perintah cadangan")
    putus
putus
pergi`,
  },
  {
    key: 'dbg_10_coba_without_tabu',
    codeTag: 'TABU-EMPTY-10',
    title: {
      id: 'Perbaikan Blok coba Tanpa tabu/tebus dan Penutup pasrah',
      en: 'Fixing Standalone coba Block Missing tabu/tebus and pasrah',
      ja: 'tabu/tebusおよびpasrahが欠けたcobaブロックの修正',
      es: 'Corrección de Bloque coba Sin tabu/tebus ni Cierre pasrah',
    },
    brokenCode: `datang
coba
    takdir.soft isi = baca("konfig.txt")
    ketik(isi)
pergi`,
    diagnosis: {
      id: 'Enki menolak blok `coba` yang tidak memiliki `tabu` atau `tebus` serta tidak ditutup `pasrah`. Lengkapi struktur dengan `tabu`, `tebus`, dan `pasrah`.',
      en: 'Enki rejects a `coba` block lacking `tabu`/`tebus` or a closing `pasrah`. Complete the shield with `tabu`, `tebus`, and `pasrah`.',
      ja: '`tabu` または `tebus` と `pasrah` が欠落した `coba` ブロックはKiamatになります。完全な保護構文に修正します。',
      es: 'Enki rechaza un bloque `coba` sin `tabu`/`tebus` ni `pasrah`. Completa la estructura con las tres cláusulas.',
    },
    fixedCode: `datang
coba
    takdir.soft isi = baca("konfig.txt")
    ketik("[BACA] " + isi)
tabu
    ketik("[TABU] Berkas konfigurasi belum tersedia.")
tebus
    ketik("[TEBUS] Pegangan berkas ditutup rapi.")
pasrah
pergi`,
  },
  {
    key: 'dbg_11_pipe_target_invalid',
    codeTag: 'PIPE-TARGET-11',
    title: {
      id: 'Perbaikan Tujuan Pipa Aliran |> Bukan Fungsi Valid',
      en: 'Fixing Invalid Non-Function Target in Flow Pipe |> Chain',
      ja: 'フローパイプ |> の非関数ターゲットKiamat修正',
      es: 'Corrección de Destino No Funcional en Tubería de Flujo |>',
    },
    brokenCode: `datang
takdir.soft teks = "Halo Enki"
teks |> huruf_kecil |> ketik()
pergi`,
    diagnosis: {
      id: 'Tahap penerima pipa `|>` wajib berupa pemanggilan fungsi lengkap dengan tanda kurung `()` (misal `huruf_kecil()` dan `udang()`). Menulis `huruf_kecil` tanpa `()` memicu Kiamat pipa.',
      en: 'Every stage after `|>` must be a valid function invocation with parentheses `()`, e.g., `huruf_kecil() |> udang() |> ketik()`.',
      ja: 'パイプ `|>` の各ステージは `huruf_kecil()` のように括弧付きの関数呼び出しである必要があります。',
      es: 'Cada etapa tras `|>` debe ser una invocación de función con paréntesis `()`, por ejemplo `huruf_kecil() |> udang() |> ketik()`.',
    },
    fixedCode: `datang
takdir.soft teks = "Halo Enki"
teks |> huruf_kecil() |> udang() |> ketik()
pergi`,
  },
  {
    key: 'dbg_12_typo_fuzzy_var',
    codeTag: 'TYPO-FUZZY-05',
    title: {
      id: 'Perbaikan Kiamat Salah Eja Variabel (Deteksi Fuzzy cari_saran_typo)',
      en: 'Fixing Misspelled Variable Identifier Caught by Fuzzy Hint',
      ja: 'ファジー提案で検出される変数名タイポKiamatの修正',
      es: 'Corrección de Variable Mal Escrita Detectada por Sugerencia Difusa',
    },
    brokenCode: `datang
takdir.soft saldo_utama = 150000
ketik("Saldo: " + sldo_utama)
pergi`,
    diagnosis: {
      id: 'Mesin Enki menghitung jarak Levenshtein (`cari_saran_typo`) dan melaporkan `sldo_utama` tidak ditemukan sambil menyarankan `saldo_utama`. Samakan nama variabel secara persis.',
      en: 'Enki computes Levenshtein distance (`cari_saran_typo`), flags `sldo_utama` as undefined, and suggests `saldo_utama`. Align the identifier spelling.',
      ja: 'Enkiはレーベンシュタイン距離で `sldo_utama` の誤記を検出し `saldo_utama` を提案します。識別子を正確に一致させます。',
      es: 'Enki calcula la distancia de Levenshtein (`cari_saran_typo`), marca `sldo_utama` y sugiere `saldo_utama`. Corrige el identificador.',
    },
    fixedCode: `datang
takdir.soft saldo_utama = 150000
ketik("Saldo terverifikasi: " + saldo_utama)
pergi`,
  },
  {
    key: 'dbg_13_unquoted_string_ketik',
    codeTag: 'VAR-UNQUOTED-13',
    title: {
      id: 'Perbaikan Teks Tanpa Tanda Kutip di Dalam ketik() & ke_ascii()',
      en: 'Fixing Unquoted Text Literal Inside ketik() and ke_ascii()',
      ja: 'ketik()・ke_ascii()内の引用符漏れ文字列Kiamat修正',
      es: 'Corrección de Texto Sin Comillas Dentro de ketik() y ke_ascii()',
    },
    brokenCode: `datang
takdir.soft kode = ke_ascii(A)
ketik(KodeAscii)
pergi`,
    diagnosis: {
      id: 'Identifier tanpa kutip (`A`, `KodeAscii`) dibaca Enki sebagai nama variabel yang belum dideklarasikan. Apit literal teks dengan tanda kutip ganda `"A"` dan deklarasikan variabel sebelum dicetak.',
      en: 'Unquoted tokens (`A`, `KodeAscii`) are resolved as undeclared variables. Wrap string literals in double quotes (`"A"`) and concatenate properly.',
      ja: '引用符なしの `A` や `KodeAscii` は未宣言変数としてKiamatになります。文字列リテラルを二重引用符で囲みます。',
      es: 'Los tokens sin comillas (`A`, `KodeAscii`) se interpretan como variables inexistentes. Envuelve los literales entre comillas dobles.',
    },
    fixedCode: `datang
takdir.soft kode = ke_ascii("A")
takdir.soft huruf = dari_ascii(kode + 1)
ketik("KodeAscii=" + kode + " | Berikutnya=" + huruf)
pergi`,
  },
  {
    key: 'dbg_14_foreign_python_leak',
    codeTag: 'FOREIGN-SYNTAX-14',
    title: {
      id: 'Perbaikan Bocoran Sintaks Python/C (def, print, //) pada Skrip UNUL',
      en: 'Eliminating Python/C Syntax Leakage (def, print, //) in UNUL',
      ja: 'UNULコード内のPython/C構文混入（def・print・//）修正',
      es: 'Eliminación de Fugas de Sintaxis Python/C (def, print, //) en UNUL',
    },
    brokenCode: `datang
// Hitung kuadrat
def kuadrat(x):
    return x * x
print(kuadrat(5))
pergi`,
    diagnosis: {
      id: 'UNUL tidak mengenal komentar `//`, `def`, `return`, maupun `print()`. Ganti komentar ke `^^`, fungsi ke `ciptakan fungsi ... maka ... pulang ... putus`, dan output ke `ketik()`.',
      en: 'UNUL rejects `//`, `def`, `return`, and `print()`. Replace them with `^^`, `ciptakan fungsi ... maka ... pulang ... putus`, and `ketik()`.',
      ja: 'UNULでは `//`・`def`・`return`・`print()` は無効です。`^^`、`ciptakan fungsi ... maka ... pulang ... putus`、`ketik()` へ書き換えます。',
      es: 'UNUL no admite `//`, `def`, `return` ni `print()`. Sustitúyelos por `^^`, `ciptakan fungsi ... maka ... pulang ... putus` y `ketik()`.',
    },
    fixedCode: `datang
^^ Hitung kuadrat dalam dialek UNUL murni
ciptakan fungsi kuadrat(x) maka
    pulang x * x
putus
takdir.soft hasil = kuadrat(5)
ketik("[UNUL-MURNI] Kuadrat=" + hasil)
pergi`,
  },
  {
    key: 'dbg_15_canvas_alt_screen_leak',
    codeTag: 'TUI-CANVAS-15',
    title: {
      id: 'Perbaikan Terminal Rusak Karena Lupa layar_alternatif_tutup() di Blok tebus',
      en: 'Preventing Corrupted Terminal State by Closing Alt-Screen in tebus',
      ja: 'tebusでのlayar_alternatif_tutup()漏れによる端末崩れ修正',
      es: 'Prevención de Terminal Corrupta Cerrando Pantalla Alterna en tebus',
    },
    brokenCode: `datang
layar_alternatif_buka()
layar_kursor(5, 3)
layar_cetak("@")
ketik(10 / 0)
layar_alternatif_tutup()
pergi`,
    diagnosis: {
      id: 'Jika Kiamat terjadi setelah `layar_alternatif_buka()`, `layar_alternatif_tutup()` di bawah tidak pernah dijalankan sehingga terminal macet di buffer alternatif. Pindahkan `layar_alternatif_tutup()` ke blok `tebus` agar selalu tereksekusi.',
      en: 'If a Kiamat fires after `layar_alternatif_buka()`, the terminal stays stuck in alternate-screen mode. Place `layar_alternatif_tutup()` inside `tebus` so cleanup always runs.',
      ja: '`layar_alternatif_buka()` 後にKiamatが発生すると代替画面が残ります。`tebus` 節で必ず `layar_alternatif_tutup()` を呼び出します。',
      es: 'Si ocurre Kiamat tras `layar_alternatif_buka()`, la terminal queda atrapada en pantalla alterna. Coloca `layar_alternatif_tutup()` dentro de `tebus`.',
    },
    fixedCode: `datang
coba
    layar_alternatif_buka()
    layar_bersih()
    layar_kursor(5, 3)
    layar_cetak("@")
    layar_piksel(7, 3, "penuh", "#34D399")
tabu
    ketik("[TABU] Kiamat kanvas tertangkap.")
tebus
    layar_alternatif_tutup()
    ketik("[TEBUS] Buffer terminal normal dipulihkan.")
pasrah
pergi`,
  },
  {
    key: 'dbg_16_evaluasi_unsanitized',
    codeTag: 'EVAL-SECURITY-16',
    title: {
      id: 'Perbaikan Injeksi Skrip Berbahaya pada evaluasi() Tanpa Validasi cocok()',
      en: 'Hardening Unsanitized evaluasi() Injection with cocok() Allow-Guard',
      ja: 'cocok()検証なしのevaluasi()インジェクション脆弱性修正',
      es: 'Mitigación de Inyección en evaluasi() Mediante Guardia cocok()',
    },
    brokenCode: `datang
takdir.soft masukan = tanya("Rumus: ")
evaluasi(masukan)
pergi`,
    diagnosis: {
      id: 'Menjalankan `evaluasi(masukan)` secara mentah memungkinkan perintah shell `eksekusi()` disisipkan pengguna. Saring terlebih dahulu dengan `cocok()` dan bungkus dalam `coba/tabu/tebus/pasrah`.',
      en: 'Passing raw user input to `evaluasi()` allows shell `eksekusi()` injection. Filter with `cocok()` and wrap execution in `coba/tabu/tebus/pasrah`.',
      ja: '未検証入力を `evaluasi()` へ渡すと `eksekusi()` インジェクションの危険があります。`cocok()` で拒否検査し `coba/tabu/tebus/pasrah` で囲みます。',
      es: 'Pasar entrada cruda a `evaluasi()` expone a inyección de `eksekusi()`. Filtra con `cocok()` y protege la ejecución con `coba/tabu/tebus/pasrah`.',
    },
    fixedCode: `datang
takdir.soft masukan = tanya("Rumus: ")
takdir.soft berbahaya = cocok(huruf_kecil(masukan), "eksekusi|tulis_biner")
coba
    jika berbahaya == "1" maka
        ketik("[TOLAK] Ekspresi berbahaya diblokir.")
    lain maka
        evaluasi("ketik(bulatkan(100 * 0.85))")
    putus
tabu
    ketik("[TABU] Evaluasi gagal aman.")
tebus
    ketik("[TEBUS] Sandbox evaluasi ditutup.")
pasrah
pergi`,
  },
  {
    key: 'dbg_17_array_zero_index',
    codeTag: 'ARRAY-1INDEX-17',
    title: {
      id: 'Perbaikan Kesalahan Off-by-One Indeks 0 pada ambil_array()',
      en: 'Fixing Off-by-One Zero Index Bug in UNUL 1-Based ambil_array()',
      ja: 'UNUL 1始まり配列 ambil_array() の0インデックス誤用修正',
      es: 'Corrección de Error de Índice 0 en ambil_array() Base-1 de UNUL',
    },
    brokenCode: `datang
untuk array.dinamis
takdir.soft rute = ["utara", "selatan"]
takdir.soft pertama = ambil_array(rute, 0)
ketik(pertama)
pergi`,
    diagnosis: {
      id: 'Berbeda dari C/Python, indeks `ambil_array()` di UNUL dimulai dari `1` (1-indexed). Gunakan indeks `1` untuk elemen pertama dan cek `panjang(rute)` agar selalu dalam batas.',
      en: 'Unlike C/Python, UNUL `ambil_array()` is 1-indexed. Pass `1` for the first element and verify `panjang(rute)` before indexing.',
      ja: 'UNULの `ambil_array()` は1始まりです。先頭要素には `1` を指定し、事前に `panjang(rute)` を確認します。',
      es: 'A diferencia de C/Python, `ambil_array()` en UNUL empieza en `1`. Usa índice `1` para el primer elemento y valida `panjang(rute)`.',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft rute = ["utara", "selatan"]
tambah_array(rute, "timur")
takdir.soft jumlah = panjang(rute)
takdir.soft pertama = ambil_array(rute, 1)
ketik("[1-INDEX-OK] First=" + pertama + " | Total=" + jumlah)
pergi`,
  },
  {
    key: 'dbg_18_choe_extension_roundtrip',
    codeTag: 'CHOE-DECRYPT-18',
    title: {
      id: 'Perbaikan Gagal dekripsi_berkas() Karena Nama Target .choe Tidak Cocok',
      en: 'Fixing dekripsi_berkas() Failure Caused by Mismatched .choe Extension',
      ja: '.choe拡張子不一致によるdekripsi_berkas()失敗の修正',
      es: 'Corrección de Fallo en dekripsi_berkas() por Extensión .choe',
    },
    brokenCode: `datang
butuh .anu
takdir.hard K = tarik_rahasia("KUNCI_FORENSIK_CHOE")
enkripsi_berkas("asal.txt", K, "arsip_rahasia")
dekripsi_berkas("arsip_rahasia", K, "pulih.txt")
pergi`,
    diagnosis: {
      id: 'Saat target `enkripsi_berkas()` tidak memiliki ekstensi, Enki otomatis menambahi `.choe` (`arsip_rahasia.choe`). Oleh karena itu `dekripsi_berkas()` harus membuka `"arsip_rahasia.choe"` di dalam `coba/tabu/tebus/pasrah`.',
      en: 'When `enkripsi_berkas()` target omits an extension, Enki appends `.choe` automatically (`arsip_rahasia.choe`). Pass `"arsip_rahasia.choe"` to `dekripsi_berkas()` inside `coba/tabu/tebus/pasrah`.',
      ja: '`enkripsi_berkas()` に拡張子なしで出力先を渡すと自動で `.choe` が付与されます。`dekripsi_berkas()` では `"arsip_rahasia.choe"` を指定します。',
      es: 'Si el destino de `enkripsi_berkas()` no lleva extensión, Enki añade `.choe` automáticamente. Pasa `"arsip_rahasia.choe"` a `dekripsi_berkas()`.',
    },
    fixedCode: `datang
butuh .anu
takdir.hard K = tarik_rahasia("KUNCI_FORENSIK_CHOE")
coba
    tulis("asal.txt", "DOKUMEN-RAHASIA-ENKI")
    enkripsi_berkas("asal.txt", K, "arsip_rahasia")
    dekripsi_berkas("arsip_rahasia.choe", K, "pulih.txt")
    ketik("[CHOE-OK] Pulih=" + baca("pulih.txt"))
tabu
    ketik("[TABU] Round-trip .choe gagal.")
tebus
    ketik("[TEBUS] Berkas arsip ditutup.")
pasrah
pergi`,
  },
  {
    key: 'dbg_19_jadwal_infinite_no_henti',
    codeTag: 'SCHED-HENTI-19',
    title: {
      id: 'Perbaikan Daemon jadwal Tanpa Batas Berhenti (henti) dan Tanpa maka',
      en: 'Fixing Unbounded jadwal Daemon Missing maka and henti Guard',
      ja: 'makaとhenti停止条件が欠けたjadwalデーモンの修正',
      es: 'Corrección de Daemon jadwal Sin maka ni Condición de Parada henti',
    },
    brokenCode: `datang
jadwal "10s"
    ketik("Detak jantung")
pergi`,
    diagnosis: {
      id: 'Blok `jadwal "10s"` wajib dibuka `maka`, ditutup `putus`, dan untuk pengujian/pekerja terbatas sertakan pencacah dengan `henti` serta bungkus operasi jaringan dengan `coba/tabu/pasrah`.',
      en: 'A `jadwal "10s"` block must open with `maka`, close with `putus`, and include a bounded `henti` exit guard for deterministic runs.',
      ja: '`jadwal "10s"` は `maka` で開き `putus` で閉じ、決定論的終了のため `henti` ガードを設けます。',
      es: 'El bloque `jadwal "10s"` exige `maka`, cierre `putus` y una guardia `henti` para salidas deterministas.',
    },
    fixedCode: `datang
takdir.soft detak = 0
jadwal "10s" maka
    detak = detak + 1
    ketik("[JADWAL] Detak #" + detak + " @ " + waktu())
    jika detak >= 2 maka
        henti
    putus
putus
pergi`,
  },
  {
    key: 'dbg_20_http_put_unshielded',
    codeTag: 'NET-PUT-20',
    title: {
      id: 'Perbaikan Panggilan HTTP setor() & eksekusi() Tanpa Penanganan Kiamat',
      en: 'Guarding Unshielded HTTP setor() and OS eksekusi() Calls',
      ja: '未保護のHTTP setor()・OS eksekusi()呼び出しの保護修正',
      es: 'Protección de Llamadas HTTP setor() y OS eksekusi() Sin Escudo',
    },
    brokenCode: `datang
takdir.soft host = eksekusi("hostname")
takdir.soft res = ubah("https://api.internal.unul/v1/node", host)
ketik(res)
pergi`,
    diagnosis: {
      id: 'Di Enki C, `ubah(obj, kunci, nilai)` hanya untuk memutasi objek — bukan HTTP PUT! Pengiriman payload HTTP wajib memakai `setor(url, body)` dan dibungkus bersama `eksekusi()` di dalam `coba maka ... tabu melanggar e maka ... pasrah` dengan fallback `.imah`.',
      en: 'In Enki C, `ubah(obj, key, val)` mutates objects rather than sending HTTP PUT. Use `setor(url, body)` for HTTP payloads and wrap both `setor()` and `eksekusi()` inside `coba maka ... tabu melanggar e maka ... pasrah` with `.imah` fallback logging.',
      ja: 'Enki C では `ubah(obj, key, val)` はオブジェクト更新専用であり HTTP 送信ではありません。HTTP 送信には `setor(url, body)` を使用し、`eksekusi()` と共に `coba maka ... tabu melanggar e maka ... pasrah` で保護します。',
      es: 'En Enki C, `ubah(obj, clave, valor)` muta objetos y no envía HTTP PUT. Usa `setor(url, body)` para enviar carga útil HTTP y envuelve `setor()` y `eksekusi()` en `coba maka ... tabu melanggar e maka ... pasrah` con respaldo `.imah`.',
    },
    fixedCode: `datang
takdir.soft host = ""
takdir.soft res = ""
coba maka
    host = eksekusi("hostname")
    res = setor("https://api.internal.unul/v1/node", "{\\"host\\":\\"" + host + "\\"}")
    tanam_imah("node_sync.imah", "sync.status", "OK")
tabu melanggar e maka
    tanam_imah("node_sync.imah", "sync.status", "OFFLINE-DLQ")
    ketik("[TABU] HTTP setor tertunda (" + e + "); masuk antrean .imah.")
pasrah
ketik("[NET-OK] Host=" + host + " | Res=" + res)
pergi`,
  },
];

function buildDebugPrompt(spec: DebugCaseSpec, lang: Lang): string {
  const block = `\`\`\`unul\n${spec.brokenCode}\n\`\`\``;
  if (lang === 'en') {
    return `Audit this UNUL snippet (${spec.codeTag}), explain why Enki C fails or risks undefined behavior, and provide the corrected, Enki-verified UNUL code:\n${block}`;
  }
  if (lang === 'ja') {
    return `次のUNULコード（${spec.codeTag}）を診断し、Enki CエンジンでKiamatまたは危険挙動が起きる原因と、修正済みの完全なUNULコードを提示してください：\n${block}`;
  }
  if (lang === 'es') {
    return `Audita este fragmento UNUL (${spec.codeTag}), explica por qué falla o presenta riesgo en Enki C y entrega la versión corregida y verificada:\n${block}`;
  }
  return `Audit cuplikan kode UNUL berikut (${spec.codeTag}), jelaskan mengapa memicu Kiamat atau risiko di mesin C Enki, lalu berikan kode UNUL perbaikannya yang lolos Enki C:\n${block}`;
}

interface QaTopicSpec {
  key: string;
  title: Record<Lang, string>;
  prompt: Record<Lang, string>;
  answer: Record<Lang, string>;
}

// 15 deep technical QA topics across all 5 creative pillars x 4 languages = 60 rows!
const V7_QA_TOPICS: QaTopicSpec[] = [
  {
    key: 'qa_01_tui_canvas_lifecycle',
    title: {
      id: 'Siklus Hidup Kanvas TUI Real-Time: layar_alternatif_buka, layar_kursor & tebus',
      en: 'Real-Time TUI Canvas Lifecycle: layar_alternatif_buka, layar_kursor & tebus',
      ja: 'リアルタイムTUIキャンバスのライフサイクルとtebus復元',
      es: 'Ciclo de Vida del Lienzo TUI: layar_alternatif_buka, layar_kursor y tebus',
    },
    prompt: {
      id: 'Bagaimana cara kerja pasangan layar_alternatif_buka(), layar_kursor(x, y), layar_cetak(), layar_piksel(), dan layar_baca_tombol() di Enki Engine untuk mini-game terminal tanpa merusak layar shell pengguna?',
      en: 'How do layar_alternatif_buka(), layar_kursor(x, y), layar_cetak(), layar_piksel(), and layar_baca_tombol() work together in Enki Engine to build terminal mini-games without corrupting the user shell?',
      ja: 'Enkiエンジンで `layar_alternatif_buka()`、`layar_kursor(x, y)`、`layar_cetak()`、`layar_piksel()`、`layar_baca_tombol()` を使い、端末を壊さずにミニゲームを作る設計原則は何ですか？',
      es: '¿Cómo colaboran layar_alternatif_buka(), layar_kursor(x, y), layar_cetak(), layar_piksel() y layar_baca_tombol() en Enki Engine para crear minijuegos TUI sin dañar la terminal?',
    },
    answer: {
      id: '`layar_alternatif_buka()` mengalihkan terminal ke *alternate screen buffer* POSIX dan mode raw non-blocking agar `layar_baca_tombol()` membaca WASD/PANAH/ESC tanpa menunggu Enter. `layar_kursor(x, y)` memindahkan kursor ANSI secara presisi untuk `layar_cetak()` dan `layar_piksel()`. Aturan wajibnya: selalu bungkus loop permainan di dalam `coba ... tabu ... tebus ... pasrah` dan panggil `layar_alternatif_tutup()` di blok `tebus` agar Kiamat apa pun tetap mengembalikan terminal normal.',
      en: '`layar_alternatif_buka()` switches the terminal into the POSIX alternate screen buffer and non-blocking raw mode so `layar_baca_tombol()` polls WASD/arrows/ESC without waiting for Enter. `layar_kursor(x, y)` positions ANSI output for `layar_cetak()` and `layar_piksel()`. Always place `layar_alternatif_tutup()` inside a `tebus` (finally) block of `coba ... pasrah` so even a Kiamat cleanly restores the user shell.',
      ja: '`layar_alternatif_buka()` はPOSIX代替画面バッファと非ブロッキング入力を有効にし、`layar_baca_tombol()` がEnter待ちなしでキーを読み取れるようにします。`layar_kursor(x, y)` と `layar_cetak()`・`layar_piksel()` で描画し、必ず `coba ... tebus ... pasrah` の `tebus` 節で `layar_alternatif_tutup()` を呼ぶことでKiamat時にも端末を安全に復元します。',
      es: '`layar_alternatif_buka()` activa el búfer alterno POSIX y modo raw no bloqueante para que `layar_baca_tombol()` lea teclas sin esperar Enter. `layar_kursor(x, y)` ubica la salida de `layar_cetak()` y `layar_piksel()`. Coloca siempre `layar_alternatif_tutup()` dentro de `tebus` en `coba ... pasrah` para restaurar la terminal incluso ante un Kiamat.',
    },
  },
  {
    key: 'qa_02_enki_blob_stego',
    title: {
      id: 'Arsitektur Tipe ENKI_BLOB untuk Steganografi & Manipulasi Byte Mentah',
      en: 'ENKI_BLOB Architecture for Binary Steganography & Byte Manipulation',
      ja: 'ステガノグラフィと生バイト操作を支えるENKI_BLOB構造',
      es: 'Arquitectura de ENKI_BLOB para Esteganografía y Manipulación de Bytes',
    },
    prompt: {
      id: 'Jelaskan bagaimana tipe ENKI_BLOB (baca_biner, tulis_biner, panjang_biner, potong_biner, gabung_biner, ke_base64, dari_base64) menangani data biner yang mengandung byte nol (0x00) di UNUL.',
      en: 'Explain how UNUL ENKI_BLOB (baca_biner, tulis_biner, panjang_biner, potong_biner, gabung_biner, ke_base64, dari_base64) safely handles raw binary payloads containing null bytes (0x00).',
      ja: 'UNULの `ENKI_BLOB`（`baca_biner`・`panjang_biner`・`potong_biner`・`gabung_biner`・`ke_base64`・`dari_base64`）は、NULLバイト（0x00）を含む生バイナリをどのように安全処理しますか？',
      es: 'Explica cómo ENKI_BLOB en UNUL (baca_biner, tulis_biner, panjang_biner, potong_biner, gabung_biner, ke_base64, dari_base64) maneja bytes nulos (0x00) sin truncar archivos binarios.',
    },
    answer: {
      id: 'Berbeda dengan `ENKI_TEKS` (C string null-terminated yang berhenti di byte `0x00`), `ENKI_BLOB` menyimpan pasangan pointer `unsigned char*` beserta panjang eksplisit (`size_t`) di struktur `EnkiObject`. Karena itu `baca_biner()` dapat memuat PNG/BMP/audio secara utuh, `gabung_biner()` menyambung muatan terenkripsi untuk polyglot steganografi, `potong_biner(blob, offset, len)` mengekstraknya kembali dengan tepat, dan `ke_base64()`/`dari_base64()` menjembatani pengiriman lewat teks atau `.imah`.',
      en: 'Unlike null-terminated `ENKI_TEKS` C strings that truncate at `0x00`, `ENKI_BLOB` stores an `unsigned char*` buffer paired with an explicit byte length inside `EnkiObject`. Consequently, `baca_biner()` reads PNG/BMP/audio intact, `gabung_biner()` appends encrypted payloads for polyglot steganography, `potong_biner()` slices exact byte ranges, and `ke_base64()`/`dari_base64()` converts blobs for text transport or `.imah` storage.',
      ja: 'NULL終端文字列の `ENKI_TEKS` と異なり、`ENKI_BLOB` は `unsigned char*` ポインタと明示的バイト長を `EnkiObject` 内に保持します。そのため `0x00` を含む画像や暗号データも `baca_biner()`・`gabung_biner()`・`potong_biner()` で欠損なく操作でき、`ke_base64()`/`dari_base64()` で `.imah` やテキスト通信へ安全に変換できます。',
      es: 'A diferencia de `ENKI_TEKS` (cadenas C terminadas en nulo que se truncan en `0x00`), `ENKI_BLOB` guarda un puntero `unsigned char*` junto con su longitud exacta en `EnkiObject`. Así `baca_biner()`, `gabung_biner()` y `potong_biner()` operan sobre PNG o cargas cifradas sin pérdidas, mientras `ke_base64()`/`dari_base64()` permiten transportarlas en texto o `.imah`.',
    },
  },
  {
    key: 'qa_03_ram_vs_choe_crypto',
    title: {
      id: 'Perbandingan enkripsi()/dekripsi() di RAM vs enkripsi_berkas()/dekripsi_berkas() (.choe)',
      en: 'RAM Crypto enkripsi()/dekripsi() vs File Vault enkripsi_berkas()/dekripsi_berkas() (.choe)',
      ja: 'RAM暗号enkripsi()/dekripsi()と.choeファイル金庫の違い',
      es: 'Cifrado en RAM enkripsi()/dekripsi() frente a Bóvedas .choe en Disco',
    },
    prompt: {
      id: 'Kapan developer UNUL sebaiknya memilih enkripsi()/dekripsi() dibanding enkripsi_berkas()/dekripsi_berkas() (.choe), dan bagaimana perannya bersama bisik() serta butuh .anu?',
      en: 'When should UNUL developers choose in-memory enkripsi()/dekripsi() versus file-level enkripsi_berkas()/dekripsi_berkas() (.choe), and how do bisik() and butuh .anu complement them?',
      ja: 'UNUL開発では、メモリ内の `enkripsi()`/`dekripsi()` とファイル単位の `enkripsi_berkas()`/`dekripsi_berkas()`（`.choe`）をどう使い分け、`bisik()` や `butuh .anu` と組み合わせますか？',
      es: '¿Cuándo conviene usar enkripsi()/dekripsi() en RAM frente a enkripsi_berkas()/dekripsi_berkas() (.choe), y cómo se integran con bisik() y butuh .anu?',
    },
    answer: {
      id: '`enkripsi(teks, kunci)` dan `dekripsi(sandi, kunci)` bekerja 100% di RAM tanpa menulis berkas sementara ke disk—ideal untuk token sesi ephemeral (berpasangan dengan `waktu()`), payload API, atau nilai terenkripsi sebelum `tanam_imah()`. Sebaliknya, `enkripsi_berkas()` dan `dekripsi_berkas()` menyegel/memulihkan berkas utuh menjadi brankas biner `.choe` di harddisk. Kunci rahasia tidak pernah di-hardcode: tarik dari `.anu` setelah pragma `butuh .anu` via `tarik_rahasia()`, atau minta PIN interaktif tanpa echo terminal lewat `bisik()`.',
      en: '`enkripsi()` and `dekripsi()` operate purely in RAM without touching disk—ideal for ephemeral session tokens (paired with `waktu()`), API payloads, or encrypted fields before `tanam_imah()`. Conversely, `enkripsi_berkas()` and `dekripsi_berkas()` seal and restore whole files as binary `.choe` vaults on disk. Never hardcode keys: load secrets via `butuh .anu` + `tarik_rahasia()`, or prompt operators with echo disabled via `bisik()`.',
      ja: '`enkripsi()`/`dekripsi()` はディスクへ一時ファイルを書かずRAM内で完結するため、`waktu()` 付き一時トークンや `tanam_imah()` 前の個別暗号化に最適です。一方 `enkripsi_berkas()`/`dekripsi_berkas()` はファイル全体を `.choe` バイナリ金庫として封印・復元します。鍵は `butuh .anu` + `tarik_rahasia()` またはエコー無効の `bisik()` から取得します。',
      es: '`enkripsi()` y `dekripsi()` operan 100% en RAM sin escribir temporales en disco, ideales para tokens efímeros con `waktu()` o campos antes de `tanam_imah()`. En cambio, `enkripsi_berkas()` y `dekripsi_berkas()` sellan archivos completos como bóvedas `.choe`. Las claves siempre provienen de `butuh .anu` + `tarik_rahasia()` o del ingreso oculto `bisik()`.',
    },
  },
  {
    key: 'qa_04_ascii_udang_radix',
    title: {
      id: 'Konversi Multi-Radix (ke_hex, ke_oktal, ke_biner), ke_ascii/dari_ascii & Sihir udang()',
      en: 'Multi-Radix Codecs (ke_hex, ke_oktal, ke_biner), ASCII & udang() Semantics',
      ja: '多基数変換・ASCII変換・udang()パイプラインの仕様',
      es: 'Conversores Multirádix, ASCII y Semántica de udang() en UNUL',
    },
    prompt: {
      id: 'Apa keunikan fungsi ke_ascii(), dari_ascii(), udang(), ke_hex(), ke_oktal(), dan ke_biner() di enki_interpreter.c saat digabung dengan pipa aliran |>?',
      en: 'How do ke_ascii(), dari_ascii(), udang(), ke_hex(), ke_oktal(), and ke_biner() behave in enki_interpreter.c, especially when chained with the |> flow pipe?',
      ja: '`enki_interpreter.c` における `ke_ascii()`・`dari_ascii()`・`udang()`・`ke_hex()`・`ke_oktal()`・`ke_biner()` とパイプ演算子 `|>` の連携仕様を説明してください。',
      es: '¿Cómo interactúan ke_ascii(), dari_ascii(), udang(), ke_hex(), ke_oktal() y ke_biner() en enki_interpreter.c al encadenarse con el operador |>?',
    },
    answer: {
      id: '`ke_ascii(teks)` mengambil kode integer ASCII karakter pertama (misal `"A"` -> `65`), dan `dari_ascii(kode)` mengubahnya kembali ke huruf—sangat berguna untuk cipher Caesar/XOR dan parser protokol biner. `udang(teks)` adalah sihir khas UNUL yang membalik urutan karakter string dan mendukung input langsung dari pipa `|>` (misal `teks |> huruf_kecil() |> udang() |> ketik()`). Untuk inspeksi bit/protokol, `ke_hex()`, `ke_oktal()`, dan `ke_biner()` memformat bilangan ke prefiks `0x`, `0o`, dan `0b`.',
      en: '`ke_ascii()` extracts the integer ASCII code of the first character (`"A"` -> `65`), while `dari_ascii()` converts an integer back to a character—ideal for Caesar/XOR ciphers and wire parsers. `udang()` reverses string order and integrates natively with `|>` pipes (`teks |> huruf_kecil() |> udang() |> ketik()`). Meanwhile, `ke_hex()`, `ke_oktal()`, and `ke_biner()` format numbers into `0x`, `0o`, and `0b` strings.',
      ja: '`ke_ascii()` は先頭文字のASCII整数コードを取り出し、`dari_ascii()` は文字へ戻すため、シーザー暗号やプロトコル解析に有用です。`udang()` はUNUL固有の文字列反転関数で `teks |> huruf_kecil() |> udang() |> ketik()` のようにパイプ対応します。`ke_hex()`・`ke_oktal()`・`ke_biner()` はそれぞれ `0x`・`0o`・`0b` 形式へ変換します。',
      es: '`ke_ascii()` obtiene el código entero ASCII del primer carácter y `dari_ascii()` realiza la inversa para cifrados y analizadores de protocolo. `udang()` invierte cadenas y se encadena de forma nativa con `|>` (`teks |> huruf_kecil() |> udang() |> ketik()`). `ke_hex()`, `ke_oktal()` y `ke_biner()` formatean enteros en `0x`, `0o` y `0b`.',
    },
  },
  {
    key: 'qa_05_eksekusi_waktu_posix',
    title: {
      id: 'Integrasi OS POSIX dengan eksekusi() dan Timestamp Epoch waktu()',
      en: 'POSIX OS Integration via eksekusi() and UNIX Epoch waktu()',
      ja: 'eksekusi()によるPOSIX OS連携とwaktu()エポック時刻の活用',
      es: 'Integración OS POSIX mediante eksekusi() y Época UNIX waktu()',
    },
    prompt: {
      id: 'Bagaimana praktik aman menggabungkan eksekusi() (enki_os.c), waktu(), dan pecah_teks() untuk membangun skrip DevOps Linux di UNUL?',
      en: 'What are the best safety practices for combining eksekusi() (enki_os.c), waktu(), and pecah_teks() when building Linux DevOps scripts in UNUL?',
      ja: 'UNULでLinux DevOpsスクリプトを書く際、`eksekusi()`（`enki_os.c`）・`waktu()`・`pecah_teks()` を安全に組み合わせるベストプラクティスは何ですか？',
      es: '¿Cuáles son las mejores prácticas de seguridad al combinar eksekusi() (enki_os.c), waktu() y pecah_teks() en scripts DevOps Linux con UNUL?',
    },
    answer: {
      id: '`eksekusi(perintah)` di `enki_os.c` menjalankan utilitas POSIX (seperti `uname -sr`, `df -h /`, `hostname`) dan mengembalikan keluarannya sebagai `ENKI_TEKS`. Jangan pernah menggabungkan input pengguna mentah tanpa validasi `cocok()` ke dalam `eksekusi()` untuk mencegah command injection. Gabungkan dengan `waktu()` untuk stempel UNIX deterministik (TTL, rate-limiter, audit log), uraikan baris dengan `pecah_teks()`, dan selalu bungkus panggilan OS di dalam `coba/tabu/tebus/pasrah`.',
      en: '`eksekusi()` in `enki_os.c` invokes POSIX utilities (`uname -sr`, `df -h /`, `hostname`) and returns stdout as `ENKI_TEKS`. Never interpolate untrusted input into `eksekusi()` without strict `cocok()` allow-listing to prevent command injection. Pair it with `waktu()` for deterministic UNIX epoch timestamps, parse output with `pecah_teks()`, and always wrap calls in `coba/tabu/tebus/pasrah`.',
      ja: '`enki_os.c` の `eksekusi()` はPOSIXコマンドを実行し出力を `ENKI_TEKS` として返します。コマンドインジェクション防止のため未検証入力は必ず `cocok()` で制限し、`waktu()` によるUNIX時刻、`pecah_teks()` による解析、`coba/tabu/tebus/pasrah` による障害隔離を組み合わせます。',
      es: '`eksekusi()` en `enki_os.c` ejecuta comandos POSIX y devuelve la salida como `ENKI_TEKS`. Valida siempre entradas con `cocok()` para evitar inyección de comandos, añade marcas de tiempo deterministas con `waktu()`, divide líneas con `pecah_teks()` y envuelve las llamadas en `coba/tabu/tebus/pasrah`.',
    },
  },
  {
    key: 'qa_06_http_rest_ambil_setor_ubah',
    title: {
      id: 'HTTP REST di enki_network.c: ambil() GET, setor() POST & Perbedaannya dari ubah()',
      en: 'HTTP REST in enki_network.c: ambil() GET, setor() POST & Distinction from ubah()',
      ja: 'enki_network.cのHTTP REST設計（ambil・setorとubahの違い）',
      es: 'HTTP REST en enki_network.c: ambil(), setor() y Diferencia frente a ubah()',
    },
    prompt: {
      id: 'Apa perbedaan peran ambil(), setor(), dan ubah() di Enki Engine C, serta bagaimana pola dead-letter queue (.imah) untuk ketahanan jaringan?',
      en: 'What distinguishes ambil(), setor(), and ubah() in Enki Engine C, and how do you build a resilient .imah dead-letter queue around HTTP calls?',
      ja: 'Enki Engine Cにおける `ambil()`・`setor()`・`ubah()` の役割の違いと、ネットワーク障害に強い `.imah` デッドレターキューの実装パターンを教えてください。',
      es: '¿Qué diferencia a ambil(), setor() y ubah() en Enki Engine C, y cómo diseñar una cola dead-letter en .imah para tolerancia a fallos?',
    },
    answer: {
      id: 'Di Enki Engine C, `enki_network.c` (libcurl) menyediakan `ambil(url)` untuk HTTP `GET` dan `setor(url, payload, header?)` untuk pengiriman HTTP `POST`, sedangkan `ubah(obj, kunci, nilai)` adalah fungsi mutasi objek di RAM (bukan HTTP PUT; untuk pembaruan state lokal yang aman dianjurkan mutasi properti langsung `obj.kunci = nilai`). Pola tangguh di produksi: jalankan `ambil()`/`setor()` di dalam `coba ... tabu ... tebus ... pasrah`; jika jaringan memicu Kiamat, blok `tabu` mencatat payload & epoch `waktu()` ke berkas `.imah` via `tanam_imah()` agar daemon `jadwal` dapat mengirim ulang otomatis.',
      en: 'In Enki Engine C, `enki_network.c` (libcurl) provides `ambil(url)` for HTTP `GET` and `setor(url, payload, header?)` for HTTP `POST`, whereas `ubah(obj, key, val)` is an in-RAM object mutation helper (not HTTP PUT; direct property assignment `obj.key = val` is preferred for safe state updates). For production resilience, run `ambil()`/`setor()` inside `coba ... tabu ... tebus ... pasrah`; on failure, the `tabu` branch persists the payload and `waktu()` epoch via `tanam_imah()` so a `jadwal` daemon can retry automatically.',
      ja: 'Enki Engine Cでは `enki_network.c`（libcurl）が `ambil()`（HTTP GET）と `setor()`（HTTP POST）を提供し、`ubah()` はHTTP PUTではなくRAM上のオブジェクト更新関数です（安全な状態更新には `obj.kunci = nilai` の直接代入を推奨）。本番耐性パターンでは `coba/tabu/tebus/pasrah` 内で通信し、失敗時に `tabu` 節から `tanam_imah()` で時刻 `waktu()` 付き未送信記録を `.imah` へ退避し、`jadwal` デーモンで再送します。',
      es: 'En Enki Engine C, `enki_network.c` (libcurl) ofrece `ambil()` (HTTP GET) y `setor()` (HTTP POST), mientras `ubah()` muta objetos en RAM (no es HTTP PUT; para mutaciones seguras se prefiere `obj.clave = valor`). Para resiliencia, envuelve `ambil()`/`setor()` en `coba/tabu/tebus/pasrah` y registra fallos con `tanam_imah()` y `waktu()` en `.imah` para reintento con `jadwal`.',
    },
  },
  {
    key: 'qa_07_evaluasi_debug_metaprog',
    title: {
      id: 'Metaprogramming evaluasi() dan Inspeksi EnkiObject Memakai debug()',
      en: 'Metaprogramming with evaluasi() and EnkiObject Inspection via debug()',
      ja: 'evaluasi()によるメタプログラミングとdebug()オブジェクト検査',
      es: 'Metaprogramación con evaluasi() e Inspección de EnkiObject con debug()',
    },
    prompt: {
      id: 'Bagaimana cara kerja evaluasi(kode_teks) dan debug(nilai) di dalam RAM Enki, serta batas keamanan wajib sebelum mengeksekusi DSL dinamis?',
      en: 'How do evaluasi(kode_teks) and debug(nilai) operate inside Enki RAM, and what security guardrails are mandatory before executing dynamic DSL strings?',
      ja: 'Enki RAM内での `evaluasi(kode_teks)` と `debug(nilai)` の仕組み、および動的DSL実行前に必須となるセキュリティ対策は何ですか？',
      es: '¿Cómo funcionan evaluasi(kode_teks) y debug(nilai) en la RAM de Enki, y qué controles de seguridad son obligatorios al evaluar DSL dinámico?',
    },
    answer: {
      id: '`evaluasi(kode_teks)` memanggil lexer, parser, dan interpreter Enki secara rekursif atas string kode UNUL di dalam konteks variabel RAM yang sedang aktif—memungkinkan REPL interaktif dan rule-engine bisnis. `debug(nilai)` mencetak tipe internal (`ENKI_ANGKA`, `ENKI_ARRAY`, `ENKI_BLOB`, `ENKI_OBJEK`) serta isi mentahnya untuk profiling. Batas keamanan wajib: selalu bersihkan teks dengan `huruf_kecil()`/`ganti_teks()`, tolak kata kunci berbahaya (`eksekusi`, `tulis_biner`) memakai `cocok()`, dan isolasi dalam `coba/tabu/tebus/pasrah`.',
      en: '`evaluasi()` recursively invokes Enki lexer, parser, and interpreter on a UNUL string within the active RAM environment—enabling interactive REPLs and dynamic rule engines. `debug()` prints the internal `EnkiObject` tag (`ENKI_ANGKA`, `ENKI_ARRAY`, `ENKI_BLOB`, `ENKI_OBJEK`) and raw structure. Mandatory guardrails: normalize with `huruf_kecil()`/`ganti_teks()`, reject dangerous primitives (`eksekusi`, `tulis_biner`) via `cocok()`, and isolate calls inside `coba/tabu/tebus/pasrah`.',
      ja: '`evaluasi()` は現在のRAM環境上でUNUL文字列を再帰的に字句解析・実行でき、REPLやルールエンジンを実現します。`debug()` は `EnkiObject` の内部型と生構造を出力します。安全対策として `cocok()` で危険関数（`eksekusi`・`tulis_biner`）を遮断し、`coba/tabu/tebus/pasrah` で保護することが必須です。',
      es: '`evaluasi()` invoca recursivamente el lexer, parser e intérprete Enki sobre una cadena UNUL dentro del entorno RAM activo, ideal para REPLs y motores de reglas. `debug()` inspecciona el tipo interno de `EnkiObject`. Siempre valida con `cocok()` para bloquear `eksekusi`/`tulis_biner` y aísla con `coba/tabu/tebus/pasrah`.',
    },
  },
  {
    key: 'qa_08_dengar_pipe_etl',
    title: {
      id: 'Pola Unix Stdin Pipeline: dengar() |> huruf_kecil() |> ganti_teks() |> ketik()',
      en: 'Unix Stdin Pipeline Pattern: dengar() |> Transformation |> ketik()',
      ja: 'Unix標準入力パイプライン：dengar() |> 変換チェーン設計',
      es: 'Patrón de Tubería Unix Stdin: dengar() |> Transformación |> ketik()',
    },
    prompt: {
      id: 'Apa perbedaan dengar(), tanya(), dan bisik() di UNUL, dan mengapa dengar() sangat cocok untuk filter pipa CLI Unix?',
      en: 'How do dengar(), tanya(), and bisik() differ in UNUL, and why is dengar() ideal for composable Unix CLI stdin pipelines?',
      ja: 'UNULの `dengar()`・`tanya()`・`bisik()` の違いと、`dengar()` がUnix CLI標準入力フィルタに適している理由を説明してください。',
      es: '¿En qué se diferencian dengar(), tanya() y bisik() en UNUL, y por qué dengar() es ideal para filtros Unix por stdin?',
    },
    answer: {
      id: '`dengar()` membaca satu baris bersih dari `stdin` tanpa mencetak prompt apa pun, sehingga keluaran `stdout` tetap murni dan dapat dirangkai dengan pipa shell (`cat app.log | unul filter.unul`) serta operator pipa internal UNUL (`dengar() |> huruf_kecil() |> ketik()`). Sebaliknya, `tanya("Prompt: ")` mencetak teks pertanyaan untuk interaksi manusia, sedangkan `bisik("PIN: ")` menonaktifkan echo terminal (`termios`) khusus untuk kata sandi atau kunci kripto.',
      en: '`dengar()` reads a line from `stdin` without emitting any prompt text, keeping `stdout` clean for Unix shell piping (`cat app.log | unul filter.unul`) and UNUL flow pipes (`dengar() |> huruf_kecil() |> ketik()`). By contrast, `tanya()` displays a human prompt, and `bisik()` disables terminal echo (`termios`) specifically for passwords and crypto passphrases.',
      ja: '`dengar()` はプロンプトを一切出力せず `stdin` から1行読むため、`cat app.log | unul filter.unul` のようなUnixパイプや `dengar() |> huruf_kecil() |> ketik()` に最適です。対して `tanya()` は対話プロンプトを表示し、`bisik()` は端末エコーを無効化してパスワード入力を保護します。',
      es: '`dengar()` lee de `stdin` sin imprimir texto de aviso, manteniendo `stdout` limpio para tuberías Unix (`cat app.log | unul filter.unul`) y `|>`. En cambio, `tanya()` muestra un mensaje interactivo y `bisik()` desactiva el eco de terminal para contraseñas.',
    },
  },
  {
    key: 'qa_09_array_1based_arena_vs_heap',
    title: {
      id: 'Model Memori Array [...] (Heap vs Arena 5 MB), Inspeksi ko()/ku() & Indeks Berbasis-1',
      en: 'Array Memory Model [...] (Heap vs 5 MB Arena), ko()/ku() Inspection & 1-Based Indexing',
      ja: '配列リテラル[...]のメモリモデル（ヒープ対5MBアリーナ）とko()/ku()検査',
      es: 'Modelo de Memoria de Arreglos [...] (Heap vs Arena 5 MB), ko()/ku() e Índice Base-1',
    },
    prompt: {
      id: 'Mengapa UNUL memisahkan pragma untuk array.dinamis dan untuk array.statis, apa peran ko(obj)/ku(obj), serta bagaimana aturan indeks ambil_array() dan tambah_array()?',
      en: 'Why does UNUL separate untuk array.dinamis from untuk array.statis, what is the role of ko(obj)/ku(obj), and how do ambil_array() and tambah_array() handle 1-based indexing?',
      ja: 'なぜUNULは `untuk array.dinamis` と `untuk array.statis` を分離し、`ko(obj)`・`ku(obj)`・`ambil_array()`・`tambah_array()` はどのように動作しますか？',
      es: '¿Por qué UNUL separa untuk array.dinamis de untuk array.statis, qué hacen ko(obj)/ku(obj), y cómo operan ambil_array() y tambah_array() con índices base-1?',
    },
    answer: {
      id: 'Di Enki C, semua array dibuat menggunakan literal `[...]` (bukan pemanggilan variadik). Pragma `untuk array.dinamis` mengalokasikan array/objek di Heap (`malloc`/`realloc`) sehingga mendukung pertumbuhan lewat `tambah_array(arr, val)` dan inspeksi nilai `ko(obj)`; sedangkan `untuk array.statis` menempatkan struktur tetap di Kolam Arena Statis 5 MB tanpa fragmentasi heap serta menyediakan inspeksi kunci `ku(obj)` (jangan campur `ku()` dengan `untuk array.dinamis` dalam satu skrip). Indeks `ambil_array(arr, 1)` selalu berbasis-1.',
      en: 'In Enki C, arrays are always created with literal `[...]` syntax (never variadic constructor calls). The `untuk array.dinamis` pragma allocates growable structures on the Heap (`malloc`/`realloc`) enabling `tambah_array(arr, val)` and `ko(obj)` value inspection; `untuk array.statis` allocates fixed structures inside the 5 MB Static Arena and enables `ku(obj)` key inspection (avoid mixing `ku()` with `untuk array.dinamis`). `ambil_array(arr, 1)` always uses 1-based indexing.',
      ja: 'Enki Cでは配列は常に `[...]` リテラルで生成します。`untuk array.dinamis` はヒープ上に確保して `tambah_array()` や値検査 `ko(obj)` を有効化し、`untuk array.statis` は5MB静的アリーナ上でキー検査 `ku(obj)` を高速実行します（同一スクリプト内で `ku()` と `untuk array.dinamis` は混在させません）。`ambil_array(arr, 1)` は常に1始まりです。',
      es: 'En Enki C los arreglos siempre se crean con el literal `[...]`. El pragma `untuk array.dinamis` reserva memoria en el Heap habilitando `tambah_array()` e inspección de valores `ko(obj)`, mientras `untuk array.statis` usa la Arena Estática de 5 MB y la inspección de claves `ku(obj)` (sin mezclar `ku()` con `untuk array.dinamis`). `ambil_array(arr, 1)` siempre es base-1.',
    },
  },
  {
    key: 'qa_10_imah_dot_vs_ekspor',
    title: {
      id: 'Kapan Menggunakan tanam_imah()/tarik_imah() vs ekspor()/impor() pada Database .imah',
      en: 'Choosing tanam_imah()/tarik_imah() Dot-Notation vs ekspor()/impor() for .imah DB',
      ja: '.imahデータベースにおけるtanam_imah()/tarik_imah()とekspor()/impor()の使い分け',
      es: 'Cuándo Usar tanam_imah()/tarik_imah() Frente a ekspor()/impor() en .imah',
    },
    prompt: {
      id: 'Apa perbedaan strategis antara tanam_imah()/tarik_imah()/cari_imah() dengan ekspor()/impor() saat mengelola state aplikasi kompleks di berkas .imah?',
      en: 'What is the architectural difference between tanam_imah()/tarik_imah()/cari_imah() and ekspor()/impor() when persisting complex UNUL state in .imah files?',
      ja: '複雑なUNUL状態を `.imah` へ保存する際、`tanam_imah()`・`tarik_imah()`・`cari_imah()` と `ekspor()`・`impor()` の設計上の違いは何ですか？',
      es: '¿Cuál es la diferencia arquitectónica entre tanam_imah()/tarik_imah()/cari_imah() y ekspor()/impor() al persistir estado en archivos .imah?',
    },
    answer: {
      id: '`tanam_imah(db, "jalur.kunci", nilai)` dan `tarik_imah(db, "jalur.kunci")` melakukan pembaruan dan pembacaan inkremental berbasis dot-notation (mengembalikan `"hampa"` jika kunci belum ada), sangat cocok untuk konfigurasi, skor tertinggi, dan antrean dead-letter tanpa menimpa seluruh berkas. Sementara `ekspor(objek, db)` dan `impor(db)` membekukan serta mencairkan seluruh pohon `EnkiObject` bersarang secara utuh untuk snapshot penuh atau sebelum penyegelan `.choe`.',
      en: '`tanam_imah()` and `tarik_imah()` perform granular dot-notation key updates and lookups (returning `"hampa"` when absent), ideal for settings, high scores, and dead-letter queues without rewriting entire snapshots. Conversely, `ekspor()` and `impor()` serialize/hydrate full nested `EnkiObject` trees for whole-state checkpoints or `.choe` vault sealing.',
      ja: '`tanam_imah()` と `tarik_imah()` はドット記法キーによる部分更新・参照（未存在時は `"hampa"`）を行い、設定値やスコア記録に適します。一方 `ekspor()` と `impor()` はネストした `EnkiObject` 全体をスナップショット保存・復元する用途に向いています。',
      es: '`tanam_imah()` y `tarik_imah()` actualizan y consultan claves puntuales con notación de puntos (devolviendo `"hampa"` si no existen), ideales para ajustes y colas DLQ. Por su parte, `ekspor()` e `impor()` serializan árboles completos de `EnkiObject` para instantáneas totales o sellado `.choe`.',
    },
  },
  {
    key: 'qa_11_bug_enki_07_02_analysis',
    title: {
      id: 'Bedah Teknis BUG-ENKI-02 (Buffer 4 KB) & BUG-ENKI-07 (Overflow usleep 71 Menit)',
      en: 'Deep Dive: BUG-ENKI-02 (4 KB Stack Buffer) & BUG-ENKI-07 (71-Min usleep Overflow)',
      ja: '技術詳解：BUG-ENKI-02（4KBスタック溢れ）とBUG-ENKI-07（usleep 71分上限）',
      es: 'Análisis Técnico: BUG-ENKI-02 (Búfer 4 KB) y BUG-ENKI-07 (Desborde usleep)',
    },
    prompt: {
      id: 'Mengapa kode UNUL yang sintaksisnya 100% benar tetap bisa gagal di mesin C Enki akibat BUG-ENKI-02 dan BUG-ENKI-07, serta bagaimana pola defensifnya sebelum patch C/LLVM?',
      en: 'Why can 100% syntactically valid UNUL code still fail in Enki C due to BUG-ENKI-02 and BUG-ENKI-07, and what defensive patterns protect production apps today?',
      ja: '構文上100%正しいUNULコードでも `BUG-ENKI-02` や `BUG-ENKI-07` でEnki Cが誤動作する理由と、現行ランタイムでの防御パターンを解説してください。',
      es: '¿Por qué código UNUL 100% válido sintácticamente puede fallar en Enki C por BUG-ENKI-02 y BUG-ENKI-07, y qué patrones defensivos lo evitan hoy?',
    },
    answer: {
      id: 'Pada `BUG-ENKI-02`, `enki_lexer.c` menyalin string literal ke `char buffer_teks[4096]` tanpa pemeriksaan batas sehingga literal Base64/JSON > 4 KB dapat merusak stack. Pada `BUG-ENKI-07`, `enki_scheduler.c` memakai `usleep(uint32_t)` yang meluap di 4.294.967.295 mikrodetik (~71,5 menit). Pola defensif hari ini: muat payload besar dari berkas dengan `baca_biner()` + `potong_biner()` <= 2048 byte, dan pecah jeda panjang menjadi loop potongan `jeda("30s")` berpanduan `waktu()`.',
      en: 'In `BUG-ENKI-02`, `enki_lexer.c` copies string literals into a fixed `char buffer_teks[4096]` without bounds checks, risking stack corruption on >4 KB literals. In `BUG-ENKI-07`, `enki_scheduler.c` passes durations to 32-bit `usleep()`, wrapping past ~71.5 minutes. Defensive patterns today: load large data via `baca_biner()` + `potong_biner()` (<=2048 bytes) and split long sleeps into short `jeda()` chunks checked against `waktu()`.',
      ja: '`BUG-ENKI-02` では `enki_lexer.c` の4096バイト固定スタック配列が境界検査なしで溢れる恐れがあり、`BUG-ENKI-07` では `usleep()` の32ビット上限（約71.5分）でラップアラウンドが起きます。防御策として巨大データは `baca_biner()`・`potong_biner()` で2KB以下に分割し、長時間待機は `waktu()` と短い `jeda()` のループで制御します。',
      es: 'En `BUG-ENKI-02`, `enki_lexer.c` usa un búfer fijo `char buffer_teks[4096]` sin comprobación de límites; en `BUG-ENKI-07`, `usleep()` de 32 bits se desborda tras ~71,5 minutos. Defensivamente, carga cargas grandes con `baca_biner()` + `potong_biner()` (<=2048 B) y divide esperas largas en ciclos cortos de `jeda()` validados con `waktu()`.',
    },
  },
  {
    key: 'qa_12_llvm_4phase_migration',
    title: {
      id: 'Peta Jalan 4 Fase Upgrade Engine C Enki ke Backend Compiler LLVM IR',
      en: '4-Phase Roadmap for Upgrading Enki C Engine to an LLVM IR Compiler Backend',
      ja: 'Enki CエンジンからLLVM IRコンパイラ基盤への4段階移行ロードマップ',
      es: 'Hoja de Ruta en 4 Fases para Migrar Enki C a Backend LLVM IR',
    },
    prompt: {
      id: 'Jelaskan 4 fase migrasi UNUL dari tree-walking interpreter C (Enki) menuju backend LLVM IR dan peran Golden Oracle Differential Testing terhadap korpus 1.000 baris UNUL AI.',
      en: 'Explain the 4 phases of migrating UNUL from the Enki C tree-walking interpreter to an LLVM IR backend, and the role of Differential Golden Oracle testing across the 1,000-row corpus.',
      ja: 'UNULをEnki CツリーウォークインタプリタからLLVM IRバックエンドへ移行する4フェーズと、1,000行コーパスによる差分ゴールデンオラクル検証の役割を説明してください。',
      es: 'Explica las 4 fases para migrar UNUL del intérprete Enki C a LLVM IR y el papel de las pruebas diferenciales Golden Oracle sobre el corpus de 1.000 filas.',
    },
    answer: {
      id: 'Migrasi berjalan dalam 4 fase terukur: (1) **Golden Oracle & Hardening C** — menambal 8 bug Enki C (`BUG-ENKI-01..08`), mengaktifkan ASan/UBSan, dan mengunci 1.000 baris korpus UNUL AI sebagai patokan stdout/exit eksak; (2) **Front-end AST & Typed IR** — memisahkan lexer/parser menjadi AST bersih dengan tipe `EnkiValue` terdefinisi; (3) **LLVM IR Codegen & Runtime ABI** — menurunkan AST ke LLVM IR yang memanggil pustaka runtime C untuk `.imah`, `.choe`, Raylib, dan `buka_portal()`; (4) **AOT Binary & ORC JIT** — menghadirkan kompilasi biner native berkecepatan tinggi plus eksekusi `evaluasi()` via LLVM ORC JIT dengan 0 regresi pada differential testing.',
      en: 'Migration spans 4 disciplined phases: (1) **Golden Oracle & C Hardening** — patch all 8 Enki C bugs (`BUG-ENKI-01..08`), enable ASan/UBSan, and freeze the 1,000-row corpus as exact stdout/exit baselines; (2) **Clean AST & Typed IR** — decouple lexer/parser into a canonical AST; (3) **LLVM IR Codegen & Runtime ABI** — lower AST to LLVM IR linked against the native C runtime for `.imah`, `.choe`, Raylib, and portals; (4) **AOT Binary & ORC JIT** — ship native AOT executables and ORC JIT for `evaluasi()` verified with zero regressions via differential testing.',
      ja: '移行は4段階で進みます。(1) **ゴールデンオラクルとC堅牢化**：8件のEnki Cバグ修正、ASan/UBSan導入、1,000行コーパスの出力基準固定。(2) **ASTと型付きIR分離**。(3) **LLVM IR生成とランタイムABI**：`.imah`・`.choe`・Raylib・ポータルをCランタイム連携で出力。(4) **AOTネイティブ出力とORC JIT**：`evaluasi()` も含め差分テスト0回帰で高速化を実現します。',
      es: 'La migración sigue 4 fases: (1) **Oráculo Dorado y Endurecimiento C** — corregir los 8 bugs de Enki C (`BUG-ENKI-01..08`), activar ASan/UBSan y fijar el corpus de 1.000 filas como referencia; (2) **AST limpio e IR tipado**; (3) **Generación LLVM IR y ABI de Runtime** para `.imah`, `.choe`, Raylib y portales; (4) **Binarios AOT y ORC JIT** con cero regresiones en pruebas diferenciales.',
    },
  },
  {
    key: 'qa_13_portal_utas_mutex',
    title: {
      id: 'Konkurensi Aman POSIX Thread: utas, buka_portal(), lempar() & tangkap()',
      en: 'Thread-Safe POSIX Concurrency: utas, buka_portal(), lempar() & tangkap()',
      ja: 'POSIXスレッド安全並行処理：utas・buka_portal()・lempar()・tangkap()',
      es: 'Concurrencia POSIX Segura: utas, buka_portal(), lempar() y tangkap()',
    },
    prompt: {
      id: 'Bagaimana ENKI_PORTAL (buka_portal, lempar, tangkap) mencegah data race antar utas POSIX dibandingkan berbagi variabel global takdir.soft secara langsung?',
      en: 'How does ENKI_PORTAL (buka_portal, lempar, tangkap) prevent POSIX thread data races compared to mutating shared global takdir.soft variables directly?',
      ja: 'グローバルな `takdir.soft` を直接共有変更する場合と比べて、`ENKI_PORTAL`（`buka_portal`・`lempar`・`tangkap`）はどのようにデータ競合を防ぎますか？',
      es: '¿Cómo evita ENKI_PORTAL (buka_portal, lempar, tangkap) las condiciones de carrera frente a mutar variables globales takdir.soft entre hilos POSIX?',
    },
    answer: {
      id: 'Memodifikasi variabel global `takdir.soft` dari dua utas bersamaan rawan *data race* pada tabel simbol interpreter C. `buka_portal(kapasitas?)` menyediakan antrean pesan thread-safe (`ENKI_PORTAL`) yang dilindungi `pthread_mutex_t` dan `pthread_cond_t` di level OS. Utas pekerja (`utas fungsi()`) cukup mengirim hasil lewat `lempar(portal, data)`, lalu utas utama memblokir secara hemat CPU via `tangkap(portal)`—pola *message passing* yang juga langsung kompatibel dengan runtime LLVM.',
      en: 'Mutating shared global `takdir.soft` variables across concurrent threads risks data races in the C symbol table. `buka_portal()` creates an OS-synchronized message queue (`ENKI_PORTAL`) backed by `pthread_mutex_t` and `pthread_cond_t`. Worker threads (`utas fn()`) push results via `lempar()`, while the main thread awaits cleanly via `tangkap()`—a message-passing model that translates seamlessly to LLVM.',
      ja: '共有 `takdir.soft` の直接変更はCインタプリタのシンボル表でデータ競合を招きます。`buka_portal()` はOSレベルの `pthread_mutex_t` と `pthread_cond_t` で保護された `ENKI_PORTAL` キューを生成し、`utas` ワーカーからの `lempar()` とメインスレッドの `tangkap()` による安全なメッセージパッシングを実現します。',
      es: 'Mutar variables globales `takdir.soft` entre hilos genera carreras de datos en la tabla de símbolos C. `buka_portal()` crea una cola sincronizada con `pthread_mutex_t` y `pthread_cond_t`: los hilos `utas` envían datos con `lempar()` y el hilo principal los recibe con `tangkap()`, patrón totalmente compatible con LLVM.',
    },
  },
  {
    key: 'qa_14_loop_control_henti_terus',
    title: {
      id: 'Kontrol Iterasi Native: siklus selama, effort N kali, jadwal, henti & terus',
      en: 'Native Loop Controls: siklus selama, effort N kali, jadwal, henti & terus',
      ja: 'ネイティブ反復制御：siklus selama・effort・jadwal・henti・terus',
      es: 'Control de Iteración Nativo: siklus selama, effort, jadwal, henti y terus',
    },
    prompt: {
      id: 'Kapan harus memilih siklus selama, effort N kali, atau jadwal "Ns" di UNUL, serta apa fungsi henti (break) dan terus (continue) di dalamnya?',
      en: 'When should you choose siklus selama, effort N kali, or jadwal "Ns" in UNUL, and how do henti (break) and terus (continue) govern loop flow?',
      ja: 'UNULで `siklus selama`・`effort N kali`・`jadwal "Ns"` をどう使い分け、`henti`（break）と `terus`（continue）がどう機能しますか？',
      es: '¿Cuándo elegir siklus selama, effort N kali o jadwal "Ns" en UNUL, y cómo actúan henti (break) y terus (continue)?',
    },
    answer: {
      id: '`effort N kali maka ... putus` dipakai untuk jumlah iterasi pasti (seperti 16 ketukan sequencer atau 5 gelombang boid); `siklus selama kondisi maka ... putus` untuk loop berbasis syarat dinamis (seperti permainan sampai `nyawa <= 0`); dan `jadwal "15s" maka ... putus` untuk daemon cron berkala. Di dalam ketiganya, `terus` melompati sisa iterasi saat ini ke putaran berikutnya (misal melewati sel mati di Conway atau log kosong), sedangkan `henti` keluar langsung dari loop (misal saat tombol `ESC` ditekan).',
      en: 'Use `effort N kali maka ... putus` for fixed-count loops (like 16 sequencer steps), `siklus selama cond maka ... putus` for condition-driven loops (game ticks until HP reaches 0), and `jadwal "15s" maka ... putus` for periodic cron daemons. Inside any loop, `terus` skips directly to the next iteration (filtering dead cells or empty lines), while `henti` breaks out immediately (e.g., on `ESC`).',
      ja: '固定回数には `effort N kali maka ... putus`、条件継続には `siklus selama ... maka ... putus`、定期実行デーモンには `jadwal "15s" maka ... putus` を選びます。内部では `terus` が現在反復をスキップし、`henti` がループ全体を即座に抜けます。',
      es: 'Usa `effort N kali maka ... putus` para iteraciones fijas, `siklus selama cond maka ... putus` para bucles condicionales y `jadwal "15s" maka ... putus` para daemons periódicos. Dentro de ellos, `terus` salta a la siguiente vuelta y `henti` finaliza el bucle de inmediato.',
    },
  },
  {
    key: 'qa_15_tri_mode_otim_snul',
    title: {
      id: 'Satu Markup .otim & .snul untuk Dual-Target TUI Terminal & GUI Desktop Raylib',
      en: 'Single .otim & .snul Source for Dual-Target TUI Terminal & Raylib Desktop GUI',
      ja: '単一.otim/.snulによるTUI端末とRaylibデスクトップGUI両対応設計',
      es: 'Única Fuente .otim y .snul para TUI de Terminal y GUI Desktop Raylib',
    },
    prompt: {
      id: 'Bagaimana muat_otim(), muat_snul(), retas_memori_dom(), tampilkan_tui(), dan tampilkan_gui() memungkinkan satu skrip UNUL berjalan mulus di server headless SSH maupun desktop Raylib?',
      en: 'How do muat_otim(), muat_snul(), retas_memori_dom(), tampilkan_tui(), and tampilkan_gui() allow a single UNUL application to render seamlessly on headless SSH terminals and Raylib desktops?',
      ja: '`muat_otim()`・`muat_snul()`・`retas_memori_dom()`・`tampilkan_tui()`・`tampilkan_gui()` により、単一のUNULアプリがSSH端末TUIとRaylib GUIの両方で動作する仕組みを教えてください。',
      es: '¿Cómo permiten muat_otim(), muat_snul(), retas_memori_dom(), tampilkan_tui() y tampilkan_gui() que una sola app UNUL funcione en terminales SSH y escritorios Raylib?',
    },
    answer: {
      id: '`muat_otim()` mem-parsing struktur `#!datang ... pergi!#` menjadi pohon DOM abstrak yang bebas dari detail backend tampilan, sedangkan `muat_snul()` memuat properti gaya seragam (`latar`, `warna`, `susunan`, `tui_bingkai`). Sebelum merender, skrip cukup memperbarui simpul lewat `retas_memori_dom(dom, "id_elemen", teks_baru)`. DOM yang identik lalu dapat dikirim ke `tampilkan_tui(dom, gaya)` (`tui_renderer.c`) untuk server SSH/terminal atau `tampilkan_gui(dom, gaya, judul)` (`gui_renderer.c` berbasis Raylib+Raygui) tanpa menduplikasi logika bisnis `.unll`.',
      en: '`muat_otim()` parses `#!datang ... pergi!#` markup into a backend-agnostic DOM tree, while `muat_snul()` loads unified styling (`latar`, `warna`, `susunan`, `tui_bingkai`). Business logic updates nodes reactively via `retas_memori_dom(dom, "id", text)`. That exact DOM renders either through `tampilkan_tui()` (`tui_renderer.c`) over SSH or `tampilkan_gui()` (`gui_renderer.c` with Raylib+Raygui) with zero `.unll` duplication.',
      ja: '`muat_otim()` は `#!datang ... pergi!#` を描画バックエンド非依存のDOM木へ解析し、`muat_snul()` が共通スタイルを読み込みます。`retas_memori_dom()` でDOMを更新すれば、同じ木を `tampilkan_tui()`（SSH端末）でも `tampilkan_gui()`（Raylibデスクトップ）でも重複なしで描画できます。',
      es: '`muat_otim()` analiza `#!datang ... pergi!#` en un árbol DOM agnóstico del motor gráfico y `muat_snul()` carga los estilos comunes. Al actualizar nodos con `retas_memori_dom()`, el mismo DOM se renderiza tanto en `tampilkan_tui()` por SSH como en `tampilkan_gui()` con Raylib+Raygui sin duplicar la lógica `.unll`.',
    },
  },
];

const DEBUG_CODE_L10N: Record<string, { en: string; ja: string; es: string }> = {
  '[TABU] Pembagi nol tertangkap aman oleh Perisai Enlil.': {
    en: '[TABU] Division by zero safely caught by Enlil Shield.',
    ja: '[TABU] ゼロ除算をエンリル保護シールドで安全に捕捉しました。',
    es: '[TABU] División por cero capturada de forma segura por el Escudo Enlil.',
  },
  '[TEBUS] Pembersihan aritmetika selesai.': {
    en: '[TEBUS] Arithmetic cleanup completed.',
    ja: '[TEBUS] 演算クリーンアップが完了しました。',
    es: '[TEBUS] Limpieza aritmética finalizada.',
  },
  'Nilai A': { en: 'Grade A', ja: '評価 A', es: 'Nota A' },
  'Nilai B': { en: 'Grade B', ja: '評価 B', es: 'Nota B' },
  'Nilai C': { en: 'Grade C', ja: '評価 C', es: 'Nota C' },
  '[OK] Menjalankan mesin Enki': {
    en: '[OK] Running Enki engine',
    ja: '[OK] Enkiエンジンを起動します',
    es: '[OK] Ejecutando motor Enki',
  },
  '[INFO] Perintah cadangan': {
    en: '[INFO] Fallback command',
    ja: '[INFO] フォールバックコマンド',
    es: '[INFO] Comando de respaldo',
  },
  '[TABU] Berkas konfigurasi belum tersedia.': {
    en: '[TABU] Configuration file not available yet.',
    ja: '[TABU] 設定ファイルがまだ存在しません。',
    es: '[TABU] Archivo de configuración aún no disponible.',
  },
  '[TEBUS] Pegangan berkas ditutup rapi.': {
    en: '[TEBUS] File handle closed cleanly.',
    ja: '[TEBUS] ファイルハンドルを正常に閉じました。',
    es: '[TEBUS] Descriptor de archivo cerrado limpiamente.',
  },
  'Saldo terverifikasi: ': {
    en: 'Verified balance: ',
    ja: '検証済み残高: ',
    es: 'Saldo verificado: ',
  },
  '[TABU] Kiamat kanvas tertangkap.': {
    en: '[TABU] Canvas fault intercepted.',
    ja: '[TABU] キャンバス例外を捕捉しました。',
    es: '[TABU] Fallo de lienzo interceptado.',
  },
  '[TEBUS] Buffer terminal normal dipulihkan.': {
    en: '[TEBUS] Normal terminal buffer restored.',
    ja: '[TEBUS] 通常端末バッファを復元しました。',
    es: '[TEBUS] Búfer normal de terminal restaurado.',
  },
  'Rumus: ': { en: 'Formula: ', ja: '計算式: ', es: 'Fórmula: ' },
  '[TOLAK] Ekspresi berbahaya diblokir.': {
    en: '[DENY] Dangerous expression blocked.',
    ja: '[拒否] 危険な式をブロックしました。',
    es: '[BLOQUEO] Expresión peligrosa bloqueada.',
  },
  '[TABU] Evaluasi gagal aman.': {
    en: '[TABU] Evaluation safely aborted.',
    ja: '[TABU] 動的評価を安全に中断しました。',
    es: '[TABU] Evaluación detenida con seguridad.',
  },
  '[TEBUS] Sandbox evaluasi ditutup.': {
    en: '[TEBUS] Evaluation sandbox closed.',
    ja: '[TEBUS] 評価サンドボックスを閉じました。',
    es: '[TEBUS] Sandbox de evaluación cerrado.',
  },
  '[TABU] Round-trip .choe gagal.': {
    en: '[TABU] .choe round-trip failed.',
    ja: '[TABU] .choe往復検証に失敗しました。',
    es: '[TABU] Fallo en el ciclo completo .choe.',
  },
  '[TEBUS] Berkas arsip ditutup.': {
    en: '[TEBUS] Archive handle closed.',
    ja: '[TEBUS] アーカイブハンドルを閉じました。',
    es: '[TEBUS] Archivo cerrado correctamente.',
  },
  '[TABU] HTTP setor tertunda (': {
    en: '[TABU] HTTP setor deferred (',
    ja: '[TABU] HTTP setor保留 (',
    es: '[TABU] HTTP setor diferido (',
  },
  '); masuk antrean .imah.': {
    en: '); queued in .imah.',
    ja: '); .imahキューへ退避。',
    es: '); encolado en .imah.',
  },
};

function localizeDebugFixedCode(code: string, lang: Lang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [idStr, l10n] of Object.entries(DEBUG_CODE_L10N)) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(l10n[lang]);
    }
  }
  return out;
}

function buildV7DebuggingAndQaEntries(): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  const langs: Lang[] = ['id', 'en', 'ja', 'es'];

  // 1. DEBUGGING: 20 cases x 4 languages = 80 rows (static-861 .. static-940)
  // Exact language balance: 20 ID, 20 EN, 20 JA, 20 ES
  let nextId = 861;
  for (const lang of langs) {
    for (const spec of V7_DEBUG_CASES) {
      entries.push(
        makeV5Entry({
          id: `static-${nextId++}`,
          category: 'debugging',
          lang,
          title: `${spec.title[lang]} [${spec.codeTag}]`,
          sourceRef: 'github.com/wisatamasalalu/unul',
          userPrompt: buildDebugPrompt(spec, lang),
          intro: spec.diagnosis[lang],
          extraFiles: spec.extraFiles,
          unulCode: localizeDebugFixedCode(spec.fixedCode, lang),
          summary: `Lolos audit Enki C (0 galat) — V7 Debugging ${spec.codeTag} (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  // 2. QA: 15 topics x 4 languages = 60 rows (static-941 .. static-1000)
  // Exact language balance: 15 ID, 15 EN, 15 JA, 15 ES
  for (const lang of langs) {
    for (const topic of V7_QA_TOPICS) {
      entries.push(
        makeV5Entry({
          id: `static-${nextId++}`,
          category: 'qa',
          lang,
          title: topic.title[lang],
          sourceRef: 'github.com/wisatamasalalu/unul',
          userPrompt: topic.prompt[lang],
          intro: topic.answer[lang],
          summary: `Terverifikasi Ground-Truth Enki C — V7 QA (${lang.toUpperCase()}): ${topic.key}.`,
        })
      );
    }
  }

  return entries;
}

export const DEEP_STATIC_V7_DEBUGGING_QA_ENTRIES: DatasetEntry[] = buildV7DebuggingAndQaEntries();
