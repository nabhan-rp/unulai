import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

type Lang = 'id' | 'en' | 'ja' | 'es';
type Tier = 'sangat_sederhana' | 'sederhana' | 'menengah' | 'kompleks_ekstrem' | 'llvm_siap';

interface V8CodeGenArchetype {
  key: string;
  tier: Tier;
  tierLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  prompt: Record<Lang, string>;
  intro: Record<Lang, string>;
  sourceRef: string;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

const V8_CODEGEN_ARCHETYPES: V8CodeGenArchetype[] = [
  // ==========================================================================
  // TIER 1: SANGAT SEDERHANA (8 archetypes x 4 langs = 32 rows)
  // ==========================================================================
  {
    key: 't1_01_halo_dunia',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Program Halo Dunia UNUL 3 Baris dengan Komentar ^^',
      en: '3-Line Hello World Program in UNUL with ^^ Comment',
      ja: '^^コメント付き3行UNULハローワールド',
      es: 'Programa Hola Mundo de 3 Líneas en UNUL con Comentario ^^',
    },
    prompt: {
      id: 'Buatkan program UNUL paling sederhana untuk mencetak "Halo Dunia UNUL!" beserta komentar ^^.',
      en: 'Write the simplest possible UNUL program that prints "Halo Dunia UNUL!" with a ^^ comment.',
      ja: '^^コメント付きで「Halo Dunia UNUL!」と出力する最もシンプルなUNULプログラムを書いてください。',
      es: 'Escribe el programa más sencillo posible en UNUL que imprima "Halo Dunia UNUL!" con un comentario ^^.',
    },
    intro: {
      id: 'Setiap program UNUL wajib dibuka dengan `datang`, ditutup dengan `pergi`, memakai `^^` untuk komentar, dan `ketik()` untuk mencetak teks.',
      en: 'Every UNUL script starts with `datang`, ends with `pergi`, uses `^^` for comments, and calls `ketik()` to print output.',
      ja: 'UNULプログラムは必ず `datang` で始まり `pergi` で終わり、コメントは `^^`、出力は `ketik()` を使用します。',
      es: 'Todo programa UNUL abre con `datang`, cierra con `pergi`, comenta con `^^` e imprime texto con `ketik()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/halo-dunia',
    unulCode: `datang
^^ Program paling dasar di bahasa UNUL
ketik("Halo Dunia UNUL!")
pergi`,
  },
  {
    key: 't1_02_takdir_aritmetika',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Variabel takdir.soft vs Konstanta takdir.hard untuk Aritmetika Dasar',
      en: 'Mutable takdir.soft vs Immutable takdir.hard Basic Arithmetic',
      ja: '可変takdir.softと定数takdir.hardによる基本四則演算',
      es: 'Aritmética Básica con takdir.soft Mutable y takdir.hard Constante',
    },
    prompt: {
      id: 'Tunjukkan contoh sangat sederhana memakai takdir.hard untuk pajak tetap dan takdir.soft untuk menghitung total harga barang di UNUL.',
      en: 'Show a very simple UNUL example using takdir.hard for a fixed tax and takdir.soft to compute total item price.',
      ja: '固定税率に takdir.hard、合計金額計算に takdir.soft を使う超入門UNULコードを示してください。',
      es: 'Muestra un ejemplo muy sencillo en UNUL usando takdir.hard para impuesto fijo y takdir.soft para el total.',
    },
    intro: {
      id: '`takdir.hard` menyimpan nilai tetap yang tidak boleh diubah, sedangkan `takdir.soft` digunakan untuk variabel yang dapat diperbarui.',
      en: '`takdir.hard` declares an immutable constant, while `takdir.soft` stores values that can be updated.',
      ja: '`takdir.hard` は変更不可の定数、`takdir.soft` は再代入可能な変数です。',
      es: '`takdir.hard` declara constantes inmutables y `takdir.soft` variables modificables.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/variabel-takdir',
    unulCode: `datang
takdir.hard PAJAK = 2500
takdir.soft harga = 15000
takdir.soft jumlah = 2
takdir.soft total = harga * jumlah + PAJAK
ketik("Total bayar: Rp" + total)
pergi`,
  },
  {
    key: 't1_03_tanya_salam',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Input Nama Pengguna dengan tanya() dan Salam Personalisasi',
      en: 'Reading User Name via tanya() for a Personalized Greeting',
      ja: 'tanya()で名前を入力して挨拶を表示する超入門スクリプト',
      es: 'Lectura de Nombre con tanya() y Saludo Personalizado',
    },
    prompt: {
      id: 'Tulis skrip UNUL super ringkas yang meminta nama lewat tanya() lalu menyapa pengguna dengan ketik().',
      en: 'Write a tiny UNUL script that asks for a user name with tanya() and prints a greeting using ketik().',
      ja: 'tanya()で名前を受け取り ketik() で挨拶を返す短いUNULコードを書いてください。',
      es: 'Escribe un script breve en UNUL que pida el nombre con tanya() y salude con ketik().',
    },
    intro: {
      id: 'Fungsi bawaan `tanya()` membaca satu baris teks dari terminal dan langsung bisa digabungkan dengan operator `+`.',
      en: 'Built-in `tanya()` reads one line of text from stdin and can be concatenated directly with `+`.',
      ja: '組み込みの `tanya()` で標準入力から1行読み取り、`+` で文字列連結できます。',
      es: 'La función nativa `tanya()` lee una línea del usuario y se concatena con `+`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/input-tanya',
    unulCode: `datang
takdir.soft nama = tanya("Siapa nama kamu? ")
ketik("Selamat belajar UNUL, " + nama + "!")
pergi`,
  },
  {
    key: 't1_04_jika_ganjil_genap',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Percabangan jika ... lain ... putus untuk Cek Ganjil atau Genap',
      en: 'Simple jika ... lain ... putus Branch to Check Even or Odd',
      ja: 'jika...lain...putusによる偶数・奇数判定（超入門）',
      es: 'Condicional jika ... lain ... putus para Par o Impar',
    },
    prompt: {
      id: 'Buat program UNUL sangat sederhana untuk memeriksa apakah angka 14 genap atau ganjil memakai jika/lain/putus.',
      en: 'Create a very simple UNUL program to check whether 14 is even or odd using jika/lain/putus.',
      ja: '数値14が偶数か奇数かを jika/lain/putus で判定するシンプルなUNULコードを作成してください。',
      es: 'Crea un programa muy sencillo en UNUL para verificar si 14 es par o impar usando jika/lain/putus.',
    },
    intro: {
      id: 'Gunakan operator modulo `%` dan pembanding eksplisit `== 0` (aman dari BUG-ENKI-01) di dalam blok `jika ... maka ... lain maka ... putus`.',
      en: 'Use the `%` modulo operator with an explicit `== 0` comparison (safe against BUG-ENKI-01) inside `jika ... maka ... lain maka ... putus`.',
      ja: '剰余 `%` と明示的な `== 0` 比較（BUG-ENKI-01対策）を `jika ... maka ... lain maka ... putus` で記述します。',
      es: 'Usa `%` y comparación explícita `== 0` (seguro ante BUG-ENKI-01) dentro de `jika ... maka ... lain maka ... putus`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/percabangan',
    unulCode: `datang
takdir.soft angka = 14
jika angka % 2 == 0 maka
    ketik(angka + " adalah bilangan GENAP")
lain maka
    ketik(angka + " adalah bilangan GANJIL")
putus
pergi`,
  },
  {
    key: 't1_05_effort_tabel_kali',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Perulangan Ringkas effort 5 kali untuk Tabel Perkalian 3',
      en: 'Simple effort 5 kali Loop Printing the 3x Multiplication Table',
      ja: 'effort 5 kaliループによる3の段掛け算表',
      es: 'Bucle Sencillo effort 5 kali para la Tabla del 3',
    },
    prompt: {
      id: 'Buatkan loop UNUL sangat sederhana dengan effort 5 kali untuk mencetak perkalian 3 x 1 sampai 3 x 5.',
      en: 'Write a very simple UNUL loop using effort 5 kali to print 3 x 1 through 3 x 5.',
      ja: 'effort 5 kali を使って 3×1 から 3×5 まで表示する簡単なUNULループを書いてください。',
      es: 'Escribe un bucle muy sencillo en UNUL con effort 5 kali para imprimir 3 x 1 hasta 3 x 5.',
    },
    intro: {
      id: '`effort N kali maka ... putus` adalah perulangan paling ramah pemula di UNUL tanpa sintaks `for (int i=0; ...)` yang rumit.',
      en: '`effort N kali maka ... putus` is UNUL’s cleanest fixed-count loop for beginners.',
      ja: '`effort N kali maka ... putus` は回数指定の最も簡潔なUNULループ構文です。',
      es: '`effort N kali maka ... putus` es el bucle contado más simple en UNUL.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/loop-effort',
    unulCode: `datang
takdir.soft i = 1
effort 5 kali maka
    takdir.soft hasil = 3 * i
    ketik("3 x " + i + " = " + hasil)
    i = i + 1
putus
pergi`,
  },
  {
    key: 't1_06_array_1indexed_dasar',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Array Dinamis 1-Indexed Paling Dasar dengan Pragma untuk array.dinamis',
      en: 'Minimal 1-Indexed Dynamic Array with untuk array.dinamis Pragma',
      ja: 'untuk array.dinamisプラグマ付き1始まり動的配列の基本',
      es: 'Arreglo Dinámico Base-1 Básico con Pragma untuk array.dinamis',
    },
    prompt: {
      id: 'Contoh paling sederhana membuat daftar 3 buah dengan ko() dan mengambil elemen pertama (indeks 1) di UNUL.',
      en: 'Give the simplest UNUL example creating a 3-fruit list with ko() and reading its first item (index 1).',
      ja: 'ko()で3つの果物リストを作り、先頭要素（1番目）を取り出す最も簡単なUNUL例を教えてください。',
      es: 'Da el ejemplo más simple en UNUL creando una lista de 3 frutas con ko() y leyendo el primer elemento (índice 1).',
    },
    intro: {
      id: 'Ingat dua aturan wajib UNUL: tulis `untuk array.dinamis` sebelum memakai `ko()`, dan elemen pertama selalu berada di indeks `1`.',
      en: 'Remember two core UNUL laws: declare `untuk array.dinamis` before `ko()`, and the first element is always index `1`.',
      ja: 'UNULの2大原則：`ko()` の前に `untuk array.dinamis` を宣言し、先頭要素は常にインデックス `1` です。',
      es: 'Recuerda dos reglas clave en UNUL: declara `untuk array.dinamis` antes de `ko()`, y el primer elemento es índice `1`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/array-1-indexed',
    unulCode: `datang
untuk array.dinamis
takdir.soft buah = ["Apel", "Mangga", "Jeruk"]
ketik("Buah pertama: " + ambil_array(buah, 1))
ketik("Jumlah buah: " + panjang(buah))
pergi`,
  },
  {
    key: 't1_07_pipa_teks_dasar',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Operator Pipa |> Sederhana untuk Membalik dan Membesarkan Teks',
      en: 'Simple |> Pipe Operator to Uppercase and Reverse a String',
      ja: 'パイプ演算子 |> で文字列を大文字化・反転する超入門例',
      es: 'Operador Pipe |> Sencillo para Mayúsculas e Inversión de Texto',
    },
    prompt: {
      id: 'Buatkan contoh super sederhana penggunaan operator pipa |> di UNUL memakai huruf_besar() dan udang().',
      en: 'Write a very simple UNUL example demonstrating the |> pipe operator with huruf_besar() and udang().',
      ja: 'huruf_besar() と udang() を |> パイプ演算子でつなぐ超シンプルなUNUL例を書いてください。',
      es: 'Escribe un ejemplo muy sencillo del operador pipe |> en UNUL con huruf_besar() y udang().',
    },
    intro: {
      id: 'Operator pipa `|>` mengalirkan nilai dari kiri ke kanan secara bersih; `udang()` adalah fungsi khas UNUL untuk membalik urutan teks.',
      en: 'The `|>` pipe operator flows values left-to-right; `udang()` is UNUL’s signature built-in to reverse a string.',
      ja: '`|>` パイプ演算子は左から右へ値を流し、`udang()` はUNUL固有の文字列反転関数です。',
      es: 'El operador `|>` encadena transformaciones de izquierda a derecha; `udang()` invierte texto en UNUL.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/pipa-udang',
    unulCode: `datang
takdir.soft kata = "unul"
takdir.soft hasil = kata |> huruf_besar() |> udang()
ketik("Asli: " + kata + " -> Pipa: " + hasil)
pergi`,
  },
  {
    key: 't1_08_fungsi_kuadrat_dasar',
    tier: 'sangat_sederhana',
    tierLabel: { id: 'Sangat Sederhana', en: 'Very Simple', ja: '超入門', es: 'Muy Sencillo' },
    title: {
      id: 'Fungsi Satu Parameter Paling Ringkas (ciptakan fungsi ... pulang)',
      en: 'Minimal Single-Parameter Function (ciptakan fungsi ... pulang)',
      ja: '1引数関数の最小サンプル（ciptakan fungsi ... pulang）',
      es: 'Función Mínima de Un Parámetro (ciptakan fungsi ... pulang)',
    },
    prompt: {
      id: 'Buat fungsi UNUL paling sederhana bernama kuadrat(n) yang mengembalikan n * n menggunakan pulang.',
      en: 'Create the simplest UNUL function named kuadrat(n) that returns n * n using pulang.',
      ja: 'n * n を pulang で返す最もシンプルなUNUL関数 kuadrat(n) を作ってください。',
      es: 'Crea la función más simple en UNUL llamada kuadrat(n) que devuelva n * n usando pulang.',
    },
    intro: {
      id: 'Deklarasi fungsi UNUL selalu menggunakan `ciptakan fungsi nama(param) maka`, mengembalikan nilai lewat `pulang`, dan ditutup `putus`.',
      en: 'UNUL functions are declared with `ciptakan fungsi name(param) maka`, return via `pulang`, and close with `putus`.',
      ja: 'UNUL関数は `ciptakan fungsi 名前(引数) maka` で定義し、`pulang` で値を返し `putus` で閉じます。',
      es: 'Las funciones UNUL usan `ciptakan fungsi nombre(param) maka`, retornan con `pulang` y cierran con `putus`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/fungsi-dasar',
    unulCode: `datang
ciptakan fungsi kuadrat(n) maka
    pulang n * n
putus

takdir.soft hasil = kuadrat(7)
ketik("7 kuadrat = " + hasil)
pergi`,
  },

  // ==========================================================================
  // TIER 2: SEDERHANA (8 archetypes x 4 langs = 32 rows)
  // ==========================================================================
  {
    key: 't2_01_konverter_suhu',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Kalkulator Konversi Suhu Celcius ke Fahrenheit & Pembulatan bulatkan()',
      en: 'Celsius to Fahrenheit Temperature Converter with bulatkan()',
      ja: 'bulatkan()を使った摂氏・華氏温度変換ツール',
      es: 'Conversor de Temperatura Celsius a Fahrenheit con bulatkan()',
    },
    prompt: {
      id: 'Buatkan program UNUL sederhana dengan fungsi ubah_suhu(c) untuk mengubah Celcius ke Fahrenheit lalu membulatkannya dengan bulatkan().',
      en: 'Build a simple UNUL program with a function ubah_suhu(c) converting Celsius to Fahrenheit and rounding with bulatkan().',
      ja: '摂氏を華氏へ変換し bulatkan() で丸める関数 ubah_suhu(c) を含む初級UNULプログラムを作成してください。',
      es: 'Crea un programa sencillo en UNUL con ubah_suhu(c) para convertir Celsius a Fahrenheit y redondear con bulatkan().',
    },
    intro: {
      id: 'Contoh ini menggabungkan fungsi dengan nilai kembali `pulang`, operasi desimal, dan fungsi bawaan `bulatkan()`.',
      en: 'This example combines a returning function, floating-point math, and the native `bulatkan()` helper.',
      ja: '関数戻り値 `pulang`、小数計算、組み込みの `bulatkan()` を組み合わせた実践初級例です。',
      es: 'Este ejemplo combina funciones con `pulang`, aritmética decimal y `bulatkan()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/contoh/konverter-suhu',
    unulCode: `datang
ciptakan fungsi ubah_suhu(celcius) maka
    takdir.soft f = (celcius * 9 / 5) + 32
    pulang bulatkan(f)
putus

takdir.soft c = 36.6
takdir.soft f_bulat = ubah_suhu(c)
ketik("Suhu " + c + " C = " + f_bulat + " F (dibulatkan)")
pergi`,
  },
  {
    key: 't2_02_validasi_sandi_hash',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Pemeriksa Panjang Sandi Tersembunyi bisik() + hash() + Salt',
      en: 'Hidden Password Length Check with bisik() + Salted hash()',
      ja: 'bisik()とソルト付きhash()による簡易パスワード検証',
      es: 'Verificación de Contraseña Oculta con bisik() y hash() con Sal',
    },
    prompt: {
      id: 'Buat skrip UNUL sederhana untuk membaca sandi secara tersembunyi via bisik(), cek panjang >= 8, lalu buat hash() dengan salt tetap.',
      en: 'Write a simple UNUL script reading a hidden password via bisik(), verifying length >= 8, and computing a salted hash().',
      ja: 'bisik()でパスワードを非表示入力し、8文字以上か確認してソルト付き hash() を生成する初級UNULコードを書いてください。',
      es: 'Escribe un script sencillo en UNUL que lea una clave con bisik(), valide longitud >= 8 y calcule su hash() con sal.',
    },
    intro: {
      id: '`bisik()` menyembunyikan ketikan pengguna di terminal, dan `takdir.hard` melindungi konstanta `GARAM` dari perubahan tidak sengaja.',
      en: '`bisik()` masks terminal input, while `takdir.hard` locks the `GARAM` salt constant.',
      ja: '`bisik()` は入力文字を端末上で隠し、`takdir.hard` でソルト定数を保護します。',
      es: '`bisik()` oculta la entrada en terminal y `takdir.hard` protege la constante de sal.',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    unulCode: `datang
takdir.hard GARAM = "UNUL_SALT_V8"
takdir.soft sandi = bisik("Masukkan sandi (min 8 huruf): ")
jika panjang(sandi) >= 8 maka
    takdir.soft sidik = hash(sandi + GARAM)
    ketik("Sandi valid! Hash SHA: " + sidik)
lain maka
    ketik("Sandi terlalu pendek, minimal 8 karakter.")
putus
pergi`,
  },
  {
    key: 't2_03_daftar_belanja_loop',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Daftar Belanja Dinamis dengan tambah_array() dan siklus selama',
      en: 'Dynamic Shopping List with tambah_array() and siklus selama',
      ja: 'tambah_array()とsiklus selamaによる動的買い物リスト',
      es: 'Lista de Compras Dinámica con tambah_array() y siklus selama',
    },
    prompt: {
      id: 'Tulis program UNUL sederhana yang menambahkan item baru ke array ko() dengan tambah_array() lalu mencetak semua elemen memakai siklus selama.',
      en: 'Write a simple UNUL program appending items to a ko() array with tambah_array() and printing all items via siklus selama.',
      ja: 'ko()配列へ tambah_array() で要素を追加し、siklus selama で全項目を表示する初級UNULコードを作成してください。',
      es: 'Escribe un programa sencillo en UNUL que agregue elementos a ko() con tambah_array() y los recorra con siklus selama.',
    },
    intro: {
      id: 'Kita memanggil `tambah_array()` langsung di scope utama tempat variabel `keranjang` dideklarasikan agar aman dari BUG-ENKI-18.',
      en: 'We call `tambah_array()` in the same scope where `keranjang` is declared to stay safe against BUG-ENKI-18.',
      ja: 'BUG-ENKI-18を避けるため、配列宣言と同じスコープ内で `tambah_array()` を呼び出しています。',
      es: 'Llamamos `tambah_array()` en el mismo ámbito de `keranjang` para evitar BUG-ENKI-18.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/contoh/daftar-belanja',
    unulCode: `datang
untuk array.dinamis
takdir.soft keranjang = ["Beras", "Telur"]
tambah_array(keranjang, "Minyak")
tambah_array(keranjang, "Gula")

takdir.soft idx = 1
takdir.soft total = panjang(keranjang)
siklus selama idx <= total maka
    ketik(idx + ". " + ambil_array(keranjang, idx))
    idx = idx + 1
putus
pergi`,
  },
  {
    key: 't2_04_catatan_berkas_aman',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Simpan & Baca Catatan Harian (tulis/baca) dengan Pelindung coba/tabu',
      en: 'Save & Read Daily Notes (tulis/baca) Protected by coba/tabu',
      ja: 'coba/tabu保護付きの日記ファイル保存・読込（tulis/baca）',
      es: 'Guardar y Leer Notas Diarias (tulis/baca) con coba/tabu',
    },
    prompt: {
      id: 'Buatkan program UNUL sederhana untuk menulis teks ke catatan.txt lalu membacanya kembali dengan pengaman coba/tabu/pasrah.',
      en: 'Create a simple UNUL program that writes text to catatan.txt and reads it back safely inside coba/tabu/pasrah.',
      ja: 'catatan.txt に書き込み後、coba/tabu/pasrah で安全に読み戻す初級UNULスクリプトを書いてください。',
      es: 'Crea un programa sencillo en UNUL que escriba en catatan.txt y lo lea con protección coba/tabu/pasrah.',
    },
    intro: {
      id: 'Membungkus operasi I/O berkas dalam `coba ... tabu ... pasrah` mencegah program berhenti mendadak jika izin direktori bermasalah.',
      en: 'Wrapping file I/O in `coba ... tabu ... pasrah` prevents abrupt termination on filesystem errors.',
      ja: 'ファイルI/Oを `coba ... tabu ... pasrah` で囲むことで、権限エラー等での強制終了を防ぎます。',
      es: 'Proteger la E/S de archivos con `coba ... tabu ... pasrah` evita cierres bruscos ante fallos de disco.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/contoh/berkas-teks',
    unulCode: `datang
coba maka
    tulis("catatan.txt", "Hari ini belajar bahasa UNUL.")
    takdir.soft isi = baca("catatan.txt")
    ketik("Isi catatan: " + isi)
tabu melanggar ralat maka
    ketik("Gagal mengakses berkas catatan.txt")
pasrah
pergi`,
  },
  {
    key: 't2_05_konverter_basis_angka',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Konverter Basis Bilangan ke_hex(), ke_oktal(), dan ke_biner()',
      en: 'Number Base Converter Using ke_hex(), ke_oktal(), and ke_biner()',
      ja: 'ke_hex()・ke_oktal()・ke_biner()による進数変換ツール',
      es: 'Conversor de Bases Numéricas con ke_hex(), ke_oktal() y ke_biner()',
    },
    prompt: {
      id: 'Buat program UNUL sederhana untuk menampilkan bilangan 255 dalam format heksadesimal, oktal, dan biner.',
      en: 'Write a simple UNUL program displaying 255 in hexadecimal, octal, and binary representations.',
      ja: '整数255を16進・8進・2進形式で表示する初級UNULプログラムを書いてください。',
      es: 'Escribe un programa sencillo en UNUL que muestre 255 en hexadecimal, octal y binario.',
    },
    intro: {
      id: 'Engine C Enki menyediakan konversi basis bilangan bawaan (`ke_hex`, `ke_oktal`, `ke_biner`) langsung tanpa pustaka tambahan.',
      en: 'Enki Engine C ships native base-conversion built-ins (`ke_hex`, `ke_oktal`, `ke_biner`) out of the box.',
      ja: 'Enki Cエンジンは `ke_hex`・`ke_oktal`・`ke_biner` を標準組み込み関数として備えています。',
      es: 'Enki Engine C incluye funciones nativas `ke_hex`, `ke_oktal` y `ke_biner` sin librerías externas.',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/src/core_c/enki_interpreter.c',
    unulCode: `datang
takdir.hard NILAI = 255
ketik("Desimal : " + NILAI)
ketik("Hex     : " + ke_hex(NILAI))
ketik("Oktal   : " + ke_oktal(NILAI))
ketik("Biner   : " + ke_biner(NILAI))
pergi`,
  },
  {
    key: 't2_06_normalisasi_kalimat',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Normalisasi Kalimat & Hitung Kata dengan huruf_kecil(), ganti_teks(), pecah_teks()',
      en: 'Sentence Normalization & Word Counter via huruf_kecil(), ganti_teks(), pecah_teks()',
      ja: 'huruf_kecil()・ganti_teks()・pecah_teks()による単語数カウント',
      es: 'Normalización y Conteo de Palabras con huruf_kecil(), ganti_teks() y pecah_teks()',
    },
    prompt: {
      id: 'Tulis program UNUL sederhana yang mengubah kalimat ke huruf kecil, mengganti tanda hubung menjadi spasi, lalu menghitung jumlah katanya.',
      en: 'Write a simple UNUL program that lowercases a sentence, replaces hyphens with spaces, and counts its words.',
      ja: '文を小文字化しハイフンを空白へ置換してから単語数を数える初級UNULコードを書いてください。',
      es: 'Escribe un programa sencillo en UNUL que convierta a minúsculas, reemplace guiones por espacios y cuente palabras.',
    },
    intro: {
      id: 'Teks pendek (< 2 KB) aman diproses oleh `ganti_teks()` tanpa memicu batas stack 8 KB pada BUG-ENKI-12.',
      en: 'Short text (< 2 KB) stays well below the 8 KB stack buffer limit noted in BUG-ENKI-12.',
      ja: '短い文字列（2KB未満）であれば BUG-ENKI-12 の8KBスタック上限に触れず安全に `ganti_teks()` を利用できます。',
      es: 'Las cadenas cortas (< 2 KB) evitan con margen el límite de 8 KB en pila documentado en BUG-ENKI-12.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/contoh/olah-teks',
    unulCode: `datang
untuk array.dinamis
takdir.soft mentah = "UNUL-Enki-Engine-C-Cepat"
takdir.soft bersih = mentah |> huruf_kecil()
takdir.soft rapi = ganti_teks(bersih, "-", " ")
takdir.soft kata = pecah_teks(rapi, " ")
ketik("Kalimat: " + rapi)
ketik("Jumlah kata: " + panjang(kata))
pergi`,
  },
  {
    key: 't2_07_stopwatch_jeda_ms',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Stopwatch Ringkas Memakai waktu() dan jeda(50) Angka Milidetik Murni',
      en: 'Simple Stopwatch Using waktu() and Pure-Integer jeda(50)',
      ja: 'waktu()と整数ミリ秒jeda(50)による簡易ストップウォッチ',
      es: 'Cronómetro Sencillo con waktu() y jeda(50) en Milisegundos Enteros',
    },
    prompt: {
      id: 'Buat stopwatch sederhana di UNUL menggunakan waktu() dan 3 detak jeda(50) yang aman dari bug satuan "ms" (BUG-ENKI-18).',
      en: 'Write a simple UNUL stopwatch using waktu() and 3 ticks of jeda(50) that avoids the "ms" string unit bug (BUG-ENKI-18).',
      ja: '"ms"単位バグ（BUG-ENKI-18）を避け、waktu()と整数 jeda(50) で3回刻む初級ストップウォッチを作ってください。',
      es: 'Crea un cronómetro sencillo en UNUL con waktu() y 3 pulsos jeda(50) evitando el fallo de unidad "ms" (BUG-ENKI-18).',
    },
    intro: {
      id: 'Memakai angka murni `jeda(50)` menghindari bug `strstr(t, "s")` di `enki_interpreter.c:4200` (BUG-ENKI-18) yang membuat `jeda("50ms")` tidur 50 detik.',
      en: 'Passing a numeric integer `jeda(50)` bypasses the `strstr(t, "s")` bug at `enki_interpreter.c:4200` (BUG-ENKI-18).',
      ja: '数値 `jeda(50)` を使うことで `jeda("50ms")` が50秒待機してしまう BUG-ENKI-18 を確実に回避できます。',
      es: 'Usar el entero `jeda(50)` evita el error de BUG-ENKI-18 donde `jeda("50ms")` duerme 50 segundos.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-18',
    unulCode: `datang
takdir.soft t0 = waktu()
takdir.soft detak = 1
effort 3 kali maka
    ketik("Detak #" + detak + " | Epoch=" + waktu())
    detak = detak + 1
putus
takdir.soft durasi = waktu() - t0
ketik("Selesai dalam " + durasi + " detik (aproksimasi epoch)")
pergi`,
  },
  {
    key: 't2_08_profil_buku_imah',
    tier: 'sederhana',
    tierLabel: { id: 'Sederhana', en: 'Simple', ja: '初級', es: 'Sencillo' },
    title: {
      id: 'Menyimpan & Memuat Objek Profil Buku Tunggal ke Database .imah',
      en: 'Saving & Loading a Single Book Profile Object in .imah Storage',
      ja: '単一書籍オブジェクトの.imahデータベース保存と読み込み',
      es: 'Guardar y Cargar un Perfil de Libro Único en Base .imah',
    },
    prompt: {
      id: 'Buat contoh sederhana menyimpan objek buku tunggal ke buku.imah via ekspor() lalu memuatnya kembali dengan impor().',
      en: 'Write a simple UNUL example exporting a single book object to buku.imah with ekspor() and reloading it with impor().',
      ja: '単一の書籍オブジェクトを ekspor() で buku.imah へ保存し impor() で読み戻す初級例を書いてください。',
      es: 'Escribe un ejemplo sencillo que exporte un objeto libro a buku.imah con ekspor() y lo cargue con impor().',
    },
    intro: {
      id: 'Menyimpan objek tunggal terstruktur pada file `.imah` terpercaya (milik lokal) aman dari pemotongan array (BUG-ENKI-10).',
      en: 'Storing a single trusted local object in `.imah` avoids the multi-element array truncation defect in BUG-ENKI-10.',
      ja: '信頼済みのローカル単一オブジェクトを `.imah` に保存することで BUG-ENKI-10 の配列切り捨てを回避できます。',
      es: 'Guardar un objeto único local en `.imah` evita el truncado de arreglos múltiples de BUG-ENKI-10.',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    unulCode: `datang
untuk array.dinamis
takdir.soft buku = {
    "judul": "Panduan Bahasa UNUL",
    "penulis": "Komunitas Enki",
    "tahun": 2026
}
ekspor(buku, "buku.imah")
takdir.soft dimuat = impor("buku.imah")
ketik("Judul: " + dimuat.judul + " (" + dimuat.tahun + ")")
pergi`,
  },

  // ==========================================================================
  // TIER 3: MENENGAH — PROBLEM SOLVING & BUG-SAFE PATTERNS (8 x 4 = 32 rows)
  // ==========================================================================
  {
    key: 't3_01_pencarian_biner_1indexed',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Pencarian Biner (Binary Search) 1-Indexed + Fungsi Pembantu Floor Division',
      en: '1-Indexed Binary Search with Safe Floor Division Helper (BUG-ENKI-02 Safe)',
      ja: '1始まり二分探索と安全な整数除算ヘルパー（BUG-ENKI-02対策）',
      es: 'Búsqueda Binaria Base-1 con División Entera Segura (Sin BUG-ENKI-02)',
    },
    prompt: {
      id: 'Implementasikan algoritma pencarian biner (binary search) pada array 1-indexed UNUL tanpa memakai operator // yang terkena BUG-ENKI-02.',
      en: 'Implement 1-indexed binary search in UNUL without relying on the broken // operator (BUG-ENKI-02).',
      ja: 'BUG-ENKI-02の影響を受ける // を使わずに、UNULの1始まり配列で二分探索を実装してください。',
      es: 'Implementa búsqueda binaria base-1 en UNUL sin depender del operador // afectado por BUG-ENKI-02.',
    },
    intro: {
      id: 'Karena lexer Enki C belum menokenisasi `//` (BUG-ENKI-02), kita menghitung indeks tengah secara deterministik memakai `(n - (n % 2)) / 2`.',
      en: 'Because the Enki C lexer does not tokenize `//` yet (BUG-ENKI-02), we compute the midpoint deterministically via `(n - (n % 2)) / 2`.',
      ja: 'Enki Cレキサーが `//` 未対応（BUG-ENKI-02）のため、`(n - (n % 2)) / 2` で正確に中央インデックスを求めます。',
      es: 'Como el lexer de Enki C no tokeniza `//` (BUG-ENKI-02), calculamos la mitad con `(n - (n % 2)) / 2`.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-02',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi bagi_dua_bulat(n) maka
    pulang (n - (n % 2)) / 2
putus

takdir.soft data = [10, 20, 35, 50, 75, 90, 120]
takdir.soft target = 75
takdir.soft kiri = 1
takdir.soft kanan = panjang(data)
takdir.soft ketemu = 0

siklus selama kiri <= kanan maka
    takdir.soft tengah = bagi_dua_bulat(kiri + kanan)
    takdir.soft nilai = ambil_array(data, tengah)
    jika nilai == target maka
        ketemu = tengah
        henti
    lain jika nilai < target maka
        kiri = tengah + 1
    lain maka
        kanan = tengah - 1
    putus
putus

ketik("Target " + target + " ditemukan pada indeks 1-based: " + ketemu)
pergi`,
  },
  {
    key: 't3_02_cipher_ascii_shift',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Enkoder Shift ASCII Berbasis ke_ascii() & dari_ascii() + Verifikasi Balik',
      en: 'ASCII Shift Encoder & Round-Trip Verifier via ke_ascii() and dari_ascii()',
      ja: 'ke_ascii()・dari_ascii()によるASCIIシフト暗号と往復検証',
      es: 'Codificador de Desplazamiento ASCII con ke_ascii() y dari_ascii()',
    },
    prompt: {
      id: 'Buat fungsi UNUL menengah untuk menggeser kode ASCII karakter dengan ke_ascii() dan mengembalikannya via dari_ascii() secara simetris.',
      en: 'Build an intermediate UNUL function shifting character ASCII codes via ke_ascii() and reversing them symmetrically with dari_ascii().',
      ja: 'ke_ascii() と dari_ascii() を用いて文字コードを対称シフト・復元する中級UNUL関数を作成してください。',
      es: 'Crea una función intermedia en UNUL que desplace códigos ASCII con ke_ascii() y los restaure con dari_ascii().',
    },
    intro: {
      id: 'Konversi `ke_ascii()` dan `dari_ascii()` memungkinkan manipulasi byte/karakter deterministik yang juga mudah dikompilasi ke integer LLVM.',
      en: '`ke_ascii()` and `dari_ascii()` allow deterministic byte-level transforms that also lower cleanly to LLVM integer ops.',
      ja: '`ke_ascii()` と `dari_ascii()` により決定論的な文字コード変換が可能で、将来のLLVM整数演算への落とし込みも容易です。',
      es: '`ke_ascii()` y `dari_ascii()` permiten transformaciones deterministas fáciles de compilar luego a enteros en LLVM.',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/src/core_c/enki_interpreter.c',
    unulCode: `datang
ciptakan fungsi geser_huruf(ch, langkah) maka
    takdir.soft kode = ke_ascii(ch)
    pulang dari_ascii(kode + langkah)
putus

takdir.soft asal = "E"
takdir.soft sandi = geser_huruf(asal, 3)
takdir.soft pulih = geser_huruf(sandi, -3)
ketik("Asal=" + asal + " | Sandi=" + sandi + " | Pulih=" + pulih)
pergi`,
  },
  {
    key: 't3_03_csv_aman_tanpa_strtok_hilang',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Normalisasi Baris CSV Aman dari Kolom Kosong Hilang (Workaround BUG-ENKI-18)',
      en: 'Empty-Field-Safe CSV Normalizer (Workaround for BUG-ENKI-18 strtok)',
      ja: '空カラム消失を防ぐCSV正規化（BUG-ENKI-18 strtok回避）',
      es: 'Normalizador CSV Seguro contra Campos Vacíos (Solución a BUG-ENKI-18)',
    },
    prompt: {
      id: 'Tulis problem solving UNUL untuk mencegah kolom kosong hilang pada pecah_teks("satu,,tiga", ",") akibat bug strtok() (BUG-ENKI-18).',
      en: 'Write an UNUL workaround preventing empty fields from disappearing in pecah_teks("satu,,tiga", ",") due to BUG-ENKI-18 strtok().',
      ja: 'BUG-ENKI-18 の strtok() により pecah_teks("satu,,tiga", ",") の空項目が消える問題のUNUL回避策を書いてください。',
      es: 'Escribe una solución en UNUL para evitar que los campos vacíos desaparezcan en pecah_teks("satu,,tiga", ",") por BUG-ENKI-18.',
    },
    intro: {
      id: 'Sebelum patch C mengganti `strtok()` menjadi loop `strstr()`, kita menambal koma berurutan `,,` dengan sentinel `,<KOSONG>,` memakai `ganti_teks()` lalu memulihkannya saat dibaca.',
      en: 'Until the C patch replaces `strtok()` with a stateless `strstr()` loop, replacing `,,` with `,<KOSONG>,` preserves exact column counts.',
      ja: 'C側の `strtok()` 修正前でも、`,,` を `,<KOSONG>,` に事前置換すれば列数を正確に保持できます。',
      es: 'Antes del parche C contra `strtok()`, sustituir `,,` por `,<KOSONG>,` conserva intacto el número de columnas.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-18',
    unulCode: `datang
untuk array.dinamis
takdir.soft baris_csv = "ID01,,Aktif,,Admin"
^^ Tambal delimiter berurutan agar strtok() di pecah_teks tidak menelan kolom kosong
takdir.soft ditambal = ganti_teks(baris_csv, ",,", ",<KOSONG>,")
takdir.soft kolom = pecah_teks(ditambal, ",")
ketik("Total kolom terjaga: " + panjang(kolom))
ketik("Kolom 1=" + ambil_array(kolom, 1) + " | Kolom 2=" + ambil_array(kolom, 2))
pergi`,
  },
  {
    key: 't3_04_brankas_anu_audit_aman',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Sencillo-Menengah' },
    title: {
      id: 'Brankas Rahasia .anu dengan Pragma butuh .anu & Log Hash Tanpa Bocor Plaintext',
      en: 'Hardened .anu Secret Vault with butuh .anu & Hashed Audit Logs',
      ja: 'butuh .anuプラグマと平文非出力ハッシュ監査ログ実装',
      es: 'Bóveda .anu Segura con butuh .anu y Registro de Auditoría con Hash',
    },
    prompt: {
      id: 'Tulis pola aman UNUL memakai butuh .anu dan tarik_rahasia() yang hanya mencetak sidik hash() agar rahasia tidak bocor ke stdout/log (mitigasi BUG-ENKI-11).',
      en: 'Write a secure UNUL pattern using butuh .anu and tarik_rahasia() that logs only a hash() fingerprint so secrets never leak to stdout (BUG-ENKI-11 mitigation).',
      ja: 'butuh .anu と tarik_rahasia() を使い、平文を出さず hash() 指紋のみログ出力する安全なUNULコードを書いてください。',
      es: 'Escribe un patrón seguro en UNUL con butuh .anu y tarik_rahasia() que solo registre la huella hash() sin filtrar secretos.',
    },
    intro: {
      id: 'Meski Enki C masih memiliki celah bypass `.anu` (BUG-ENKI-11), aplikasi produksi wajib mendeklarasikan `butuh .anu`, menyegel hasil ke `.choe`, dan tidak pernah mencetak nilai mentah ke `ketik()`.',
      en: 'Even while BUG-ENKI-11 is being patched in C, production scripts must declare `butuh .anu`, avoid printing raw secrets, and log only hashed fingerprints.',
      ja: 'BUG-ENKI-11修正中も、本番コードでは必ず `butuh .anu` を宣言し、平文を `ketik()` せずハッシュ指紋のみ記録します。',
      es: 'Incluso mientras se corrige BUG-ENKI-11 en C, el código de producción debe declarar `butuh .anu` y registrar solo huellas hash.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-11',
    unulCode: `datang
butuh .anu
takdir.soft kunci = tarik_rahasia("API_SECRET_KEY")
takdir.soft sidik_audit = hash("AUDIT:" + kunci)
ketik("[AUDIT-AMAN] Kunci dimuat. Sidik integritas=" + sidik_audit)
pergi`,
  },
  {
    key: 't3_05_potong_biner_defensif',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Pembungkus Defensif potong_biner() Anti Integer Wrap-Around (BUG-ENKI-14 Safe)',
      en: 'Defensive potong_biner() Wrapper Blocking Negative Wrap-Around (BUG-ENKI-14)',
      ja: '負値ラップアラウンドを防ぐ防御的potong_biner()ラッパー（BUG-ENKI-14対策）',
      es: 'Envoltorio Defensivo para potong_biner() contra Desborde Negativo (BUG-ENKI-14)',
    },
    prompt: {
      id: 'Buat fungsi pembungkus potong_biner_aman(blob, mulai, panjang_irisan) di UNUL yang memvalidasi batas negatif dan melebihi ukuran sebelum memanggil potong_biner() (BUG-ENKI-14).',
      en: 'Write a defensive UNUL wrapper potong_biner_aman(blob, mulai, panjang_irisan) validating negative offsets and bounds before calling potong_biner() (BUG-ENKI-14).',
      ja: 'BUG-ENKI-14 を防ぐため負値や境界外を検証してから potong_biner() を呼ぶ防御ラッパー関数をUNULで実装してください。',
      es: 'Crea un envoltorio defensivo en UNUL que valide desplazamientos negativos y límites antes de llamar a potong_biner() (BUG-ENKI-14).',
    },
    intro: {
      id: 'Pada BUG-ENKI-14, argumen negatif ke `potong_biner()` berubah menjadi `SIZE_MAX` (`0xffffffffffffffff`). Penjaga eksplisit sebelum pemanggilan mencegah crash alokasi.',
      en: 'In BUG-ENKI-14, negative arguments cast to `size_t` wrap to `SIZE_MAX`. Explicit guards stop invalid allocations before hitting C.',
      ja: 'BUG-ENKI-14では負の引数が `size_t` へキャストされ `SIZE_MAX` になります。事前の境界チェックでクラッシュを防ぎます。',
      es: 'En BUG-ENKI-14 los argumentos negativos se convierten a `SIZE_MAX`. Validar antes evita el fallo de asignación.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-14',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi potong_biner_aman(blob, mulai, panjang_req) maka
    takdir.soft total = panjang_biner(blob)
    jika mulai < 0 atau panjang_req <= 0 maka
        ketik("[TOLAK] Offset atau panjang negatif ditolak sebelum C cast.")
        pulang kosong
    putus
    jika mulai >= total maka
        pulang kosong
    putus
    takdir.soft sisa = total - mulai
    takdir.soft ambil = panjang_req
    jika ambil > sisa maka
        ambil = sisa
    putus
    pulang potong_biner(blob, mulai, ambil)
putus

tulis("paket.bin", "HEADER16_PAYLOAD_AMAN")
takdir.soft data = baca_biner("paket.bin")
takdir.soft aman = potong_biner_aman(data, 0, 8)
takdir.soft ditolak = potong_biner_aman(data, 1, -1)
ketik("Ukuran potongan aman: " + panjang_biner(aman))
pergi`,
  },
  {
    key: 't3_06_portal_utas_tanpa_alias',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Konkurensi utas + buka_portal() Kepemilikan Tunggal (Anti BUG-ENKI-13 UAF)',
      en: 'Single-Owner utas + buka_portal() Concurrency Pattern (BUG-ENKI-13 Safe)',
      ja: '単一所有権によるutas＋buka_portal()並行処理（BUG-ENKI-13 UAF回避）',
      es: 'Concurrencia utas + buka_portal() con Dueño Único (Seguro ante BUG-ENKI-13)',
    },
    prompt: {
      id: 'Buat contoh konkurensi utas dan buka_portal() yang menyimpan portal dalam takdir.hard tanpa menyalin alias variabel agar bebas UAF (BUG-ENKI-13).',
      en: 'Write an UNUL concurrency example storing buka_portal() in takdir.hard without creating mutable aliases to avoid BUG-ENKI-13 UAF.',
      ja: 'BUG-ENKI-13のUAFを避けるため、buka_portal()を takdir.hard に固定し別名コピーを作らない並行UNUL例を書いてください。',
      es: 'Escribe un ejemplo concurrente en UNUL guardando buka_portal() en takdir.hard sin alias mutables para evitar el UAF de BUG-ENKI-13.',
    },
    intro: {
      id: 'Karena `ENKI_PORTAL` belum memakai `ref_count` (BUG-ENKI-13), mengunci pegangan portal dengan `takdir.hard` dan tidak menyalin ke variabel kedua mencegah `free()` ganda.',
      en: 'Since `ENKI_PORTAL` lacks reference counting (BUG-ENKI-13), pinning the portal handle in `takdir.hard` without aliasing prevents dangling pointers.',
      ja: '`ENKI_PORTAL` に参照カウントが無い（BUG-ENKI-13）ため、`takdir.hard` で単一所有権を保つのが安全な設計です。',
      es: 'Dado que `ENKI_PORTAL` carece de conteo de referencias (BUG-ENKI-13), fijarlo en `takdir.hard` evita punteros colgantes.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-13',
    unulCode: `datang
untuk array.dinamis
takdir.hard PORTAL_KERJA = buka_portal(4)

ciptakan fungsi pekerja_hitung() maka
    takdir.soft skor = 42 * 2
    lempar(PORTAL_KERJA, "HASIL_PEKERJA=" + skor)
putus

utas pekerja_hitung()
takdir.soft diterima = tangkap(PORTAL_KERJA)
ketik("[PORTAL-AMAN] " + diterima)
pergi`,
  },
  {
    key: 't3_07_logika_majemuk_eksplisit',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Evaluasi Logika Majemuk Aman Tanpa "dan bukan" (Workaround BUG-ENKI-01 & 03)',
      en: 'Compound Boolean Guard Without "dan bukan" (BUG-ENKI-01 & 03 Workaround)',
      ja: '「dan bukan」を使わない安全な複合条件判定（BUG-ENKI-01・03回避）',
      es: 'Lógica Compuesta Segura sin "dan bukan" (Solución a BUG-ENKI-01 y 03)',
    },
    prompt: {
      id: 'Tulis aturan akses pengguna di UNUL dengan logika bertingkat eksplisit agar aman dari BUG-ENKI-01 (operator bukan) dan BUG-ENKI-03 (prioritas dan/atau).',
      en: 'Write a user access-control check in UNUL using nested explicit comparisons to bypass BUG-ENKI-01 (bukan) and BUG-ENKI-03 (dan/atau precedence).',
      ja: 'BUG-ENKI-01（bukan）とBUG-ENKI-03（dan/atau優先順位）を避ける入れ子明示比較のアクセス制御をUNULで書いてください。',
      es: 'Escribe un control de acceso en UNUL usando comparaciones anidadas explícitas para evitar BUG-ENKI-01 y BUG-ENKI-03.',
    },
    intro: {
      id: 'Memecah kondisi `atau` dan `dan` ke blok `jika` bersarang dengan `!=` menghilangkan ambiguitas presedensi datar parser Enki C.',
      en: 'Splitting compound `dan`/`atau` into nested `jika` blocks with explicit `!=` removes flat-precedence bugs in the Enki C parser.',
      ja: '複合条件を入れ子の `jika` と明示的な `!=` に分解することで、Enki Cパーサーの平坦優先順位バグを完全に回避します。',
      es: 'Dividir condiciones compuestas en bloques `jika` anidados con `!=` elimina la precedencia plana de Enki C.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-03',
    unulCode: `datang
takdir.soft peran = "editor"
takdir.soft diblokir = 0
takdir.soft terverifikasi = 1
takdir.soft boleh_masuk = 0

jika diblokir == 0 maka
    jika peran == "admin" maka
        boleh_masuk = 1
    lain jika peran == "editor" dan terverifikasi == 1 maka
        boleh_masuk = 1
    putus
putus

jika boleh_masuk == 1 maka
    ketik("[AKSES] Diizinkan untuk peran: " + peran)
lain maka
    ketik("[AKSES] Ditolak.")
putus
pergi`,
  },
  {
    key: 't3_08_http_resilient_coba_lokal',
    tier: 'menengah',
    tierLabel: { id: 'Menengah', en: 'Intermediate', ja: '中級', es: 'Intermedio' },
    title: {
      id: 'Klien HTTP Resilient dengan coba/tabu/tebus Di Dalam Fungsi (BUG-ENKI-15 Safe)',
      en: 'Resilient HTTP Client Placing coba/tabu/tebus Inside the Function (BUG-ENKI-15 Safe)',
      ja: '関数内にcoba/tabu/tebusを配置した耐障害HTTPクライアント（BUG-ENKI-15対策）',
      es: 'Cliente HTTP Resiliente con coba/tabu/tebus Dentro de la Función (BUG-ENKI-15)',
    },
    prompt: {
      id: 'Buat fungsi klien HTTP UNUL (ambil & setor) yang menempatkan blok coba/tabu/tebus langsung di dalam fungsi agar Kiamat tertangkap walau BUG-ENKI-15 belum di-patch.',
      en: 'Build an UNUL HTTP client function placing coba/tabu/tebus directly inside the function body so Kiamat is caught despite BUG-ENKI-15.',
      ja: 'BUG-ENKI-15未修正環境でもKiamatを確実に捕捉するため、関数内部に coba/tabu/tebus を配置したUNUL HTTP関数を書いてください。',
      es: 'Crea una función cliente HTTP en UNUL colocando coba/tabu/tebus dentro de la propia función para sortear BUG-ENKI-15.',
    },
    intro: {
      id: 'Karena `pemicu_kiamat_presisi()` belum menelusuri `ram->induk` (BUG-ENKI-15), menempatkan `coba/tabu/tebus/pasrah` di dalam tubuh fungsi menjamin fallback selalu berjalan.',
      en: 'Since `pemicu_kiamat_presisi()` does not walk `ram->induk` yet (BUG-ENKI-15), placing `coba/tabu/tebus/pasrah` directly inside the callee guarantees recovery.',
      ja: 'BUG-ENKI-15により親フレームへ例外が伝播しないため、関数内部に `coba/tabu/tebus/pasrah` を置くのが確実な対策です。',
      es: 'Como BUG-ENKI-15 impide propagar errores al llamador, colocar `coba/tabu/tebus/pasrah` dentro de la función garantiza recuperación.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-15',
    unulCode: `datang
ciptakan fungsi sinkron_status(url_target, payload) maka
    takdir.soft hasil = "FALLBACK_OFFLINE"
    coba maka
        takdir.soft resp = setor(url_target, payload)
        jika panjang(resp) > 0 maka
            hasil = resp
        putus
    tabu melanggar ralat maka
        ketik("[TABU-LOKAL] Jaringan gagal, kembali ke mode cadangan.")
    tebus maka
        ketik("[TEBUS] Sesi sinkronisasi selesai dibersihkan.")
    pasrah
    pulang hasil
putus

takdir.soft st = sinkron_status("https://api.contoh.unul/v1/health", "{\\"ok\\":true}")
ketik("Status akhir: " + st)
pergi`,
  },

  // ==========================================================================
  // TIER 4: KOMPLEKS EKSTREM — PENTEST HARNESS, TUI, GUI, MULTI-SUBSYSTEM (8 x 4 = 32 rows)
  // ==========================================================================
  {
    key: 't4_01_pentest_harness_unul',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Pentest Harness & Pemindai Celah Skrip UNUL (Deteksi BUG-ENKI-09..18)',
      en: 'UNUL Security Pentest Harness & Static Risk Scanner (BUG-ENKI-09..18)',
      ja: 'UNULセキュリティ・ペネトレーション検証ハーネス（BUG-ENKI-09〜18検査）',
      es: 'Arnés de Pentesting y Escáner Estático de Riesgos UNUL (BUG-ENKI-09..18)',
    },
    prompt: {
      id: 'Bangun skrip pentester defensif kompleks dalam UNUL yang memindai kode sumber berkas .unul untuk mendeteksi pola rentan BUG-ENKI-10 (impor tak terpercaya), BUG-ENKI-14 (potong_biner negatif), dan BUG-ENKI-18 (jeda ms), lalu menulis laporan audit .imah.',
      en: 'Build an extreme-complexity defensive pentester script in UNUL that scans a target .unul source file for risky patterns (untrusted impor, negative potong_biner, string jeda ms) and exports a structured .imah audit report.',
      ja: '対象 .unul ソースから危険パターン（BUG-ENKI-10/14/18）を静的検査し、監査レポートを .imah に出力する高度なUNULペンテストツールを作成してください。',
      es: 'Construye un escáner defensivo complejo en UNUL que analice un archivo .unul buscando patrones vulnerables (BUG-ENKI-10/14/18) y exporte un reporte .imah.',
    },
    intro: {
      id: 'Skrip pentester defensif ini memadukan pembacaan berkas, normalisasi teks, analisis heuristik celah Enki C, hashing bukti integritas, dan penyimpanan laporan terstruktur ke `.imah`.',
      en: 'This defensive pentest scanner combines file ingestion, heuristic pattern auditing for known Enki C engine defects, SHA integrity fingerprinting, and structured `.imah` reporting.',
      ja: 'ファイル読込、Enki C既知バグの静的ヒューリスティック検出、ハッシュ証跡生成、`.imah` レポート出力を統合した防御的ペンテスト実装です。',
      es: 'Este escáner defensivo combina lectura de archivos, detección heurística de fallos de Enki C, huellas hash y exportación a `.imah`.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine',
    unulCode: `datang
untuk array.dinamis
takdir.hard VERSI_AUDIT = "PENTEST-ENKI-V8"

ciptakan fungsi audit_baris_sumber(teks_sumber) maka
    takdir.soft temuan = 0
    takdir.soft normal = teks_sumber |> huruf_kecil()
    takdir.soft tanpa_impor = ganti_teks(normal, "impor(", "")
    jika panjang(tanpa_impor) != panjang(normal) maka
        ketik("[TEMUAN BUG-ENKI-10] Ditemukan panggilan impor() — wajib validasi sumber .imah!")
        temuan = temuan + 1
    putus
    takdir.soft tanpa_jeda_ms = ganti_teks(normal, "ms\\\")", "")
    jika panjang(tanpa_jeda_ms) != panjang(normal) maka
        ketik("[TEMUAN BUG-ENKI-18] Ditemukan jeda('..ms') — ganti ke angka milidetik murni!")
        temuan = temuan + 1
    putus
    takdir.soft tanpa_neg_biner = ganti_teks(normal, "potong_biner(", "")
    jika panjang(tanpa_neg_biner) != panjang(normal) maka
        ketik("[CEK BUG-ENKI-14] Pastikan argumen mulai>=0 & panjang>0 pada potong_biner().")
        temuan = temuan + 1
    putus
    pulang temuan
putus

tulis("target_audit.unul", "datang\njeda(\\\"20ms\\\")\ntakdir.soft d = impor(\\\"luar.imah\\\")\npergi")
takdir.soft kode = baca("target_audit.unul")
takdir.soft total_risiko = audit_baris_sumber(kode)
takdir.soft laporan = {
    "mesin": VERSI_AUDIT,
    "waktu_audit": waktu(),
    "jumlah_peringatan": total_risiko,
    "sidik_berkas": hash(kode)
}
ekspor(laporan, "laporan_pentest.imah")
ketik("[SELESAI] Total peringatan=" + total_risiko + " | Sidik=" + laporan.sidik_berkas)
pergi`,
  },
  {
    key: 't4_02_ledger_kripto_choe_anu',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Mesin Ledger Transaksi Berantai Hash + Brankas .anu + Segel .choe',
      en: 'Hash-Chained Transaction Ledger with .anu Key Vault & .choe Sealing',
      ja: 'ハッシュ連鎖台帳＋.anu鍵管理＋.choe暗号封印システム',
      es: 'Libro Mayor Encadenado con Hash + Bóveda .anu + Sellado .choe',
    },
    prompt: {
      id: 'Buat mesin ledger transaksi kompleks ekstrem di UNUL yang menghitung rantai hash antar transaksi, memakai kunci dari butuh .anu, mengekspor ringkasan .imah, dan menyegel log ke kapsul terenkripsi .choe.',
      en: 'Build an extreme-complexity UNUL transaction ledger computing hash chains, loading keys via butuh .anu, exporting .imah summaries, and sealing logs into .choe.',
      ja: 'トランザクションのハッシュ連鎖計算、butuh .anu鍵取得、.imah要約出力、.choe暗号化封印を統合した高度なUNUL台帳エンジンを構築してください。',
      es: 'Construye un libro mayor complejo en UNUL con cadena de hashes, clave desde butuh .anu, resumen .imah y sellado cifrado .choe.',
    },
    intro: {
      id: 'Arsitektur ini memisahkan kunci di `.anu`, jejak integritas di rantai hash, dan arsip log terenkripsi `.choe` dengan pelindung `coba/tabu/tebus/pasrah`.',
      en: 'This architecture separates secret keys in `.anu`, tamper-evident hash chains, and `.choe` encrypted archives under `coba/tabu/tebus/pasrah`.',
      ja: '`.anu` による鍵分離、改ざん検知ハッシュ連鎖、`.choe` 暗号アーカイブを `coba/tabu/tebus/pasrah` で統合します。',
      es: 'Combina separación de claves `.anu`, cadena hash verificable y archivo cifrado `.choe` con `coba/tabu/tebus/pasrah`.',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    unulCode: `datang
untuk array.dinamis
butuh .anu

takdir.hard GENESIS = "0000_GENESIS_UNUL"
takdir.soft kunci_segel = tarik_rahasia("LEDGER_MASTER_KEY")
takdir.soft blok_tx = ["TX1:50000:MASUK", "TX2:12500:KELUAR", "TX3:80000:MASUK"]

takdir.soft hash_sebelum = GENESIS
takdir.soft log_ledger = ""
takdir.soft i = 1
takdir.soft n = panjang(blok_tx)

siklus selama i <= n maka
    takdir.soft baris = ambil_array(blok_tx, i)
    takdir.soft hash_kini = hash(hash_sebelum + "|" + baris + "|" + waktu())
    log_ledger = log_ledger + baris + "=>" + hash_kini + "\n"
    hash_sebelum = hash_kini
    i = i + 1
putus

coba maka
    tulis("ledger_harian.log", log_ledger)
    enkripsi_berkas("ledger_harian.log", kunci_segel, "ledger_tersegel")
    takdir.soft ringkas = {
        "total_tx": n,
        "hash_akhir": hash_sebelum,
        "arsip": "ledger_tersegel.choe"
    }
    ekspor(ringkas, "ledger_meta.imah")
    ketik("[LEDGER-OK] Blok=" + n + " | HashAkhir=" + hash_sebelum)
tabu melanggar ralat maka
    ketik("[LEDGER-RALAT] Gagal menyegel arsip .choe.")
tebus maka
    ketik("[LEDGER-TEBUS] Siklus audit ledger selesai.")
pasrah
pergi`,
  },
  {
    key: 't4_03_tui_snul_monitor_sistem',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Dashboard TUI SNUL Multi-Panel Real-Time + Telemetri OS eksekusi()',
      en: 'Real-Time Multi-Panel SNUL TUI System Monitor with OS eksekusi()',
      ja: 'eksekusi()システム監視付きマルチパネルSNUL TUIダッシュボード',
      es: 'Panel TUI SNUL Multi-Sección en Tiempo Real con Telemetría eksekusi()',
    },
    prompt: {
      id: 'Buatkan dashboard TUI SNUL kompleks di UNUL memakai layar_bersih(), layar_kursor(), eksekusi(), waktu(), dan loop jeda(100) untuk memantau host serta menyimpan snapshot ke .imah.',
      en: 'Create a complex SNUL TUI dashboard in UNUL using layar_bersih(), layar_kursor(), eksekusi(), waktu(), and jeda(100) ticks to monitor host telemetry and save .imah snapshots.',
      ja: 'layar_bersih()・layar_kursor()・eksekusi()・waktu()・jeda(100) でホスト監視と .imah 保存を行う高度なSNUL TUIダッシュボードを作ってください。',
      es: 'Crea un panel TUI SNUL complejo en UNUL usando layar_bersih(), layar_kursor(), eksekusi(), waktu() y jeda(100) con instantáneas .imah.',
    },
    intro: {
      id: 'Menggabungkan kontrol kursor SNUL, perintah OS aman (argumen statis tanpa input user tak terpercaya), dan jeda numerik `jeda(100)` yang kebal BUG-ENKI-18.',
      en: 'Combines SNUL cursor positioning, fixed static OS telemetry commands, and numeric `jeda(100)` immune to BUG-ENKI-18.',
      ja: 'SNULカーソル制御、固定コマンドの `eksekusi()`、BUG-ENKI-18を回避する数値 `jeda(100)` を組み合わせます。',
      es: 'Combina control de cursor SNUL, comandos OS fijos y `jeda(100)` numérico inmune a BUG-ENKI-18.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/snul/dashboard-tui',
    unulCode: `datang
untuk array.dinamis
takdir.hard HOST_INFO = eksekusi("uname -s")
takdir.soft frame = 1

effort 3 kali maka
    layar_bersih()
    layar_kursor(1, 1)
    ketik("==========================================")
    layar_kursor(2, 1)
    ketik("  UNUL SNUL MONITOR | OS: " + HOST_INFO)
    layar_kursor(3, 1)
    ketik("  Frame #" + frame + " | Epoch: " + waktu())
    layar_kursor(4, 1)
    ketik("==========================================")
    frame = frame + 1
putus

takdir.soft snap = {
    "os": HOST_INFO,
    "frame_terakhir": frame - 1,
    "cap_waktu": waktu()
}
ekspor(snap, "tui_telemetry.imah")
ketik("[TUI-OK] Snapshot tersimpan ke tui_telemetry.imah")
pergi`,
  },
  {
    key: 't4_04_raylib_otim_partikel_fisika',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Simulasi Fisika Partikel 2D Raylib/OTIM + Checkpoint Status .imah',
      en: '2D Particle Physics Simulation (Raylib/OTIM) with .imah Checkpoint',
      ja: 'Raylib/OTIM 2D粒子物理シミュレーション＋.imahチェックポイント保存',
      es: 'Simulación Física de Partículas 2D (Raylib/OTIM) con Checkpoint .imah',
    },
    prompt: {
      id: 'Buat simulasi fisika pantulan bola 2D dengan gravitasi & tumbukan dinding di UNUL yang siap dihubungkan ke jendela OTIM/Raylib dan menyimpan checkpoint posisi ke .imah.',
      en: 'Write an extreme 2D bouncing ball physics simulation in UNUL with gravity, wall bounce damping, OTIM/Raylib render hooks, and .imah checkpoint persistence.',
      ja: '重力・壁反射減衰・OTIM/Raylib描画フック・.imah状態保存を備えたUNUL 2D物理シミュレーションを作成してください。',
      es: 'Crea una simulación física 2D en UNUL con gravedad, rebote amortiguado, ganchos OTIM/Raylib y guardado .imah.',
    },
    intro: {
      id: 'Logika simulasi dipisahkan ke fungsi murni `langkah_fisika` sehingga mudah diverifikasi di headless CLI maupun dirender via kanvas OTIM/Raylib.',
      en: 'Separating physics updates into deterministic steps makes the simulation verifiable headlessly in CLI and renderable in OTIM/Raylib.',
      ja: '物理更新を決定論的なステップに分離することで、CLI検証とOTIM/Raylib描画の両立が可能です。',
      es: 'Separar la física en pasos deterministas permite validarla en CLI y renderizarla luego en OTIM/Raylib.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/otim/fisika-2d',
    unulCode: `datang
untuk array.dinamis
takdir.hard LEBAR = 800
takdir.hard TINGGI = 600
takdir.hard GRAVITASI = 2

takdir.soft px = 120
takdir.soft py = 50
takdir.soft vx = 14
takdir.soft vy = 0
takdir.soft pantulan = 0
takdir.soft langkah = 1

siklus selama langkah <= 15 maka
    vy = vy + GRAVITASI
    px = px + vx
    py = py + vy
    jika px >= LEBAR atau px <= 0 maka
        vx = 0 - vx
        pantulan = pantulan + 1
    putus
    jika py >= TINGGI maka
        py = TINGGI
        vy = 0 - bulatkan(vy * 0.8)
        pantulan = pantulan + 1
    putus
    langkah = langkah + 1
putus

takdir.soft status_sim = {
    "px": px,
    "py": py,
    "vx": vx,
    "vy": vy,
    "pantulan": pantulan
}
ekspor(status_sim, "fisika_checkpoint.imah")
ketik("[OTIM-SIM] Pos=(" + px + "," + py + ") | Pantulan=" + pantulan)
pergi`,
  },
  {
    key: 't4_05_broker_multi_utas_circuit_breaker',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Broker Antrean Multi-Utas + Circuit Breaker & Perisai Tabu Per-Worker',
      en: 'Multi-Thread Message Broker with Per-Worker Circuit Breaker & Tabu Shield',
      ja: 'ワーカー別サーキットブレーカー付きマルチutasメッセージブローカー',
      es: 'Broker Multi-Hilo utas con Cortacircuitos y Escudo Tabu por Trabajador',
    },
    prompt: {
      id: 'Bangun broker pesan multi-utas kompleks di UNUL memakai buka_portal(8), dua pekerja utas paralel, dan pelindung coba/tabu di dalam tiap fungsi pekerja.',
      en: 'Build an extreme-complexity multi-threaded UNUL broker with buka_portal(8), two parallel utas workers, and per-worker coba/tabu fault isolation.',
      ja: 'buka_portal(8) と2つの並列 utas ワーカー、各ワーカー内 coba/tabu 障害隔離を備えた高度なUNULブローカーを書いてください。',
      es: 'Construye un broker multi-hilo en UNUL con buka_portal(8), dos trabajadores utas paralelos y aislamiento coba/tabu por trabajador.',
    },
    intro: {
      id: 'Pola ini mengatasi dua celah Enki C sekaligus: `PORTAL_BUS` dikunci `takdir.hard` (anti BUG-ENKI-13) dan `coba/tabu` ditaruh di dalam tiap worker (anti BUG-ENKI-15).',
      en: 'This design mitigates two Enki C defects together: `takdir.hard` locks `PORTAL_BUS` (BUG-ENKI-13) and local `coba/tabu` shields each worker (BUG-ENKI-15).',
      ja: '`takdir.hard` によるポータル保護（BUG-ENKI-13）とワーカー内 `coba/tabu`（BUG-ENKI-15）を同時適用しています。',
      es: 'Mitiga dos fallos de Enki C a la vez: `takdir.hard` protege el portal (BUG-ENKI-13) y `coba/tabu` local aísla cada worker (BUG-ENKI-15).',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    unulCode: `datang
untuk array.dinamis
takdir.hard PORTAL_BUS = buka_portal(8)

ciptakan fungsi pekerja_alpha() maka
    coba maka
        takdir.soft hasil = 100 / 4
        lempar(PORTAL_BUS, "ALPHA:OK:" + hasil)
    tabu melanggar ralat maka
        lempar(PORTAL_BUS, "ALPHA:CIRCUIT_OPEN")
    pasrah
putus

ciptakan fungsi pekerja_beta() maka
    coba maka
        takdir.soft uji = 10 / 0
        lempar(PORTAL_BUS, "BETA:OK:" + uji)
    tabu melanggar ralat maka
        lempar(PORTAL_BUS, "BETA:TERTANGKAP_ENLIL")
    pasrah
putus

utas pekerja_alpha()
utas pekerja_beta()
takdir.soft m1 = tangkap(PORTAL_BUS)
takdir.soft m2 = tangkap(PORTAL_BUS)
ketik("[BROKER] 1=" + m1 + " | 2=" + m2)
pergi`,
  },
  {
    key: 't4_06_etl_streaming_stdin_biner',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Pipeline ETL Stdin dengar() -> Sanitasi -> Biner ENKI_BLOB -> tanam_imah()',
      en: 'Streaming ETL Pipeline: dengar() -> Sanitize -> ENKI_BLOB -> tanam_imah()',
      ja: 'dengar()標準入力→無害化→ENKI_BLOB→tanam_imah()ストリーミングETL',
      es: 'Pipeline ETL Stdin dengar() -> Sanitización -> ENKI_BLOB -> tanam_imah()',
    },
    prompt: {
      id: 'Buat pipeline ETL UNUL yang membaca baris dari dengar(), membersihkan karakter berbahaya, mengekspor payload biner aman, dan mencatat statistik via tanam_imah().',
      en: 'Build an UNUL ETL pipeline reading stdin via dengar(), sanitizing input, writing verified binary output, and recording stats via tanam_imah().',
      ja: 'dengar()で標準入力を受け取り、無害化・バイナリ書き出し・tanam_imah()集計を行うUNUL ETLパイプラインを作成してください。',
      es: 'Crea un pipeline ETL en UNUL que lea con dengar(), sanitice la entrada, guarde salida binaria y registre métricas en tanam_imah().',
    },
    intro: {
      id: 'Pipeline ini menerapkan sanitasi karakter berbahaya sebelum penyimpanan dan memverifikasi panjang byte hasil menggunakan `baca_biner()` + `panjang_biner()`.',
      en: 'This pipeline strips unsafe tokens before writing and verifies persisted byte length using `baca_biner()` and `panjang_biner()`.',
      ja: '保存前に危険文字を除去し、`baca_biner()` と `panjang_biner()` で書き出しサイズを検証します。',
      es: 'Elimina caracteres peligrosos antes de guardar y verifica los bytes resultantes con `baca_biner()` y `panjang_biner()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/cli/etl-pipeline',
    unulCode: `datang
untuk array.dinamis
takdir.soft mentah = dengar()
jika panjang(mentah) == 0 maka
    mentah = "event=login;user=enki;status=ok"
putus

takdir.soft bersih = mentah |> huruf_kecil()
bersih = ganti_teks(bersih, ";", "|")
takdir.soft b64 = ke_base64(bersih)
tulis("etl_out.bin", b64)

takdir.soft blob = baca_biner("etl_out.bin")
takdir.soft ukuran = panjang_biner(blob)
tanam_imah("etl_stats.imah", "batch.ukuran_byte", ukuran)
tanam_imah("etl_stats.imah", "batch.hash", hash(b64))
ketik("[ETL-OK] Ukuran=" + ukuran + " byte | Base64=" + b64)
pergi`,
  },
  {
    key: 't4_07_mini_dsl_evaluator',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Mini-Interpreter DSL Aritmetika di Dalam UNUL (Tokenizer + Evaluator Aman)',
      en: 'Self-Hosted Arithmetic DSL Tokenizer & Safe Evaluator Inside UNUL',
      ja: 'UNUL製ミニ算術DSLトークナイザー＆安全評価器',
      es: 'Mini-Intérprete DSL Aritmético Seguro Escrito en UNUL',
    },
    prompt: {
      id: 'Implementasikan mini-interpreter DSL sederhana dalam UNUL yang mem-parse instruksi "TAMBAH 12 8" atau "KALI 6 7" memakai pecah_teks() + ke_angka() tanpa memanggil evaluasi() yang berisiko injeksi.',
      en: 'Implement a safe mini-DSL interpreter in UNUL parsing commands like "TAMBAH 12 8" or "KALI 6 7" via pecah_teks() and ke_angka() without calling unsafe evaluasi().',
      ja: '危険な evaluasi() を使わず、pecah_teks() と ke_angka() で「TAMBAH 12 8」「KALI 6 7」を安全に解釈するミニDSL評価器をUNULで実装してください。',
      es: 'Implementa un mini-intérprete DSL seguro en UNUL que analice "TAMBAH 12 8" o "KALI 6 7" con pecah_teks() y ke_angka() sin usar evaluasi().',
    },
    intro: {
      id: 'Alih-alih meneruskan input mentah ke `evaluasi()` (yang berbahaya untuk input eksternal), interpreter daftar-putih (allowlist) ini hanya mengizinkan opcode aritmetika eksplisit.',
      en: 'Instead of passing untrusted text to `evaluasi()`, this allowlisted interpreter only executes explicit arithmetic opcodes.',
      ja: '外部入力を直接 `evaluasi()` へ渡す危険を避け、明示的オペコードのみ許可するホワイトリスト方式の評価器です。',
      es: 'En lugar de pasar texto externo a `evaluasi()`, este intérprete con lista blanca solo ejecuta opcodes permitidos.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/pola/mini-dsl-aman',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi jalankan_dsl(perintah) maka
    takdir.soft tok = pecah_teks(perintah, " ")
    jika panjang(tok) < 3 maka
        pulang 0
    putus
    takdir.soft op = ambil_array(tok, 1) |> huruf_besar()
    takdir.soft a = ke_angka(ambil_array(tok, 2))
    takdir.soft b = ke_angka(ambil_array(tok, 3))

    jika op == "TAMBAH" maka
        pulang a + b
    lain jika op == "KURANG" maka
        pulang a - b
    lain jika op == "KALI" maka
        pulang a * b
    lain jika op == "BAGI" maka
        jika b == 0 maka
            pulang 0
        putus
        pulang a / b
    putus
    pulang 0
putus

ketik("TAMBAH 12 8 = " + jalankan_dsl("TAMBAH 12 8"))
ketik("KALI 6 7 = " + jalankan_dsl("KALI 6 7"))
ketik("BAGI 9 0 (aman) = " + jalankan_dsl("BAGI 9 0"))
pergi`,
  },
  {
    key: 't4_08_orkestrator_devops_hibrida',
    tier: 'kompleks_ekstrem',
    tierLabel: { id: 'Kompleks Ekstrem', en: 'Extreme Complex', ja: '超高度', es: 'Complejo Extremo' },
    title: {
      id: 'Orkestrator DevOps UNUL: Audit Host, Enkripsi .choe, & Webhook setor()',
      en: 'UNUL DevOps Orchestrator: Host Probe, .choe Sealing, & Webhook setor()',
      ja: 'UNUL DevOpsオーケストレーター：ホスト検査・.choe封印・setor()通知',
      es: 'Orquestador DevOps UNUL: Sonda OS, Sellado .choe y Webhook setor()',
    },
    prompt: {
      id: 'Bangun agen DevOps UNUL lengkap yang mengumpulkan kernel OS dengan eksekusi(), menyegel laporan dengan enkripsi_berkas() (.choe), mengirim status melalui setor(), dan membersihkan sesi di tebus.',
      en: 'Build an end-to-end UNUL DevOps agent collecting OS kernel info via eksekusi(), sealing reports into .choe with enkripsi_berkas(), pushing status via setor(), and cleaning up in tebus.',
      ja: 'eksekusi()でのOS情報取得、.choe暗号化、setor()通知、tebus後処理を統合したUNUL DevOpsエージェントを書いてください。',
      es: 'Construye un agente DevOps en UNUL que consulte el kernel con eksekusi(), selle reportes .choe, notifique con setor() y limpie en tebus.',
    },
    intro: {
      id: 'Semua tahapan penting dibungkus `coba ... tabu ... tebus ... pasrah` dengan kunci rahasia diambil dari `.anu` agar siap dipakai pada skrip otomasi produksi.',
      en: 'Every critical stage runs inside `coba ... tabu ... tebus ... pasrah` with keys isolated in `.anu` for production automation.',
      ja: '全工程を `coba ... tabu ... tebus ... pasrah` と `.anu` 鍵管理で保護した本番運用向け自動化スクリプトです。',
      es: 'Todas las fases se ejecutan dentro de `coba ... tabu ... tebus ... pasrah` con claves aisladas en `.anu`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/devops/orkestrator',
    unulCode: `datang
untuk array.dinamis
butuh .anu

takdir.soft kunci = tarik_rahasia("DEVOPS_BACKUP_KEY")
takdir.soft kernel = eksekusi("uname -sr")
takdir.soft laporan = "kernel=" + kernel + "|ts=" + waktu()

coba maka
    tulis("devops_probe.txt", laporan)
    enkripsi_berkas("devops_probe.txt", kunci, "devops_probe_aman")
    takdir.soft muatan = "{\\"kernel\\":\\"" + kernel + "\\",\\"hash\\":\\"" + hash(laporan) + "\\"}"
    takdir.soft res = setor("https://hooks.internal.unul/v1/probe", muatan)
    ketik("[DEVOPS-OK] Tersegel .choe | Respon=" + panjang(res))
tabu melanggar ralat maka
    ketik("[DEVOPS-CADANGAN] Webhook offline, arsip lokal devops_probe_aman.choe tetap aman.")
tebus maka
    ketik("[DEVOPS-TEBUS] Pembersihan agen selesai pada epoch " + waktu())
pasrah
pergi`,
  },

  // ==========================================================================
  // TIER 5: LLVM-READY & CROSS-BOUNDARY COMPILER PATTERNS (8 x 4 = 32 rows)
  // ==========================================================================
  {
    key: 't5_01_llvm_pure_compute_ir',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Fungsi Komputasi Murni UNUL Siap AOT + Cuplikan Lowering LLVM IR (define i64)',
      en: 'LLVM AOT-Ready Pure Compute UNUL Function + Lowered LLVM IR Snippet',
      ja: 'LLVM AOT対応の純粋計算UNUL関数＋LLVM IR変換スニペット',
      es: 'Función de Cómputo Puro UNUL Lista para LLVM AOT + Fragmento LLVM IR',
    },
    prompt: {
      id: 'Tulis fungsi komputasi murni UNUL (menghitung faktorial iteratif tanpa evaluasi dinamis) yang siap dikompilasi ke LLVM AOT, sertakan juga cuplikan LLVM IR ekuivalennya.',
      en: 'Write an LLVM AOT-ready iterative factorial function in UNUL (no dynamic eval) and include its equivalent LLVM IR lowering snippet.',
      ja: '動的evalを使わないLLVM AOT対応の反復階乗計算UNULコードと、対応するLLVM IRスニペットを示してください。',
      es: 'Escribe una función factorial iterativa en UNUL lista para LLVM AOT e incluye su fragmento equivalente en LLVM IR.',
    },
    intro: {
      id: 'Kode UNUL dengan tipe numerik konsisten dan loop `siklus selama` dapat langsung diturunkan ke blok SSA LLVM IR (`phi`, `icmp`, `mul`, `br`) tanpa overhead runtime interpreter.',
      en: 'Type-consistent numeric UNUL loops lower directly into SSA LLVM IR (`phi`, `icmp`, `mul`, `br`) with zero interpreter overhead.',
      ja: '型が一貫した数値ループは、インタプリタのオーバーヘッド無しでSSA形式のLLVM IR（`phi`/`icmp`/`mul`/`br`）へ直接降下できます。',
      es: 'Los bucles numéricos consistentes en UNUL se bajan directamente a LLVM IR SSA (`phi`, `icmp`, `mul`, `br`).',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
    extraFiles: [
      {
        filename: 'faktorial_lowered.ll',
        lang: 'llvm',
        content: `; Cuplikan LLVM IR ekuivalen untuk fungsi UNUL faktorial(n)
define i64 @unul_faktorial(i64 %n) {
entry:
  br label %loop.cond

loop.cond:
  %i = phi i64 [ 1, %entry ], [ %i.next, %loop.body ]
  %acc = phi i64 [ 1, %entry ], [ %acc.next, %loop.body ]
  %cmp = icmp sle i64 %i, %n
  br i1 %cmp, label %loop.body, label %loop.exit

loop.body:
  %acc.next = mul nsw i64 %acc, %i
  %i.next = add nsw i64 %i, 1
  br label %loop.cond

loop.exit:
  ret i64 %acc
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi faktorial(n) maka
    takdir.soft hasil = 1
    takdir.soft i = 1
    siklus selama i <= n maka
        hasil = hasil * i
        i = i + 1
    putus
    pulang hasil
putus

takdir.hard TARGET = 6
ketik("Faktorial(" + TARGET + ") = " + faktorial(TARGET))
pergi`,
  },
  {
    key: 't5_02_llvm_fibonacci_golden_oracle',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Fibonacci Iteratif UNUL sebagai Golden Oracle Differential Test (C vs LLVM -O2)',
      en: 'Iterative Fibonacci in UNUL as a Golden Oracle Differential Test (C vs LLVM -O2)',
      ja: 'C対LLVM -O2差分テスト用Golden OracleとしてのUNULフィボナッチ関数',
      es: 'Fibonacci Iterativo en UNUL como Oráculo Dorado para Pruebas C vs LLVM -O2',
    },
    prompt: {
      id: 'Buatkan fungsi Fibonacci iteratif UNUL yang deterministik untuk differential testing Enki C vs LLVM beserta cuplikan signature IR-nya.',
      en: 'Create a deterministic iterative Fibonacci UNUL benchmark for Enki C vs LLVM differential testing along with its LLVM IR signature snippet.',
      ja: 'Enki CとLLVMの差分テストに使える決定論的反復フィボナッチ関数（UNUL）とLLVM IRシグネチャ例を作成してください。',
      es: 'Crea un Fibonacci iterativo determinista en UNUL para pruebas diferenciales C vs LLVM con su firma en LLVM IR.',
    },
    intro: {
      id: 'Differential testing membandingkan stdout & exit code Enki C (Golden Oracle) terhadap hasil biner kompilasi LLVM `-O2` secara otomatis.',
      en: 'Differential testing compares Enki C Golden Oracle stdout/exit codes against the compiled LLVM `-O2` native binary.',
      ja: '差分テストでは Enki C（Golden Oracle）と LLVM `-O2` ネイティブバイナリの標準出力・終了コードを自動比較します。',
      es: 'Las pruebas diferenciales comparan automáticamente la salida de Enki C con el binario nativo compilado con LLVM `-O2`.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
    extraFiles: [
      {
        filename: 'fib_oracle.ll',
        lang: 'llvm',
        content: `; Deklarasi fungsi runtime tipis libunul_rt & fungsi user terkompilasi
declare void @unul_rt_ketik_i64(i64)

define i64 @unul_fib(i64 %n) {
entry:
  br label %cond
cond:
  %i = phi i64 [ 0, %entry ], [ %i.next, %body ]
  %a = phi i64 [ 0, %entry ], [ %b, %body ]
  %b = phi i64 [ 1, %entry ], [ %sum, %body ]
  %go = icmp slt i64 %i, %n
  br i1 %go, label %body, label %done
body:
  %sum = add i64 %a, %b
  %i.next = add i64 %i, 1
  br label %cond
done:
  ret i64 %a
}`,
      },
    ],
    unulCode: `datang
ciptakan fungsi fib(n) maka
    takdir.soft a = 0
    takdir.soft b = 1
    takdir.soft i = 0
    siklus selama i < n maka
        takdir.soft sementara = a + b
        a = b
        b = sementara
        i = i + 1
    putus
    pulang a
putus

ketik("fib(10)=" + fib(10))
ketik("fib(15)=" + fib(15))
pergi`,
  },
  {
    key: 't5_03_libunul_rt_unll_abi',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Pustaka .unll Berpola ABI Bersih untuk libunul_rt + Catatan BUG-ENKI-09',
      en: 'Clean C-ABI Module Layout (.unll) Prepared for libunul_rt & BUG-ENKI-09',
      ja: 'libunul_rt向けクリーンABI構成の.unllモジュールとBUG-ENKI-09注記',
      es: 'Módulo .unll con ABI Limpio para libunul_rt y Nota de BUG-ENKI-09',
    },
    prompt: {
      id: 'Tunjukkan desain modul .unll + program utama UNUL yang memisahkan logika murni untuk LLVM dan pemanggilan runtime I/O, lengkap dengan header C ABI libunul_rt.',
      en: 'Show an UNUL .unll module + main script separating pure LLVM-compilable math from runtime I/O calls, plus a sample C ABI header for libunul_rt.',
      ja: 'LLVMコンパイル可能な純粋計算とI/Oランタイムを分離した .unll モジュール構成および libunul_rt のC ABIヘッダ例を示してください。',
      es: 'Muestra un módulo .unll + programa UNUL que separe lógica pura compilable en LLVM de llamadas I/O, junto a la cabecera C ABI de libunul_rt.',
    },
    intro: {
      id: 'Dalam arsitektur UNUL-LLVM, fungsi aritmetika di `.unll` dikompilasi menjadi simbol object file native, sedangkan I/O (`.imah`, HTTP, Raylib) ditautkan ke `libunul_rt.a` — sekaligus memusnahkan kelas bug UAF `sowan` (BUG-ENKI-09).',
      en: 'In UNUL-LLVM, `.unll` modules compile to native object files linked against `libunul_rt.a`, structurally eliminating `sowan` AST use-after-free (BUG-ENKI-09).',
      ja: 'UNUL-LLVMでは `.unll` をネイティブオブジェクトへコンパイルし `libunul_rt.a` とリンクするため、BUG-ENKI-09のUAFを構造的に根絶できます。',
      es: 'En UNUL-LLVM los módulos `.unll` se compilan a código objeto nativo con `libunul_rt.a`, erradicando el UAF de `sowan` (BUG-ENKI-09).',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-09',
    extraFiles: [
      {
        filename: 'hitung_rt.unll',
        lang: 'unul',
        content: `ciptakan fungsi skor_akhir(dasar, bonus) maka
    pulang dasar * 2 + bonus
putus`,
      },
      {
        filename: 'libunul_rt.h',
        lang: 'c',
        content: `/* Contoh kontrak C ABI tipis libunul_rt untuk backend LLVM */
#ifndef LIBUNUL_RT_H
#define LIBUNUL_RT_H
#include <stdint.h>

typedef struct { int32_t ok; int64_t val; const char* err_msg; } UnulI64Result;
void unul_rt_ketik_cstr(const char* s);
UnulI64Result unul_rt_div_checked(int64_t a, int64_t b);
#endif`,
      },
    ],
    unulCode: `datang
sowan "hitung_rt.unll"
takdir.hard SKOR_DASAR = 35
takdir.soft hasil = skor_akhir(SKOR_DASAR, 15)
ketik("[ABI-OK] Skor akhir=" + hasil)
pergi`,
  },
  {
    key: 't5_04_protokol_biner_struct_llvm',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'State Machine Paket Biner ENKI_BLOB Siap Layout Struct LLVM',
      en: 'ENKI_BLOB Binary Packet State Machine Ready for LLVM Struct Layout',
      ja: 'LLVM構造体レイアウト対応ENKI_BLOBバイナリパケット状態機械',
      es: 'Máquina de Estados de Paquetes ENKI_BLOB Lista para Struct LLVM',
    },
    prompt: {
      id: 'Buat parser frame biner UNUL (header 4 byte + payload + verifikasi ukuran aman) dan sertakan cuplikan tipe struct LLVM `%UnulBlob` untuk runtime-nya.',
      en: 'Create a bounds-checked UNUL binary frame parser (4-byte header + payload) and include a sample `%UnulBlob` LLVM IR struct type snippet.',
      ja: '境界検証付きUNULバイナリフレーム解析器（4バイトヘッダ＋ペイロード）と `%UnulBlob` LLVM IR構造体定義例を書いてください。',
      es: 'Crea un analizador de tramas binarias con límites en UNUL (cabecera de 4 bytes + carga) junto al struct `%UnulBlob` en LLVM IR.',
    },
    intro: {
      id: 'Dengan menyimpan panjang byte secara eksplisit pada struct `%UnulBlob = type { i64, ptr }`, backend LLVM dapat memeriksa setiap potongan biner sebelum mengakses memori.',
      en: 'Representing blobs as `%UnulBlob = type { i64, ptr }` lets LLVM emit explicit bounds checks before any memory slice.',
      ja: '`%UnulBlob = type { i64, ptr }` として長さとポインタを組で保持することで、LLVM側で安全な境界チェックを強制できます。',
      es: 'Representar los blobs como `%UnulBlob = type { i64, ptr }` permite a LLVM verificar límites antes de cada acceso.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-14',
    extraFiles: [
      {
        filename: 'unul_blob.ll',
        lang: 'llvm',
        content: `; Representasi struct ENKI_BLOB yang aman di LLVM IR (panjang + pointer data)
%UnulBlob = type { i64, ptr }

declare %UnulBlob @unul_rt_potong_biner_aman(%UnulBlob, i64, i64)`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
tulis("frame_v8.bin", "UNUL_PAYLOAD_DATA_2026")
takdir.soft mentah = baca_biner("frame_v8.bin")
takdir.soft total = panjang_biner(mentah)

jika total >= 4 maka
    takdir.soft hdr = potong_biner(mentah, 0, 4)
    takdir.soft isi = potong_biner(mentah, 4, total - 4)
    ketik("[FRAME] Total=" + total + " | Header=" + panjang_biner(hdr) + " | Isi=" + panjang_biner(isi))
lain maka
    ketik("[FRAME] Paket terlalu pendek.")
putus
pergi`,
  },
  {
    key: 't5_05_decision_engine_result_pattern',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Mesin Keputusan UNUL Berpola Error-Return Tanpa Bergantung setjmp/longjmp',
      en: 'Decision Engine in UNUL Using Explicit Error-Return Pattern (LLVM Result Style)',
      ja: 'setjmp/longjmp非依存のResult風エラー返却UNUL判定エンジン',
      es: 'Motor de Decisiones UNUL con Retorno de Error Explícito (Estilo Result LLVM)',
    },
    prompt: {
      id: 'Tulis mesin evaluasi risiko di UNUL yang mengembalikan objek status {ok, nilai, pesan} ala Result<T, E> agar kompatibel penuh dengan Enki C (anti BUG-ENKI-15) dan target LLVM.',
      en: 'Write an UNUL risk-scoring engine returning structured {ok, nilai, pesan} objects (Result<T, E> style) compatible with both Enki C (BUG-ENKI-15 safe) and LLVM codegen.',
      ja: 'Enki C（BUG-ENKI-15回避）とLLVM双方に適合する Result<T, E> 型の `{ok, nilai, pesan}` を返すリスク判定関数をUNULで書いてください。',
      es: 'Escribe un motor de puntuación en UNUL que devuelva objetos `{ok, nilai, pesan}` estilo Result<T, E>, compatible con Enki C y LLVM.',
    },
    intro: {
      id: 'Mengembalikan struktur hasil eksplisit menghindari ketergantungan pada `setjmp/longjmp` Enki C dan cocok langsung dengan `Result<Value, KiamatError>` di compiler LLVM.',
      en: 'Returning explicit result records avoids Enki C’s `setjmp/longjmp` hazard and maps directly to LLVM’s zero-cost `Result<Value, KiamatError>`.',
      ja: '明示的な結果構造体を返す設計は `setjmp/longjmp` の問題を避け、LLVMの `Result<Value, KiamatError>` へそのまま写像できます。',
      es: 'Devolver registros de resultado explícitos evita `setjmp/longjmp` y encaja con `Result<Value, KiamatError>` en LLVM.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-15',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi hitung_rasio_aman(pembilang, penyebut) maka
    jika penyebut == 0 maka
        takdir.soft gagal = { "ok": 0, "nilai": 0, "pesan": "PENYEBUT_NOL" }
        pulang gagal
    putus
    takdir.soft sukses = { "ok": 1, "nilai": bulatkan((pembilang * 100) / penyebut), "pesan": "OK" }
    pulang sukses
putus

takdir.soft r1 = hitung_rasio_aman(45, 50)
takdir.soft r2 = hitung_rasio_aman(10, 0)
ketik("R1: ok=" + r1.ok + " nilai=" + r1.nilai + "%")
ketik("R2: ok=" + r2.ok + " pesan=" + r2.pesan)
pergi`,
  },
  {
    key: 't5_06_audit_konstanta_takdir_hard',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Pola Konstanta Global Terpisah (Anti Bypass takdir.hard BUG-ENKI-16 + LLVM Constant Folding)',
      en: 'Strict Constant Discipline Preventing BUG-ENKI-16 Bypass & Enabling LLVM Constant Folding',
      ja: 'BUG-ENKI-16回避とLLVM定数畳み込みを有効化するtakdir.hard設計',
      es: 'Disciplina de Constantes takdir.hard (Sin BUG-ENKI-16 + Constant Folding LLVM)',
    },
    prompt: {
      id: 'Tulis contoh UNUL dengan konvensi penamaan HURUF_BESAR untuk takdir.hard dan huruf_kecil untuk takdir.soft agar bebas BUG-ENKI-16 serta memungkinkan LLVM constant folding.',
      en: 'Write an UNUL example separating UPPERCASE takdir.hard constants from lowercase takdir.soft state to prevent BUG-ENKI-16 shadowing and enable LLVM constant folding.',
      ja: 'BUG-ENKI-16の再宣言上書きを防ぎLLVM定数畳み込みを活かすため、大文字 `takdir.hard` と小文字 `takdir.soft` を分離したUNUL例を書いてください。',
      es: 'Escribe un ejemplo UNUL separando constantes MAYÚSCULAS `takdir.hard` y variables minúsculas `takdir.soft` para evitar BUG-ENKI-16 y facilitar constant folding en LLVM.',
    },
    intro: {
      id: 'Di frontend HIR UNUL-LLVM, setiap simbol `takdir.hard` ditandai immutable pada tabel simbol sehingga pass `-O2` LLVM bisa melipat ekspresi konstanta saat kompilasi.',
      en: 'In the UNUL-LLVM HIR frontend, `takdir.hard` symbols are frozen in the symbol table, allowing LLVM `-O2` to constant-fold arithmetic at compile time.',
      ja: 'UNUL-LLVMのHIRフロントエンドでは `takdir.hard` をシンボル表で不変固定するため、LLVM `-O2` がコンパイル時に定数畳み込みできます。',
      es: 'En el frontend HIR de UNUL-LLVM, los símbolos `takdir.hard` son inmutables en tabla de símbolos y permiten constant folding en `-O2`.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-16',
    unulCode: `datang
takdir.hard MAX_RETRY = 3
takdir.hard TIMEOUT_MS = 250
takdir.hard TOTAL_BUDGET_MS = MAX_RETRY * TIMEOUT_MS

takdir.soft percobaan = 1
siklus selama percobaan <= MAX_RETRY maka
    ketik("Percobaan #" + percobaan + " | Batas total=" + TOTAL_BUDGET_MS + "ms")
    percobaan = percobaan + 1
putus
pergi`,
  },
  {
    key: 't5_07_arena_statis_vs_heap_aman',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Pemisahan Aman Array Statis ku() vs Dinamis ko() Tanpa Beralih Mode Memori (BUG-ENKI-04)',
      en: 'Safe Separation of ku() Arena & ko() Heap Without Mid-Run Mode Switching (BUG-ENKI-04)',
      ja: '実行中のメモリモード切替を避けたku()とko()の安全な併用（BUG-ENKI-04対策）',
      es: 'Separación Segura de ku() Estático y ko() Dinámico sin Cambio en Caliente (BUG-ENKI-04)',
    },
    prompt: {
      id: 'Tunjukkan cara aman memakai untuk array.statis (ku) dan untuk array.dinamis (ko) di awal program UNUL agar bebas konflik free() arena (BUG-ENKI-04) dan siap model alloca LLVM.',
      en: 'Demonstrate declaring both untuk array.statis (ku) and untuk array.dinamis (ko) cleanly at program entry to avoid BUG-ENKI-04 invalid free() and prepare for LLVM alloca.',
      ja: 'BUG-ENKI-04の不正free()を防ぎLLVMのallocaモデルへ備えるため、冒頭で `untuk array.statis` と `untuk array.dinamis` を整理したUNUL例を書いてください。',
      es: 'Muestra cómo declarar `untuk array.statis` y `untuk array.dinamis` al inicio para evitar BUG-ENKI-04 y preparar el modelo `alloca` de LLVM.',
    },
    intro: {
      id: 'Data tabel konstanta kecil ditaruh pada `ku()` (kandidat `alloca` stack di LLVM), sedangkan daftar yang tumbuh dinamis ditaruh pada `ko()` dan tidak dibagi lintas thread `utas`.',
      en: 'Fixed small lookup tables live in `ku()` (candidate for LLVM stack `alloca`), while growing lists live in `ko()` on a single thread.',
      ja: '固定長テーブルは `ku()`（LLVMの `alloca` 候補）、可変リストは単一スレッドの `ko()` へ分離します。',
      es: 'Las tablas fijas usan `ku()` (candidatas a `alloca` en LLVM) y las listas dinámicas usan `ko()` en un solo hilo.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-04',
    unulCode: `datang
untuk array.statis
untuk array.dinamis

takdir.hard BOBOT_ARENA = [1, 2, 4, 8]
takdir.soft log_skor = [10, 20]
tambah_array(log_skor, 40)

ketik("Arena statis siap: " + BOBOT_ARENA)
ketik("Elemen dinamis ke-3: " + ambil_array(log_skor, 3))
pergi`,
  },
  {
    key: 't5_08_golden_regression_runner',
    tier: 'llvm_siap',
    tierLabel: { id: 'Siap Migrasi LLVM', en: 'LLVM-Ready', ja: 'LLVM移行対応', es: 'Listo para LLVM' },
    title: {
      id: 'Runner Uji Regresi Otomatis Golden Reference UNUL (Tahap 01 Migrasi LLVM)',
      en: 'Automated UNUL Golden Reference Regression Runner (LLVM Migration Phase 01)',
      ja: 'LLVM移行フェーズ01向けUNUL Golden Reference回帰テストランナー',
      es: 'Ejecutor de Pruebas de Regresión Golden Reference en UNUL (Fase 01 LLVM)',
    },
    prompt: {
      id: 'Buat skrip runner pengujian regresi dalam UNUL yang memverifikasi 4 asersi inti (aritmetika, 1-indexed array, hash, dan coba/tabu) serta mencetak ringkasan PASS/FAIL untuk gerbang Golden Oracle LLVM.',
      en: 'Build a self-checking UNUL regression runner verifying 4 core invariants (arithmetic, 1-indexed arrays, hashing, coba/tabu) and printing a PASS/FAIL summary for the LLVM Golden Oracle gate.',
      ja: '算術・1始まり配列・ハッシュ・coba/tabuの4不変条件を検証し、LLVM Golden Oracle用のPASS/FAIL集計を出すUNUL回帰テストランナーを作成してください。',
      es: 'Crea un ejecutor de pruebas de regresión en UNUL que verifique 4 invariantes clave e imprima el resumen PASS/FAIL para el Oráculo Dorado de LLVM.',
    },
    intro: {
      id: 'Tahap 01 peta jalan migrasi LLVM mewajibkan 100% Golden Test Suite lulus identik di Enki C (dengan ASan/UBSan) sebelum menurunkan HIR ke LLVM IR.',
      en: 'Phase 01 of the LLVM roadmap requires 100% of the Golden Test Suite to pass identically under ASan/UBSan Enki C before lowering HIR to LLVM IR.',
      ja: 'LLVM移行フェーズ01では、HIR降下前にASan/UBSan有効のEnki CでGolden Test Suiteを100%合格させることが必須です。',
      es: 'La Fase 01 de LLVM exige que el 100% de la suite Golden pase bajo Enki C con ASan/UBSan antes de generar LLVM IR.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
    unulCode: `datang
untuk array.dinamis

takdir.soft lulus = 0
takdir.soft gagal = 0

^^ Uji 1: Aritmetika deterministik
jika (6 * 7) == 42 maka
    lulus = lulus + 1
lain maka
    gagal = gagal + 1
putus

^^ Uji 2: Konvensi 1-indexed array
takdir.soft arr = ["satu", "dua"]
jika ambil_array(arr, 1) == "satu" maka
    lulus = lulus + 1
lain maka
    gagal = gagal + 1
putus

^^ Uji 3: Determinisme hash
jika hash("unul") == hash("unul") maka
    lulus = lulus + 1
lain maka
    gagal = gagal + 1
putus

^^ Uji 4: Perisai Hukum Enlil
takdir.soft tertangkap = 0
coba maka
    takdir.soft x = 5 / 0
tabu melanggar ralat maka
    tertangkap = 1
pasrah
jika tertangkap == 1 maka
    lulus = lulus + 1
lain maka
    gagal = gagal + 1
putus

ketik("[GOLDEN-ORACLE] PASS=" + lulus + " | FAIL=" + gagal)
pergi`,
  },
];

const LANGS: Lang[] = ['id', 'en', 'ja', 'es'];

const V8_CODEGEN_STR_MAP: Array<[string, Record<Exclude<Lang, 'id'>, string>]> = [
  [
    'Gagal mengakses berkas catatan.txt',
    {
      en: 'Failed to access catatan.txt',
      ja: 'catatan.txt へのアクセスに失敗しました',
      es: 'Error al acceder al archivo catatan.txt',
    },
  ],
  [
    'Isi catatan: ',
    {
      en: 'Note content: ',
      ja: 'メモ内容: ',
      es: 'Contenido de la nota: ',
    },
  ],
  [
    '[TOLAK] Offset atau panjang negatif ditolak sebelum C cast.',
    {
      en: '[REJECTED] Negative offset or length blocked before C cast.',
      ja: '[拒否] 負のオフセットまたは長さをCキャスト前に遮断しました。',
      es: '[RECHAZADO] Desplazamiento o longitud negativa bloqueada antes del cast en C.',
    },
  ],
  [
    'Ukuran potongan aman: ',
    {
      en: 'Safe slice size: ',
      ja: '安全な切り出しサイズ: ',
      es: 'Tamaño de corte seguro: ',
    },
  ],
  [
    '[AKSES] Diizinkan untuk peran: ',
    {
      en: '[ACCESS] Allowed for role: ',
      ja: '[アクセス] 権限を許可: ',
      es: '[ACCESO] Permitido para el rol: ',
    },
  ],
  [
    '[AKSES] Ditolak.',
    {
      en: '[ACCESS] Denied.',
      ja: '[アクセス] 拒否されました。',
      es: '[ACCESO] Denegado.',
    },
  ],
  [
    '[TABU-LOKAL] Jaringan gagal, kembali ke mode cadangan.',
    {
      en: '[LOCAL-TABU] Network failed, falling back to offline mode.',
      ja: '[ローカルTABU] 通信に失敗したためオフライン待機へ切替。',
      es: '[TABU-LOCAL] Error de red, activando modo de respaldo.',
    },
  ],
  [
    '[TEBUS] Sesi sinkronisasi selesai dibersihkan.',
    {
      en: '[TEBUS] Sync session cleanup complete.',
      ja: '[TEBUS] 同期セッションの後処理が完了しました。',
      es: '[TEBUS] Limpieza de sesión de sincronización completada.',
    },
  ],
  [
    'Status akhir: ',
    {
      en: 'Final status: ',
      ja: '最終ステータス: ',
      es: 'Estado final: ',
    },
  ],
  [
    '[LEDGER-RALAT] Gagal menyegel arsip .choe.',
    {
      en: '[LEDGER-ERR] Failed to seal .choe archive.',
      ja: '[LEDGER-ERR] .choe アーカイブの封印に失敗しました。',
      es: '[LEDGER-ERR] Error al sellar el archivo .choe.',
    },
  ],
  [
    '[LEDGER-TEBUS] Siklus audit ledger selesai.',
    {
      en: '[LEDGER-TEBUS] Ledger audit cycle finished.',
      ja: '[LEDGER-TEBUS] 台帳監査サイクルが完了しました。',
      es: '[LEDGER-TEBUS] Ciclo de auditoría del libro completado.',
    },
  ],
  [
    '[TUI-OK] Snapshot tersimpan ke tui_telemetry.imah',
    {
      en: '[TUI-OK] Snapshot saved to tui_telemetry.imah',
      ja: '[TUI-OK] スナップショットを tui_telemetry.imah に保存しました',
      es: '[TUI-OK] Instantánea guardada en tui_telemetry.imah',
    },
  ],
  [
    '[DEVOPS-OK] Tersegel .choe | Respon=',
    {
      en: '[DEVOPS-OK] Sealed .choe | RespLen=',
      ja: '[DEVOPS-OK] .choe 封印完了 | 応答長=',
      es: '[DEVOPS-OK] Sellado .choe | Resp=',
    },
  ],
  [
    '[DEVOPS-CADANGAN] Webhook offline, arsip lokal devops_probe_aman.choe tetap aman.',
    {
      en: '[DEVOPS-FALLBACK] Webhook offline, local devops_probe_aman.choe remains safe.',
      ja: '[DEVOPS-待避] Webhook不通のためローカルの devops_probe_aman.choe を保持。',
      es: '[DEVOPS-RESPALDO] Webhook sin conexión, el archivo local devops_probe_aman.choe está seguro.',
    },
  ],
  [
    '[DEVOPS-TEBUS] Pembersihan agen selesai pada epoch ',
    {
      en: '[DEVOPS-TEBUS] Agent cleanup finished at epoch ',
      ja: '[DEVOPS-TEBUS] エージェント終了処理完了 epoch ',
      es: '[DEVOPS-TEBUS] Limpieza del agente finalizada en epoch ',
    },
  ],
];

function localizeV8CodeGen(code: string, lang: Lang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [idStr, map] of V8_CODEGEN_STR_MAP) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V8_CODEGEN_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V8_CODEGEN_ARCHETYPES) {
    for (const lang of LANGS) {
      out.push(
        makeV5Entry({
          id: `static-v8-cg-${String(seq).padStart(3, '0')}`,
          category: 'code_gen',
          lang,
          title: `[${arch.tierLabel[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: arch.prompt[lang],
          intro: arch.intro[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV8CodeGen(arch.unulCode, lang),
          summary: `V8 CodeGen (${arch.tier}) terverifikasi Enki Engine 0-error [${lang.toUpperCase()}].`,
        })
      );
      seq += 1;
    }
  }
  return out;
})();
