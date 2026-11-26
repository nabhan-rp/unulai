import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V9_DOMAIN_LABELS, type V9DomainKey, type V9Lang } from './deep-static-v9-codegen-a';

interface V9QaArchetype {
  key: string;
  domain: V9DomainKey;
  title: Record<V9Lang, string>;
  question: Record<V9Lang, string>;
  answer: Record<V9Lang, string>;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

// 30 unique intermediate Q&A archetypes (6 per domain x 5 domains) x 2 langs (ID, EN) = 60 rows
const V9_QA_ARCHETYPES: V9QaArchetype[] = [
  // ============================================================================
  // DOMAIN 1: ALGORITMA 1-INDEXED, STRUKTUR DATA & OLAH TEKS/CSV (6 archetypes)
  // ============================================================================
  {
    key: 'qa_d1_01_one_indexed_pagination_math',
    domain: 'algoritma',
    title: {
      id: 'Rumus Matematika Paginasi & Binary Search 1-Indexed di UNUL',
      en: '1-Indexed Pagination and Binary Search Index Math in UNUL',
    },
    question: {
      id: 'Bagaimana rumus yang tepat untuk menghitung indeks awal/akhir paginasi dan titik tengah binary search pada array UNUL yang bersifat 1-indexed?',
      en: 'What are the exact formulas for pagination start/end slices and binary search midpoints on UNUL 1-indexed arrays?',
    },
    answer: {
      id: 'Karena array UNUL dimulai dari indeks `1` hingga `panjang(arr)`: (1) Untuk paginasi 1-based (`halaman >= 1`, `per_hal`), gunakan `mulai = ((halaman - 1) * per_hal) + 1` dan `akhir = min(mulai + per_hal - 1, panjang(arr))`. (2) Untuk binary search, inisialisasi `kiri = 1` dan `kanan = panjang(arr)`, loop dengan `siklus selama kiri <= kanan`, lalu hitung `tengah = lantai((kiri + kanan) / 2)`. Pola ini mencegah kesalahan *off-by-one* di batas pertama maupun terakhir.',
      en: 'Because UNUL arrays run from `1` to `panjang(arr)`: (1) For 1-based pagination (`page >= 1`, `per_page`), compute `start = ((page - 1) * per_page) + 1` and `end = min(start + per_page - 1, panjang(arr))`. (2) For binary search, set `left = 1` and `right = panjang(arr)`, loop `siklus selama left <= right`, and compute `mid = lantai((left + right) / 2)`. This eliminates off-by-one errors at both ends.',
    },
    extraFiles: [
      {
        filename: 'rumus_indeks.unul',
        lang: 'unul',
        content: `datang
takdir.soft hal = 2
takdir.soft per_hal = 10
takdir.soft mulai = ((hal - 1) * per_hal) + 1
takdir.soft akhir = mulai + per_hal - 1
ketik("Rentang 1-indexed: " + mulai + ".." + akhir)
pergi`,
      },
    ],
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-indeks-satu',
  },
  {
    key: 'qa_d1_02_ko_vs_ku_tradeoff',
    domain: 'algoritma',
    title: {
      id: 'Kapan Memilih ko() (Dinamis) vs ku() (Statis) pada Program Menengah',
      en: 'When to Choose ko() (Dynamic) vs ku() (Static) Arrays in Daily UNUL Code',
    },
    question: {
      id: 'Apa perbedaan praktis antara `ko()` dengan pragma `untuk array.dinamis` dan `ku()` dengan pragma `untuk array.statis`, serta kapan masing-masing sebaiknya dipilih?',
      en: 'What is the practical trade-off between `ko()` (`untuk array.dinamis`) and `ku()` (`untuk array.statis`), and when should you pick each?',
    },
    answer: {
      id: 'Gunakan **`ko(...)`** (`untuk array.dinamis`) bila ukuran koleksi berubah-ubah di runtime — misalnya hasil filter CSV, antrean tugas, atau log yang ditambah via `tambah()`. Pilih **`ku(...)`** (`untuk array.statis`) untuk tabel konstan berukuran tetap seperti daftar nama bulan, bobot skor, atau peta kode status HTTP agar struktur memori lebih ketat dan intent "ukuran tetap" langsung jelas terbaca oleh tim.',
      en: 'Use **`ko(...)`** (`untuk array.dinamis`) whenever collection length grows or shrinks at runtime—such as filtered CSV rows, queues, or dynamic logs mutated with `tambah()`. Choose **`ku(...)`** (`untuk array.statis`) for fixed-size lookup tables such as month names, tax brackets, or status codes so immutability of length is explicit.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-ko-vs-ku',
  },
  {
    key: 'qa_d1_03_pecah_teks_empty_csv',
    domain: 'algoritma',
    title: {
      id: 'Menangani Kolom Kosong Saat Memecah CSV dengan pecah_teks()',
      en: 'Handling Empty Fields Safely When Parsing CSV with pecah_teks()',
    },
    question: {
      id: 'Mengapa baris CSV seperti `"A,,10"` kadang bergeser kolomnya saat diparsing menggunakan `pecah_teks()`, dan bagaimana workaround menengah yang aman?',
      en: 'Why can CSV rows like `"A,,10"` shift column indices when split with `pecah_teks()`, and what is the clean intermediate workaround?',
    },
    answer: {
      id: 'Di Enki C, `pecah_teks()` memakai perilaku pemisahan yang melewatkan token kosong berturut-turut (`,,` seperti `strtok`). Akibatnya `"A,,10"` hanya menghasilkan 2 elemen bukan 3. Solusi menengah paling praktis sebelum memanggil `pecah_teks()` adalah menyisipkan penanda eksplisit via `ganti_teks(baris, ",,", ",-," )` (diulang dua kali untuk menangani `,,,`), lalu memeriksa nilai `"-"` sebagai kolom kosong.',
      en: 'In Enki C, `pecah_teks()` collapses consecutive delimiters (`,,`, similar to `strtok`), turning `"A,,10"` into 2 tokens instead of 3. The pragmatic intermediate workaround is normalizing empty gaps with `ganti_teks(row, ",,", ",-,")` twice before splitting, then treating `"-"` as an empty cell.',
    },
    extraFiles: [
      {
        filename: 'csv_aman.unul',
        lang: 'unul',
        content: `datang
untuk array.dinamis
takdir.soft mentah = "A,,10"
takdir.soft aman = ganti_teks(ganti_teks(mentah, ",,", ",-,"), ",,", ",-,")
takdir.soft kol = pecah_teks(aman, ",")
ketik("Jumlah kolom: " + panjang(kol) + " | Kolom 2: " + kol[2])
pergi`,
      },
    ],
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-csv-kosong',
  },
  {
    key: 'qa_d1_04_pipe_operator_readability',
    domain: 'algoritma',
    title: {
      id: 'Kapan Memakai Operator Pipa |> Dibanding Pemanggilan Fungsi Bersarang',
      en: 'When to Use the Pipe Operator |> vs Nested Function Calls',
    },
    question: {
      id: 'Bagaimana pedoman memakai operator pipa `|>` pada pipeline olah teks UNUL agar kode lebih bersih tanpa melanggar batasan Enki?',
      en: 'What are the best practices for using the `|>` pipe operator in UNUL text pipelines without hitting Enki limitations?',
    },
    answer: {
      id: 'Operator `|>` sangat ideal untuk merantai 2–5 transformasi satu argumen berurutan seperti `teks |> kecil() |> pangkas() |> ganti_teks(" ", "-")`, karena alur data dibaca alami dari kiri ke kanan tanpa tumpukan tanda kurung. Namun hindari merantai terlalu banyak tahap dalam satu baris atau menyisipkan ekspresi ternary rumit di tengah pipa; pecah ke variabel perantara `takdir.soft` bila langkah membutuhkan percabangan atau penanganan `coba/tabu`.',
      en: 'Use `|>` for 2–5 linear data transforms such as `text |> kecil() |> pangkas() |> ganti_teks(" ", "-")` so data flows left-to-right without nested parentheses. Avoid jamming complex ternaries or multi-branch validation into a single pipe chain; assign intermediate `takdir.soft` variables whenever error handling (`coba/tabu`) or branching is needed.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-pipa',
  },
  {
    key: 'qa_d1_05_ke_angka_coba_tabu',
    domain: 'algoritma',
    title: {
      id: 'Strategi Konversi Aman ke_angka() untuk Input CSV dan CLI',
      en: 'Safe Numeric Parsing with ke_angka() for Untrusted CSV and CLI Inputs',
    },
    question: {
      id: 'Bagaimana pola menengah yang direkomendasikan untuk mengubah string input pengguna atau kolom CSV menjadi angka tanpa membuat program berhenti mendadak?',
      en: 'What is the recommended intermediate pattern for converting user or CSV strings into numbers without crashing the program?',
    },
    answer: {
      id: 'Selalu bungkus validasi format dan konversi dalam satu fungsi helper kecil `ke_angka_aman(teks, default)`. Pertama, bersihkan spasi memakai `pangkas(teks)` dan cek pola digit menggunakan `cocok(bersih, "^-?[0-9]+(\\.[0-9]+)?$")`. Bila cocok, panggil `ke_angka(bersih)` di dalam blok `coba ... tabu`; jika gagal atau tidak cocok, kembalikan nilai `default` sehingga pipeline batch CSV tetap berjalan stabil.',
      en: 'Wrap parsing in a reusable helper `ke_angka_aman(text, fallback)`. First trim whitespace with `pangkas(text)` and verify the shape using `cocok(clean, "^-?[0-9]+(\\.[0-9]+)?$")`. Only then invoke `ke_angka(clean)` inside `coba ... tabu`, returning `fallback` on invalid rows so batch pipelines stay resilient.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-ke-angka',
  },
  {
    key: 'qa_d1_06_cocok_vs_ganti_teks',
    domain: 'algoritma',
    title: {
      id: 'Memilih Regex cocok() vs Substitusi Literal ganti_teks()',
      en: 'Choosing Regex cocok() vs Literal Substitution ganti_teks()',
    },
    question: {
      id: 'Dalam pemrosesan log dan teks harian di UNUL, kapan sebaiknya memakai `cocok()` dan kapan cukup memakai `ganti_teks()`?',
      en: 'In everyday UNUL text and log processing, when should you use `cocok()` versus `ganti_teks()`?',
    },
    answer: {
      id: 'Gunakan **`cocok(teks, pola)`** untuk validasi struktur dan klasifikasi baris (misalnya cek awalan `^ERR`, format email, kode invoice `^INV-[0-9]{4}$`, atau tanggal `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`). Gunakan **`ganti_teks(teks, cari, ganti)`** untuk normalisasi literal yang pasti seperti mengganti pemisah `";"` ke `","`, menyensor kata tertentu, atau mengubah spasi ke tanda hubung `"-"` pada pembuat slug.',
      en: 'Use **`cocok(text, pattern)`** for structural validation and log classification (anchored prefixes like `^ERR`, invoice IDs `^INV-[0-9]{4}$`, or ISO dates). Use **`ganti_teks(text, find, replace)`** for deterministic literal normalization such as swapping delimiters, redacting tokens, or building URL slugs.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-regex-vs-ganti',
  },

  // ============================================================================
  // DOMAIN 2: UTILITAS CLI HARIAN, MODUL .unll & PERSISTENSI .imah (6 archetypes)
  // ============================================================================
  {
    key: 'qa_d2_01_when_extract_unll',
    domain: 'cli_unll_imah',
    title: {
      id: 'Kapan Memecah Kode Menjadi Pustaka .unll dan Struktur Folder Idealnya',
      en: 'When to Extract Code into a .unll Library and Ideal Project Layout',
    },
    question: {
      id: 'Pada titik mana kode UNUL sebaiknya dipisah menjadi modul `.unll`, dan bagaimana tata letak folder yang rapi untuk aplikasi CLI menengah?',
      en: 'When should UNUL helpers be extracted into `.unll` modules, and what directory layout works best for intermediate CLI apps?',
    },
    answer: {
      id: 'Ekstrak ke berkas `.unll` begitu sekumpulan fungsi murni dipakai di lebih dari satu skrip (misalnya validator, formatter rupiah/tanggal, atau pembungkus penyimpanan `.imah`) atau ketika berkas utama `main.unul` mulai melewati ~120 baris. Susun proyek secara sederhana: letakkan titik masuk di `main.unul`, pustaka pembantu di `lib/format.unll` & `lib/validasi.unll`, lalu muat dengan `sowan "lib/format.unll"`.',
      en: 'Extract pure helper groups into `.unll` files once they are shared across scripts (formatters, validators, `.imah` repository helpers) or when `main.unul` grows past ~120 lines. Keep a clean flat layout: `main.unul` at root, libraries under `lib/*.unll`, imported via `sowan "lib/format.unll"`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-struktur-unll',
  },
  {
    key: 'qa_d2_02_unll_rules_no_datang',
    domain: 'cli_unll_imah',
    title: {
      id: 'Aturan Wajib Modul .unll: Tanpa datang...pergi dan Tanpa Efek Samping Global',
      en: 'Mandatory .unll Module Rules: No datang...pergi and No Top-Level Side Effects',
    },
    question: {
      id: 'Mengapa berkas `.unll` tidak boleh membungkus isinya dengan `datang ... pergi`, dan aturan apa lagi yang wajib ditaati agar `sowan` tidak error?',
      en: 'Why must `.unll` library files omit `datang ... pergi`, and what other rules keep `sowan` imports clean?',
    },
    answer: {
      id: 'Ketika Enki mengeksekusi `sowan "lib/util.unll"`, isi modul disuntikkan ke konteks program utama. Jika `.unll` memuat `datang ... pergi`, parser akan menabrak batas blok entry point ganda dan memicu Kiamat. Pastikan berkas `.unll` hanya berisi deklarasi `ciptakan fungsi ... putus` (dan konstanta pembantu bila diperlukan), tanpa kode CLI interaktif (`tanya()`) di tingkat teratas, dan selalu impor berkas berekstensi `.unll` — bukan `.unul`.',
      en: 'Enki loads `sowan "lib/util.unll"` directly into the host program context. Putting `datang ... pergi` inside a `.unll` file collides with the main entry block and triggers a Kiamat error. Keep `.unll` files focused on `ciptakan fungsi ... putus` definitions, avoid top-level interactive calls like `tanya()`, and never `sowan` a `.unul` entry script.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-aturan-unll',
  },
  {
    key: 'qa_d2_03_impor_vs_cari_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Membandingkan impor() Penuh vs cari_imah() Selektif untuk Basis Data .imah',
      en: 'Full impor() vs Selective cari_imah() for .imah Persistence Files',
    },
    question: {
      id: 'Kapan kita sebaiknya membaca berkas `.imah` secara penuh dengan `impor()`, dan kapan lebih efisien memakai `cari_imah()`?',
      en: 'When should you load an entire `.imah` store with `impor()` versus querying selectively with `cari_imah()`?',
    },
    answer: {
      id: 'Gunakan **`impor("data.imah")`** untuk dataset kecil-menengah (konfigurasi aplikasi, daftar tugas harian, katalog < 500 item) yang memang perlu ditampilkan seluruhnya, disortir, atau dihitung agregatnya. Gunakan **`cari_imah("data.imah", kata_kunci)`** ketika berkas `.imah` sudah besar (arsip log transaksi, riwayat catatan ratusan baris) dan Anda hanya butuh baris yang cocok dengan satu ID atau tag tanpa memuat semua entri ke memori.',
      en: 'Use **`impor("data.imah")`** for small-to-medium stores (app configs, todo lists, catalogs) where you need full iteration, sorting, or aggregation. Switch to **`cari_imah("data.imah", keyword)`** when the `.imah` archive grows large and you only need targeted records matching an ID or tag.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-impor-vs-cari',
  },
  {
    key: 'qa_d2_04_safe_append_pattern',
    domain: 'cli_unll_imah',
    title: {
      id: 'Pola Append Aman untuk Log & Berkas Teks Menggunakan cari() + baca() + tulis()',
      en: 'Safe Log Append Pattern Using cari() + baca() + tulis()',
    },
    question: {
      id: 'Karena `tulis(path, isi)` menimpa seluruh berkas, bagaimana pola standar untuk menambahkan baris log baru tanpa kehilangan data lama?',
      en: 'Since `tulis(path, content)` overwrites the file, what is the standard pattern for appending new log entries without losing existing lines?',
    },
    answer: {
      id: 'Gunakan pola 3 langkah **Cek → Baca → Gabung & Tulis**: (1) Cek keberadaan berkas dengan `cari(path)` agar pembacaan pertama tidak melempar error. (2) Jika ada, baca isi lama ke `lama = baca(path)`. (3) Gabungkan `lama + "\\n" + baris_baru` (atau langsung `baris_baru` jika kosong) lalu simpan dengan `tulis(path, hasil)`. Bungkus dalam fungsi `tambah_baris_log(path, pesan)` agar konsisten di seluruh CLI.',
      en: 'Follow the 3-step **Check → Read → Merge & Write** pattern: (1) Call `cari(path)` first so first-run files do not fail. (2) When present, load `old = baca(path)`. (3) Concatenate `old + "\\n" + line` (or just `line` if empty) and persist with `tulis(path, next)`. Wrap this in a small `tambah_baris_log()` helper.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-pola-append',
  },
  {
    key: 'qa_d2_05_first_run_imah_init',
    domain: 'cli_unll_imah',
    title: {
      id: 'Inisialisasi First-Run Berkas .imah Tanpa Error Saat Aplikasi Pertama Dijalankan',
      en: 'Graceful First-Run .imah Initialization on Fresh Installations',
    },
    question: {
      id: 'Bagaimana cara merancang aplikasi CLI UNUL agar tetap berjalan mulus ketika berkas konfigurasi atau database `.imah` belum ada saat pertama kali dijalankan?',
      en: 'How should an UNUL CLI app bootstrap cleanly on first run when its `.imah` config or database file does not yet exist?',
    },
    answer: {
      id: 'Buat fungsi `muat_atau_inisialisasi(path)` di awal `datang`: cek `cari(path)` terlebih dahulu. Jika `0` (belum ada), bangun struktur default (misalnya `ko()` kosong atau konfigurasi bawaan) lalu segera panggil `ekspor(path, bawaan)` agar berkas `.imah` langsung tercipta di disk. Jika `1` (sudah ada), bungkus `impor(path)` dalam blok `coba maka ... tabu melanggar ralat maka ... pasrah` sehingga berkas korup tetap memiliki jalur pemulihan yang jelas.',
      en: 'Add a `muat_atau_inisialisasi(path)` bootstrapper at startup: check `cari(path)` first. If `0` (missing), create sensible defaults (`ko()` or default config) and call `ekspor(path, defaults)` immediately. If `1` (exists), wrap `impor(path)` inside `coba maka ... tabu melanggar ralat maka ... pasrah` so corrupted files degrade gracefully instead of crashing.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-first-run-imah',
  },
  {
    key: 'qa_d2_06_checksum_verification_hash',
    domain: 'cli_unll_imah',
    title: {
      id: 'Verifikasi Integritas Berkas Backup Memakai hash(baca(...))',
      en: 'Verifying Backup File Integrity Using hash(baca(...))',
    },
    question: {
      id: 'Bagaimana cara sederhana memastikan berkas `.imah` atau backup teks tidak berubah atau rusak saat dipindahkan antar mesin menggunakan fitur bawaan UNUL?',
      en: 'How can you verify that an `.imah` export or text backup was not corrupted or tampered with across machines using built-in UNUL functions?',
    },
    answer: {
      id: 'Saat membuat backup, hitung sidik jari isi berkas memakai `takdir.soft sidik = hash(baca(berkas))` dan simpan nilainya ke berkas pendamping seperti `backup.sha.txt`. Ketika melakukan restore, baca ulang isi berkas target, hitung ulang `hash(baca(berkas))`, lalu bandingkan kesamaannya dengan isi `backup.sha.txt` sebelum menjalankan `impor()`. Jika berbeda, batalkan restore dan tampilkan peringatan integritas.',
      en: 'When writing a backup, compute a digest via `hash(baca(file))` and write it to a sidecar file like `backup.sha.txt`. Prior to restore, recompute `hash(baca(file))` and compare it against the stored digest; abort the restore and warn the user if the digests diverge.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-verifikasi-hash',
  },

  // ============================================================================
  // DOMAIN 3: KLIEN HTTP, AUTENTIKASI LOKAL & KRIPTO .choe/.anu (6 archetypes)
  // ============================================================================
  {
    key: 'qa_d3_01_http_retry_safe_jeda',
    domain: 'http_auth_kripto',
    title: {
      id: 'Strategi Retry HTTP Aman & Satuan Durasi jeda() yang Valid di Enki',
      en: 'Safe HTTP Retry Strategy and Valid jeda() Duration Units in Enki',
    },
    question: {
      id: 'Bagaimana pola retry HTTP yang baik di UNUL dan apa kesalahan umum saat menentukan durasi pada fungsi `jeda()`?',
      en: 'What is the proper HTTP retry pattern in UNUL, and what common mistake occurs with `jeda()` duration arguments?',
    },
    answer: {
      id: 'Gunakan perulangan terbatas (misalnya maksimal 3 percobaan) yang membungkus `ambil(url)` di dalam `coba ... tabu`, lalu berikan jeda singkat sebelum percobaan berikutnya. Perhatikan satuan resmi `jeda()`: gunakan string seperti `"1s"` atau `"500ms"` sesuai versi runtime, atau angka detik eksplisit yang teruji — **jangan** menulis unit tidak standar seperti `"500milidetik"` yang bisa diabaikan atau jatuh ke durasi default. Selalu kembalikan pesan gagal terstruktur setelah percobaan terakhir habis.',
      en: 'Use a bounded loop (e.g., max 3 attempts) wrapping `ambil(url)` inside `coba ... tabu` with a short pause between failures. Always pass valid `jeda()` units (e.g., `"1s"` or `"500ms"`) rather than non-standard suffixes, and return a clean structured error object once retries are exhausted.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-http-retry',
  },
  {
    key: 'qa_d3_02_ambil_kirim_ubah_verbs',
    domain: 'http_auth_kripto',
    title: {
      id: 'Memilih Fungsi HTTP UNUL: ambil() (GET), kirim() (POST), dan ubah() (PUT)',
      en: 'Choosing UNUL HTTP Verbs: ambil() (GET), kirim() (POST), and ubah() (PUT)',
    },
    question: {
      id: 'Apa perbedaan semantik antara `ambil()`, `kirim()`, dan `ubah()` di UNUL saat membangun klien REST API menengah?',
      en: 'What are the semantic differences between `ambil()`, `kirim()`, and `ubah()` when building an intermediate REST client in UNUL?',
    },
    answer: {
      id: 'Tiga kata kerja HTTP utama UNUL memetakan langsung ke operasi REST: (1) **`ambil(url)`** melakukan HTTP `GET` yang bersifat baca-saja (*idempotent*), cocok untuk menarik daftar item atau cek status server. (2) **`kirim(url, payload)`** melakukan HTTP `POST` untuk membuat sumber daya baru atau mengirim event/webhook. (3) **`ubah(url, payload)`** melakukan HTTP `PUT` untuk memperbarui/mengganti sumber daya yang sudah memiliki ID spesifik seperti `/api/tugas/42`.',
      en: 'UNUL maps cleanly to standard REST semantics: (1) **`ambil(url)`** sends an idempotent HTTP `GET` for fetching resources or health checks. (2) **`kirim(url, payload)`** sends HTTP `POST` to create records or trigger webhooks. (3) **`ubah(url, payload)`** sends HTTP `PUT` to replace or update an existing identified resource such as `/api/tasks/42`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-http-verbs',
  },
  {
    key: 'qa_d3_03_bisik_salted_hash_auth',
    domain: 'http_auth_kripto',
    title: {
      id: 'Mengapa Input Sandi CLI Wajib Memakai bisik() + Salted hash()',
      en: 'Why Local CLI Auth Must Pair bisik() with Salted hash()',
    },
    question: {
      id: 'Mengapa kita tidak boleh memakai `tanya()` untuk meminta kata sandi dan menyimpan hasil mentah atau hash tanpa salt di berkas `.imah`?',
      en: 'Why should CLI authentication avoid `tanya()` for passwords and avoid storing raw passwords or unsalted hashes in `.imah`?',
    },
    answer: {
      id: 'Dua lapisan perlindungan wajib dipadukan: (1) **`bisik("Sandi: ")`** mematikan echo terminal sehingga sandi tidak terlihat di layar maupun riwayat tampilan CLI, berbeda dari `tanya()`. (2) Sebelum disimpan ke `.imah`, selalu gabungkan sandi dengan salt unik per pengguna atau per aplikasi (`hash(salt + ":" + sandi)`) agar dua pengguna dengan sandi sama tetap menghasilkan digest berbeda dan tidak rentan terhadap tabel lookup mentah.',
      en: 'Combine two essential defenses: (1) **`bisik("Password: ")`** suppresses terminal echo so secrets are never exposed on screen, unlike `tanya()`. (2) Combine the secret with a dedicated salt (`hash(salt + ":" + password)`) before saving to `.imah` so identical passwords produce distinct digests and resist lookup tables.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-bisik-salt',
  },
  {
    key: 'qa_d3_04_choe_vs_enkripsi_vs_anu',
    domain: 'http_auth_kripto',
    title: {
      id: 'Batasan Penggunaan .choe, enkripsi() Memori, dan Brankas .anu',
      en: 'Choosing Between .choe Files, In-Memory enkripsi(), and .anu Vaults',
    },
    question: {
      id: 'Kapan aplikasi menengah UNUL cukup memakai `enkripsi()/dekripsi()` di memori, kapan membuat berkas `.choe`, dan kapan perlu brankas `.anu`?',
      en: 'When should an intermediate UNUL app use in-memory `enkripsi()/dekripsi()`, when should it use `.choe` files, and when should it adopt `.anu` vaults?',
    },
    answer: {
      id: 'Gunakan **`enkripsi(teks, kunci)` / `dekripsi(cipher, kunci)`** untuk melindungi satu token atau payload kecil sebelum dikirim lewat HTTP atau disisipkan di teks. Gunakan pola berkas **`.choe`** untuk catatan/konfigurasi terenkripsi sederhana berbasis kunci teks. Pilih brankas **`.anu`** (wajib pragma `butuh .anu`) ketika aplikasi mengelola kumpulan rahasia sensitif (API key, profil akun, buku kas) yang membutuhkan struktur penyimpanan terenkripsi tingkat vault.',
      en: 'Use **`enkripsi(text, key)` / `dekripsi(cipher, key)`** for protecting individual tokens or fields in memory or transit. Use **`.choe`** files for lightweight encrypted notes or single-blob configs. Adopt **`.anu`** vaults (with mandatory `butuh .anu`) when managing structured sensitive credentials or multi-secret stores.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-choe-vs-anu',
  },
  {
    key: 'qa_d3_05_screening_untrusted_imah',
    domain: 'http_auth_kripto',
    title: {
      id: 'Menyaring Berkas .imah dari Sumber Eksternal Sebelum impor() (BUG-ENKI-10)',
      en: 'Screening Untrusted External .imah Files Before impor() (BUG-ENKI-10)',
    },
    question: {
      id: 'Apa risiko keamanan mengimpor berkas `.imah` yang berasal dari internet atau pengguna lain secara langsung, dan bagaimana cara menyaringnya?',
      en: 'What is the security risk of passing an untrusted external `.imah` file directly to `impor()`, and how can intermediate apps screen it safely?',
    },
    answer: {
      id: 'Pada Engine C Enki (tercatat sebagai **BUG-ENKI-10**), pemuat `.imah` mengeksekusi isi teks berkas secara langsung sehingga berkas `.imah` berbahaya berpotensi menyisipkan perintah eksekusi sistem seperti `eksekusi(...)` atau `hapus_berkas(...)`. Sebelum memanggil `impor(path)`, baca berkas sebagai teks mentah memakai `baca(path)` lalu tolak berkas jika `cocok(isi, "(eksekusi|hapus_berkas|kirim|evaluasi)") == 1`.',
      en: 'In Enki Engine C (**BUG-ENKI-10**), `.imah` loading evaluates file content directly, meaning a malicious `.imah` can smuggle `eksekusi(...)` or `hapus_berkas(...)` calls. Before calling `impor(path)`, inspect the raw text with `baca(path)` and reject the file if `cocok(raw, "(eksekusi|hapus_berkas|kirim|evaluasi)") == 1`.',
    },
    extraFiles: [
      {
        filename: 'saring_imah.unul',
        lang: 'unul',
        content: `datang
ciptakan fungsi imah_aman(path) maka
    takdir.soft mentah = baca(path)
    jika cocok(mentah, "(eksekusi|hapus_berkas|evaluasi)") maka
        pulang 0
    putus
    pulang 1
putus
ketik("Helper skrining .imah siap.")
pergi`,
      },
    ],
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-10',
  },
  {
    key: 'qa_d3_06_offline_first_imah_queue',
    domain: 'http_auth_kripto',
    title: {
      id: 'Desain Antrean Offline-First HTTP dengan Fallback .imah',
      en: 'Designing an Offline-First HTTP Sync Queue with .imah Fallback',
    },
    question: {
      id: 'Bagaimana arsitektur menengah yang baik untuk CLI UNUL yang mengirim data ke API agar data tidak hilang saat koneksi internet terputus?',
      en: 'How should an intermediate UNUL CLI client be architected so outgoing HTTP payloads are never lost during network outages?',
    },
    answer: {
      id: 'Terapkan pola **Try-Send → Queue-on-Failure → Flush-Next-Run**: (1) Saat mengirim payload via `kirim(url, data)`, bungkus dalam `coba ... tabu`. (2) Di blok `tabu`, tambahkan payload gagal ke array `ko()` lalu simpan ke `antrean_pending.imah` via `ekspor()`. (3) Saat program dijalankan kembali atau perintah `sync` dipanggil, muat `antrean_pending.imah`, kirim ulang satu per satu, dan hanya sisakan item yang masih gagal ke `.imah` baru.',
      en: 'Use **Try-Send → Queue-on-Failure → Flush-Next-Run**: (1) Wrap `kirim(url, data)` inside `coba ... tabu`. (2) In `tabu`, append failed payloads to a `ko()` array and persist via `ekspor("pending.imah", queue)`. (3) On the next run or `sync` command, replay queued records and write back only items that still fail.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-offline-queue',
  },

  // ============================================================================
  // DOMAIN 4: REFACTORING, POLA BERSIH & BUG-SAFE HARIAN (6 archetypes)
  // ============================================================================
  {
    key: 'qa_d4_01_guard_clauses_vs_nested',
    domain: 'refactoring',
    title: {
      id: 'Mengubah Nested jika Bertingkat Menjadi Guard Clause dengan pulang Dini',
      en: 'Replacing Deeply Nested jika Blocks with Early-Return Guard Clauses',
    },
    question: {
      id: 'Mengapa pola *guard clause* dengan `pulang` dini lebih disarankan dibanding blok `jika ... lain` bersarang 3–4 lapis di UNUL?',
      en: 'Why are early-return guard clauses preferred over 3–4 levels of nested `jika ... lain` blocks in UNUL?',
    },
    answer: {
      id: 'Di UNUL, setiap blok `jika` wajib ditutup dengan `putus`. Jika Anda menumpuk 4 lapis `jika ... lain`, kode cepat miring ke kanan dan sangat rawan salah jumlah `putus` saat diedit. Dengan *guard clause*, semua kondisi tidak valid (kosong, negatif, izin ditolak) langsung keluar melalui `pulang` di awal fungsi, sehingga jalur sukses (*happy path*) tetap rata kiri, pendek, dan jauh lebih mudah diuji.',
      en: 'Every UNUL `jika` block requires a matching `putus`. Nesting 4 layers of `jika ... lain` creates rightward drift and makes mismatched `putus` bugs common during edits. Guard clauses reject invalid inputs up front with early `pulang`, keeping the happy path flat, readable, and easy to verify.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-guard-clause',
  },
  {
    key: 'qa_d4_02_pure_functions_bug17_scope',
    domain: 'refactoring',
    title: {
      id: 'Fungsi Murni & Mengembalikan Array ko() Lokal untuk Menghindari BUG-ENKI-17',
      en: 'Pure Functions & Returning Local ko() Arrays to Stay Safe from BUG-ENKI-17',
    },
    question: {
      id: 'Bagaimana cara menulis fungsi transformasi array yang bersih sekaligus kebal terhadap efek samping global dan bentrokan variabel lokal (BUG-ENKI-17)?',
      en: 'How do you write clean array transformation functions in UNUL that avoid global side effects and scope-collision pitfalls (BUG-ENKI-17)?',
    },
    answer: {
      id: 'Biasakan fungsi menerima input lewat parameter, membangun array hasil lokal baru (`takdir.soft hasil = ko()`), lalu mengembalikannya via `pulang hasil` tanpa mengubah variabel global secara diam-diam. Selain lebih mudah diuji, beri nama variabel loop dan penampung yang unik antar fungsi (misalnya `idx_f` vs `idx_m`) agar tidak terseret bug kebocoran scope variabel Enki C (**BUG-ENKI-17**) saat satu fungsi memanggil fungsi lainnya.',
      en: 'Accept input via parameters, accumulate into a fresh local `ko()` array, and return it with `pulang` rather than mutating globals. Pair this with distinct local loop/temp variable names across helper functions (e.g., `idx_f` vs `idx_m`) so nested function calls stay immune to Enki C scope leaks (**BUG-ENKI-17**).',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-17',
  },
  {
    key: 'qa_d4_03_result_object_design',
    domain: 'refactoring',
    title: {
      id: 'Merancang Pola Result Object (Status + Nilai + Pesan) di UNUL',
      en: 'Designing a Structured Result Pattern (Status + Value + Message) in UNUL',
    },
    question: {
      id: 'Bagaimana cara mengembalikan hasil operasi yang bisa sukses atau gagal tanpa mengandalkan angka ajaib seperti `-1` atau string kosong `""`?',
      en: 'How can an UNUL function signal success vs failure cleanly without relying on magic return values like `-1` or empty strings?',
    },
    answer: {
      id: 'Gunakan pola **Result Array 3 elemen 1-indexed** `ko(ok, nilai, pesan)` — misalnya `ko(1, 42, "")` untuk sukses dan `ko(0, 0, "Pembagi nol")` untuk gagal — atau pasangan fungsi pembuat `hasil_ok(v)` dan `hasil_galat(msg)`. Pemanggil cukup memeriksa `jika res[1] == 0 maka ketik("Galat: " + res[3]) putus`, sehingga kesalahan tidak pernah tersamar sebagai nilai `0` yang sah.',
      en: 'Return a standardized **3-slot 1-indexed Result array** `ko(ok, value, message)`—such as `ko(1, 42, "")` on success and `ko(0, 0, "Division by zero")` on failure—via tiny `hasil_ok()` / `hasil_galat()` constructors. Callers check `res[1]` explicitly so failures can never masquerade as valid `0` values.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-result-object',
  },
  {
    key: 'qa_d4_04_takdir_hard_bug16',
    domain: 'refactoring',
    title: {
      id: 'Menghilangkan Magic Number dengan takdir.hard Tanpa Memicu BUG-ENKI-16',
      en: 'Eliminating Magic Numbers with takdir.hard While Avoiding BUG-ENKI-16',
    },
    question: {
      id: 'Bagaimana aturan aman memakai konstanta `takdir.hard` di UNUL agar nilai konfigurasi tetap rapi namun tidak terkena bug deklarasi ulang (BUG-ENKI-16)?',
      en: 'What are the safe rules for using `takdir.hard` constants in UNUL to remove magic numbers without triggering BUG-ENKI-16?',
    },
    answer: {
      id: 'Deklarasikan konstanta bisnis (`PAJAK_PPN`, `BATAS_RETRY`, `LEBAR_KOLOM`) satu kali di bagian atas `datang` dengan huruf kapital memakai `takdir.hard`. **Jangan** pernah menulis `takdir.hard` di dalam tubuh perulangan `siklus selama` atau mendeklarasikan ulang nama konstanta yang sama di tempat lain; di Enki C (**BUG-ENKI-16**), deklarasi ulang `takdir.hard` dapat menimpa konstanta secara diam-diam atau melanggar kontrak immutability.',
      en: 'Declare domain constants (`PAJAK_PPN`, `BATAS_RETRY`, `LEBAR_KOLOM`) once near the top of `datang` in UPPER_SNAKE_CASE with `takdir.hard`. Never place `takdir.hard` inside a `siklus selama` loop or redeclare the same name elsewhere, avoiding Enki C immutability bypass (**BUG-ENKI-16**).',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-16',
  },
  {
    key: 'qa_d4_05_centralized_coba_tabu',
    domain: 'refactoring',
    title: {
      id: 'Memusatkan Penanganan Error coba / tabu / pasrah pada Batas I/O',
      en: 'Centralizing coba / tabu / pasrah Error Handling at I/O Boundaries',
    },
    question: {
      id: 'Apakah setiap fungsi kecil di UNUL perlu dibungkus `coba ... tabu`, atau di mana posisi paling ideal untuk menangani error?',
      en: 'Should every small UNUL helper wrap its body in `coba ... tabu`, or where should error handling be centralized?',
    },
    answer: {
      id: 'Jangan menebar `coba ... tabu` di fungsi kalkulasi murni — itu membuat kode bising dan menyembunyikan bug logika. Pusatkan `coba ... tabu ... pasrah` pada **batas I/O** (baca/tulis berkas, `impor()`, `ambil()/kirim()`, dan parsing input eksternal). Gunakan blok `pasrah` (setara `finally`) untuk tugas pembersihan yang wajib jalan baik saat sukses maupun gagal, seperti mencatat log selesai atau menutup status lock.',
      en: 'Keep pure computation helpers free of `coba ... tabu` noise. Centralize `coba ... tabu ... pasrah` at **I/O boundaries** (file read/write, `.imah` import, HTTP calls, untrusted parsing), using `pasrah` (`finally`) for guaranteed cleanup steps like status logging or releasing locks.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-coba-tabu',
  },
  {
    key: 'qa_d4_06_dispatcher_state_machine',
    domain: 'refactoring',
    title: {
      id: 'Pola Command Dispatcher & State Machine Sederhana untuk Aplikasi CLI',
      en: 'Clean Command Dispatcher & Finite State Machine Pattern for UNUL CLIs',
    },
    question: {
      id: 'Bagaimana cara merapikan aplikasi CLI UNUL yang memiliki 5–8 sub-perintah atau alur status pesanan agar tidak menjadi satu blok `jika` raksasa?',
      en: 'How can you structure an UNUL CLI with 5–8 subcommands or an order workflow so it avoids turning into one giant `jika` block?',
    },
    answer: {
      id: 'Pisahkan **routing** dari **implementasi**: buat satu fungsi `proses_perintah(cmd, arg)` yang hanya mencocokkan nama perintah (`"tambah"`, `"daftar"`, `"hapus"`, `"ekspor"`) lalu langsung mendelegasikan ke fungsi handler kecil (`aksi_tambah()`, `aksi_daftar()`, dst.). Untuk alur status (*state machine*), buat satu fungsi transisi `boleh_pindah(dari, ke)` yang memeriksa pasangan status sah sebelum memperbarui state.',
      en: 'Separate **routing** from **execution**: write a thin `proses_perintah(cmd, arg)` router that delegates each subcommand (`"tambah"`, `"daftar"`, `"hapus"`) to focused handler functions. For workflows, centralize valid transitions inside a single `boleh_pindah(from, to)` predicate before mutating state.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-dispatcher',
  },

  // ============================================================================
  // DOMAIN 5: KOMPONEN TUI & ANTARMUKA OTIM/SNUL RINGKAS (6 archetypes)
  // ============================================================================
  {
    key: 'qa_d5_01_fixed_width_tui_tables',
    domain: 'tui_otim_snul',
    title: {
      id: 'Teknik Padding Lebar Tetap & Pemotongan Teks untuk Tabel TUI 80 Kolom',
      en: 'Fixed-Width Padding and Truncation for Crisp 80-Column TUI Tables',
    },
    question: {
      id: 'Mengapa tabel TUI terminal sering terlihat miring saat datanya punya panjang teks berbeda, dan bagaimana cara membuatnya selalu sejajar rapi?',
      en: 'Why do terminal TUI tables lose column alignment when cell lengths vary, and how do you keep every column razor-sharp?',
    },
    answer: {
      id: 'Tabel terminal mengandalkan jumlah karakter per sel. Buat satu fungsi utilitas `sel_tetap(teks, lebar)`: jika `panjang(teks) > lebar`, potong teks lalu tambahkan `".."` agar tidak mendorong batas kolom ke kanan; jika lebih pendek, tambahkan spasi di kanan (untuk teks) atau di kiri (untuk angka) hingga `panjang(hasil) == lebar`. Dengan helper 10 baris ini, semua kolom 80-karakter selalu lurus.',
      en: 'Terminal tables depend on exact character widths per cell. Build one helper `sel_tetap(text, width)`: truncate strings longer than `width` (appending `".."`), and pad shorter values on the right (labels) or left (numbers) until `panjang(out) == width`. Every 80-column border stays perfectly aligned.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-tabel-tui',
  },
  {
    key: 'qa_d5_02_layar_bersih_kursor_coords',
    domain: 'tui_otim_snul',
    title: {
      id: 'Sistem Koordinat 1-Based pada layar_kursor(x, y) dan layar_bersih()',
      en: '1-Based Terminal Coordinates in layar_kursor(x, y) and layar_bersih()',
    },
    question: {
      id: 'Bagaimana aturan koordinat pada `layar_kursor(x, y)` di TUI UNUL dan bagaimana mencegah kedipan (*flicker*) saat memperbarui status bar?',
      en: 'How do coordinates work in UNUL `layar_kursor(x, y)`, and how can you minimize flicker when refreshing a TUI status bar?',
    },
    answer: {
      id: 'Sudut kiri atas terminal pada `layar_kursor(x, y)` adalah **`(1, 1)`** (`x` = kolom horizontal mulai 1, `y` = baris vertikal mulai 1), selaras dengan konvensi ANSI dan 1-indexed UNUL. Untuk mengurangi kedipan, panggil `layar_bersih()` hanya saat berpindah halaman/layar penuh; untuk pembaruan angka atau progress bar di baris tertentu, cukup pindahkan kursor langsung dengan `layar_kursor(1, baris_status)` lalu timpa baris dengan teks ber-padding spasi.',
      en: 'Terminal origin in `layar_kursor(x, y)` is **`(1, 1)`** (`x` = 1-based column, `y` = 1-based row). To avoid flicker, call `layar_bersih()` only on full view transitions; for live counters or progress bars, move directly with `layar_kursor(1, row)` and overwrite the line with space-padded text.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-layar-kursor',
  },
  {
    key: 'qa_d5_03_otim_snul_unul_separation',
    domain: 'tui_otim_snul',
    title: {
      id: 'Pemisahan Tanggung Jawab: Struktur .otim, Gaya .snul, dan Controller .unul',
      en: 'Clean Separation of Concerns: .otim Layout, .snul Styling, and .unul Controller',
    },
    question: {
      id: 'Bagaimana pembagian peran yang bersih antara berkas `.otim`, `.snul`, dan `.unul` dalam membangun komponen UI menengah?',
      en: 'How should responsibilities be divided across `.otim`, `.snul`, and `.unul` files in an intermediate UI component?',
    },
    answer: {
      id: 'Ikuti tiga lapis bersih: (1) **`.otim`** (`#!datang ... pergi!#`) hanya mendeklarasikan pohon struktur komponen (`<wadah>`, `<judul>`, `<teks>`, `<tombol>`) dengan `id` yang semantik. (2) **`.snul`** (`@id { latar: ...; warna: ...; }`) hanya mengatur tampilan visual (warna RGBA 8-digit, spasi, susunan baris/kolom, bingkai TUI). (3) **`.unul`** bertugas memegang state data, validasi input, dan memperbarui elemen berdasarkan `id` tanpa mencampur nilai hex warna di logika bisnis.',
      en: 'Keep three crisp layers: (1) **`.otim`** (`#!datang ... pergi!#`) declares semantic component hierarchy (`<wadah>`, `<judul>`, `<teks>`, `<tombol>`) with clean `id`s. (2) **`.snul`** (`@id { ... }`) owns all visual tokens (8-digit RGBA colors, spacing, flex direction, TUI borders). (3) **`.unul`** manages state, validation, and data updates by `id` without hardcoding styling details.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-otim-snul',
  },
  {
    key: 'qa_d5_04_single_source_tab_modal',
    domain: 'tui_otim_snul',
    title: {
      id: 'Mengelola State Tab Aktif & Modal Konfirmasi Sebagai Single Source of Truth',
      en: 'Managing Active Tab and Confirmation Modal State as a Single Source of Truth',
    },
    question: {
      id: 'Bagaimana pola manajemen state menengah agar tampilan tab aktif dan dialog modal pada aplikasi OTIM/SNUL tidak pernah tidak sinkron?',
      en: 'What intermediate state management pattern prevents active tabs and confirmation modals from getting out of sync in OTIM/SNUL apps?',
    },
    answer: {
      id: 'Simpan seluruh state UI pada variabel tunggal yang jelas (`tab_aktif`, `modal_buka`, `id_target_hapus`), lalu setiap aksi pengguna selalu memanggil satu fungsi `render_ui()` yang memperbarui judul tab, kelas aktif, dan visibilitas modal sekaligus dari state tersebut. Hindari mengubah label tombol di banyak tempat terpisah tanpa melewati satu fungsi render terpusat.',
      en: 'Hold UI state in a few explicit top-level variables (`tab_aktif`, `modal_buka`, `id_target_hapus`), and funnel every user event through a single `render_ui()` routine that updates active tab highlights and modal visibility from that single source of truth.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-ui-state',
  },
  {
    key: 'qa_d5_05_kanban_uneven_column_bounds',
    domain: 'tui_otim_snul',
    title: {
      id: 'Menjaga Batas Indeks Saat Merender Kolom Kanban TUI dengan Tinggi Berbeda',
      en: 'Bounds-Safe Rendering of Uneven Kanban Columns in a TUI Grid',
    },
    question: {
      id: 'Saat menggambar papan Kanban 3 kolom (`TODO`, `DOING`, `DONE`) di terminal dengan jumlah kartu berbeda tiap kolom, bagaimana cara menghindari error indeks di luar batas?',
      en: 'When rendering a 3-column terminal Kanban board (`TODO`, `DOING`, `DONE`) with unequal card counts per column, how do you prevent out-of-bounds index errors?',
    },
    answer: {
      id: 'Hitung dulu tinggi papan maksimum: `maks_baris = maks(panjang(todo), maks(panjang(doing), panjang(done)))`. Lalu iterasi baris `r` dari `1` hingga `maks_baris`, dan untuk setiap kolom cek `jika r <= panjang(kolom) maka isi = kolom[r] lain isi = ""` sebelum masuk ke `pad_kanan(isi, lebar)`. Pola ini menjamin tidak ada indeks ilegal meskipun satu kolom kosong sama sekali.',
      en: 'Compute `max_rows = maks(panjang(todo), maks(panjang(doing), panjang(done)))`. Loop row `r` from `1` to `max_rows`, and for each column guard with `jika r <= panjang(col) maka cell = col[r] lain cell = ""` before padding. Even empty columns render cleanly without out-of-bounds reads.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-kanban-bounds',
  },
  {
    key: 'qa_d5_06_inline_validation_otim_forms',
    domain: 'tui_otim_snul',
    title: {
      id: 'Merancang Validasi Form Inline yang Ramah Pengguna pada Komponen OTIM',
      en: 'Designing User-Friendly Inline Form Validation for OTIM Components',
    },
    question: {
      id: 'Bagaimana cara menampilkan pesan kesalahan validasi yang jelas pada form OTIM/TUI tanpa menghapus input yang sudah diketik pengguna?',
      en: 'How should an OTIM or TUI form surface clear validation errors without discarding what the user already typed?',
    },
    answer: {
      id: 'Sediakan satu elemen status khusus seperti `<teks id="pesan_galat"></teks>` di `.otim` dengan warna merah lembut di `.snul`. Buat fungsi murni `validasi_form(nama, email, nominal)` yang mengembalikan string pesan error spesifik pertama atau `""` bila valid. Saat tombol simpan ditekan, jika pesan tidak kosong cukup perbarui teks `#pesan_galat` dan biarkan nilai input tetap utuh agar pengguna hanya perlu memperbaiki bidang yang keliru.',
      en: 'Reserve a dedicated `<teks id="pesan_galat"></teks>` slot in `.otim` styled with a soft error tint in `.snul`. Run a pure `validasi_form(...)` helper returning the first actionable error message or `""` on success; when non-empty, update `#pesan_galat` while preserving all existing field inputs so the user only fixes the invalid field.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/panduan/menengah-form-inline',
  },
];

function buildV9QaEntries(): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  const langs: V9Lang[] = ['id', 'en'];
  let seq = 1;

  for (const arch of V9_QA_ARCHETYPES) {
    for (const lang of langs) {
      const id = `static-v9-qa-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;

      const label = V9_DOMAIN_LABELS[arch.domain][lang];
      const title = `[${label}] ${arch.title[lang]}`;

      entries.push(
        makeV5Entry({
          id,
          category: 'qa',
          lang,
          title,
          userPrompt: arch.question[lang],
          intro: arch.answer[lang],
          extraFiles: arch.extraFiles,
          sourceRef: arch.sourceRef,
          summary: `V9 Menengah Q&A Arsitektur & Pola (${arch.domain}) terverifikasi [${lang.toUpperCase()}].`,
        })
      );
    }
  }

  return entries;
}

export const DEEP_STATIC_V9_QA_ENTRIES: DatasetEntry[] = buildV9QaEntries();
