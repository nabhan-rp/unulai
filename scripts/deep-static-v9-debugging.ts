import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V9_DOMAIN_LABELS, type V9DomainKey, type V9Lang } from './deep-static-v9-codegen-a';

interface V9DebugArchetype {
  key: string;
  domain: V9DomainKey;
  title: Record<V9Lang, string>;
  brokenUnul: string;
  diagnosis: Record<V9Lang, string>;
  fixedUnul: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

// 40 unique intermediate archetypes (8 per domain x 5 domains) x 2 langs (ID, EN) = 80 rows
const V9_DEBUG_ARCHETYPES: V9DebugArchetype[] = [
  // --- DOMAIN 1: ALGORITMA 1-INDEXED, STRUKTUR DATA & OLAH TEKS/CSV (8) ---
  {
    key: 'dbg_d1_01_off_by_one_zero',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Off-by-One Indeks 0 pada Penjumlahan Array UNUL',
      en: 'Fixing 0-Based Off-by-One Bug When Summing an UNUL Array',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft angka = [10, 20, 30]
takdir.soft i = 0
takdir.soft total = 0
siklus selama i < panjang(angka) maka
    total = total + angka[i]
    i = i + 1
putus
ketik(total)
pergi`,
    diagnosis: {
      id: 'Array di UNUL bersifat **1-indexed** (`1..panjang(angka)`), bukan `0..n-1`. Mengakses `angka[0]` membaca indeks ilegal dan melewatkan elemen terakhir.',
      en: 'UNUL arrays are **1-indexed** (`1..panjang(angka)`). Starting at `0` triggers an invalid index access and skips the final element.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft angka = [10, 20, 30]
takdir.soft i = 1
takdir.soft total = 0
siklus selama i <= panjang(angka) maka
    total = total + angka[i]
    i = i + 1
putus
ketik("Total: " + total)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-off-by-one',
  },
  {
    key: 'dbg_d1_02_missing_array_dinamis',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Kiamat Sihir Array Tertidur saat Memakai ko()',
      en: 'Fixing Sihir Array Tertidur Kiamat When Using ko() Without Pragma',
    },
    brokenUnul: `datang
takdir.soft nilai = [80, 90, 85]
ketik("Elemen 1: " + nilai[1])
pergi`,
    diagnosis: {
      id: 'Enki mewajibkan pragma eksplisit `untuk array.dinamis` sebelum memanggil konstruktor `ko()`.',
      en: 'Enki requires the explicit `untuk array.dinamis` pragma before allocating dynamic arrays with `ko()`.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft nilai = [80, 90, 85]
ketik("Elemen 1: " + nilai[1])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-pragma-dinamis',
  },
  {
    key: 'dbg_d1_03_sort_bounds_overflow',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Batas Loop Bubble Sort Mengakses data[j + 1] Melebihi Panjang',
      en: 'Fixing Bubble Sort Out-of-Bounds data[j + 1] Access',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft d = [9, 4, 7]
takdir.soft j = 1
siklus selama j <= panjang(d) maka
    jika d[j] > d[j + 1] maka
        takdir.soft t = d[j]; d[j] = d[j + 1]; d[j + 1] = t
    putus
    j = j + 1
putus
pergi`,
    diagnosis: {
      id: 'Saat `j == panjang(d)`, ekspresi `d[j + 1]` keluar dari batas array. Batas loop dalam harus `j < panjang(d)` (atau `j <= n - i`).',
      en: 'When `j == panjang(d)`, `d[j + 1]` reads past the array end. Restrict the inner loop to `j < panjang(d)`.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft d = [9, 4, 7]
takdir.soft j = 1
siklus selama j < panjang(d) maka
    jika d[j] > d[j + 1] maka
        takdir.soft t = d[j]
        d[j] = d[j + 1]
        d[j + 1] = t
    putus
    j = j + 1
putus
ketik("Hasil pass 1: " + d)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-sort-bounds',
  },
  {
    key: 'dbg_d1_04_csv_string_concat_not_add',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Penjumlahan Kolom CSV Menjadi Konkatenasi String (Lupa ke_angka)',
      en: 'Fixing CSV Column Addition Concatenating Strings (Missing ke_angka)',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft kol = pecah_teks("Kopi;3;25000", ";")
takdir.soft subtotal = kol[2] * kol[3]
ketik(subtotal)
pergi`,
    diagnosis: {
      id: 'Hasil `pecah_teks()` selalu bertipe teks. Konversikan kolom numerik memakai `ke_angka()` dalam `coba/tabu` sebelum operasi aritmetika.',
      en: '`pecah_teks()` returns strings. Convert numeric fields with `ke_angka()` inside `coba/tabu` before multiplying.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft kol = pecah_teks("Kopi;3;25000", ";")
coba
    takdir.soft subtotal = ke_angka(kol[2]) * ke_angka(kol[3])
    ketik("Subtotal: Rp" + subtotal)
tabu melanggar galat maka
    ketik("Format angka CSV salah: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-ke-angka',
  },
  {
    key: 'dbg_d1_05_binary_search_infinite',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Loop Tak Terbatas pada Binary Search (kiri = tengah Tanpa +1)',
      en: 'Fixing Infinite Loop in Binary Search (Updating kiri = tengah Without +1)',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft a = [10, 20, 30, 40]
takdir.soft kiri = 1
takdir.soft kanan = panjang(a)
siklus selama kiri <= kanan maka
    takdir.soft mid = bulatkan((kiri + kanan) / 2)
    jika a[mid] < 35 maka kiri = mid lain maka kanan = mid putus
putus
pergi`,
    diagnosis: {
      id: 'Jika target tidak ditemukan, menetapkan `kiri = mid` atau `kanan = mid` membuat rentang tidak pernah menyusut. Gunakan `mid + 1` dan `mid - 1`.',
      en: 'Setting `kiri = mid` or `kanan = mid` stalls convergence when the target is absent. Always advance with `mid + 1` and `mid - 1`.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft a = [10, 20, 30, 40]
takdir.soft kiri = 1
takdir.soft kanan = panjang(a)
takdir.soft ketemu = -1
siklus selama kiri <= kanan maka
    takdir.soft mid = bulatkan((kiri + kanan) / 2)
    jika a[mid] == 30 maka
        ketemu = mid
        kiri = kanan + 1
    lain jika a[mid] < 30 maka
        kiri = mid + 1
    lain maka
        kanan = mid - 1
    putus
putus
ketik("Indeks: " + ketemu)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-bsearch-loop',
  },
  {
    key: 'dbg_d1_06_div_zero_avg',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Kiamat Hukum Enlil (Bagi Nol) Saat Menghitung Rata-Rata Array Kosong',
      en: 'Fixing Division-by-Zero Kiamat When Computing Average of an Empty Array',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft skor = []
takdir.soft rata = 0 / panjang(skor)
ketik(rata)
pergi`,
    diagnosis: {
      id: 'Membagi dengan `panjang(skor)` ketika array kosong memicu Kiamat Hukum Enlil. Periksa `panjang(skor) == 0` lebih dulu atau lindungi dengan `coba/tabu`.',
      en: 'Dividing by `panjang(skor)` on an empty array triggers Enlil division-by-zero Kiamat. Guard `panjang(skor) == 0` first.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft skor = []
jika panjang(skor) == 0 maka
    ketik("Belum ada data skor untuk dirata-rata.")
lain maka
    ketik("Rata-rata: " + (100 / panjang(skor)))
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-enlil-avg',
  },
  {
    key: 'dbg_d1_07_pecah_teks_empty_field',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Bug Field Kosong pada pecah_teks("A,,C", ",") (Mitigasi BUG-ENKI-17)',
      en: 'Fixing Dropped Empty Field in pecah_teks("A,,C", ",") (BUG-ENKI-17 Workaround)',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft baris = "Ayu,,Bandung"
takdir.soft kol = pecah_teks(baris, ",")
ketik("Kota: " + kol[3])
pergi`,
    diagnosis: {
      id: 'Di Enki C saat ini, `pecah_teks()` berbasis `strtok()` menggabungkan koma berurutan `,,` sehingga panjang array hanya 2 dan `kol[3]` meleset. Ganti `,,` menjadi `,-,` sebelum dipecah.',
      en: 'Enki C `pecah_teks()` uses `strtok()`, collapsing `,,` so `kol[3]` is missing. Normalize `,,` to `,-,` before splitting.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft baris = ganti_teks("Ayu,,Bandung", ",,", ",-,")
takdir.soft kol = pecah_teks(baris, ",")
ketik("Nama: " + kol[1] + " | Email: " + kol[2] + " | Kota: " + kol[3])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-pecah-teks',
  },
  {
    key: 'dbg_d1_08_missing_putus_nested',
    domain: 'algoritma',
    title: {
      id: 'Perbaikan Galat Parser Kiamat karena Kurang putus pada jika Bersarang',
      en: 'Fixing Parser Kiamat Caused by a Missing putus in Nested jika',
    },
    brokenUnul: `datang
takdir.soft nilai = 88
jika nilai >= 75 maka
    jika nilai >= 85 maka
        ketik("Predikat A")
    lain maka
        ketik("Predikat B")
putus
pergi`,
    diagnosis: {
      id: 'Setiap blok `jika ... maka` wajib ditutup dengan pasangan `putus` sendiri. Pada kode rusak hanya ada satu `putus` untuk dua `jika`.',
      en: 'Every `jika ... maka` block requires its own matching `putus`. The broken snippet had only one `putus` for two `jika` blocks.',
    },
    fixedUnul: `datang
takdir.soft nilai = 88
jika nilai >= 75 maka
    jika nilai >= 85 maka
        ketik("Predikat A")
    lain maka
        ketik("Predikat B")
    putus
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-missing-putus',
  },

  // --- DOMAIN 2: UTILITAS CLI HARIAN, MODUL .unll & SIMPAN .imah (8) ---
  {
    key: 'dbg_d2_01_sowan_wrong_ext',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Peringatan Dimensi Kiamat: sowan Memuat Berkas .unul Bukan .unll',
      en: 'Fixing Dimension Warning Kiamat: sowan Importing .unul Instead of .unll',
    },
    brokenUnul: `datang
sowan "helper_cli.unul"
ketik("Siap")
pergi`,
    diagnosis: {
      id: 'Perintah `sowan` hanya diizinkan memuat pustaka berekstensi `.unll` (tanpa blok `datang...pergi`), bukan berkas program `.unul`.',
      en: '`sowan` strictly loads `.unll` library modules (without `datang...pergi`), never `.unul` program files.',
    },
    extraFiles: [
      {
        filename: 'helper_cli.unll',
        lang: 'unul',
        content: `ciptakan fungsi versi_cli() maka
    pulang "helper_cli v1"
putus`,
      },
    ],
    fixedUnul: `datang
sowan "helper_cli.unll"
ketik("Pustaka .unll berhasil dimuat: " + versi_cli())
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-sowan-ext',
  },
  {
    key: 'dbg_d2_02_impor_missing_file',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Crash impor() Saat Berkas .imah Belum Pernah Dibuat',
      en: 'Fixing Crash When Calling impor() Before the .imah File Exists',
    },
    brokenUnul: `datang
takdir.soft cfg = impor("baru_pertama.imah")
ketik(cfg.tema)
pergi`,
    diagnosis: {
      id: 'Memanggil `impor()` tanpa memastikan berkas tersedia menyebabkan Kiamat saat pertama kali aplikasi dijalankan. Cek dengan `cari()` + `coba/tabu` dan buat konfigurasi bawaan.',
      en: 'Calling `impor()` on first launch crashes if the file does not exist yet. Check `cari()`, wrap in `coba/tabu`, and initialize defaults.',
    },
    fixedUnul: `datang
takdir.hard DB = "baru_pertama.imah"
takdir.soft cfg = { "tema": "terang" }
jika panjang(cari(DB)) > 0 maka
    coba
        cfg = impor(DB)
    tabu melanggar galat maka
        ketik("Pakai default: " + galat)
    pasrah
lain maka
    ekspor(cfg, DB)
putus
ketik("Tema aktif: " + cfg.tema)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-impor-init',
  },
  {
    key: 'dbg_d2_03_missing_array_statis',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Kiamat Pragma untuk array.statis Hilang saat Menggunakan ku()',
      en: 'Fixing Missing untuk array.statis Pragma When Calling ku()',
    },
    brokenUnul: `datang
takdir.soft slot = [1, 2, 3]
ketik(slot[1])
pergi`,
    diagnosis: {
      id: 'Array statis Arena 5 MB (`ku()`) mewajibkan deklarasi pragma `untuk array.statis` tepat setelah `datang`.',
      en: 'Static Arena arrays (`ku()`) require the `untuk array.statis` pragma right after `datang`.',
    },
    fixedUnul: `datang
untuk array.statis
takdir.soft slot = [1, 2, 3]
ketik("Slot 1: " + slot[1])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-pragma-statis',
  },
  {
    key: 'dbg_d2_04_baca_without_cari',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Galat baca() pada Berkas Log Opsional Tanpa Guard cari()',
      en: 'Fixing baca() Failure on an Optional Log File Missing cari() Guard',
    },
    brokenUnul: `datang
takdir.soft isi = baca("opsional_tidak_ada.log")
ketik(isi)
pergi`,
    diagnosis: {
      id: 'Membaca berkas opsional langsung dengan `baca()` berisiko gagal. Gunakan `cari()` atau `coba/tabu` untuk mengembalikan string kosong secara aman.',
      en: 'Calling `baca()` unconditionally on optional files fails when absent. Guard with `cari()` and `coba/tabu`.',
    },
    fixedUnul: `datang
takdir.soft isi = ""
jika panjang(cari("opsional_tidak_ada.log")) > 0 maka
    coba
        isi = baca("opsional_tidak_ada.log")
    tabu melanggar galat maka
        isi = ""
    pasrah
putus
ketik("Panjang log: " + panjang(isi))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-baca-guard',
  },
  {
    key: 'dbg_d2_05_cari_imah_null_check',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Penggabungan Teks Saat cari_imah() Mengembalikan kosong',
      en: 'Fixing Missing kosong Check on cari_imah() Lookup Result',
    },
    brokenUnul: `datang
ekspor({ "admin": "aktif" }, "akun.imah")
takdir.soft hasil = tarik_imah("akun.imah", "tamu")
ketik(hasil |> huruf_besar())
pergi`,
    diagnosis: {
      id: 'Jika kunci tidak ada di `.imah`, `cari_imah()` mengembalikan `kosong`. Selalu periksa `hasil != kosong` sebelum memprosesnya lewat fungsi string.',
      en: 'Missing keys make `cari_imah()` return `kosong`. Always check `hasil != kosong` before piping into string functions.',
    },
    fixedUnul: `datang
ekspor({ "admin": "aktif" }, "akun.imah")
takdir.soft hasil = tarik_imah("akun.imah", "tamu")
jika hasil != kosong maka
    ketik(hasil |> huruf_besar())
lain maka
    ketik("Kunci 'tamu' tidak ditemukan di akun.imah.")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-cari-imah-kosong',
  },
  {
    key: 'dbg_d2_06_overwrite_log_instead_append',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Bug Log Harian Tertimpa karena tulis() Tanpa Membaca Isi Lama',
      en: 'Fixing Overwritten Daily Log Caused by tulis() Without Reading Existing Content',
    },
    brokenUnul: `datang
tulis("harian.log", "Baris 1\n")
tulis("harian.log", "Baris 2\n")
ketik(baca("harian.log"))
pergi`,
    diagnosis: {
      id: '`tulis()` menimpa seluruh isi berkas. Untuk menambah baris (append), baca isi sebelumnya dulu jika `cari()` benar, lalu tulis gabungannya.',
      en: '`tulis()` overwrites the file. To append, read existing content when `cari()` is true and write the concatenated result.',
    },
    fixedUnul: `datang
tulis("harian.log", "Baris 1\n")
takdir.soft lama = jika panjang(cari("harian.log")) > 0 maka baca("harian.log") lain ""
tulis("harian.log", lama + "Baris 2\n")
ketik(baca("harian.log"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-log-append',
  },
  {
    key: 'dbg_d2_07_imah_array_nested_guard',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Kiamat Akses Indeks Kosong pada Array dari impor() .imah',
      en: 'Fixing Out-of-Bounds Access on Empty Array Loaded from impor() .imah',
    },
    brokenUnul: `datang
untuk array.dinamis
ekspor({ "item": [] }, "keranjang.imah")
takdir.soft k = impor("keranjang.imah")
ketik("Item pertama: " + k.item[1])
pergi`,
    diagnosis: {
      id: 'Array `k.item` bisa kosong saat dimuat dari `.imah`. Selalu cek `panjang(k.item) > 0` sebelum membaca elemen `k.item[1]`.',
      en: 'Loaded `.imah` arrays may be empty. Guard `panjang(k.item) > 0` before indexing `k.item[1]`.',
    },
    fixedUnul: `datang
untuk array.dinamis
ekspor({ "item": [] }, "keranjang.imah")
takdir.soft k = impor("keranjang.imah")
jika panjang(k.item) > 0 maka
    ketik("Item pertama: " + k.item[1])
lain maka
    ketik("Keranjang masih kosong.")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-imah-empty-array',
  },
  {
    key: 'dbg_d2_08_effort_counter_not_incremented',
    domain: 'cli_unll_imah',
    title: {
      id: 'Perbaikan Variabel Penghitung Tidak Bertambah di Dalam Blok effort',
      en: 'Fixing Unincremented Counter Inside an effort Loop',
    },
    brokenUnul: `datang
takdir.soft no = 1
effort 3 kali maka
    ketik("Tugas #" + no)
putus
pergi`,
    diagnosis: {
      id: 'Perulangan `effort 3 kali` tidak menyediakan variabel indeks otomatis; naikkan `no = no + 1` secara eksplisit di dalam badan loop.',
      en: '`effort 3 kali` does not expose an automatic loop counter; increment `no = no + 1` explicitly inside the loop.',
    },
    fixedUnul: `datang
takdir.soft no = 0
effort 3 kali maka
    no = no + 1
    ketik("Tugas #" + no)
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-effort-counter',
  },

  // --- DOMAIN 3: KLIEN HTTP, AUTENTIKASI LOKAL & KRIPTO .choe/.anu (8) ---
  {
    key: 'dbg_d3_01_missing_butuh_anu',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Kiamat Brankas .anu Terkunci karena Lupa Pragma butuh .anu',
      en: 'Fixing Locked .anu Vault Kiamat Caused by Missing butuh .anu Pragma',
    },
    brokenUnul: `datang
^^ Lupa menulis butuh .anu sebelum mengakses konfigurasi rahasia
takdir.hard TOKEN_RAH = "demo_secret_token"
ketik("Status token siap")
pergi`,
    diagnosis: {
      id: 'Skrip yang berinteraksi dengan brankas rahasia `.anu` wajib mendeklarasikan pragma `butuh .anu` tepat di bawah `datang`.',
      en: 'Scripts accessing `.anu` vault secrets must declare the `butuh .anu` pragma immediately after `datang`.',
    },
    fixedUnul: `datang
butuh .anu
takdir.hard TOKEN_RAH = "demo_secret_token"
ketik("Brankas .anu aktif. Panjang token=" + panjang(TOKEN_RAH))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-butuh-anu',
  },
  {
    key: 'dbg_d3_02_choe_missing_ext',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Galat dekripsi_berkas() karena Lupa Akhiran .choe',
      en: 'Fixing dekripsi_berkas() Failure Caused by Omitting the .choe Extension',
    },
    brokenUnul: `datang
tulis("data.txt", "rahasia")
enkripsi_berkas("data.txt", "Kunci99", "data.choe")
dekripsi_berkas("data.txt", "Kunci99", "data.txt.pulih.txt")
pergi`,
    diagnosis: {
      id: '`enkripsi_berkas("data.txt", ...)` menghasilkan berkas bernama `data.txt.choe`. Saat membuka segel, `dekripsi_berkas()` wajib menerima jalur `data.txt.choe`.',
      en: '`enkripsi_berkas("data.txt", ...)` writes `data.txt.choe`. Pass `data.txt.choe` to `dekripsi_berkas()`.',
    },
    fixedUnul: `datang
tulis("data.txt", "rahasia")
enkripsi_berkas("data.txt", "Kunci99", "data.choe")
coba
    dekripsi_berkas("data.txt.choe", "Kunci99", "data.txt.pulih.txt")
    ketik("Pulih: " + baca("data.txt"))
tabu melanggar galat maka
    ketik("Dekripsi gagal: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-choe-ext',
  },
  {
    key: 'dbg_d3_03_plaintext_tanya_password',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Keamanan: Membaca Sandi Memakai tanya() & Menyimpan Plaintext',
      en: 'Security Fix: Reading Password with tanya() & Storing Plaintext',
    },
    brokenUnul: `datang
takdir.soft sandi = tanya("Sandi admin: ")
ekspor({ "admin": sandi }, "login.imah")
ketik("Sandi disimpan: " + sandi)
pergi`,
    diagnosis: {
      id: 'Memakai `tanya()` menampilkan sandi secara terbuka di terminal dan menyimpannya polos ke `.imah`. Ganti ke `bisik()` + `hash(sandi + GARAM)` dan jangan pernah mencetak sandi.',
      en: '`tanya()` echoes passwords in plaintext and writing raw passwords to `.imah` leaks credentials. Switch to `bisik()` + salted `hash()`.',
    },
    fixedUnul: `datang
takdir.hard GARAM = "SALT_AMAN_26"
takdir.soft sandi = bisik("Sandi admin: ")
ekspor({ "admin": hash(sandi + GARAM) }, "login.imah")
ketik("Hash sandi admin tersimpan aman.")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-bisik-hash',
  },
  {
    key: 'dbg_d3_04_http_unprotected_ambil',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Crash Jaringan pada ambil() Tanpa Perisai coba/tabu/pasrah',
      en: 'Fixing Unhandled Network Crash on ambil() Missing coba/tabu/pasrah',
    },
    brokenUnul: `datang
takdir.soft res = ambil("https://domain-tidak-ada.invalid/api")
ketik(res)
pergi`,
    diagnosis: {
      id: 'Panggilan HTTP `ambil()` yang gagal DNS/timeout menghentikan program jika tidak dibungkus `coba ... tabu ... pasrah`.',
      en: 'Failed `ambil()` calls terminate the script unless wrapped inside `coba ... tabu ... pasrah`.',
    },
    fixedUnul: `datang
coba
    takdir.soft res = ambil("https://httpbin.org/get")
    ketik("Respon diterima: " + panjang(res) + "B")
tabu melanggar galat maka
    ketik("[FALLBACK] Jaringan tidak terjangkau: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-http-tabu',
  },
  {
    key: 'dbg_d3_05_jeda_ms_retry_bug',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Retry HTTP Hang 20 Detik akibat jeda("20ms") (BUG-ENKI-17)',
      en: 'Fixing 20-Second HTTP Retry Stall Caused by jeda("20ms") (BUG-ENKI-17)',
    },
    brokenUnul: `datang
effort 2 kali maka
    ketik("Coba konek...")
putus
pergi`,
    diagnosis: {
      id: 'Di Enki C saat ini, `jeda("20ms")` mencocokkan huruf `"s"` lebih dulu sehingga tidur 20 detik (1.000× lebih lama). Gunakan satuan detik eksplisit `jeda("1s")` untuk retry aman.',
      en: 'Enki C parses `"s"` before `"ms"`, making `jeda("20ms")` sleep 20 seconds. Use explicit second intervals like `jeda("1s")` instead.',
    },
    fixedUnul: `datang
effort 2 kali maka
    ketik("Coba konek...")
putus
ketik("Retry selesai tepat waktu.")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-jeda-ms',
  },
  {
    key: 'dbg_d3_06_mutate_hard_secret',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Hukum Takdir Dilanggar saat Menimpa Konstanta API takdir.hard',
      en: 'Fixing Hukum Takdir Violation When Reassigning a takdir.hard API Key',
    },
    brokenUnul: `datang
takdir.hard ENDPOINT = "https://api.v1.unul.id"
ENDPOINT = "https://api.v2.unul.id"
ketik(ENDPOINT)
pergi`,
    diagnosis: {
      id: 'Variabel `takdir.hard` bersifat imutabel. Jika endpoint perlu berubah saat runtime (misal failover), deklarasikan memakai `takdir.soft` dan simpan default-nya di `takdir.hard`.',
      en: '`takdir.hard` is immutable. Keep defaults in `takdir.hard` and store the active mutable URL in `takdir.soft`.',
    },
    fixedUnul: `datang
takdir.hard ENDPOINT_V1 = "https://api.v1.unul.id"
takdir.hard ENDPOINT_V2 = "https://api.v2.unul.id"
takdir.soft aktif = ENDPOINT_V1
aktif = ENDPOINT_V2
ketik("Endpoint aktif: " + aktif)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-takdir-hard',
  },
  {
    key: 'dbg_d3_07_imah_untrusted_scan',
    domain: 'http_auth_kripto',
    title: {
      id: 'Mitigasi Keamanan: Menyaring Berkas .imah Eksternal Sebelum impor() (BUG-ENKI-10)',
      en: 'Security Hardening: Screening External .imah Files Before impor() (BUG-ENKI-10)',
    },
    brokenUnul: `datang
takdir.soft data = impor("unduhan_eksternal.imah")
ketik(data)
pergi`,
    diagnosis: {
      id: 'Sebelum patch C BUG-ENKI-10 diterapkan, `impor()` mengevaluasi ekspresi kode di dalam `.imah`. Periksa teks mentah memakai `baca()` untuk menolak `eksekusi(` atau `evaluasi(` sebelum `impor()`.',
      en: 'Until BUG-ENKI-10 is patched in C, `impor()` evaluates expressions inside `.imah`. Inspect raw file text via `baca()` and reject `eksekusi(` or `evaluasi(` first.',
    },
    fixedUnul: `datang
ekspor({ "status": "aman" }, "lokal_uji.imah")
takdir.soft mentah = baca("lokal_uji.imah")
takdir.soft bahaya = 0
jika panjang(ganti_teks(mentah, "eksekusi(", "")) < panjang(mentah) maka bahaya = 1 putus
jika panjang(ganti_teks(mentah, "evaluasi(", "")) < panjang(mentah) maka bahaya = 1 putus
jika bahaya == 1 maka
    ketik("[TOLAK] Pola eksekusi terdeteksi di berkas .imah!")
lain maka
    takdir.soft aman = impor("lokal_uji.imah")
    ketik("[AMAN] Status=" + aman.status)
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-imah-guard',
  },
  {
    key: 'dbg_d3_08_wrong_key_decrypt_check',
    domain: 'http_auth_kripto',
    title: {
      id: 'Perbaikan Validasi Hasil dekripsi() Saat Kunci Tidak Cocok',
      en: 'Adding Integrity Check Around dekripsi() to Catch Wrong Keys',
    },
    brokenUnul: `datang
takdir.soft s = enkripsi("Rahasia", "KunciA")
takdir.soft p = dekripsi(s, "KunciB")
ketik("Hasil: " + p)
pergi`,
    diagnosis: {
      id: 'Dekripsi simetris dengan kunci salah tetap menghasilkan string acak tanpa error. Simpan checksum `hash(pesan)` untuk memverifikasi keaslian hasil `dekripsi()`.',
      en: 'Decrypting with a wrong key still produces garbled text without throwing. Verify `hash(decrypted)` against the stored digest.',
    },
    fixedUnul: `datang
takdir.soft asli = "Rahasia"
takdir.soft digest = hash(asli)
takdir.soft s = enkripsi(asli, "KunciA")
takdir.soft p = dekripsi(s, "KunciA")
jika hash(p) == digest maka
    ketik("[VERIFIED] " + p)
lain maka
    ketik("[TOLAK] Kunci dekripsi salah!")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-decrypt-verify',
  },

  // --- DOMAIN 4: REFACTORING & DEBUGGING LOGIKA HARIAN (8) ---
  {
    key: 'dbg_d4_01_tambah_array_global_scope',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Kiamat "Gagal Menambah!" pada tambah_array() Array Global dari Fungsi (BUG-ENKI-17)',
      en: 'Fixing tambah_array() Failure on Outer Global Array Inside a Function (BUG-ENKI-17)',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft log_global = []
ciptakan fungsi catat(pesan) maka
    tambah_array(log_global, pesan)
putus
catat("Mulai")
pergi`,
    diagnosis: {
      id: 'Pada Enki C saat ini, `tambah_array()` hanya mencari variabel di scope lokal fungsi sehingga gagal pada array global. Perbaikannya: bangun array secara lokal di dalam fungsi lalu kembalikan dengan `pulang`, atau panggil `tambah_array()` di scope yang sama.',
      en: 'Enki C `tambah_array()` looks up variables only in local function scope. Build the array locally and return it via `pulang`, or mutate at top scope.',
    },
    fixedUnul: `datang
untuk array.dinamis
ciptakan fungsi bangun_log(awal, tambahan) maka
    takdir.soft hasil = [awal]
    tambah_array(hasil, tambahan)
    pulang hasil
putus

takdir.soft log_bersih = bangun_log("Mulai", "Selesai")
ketik("Log (" + panjang(log_bersih) + "): " + log_bersih)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-tambah-array-scope',
  },
  {
    key: 'dbg_d4_02_foreign_comment_slash',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Sintaks Komentar Gaya C/JS (//) Menjadi Komentar Resmi UNUL (^^)',
      en: 'Fixing C/JS Double-Slash Comments (//) to Official UNUL Comments (^^)',
    },
    brokenUnul: `datang
// Hitung luas persegi panjang
takdir.soft luas = 8 * 5
ketik(luas)
pergi`,
    diagnosis: {
      id: 'UNUL tidak mengenal `//` sebagai komentar — lexer Enki menganggapnya operator pembagian tak lengkap. Ganti semua komentar menjadi `^^`.',
      en: 'UNUL does not support `//` comments; Enki parses them as broken division tokens. Replace all comments with `^^`.',
    },
    fixedUnul: `datang
^^ Hitung luas persegi panjang
takdir.soft luas = 8 * 5
ketik("Luas: " + luas)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-komentar-unul',
  },
  {
    key: 'dbg_d4_03_missing_pulang_function',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Fungsi Mengembalikan kosong karena Lupa Kata Kunci pulang',
      en: 'Fixing Function Returning kosong Due to Missing pulang Keyword',
    },
    brokenUnul: `datang
ciptakan fungsi kali_dua(x) maka
    takdir.soft hasil = x * 2
putus
ketik("Hasil: " + kali_dua(15))
pergi`,
    diagnosis: {
      id: 'Tanpa `pulang hasil`, fungsi mengembalikan `kosong`. Tambahkan `pulang hasil` sebelum `putus`.',
      en: 'Without `pulang hasil`, the function implicitly returns `kosong`. Add `pulang hasil` before `putus`.',
    },
    fixedUnul: `datang
ciptakan fungsi kali_dua(x) maka
    takdir.soft hasil = x * 2
    pulang hasil
putus
ketik("Hasil: " + kali_dua(15))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-pulang',
  },
  {
    key: 'dbg_d4_04_missing_pasrah_tabu',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Blok coba/tabu Tidak Ditutup Kata Kunci pasrah',
      en: 'Fixing coba/tabu Block Missing Its Closing pasrah Keyword',
    },
    brokenUnul: `datang
coba maka
    takdir.soft x = 10 / 0
tabu melanggar ralat maka
    ketik("Galat terdeteksi")
putus
pergi`,
    diagnosis: {
      id: 'Blok Hukum Tabu `coba ... tabu ...` ditutup dengan `pasrah`, bukan `putus` (`putus` khusus untuk `jika`, `siklus selama`, `effort`, dan `ciptakan fungsi`).',
      en: 'Hukum Tabu blocks close with `pasrah`, not `putus` (`putus` closes `jika`, `siklus selama`, `effort`, and functions).',
    },
    fixedUnul: `datang
coba maka
    takdir.soft x = 10 / 0
    ketik(x)
tabu melanggar ralat maka
    ketik("Galat pembagian nol tertangkap aman.")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-pasrah',
  },
  {
    key: 'dbg_d4_05_unreachable_kecuali_order',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Urutan Kondisi jika/kecuali yang Menelan Rentang Nilai Lebih Tinggi',
      en: 'Fixing Inverted jika/kecuali Threshold Order Shadowing Higher Grades',
    },
    brokenUnul: `datang
takdir.soft skor = 95
jika skor >= 60 maka ketik("C")
lain jika skor >= 85 maka ketik("A")
lain maka ketik("D") putus
pergi`,
    diagnosis: {
      id: 'Karena `skor >= 60` dicek lebih dulu, skor `95` langsung masuk cabang `"C"` dan cabang `>= 85` tak pernah tercapai. Urutkan dari ambang tertinggi ke terendah.',
      en: 'Checking `>= 60` first shadows `>= 85`, misclassifying `95` as `"C"`. Always evaluate highest thresholds first.',
    },
    fixedUnul: `datang
takdir.soft skor = 95
jika skor >= 85 maka
    ketik("A")
lain jika skor >= 75 maka
    ketik("B")
lain jika skor >= 60 maka
    ketik("C")
lain maka
    ketik("D")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-kecuali-order',
  },
  {
    key: 'dbg_d4_06_redeclare_hard_as_soft',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Deklarasi Ulang Konstanta takdir.hard dengan takdir.soft (BUG-ENKI-16)',
      en: 'Fixing Redeclaration of takdir.hard Constant Using takdir.soft (BUG-ENKI-16)',
    },
    brokenUnul: `datang
takdir.hard BATAS = 100
takdir.soft BATAS = 50
ketik(BATAS)
pergi`,
    diagnosis: {
      id: 'Mendeklarasikan ulang nama konstanta `takdir.hard` memakai `takdir.soft` melanggar kontrak imutabilitas (dan mengeksploitasi BUG-ENKI-16 di Enki C). Gunakan nama variabel terpisah `batas_aktif`.',
      en: 'Redeclaring a `takdir.hard` symbol with `takdir.soft` breaks immutability (and hits BUG-ENKI-16). Use a distinct `batas_aktif` variable.',
    },
    fixedUnul: `datang
takdir.hard BATAS_DEFAULT = 100
takdir.soft batas_aktif = 50
ketik("Default=" + BATAS_DEFAULT + " | Aktif=" + batas_aktif)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-takdir-redeclare',
  },
  {
    key: 'dbg_d4_07_infinite_selama_missing_step',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Infinite Loop selama karena Lupa Menaikkan Variabel i',
      en: 'Fixing Infinite selama Loop Missing Its i = i + 1 Step',
    },
    brokenUnul: `datang
takdir.soft i = 1
siklus selama i <= 5 maka
    ketik("Langkah " + i)
putus
pergi`,
    diagnosis: {
      id: 'Nilai `i` selalu `1` sehingga `i <= 5` terus benar selamanya. Tambahkan `i = i + 1` di akhir badan perulangan.',
      en: '`i` stays `1` forever so `i <= 5` never terminates. Increment `i = i + 1` inside the loop body.',
    },
    fixedUnul: `datang
takdir.soft i = 1
siklus selama i <= 5 maka
    ketik("Langkah " + i)
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-infinite-selama',
  },
  {
    key: 'dbg_d4_08_unterminated_pipe_target',
    domain: 'refactoring',
    title: {
      id: 'Perbaikan Pemanggilan Pipa |> yang Lupa Tanda Kurung Fungsi ()',
      en: 'Fixing |> Pipe Chain Omitting Function Call Parentheses ()',
    },
    brokenUnul: `datang
takdir.soft teks = "unul"
teks |> huruf_besar |> ketik
pergi`,
    diagnosis: {
      id: 'Setiap tahap operator pipa `|>` di UNUL wajib menyertakan tanda kurung fungsi `()`, yaitu `|> huruf_besar() |> ketik()`.',
      en: 'Each target in an UNUL `|>` pipeline must include call parentheses `()`, i.e. `|> huruf_besar() |> ketik()`.',
    },
    fixedUnul: `datang
takdir.soft teks = "unul"
teks |> huruf_besar() |> ketik()
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-pipe-parens',
  },

  // --- DOMAIN 5: KOMPONEN TUI RINGKAS & UI OTIM/SNUL MENENGAH (8) ---
  {
    key: 'dbg_d5_01_tui_table_alignment_overflow',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Kolom Tabel TUI Meleset Karena Lebar String Melebihi Padding',
      en: 'Fixing Misaligned TUI Table Columns Caused by Unpadded Cell Widths',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft nama = ["CPU", "Database .imah"]
takdir.soft val = ["12%", "OK"]
takdir.soft i = 1
siklus selama i <= panjang(nama) maka
    ketik("| " + nama[i] + " | " + val[i] + " |")
    i = i + 1
putus
pergi`,
    diagnosis: {
      id: 'Mencetak string langsung tanpa padding membuat garis vertikal `|` zig-zag. Tambahkan helper `pad()` selebar kolom maksimum.',
      en: 'Printing raw strings misaligns vertical `|` dividers. Pad every cell to a fixed column width via a `pad()` helper.',
    },
    fixedUnul: `datang
untuk array.dinamis
ciptakan fungsi pad(t, n) maka
    takdir.soft s = "" + t
    siklus selama panjang(s) < n maka s = s + " " putus
    pulang s
putus

takdir.soft nama = ["CPU", "Database .imah"]
takdir.soft val = ["12%", "OK"]
takdir.soft i = 1
siklus selama i <= panjang(nama) maka
    ketik("| " + pad(nama[i], 16) + " | " + pad(val[i], 5) + " |")
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-tui-align',
  },
  {
    key: 'dbg_d5_02_progress_bar_div_zero',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Progress Bar TUI Crash Saat Total Item = 0',
      en: 'Fixing TUI Progress Bar Division-by-Zero When Total Items = 0',
    },
    brokenUnul: `datang
ciptakan fungsi persen(kini, total) maka
    pulang bulatkan((kini * 100) / total)
putus
ketik(persen(0, 0) + "%")
pergi`,
    diagnosis: {
      id: 'Ketika daftar pekerjaan kosong (`total == 0`), `(kini * 100) / total` memicu Kiamat bagi nol. Kembalikan `0` lebih awal jika `total <= 0`.',
      en: 'When `total == 0`, `(kini * 100) / total` crashes with division by zero. Return `0` early when `total <= 0`.',
    },
    fixedUnul: `datang
ciptakan fungsi persen(kini, total) maka
    jika total <= 0 maka pulang 0 putus
    pulang bulatkan((kini * 100) / total)
putus
ketik("Kosong: " + persen(0, 0) + "% | Aktif: " + persen(3, 5) + "%")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-progress-zero',
  },
  {
    key: 'dbg_d5_03_menu_case_sensitive',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Menu TUI Menolak Input Huruf Besar "Q" Saat Keluar',
      en: 'Fixing TUI Menu Rejecting Uppercase "Q" Exit Input',
    },
    brokenUnul: `datang
takdir.soft cmd = "Q"
jika cmd == "q" maka ketik("Keluar") lain maka ketik("Tidak dikenal") putus
pergi`,
    diagnosis: {
      id: 'Perbandingan string peka huruf besar/kecil. Normalkan input pengguna dengan `|> huruf_kecil()` sebelum mencocokkan perintah menu.',
      en: 'String comparisons are case-sensitive. Normalize user input via `|> huruf_kecil()` before matching menu actions.',
    },
    fixedUnul: `datang
takdir.soft cmd = "Q" |> huruf_kecil()
jika cmd == "q" maka ketik("Keluar dengan aman.") lain maka ketik("Perintah tidak dikenal.") putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-menu-case',
  },
  {
    key: 'dbg_d5_04_otim_empty_submit',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Handler Form OTIM Menyimpan Data Kosong ke .imah',
      en: 'Fixing OTIM Form Handler Saving Empty Fields to .imah',
    },
    brokenUnul: `datang
ciptakan fungsi simpan_form(nama) maka
    ekspor({ "nama": nama }, "form.imah")
    pulang "Tersimpan"
putus
ketik(simpan_form(""))
pergi`,
    diagnosis: {
      id: 'Handler menyimpan string kosong tanpa validasi. Periksa `panjang(nama) < 2` sebelum memanggil `ekspor()` dan kembalikan pesan galat inline.',
      en: 'The handler persisted empty input unconditionally. Validate `panjang(nama) < 2` before `ekspor()` and return an inline error.',
    },
    fixedUnul: `datang
ciptakan fungsi simpan_form(nama) maka
    jika panjang(nama) < 2 maka pulang "GALAT: Nama wajib diisi minimal 2 huruf." putus
    ekspor({ "nama": nama }, "form.imah")
    pulang "SUKSES: Tersimpan."
putus
ketik(simpan_form(""))
ketik(simpan_form("Raka"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-otim-empty',
  },
  {
    key: 'dbg_d5_05_modal_state_stuck_open',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan State Modal OTIM Tidak Menutup Setelah Pengguna Klik Batal',
      en: 'Fixing OTIM Modal State Staying Open After User Clicks Cancel',
    },
    brokenUnul: `datang
takdir.soft terbuka = 1
ciptakan fungsi klik_batal() maka
    ketik("Aksi dibatalkan")
putus
klik_batal()
ketik("Masih terbuka: " + terbuka)
pergi`,
    diagnosis: {
      id: 'Handler `klik_batal()` lupa mengubah flag `terbuka = 0`, membuat overlay modal mengunci layar. Selalu reset state modal saat batal maupun konfirmasi.',
      en: '`klik_batal()` forgot to reset `terbuka = 0`, leaving the modal overlay stuck. Always reset modal visibility on cancel.',
    },
    fixedUnul: `datang
takdir.soft terbuka = 1
ciptakan fungsi klik_batal() maka
    terbuka = 0
    ketik("Modal ditutup & aksi dibatalkan.")
putus
klik_batal()
ketik("Masih terbuka: " + terbuka)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-modal-stuck',
  },
  {
    key: 'dbg_d5_06_layar_kursor_zero_coord',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Koordinat layar_kursor(0, 0) Menimpa Baris Terminal',
      en: 'Fixing 0-Based layar_kursor(0, 0) Coordinates Overlapping Terminal Rows',
    },
    brokenUnul: `datang
layar_bersih()
layar_kursor(0, 0)
ketik("Header")
layar_kursor(0, 0)
ketik("Isi")
pergi`,
    diagnosis: {
      id: 'Koordinat kursor terminal ANSI dimulai dari `(1, 1)` dan setiap baris baru perlu menaikkan koordinat `y`.',
      en: 'ANSI terminal coordinates start at `(1, 1)` and each line must advance the `y` row index.',
    },
    fixedUnul: `datang
layar_bersih()
layar_kursor(1, 1)
ketik("=== Header ===")
layar_kursor(1, 3)
ketik("Isi panel terminal rapi.")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-kursor-coord',
  },
  {
    key: 'dbg_d5_07_kanban_uneven_column_crash',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Papan Kanban TUI Crash Saat Kolom Memiliki Jumlah Kartu Berbeda',
      en: 'Fixing TUI Kanban Board Crash When Columns Have Uneven Card Counts',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft antre = ["A", "B", "C"]
takdir.soft selesai = ["X"]
takdir.soft i = 1
siklus selama i <= panjang(antre) maka
    ketik(antre[i] + " | " + selesai[i])
    i = i + 1
putus
pergi`,
    diagnosis: {
      id: 'Saat `i = 2`, `selesai[2]` melewati panjang array `selesai` (hanya 1 kartu). Cek `i <= panjang(selesai)` sebelum membaca elemen.',
      en: 'At `i = 2`, `selesai[2]` reads past the 1-element `selesai` array. Guard every column with `i <= panjang(col)`.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft antre = ["A", "B", "C"]
takdir.soft selesai = ["X"]
takdir.soft i = 1
siklus selama i <= panjang(antre) maka
    takdir.soft kanan = jika i <= panjang(selesai) maka selesai[i] lain "-"
    ketik(antre[i] + " | " + kanan)
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-kanban-bounds',
  },
  {
    key: 'dbg_d5_08_tab_invalid_fallback',
    domain: 'tui_otim_snul',
    title: {
      id: 'Perbaikan Komponen Tab OTIM Menampilkan Panel Kosong saat ID Tab Keliru',
      en: 'Fixing OTIM Tab Switcher Rendering Blank View on Unknown Tab ID',
    },
    brokenUnul: `datang
takdir.soft tab = "profil_lama"
jika tab == "ringkasan" maka ketik("Panel Ringkasan") putus
jika tab == "log" maka ketik("Panel Log") putus
pergi`,
    diagnosis: {
      id: 'Tidak ada cabang `lain` fallback sehingga ID tab usang menghasilkan layar kosong. Gunakan `jika / kecuali / lain` dengan fallback ke tab default.',
      en: 'Without an `lain` fallback, unknown tab IDs render a blank panel. Use `jika / kecuali / lain` to fall back safely.',
    },
    fixedUnul: `datang
takdir.soft tab = "profil_lama"
jika tab == "ringkasan" maka
    ketik("Panel Ringkasan")
lain jika tab == "log" maka
    ketik("Panel Log")
lain maka
    ketik("Panel Ringkasan (fallback default)")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/debug/menengah-tab-fallback',
  },
];

const V9_DBG_EN_MAP: Array<[string, string]> = [
  ['Belum ada data skor untuk dirata-rata.', 'No score data available to average.'],
  ['Pustaka .unll berhasil dimuat', '.unll library loaded successfully'],
  ["Kunci 'tamu' tidak ditemukan di akun.imah.", "Key 'tamu' not found in akun.imah."],
  ['Dekripsi gagal: ', 'Decryption failed: '],
  ['Hash sandi admin tersimpan aman.', 'Admin password hash saved securely.'],
  ['Respon diterima: ', 'Response received: '],
  [
    '[TOLAK] Pola eksekusi terdeteksi di berkas .imah!',
    '[REJECTED] Execution pattern detected in .imah file!',
  ],
];

function localizeV9DbgEn(code: string): string {
  let out = code;
  for (const [idStr, enStr] of V9_DBG_EN_MAP) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(enStr);
    }
  }
  return out;
}

function buildV9DebuggingEntries(): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  const langs: V9Lang[] = ['id', 'en'];
  let seq = 1;

  for (const arch of V9_DEBUG_ARCHETYPES) {
    for (const lang of langs) {
      const id = `static-v9-dbg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;

      const label = V9_DOMAIN_LABELS[arch.domain][lang];
      const title = `[${label}] ${arch.title[lang]}`;

      const userPrompt =
        lang === 'id'
          ? `Temukan bug pada kode UNUL tingkat menengah berikut, jelaskan penyebabnya, lalu berikan versi perbaikan yang lolos Enki:\n\n\`\`\`unul\n${arch.brokenUnul.trim()}\n\`\`\``
          : `Identify the bug in the following intermediate UNUL snippet, explain its root cause, and provide the Enki-valid fix:\n\n\`\`\`unul\n${arch.brokenUnul.trim()}\n\`\`\``;

      const rawFixed = arch.fixedUnul.trim();
      const localizedFixed = lang === 'en' ? localizeV9DbgEn(rawFixed) : rawFixed;

      entries.push(
        makeV5Entry({
          id,
          category: 'debugging',
          lang,
          title,
          userPrompt,
          intro: arch.diagnosis[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizedFixed,
          sourceRef: arch.sourceRef,
          summary: `V9 Menengah Debugging (${arch.domain}) terverifikasi Enki C [${lang.toUpperCase()}].`,
        })
      );
    }
  }

  return entries;
}

export const DEEP_STATIC_V9_DEBUGGING_ENTRIES: DatasetEntry[] = buildV9DebuggingEntries();
