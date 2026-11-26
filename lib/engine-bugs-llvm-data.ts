export type EngineBugSeverity = 'kritis' | 'tinggi' | 'sedang';

export type EngineSubsystem =
  | 'Lexer'
  | 'Parser'
  | 'Interpreter'
  | 'Memori'
  | 'Concurrency'
  | 'Jaringan & FS';

export interface EngineBugReport {
  id: string;
  title: string;
  subsystem: EngineSubsystem;
  severity: EngineBugSeverity;
  status: 'Terbuka — Butuh PR';
  filePath: string;
  lineRange: string;
  githubUrl: string;
  summary: string;
  unulRepro: string;
  actualBehavior: string;
  expectedBehavior: string;
  cRootCause: string;
  workaround: string;
  cFixProposal: string;
  llvmResolution: string;
  goodFirstIssue: boolean;
}

export interface LlvmMigrationPhase {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  unulAiRole: string;
  verificationGate: string;
  sampleUnul: string;
  sampleLlvmIr: string;
}

export interface EngineComparisonRow {
  aspect: string;
  enkiC: string;
  unulLlvm: string;
  developerImpact: string;
}

export interface EngineBugMetrics {
  total: number;
  kritis: number;
  tinggi: number;
  sedang: number;
  goodFirstIssueCount: number;
}

const REPO_BLOB_BASE = 'https://github.com/wisatamasalalu/unul/blob/main';

export const ENKI_ENGINE_BUGS: EngineBugReport[] = [
  {
    id: 'BUG-ENKI-01',
    title: 'Operator `bukan` (NOT) & Kondisi Boolean Tunggal Selalu Mengembalikan False',
    subsystem: 'Interpreter',
    severity: 'kritis',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_interpreter.c',
    lineRange: 'L1038–L1054 (vs enki_parser.c L569–L581)',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_interpreter.c#L1038-L1054`,
    summary:
      'Parser sudah membentuk node AST_OPERASI_BUKAN, namun evaluasi_kondisi() di interpreter tidak pernah menanganinya dan langsung mengembalikan 0 bila kondisi->pembanding bernilai NULL.',
    unulRepro: `datang
  takdir.soft x = 5
  takdir.soft aktif = 1

  ^^ Sintaks sah, tetapi blok ini TIDAK PERNAH dijalankan!
  jika bukan x == 2 maka
    ketik("Seharusnya tercetak karena x != 2")
  putus

  ^^ Kondisi tunggal tanpa '==' juga diam-diam selalu false!
  jika aktif maka
    ketik("Seharusnya aktif")
  putus
pergi`,
    actualBehavior:
      'Kedua blok `jika` dilewati secara diam-diam tanpa error Kiamat karena `evaluasi_kondisi()` hanya memeriksa `AST_OPERASI_LOGIKA`, lalu jatuh ke `if (!kondisi->pembanding) return 0;`.',
    expectedBehavior:
      '`jika bukan x == 2 maka` harus membalik hasil evaluasi anak kirinya (`!evaluasi_kondisi(kondisi->kiri, ram)`), dan ekspresi tunggal harus dievaluasi kebenarannya (truthiness).',
    cRootCause:
      'Di `enki_interpreter.c:1038-1054`, tidak ada cabang `if (kondisi->jenis == AST_OPERASI_BUKAN) return !evaluasi_kondisi(kondisi->kiri, ram);`. Selain itu, saat `!kondisi->pembanding`, fungsi langsung `return 0` tanpa mengevaluasi `kondisi->kiri` sebagai angka != 0 atau string non-kosong.',
    workaround:
      'Tulis pembanding eksplisit seperti `jika x != 2 maka` dan `jika aktif == 1 maka` hingga patch C digabungkan.',
    cFixProposal:
      'Tambahkan penanganan `AST_OPERASI_BUKAN` di awal `evaluasi_kondisi()`, dan ubah fallback `!kondisi->pembanding` agar mengevaluasi `kondisi->kiri` memakai truthiness Enki (angka != 0, teks non-kosong, bukan ENKI_KOSONG).',
    llvmResolution:
      'Pada frontend LLVM bertipe (typed HIR), setiap kondisi wajib diturunkan menjadi instruksi `i1` (`icmp ne` / `xor i1 %cond, true`), sehingga operator NOT tidak mungkin terlewat tanpa error kompilasi.',
    goodFirstIssue: true,
  },
  {
    id: 'BUG-ENKI-02',
    title: 'Operator `//` (Floor Division) & `:` Tidak Ditokenisasi Lexer',
    subsystem: 'Lexer',
    severity: 'tinggi',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_lexer.c',
    lineRange: 'L87 & L164–L198 (vs enki_parser.c L473–L474)',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_lexer.c#L164-L198`,
    summary:
      'Parser (parse_faktor) dan interpreter (floor) sudah mengimplementasikan operator `//` dan `:`, tetapi lexer memecah `//` menjadi dua token `/` terpisah dan menjadikan `:` selalu TOKEN_TITIK_DUA.',
    unulRepro: `datang
  takdir.soft halaman = 17 // 5
  ketik("Halaman: " + halaman)
pergi`,
    actualBehavior:
      'Memicu Kiamat Sintaksis karena lexer mengeluarkan dua token `TOKEN_OPERATOR("/")` berturut-turut alih-alih satu token `TOKEN_OPERATOR("//")`.',
    expectedBehavior:
      '`17 // 5` menghasilkan nilai bulat `3` melalui `floor(angka_kiri / angka_kanan)` yang sudah ada di `enki_interpreter.c:1578`.',
    cRootCause:
      'Blok operator ganda di `enki_lexer.c:182-188` hanya memeriksa `==`, `!=`, `>=`, `<=`, `=>`, dan `|>`. Tidak ada lookahead `if (c == \'/\' && kode_sumber[i+1] == \'/\')`. Sementara `:` sudah tertangkap lebih dulu di baris 87 sebagai `TOKEN_TITIK_DUA`.',
    workaround:
      'Gunakan pembagian biasa `/` dipadukan dengan fungsi pembulatan atau modul pembantu hingga lexer mendukung lookahead `//`.',
    cFixProposal:
      'Tambahkan cabang lookahead `if (c == \'/\' && kode_sumber[i+1] == \'/\')` pada `enki_lexer.c` sebelum fallback operator 1-karakter untuk memancarkan `TOKEN_OPERATOR("//")`, serta dokumentasikan apakah `:` dikhususkan untuk objek/kasus saja.',
    llvmResolution:
      'Tabel token tunggal (single-source-of-truth token spec) antara lexer, parser, dan LLVM codegen mencegah ketidaksinkronan operator mati seperti ini.',
    goodFirstIssue: true,
  },
  {
    id: 'BUG-ENKI-03',
    title: '`bukan` di Tengah Kondisi (`dan bukan`) Gagal Parse & Tanpa Prioritas `dan` vs `atau`',
    subsystem: 'Parser',
    severity: 'tinggi',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_parser.c',
    lineRange: 'L565–L615',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_parser.c#L565-L615`,
    summary:
      'parse_syarat_logika() hanya memeriksa kata kunci `bukan` pada awal ekspresi dan mem-parse `dan`/`atau` secara datar kiri-ke-kanan tanpa prioritas maupun pengelompokan tanda kurung.',
    unulRepro: `datang
  takdir.soft a = 1
  takdir.soft b = 0
  takdir.soft c = 0

  ^^ 1) 'bukan' setelah 'dan' langsung error parser
  jika a == 1 dan bukan b == 2 maka
    ketik("A aktif dan B bukan 2")
  putus

  ^^ 2) Dievaluasi sebagai (a == 1 atau b == 1) dan c == 1 -> FALSE!
  jika a == 1 atau b == 1 dan c == 1 maka
    ketik("Seharusnya TRUE karena 'dan' lebih kuat dari 'atau'")
  putus
pergi`,
    actualBehavior:
      'Kasus (1) gagal diparse karena cabang kanan `while (dan/atau)` memanggil `parse_ekspresi(p)` langsung tanpa cek `TOKEN_LOGIKA("bukan")`. Kasus (2) salah evaluasi karena tidak mengikuti prioritas logika standar (`bukan` > `dan` > `atau`).',
    expectedBehavior:
      'Parser logika bertingkat: `parse_logika_atau()` → `parse_logika_dan()` → `parse_logika_bukan()` → `parse_perbandingan()` dengan dukungan tanda kurung `( ... )`.',
    cRootCause:
      'Seluruh operator logika digabung dalam satu loop `while` datar di `enki_parser.c:595-615` sehingga `dan` dan `atau` memiliki presedensi identik, dan `bukan` hanya dicek sekali pada baris 569.',
    workaround:
      'Pecah kondisi majemuk menjadi blok `jika` bersarang atau hindari mencampur `atau` dan `dan` dalam satu baris tanpa hasil variabel perantara.',
    cFixProposal:
      'Refaktor `parse_syarat_logika()` menjadi 4 fungsi rekursif bertingkat (atau Pratt parser) agar `bukan`, `dan`, `atau`, dan tanda kurung logika berjalan konsisten.',
    llvmResolution:
      'Dengan Pratt parser dan short-circuit LLVM basic blocks (`br i1 %lhs, label %rhs_bb, label %merge_bb` + `phi i1`), prioritas dan short-circuiting terjamin secara matematis.',
    goodFirstIssue: false,
  },
  {
    id: 'BUG-ENKI-04',
    title: 'Race Condition, Pointer Tidak Aligned, & Crash `free()` Invalid di Arena Statis 5 MB',
    subsystem: 'Memori',
    severity: 'kritis',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core/enki_memory.c',
    lineRange: 'L9–L80',
    githubUrl: `${REPO_BLOB_BASE}/src/core/enki_memory.c#L9-L80`,
    summary:
      'Bump allocator global `kolam_statis` 5 MB tidak dilindungi mutex/atomic, tidak menyelaraskan alamat 8-byte, dan `enki_bebas()` berisiko memanggil `free()` pada pointer arena statis jika flag `mode_dinamis` berubah.',
    unulRepro: `datang
  ^^ Tanpa 'untuk array.dinamis', mode statis 5MB aktif secara default
  ciptakan fungsi pekerja(id) maka
    takdir.soft i = 0
    effort 200 kali
      takdir.soft teks = "pesan-" + id + "-" + i
      i = i + 1
    putus
  putus

  utas pekerja(1)
  utas pekerja(2)
  tunggu(1000)
pergi`,
    actualBehavior:
      'Dua thread `pthread` membaca dan menaikkan `penunjuk_kolam += ukuran` secara bersamaan tanpa sinkronisasi → alamat buffer saling menimpa (korupsi memori). Pada arsitektur ARM/strict-alignment, alokasi string panjang ganjil membuat struct berikutnya unaligned. Bila `untuk array.dinamis` diaktifkan setelah objek statis tercipta, `free()` pada pointer arena memicu abort `invalid pointer`.',
    expectedBehavior:
      'Alokasi arena harus thread-safe (per-thread arena atau `_Atomic` + align 8 byte), dan `enki_bebas()` harus memeriksa apakah pointer berada di dalam rentang `[kolam_statis, kolam_statis + UKURAN_KOLAM_STATIS)` sebelum memanggil `free()`.',
    cRootCause:
      '`static size_t penunjuk_kolam = 0;` di `enki_memory.c:10` dimutasi non-atomik tanpa alignment `(ukuran + 7) & ~7`, sedangkan `enki_bebas()` di baris 71–80 hanya melihat parameter `mode_dinamis` tanpa cek rentang alamat pointer.',
    workaround:
      'Selalu letakkan pragma `untuk array.dinamis` tepat di baris pertama setelah `datang` setiap kali program memakai `utas`, `jadwal`, atau `effort "Ns"`.',
    cFixProposal:
      '1) Align semua ukuran ke kelipatan 8 byte; 2) Lindungi `penunjuk_kolam` dengan `pthread_mutex_t` atau `atomic_fetch_add`; 3) Di `enki_bebas()`, tambahkan guard `if (kolam_statis && ptr >= kolam_statis && ptr < kolam_statis + UKURAN_KOLAM_STATIS) return;` sebelum `free(ptr)`.',
    llvmResolution:
      'Backend LLVM memungkinkan pemisahan alokasi stack (`alloca`), arena per-thread terisolasi, dan runtime allocator terstandarisasi dengan cek rentang serta integrasi AddressSanitizer/ThreadSanitizer.',
    goodFirstIssue: false,
  },
  {
    id: 'BUG-ENKI-05',
    title: 'Stack Buffer Overflow pada String Literal > 4 KB & `strcpy` Tanpa Batas di Scheduler',
    subsystem: 'Lexer',
    severity: 'kritis',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_lexer.c',
    lineRange: 'L97–L140 & src/core_c/enki_scheduler.c L41–L67',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_lexer.c#L97-L140`,
    summary:
      'Lexer menyalin isi string literal ke `char buffer_teks[4096]` di stack tanpa cek batas indeks, dan `enki_scheduler.c` memakai `strcpy()` ke buffer 256 byte.',
    unulRepro: `datang
  ^^ String literal JSON/HTML/Base64 > 4096 karakter langsung meluap di stack!
  takdir.soft payload_besar = "{ ... lebih dari 4096 byte teks ... }"
  ketik(panjang(payload_besar))
pergi`,
    actualBehavior:
      'Menimpa stack frame `enki_lexer()` hingga menyebabkan segmentation fault atau kerusakan data acak. Demikian pula di `pelari_jadwal` / `pelari_effort` bila argumen waktu > 255 byte.',
    expectedBehavior:
      'String literal dapat bertumbuh dinamis (heap buffer dengan `enki_realokasi` yang menggandakan kapasitas), dan semua penyalinan teks di scheduler memakai `snprintf` / `strncpy` berbatas.',
    cRootCause:
      'Di `enki_lexer.c:97-138`, `buffer_teks[indeks_buffer++] = huruf;` dijalankan dalam loop `while` tanpa mengecek `indeks_buffer < 4094`. Di `enki_scheduler.c:44` dan `66`, `strcpy()` menyalin langsung ke `char[256]`.',
    workaround:
      'Simpan payload teks/JSON/Base64 besar di file eksternal lalu muat dengan `baca_file()` atau `impor()` alih-alih menulis string literal > 4 KB langsung di kode `.unul`.',
    cFixProposal:
      'Ganti `char buffer_teks[4096]` di `enki_lexer.c` menjadi buffer dinamis yang membesar otomatis (`kap *= 2`), dan ganti seluruh `strcpy()` di `enki_scheduler.c` dengan `snprintf(dst, sizeof(dst), "%s", src)`.',
    llvmResolution:
      'Frontend compiler baru menyimpan string literal sebagai slice langsung ke source buffer (zero-copy) atau `std::string`/dynamic vector, lalu menurunkannya menjadi konstanta global LLVM (`private unnamed_addr constant [N x i8]`).',
    goodFirstIssue: true,
  },
  {
    id: 'BUG-ENKI-06',
    title: 'Thread `utas` Kehilangan Sub-Dimensi (`anak_anak`) & Variabel Scope Induk',
    subsystem: 'Concurrency',
    severity: 'tinggi',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_interpreter.c',
    lineRange: 'L3822–L3852 (salin_ram_untuk_utas)',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_interpreter.c#L3822-L3852`,
    summary:
      'Saat thread baru dibuat oleh `utas` atau `jadwal`, fungsi `salin_ram_untuk_utas()` hanya menyalin variabel datar pada frame saat ini dan lupa menyalin `anak_anak` serta rantai scope `sumber->induk`.',
    unulRepro: `datang
  untuk array.dinamis
  takdir.soft konfig = {}
  konfig.host = "127.0.0.1"
  konfig.port = 8080

  ciptakan fungsi jalankan_worker() maka
    ^^ Di dalam thread 'utas', konfig.host kosong karena anak_anak tidak tersalin!
    ketik("Host: " + konfig.host)
  putus

  utas jalankan_worker()
  tunggu(500)
pergi`,
    actualBehavior:
      'Variabel bersarang (`konfig.host`) atau variabel global ketika `utas` dipanggil dari dalam fungsi lain tidak terbaca di dalam thread paralel karena `anak_anak` bernilai `NULL` pada RAM salinan.',
    expectedBehavior:
      'Salinan RAM thread harus menyertakan `anak_anak` secara rekursif (seperti `salin_ram_rekursif` pada baris 524–526) dan meratakan variabel dari rantai `sumber->induk` agar thread tidak kehilangan konteks.',
    cRootCause:
      'Pada `enki_interpreter.c:3823`, `ciptakan_ram_mini(NULL)` memutus `induk`, dan loop baris 3830–3850 tidak menyertakan blok `if (sumber->kavling[i].anak_anak) baru->kavling[...].anak_anak = salin_ram_rekursif(...)`.',
    workaround:
      'Kirim data yang dibutuhkan thread secara eksplisit sebagai argumen primitif atau lewat `buka_portal()` / `kirim_portal()` / `terima_portal()`.',
    cFixProposal:
      'Salin rantai `sumber->induk` dari root ke leaf ke dalam `baru`, dan tambahkan salinan rekursif `anak_anak` (dengan pengecualian referensi langsung untuk `ENKI_PORTAL`) di `salin_ram_untuk_utas()`.',
    llvmResolution:
      'Pada arsitektur LLVM, closure/thread capture dianalisis secara eksplisit pada tahap semantic analysis sehingga setiap variabel yang ditangkap thread punya layout struct yang terverifikasi saat kompilasi.',
    goodFirstIssue: false,
  },
  {
    id: 'BUG-ENKI-07',
    title: 'Overflow 32-Bit pada `usleep()` Membuat `jadwal` > ~71 Menit Bangun Salah Waktu',
    subsystem: 'Concurrency',
    severity: 'sedang',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_scheduler.c',
    lineRange: 'L25, L49–L51, L73–L76',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_scheduler.c#L49-L79`,
    summary:
      'Fungsi `pelari_jadwal` dan `pelari_effort` memanggil `usleep(jeda_ms * 1000)` padahal `usleep()` hanya menerima `useconds_t` 32-bit (maksimum ~4.294 detik / 71,5 menit, bahkan sebagian POSIX menolak >= 1.000.000 µs).',
    unulRepro: `datang
  untuk array.dinamis
  ^^ Menjadwalkan tugas untuk beberapa jam lagi / besok pagi
  jadwal "07:00:00" maka
    ketik("Backup harian dimulai")
  putus
  tunggu(5000)
pergi`,
    actualBehavior:
      'Bila jarak waktu > 71 menit (hingga 24 jam = 86.400.000.000 µs), nilai `jeda_ms * 1000` terpotong modulo 2^32 pada parameter `useconds_t`, atau `usleep()` langsung gagal (`EINVAL`) dan mengeksekusi blok terlalu cepat.',
    expectedBehavior:
      'Penundaan akurat untuk durasi berapa pun (detik hingga 24 jam+) menggunakan `nanosleep()` dengan `struct timespec` 64-bit dan loop pemulihan `EINTR`.',
    cRootCause:
      'Pemakaian fungsi usang POSIX `usleep(jeda_ms * 1000)` di `enki_scheduler.c:51` dan `76` alih-alih `nanosleep(&ts, &rem)` yang memisahkan `tv_sec = jeda_ms / 1000` dan `tv_nsec = (jeda_ms % 1000) * 1000000L`.',
    workaround:
      'Untuk interval panjang di produksi, pecah tidur menjadi siklus pendek (misal tiap 1 menit cek jam sistem) atau orkestrasi dari cron / n8n.',
    cFixProposal:
      'Buat helper `enki_tidur_ms(long long ms)` berbasis `nanosleep()` (Linux/macOS) dan `Sleep()` (Windows) untuk menggantikan seluruh pemanggilan `usleep()` di `enki_scheduler.c`.',
    llvmResolution:
      'Runtime standar UNUL-LLVM (`libunul_rt`) menyediakan primitif timer lintas-OS berbasis monotonic clock 64-bit (`clock_nanosleep` / `std::thread::sleep`) yang tidak mungkin overflow.',
    goodFirstIssue: true,
  },
  {
    id: 'BUG-ENKI-08',
    title: 'HTTP Body Kosong Tanpa Null-Terminator & Crash `ftell() == -1` pada `baca_file()`',
    subsystem: 'Jaringan & FS',
    severity: 'sedang',
    status: 'Terbuka — Butuh PR',
    filePath: 'src/core_c/enki_network.c',
    lineRange: 'L33–L51 & src/core_c/enki_file_system.c L38–L53',
    githubUrl: `${REPO_BLOB_BASE}/src/core_c/enki_network.c#L29-L52`,
    summary:
      '`sihir_ambil()`/`sihir_setor()` mengalokasikan 1 byte `malloc(1)` tanpa `chunk.respon[0] = \'\\0\'` bila respons HTTP 0 byte, sementara `sihir_baca_file()` tidak memeriksa `ftell(f) < 0` untuk file spesial/direktori.',
    unulRepro: `datang
  untuk array.dinamis
  ^^ 1) Endpoint yang merespons HTTP 204 (body kosong 0 byte)
  takdir.soft res = ambil_web("https://httpbin.org/status/204")
  ketik("Respon: [" + res + "]")

  ^^ 2) Membaca direktori atau pipe (/proc/version) pada Linux
  takdir.soft isi = baca_file("/proc/version")
  ketik(isi)
pergi`,
    actualBehavior:
      'Pada kasus (1), callback curl tidak pernah dipanggil sehingga `chunk.respon[0]` berisi memori tak terinisialisasi (sampah/crash `strlen`). Pada kasus (2), `ftell()` mengembalikan `-1` (atau `0` untuk `/proc`), sehingga `enki_alokasi(fsize + 1, 1)` mengembalikan `NULL` lalu `string[fsize] = 0` langsung **segfault**.',
    expectedBehavior:
      'Respons HTTP 0 byte menghasilkan string kosong valid `""`, dan `baca_file()` membaca secara streaming (chunked buffer) atau memeriksa `fsize < 0` serta mengembalikan error terkendali ke `coba/tabu`.',
    cRootCause:
      'Di `enki_network.c:33` & `58`, `enki_alokasi(1, 1)` memakai `malloc(1)` tanpa inisialisasi `\0`. Di `enki_file_system.c:43-51`, `fsize` tidak pernah divalidasi `>= 0` dan `fread` tidak dicek return value-nya.',
    workaround:
      'Pastikan endpoint API selalu mengembalikan body non-kosong (misal `"{}"`), dan hanya panggil `baca_file()` pada berkas reguler yang sudah dipastikan ada lewat `cari()`.',
    cFixProposal:
      'Tambahkan `chunk.respon[0] = \'\\0\';` segera setelah alokasi di `enki_network.c:34` & `59`, dan ubah `sihir_baca_file()` untuk memakai loop `fread` bertahap (4 KB chunk) agar aman untuk file biasa maupun `/proc`/pipe.',
    llvmResolution:
      'Runtime I/O dan HTTP pada backend LLVM mengembalikan struktur `UnulString { ptr, len }` eksplisit (length-prefixed, bukan bergantung pada `\0`) dengan jalur error terpadu ke `coba/tabu`.',
    goodFirstIssue: true,
  },
];

export const ENGINE_COMPARISON_ROWS: EngineComparisonRow[] = [
  {
    aspect: 'Model Eksekusi',
    enkiC: 'Tree-walking AST interpreter di C (berjalan langsung di atas struktur pohon AST)',
    unulLlvm: 'Kompilasi AOT ke kode mesin native (ELF/Mach-O/PE) + LLVM ORC JIT untuk mode skrip/REPL',
    developerImpact: 'Eksekusi komputasi & loop puluhan kali lebih cepat serta bisa distribusi 1 binary mandiri',
  },
  {
    aspect: 'Pemeriksaan Tipe & Semantik',
    enkiC: 'Dinamis saat runtime; bug seperti `AST_OPERASI_BUKAN` atau typo variabel baru ketahuan saat baris dijalankan',
    unulLlvm: 'Fase Semantic & Type Checker sebelum codegen + `LLVMVerifyModule` memvalidasi seluruh IR secara ketat',
    developerImpact: 'Menangkap pelanggaran `takdir.hard`, pragma memori, dan kondisi tak valid sebelum program berjalan',
  },
  {
    aspect: 'Manajemen Memori',
    enkiC: 'Arena 5 MB global (`static penunjuk_kolam`) + `malloc/free` berdasarkan flag mode aktif',
    unulLlvm: 'Alokasi stack (`alloca`), arena terisolasi per-thread, dan runtime allocator terstandarisasi dengan ASan/TSan',
    developerImpact: 'Menghilangkan kelas bug race condition arena & `free(): invalid pointer`',
  },
  {
    aspect: 'Kemandirian Toolchain',
    enkiC: 'Memerlukan interpreter C Enki terpasang untuk mengeksekusi setiap berkas `.unul`',
    unulLlvm: 'Bisa mengeluarkan binary mandiri (`unul bangun`) lintas target x86_64, ARM64, hingga WebAssembly',
    developerImpact: 'Aplikasi CLI, server, maupun GUI Raylib UNUL dapat dibagikan langsung ke pengguna akhir',
  },
  {
    aspect: 'Ekosistem AI & Pengujian',
    enkiC: 'Validasi dataset dilakukan dengan menjalankan interpreter C secara serial',
    unulLlvm: 'Differential testing: membandingkan keluaran Enki C vs LLVM IR secara otomatis pada seluruh 600+ kasus uji',
    developerImpact: 'UNUL-Coder AI dapat membantu membuat test case dan sketsa IR yang langsung divalidasi oleh LLVM Verifier',
  },
];

export const LLVM_MIGRATION_PHASES: LlvmMigrationPhase[] = [
  {
    id: 'phase-1-stabilize-c',
    order: 'Tahap 01',
    title: 'Stabilisasi Enki C sebagai Golden Reference',
    subtitle: 'Perbaiki 8 bug inti sebelum menulis backend baru',
    summary:
      'Sebelum membangun backend LLVM, Enki C harus dijadikan oracle referensi yang perilakunya konsisten dan bebas undefined behavior. Jika perilaku C masih penuh bug diam-diam (seperti `bukan` yang selalu false), tim migrasi tidak punya patokan kebenaran.',
    deliverables: [
      'Menutup 8 bug terverifikasi (BUG-ENKI-01 s.d. BUG-ENKI-08) dengan PR komunitas di github.com/wisatamasalalu/unul',
      'Menyusun Golden Test Suite otomatis (input `.unul` → stdout + exit code eksak) dari contoh resmi & korpus 600 baris',
      'Membekukan spesifikasi formal tata bahasa UNUL (daftar token, prioritas operator, aturan 1-indexed, kontrak Kiamat)',
    ],
    unulAiRole:
      'UNUL-Coder AI mempercepat pembuatan unit test regresi untuk setiap bug C (termasuk edge case `bukan`, `//`, `utas`, dan `coba/tabu`) sehingga patch C bisa diuji otomatis.',
    verificationGate: '100% Golden Test Suite lulus di Enki C dengan AddressSanitizer (`-fsanitize=address,undefined`) tanpa leak/crash.',
    sampleUnul: `datang
  ^^ Kasus uji regresi BUG-ENKI-01 & BUG-ENKI-02
  takdir.hard BATAS = 17 // 5
  takdir.soft aktif = 1

  jika aktif == 1 dan bukan BATAS == 2 maka
    ketik("Hasil bulat sah: " + BATAS)
  putus
pergi`,
    sampleLlvmIr: `; Pada Tahap 01 fokus masih pada spesifikasi & Golden Oracle C
; Output eksak yang dikunci untuk differential test Tahap 02–04:
;   stdout    : "Hasil bulat sah: 3\\n"
;   exit_code : 0
;   sanitizer : 0 ASan errors, 0 UBSan errors`,
  },
  {
    id: 'phase-2-frontend-hir',
    order: 'Tahap 02',
    title: 'Frontend Mandiri & Representasi HIR',
    subtitle: 'Memisahkan Lexer + Pratt Parser + Semantic Checker dari eksekusi',
    summary:
      'Kode interpreter C saat ini menggabungkan parsing dan perilaku runtime secara erat. Kita memerlukan lapisan HIR (High-level Intermediate Representation) yang bersih agar satu frontend UNUL bisa dipakai bersama oleh interpreter lama, LSP editor, maupun backend LLVM.',
    deliverables: [
      'Lexer UTF-8 tanpa batas buffer 4 KB dengan lokasi baris/kolom presisi untuk pesan Kiamat',
      'Pratt Parser lengkap dengan presedensi operator standar (`^` → `* / // %` → `+ -` → `|>` → pembanding → `bukan` → `dan` → `atau`)',
      'Semantic Analyzer untuk memeriksa kontrak `takdir.hard`, pragma `untuk array.dinamis`/`butuh .anu`, dan resolusi modul `.unll` (`sowan`)',
    ],
    unulAiRole:
      'UNUL-Coder AI dapat menghasilkan ribuan variasi skrip sintaks kompleks (nested `jika`, `cocokkan`, pipa `|>`, modul `.unll`) untuk fuzz-testing parser baru.',
    verificationGate: 'Dump AST/HIR identik & deterministik untuk seluruh repositori `examples/` dan `tests/` tanpa satu pun false-positive Kiamat.',
    sampleUnul: `datang
  ciptakan fungsi kuadrat(x) maka
    pulang x * x
  putus

  takdir.hard HASIL = 6 |> kuadrat()
  ketik(HASIL)
pergi`,
    sampleLlvmIr: `; Hasil desugaring HIR sebelum diturunkan ke LLVM IR:
; 1. Pipa aliran "6 |> kuadrat()" diubah menjadi Call(kuadrat, [Int(6)])
; 2. Simbol "HASIL" ditandai immutable (takdir.hard) pada symbol table
; 3. Tipe ekspresi terinferensi: i64 / f64 (double Enki)`,
  },
  {
    id: 'phase-3-llvm-ir-runtime',
    order: 'Tahap 03',
    title: 'Codegen LLVM IR + Runtime Tipis `libunul_rt`',
    subtitle: 'Kompilasi logika inti ke LLVM IR, fitur ekosistem tetap di runtime C/Rust',
    summary:
      'Kunci agar upgrade ke LLVM realistis dan tidak berlarut-larut: jangan menulis ulang `.imah`, `.choe`, Raylib OTIM/SNUL, atau HTTP dari nol di LLVM IR! Cukup kompilasi alur kontrol, variabel, fungsi, dan matematika ke LLVM IR, lalu panggil pustaka runtime `libunul_rt.a` lewat FFI C ABI standar.',
    deliverables: [
      'Generator IR memakai LLVM C-API (`LLVM-C`) atau Rust `inkwell` untuk menerjemahkan HIR → LLVM IR (`.ll`)',
      'Pustaka runtime `libunul_rt` (kompilasi terpisah) membungkus `ketik()`, `.imah`, `.choe`, `.anu`, `buka_portal()`, `ambil_web()`, dan Raylib/OTIM/SNUL',
      'Integrasi wajib `LLVMVerifyModule()` dan pass optimisasi `-O2` (mem2reg, inline, DCE) otomatis',
    ],
    unulAiRole:
      'Karena LLVM IR sangat ketat dan bertele-tele, UNUL-Coder AI (atau LLM khusus compiler) membantu menyusun draf mapping HIR → LLVM C-API, sementara `LLVMVerifyModule` bertindak sebagai hakim mutlak anti-halusinasi.',
    verificationGate: 'Setiap modul `.ll` yang dihasilkan lulus `opt -passes=verify` dan `lli` menghasilkan output bit-for-bit sama dengan Enki C.',
    sampleUnul: `datang
  ciptakan fungsi tambah_skor(a, b) maka
    pulang a + b
  putus

  takdir.soft total = tambah_skor(40, 2)
  ketik(total)
pergi`,
    sampleLlvmIr: `; Modul LLVM IR hasil lowering UNUL -> LLVM (target x86_64)
declare void @unul_rt_ketik_f64(double)

define double @tambah_skor(double %a, double %b) {
entry:
  %sum = fadd double %a, %b
  ret double %sum
}

define i32 @main() {
entry:
  %total = call double @tambah_skor(double 40.0, double 2.0)
  call void @unul_rt_ketik_f64(double %total)
  ret i32 0
}`,
  },
  {
    id: 'phase-4-aot-jit-standalone',
    order: 'Tahap 04',
    title: 'Compiler AOT & Interpreter JIT Mandiri',
    subtitle: 'Satu biner `unul` untuk mode cepat (`run`) dan build produksi (`bangun`)',
    summary:
      'Dengan backend LLVM aktif, UNUL resmi menjadi bahasa mandiri sepenuhnya: pengembang bisa menjalankan skrip secara instan menggunakan LLVM ORC JIT (pengganti interpreter C) sekaligus mengompilasi proyek menjadi executable native kecil via LLD linker.',
    deliverables: [
      'Perintah `unul app.unul` berjalan lewat LLVM ORC JIT (latensi startup rendah, kecepatan mendekati native)',
      'Perintah `unul bangun app.unul -o app` menghasilkan executable mandiri (Linux/macOS/Windows) tertaut ke `libunul_rt`',
      'Pemetaan debug info DWARF agar runtime panic & Kiamat tetap menunjuk baris berkas `.unul` asli',
    ],
    unulAiRole:
      'UNUL-Coder AI terhubung langsung ke pipeline CI/CD untuk menghasilkan benchmark performa (Enki C vs UNUL-LLVM AOT/JIT) dan mendokumentasikan catatan rilis migrasi.',
    verificationGate: 'Seluruh 600 baris dataset UNUL AI + contoh Raylib/TUI/CLI lulus kompilasi AOT & eksekusi JIT dengan 0 regresi.',
    sampleUnul: `^^ Build mandiri ke binary native tanpa bergantung pada interpreter C:
^^   $ unul bangun aplikasi_kasir.unul --target=x86_64-linux -o kasir
datang
  ketik("UNUL Native Binary via LLVM aktif!")
pergi`,
    sampleLlvmIr: `; Pipeline kompilasi internal (tanpa memerlukan gcc terpisah):
;   aplikasi_kasir.unul
;     -> Frontend UNUL (Lexer + Pratt Parser + HIR)
;     -> LLVM IR + Optimisasi (-O2)
;     -> Object File (.o) via LLVM TargetMachine
;     -> Link dengan libunul_rt.a via LLD -> ./kasir (ELF/PE/Mach-O)`,
  },
];

export function filterEngineBugs(
  bugs: EngineBugReport[],
  filters: {
    severity?: EngineBugSeverity | 'all';
    subsystem?: EngineSubsystem | 'all';
    query?: string;
  }
): EngineBugReport[] {
  const q = (filters.query ?? '').trim().toLowerCase();
  return bugs.filter((bug) => {
    if (filters.severity && filters.severity !== 'all' && bug.severity !== filters.severity) {
      return false;
    }
    if (filters.subsystem && filters.subsystem !== 'all' && bug.subsystem !== filters.subsystem) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      bug.id,
      bug.title,
      bug.subsystem,
      bug.severity,
      bug.filePath,
      bug.summary,
      bug.cRootCause,
      bug.unulRepro,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function summarizeBugMetrics(bugs: EngineBugReport[]): EngineBugMetrics {
  return {
    total: bugs.length,
    kritis: bugs.filter((b) => b.severity === 'kritis').length,
    tinggi: bugs.filter((b) => b.severity === 'tinggi').length,
    sedang: bugs.filter((b) => b.severity === 'sedang').length,
    goodFirstIssueCount: bugs.filter((b) => b.goodFirstIssue).length,
  };
}

export function buildBugContributionMarkdown(bug: EngineBugReport): string {
  return [
    `## [${bug.id}] ${bug.title}`,
    '',
    `- **Subsistem:** ${bug.subsystem}`,
    `- **Tingkat Keparahan:** ${bug.severity.toUpperCase()}`,
    `- **Lokasi Kode C:** \`${bug.filePath}\` (${bug.lineRange})`,
    `- **Tautan Referensi:** ${bug.githubUrl}`,
    '',
    '### Ringkasan Masalah',
    bug.summary,
    '',
    '### Reproduksi Minimal (Sintaks UNUL Valid)',
    '```unul',
    bug.unulRepro,
    '```',
    '',
    '### Perilaku Aktual vs Diharapkan',
    `- **Aktual:** ${bug.actualBehavior}`,
    `- **Diharapkan:** ${bug.expectedBehavior}`,
    '',
    '### Akar Masalah di Engine C',
    bug.cRootCause,
    '',
    '### Rencana Perbaikan (Patch C)',
    bug.cFixProposal,
    '',
    '### Catatan Arsitektur LLVM',
    bug.llvmResolution,
    '',
    '### Checklist Pull Request',
    '- [ ] Tambah kasus uji minimal di `tests/c/` yang gagal sebelum patch dan lulus sesudah patch',
    '- [ ] Jalankan kompilasi dengan `-Wall -Wextra -fsanitize=address,undefined` tanpa galat baru',
    '- [ ] Pastikan seluruh test eksisting di `github.com/wisatamasalalu/unul` tetap lulus',
  ].join('\n');
}

export function buildGitHubNewIssueUrl(bug: EngineBugReport): string {
  const title = encodeURIComponent(`[${bug.id}] ${bug.title}`);
  const body = encodeURIComponent(buildBugContributionMarkdown(bug));
  return `https://github.com/wisatamasalalu/unul/issues/new?title=${title}&body=${body}`;
}
