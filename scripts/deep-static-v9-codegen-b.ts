import type { DatasetEntry } from '../lib/ai-pipeline';
import {
  compileV9CodeGenArchetypes,
  type V9CodeGenArchetype,
} from './deep-static-v9-codegen-a';

const ARCHETYPES_PART_B: V9CodeGenArchetype[] = [
  // ==========================================================================
  // DOMAIN 4: REFACTORING & POLA KODE BERSIH MENENGAH (16 archetypes)
  // ==========================================================================
  {
    key: 'd4_01_refactor_fungsi_murni',
    domain: 'refactoring',
    title: {
      id: 'Refactoring Perhitungan Harga Berulang Menjadi Fungsi Murni',
      en: 'Refactoring Repeated Price Calculations into a Pure Function',
    },
    prompt: {
      id: 'Tunjukkan hasil refactoring menengah di UNUL yang meringkas perhitungan harga + diskon + ongkir berulang untuk 3 item menjadi satu fungsi murni.',
      en: 'Demonstrate an intermediate UNUL refactoring consolidating duplicated price + discount + shipping logic into one pure function.',
    },
    intro: {
      id: 'Menghapus duplikasi rumus memastikan perubahan tarif ongkir atau diskon cukup dilakukan di satu tempat.',
      en: 'Eliminating duplicated arithmetic ensures pricing policy updates happen in a single place.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/refactor-fungsi',
    unulCode: `datang
untuk array.dinamis
^^ Refactoring rumus berulang menjadi satu fungsi murni

takdir.hard ONGKIR = 15000

ciptakan fungsi hitung_final(nama, harga, diskon) maka
    takdir.soft total = harga - bulatkan((harga * diskon) / 100) + ONGKIR
    ketik("- " + nama + " (-" + diskon + "%) + ongkir = Rp" + total)
    pulang total
putus

takdir.soft nama = ["Jaket Gunung", "Sepatu Lari", "Tas Ransel"]
takdir.soft harga = [320000, 480000, 210000]
takdir.soft diskon = [10, 15, 5]

takdir.soft grand = 0
takdir.soft i = 1
siklus selama i <= panjang(nama) maka
    grand = grand + hitung_final(nama[i], harga[i], diskon[i])
    i = i + 1
putus
ketik("Total pesanan: Rp" + grand)
pergi`,
  },
  {
    key: 'd4_02_ekstrak_validasi_unll',
    domain: 'refactoring',
    title: {
      id: 'Refactoring Validasi Formulir Pendaftaran ke Pustaka validasi.unll',
      en: 'Extracting Registration Form Validation into validasi.unll',
    },
    prompt: {
      id: 'Refactor validasi formulir (nama, umur, email) ke modul terpisah validasi.unll agar program utama UNUL jauh lebih rapi.',
      en: 'Refactor registration form validation (name, age, email) into a separate validasi.unll library so the main UNUL script stays clean.',
    },
    intro: {
      id: 'Pustaka `validasi.unll` mengumpulkan aturan domain sehingga bisa dipakai bersama oleh skrip CLI maupun GUI OTIM.',
      en: 'A dedicated `validasi.unll` library lets CLI and OTIM GUI entrypoints share identical validation rules.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/refactor-unll',
    unulCode: `datang
sowan "validasi.unll"

takdir.soft nama = "Bintang Saputra"
takdir.soft umur = 23
takdir.soft email = "bintang@unul.dev"

jika valid_nama(nama) == 1  dan  valid_umur(umur) == 1  dan  valid_email(email) == 1 maka
    ketik("[LOLOS] Formulir valid untuk " + nama)
lain maka
    ketik("[GAGAL] Periksa kembali isian formulir Anda.")
putus
pergi`,
    extraFiles: [
      {
        filename: 'validasi.unll',
        lang: 'unul',
        content: `^^ Pustaka validasi formulir bersama (.unll)
ciptakan fungsi valid_nama(n) maka
    jika panjang(n) >= 3 maka pulang 1 putus
    pulang 0
putus
ciptakan fungsi valid_umur(u) maka
    jika u >= 17 dan u <= 100 maka pulang 1 putus
    pulang 0
putus
ciptakan fungsi valid_email(e) maka pulang cocok(e, "^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z][a-zA-Z]+$") putus`,
      },
    ],
  },
  {
    key: 'd4_03_guard_clause_datar',
    domain: 'refactoring',
    title: {
      id: 'Refactoring Jika-Bersarang 4 Tingkat Menjadi Guard Clause Datar',
      en: 'Flattening 4-Level Nested jika Branches with Early Guard Clauses',
    },
    prompt: {
      id: 'Tunjukkan pola refactoring guard clause di UNUL untuk meratakan validasi penarikan saldo yang sebelumnya bersarang 4 tingkat.',
      en: 'Show an UNUL guard-clause refactoring flattening a 4-level nested withdrawal check using early pulang exits.',
    },
    intro: {
      id: 'Mengembalikan hasil penolakan lebih awal via `pulang` menghilangkan piramida indentasi dan memperjelas jalur sukses.',
      en: 'Returning early on invalid preconditions eliminates deep nesting and keeps the happy path prominent.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/guard-clause',
    unulCode: `datang
^^ Pola Guard Clause: meratakan cabang validasi penarikan saldo

ciptakan fungsi proses_tarik(aktif, pin_ok, saldo, nominal) maka
    jika aktif == 0 maka pulang "DITOLAK: Rekening nonaktif" putus
    jika pin_ok == 0 maka pulang "DITOLAK: PIN salah" putus
    jika nominal <= 0 maka pulang "DITOLAK: Nominal tidak valid" putus
    jika nominal > saldo maka pulang "DITOLAK: Saldo kurang" putus
    pulang "BERHASIL: Tarik Rp" + nominal + ", sisa Rp" + (saldo - nominal)
putus

ketik(proses_tarik(1, 0, 500000, 100000))
ketik(proses_tarik(1, 1, 500000, 200000))
pergi`,
  },
  {
    key: 'd4_04_refactor_pipa_berantai',
    domain: 'refactoring',
    title: {
      id: 'Refactoring Transformasi Teks Bertumpuk Menjadi Pipa |> yang Bersih',
      en: 'Refactoring Nested String Calls into a Clean |> Pipe Chain',
    },
    prompt: {
      id: 'Ubah pemanggilan fungsi string bersarang yang sulit dibaca menjadi alur pipa |> terstruktur di UNUL untuk menormalkan kode produk.',
      en: 'Refactor nested string transformations into a clean |> pipeline in UNUL for normalizing product codes.',
    },
    intro: {
      id: 'Setiap langkah transformasi ditulis satu baris per tahap `|>` agar urutan pemrosesan langsung terlihat jelas.',
      en: 'Placing one `|>` stage per line makes string transformations self-documenting.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/refactor-pipa',
    unulCode: `datang
untuk array.dinamis
^^ Alur pipa |> bersih menggantikan pemanggilan fungsi bersarang

ciptakan fungsi normalisasi_kode(mentah) maka
    pulang mentah
        |> huruf_besar()
        |> ganti_teks(" ", "-")
        |> ganti_teks("_", "-")
        |> ganti_teks("--", "-")
putus

takdir.soft masukan = ["sku_baru 01", "produk__unggulan 2026", "paket hemat 09"]
takdir.soft i = 1
siklus selama i <= panjang(masukan) maka
    ketik(masukan[i] + " => " + normalisasi_kode(masukan[i]))
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd4_05_ekstrak_magic_numbers',
    domain: 'refactoring',
    title: {
      id: 'Ekstraksi Magic Number ke Konstanta takdir.hard pada Sistem Parkir',
      en: 'Extracting Magic Numbers into Named takdir.hard Constants for Parking Billing',
    },
    prompt: {
      id: 'Refactor kalkulator tarif parkir UNUL dengan mengganti semua angka mentah (magic numbers) menjadi konstanta takdir.hard yang deskriptif.',
      en: 'Refactor an UNUL parking fee calculator by replacing magic numbers with descriptive takdir.hard constants.',
    },
    intro: {
      id: 'Konstanta `takdir.hard` mencegah perubahan tak sengaja di tengah program dan membuat aturan bisnis terbaca jelas.',
      en: 'Descriptive `takdir.hard` constants enforce immutability and document billing rules.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/konstanta-takdir-hard',
    unulCode: `datang
^^ Bebas magic numbers: seluruh tarif dikunci dengan takdir.hard

takdir.hard TARIF_AWAL = 5000
takdir.hard TARIF_LANJUT = 3000
takdir.hard MAKS_HARIAN = 25000

ciptakan fungsi hitung_parkir(jam) maka
    jika jam <= 0 maka pulang 0 putus
    takdir.soft biaya = TARIF_AWAL + ((jam - 1) * TARIF_LANJUT)
    jika biaya > MAKS_HARIAN maka pulang MAKS_HARIAN putus
    pulang biaya
putus

ketik("1 jam: Rp" + hitung_parkir(1) + " | 4 jam: Rp" + hitung_parkir(4) + " | 12 jam: Rp" + hitung_parkir(12))
pergi`,
  },
  {
    key: 'd4_06_wrapper_io_aman',
    domain: 'refactoring',
    title: {
      id: 'Pembungkus Baca Berkas Aman dengan Nilai Default via coba/tabu/pasrah',
      en: 'Safe File-Read Wrapper Returning a Fallback Default via coba/tabu/pasrah',
    },
    prompt: {
      id: 'Buatkan fungsi wrapper baca_aman(jalur, default) di UNUL yang mengembalikan teks fallback jika berkas belum ada atau gagal dibaca.',
      en: 'Write an UNUL helper baca_aman(path, fallback) returning a default string if a file is missing or unreadable.',
    },
    intro: {
      id: 'Pola wrapper memusatkan blok `coba/tabu/pasrah` di satu fungsi sehingga kode pemanggil tidak penuh boilerplate.',
      en: 'Centralizing `coba/tabu/pasrah` inside a single helper eliminates repetitive error-handling boilerplate.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/wrapper-io',
    unulCode: `datang
^^ Wrapper baca_aman() dengan nilai default terjamin

ciptakan fungsi baca_aman(jalur, nilai_default) maka
    jika panjang(cari(jalur)) == 0 maka pulang nilai_default putus
    coba
        takdir.soft isi = baca(jalur)
        jika panjang(isi) == 0 maka pulang nilai_default putus
        pulang isi
    tabu melanggar galat maka
        pulang nilai_default
    pasrah
putus

tulis("tema.cfg", "mode=gelap")
ketik("Tema  : " + baca_aman("tema.cfg", "mode=terang"))
ketik("Bahasa: " + baca_aman("belum_ada.cfg", "lang=id"))
pergi`,
  },
  {
    key: 'd4_07_agregasi_array_bugsafe',
    domain: 'refactoring',
    title: {
      id: 'Pola Filter Array Bug-Safe (Alokasi Lokal + Pulang, Bebas BUG-ENKI-17)',
      en: 'Bug-Safe Array Filtering Pattern (Local Allocation + Return, Avoiding BUG-ENKI-17)',
    },
    prompt: {
      id: 'Tunjukkan pola bersih di UNUL untuk menyaring angka genap ke array baru tanpa memutasi array global dari dalam fungsi.',
      en: 'Demonstrate a clean UNUL pattern filtering even numbers into a new array without mutating a global array inside a function.',
    },
    intro: {
      id: 'Dengan membuat `hasil = ko()` di scope lokal fungsi lalu mengembalikannya lewat `pulang`, `tambah_array()` selalu deterministik di Enki C.',
      en: 'Allocating `hasil = ko()` locally and returning it via `pulang` keeps `tambah_array()` deterministic and bug-safe.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/pola-array-aman',
    unulCode: `datang
untuk array.dinamis
^^ Pola filter array murni & aman dari bug scope global tambah_array()

ciptakan fungsi saring_genap(sumber) maka
    takdir.soft hasil = []
    takdir.soft i = 1
    siklus selama i <= panjang(sumber) maka
        jika sumber[i] % 2 == 0 maka tambah_array(hasil, sumber[i]) putus
        i = i + 1
    putus
    pulang hasil
putus

takdir.soft angka = [3, 8, 11, 14, 22, 27, 40]
takdir.soft genap = saring_genap(angka)
ketik("Genap (" + panjang(genap) + "): " + genap)
pergi`,
  },
  {
    key: 'd4_08_pemformat_tabel_unll',
    domain: 'refactoring',
    title: {
      id: 'Ekstraksi Pemformat Tabel Teks Rata Kolom ke Pustaka tabel.unll',
      en: 'Extracting Fixed-Width Text Table Alignment into tabel.unll',
    },
    prompt: {
      id: 'Buatkan pustaka tabel.unll dengan fungsi padding kanan (pad_kanan) untuk mencetak tabel laporan CLI yang sejajar rapi.',
      en: 'Build a reusable tabel.unll library with a right-padding helper (pad_kanan) to render aligned CLI tables.',
    },
    intro: {
      id: 'Fungsi `pad_kanan(teks, lebar)` menambah spasi hingga panjang target tercapai sehingga kolom sejajar.',
      en: '`pad_kanan(text, width)` pads strings to uniform column widths so CLI tables align crisply.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tabel-unll',
    unulCode: `datang
untuk array.dinamis
sowan "tabel.unll"

takdir.soft item = ["Kertas A4", "Tinta Hitam", "Map Ordner"]
takdir.soft qty = ["12 rim", "5 botol", "20 pcs"]

ketik(pad_kanan("BARANG", 14) + " | " + pad_kanan("STOK", 8))
ketik("---------------+---------")
takdir.soft i = 1
siklus selama i <= panjang(item) maka
    ketik(pad_kanan(item[i], 14) + " | " + pad_kanan(qty[i], 8))
    i = i + 1
putus
pergi`,
    extraFiles: [
      {
        filename: 'tabel.unll',
        lang: 'unul',
        content: `^^ Pustaka pemformat kolom tabel CLI (.unll)
ciptakan fungsi pad_kanan(teks, lebar) maka
    takdir.soft s = "" + teks
    siklus selama panjang(s) < lebar maka s = s + " " putus
    pulang s
putus`,
      },
    ],
  },
  {
    key: 'd4_09_konfigurasi_env_dev_prod',
    domain: 'refactoring',
    title: {
      id: 'Pemisahan Konfigurasi Lingkungan (Dev vs Prod) Menggunakan Fungsi Pabrik',
      en: 'Separating Environment Config (Dev vs Prod) via a Config Factory',
    },
    prompt: {
      id: 'Buatkan pola factory konfigurasi di UNUL yang mengembalikan objek pengaturan berbeda untuk mode "dev" dan "prod" tanpa mengotori logika bisnis.',
      en: 'Write an UNUL config factory returning distinct settings objects for "dev" and "prod" cleanly separated from business logic.',
    },
    intro: {
      id: 'Mengisolasi parameter lingkungan ke `buat_konfigurasi(env)` mencegah salah endpoint saat berpindah ke produksi.',
      en: 'Isolating presets in `buat_konfigurasi(env)` prevents cross-environment deployment mistakes.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/config-factory',
    unulCode: `datang
^^ Factory konfigurasi lingkungan (dev vs prod)

ciptakan fungsi buat_konfigurasi(env) maka
    jika (env |> huruf_kecil()) == "prod" maka
        pulang { "host": "https://api.unul.id", "debug": 0, "timeout": 10 }
    putus
    pulang { "host": "http://127.0.0.1:3000", "debug": 1, "timeout": 30 }
putus

takdir.soft d = buat_konfigurasi("dev")
takdir.soft p = buat_konfigurasi("prod")
ketik("DEV : " + d.host + " (debug=" + d.debug + ")")
ketik("PROD: " + p.host + " (debug=" + p.debug + ")")
pergi`,
  },
  {
    key: 'd4_10_state_machine_pesanan',
    domain: 'refactoring',
    title: {
      id: 'State Machine Transisi Status Pesanan (BARU -> DIBAYAR -> DIKIRIM -> SELESAI)',
      en: 'Order Status State Machine (NEW -> PAID -> SHIPPED -> COMPLETED)',
    },
    prompt: {
      id: 'Implementasikan state machine status pesanan menengah di UNUL yang hanya mengizinkan transisi status yang sah dan menolak lompatan status ilegal.',
      en: 'Implement an intermediate UNUL order state machine allowing only valid transitions and rejecting illegal state jumps.',
    },
    intro: {
      id: 'Validasi pasangan `(kini, tujuan)` mencegah pesanan langsung berstatus `SELESAI` sebelum dibayar dan dikirim.',
      en: 'Explicit transition guards prevent orders from jumping directly to `SELESAI`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/state-machine',
    unulCode: `datang
^^ State machine transisi status pesanan

ciptakan fungsi transisi(kini, tujuan) maka
    jika kini == "BARU"  dan  tujuan == "DIBAYAR" maka pulang tujuan putus
    jika kini == "DIBAYAR"  dan  tujuan == "DIKIRIM" maka pulang tujuan putus
    jika kini == "DIKIRIM"  dan  tujuan == "SELESAI" maka pulang tujuan putus
    ketik("[TOLAK] Ilegal: " + kini + " -> " + tujuan)
    pulang kini
putus

takdir.soft st = "BARU"
st = transisi(st, "SELESAI")
st = transisi(st, "DIBAYAR")
st = transisi(st, "DIKIRIM")
st = transisi(st, "SELESAI")
ketik("Status akhir: " + st)
pergi`,
  },
  {
    key: 'd4_11_wrapper_api_terpusat',
    domain: 'refactoring',
    title: {
      id: 'Deduplikasi Panggilan HTTP Melalui Wrapper panggil_api_aman()',
      en: 'Deduplicating HTTP Calls Through a Central panggil_api_aman() Wrapper',
    },
    prompt: {
      id: 'Refactor beberapa panggilan ambil() yang tersebar menjadi satu fungsi wrapper panggil_api_aman(jalur) dengan logging seragam.',
      en: 'Refactor scattered ambil() calls into a unified panggil_api_aman(path) wrapper with consistent error logging.',
    },
    intro: {
      id: 'Satu fungsi wrapper menggabungkan base URL, logging ukuran respon, dan perlindungan `coba/tabu` secara seragam.',
      en: 'A single wrapper standardizes base URL joining, logging, and `coba/tabu` shielding.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/http-wrapper',
    unulCode: `datang
untuk array.dinamis
^^ Wrapper HTTP terpusat untuk menghilangkan duplikasi coba/tabu

takdir.hard BASE_API = "https://httpbin.org"

ciptakan fungsi panggil_api_aman(jalur) maka
    coba
        takdir.soft res = ambil(BASE_API + jalur)
        ketik("[API OK] " + jalur + " (" + panjang(res) + "B)")
        pulang res
    tabu melanggar galat maka
        ketik("[API ERR] " + jalur + " -> " + galat)
        pulang ""
    pasrah
putus

takdir.soft rute = ["/get", "/uuid"]
takdir.soft i = 1
siklus selama i <= panjang(rute) maka
    panggil_api_aman(rute[i])
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd4_12_pagination_1_indexed',
    domain: 'refactoring',
    title: {
      id: 'Pola Paginasi Array 1-Indexed (Hitung Offset Awal, Akhir & Halaman Total)',
      en: '1-Indexed Array Pagination Helper (Start/End Bounds & Page Count)',
    },
    prompt: {
      id: 'Buatkan fungsi paginasi 1-indexed di UNUL yang menerima daftar item, nomor halaman, dan ukuran halaman lalu mencetak potongan data yang valid.',
      en: 'Write a 1-indexed UNUL pagination helper taking an item array, page number, and page size, printing the exact page slice.',
    },
    intro: {
      id: 'Rumus offset 1-indexed adalah `awal = ((hal - 1) * per_hal) + 1`, sedangkan `akhir` dibatasi agar tidak melebihi `panjang(daftar)`.',
      en: 'The 1-indexed start offset is `((page - 1) * pageSize) + 1`, clamped safely to `panjang(items)`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/paginasi-1-indexed',
    unulCode: `datang
untuk array.dinamis
^^ Fungsi paginasi array 1-indexed yang aman dari out-of-bounds

ciptakan fungsi tampil_hal(daftar, hal, per_hal) maka
    takdir.soft total = panjang(daftar)
    takdir.soft awal = ((hal - 1) * per_hal) + 1
    jika awal > total  atau  hal < 1 maka pulang 0 putus
    takdir.soft akhir = awal + per_hal - 1
    jika akhir > total maka akhir = total putus

    ketik("=== Hal " + hal + " (#" + awal + "-#" + akhir + "/" + total + ") ===")
    takdir.soft i = awal
    siklus selama i <= akhir maka
        ketik("#" + i + " " + daftar[i])
        i = i + 1
    putus
    pulang akhir - awal + 1
putus

takdir.soft item = ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta"]
tampil_hal(item, 1, 3)
tampil_hal(item, 3, 3)
pergi`,
  },
  {
    key: 'd4_13_dispatch_perintah_cli',
    domain: 'refactoring',
    title: {
      id: 'Pengurai & Router Perintah Teks CLI ("aksi argumen") yang Rapi',
      en: 'Clean CLI Text Command Parser & Dispatcher ("action argument")',
    },
    prompt: {
      id: 'Buatkan command dispatcher menengah di UNUL yang mengurai string perintah seperti "sapa Budi" atau "kuadrat 9" lalu memanggil handler fungsinya.',
      en: 'Build an intermediate UNUL command dispatcher parsing strings like "sapa Budi" or "kuadrat 9" and routing to handlers.',
    },
    intro: {
      id: 'Memisahkan parsing token dengan eksekusi handler memudahkan penambahan sub-perintah CLI baru.',
      en: 'Decoupling command tokenization from handlers lets new CLI subcommands be added cleanly.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/command-dispatcher',
    unulCode: `datang
untuk array.dinamis
^^ Command dispatcher CLI terstruktur

ciptakan fungsi jalankan(baris) maka
    takdir.soft b = pecah_teks(baris, " ")
    jika panjang(b) == 0 maka pulang 0 putus
    takdir.soft aksi = b[1] |> huruf_kecil()
    jika aksi == "sapa"  dan  panjang(b) >= 2 maka
        ketik("Halo, " + b[2] + "!")
        pulang 1
    lain jika aksi == "kuadrat"  dan  panjang(b) >= 2 maka
        takdir.soft n = ke_angka(b[2])
        ketik(n + "^2 = " + (n * n))
        pulang 1
    lain maka
        ketik("[TIDAK DIKENAL] " + baris)
        pulang 0
    putus
putus

jalankan("sapa Raka")
jalankan("kuadrat 9")
pergi`,
  },
  {
    key: 'd4_14_template_notifikasi_berantai',
    domain: 'refactoring',
    title: {
      id: 'Mesin Template Pesan Notifikasi Memakai ganti_teks() Berantai',
      en: 'Notification Message Template Renderer via Chained ganti_teks()',
    },
    prompt: {
      id: 'Buatkan fungsi perender template pesan di UNUL yang mengisi placeholder {{nama}}, {{kode}}, dan {{total}} secara bersih memakai pipa |> dan ganti_teks().',
      en: 'Write an UNUL notification template renderer replacing {{nama}}, {{kode}}, and {{total}} placeholders via chained |> ganti_teks().',
    },
    intro: {
      id: 'Memisahkan teks template ke konstanta `takdir.hard` membuat redaksi pesan mudah diubah tanpa menyentuh logika pengiriman.',
      en: 'Keeping templates in `takdir.hard` constants separates copy from rendering logic.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/template-pesan',
    unulCode: `datang
^^ Perender template notifikasi memakai pipa ganti_teks()

takdir.hard TEMPLATE_RESI = "Halo {{nama}}, pesanan #{{kode}} senilai Rp{{total}} dikonfirmasi."

ciptakan fungsi render_resi(nama, kode, total) maka
    pulang TEMPLATE_RESI
        |> ganti_teks("{{nama}}", nama)
        |> ganti_teks("{{kode}}", kode)
        |> ganti_teks("{{total}}", "" + total)
putus

ketik(render_resi("Laras", "ORD-8821", 245000))
ketik(render_resi("Dimas", "ORD-8822", 89000))
pergi`,
  },
  {
    key: 'd4_15_objek_hasil_terstandar',
    domain: 'refactoring',
    title: {
      id: 'Pola Result Object Terstandar ({ ok, nilai, pesan }) untuk Penanganan Galat',
      en: 'Standardized Result Object Pattern ({ ok, nilai, pesan }) for Error Handling',
    },
    prompt: {
      id: 'Tunjukkan pola Result Object di UNUL agar fungsi pembagian mengembalikan objek { "ok", "nilai", "pesan" } alih-alih mencetak error langsung.',
      en: 'Demonstrate an UNUL Result Object pattern returning { "ok", "nilai", "pesan" } from division helpers instead of printing errors directly.',
    },
    intro: {
      id: 'Objek hasil seragam memberi kendali penuh kepada pemanggil untuk menampilkan pesan, mencatat log, atau memakai fallback.',
      en: 'Uniform result objects let callers decide whether to log, retry, or display errors.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/result-object',
    unulCode: `datang
^^ Pola Result Object { ok, nilai, pesan } untuk alur aman

ciptakan fungsi bagi_terukur(a, b) maka
    jika b == 0 maka pulang { "ok": 0, "nilai": 0, "pesan": "Pembagi nol dilarang" } putus
    pulang { "ok": 1, "nilai": a / b, "pesan": "Sukses" }
putus

takdir.soft r1 = bagi_terukur(120, 4)
takdir.soft r2 = bagi_terukur(120, 0)
jika r1.ok == 1 maka ketik("r1 => " + r1.nilai) putus
jika r2.ok == 0 maka ketik("r2 ditangani: " + r2.pesan) putus
pergi`,
  },
  {
    key: 'd4_16_clamp_konversi_aman',
    domain: 'refactoring',
    title: {
      id: 'Fungsi Penjaga Rentang (clamp) & Parsing Angka Aman ke_angka()',
      en: 'Range Clamping (clamp) & Safe Numeric Parsing with ke_angka()',
    },
    prompt: {
      id: 'Buatkan fungsi bantu clamp(nilai, min, max) dan baca_batas(teks, min, max, fallback) di UNUL untuk menormalkan input konfigurasi pengguna.',
      en: 'Write UNUL helpers clamp(val, min, max) and baca_batas(text, min, max, fallback) to sanitize numeric user configuration safely.',
    },
    intro: {
      id: 'Kombinasi `coba/tabu` + `ke_angka()` + `clamp()` melindungi sistem dari teks non-numerik maupun angka di luar batas.',
      en: 'Combining `coba/tabu`, `ke_angka()`, and `clamp()` protects settings against bad text and out-of-range values.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/clamp-parsing',
    unulCode: `datang
^^ Penjaga rentang clamp() dan parsing angka aman

ciptakan fungsi clamp(v, lo, hi) maka
    jika v < lo maka pulang lo putus
    jika v > hi maka pulang hi putus
    pulang v
putus

ciptakan fungsi baca_batas(teks, lo, hi, fallback) maka
    coba
        pulang clamp(ke_angka(teks), lo, hi)
    tabu melanggar galat maka
        pulang fallback
    pasrah
putus

ketik("'16'  => " + baca_batas("16", 1, 8, 2))
ketik("'-3'  => " + baca_batas("-3", 1, 8, 2))
ketik("'abc' => " + baca_batas("abc", 1, 8, 2))
pergi`,
  },

  // ==========================================================================
  // DOMAIN 5: KOMPONEN TUI RINGKAS & UI OTIM/SNUL MENENGAH (16 archetypes)
  // ==========================================================================
  {
    key: 'd5_01_panel_status_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Panel Status Layanan Terminal 1 Layar dengan Bingkai ASCII Rapi',
      en: 'Single-Screen Terminal Service Status Panel with Clean ASCII Frame',
    },
    prompt: {
      id: 'Buatkan komponen TUI ringkas di UNUL yang menampilkan panel status 4 layanan internal lengkap dengan bingkai kotak ASCII.',
      en: 'Create a concise UNUL TUI component rendering a bordered ASCII status panel for 4 internal services.',
    },
    intro: {
      id: 'Fungsi `pad_teks()` menjaga lebar setiap kolom bingkai tetap sejajar rapi di layar terminal.',
      en: 'A compact `pad_teks()` helper keeps border widths aligned across every service row.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-panel-status',
    unulCode: `datang
untuk array.dinamis
^^ Komponen TUI ringkas: Panel Status Layanan 1 Layar

ciptakan fungsi pad_teks(t, n) maka
    takdir.soft s = "" + t
    siklus selama panjang(s) < n maka s = s + " " putus
    pulang s
putus

takdir.soft layanan = ["Enki API", "Database .imah", "Worker Utas", "Cache Lokal"]
takdir.soft status = ["AKTIF", "AKTIF", "LAMBAT", "AKTIF"]

ketik("+------------------+----------+")
ketik("| LAYANAN          | STATUS   |")
ketik("+------------------+----------+")
takdir.soft i = 1
siklus selama i <= panjang(layanan) maka
    ketik("| " + pad_teks(layanan[i], 16) + " | " + pad_teks(status[i], 8) + " |")
    i = i + 1
putus
ketik("+------------------+----------+")
pergi`,
  },
  {
    key: 'd5_02_menu_navigasi_cli_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Menu Navigasi Interaktif 4 Opsi dengan Validasi Pilihan',
      en: 'Interactive 4-Option Terminal Navigation Menu with Input Validation',
    },
    prompt: {
      id: 'Buatkan komponen menu navigasi TUI di UNUL dengan 4 opsi (Lihat Ringkasan, Tambah Item, Ekspor, Keluar) serta validasi pilihan tak dikenal.',
      en: 'Build an UNUL terminal navigation menu component with 4 options (Summary, Add Item, Export, Exit) and invalid-choice handling.',
    },
    intro: {
      id: 'Fungsi `tampilkan_menu()` memisahkan tampilan dari cabang pemilihan sehingga mudah diperluas.',
      en: 'Separating `tampilkan_menu()` from the choice dispatcher keeps terminal menus modular.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-menu-navigasi',
    unulCode: `datang
^^ Komponen menu navigasi TUI 4 opsi dengan validasi input

ciptakan fungsi tampilkan_menu() maka
    ketik("==========================")
    ketik("  PANEL HARIAN UNUL")
    ketik("  [1] Lihat Ringkasan")
    ketik("  [2] Tambah Catatan")
    ketik("  [3] Ekspor ke .imah")
    ketik("  [0] Keluar")
    ketik("==========================")
putus

tampilkan_menu()
takdir.soft pilih = tanya("Pilih menu (0-3): ")
jika pilih == "1" maka
    ketik(">> Membuka ringkasan...")
lain jika pilih == "2" maka
    ketik(">> Form catatan siap.")
lain jika pilih == "3" maka
    ketik(">> Ekspor .imah dimulai.")
lain jika pilih == "0" maka
    ketik(">> Sampai jumpa.")
lain maka
    ketik("[PERINGATAN] Opsi tidak valid: " + pilih)
putus
pergi`,
  },
  {
    key: 'd5_03_progress_bar_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Progress Bar Terminal Dinamis Berbasis Lebar 20 Blok',
      en: 'Dynamic 20-Block Terminal Progress Bar Component',
    },
    prompt: {
      id: 'Tulis komponen progress bar TUI di UNUL yang merender batang kemajuan 20 blok (# dan -) beserta persentase angka untuk setiap tahap proses.',
      en: 'Write an UNUL TUI progress bar component rendering a 20-slot bar (# and -) with percentage labels across stages.',
    },
    intro: {
      id: 'Fungsi `render_progress(kini, total)` menghitung blok terisi secara proporsional dan mengembalikan string siap cetak.',
      en: '`render_progress(current, total)` computes filled blocks proportionally and returns a printable bar.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-progress-bar',
    unulCode: `datang
untuk array.dinamis
^^ Komponen Progress Bar TUI 20 blok

ciptakan fungsi render_progress(kini, total) maka
    takdir.hard LEBAR = 20
    takdir.soft terisi = bulatkan((kini * LEBAR) / total)
    takdir.soft batang = ""
    takdir.soft i = 1
    siklus selama i <= LEBAR maka
        jika i <= terisi maka
            batang = batang + "#"
        lain maka
            batang = batang + "-"
        putus
        i = i + 1
    putus
    pulang "[" + batang + "] " + bulatkan((kini * 100) / total) + "%"
putus

takdir.soft tahap = [1, 2, 3, 4, 5]
takdir.soft idx = 1
siklus selama idx <= panjang(tahap) maka
    ketik("Sinkronisasi: " + render_progress(tahap[idx], 5))
    idx = idx + 1
putus
pergi`,
  },
  {
    key: 'd5_04_tabel_inventaris_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Tabel Ringkasan Inventaris Terminal dengan Baris Total Bawah',
      en: 'Terminal Inventory Summary Table with Footer Totals Row',
    },
    prompt: {
      id: 'Buatkan komponen tabel TUI di UNUL untuk menampilkan daftar 4 produk, jumlah stok, harga satuan, serta baris footer total nilai aset.',
      en: 'Create an UNUL TUI inventory table displaying 4 items, stock counts, unit prices, and a footer row summing total asset value.',
    },
    intro: {
      id: 'Baris footer terpisah garis horizontal menampilkan total kuantitas dan valuasi aset gudang secara ringkas.',
      en: 'A separated footer row summarizes aggregate stock units and inventory valuation.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-tabel-inventaris',
    unulCode: `datang
untuk array.dinamis
^^ Tabel inventaris terminal lengkap dengan footer total aset

ciptakan fungsi pad(t, n) maka
    takdir.soft s = "" + t
    siklus selama panjang(s) < n maka s = s + " " putus
    pulang s
putus

takdir.soft barang = ["Monitor 24in", "SSD 1TB", "RAM 16GB", "Webcam HD"]
takdir.soft qty = [4, 8, 10, 6]
takdir.soft harga = [1800000, 1100000, 650000, 420000]

takdir.soft tot_q = 0
takdir.soft tot_v = 0
ketik("+--------------+-----+-----------+------------+")
ketik("| ITEM         | QTY | HARGA     | SUBTOTAL   |")
ketik("+--------------+-----+-----------+------------+")
takdir.soft i = 1
siklus selama i <= panjang(barang) maka
    takdir.soft sub = qty[i] * harga[i]
    tot_q = tot_q + qty[i]
    tot_v = tot_v + sub
    ketik("| " + pad(barang[i], 12) + " | " + pad(qty[i], 3) + " | " + pad(harga[i], 9) + " | " + pad(sub, 10) + " |")
    i = i + 1
putus
ketik("+--------------+-----+-----------+------------+")
ketik("| TOTAL ASET   | " + pad(tot_q, 3) + " |           | " + pad(tot_v, 10) + " |")
ketik("+--------------+-----+-----------+------------+")
pergi`,
  },
  {
    key: 'd5_05_kartu_kpi_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Kartu KPI Metrik Harian TUI 3 Kolom Sejajar',
      en: '3-Column Horizontal KPI Metric Cards in Terminal UI',
    },
    prompt: {
      id: 'Buatkan tampilan 3 kartu KPI sejajar di terminal menggunakan UNUL untuk menampilkan Pengguna Aktif, Transaksi, dan Latensi P95.',
      en: 'Render 3 side-by-side KPI cards in the terminal using UNUL for Active Users, Transactions, and P95 Latency.',
    },
    intro: {
      id: 'Setiap kartu berukuran seragam 18 karakter agar muat rapi di lebar terminal standar 80 kolom.',
      en: 'Uniform 18-character card widths fit comfortably inside an 80-column terminal.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-kartu-kpi',
    unulCode: `datang
^^ Komponen 3 Kartu KPI sejajar di TUI

ciptakan fungsi sel(teks, lebar) maka
    takdir.soft s = "" + teks
    siklus selama panjang(s) < lebar maka s = s + " " putus
    pulang s
putus

ketik("+------------------+  +------------------+  +------------------+")
ketik("| PENGGUNA AKTIF   |  | TRANSAKSI HARI   |  | LATENSI P95      |")
ketik("| " + sel("1.284 (+8%)", 16) + " |  | " + sel("412 order", 16) + " |  | " + sel("38 ms", 16) + " |")
ketik("+------------------+  +------------------+  +------------------+")
pergi`,
  },
  {
    key: 'd5_06_form_otim_snul_daftar',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Formulir Pendaftaran OTIM + SNUL Ringkas dengan Validasi',
      en: 'Compact OTIM + SNUL Registration Form Component with Validation',
    },
    prompt: {
      id: 'Buatkan komponen formulir pendaftaran menengah di UNUL lengkap dengan berkas tampilan daftar.otim dan gaya daftar.snul yang memvalidasi nama & email.',
      en: 'Create an intermediate UNUL registration form component with daftar.otim markup and daftar.snul styles validating name and email.',
    },
    intro: {
      id: 'Skrip UNUL memvalidasi data sebelum menyimpan ke `.imah`, sementara deklarasi elemen dan tema berada di `daftar.otim` & `daftar.snul`.',
      en: 'The UNUL controller validates inputs before `.imah` storage while `daftar.otim` and `daftar.snul` define layout and styling.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-form-daftar',
    unulCode: `datang
^^ Controller validasi formulir OTIM/SNUL pendaftaran anggota

ciptakan fungsi proses_daftar(nama, email) maka
    jika panjang(nama) < 3 maka pulang "GALAT: Nama minimal 3 kar." putus
    jika cocok(email, "^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z][a-zA-Z]+$") == 0 maka
        pulang "GALAT: Email tidak valid."
    putus
    ekspor({ "nama": nama, "email": email, "waktu": waktu() }, "anggota_baru.imah")
    pulang "SUKSES: Pendaftaran " + nama + " tersimpan."
putus

ketik(proses_daftar("Sinta Dewi", "sinta@unul.id"))
pergi`,
    extraFiles: [
      {
        filename: 'daftar.otim',
        lang: 'xml',
        content: `<kotak id="kartu-daftar" kelas="panel-form">
  <teks kelas="judul">Daftar Anggota UNUL</teks>
  <input id="in-nama" placeholder="Nama lengkap" />
  <input id="in-email" placeholder="nama@domain.id" />
  <tombol id="btn-kirim" aksi="proses_daftar">Simpan</tombol>
</kotak>`,
      },
      {
        filename: 'daftar.snul',
        lang: 'css',
        content: `.panel-form { lebar: 420px; padding: 20px; latar: #0f172a; warna: #f8fafc; radius: 10px; }
#btn-kirim { latar: #059669; warna: #ffffff; padding: 10px 14px; radius: 6px; }`,
      },
    ],
  },
  {
    key: 'd5_07_tabel_tugas_otim_snul',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Tabel Daftar Tugas OTIM + SNUL dengan Filter Status',
      en: 'OTIM + SNUL Task Table Component with Active/Done Status Filter',
    },
    prompt: {
      id: 'Buatkan komponen tabel daftar tugas OTIM/SNUL menengah di UNUL yang mendukung filter tampilan "semua", "aktif", dan "selesai".',
      en: 'Build an intermediate OTIM/SNUL task table component in UNUL supporting "semua", "aktif", and "selesai" status filters.',
    },
    intro: {
      id: 'Fungsi `tampil_filter()` menyaring daftar tugas 1-indexed sesuai tab filter yang aktif pada `tugas.otim`.',
      en: '`tampil_filter()` filters 1-indexed tasks cleanly according to the active `tugas.otim` filter tab.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-tabel-tugas',
    unulCode: `datang
untuk array.dinamis
^^ Logika filter komponen tabel tugas OTIM/SNUL

takdir.soft judul = ["Susun skema .imah", "Tulis tes unit", "Rapikan tema SNUL", "Deploy rilis"]
takdir.soft selesai = [1, 0, 1, 0]

ciptakan fungsi tampil_filter(mode) maka
    ketik("--- Filter: " + (mode |> huruf_besar()) + " ---")
    takdir.soft i = 1
    siklus selama i <= panjang(judul) maka
        takdir.soft cocok_f = 0
        jika mode == "semua" maka cocok_f = 1 putus
        jika mode == "selesai" dan selesai[i] == 1 maka cocok_f = 1 putus
        jika mode == "aktif" dan selesai[i] == 0 maka cocok_f = 1 putus
        takdir.soft tanda = jika selesai[i] == 1 maka "[x] " lain "[ ] "
        jika cocok_f == 1 maka ketik(tanda + judul[i]) putus
        i = i + 1
    putus
putus

tampil_filter("aktif")
tampil_filter("selesai")
pergi`,
    extraFiles: [
      {
        filename: 'tugas.otim',
        lang: 'xml',
        content: `<kotak id="panel-tugas" kelas="wadah">
  <baris kelas="toolbar">
    <tombol aksi="filter_semua">Semua</tombol>
    <tombol aksi="filter_aktif">Aktif</tombol>
    <tombol aksi="filter_selesai">Selesai</tombol>
  </baris>
  <daftar id="list-tugas" />
</kotak>`,
      },
    ],
  },
  {
    key: 'd5_08_banner_toast_otim_snul',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Notifikasi Banner/Toast 3 Tingkat (Sukses, Peringatan, Galat) OTIM/SNUL',
      en: '3-Severity Notification Banner/Toast Component (Success, Warn, Error) in OTIM/SNUL',
    },
    prompt: {
      id: 'Buatkan komponen banner notifikasi OTIM + SNUL di UNUL yang memilih kelas gaya dan label berdasarkan tingkat (sukses, peringatan, galat).',
      en: 'Create an OTIM + SNUL notification banner component in UNUL mapping severity levels (sukses, peringatan, galat) to style classes.',
    },
    intro: {
      id: 'Fungsi `buat_toast()` memetakan tingkat pesan ke properti warna SNUL secara konsisten.',
      en: '`buat_toast()` maps severity types to matching SNUL tokens deterministically.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-toast',
    unulCode: `datang
^^ Generator state komponen notifikasi Toast OTIM/SNUL

ciptakan fungsi buat_toast(tingkat, pesan) maka
    takdir.soft t = tingkat |> huruf_kecil()
    jika t == "sukses" maka pulang { "kelas": "toast-sukses", "teks": "[OK] " + pesan } putus
    jika t == "peringatan" maka pulang { "kelas": "toast-warn", "teks": "[!] " + pesan } putus
    pulang { "kelas": "toast-galat", "teks": "[X] " + pesan }
putus

takdir.soft n1 = buat_toast("sukses", "Dataset berhasil diekspor.")
takdir.soft n2 = buat_toast("peringatan", "Koneksi lambat.")
ketik(n1.kelas + " => " + n1.teks)
ketik(n2.kelas + " => " + n2.teks)
pergi`,
    extraFiles: [
      {
        filename: 'toast.snul',
        lang: 'css',
        content: `.toast-sukses { latar: #064e3b; batas: #10b981; warna: #ecfdf5; padding: 10px; }
.toast-warn { latar: #78350f; batas: #f59e0b; warna: #fffbeb; padding: 10px; }
.toast-galat { latar: #7f1d1d; batas: #ef4444; warna: #fef2f2; padding: 10px; }`,
      },
    ],
  },
  {
    key: 'd5_09_modal_konfirmasi_otim',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Modal Konfirmasi Hapus Data OTIM + SNUL',
      en: 'Delete Confirmation Modal Component in OTIM + SNUL',
    },
    prompt: {
      id: 'Buatkan logika dan templat OTIM/SNUL untuk modal konfirmasi penghapusan item agar pengguna harus mengonfirmasi sebelum data dihapus.',
      en: 'Build OTIM/SNUL markup and UNUL state logic for a delete confirmation modal requiring explicit confirmation before removing an item.',
    },
    intro: {
      id: 'State modal (`terbuka`, `target`) mencegah penghapusan tidak sengaja akibat satu klik.',
      en: 'Explicit modal state (`terbuka`, `target`) guards destructive actions against accidental clicks.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-modal',
    unulCode: `datang
^^ State controller modal konfirmasi hapus untuk OTIM/SNUL

takdir.soft modal = { "terbuka": 0, "target": "" }

ciptakan fungsi buka_modal(nama) maka
    modal.terbuka = 1
    modal.target = nama
    ketik("[MODAL] Yakin hapus '" + nama + "'?")
putus

ciptakan fungsi konfirmasi(setuju) maka
    jika modal.terbuka == 0 maka pulang 0 putus
    takdir.soft prefiks = jika setuju == 1 maka "[DIHAPUS] " lain "[BATAL] "
    ketik(prefiks + modal.target)
    modal.terbuka = 0
    modal.target = ""
    pulang setuju
putus

buka_modal("arsip_2025.imah")
konfirmasi(0)
buka_modal("temp_cache.imah")
konfirmasi(1)
pergi`,
    extraFiles: [
      {
        filename: 'modal.otim',
        lang: 'xml',
        content: `<kotak id="modal-hapus" kelas="overlay">
  <kotak kelas="dialog">
    <teks kelas="judul">Konfirmasi Hapus</teks>
    <baris><tombol aksi="batal">Batal</tombol><tombol aksi="hapus_ya">Hapus</tombol></baris>
  </kotak>
</kotak>`,
      },
    ],
  },
  {
    key: 'd5_10_widget_kalkulator_cicilan',
    domain: 'tui_otim_snul',
    title: {
      id: 'Widget Kalkulator Cicilan Flat Ringkas OTIM + SNUL',
      en: 'Compact Flat-Rate Loan Installment Calculator Widget in OTIM + SNUL',
    },
    prompt: {
      id: 'Buatkan widget kalkulator cicilan menengah di UNUL + OTIM/SNUL yang menghitung angsuran per bulan dari pokok pinjaman, bunga tahunan, dan tenor bulan.',
      en: 'Create an intermediate UNUL + OTIM/SNUL loan installment widget computing monthly payments from principal, annual rate, and term.',
    },
    intro: {
      id: 'Validasi `tenor > 0` melindungi perhitungan angsuran dari pembagian nol sebelum hasilnya ditampilkan ke panel.',
      en: 'Guarding `tenor > 0` prevents division-by-zero errors before rendering monthly installment output.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-cicilan',
    unulCode: `datang
^^ Logika widget kalkulator cicilan flat bulanan (OTIM/SNUL)

ciptakan fungsi hitung_cicilan(pokok, bunga_thn, tenor) maka
    jika pokok <= 0  atau  tenor <= 0 maka pulang { "ok": 0, "bulanan": 0, "total": 0 } putus
    takdir.soft total = pokok + bulatkan((pokok * bunga_thn * tenor) / 1200)
    pulang { "ok": 1, "bulanan": bulatkan(total / tenor), "total": total }
putus

takdir.soft h = hitung_cicilan(12000000, 6, 12)
jika h.ok == 1 maka ketik("Angsuran/bln: Rp" + h.bulanan + " | Total: Rp" + h.total) putus
pergi`,
    extraFiles: [
      {
        filename: 'cicilan.otim',
        lang: 'xml',
        content: `<kotak id="widget-cicilan">
  <input id="in-pokok" placeholder="Pokok (Rp)" />
  <input id="in-bunga" placeholder="Bunga %/thn" />
  <input id="in-tenor" placeholder="Tenor (bulan)" />
  <tombol aksi="hitung_cicilan">Hitung</tombol>
</kotak>`,
      },
    ],
  },
  {
    key: 'd5_11_sidebar_tab_otim_snul',
    domain: 'tui_otim_snul',
    title: {
      id: 'Navigasi Tab 3 Panel (Ringkasan, Log, Pengaturan) OTIM + SNUL',
      en: '3-Panel Tab Navigation (Overview, Logs, Settings) in OTIM + SNUL',
    },
    prompt: {
      id: 'Buatkan pengelola perpindahan 3 tab (Ringkasan, Log, Pengaturan) di UNUL lengkap dengan kerangka tata letak tab.otim dan gaya tab.snul.',
      en: 'Build a 3-tab view switcher (Overview, Logs, Settings) in UNUL with accompanying tab.otim layout and tab.snul styles.',
    },
    intro: {
      id: 'Satu variabel `tab_aktif` menjadi sumber kebenaran tunggal untuk menentukan panel mana yang dirender.',
      en: 'A single `tab_aktif` variable acts as the source of truth for active panel rendering.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-tabs',
    unulCode: `datang
untuk array.dinamis
^^ State switcher navigasi 3 tab untuk antarmuka OTIM/SNUL

takdir.soft daftar_tab = ["ringkasan", "log", "pengaturan"]
takdir.soft tab_aktif = "ringkasan"

ciptakan fungsi pindah_tab(tujuan) maka
    takdir.soft t = tujuan |> huruf_kecil()
    takdir.soft i = 1
    siklus selama i <= panjang(daftar_tab) maka
        jika daftar_tab[i] == t maka
            tab_aktif = t
            ketik("[TAB AKTIF] " + (tab_aktif |> huruf_besar()))
            pulang 1
        putus
        i = i + 1
    putus
    ketik("[ABAIKAN] Tab tak dikenal: " + tujuan)
    pulang 0
putus

pindah_tab("log")
pindah_tab("pengaturan")
pergi`,
    extraFiles: [
      {
        filename: 'tab.otim',
        lang: 'xml',
        content: `<baris id="layout-utama">
  <kolom kelas="sidebar">
    <tombol aksi="tab_ringkasan">Ringkasan</tombol>
    <tombol aksi="tab_log">Log</tombol>
    <tombol aksi="tab_pengaturan">Pengaturan</tombol>
  </kolom>
  <kotak id="panel-konten" kelas="konten" />
</baris>`,
      },
      {
        filename: 'tab.snul',
        lang: 'css',
        content: `.sidebar { lebar: 180px; latar: #0b1120; padding: 12px; }
.konten { latar: #111827; padding: 20px; warna: #f1f5f9; }`,
      },
    ],
  },
  {
    key: 'd5_12_viewer_log_filter_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Viewer Log Terminal dengan Filter Level (INFO / WARN / ERROR)',
      en: 'Terminal Log Viewer with Level Filtering (INFO / WARN / ERROR)',
    },
    prompt: {
      id: 'Buatkan viewer log terminal menengah di UNUL yang menyaring baris log berdasarkan tingkat keparahan minimal (INFO, WARN, atau ERROR).',
      en: 'Write an intermediate UNUL terminal log viewer filtering entries by minimum severity level (INFO, WARN, or ERROR).',
    },
    intro: {
      id: 'Memetakan level teks ke bobot angka (`INFO=1`, `WARN=2`, `ERROR=3`) memungkinkan filter ambang batas yang ringkas.',
      en: 'Mapping text levels to numeric weights enables clean minimum-threshold filtering.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-log-viewer',
    unulCode: `datang
untuk array.dinamis
^^ Viewer log TUI dengan filter tingkat keparahan minimal

ciptakan fungsi bobot(lvl) maka
    jika lvl == "ERROR" maka pulang 3 putus
    jika lvl == "WARN" maka pulang 2 putus
    pulang 1
putus

takdir.soft entri = ["INFO|Server aktif", "WARN|Arena 82%", "ERROR|Gagal baca config.imah", "WARN|Latensi >300ms"]
takdir.soft ambang = bobot("WARN")

takdir.soft i = 1
siklus selama i <= panjang(entri) maka
    takdir.soft kol = pecah_teks(entri[i], "|")
    jika bobot(kol[1]) >= ambang maka ketik("[" + kol[1] + "] " + kol[2]) putus
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd5_13_kontak_searchable_otim',
    domain: 'tui_otim_snul',
    title: {
      id: 'Komponen Daftar Kontak Searchable OTIM + SNUL (Pencarian Langsung)',
      en: 'Searchable Contact List Component in OTIM + SNUL (Live Filter)',
    },
    prompt: {
      id: 'Buatkan komponen daftar kontak dengan kotak pencarian langsung (live filter) di UNUL + OTIM/SNUL untuk menyaring nama dan divisi tim.',
      en: 'Build a live-searchable contact list component in UNUL + OTIM/SNUL filtering members by name or department.',
    },
    intro: {
      id: 'Fungsi `saring_kontak()` memeriksa kecocokan pada gabungan nama + divisi secara case-insensitive.',
      en: '`saring_kontak()` performs case-insensitive substring matching across member labels.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-kontak-cari',
    unulCode: `datang
untuk array.dinamis
^^ Pencarian langsung (live filter) daftar kontak OTIM/SNUL

takdir.soft anggota = ["Ayu - Desain", "Budi - Backend", "Dewi - Backend", "Eko - QA"]

ciptakan fungsi saring_kontak(kueri) maka
    takdir.soft q = kueri |> huruf_kecil()
    takdir.soft hasil = []
    takdir.soft i = 1
    siklus selama i <= panjang(anggota) maka
        takdir.soft teks = anggota[i] |> huruf_kecil()
        jika panjang(ganti_teks(teks, q, "")) < panjang(teks) maka tambah_array(hasil, anggota[i]) putus
        i = i + 1
    putus
    pulang hasil
putus

takdir.soft cocok_list = saring_kontak("backend")
ketik("Cocok (" + panjang(cocok_list) + "): " + cocok_list)
pergi`,
    extraFiles: [
      {
        filename: 'kontak.otim',
        lang: 'xml',
        content: `<kotak id="panel-kontak">
  <input id="kotak-cari" placeholder="Cari nama/divisi..." aksi_ubah="saring_kontak" />
  <daftar id="hasil-kontak" />
</kotak>`,
      },
    ],
  },
  {
    key: 'd5_14_dialog_login_otim_snul',
    domain: 'tui_otim_snul',
    title: {
      id: 'Dialog Login Lokal OTIM + SNUL Terhubung hash() & Pesan Galat Inline',
      en: 'Local Login Dialog in OTIM + SNUL Wired to hash() & Inline Errors',
    },
    prompt: {
      id: 'Buatkan komponen dialog login OTIM + SNUL dengan validasi username/password dan verifikasi hash() di UNUL yang mengembalikan pesan galat inline.',
      en: 'Create an OTIM + SNUL login dialog with username/password validation and hash() verification returning inline error messages.',
    },
    intro: {
      id: 'Memisahkan status boolean dan pesan inline menjaga dialog login ramah tanpa menampilkan error mentah.',
      en: 'Returning structured inline errors keeps the login dialog clear and user-friendly.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/otim-login',
    unulCode: `datang
^^ Handler dialog login OTIM/SNUL dengan hash() & pesan inline

takdir.hard GARAM = "UI_LOGIN_2026"
takdir.hard HASH_ADMIN = hash("masuk1234" + GARAM)

ciptakan fungsi cek_login_ui(user, pass) maka
    jika panjang(user) == 0  atau  panjang(pass) == 0 maka
        pulang { "masuk": 0, "galat": "Username & sandi wajib diisi." }
    putus
    jika user == "admin"  dan  hash(pass + GARAM) == HASH_ADMIN maka
        pulang { "masuk": 1, "galat": "" }
    putus
    pulang { "masuk": 0, "galat": "Akun atau sandi keliru." }
putus

takdir.soft u1 = cek_login_ui("admin", "")
takdir.soft u2 = cek_login_ui("admin", "masuk1234")
ketik("Uji1=" + u1.masuk + " (" + u1.galat + ") | Uji2=" + u2.masuk)
pergi`,
    extraFiles: [
      {
        filename: 'login.otim',
        lang: 'xml',
        content: `<kotak id="dialog-login">
  <input id="in-user" placeholder="Username" />
  <input id="in-pass" tipe="sandi" placeholder="Kata sandi" />
  <teks id="err-inline"></teks>
  <tombol aksi="cek_login_ui">Masuk</tombol>
</kotak>`,
      },
    ],
  },
  {
    key: 'd5_15_kanban_mini_tui',
    domain: 'tui_otim_snul',
    title: {
      id: 'Papan Kanban 3 Kolom Mini (Antre, Proses, Selesai) Tampilan TUI',
      en: 'Mini 3-Column Kanban Board (Todo, Doing, Done) in Terminal UI',
    },
    prompt: {
      id: 'Buatkan tampilan papan Kanban 3 kolom ringkas di terminal memakai UNUL untuk memetakan kartu tugas pada kolom Antre, Proses, dan Selesai.',
      en: 'Render a compact 3-column Kanban board in the terminal using UNUL displaying Todo, Doing, and Done cards.',
    },
    intro: {
      id: 'Menghitung tinggi kolom maksimum memastikan ketiga kolom Kanban tercetak simetris berdampingan.',
      en: 'Computing max column height renders all three Kanban columns symmetrically side-by-side.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-kanban',
    unulCode: `datang
untuk array.dinamis
^^ Papan Kanban TUI 3 kolom ringkas

ciptakan fungsi sel_k(daftar, idx, lebar) maka
    takdir.soft t = jika idx <= panjang(daftar) maka ("- " + daftar[idx]) lain ""
    siklus selama panjang(t) < lebar maka t = t + " " putus
    pulang t
putus

takdir.soft antre = ["Uji CLI", "Docs V9"]
takdir.soft proses = ["Build Chunk", "Audit Enki", "Cek ZIP"]
takdir.soft selesai = ["Fix Dark Mode"]

takdir.soft maks = panjang(antre)
jika panjang(proses) > maks maka maks = panjang(proses) putus
jika panjang(selesai) > maks maka maks = panjang(selesai) putus

ketik("+---------------+---------------+---------------+")
ketik("| ANTRE         | PROSES        | SELESAI       |")
ketik("+---------------+---------------+---------------+")
takdir.soft r = 1
siklus selama r <= maks maka
    ketik("| " + sel_k(antre, r, 13) + " | " + sel_k(proses, r, 13) + " | " + sel_k(selesai, r, 13) + " |")
    r = r + 1
putus
ketik("+---------------+---------------+---------------+")
pergi`,
  },
  {
    key: 'd5_16_dasbor_jadwal_layar_kursor',
    domain: 'tui_otim_snul',
    title: {
      id: 'Dasbor Jadwal Harian TUI Ringkas Memakai layar_bersih() & layar_kursor()',
      en: 'Compact Daily Schedule TUI Dashboard Using layar_bersih() & layar_kursor()',
    },
    prompt: {
      id: 'Buatkan dasbor jadwal harian TUI ringkas di UNUL yang memposisikan header dan daftar agenda menggunakan layar_bersih() dan layar_kursor().',
      en: 'Build a compact UNUL TUI daily schedule dashboard positioning the header and agenda rows via layar_bersih() and layar_kursor().',
    },
    intro: {
      id: 'Penempatan koordinat eksplisit dengan `layar_kursor(x, y)` memberi kendali tata letak terminal yang presisi.',
      en: 'Explicit coordinate placement with `layar_kursor(x, y)` gives crisp terminal layout control.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/tui-layar-kursor',
    unulCode: `datang
untuk array.dinamis
^^ Dasbor jadwal harian TUI memanfaatkan layar_bersih() & layar_kursor()

takdir.soft jam = ["09:00", "11:00", "14:00", "16:30"]
takdir.soft agenda = ["Standup Enki", "Review V9", "Uji HTTP", "Rilis v2.4"]

layar_bersih()
layar_kursor(2, 1)
ketik("=== DASBOR AGENDA HARIAN UNUL ===")
takdir.soft i = 1
siklus selama i <= panjang(jam) maka
    layar_kursor(2, 2 + i)
    ketik("[" + jam[i] + "] " + agenda[i])
    i = i + 1
putus
layar_kursor(2, 8)
ketik("Total agenda: " + panjang(jam) + " sesi.")
pergi`,
  },
];

export const DEEP_STATIC_V9_CODEGEN_PART_B: DatasetEntry[] = compileV9CodeGenArchetypes(
  ARCHETYPES_PART_B,
  97
);
