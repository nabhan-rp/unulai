import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

export type V9Lang = 'id' | 'en';
export type V9DomainKey =
  | 'algoritma'
  | 'cli_unll_imah'
  | 'http_auth_kripto'
  | 'refactoring'
  | 'tui_otim_snul';

export interface V9CodeGenArchetype {
  key: string;
  domain: V9DomainKey;
  title: Record<V9Lang, string>;
  prompt: Record<V9Lang, string>;
  intro: Record<V9Lang, string>;
  sourceRef: string;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

export const V9_DOMAIN_LABELS: Record<V9DomainKey, Record<V9Lang, string>> = {
  algoritma: {
    id: 'Menengah · Algoritma & Teks',
    en: 'Intermediate · Algorithms & Text',
  },
  cli_unll_imah: {
    id: 'Menengah · CLI, .unll & .imah',
    en: 'Intermediate · CLI, .unll & .imah',
  },
  http_auth_kripto: {
    id: 'Menengah · HTTP, Auth & Kripto',
    en: 'Intermediate · HTTP, Auth & Crypto',
  },
  refactoring: {
    id: 'Menengah · Refactoring & Pola Bersih',
    en: 'Intermediate · Refactoring & Clean Patterns',
  },
  tui_otim_snul: {
    id: 'Menengah · Komponen TUI & OTIM/SNUL',
    en: 'Intermediate · TUI & OTIM/SNUL Components',
  },
};

const V9_CODEGEN_EN_MAP: Array<[string, string]> = [
  ['Gagal memuat catatan: ', 'Failed to load notes: '],
  [' tidak ditemukan.', ' not found.'],
  ['Tersimpan (', 'Saved ('],
  ['Digabungkan: ', 'Merged: '],
  [' berkas.', ' files.'],
  ['Gagal membagi tagihan: ', 'Failed to split bill: '],
  ['Progres tersimpan di pomodoro.imah.', 'Progress saved to pomodoro.imah.'],
  ['Byte diterima: ', 'Bytes received: '],
  ['[GAGAL] Periksa kembali isian formulir Anda.', '[FAILED] Please review your form inputs.'],
  ['[GAGAL] ', '[FAILED] '],
  ['[GAGAL ', '[FAILED '],
  ["[SUKSES] Akun '", "[SUCCESS] Account '"],
  ["' tersimpan aman.", "' saved securely."],
  ['Masukkan sandi baru: ', 'Enter new password: '],
  ['[TERSEGEL] ', '[SEALED] '],
  ['[GALAT] Hasil dekripsi tidak cocok.', '[ERROR] Decrypted result does not match.'],
  ['[PERINGATAN] Opsi tidak valid: ', '[WARNING] Invalid option: '],
  [
    '| PENGGUNA AKTIF   |  | TRANSAKSI HARI   |  | LATENSI P95      |',
    '| ACTIVE USERS     |  | DAILY ORDERS     |  | P95 LATENCY      |',
  ],
];

function localizeV9CodeGenEn(code: string): string {
  let out = code;
  for (const [idStr, enStr] of V9_CODEGEN_EN_MAP) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(enStr);
    }
  }
  return out;
}

export function compileV9CodeGenArchetypes(
  archetypes: V9CodeGenArchetype[],
  startSeq: number
): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  const langs: V9Lang[] = ['id', 'en'];
  let seq = startSeq;

  for (const arch of archetypes) {
    for (const lang of langs) {
      const id = `static-v9-cg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;

      const label = V9_DOMAIN_LABELS[arch.domain][lang];
      const title = `[${label}] ${arch.title[lang]}`;
      const rawCode = arch.unulCode.trim();
      const localizedCode = lang === 'en' ? localizeV9CodeGenEn(rawCode) : rawCode;

      entries.push(
        makeV5Entry({
          id,
          category: 'code_gen',
          lang,
          title,
          userPrompt: arch.prompt[lang],
          intro: arch.intro[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizedCode,
          sourceRef: arch.sourceRef,
          summary: `V9 Menengah CodeGen (${arch.domain}) terverifikasi Enki C [${lang.toUpperCase()}].`,
        })
      );
    }
  }

  return entries;
}

const ARCHETYPES_PART_A: V9CodeGenArchetype[] = [
  // ==========================================================================
  // DOMAIN 1: ALGORITMA 1-INDEXED, STRUKTUR DATA & OLAH TEKS/CSV (16 archetypes)
  // ==========================================================================
  {
    key: 'd1_01_selection_sort',
    domain: 'algoritma',
    title: {
      id: 'Selection Sort Array 1-Indexed pada Daftar Nilai Ujian',
      en: '1-Indexed Selection Sort on an Exam Score Array',
    },
    prompt: {
      id: 'Buatkan program UNUL tingkat menengah untuk mengurutkan array nilai ujian dari kecil ke besar memakai algoritma selection sort 1-indexed.',
      en: 'Write an intermediate UNUL program that sorts an array of exam scores in ascending order using 1-indexed selection sort.',
    },
    intro: {
      id: 'Selection sort di UNUL memanfaatkan indeks mulai `1` hingga `panjang(daftar)` serta `untuk array.dinamis` agar alokasi `ko()` valid di Enki.',
      en: 'Selection sort in UNUL iterates from index `1` to `panjang(daftar)` and declares `untuk array.dinamis` for dynamic `ko()` arrays.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/algoritma-sorting',
    unulCode: `datang
untuk array.dinamis
^^ Selection Sort 1-Indexed untuk mengurutkan nilai ujian menaik

ciptakan fungsi urutkan_menaik(data) maka
    takdir.soft n = panjang(data)
    takdir.soft i = 1
    siklus selama i < n maka
        takdir.soft idx_min = i
        takdir.soft j = i + 1
        siklus selama j <= n maka
            jika data[j] < data[idx_min] maka
                idx_min = j
            putus
            j = j + 1
        putus
        jika idx_min != i maka
            takdir.soft sementara = data[i]
            data[i] = data[idx_min]
            data[idx_min] = sementara
        putus
        i = i + 1
    putus
    pulang data
putus

takdir.soft nilai = [78, 92, 64, 85, 71, 99, 58]
takdir.soft hasil = urutkan_menaik(nilai)
ketik("Hasil urut: " + hasil)
ketik("Terendah: " + hasil[1] + " | Tertinggi: " + hasil[panjang(hasil)])
pergi`,
  },
  {
    key: 'd1_02_binary_search',
    domain: 'algoritma',
    title: {
      id: 'Binary Search 1-Indexed pada Katalog Harga Terurut',
      en: '1-Indexed Binary Search on a Sorted Price Catalog',
    },
    prompt: {
      id: 'Tulis fungsi pencarian biner (binary search) 1-indexed di UNUL untuk menemukan posisi harga barang pada array terurut.',
      en: 'Implement a 1-indexed binary search function in UNUL to locate a target price inside a sorted catalog array.',
    },
    intro: {
      id: 'Batas bawah `kiri` dimulai dari `1` dan batas atas `kanan` dari `panjang(katalog)`, dengan pembulatan indeks tengah memakai `bulatkan()`.',
      en: 'The lower bound starts at `1` and upper bound at `panjang(katalog)`, computing the midpoint safely with `bulatkan()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/binary-search',
    unulCode: `datang
untuk array.dinamis
^^ Binary Search 1-Indexed pada daftar harga terurut

ciptakan fungsi cari_biner(daftar, target) maka
    takdir.soft kiri = 1
    takdir.soft kanan = panjang(daftar)
    siklus selama kiri <= kanan maka
        takdir.soft tengah = bulatkan((kiri + kanan) / 2)
        jika daftar[tengah] == target maka
            pulang tengah
        lain jika daftar[tengah] < target maka
            kiri = tengah + 1
        lain maka
            kanan = tengah - 1
        putus
    putus
    pulang -1
putus

takdir.soft katalog = [5000, 12000, 18500, 25000, 42000, 75000, 99000]
takdir.soft posisi = cari_biner(katalog, 42000)
jika posisi > 0 maka
    ketik("Harga ditemukan di indeks #" + posisi)
lain maka
    ketik("Harga tidak tersedia di katalog.")
putus
pergi`,
  },
  {
    key: 'd1_03_deduplikasi_array',
    domain: 'algoritma',
    title: {
      id: 'Deduplikasi Tag Artikel dengan Fungsi Pengecek Keanggotaan',
      en: 'Deduplicating Article Tags Using a Membership Helper',
    },
    prompt: {
      id: 'Buatkan program UNUL menengah yang menghapus elemen duplikat dari daftar tag artikel sambil mempertahankan urutan kemunculan pertama.',
      en: 'Build an intermediate UNUL script that removes duplicate strings from an article tag list while preserving first-seen order.',
    },
    intro: {
      id: 'Array hasil `unik` dideklarasikan lokal di dalam fungsi lalu dikembalikan melalui `pulang` agar aman dari bug scope global `tambah_array()`.',
      en: 'The result array `unik` is allocated inside the function and returned via `pulang`, avoiding outer-scope `tambah_array()` issues.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/deduplikasi',
    unulCode: `datang
untuk array.dinamis
^^ Menghapus tag duplikat sambil menjaga urutan awal

ciptakan fungsi sudah_ada(daftar, item) maka
    takdir.soft i = 1
    siklus selama i <= panjang(daftar) maka
        jika daftar[i] == item maka pulang 1 putus
        i = i + 1
    putus
    pulang 0
putus

ciptakan fungsi saring_unik(sumber) maka
    takdir.soft unik = []
    takdir.soft i = 1
    siklus selama i <= panjang(sumber) maka
        takdir.soft kata = sumber[i] |> huruf_kecil()
        jika sudah_ada(unik, kata) == 0 maka
            tambah_array(unik, kata)
        putus
        i = i + 1
    putus
    pulang unik
putus

takdir.soft tag_mentah = ["UNUL", "cli", "Enki", "unul", "TUI", "CLI", "imah"]
takdir.soft tag_bersih = saring_unik(tag_mentah)
ketik("Unik (" + panjang(tag_bersih) + "): " + tag_bersih)
pergi`,
  },
  {
    key: 'd1_04_frekuensi_kata_pipa',
    domain: 'algoritma',
    title: {
      id: 'Normalisasi Kalimat Berantai Pipa |> dan Hitung Frekuensi Kata Kunci',
      en: 'Chained Pipe |> Text Normalization and Keyword Frequency Counter',
    },
    prompt: {
      id: 'Tulis program UNUL menengah yang menormalkan teks paragraf menggunakan operator pipa |> lalu menghitung kemunculan kata kunci tertentu.',
      en: 'Write an intermediate UNUL program that normalizes paragraph text via chained |> pipes and counts occurrences of target keywords.',
    },
    intro: {
      id: 'Operator pipa `|>` merapikan tanda baca dan kapitalisasi sebelum `pecah_teks()` memecah kalimat menjadi token 1-indexed.',
      en: 'Chained `|>` pipes strip punctuation and lowercase text before `pecah_teks()` splits it into 1-indexed tokens.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/pipa-frekuensi',
    unulCode: `datang
untuk array.dinamis
^^ Normalisasi teks berantai (|>) dan penghitung frekuensi kata

ciptakan fungsi hitung_kemunculan(daftar_kata, target) maka
    takdir.soft total = 0
    takdir.soft i = 1
    siklus selama i <= panjang(daftar_kata) maka
        jika daftar_kata[i] == target maka total = total + 1 putus
        i = i + 1
    putus
    pulang total
putus

takdir.soft paragraf = "UNUL cepat, UNUL ringan! Mesin Enki membantu developer menulis skrip UNUL."
takdir.soft bersih = paragraf |> huruf_kecil() |> ganti_teks(",", "") |> ganti_teks("!", "") |> ganti_teks(".", "")
takdir.soft kata_kata = pecah_teks(bersih, " ")

takdir.soft kunci = ["unul", "enki", "skrip"]
takdir.soft idx = 1
siklus selama idx <= panjang(kunci) maka
    ketik("Kata '" + kunci[idx] + "': " + hitung_kemunculan(kata_kata, kunci[idx]) + "x")
    idx = idx + 1
putus
pergi`,
  },
  {
    key: 'd1_05_parser_csv_penjualan',
    domain: 'algoritma',
    title: {
      id: 'Parser CSV Penjualan Harian dan Agregasi Omzet per Kategori',
      en: 'Daily Sales CSV Parser and Per-Category Revenue Aggregation',
    },
    prompt: {
      id: 'Buatkan skrip UNUL menengah untuk mengurai baris transaksi berformat CSV ("produk;kategori;qty;harga") dan menghitung subtotal per kategori.',
      en: 'Create an intermediate UNUL script that parses semicolon-delimited CSV sales lines ("product;category;qty;price") and totals revenue per category.',
    },
    intro: {
      id: 'Setiap kolom diurai dengan `pecah_teks(baris, ";")` dan angka dikonversi memakai `ke_angka()` di dalam perisai `coba/tabu`.',
      en: 'Each record is split via `pecah_teks(baris, ";")` with numeric conversion protected by `coba/tabu` and `ke_angka()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/parser-csv',
    unulCode: `datang
untuk array.dinamis
^^ Parser CSV transaksi dan agregasi omzet per kategori

takdir.soft baris_csv = ["Kopi Arabika;Minuman;3;28000", "Roti Sourdough;Makanan;2;35000", "Teh Matcha;Minuman;4;22000", "Croissant Mentega;Makanan;5;18000"]

takdir.soft total_minuman = 0
takdir.soft total_makanan = 0
takdir.soft i = 1
siklus selama i <= panjang(baris_csv) maka
    takdir.soft kol = pecah_teks(baris_csv[i], ";")
    jika panjang(kol) == 4 maka
        coba
            takdir.soft sub = ke_angka(kol[3]) * ke_angka(kol[4])
            jika kol[2] == "Minuman" maka
                total_minuman = total_minuman + sub
            lain maka
                total_makanan = total_makanan + sub
            putus
            ketik("- " + kol[1] + " = Rp" + sub)
        tabu melanggar galat maka
            ketik("Baris #" + i + " dilewati: " + galat)
        pasrah
    putus
    i = i + 1
putus

ketik("Minuman: Rp" + total_minuman + " | Makanan: Rp" + total_makanan)
ketik("Total Omzet: Rp" + (total_minuman + total_makanan))
pergi`,
  },
  {
    key: 'd1_06_validasi_regex_cocok',
    domain: 'algoritma',
    title: {
      id: 'Validator Email, Kode Pos, dan Nomor SKU Menggunakan Regex cocok()',
      en: 'Validating Email, Postal Code, and SKU Format with Regex cocok()',
    },
    prompt: {
      id: 'Buatkan fungsi validator terstruktur di UNUL memakai cocok() untuk memeriksa format email, kode pos 5 digit, dan kode SKU gudang.',
      en: 'Write structured UNUL validator helpers using cocok() to verify email addresses, 5-digit postal codes, and warehouse SKU codes.',
    },
    intro: {
      id: 'Pola regex disimpan sebagai konstanta `takdir.hard` agar mudah diaudit ulang dan diuji pada banyak sampel data.',
      en: 'Regex patterns are declared as `takdir.hard` constants so validation rules remain centralized and reusable.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/regex-validator',
    unulCode: `datang
^^ Validator pola string memakai fungsi bawaan cocok()

takdir.hard POLA_EMAIL = "^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z][a-zA-Z]+$"
takdir.hard POLA_KODEPOS = "^[0-9][0-9][0-9][0-9][0-9]$"
takdir.hard POLA_SKU = "^SKU-[A-Z][A-Z][A-Z]-[0-9][0-9][0-9][0-9]$"

ciptakan fungsi lapor_cek(label, nilai, pola) maka
    jika cocok(nilai, pola) == 1 maka
        ketik("[VALID] " + label + " -> " + nilai)
        pulang 1
    lain maka
        ketik("[TOLAK] " + label + " -> " + nilai)
        pulang 0
    putus
putus

takdir.soft valid = 0
jika lapor_cek("Email", "tim.dev@unul.id", POLA_EMAIL) == 1 maka valid = valid + 1 putus
jika lapor_cek("KodePos", "40132", POLA_KODEPOS) == 1 maka valid = valid + 1 putus
jika lapor_cek("SKU-1", "SKU-KBD-2048", POLA_SKU) == 1 maka valid = valid + 1 putus
jika lapor_cek("SKU-2", "sku-99", POLA_SKU) == 1 maka valid = valid + 1 putus
ketik("Ringkasan: " + valid + "/4 lolos.")
pergi`,
  },
  {
    key: 'd1_07_statistik_deskriptif',
    domain: 'algoritma',
    title: {
      id: 'Kalkulator Statistik Deskriptif (Min, Max, Rata-rata, Rentang, KKM)',
      en: 'Descriptive Statistics Calculator (Min, Max, Mean, Range, Pass Rate)',
    },
    prompt: {
      id: 'Tulis skrip UNUL menengah yang menghitung nilai minimum, maksimum, rata-rata, rentang, dan persentase kelulusan dari array skor.',
      en: 'Write an intermediate UNUL program computing min, max, mean, range, and pass percentage from a score array.',
    },
    intro: {
      id: 'Inisialisasi `terkecil` dan `terbesar` memakai elemen pertama `skor[1]` menghindari angka ajaib serta cocok untuk nilai positif maupun negatif.',
      en: 'Initializing `terkecil` and `terbesar` from `skor[1]` avoids magic sentinel numbers and handles any numeric range.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/statistik-array',
    unulCode: `datang
untuk array.dinamis
^^ Statistik deskriptif pada kumpulan skor ujian

takdir.hard KKM = 75
takdir.soft skor = [82, 68, 91, 75, 88, 60, 95, 79]
takdir.soft n = panjang(skor)

takdir.soft terkecil = skor[1]
takdir.soft terbesar = skor[1]
takdir.soft jumlah = 0
takdir.soft lulus = 0

takdir.soft i = 1
siklus selama i <= n maka
    takdir.soft s = skor[i]
    jumlah = jumlah + s
    jika s < terkecil maka terkecil = s putus
    jika s > terbesar maka terbesar = s putus
    jika s >= KKM maka lulus = lulus + 1 putus
    i = i + 1
putus

ketik("Min/Max  : " + terkecil + " / " + terbesar + " (Rentang: " + (terbesar - terkecil) + ")")
ketik("Rata-rata: " + bulatkan(jumlah / n))
ketik("Lulus KKM: " + lulus + "/" + n + " (" + bulatkan((lulus * 100) / n) + "%)")
pergi`,
  },
  {
    key: 'd1_08_filter_pencarian_produk',
    domain: 'algoritma',
    title: {
      id: 'Filter Pencarian Produk Case-Insensitive & Rentang Harga',
      en: 'Case-Insensitive Product Search Filter with Max Price Bound',
    },
    prompt: {
      id: 'Buatkan program UNUL menengah yang menyaring daftar produk berdasarkan kata kunci nama (tidak peka huruf besar/kecil) dan batas harga maksimal.',
      en: 'Build an intermediate UNUL filter that matches products by case-insensitive keyword and maximum price budget.',
    },
    intro: {
      id: 'Pencocokan substring dilakukan secara portabel dengan membandingkan panjang hasil `ganti_teks()` terhadap panjang teks asli.',
      en: 'Portable substring matching checks whether `ganti_teks()` shortened the lowercased product title.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/filter-produk',
    unulCode: `datang
untuk array.dinamis
^^ Filter katalog produk berdasarkan kata kunci dan batas harga

ciptakan fungsi mengandung(teks, potongan) maka
    takdir.soft a = teks |> huruf_kecil()
    takdir.soft b = potongan |> huruf_kecil()
    jika panjang(ganti_teks(a, b, "")) < panjang(a) maka pulang 1 putus
    pulang 0
putus

takdir.soft nama = ["Keyboard Mekanikal Mini", "Mouse Wireless", "Keyboard Full RGB", "Keyboard Slim"]
takdir.soft harga = [450000, 180000, 720000, 390000]

takdir.hard BATAS = 500000
takdir.soft ketemu = 0
takdir.soft i = 1
siklus selama i <= panjang(nama) maka
    jika cocok(nama[i], "keyboard")  dan  harga[i] <= BATAS maka
        ketemu = ketemu + 1
        ketik(ketemu + ". " + nama[i] + " — Rp" + harga[i])
    putus
    i = i + 1
putus
ketik("Total cocok: " + ketemu + " produk")
pergi`,
  },
  {
    key: 'd1_09_stack_riwayat_undo',
    domain: 'algoritma',
    title: {
      id: 'Simulasi Stack LIFO (Push, Peek, Pop) untuk Riwayat Undo Editor',
      en: 'LIFO Stack Simulation (Push, Peek, Pop) for Editor Undo History',
    },
    prompt: {
      id: 'Implementasikan struktur data stack LIFO sederhana di UNUL untuk mencatat aksi editor teks dan menjalankan operasi undo.',
      en: 'Implement a clean LIFO stack in UNUL to record text-editor actions and execute undo operations.',
    },
    intro: {
      id: 'Pointer puncak `atas` bergerak dari `0` (kosong) hingga `takdir.hard KAPASITAS`, memakai slot 1-indexed yang jelas.',
      en: 'The top pointer `atas` moves from `0` (empty) up to `takdir.hard KAPASITAS`, keeping 1-indexed slots clear.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/stack-lifo',
    unulCode: `datang
untuk array.dinamis
^^ Stack LIFO untuk riwayat Undo editor

takdir.hard KAPASITAS = 5
takdir.soft tumpukan = ["", "", "", "", ""]
takdir.soft atas = 0

takdir.soft aksi = ["Tulis Judul", "Tambah Paragraf", "Sisip Gambar", "Hapus Spasi"]
takdir.soft i = 1
siklus selama i <= panjang(aksi) maka
    jika atas < KAPASITAS maka
        atas = atas + 1
        tumpukan[atas] = aksi[i]
        ketik("[PUSH #" + atas + "] " + aksi[i])
    putus
    i = i + 1
putus

ketik("PEEK teratas: " + tumpukan[atas])
takdir.soft langkah = 1
siklus selama langkah <= 2  dan  atas > 0 maka
    ketik("[UNDO] " + tumpukan[atas])
    tumpukan[atas] = ""
    atas = atas - 1
    langkah = langkah + 1
putus
ketik("Sisa teratas: " + tumpukan[atas])
pergi`,
  },
  {
    key: 'd1_10_antrean_fifo_loket',
    domain: 'algoritma',
    title: {
      id: 'Antrean FIFO Loket Pelayanan dengan Estimasi Waktu Tunggu',
      en: 'FIFO Service Counter Queue with Estimated Wait Time',
    },
    prompt: {
      id: 'Buatkan simulasi antrean FIFO (First-In First-Out) di UNUL untuk melayani pelanggan loket dan menghitung sisa antrean serta estimasi tunggu.',
      en: 'Build a FIFO (First-In First-Out) service queue simulation in UNUL that dequeues customers and estimates remaining wait times.',
    },
    intro: {
      id: 'Pointer `kepala` dan `ekor` melacak antrean dalam waktu konstan O(1) tanpa menggeser seluruh elemen array.',
      en: 'Head (`kepala`) and tail (`ekor`) pointers track queue progress in O(1) without shifting elements.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/antrean-fifo',
    unulCode: `datang
untuk array.dinamis
^^ Antrean FIFO loket pelayanan dengan pointer kepala & ekor

takdir.hard MENIT_LAYANAN = 4
takdir.soft antrean = ["A01-Rina", "A02-Budi", "A03-Sari", "A04-Dewa", "A05-Lina"]
takdir.soft kepala = 1
takdir.soft ekor = panjang(antrean)

takdir.soft k = 1
siklus selama k <= 3  dan  kepala <= ekor maka
    ketik("[LOKET] Melayani " + antrean[kepala])
    kepala = kepala + 1
    k = k + 1
putus

takdir.soft urut = 1
takdir.soft idx = kepala
siklus selama idx <= ekor maka
    ketik("Menunggu #" + urut + ": " + antrean[idx] + " (~" + (urut * MENIT_LAYANAN) + " mnt)")
    urut = urut + 1
    idx = idx + 1
putus
pergi`,
  },
  {
    key: 'd1_11_konverter_unit_kurs',
    domain: 'algoritma',
    title: {
      id: 'Konverter Suhu, Jarak, dan Kurs Mata Uang Berbasis Fungsi Modular',
      en: 'Modular Temperature, Distance, and Currency Unit Converter',
    },
    prompt: {
      id: 'Tulis program UNUL menengah dengan fungsi terpisah untuk konversi suhu Celsius ke Fahrenheit/Kelvin, km ke mil, dan IDR ke USD/JPY.',
      en: 'Write an intermediate UNUL converter with dedicated functions for Celsius-to-Fahrenheit/Kelvin, km-to-miles, and IDR-to-USD/JPY.',
    },
    intro: {
      id: 'Pemisahan setiap rumus ke fungsi murni memudahkan pengujian mandiri dan penggunaan kembali di modul `.unll`.',
      en: 'Isolating each formula into a pure function makes unit testing and `.unll` extraction clean.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/konverter-unit',
    unulCode: `datang
^^ Konverter satuan suhu, jarak, dan mata uang

takdir.hard KURS_USD = 16000
takdir.hard KURS_JPY = 105

ciptakan fungsi c_ke_f(c) maka pulang (c * 9 / 5) + 32 putus
ciptakan fungsi c_ke_k(c) maka pulang c + 273.15 putus
ciptakan fungsi km_ke_mil(km) maka pulang bulatkan(km * 62.137) / 100 putus
ciptakan fungsi tukar_idr(nominal, kurs) maka pulang bulatkan((nominal * 100) / kurs) / 100 putus

ketik("30C = " + c_ke_f(30) + "F / " + c_ke_k(30) + "K")
ketik("42 km = " + km_ke_mil(42) + " mil")
ketik("Rp3200000 = USD " + tukar_idr(3200000, KURS_USD) + " | JPY " + tukar_idr(3200000, KURS_JPY))
pergi`,
  },
  {
    key: 'd1_12_pengurai_log_akses',
    domain: 'algoritma',
    title: {
      id: 'Analyzer Log Akses HTTP (Rekap Status 2xx, 4xx, 5xx & Endpoint Lambat)',
      en: 'HTTP Access Log Analyzer (2xx/4xx/5xx Breakdown & Slow Endpoints)',
    },
    prompt: {
      id: 'Buatkan analyzer log akses server menengah di UNUL yang mengurai format "METHOD|PATH|STATUS|LATENCY_MS" dan menandai endpoint lambat (>250ms).',
      en: 'Create an intermediate UNUL HTTP log analyzer parsing "METHOD|PATH|STATUS|LATENCY_MS" rows and flagging slow endpoints (>250ms).',
    },
    intro: {
      id: 'Pemisah `|` dipecah lewat `pecah_teks()` lalu diklasifikasikan berdasarkan rentang kode status HTTP serta ambang latensi `takdir.hard`.',
      en: 'Pipe-delimited entries are parsed with `pecah_teks()` and grouped by HTTP status class plus latency threshold.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/analyzer-log',
    unulCode: `datang
untuk array.dinamis
^^ Analyzer log akses HTTP dan detektor latensi tinggi

takdir.hard AMBANG_MS = 250
takdir.soft log = ["GET|/api/produk|200|48", "POST|/api/pesanan|201|310", "GET|/api/profil|404|22", "GET|/api/laporan|500|640"]

takdir.soft s2 = 0
takdir.soft s4 = 0
takdir.soft s5 = 0
takdir.soft i = 1
siklus selama i <= panjang(log) maka
    takdir.soft b = pecah_teks(log[i], "|")
    takdir.soft st = ke_angka(b[3])
    takdir.soft ms = ke_angka(b[4])
    jika st >= 500 maka
        s5 = s5 + 1
    lain jika st >= 400 maka
        s4 = s4 + 1
    lain maka
        s2 = s2 + 1
    putus
    jika ms > AMBANG_MS maka ketik("[LAMBAT] " + b[1] + " " + b[2] + " (" + ms + "ms)") putus
    i = i + 1
putus

ketik("Rekap -> 2xx:" + s2 + " | 4xx:" + s4 + " | 5xx:" + s5)
pergi`,
  },
  {
    key: 'd1_13_generator_slug_url',
    domain: 'algoritma',
    title: {
      id: 'Generator Slug URL SEO-Friendly Memakai Pipa Aliran Berantai |>',
      en: 'SEO-Friendly URL Slug Generator Using Chained |> Pipes',
    },
    prompt: {
      id: 'Tulis fungsi generator slug URL di UNUL yang membersihkan simbol, mengubah ke huruf kecil, dan menyambung kata dengan tanda hubung memakai pipa |>.',
      en: 'Write an UNUL URL slug generator stripping punctuation, lowercasing titles, and joining words with hyphens via chained |> pipes.',
    },
    intro: {
      id: 'Alur `|>` membuat transformasi 6 tahap tetap mudah dibaca dari kiri ke kanan tanpa variabel sementara berlapis.',
      en: 'Chaining `|>` keeps multi-stage string normalization readable left-to-right.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/slug-generator',
    unulCode: `datang
untuk array.dinamis
^^ Generator slug URL ramah SEO menggunakan pipa aliran (|>)

ciptakan fungsi buat_slug(judul) maka
    pulang judul
        |> huruf_kecil()
        |> ganti_teks(":", "")
        |> ganti_teks("!", "")
        |> ganti_teks("?", "")
        |> ganti_teks(",", "")
        |> ganti_teks(" ", "-")
putus

takdir.soft judul = ["Panduan Cepat: Belajar UNUL!", "Kenapa Array UNUL Mulai Indeks 1?", "Tips Memori, Pipa, dan Modul"]

takdir.soft i = 1
siklus selama i <= panjang(judul) maka
    ketik("/artikel/" + buat_slug(judul[i]))
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd1_14_diskon_pajak_progresif',
    domain: 'algoritma',
    title: {
      id: 'Kalkulator Diskon Bertingkat, Kode Kupon, dan PPN Transaksi',
      en: 'Tiered Discount, Promo Coupon, and VAT Checkout Calculator',
    },
    prompt: {
      id: 'Buatkan kalkulator checkout menengah di UNUL yang menghitung diskon berjenjang berdasarkan nominal belanja, potongan kupon, dan PPN 11%.',
      en: 'Create an intermediate UNUL checkout calculator applying tiered spend discounts, promo coupons, and 11% VAT.',
    },
    intro: {
      id: 'Aturan tarif disimpan sebagai `takdir.hard` dan tahapan potongan dihitung berurutan agar rincian struk transparan.',
      en: 'Tax and tier rules use `takdir.hard`, computing every checkout line transparently.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/kalkulator-checkout',
    unulCode: `datang
^^ Kalkulator diskon bertingkat, kupon promo, dan PPN 11%

takdir.hard TARIF_PPN = 11

ciptakan fungsi persen_diskon(subtotal) maka
    jika subtotal >= 1000000 maka
        pulang 15
    lain jika subtotal >= 500000 maka
        pulang 10
    lain jika subtotal >= 250000 maka
        pulang 5
    lain maka
        pulang 0
    putus
putus

ciptakan fungsi hitung_struk(subtotal, kupon) maka
    takdir.soft pot_tier = bulatkan((subtotal * persen_diskon(subtotal)) / 100)
    takdir.soft pot_kupon = jika (kupon |> huruf_besar()) == "UNULHEMAT" maka 25000 lain 0
    takdir.soft dasar = subtotal - pot_tier - pot_kupon
    jika dasar < 0 maka dasar = 0 putus
    takdir.soft ppn = bulatkan((dasar * TARIF_PPN) / 100)
    takdir.soft total = dasar + ppn
    ketik("Subtotal Rp" + subtotal + " | Diskon Rp" + (pot_tier + pot_kupon) + " | PPN Rp" + ppn + " => Total Rp" + total)
    pulang total
putus

hitung_struk(680000, "unulhemat")
pergi`,
  },
  {
    key: 'd1_15_matriks_jadwal_shift',
    domain: 'algoritma',
    title: {
      id: 'Matriks Jadwal Shift Tim 2D 1-Indexed dan Rekap Jam Kerja',
      en: '2D 1-Indexed Team Shift Matrix and Weekly Hours Summary',
    },
    prompt: {
      id: 'Tulis program UNUL menengah menggunakan array 2 dimensi 1-indexed untuk menyimpan jam shift 3 anggota tim selama 5 hari kerja dan menghitung total jam per orang.',
      en: 'Write an intermediate UNUL program using a 1-indexed 2D array to store 5-day shift hours for 3 team members and compute per-person totals.',
    },
    intro: {
      id: 'Akses elemen 2D di UNUL mengikuti pola `jadwal[baris][kolom]` mulai dari indeks `1`, sejajar dengan daftar nama anggota.',
      en: '2D access follows `jadwal[baris][kolom]` starting at index `1`, aligned with the member name array.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/matriks-2d',
    unulCode: `datang
untuk array.dinamis
^^ Matriks 2D 1-Indexed untuk rekap jam shift mingguan

takdir.soft anggota = ["Nadia", "Bima", "Tari"]
takdir.soft daftar_jadwal = [[8, 8, 7, 8, 9], [8, 6, 8, 8, 8], [9, 8, 8, 7, 8]]

takdir.soft total_tim = 0
takdir.soft r = 1
siklus selama r <= panjang(anggota) maka
    takdir.soft baris = daftar_jadwal[r]
    takdir.soft jam = 0
    takdir.soft h = 1
    siklus selama h <= panjang(baris) maka
        jam = jam + baris[h]
        h = h + 1
    putus
    total_tim = total_tim + jam
    ketik("- " + anggota[r] + ": " + jam + " jam/minggu")
    r = r + 1
putus
ketik("Total tim: " + total_tim + " jam")
pergi`,
  },
  {
    key: 'd1_16_two_pointer_pasangan',
    domain: 'algoritma',
    title: {
      id: 'Algoritma Two-Pointer 1-Indexed Mencari Pasangan Paket Anggaran',
      en: '1-Indexed Two-Pointer Algorithm to Match Budget Item Pairs',
    },
    prompt: {
      id: 'Implementasikan algoritma two-pointer 1-indexed di UNUL untuk mencari semua pasangan dua barang pada daftar harga terurut yang jumlahnya tepat sesuai anggaran.',
      en: 'Implement a 1-indexed two-pointer algorithm in UNUL to find all pairs in a sorted price array summing exactly to a target budget.',
    },
    intro: {
      id: 'Dua penunjuk `kiri = 1` dan `kanan = panjang(harga)` berjalan saling mendekat dalam kompleksitas waktu linear O(n).',
      en: 'Two pointers `kiri = 1` and `kanan = panjang(harga)` converge in O(n) linear time.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/two-pointer',
    unulCode: `datang
untuk array.dinamis
^^ Pencarian pasangan berjumlah tepat anggaran dengan Two-Pointer O(n)

takdir.soft harga = [15000, 25000, 35000, 45000, 55000, 65000, 75000]
takdir.hard ANGGARAN = 100000

takdir.soft kiri = 1
takdir.soft kanan = panjang(harga)
takdir.soft jumlah_pasangan = 0

siklus selama kiri < kanan maka
    takdir.soft tot = harga[kiri] + harga[kanan]
    jika tot == ANGGARAN maka
        jumlah_pasangan = jumlah_pasangan + 1
        ketik("Paket #" + jumlah_pasangan + ": Rp" + harga[kiri] + " + Rp" + harga[kanan])
        kiri = kiri + 1
        kanan = kanan - 1
    lain jika tot < ANGGARAN maka
        kiri = kiri + 1
    lain maka
        kanan = kanan - 1
    putus
putus
ketik("Ditemukan " + jumlah_pasangan + " kombinasi pas anggaran.")
pergi`,
  },

  // ==========================================================================
  // DOMAIN 2: UTILITAS CLI HARIAN, MODUL .unll & SIMPAN .imah (16 archetypes)
  // ==========================================================================
  {
    key: 'd2_01_catatan_harian_unll_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Pengelola Catatan Harian CLI Modular (.unll) dengan Persistensi .imah',
      en: 'Modular CLI Daily Notes Manager (.unll) with .imah Persistence',
    },
    prompt: {
      id: 'Buatkan utilitas catatan harian CLI menengah di UNUL yang memisahkan fungsi pemformatan ke modul util_catatan.unll dan menyimpan data ke catatan.imah.',
      en: 'Create an intermediate UNUL CLI daily notes manager placing formatting helpers in util_catatan.unll and persisting entries in catatan.imah.',
    },
    intro: {
      id: 'Pemanggilan `sowan "util_catatan.unll"` memuat fungsi pembantu dari dimensi pustaka, lalu data objek disimpan dan dibaca ulang lewat `ekspor()`/`impor()`.',
      en: '`sowan "util_catatan.unll"` loads reusable library helpers while `ekspor()` and `impor()` persist structured records.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/cli-catatan-unll',
    unulCode: `datang
untuk array.dinamis
sowan "util_catatan.unll"

takdir.hard BERKAS_DB = "catatan_harian.imah"
ekspor({ "pemilik": "Tim UNUL", "catatan": ["Review PR parser", "Backup arsip", "Uji 1-indexed"] }, BERKAS_DB)

coba
    takdir.soft dimuat = impor(BERKAS_DB)
    ketik(format_header_catatan(dimuat.pemilik, panjang(dimuat.catatan)))
    takdir.soft i = 1
    siklus selama i <= panjang(dimuat.catatan) maka
        ketik(format_baris_catatan(i, dimuat.catatan[i]))
        i = i + 1
    putus
tabu melanggar galat maka
    ketik("Gagal memuat catatan: " + galat)
pasrah
pergi`,
    extraFiles: [
      {
        filename: 'util_catatan.unll',
        lang: 'unul',
        content: `^^ Pustaka pembantu format catatan CLI (.unll)
ciptakan fungsi format_header_catatan(pemilik, jumlah) maka
    pulang "=== Catatan " + pemilik + " (" + jumlah + " item) ==="
putus

ciptakan fungsi format_baris_catatan(nomor, isi) maka
    pulang "[" + nomor + "] " + isi
putus`,
      },
    ],
  },
  {
    key: 'd2_02_pelacak_pengeluaran_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Pelacak Pengeluaran Harian (Budget Tracker) dengan Peringatan Plafon .imah',
      en: 'Daily Expense Tracker with Budget Cap Warning Stored in .imah',
    },
    prompt: {
      id: 'Tulis aplikasi CLI menengah di UNUL untuk mencatat daftar pengeluaran harian ke .imah, menghitung total belanja, dan memberi peringatan bila melewati plafon.',
      en: 'Write an intermediate UNUL CLI budget tracker saving expenses to .imah, summing spending, and warning if the daily cap is exceeded.',
    },
    intro: {
      id: 'Struktur `.imah` menyimpan plafon dan daftar transaksi sehingga bisa dimuat ulang pada sesi berikutnya.',
      en: 'The `.imah` capsule holds both the spending limit and transaction arrays for clean reload.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/pelacak-anggaran',
    unulCode: `datang
untuk array.dinamis
^^ Pelacak pengeluaran harian tersimpan di anggaran_harian.imah

takdir.hard BERKAS = "anggaran_harian.imah"
ekspor({
    "plafon": 150000,
    "pos": ["Sarapan", "Transportasi", "Makan Siang", "Kopi Sore"],
    "nominal": [22000, 35000, 48000, 32000]
}, BERKAS)

takdir.soft data = impor(BERKAS)
takdir.soft total = 0
takdir.soft i = 1
siklus selama i <= panjang(data.pos) maka
    total = total + data.nominal[i]
    ketik("- " + data.pos[i] + ": Rp" + data.nominal[i])
    i = i + 1
putus

takdir.soft sisa = data.plafon - total
jika sisa >= 0 maka
    ketik("[AMAN] Sisa plafon: Rp" + sisa)
lain maka
    ketik("[LEWAT] Overbudget sebesar Rp" + (0 - sisa))
putus
pergi`,
  },
  {
    key: 'd2_03_buku_kontak_cari_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Buku Kontak CLI dengan Pencarian Langsung cari_imah()',
      en: 'CLI Address Book with Direct cari_imah() Lookup',
    },
    prompt: {
      id: 'Buatkan buku kontak CLI di UNUL yang mengekspor daftar kontak ke .imah lalu mencari entri spesifik memakai cari_imah() tanpa memuat seluruh file ke RAM.',
      en: 'Build an UNUL CLI contact book exporting contacts to .imah and looking up specific records via cari_imah() without full deserialization.',
    },
    intro: {
      id: '`cari_imah(berkas, kunci)` mengambil tepat satu entri dari arsip `.imah` sehingga hemat memori untuk basis data besar.',
      en: '`cari_imah(file, key)` fetches one matching field from `.imah` without inflating the full file in RAM.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/buku-kontak-imah',
    unulCode: `datang
untuk array.dinamis
^^ Buku kontak CLI memanfaatkan pencarian langsung cari_imah()

takdir.hard DB = "kontak_tim.imah"
ekspor({ "andi": "0812-3300-1101 | Backend", "citra": "0813-4400-2202 | DevOps" }, DB)

takdir.soft kueri = ["citra", "tidak_ada"]
takdir.soft i = 1
siklus selama i <= panjang(kueri) maka
    coba
        takdir.soft info = tarik_imah(DB, kueri[i])
        jika info != kosong maka
            ketik("[KETEMU] " + kueri[i] + " -> " + info)
        lain maka
            ketik("[NIHIL] " + kueri[i] + " tidak ditemukan.")
        putus
    tabu melanggar galat maka
        ketik("[GALAT] " + galat)
    pasrah
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd2_04_inventaris_gudang_mini',
    domain: 'cli_unll_imah',
    title: {
      id: 'Inventaris Gudang Mini dengan Mutasi Stok & Alert Stok Menipis',
      en: 'Mini Warehouse Inventory with Stock Adjustments & Low-Stock Alerts',
    },
    prompt: {
      id: 'Tulis program inventaris gudang menengah di UNUL yang memperbarui stok masuk/keluar, menyimpannya ke .imah, dan mencetak daftar barang berstok kritis.',
      en: 'Write an intermediate UNUL mini-inventory CLI that applies stock updates, persists to .imah, and flags low-stock items.',
    },
    intro: {
      id: 'Stok dicek agar tidak negatif sebelum disimpan ke `gudang_mini.imah`, lalu seluruh item di bawah ambang `STOK_MIN` dilaporkan.',
      en: 'Stock levels are guarded against going negative before saving to `gudang_mini.imah`, followed by a low-stock scan.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/inventaris-gudang',
    unulCode: `datang
untuk array.dinamis
^^ Manajemen stok gudang mini dengan ambang peringatan otomatis

takdir.hard STOK_MIN = 5
takdir.soft barang = ["Kabel LAN 5m", "Switch 8-Port", "Adaptor 12V", "Konektor RJ45"]
takdir.soft stok = [12, 4, 7, 3]

jika stok[3] >= 4 maka stok[3] = stok[3] - 4 putus
ekspor({ "barang": barang, "stok": stok }, "gudang_mini.imah")

takdir.soft i = 1
siklus selama i <= panjang(barang) maka
    jika stok[i] < STOK_MIN maka
        ketik("[RESTOCK] " + barang[i] + " tersisa " + stok[i] + " unit")
    putus
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd2_05_generator_laporan_md',
    domain: 'cli_unll_imah',
    title: {
      id: 'Generator Laporan Markdown Harian dari Data Array ke Berkas .md',
      en: 'Daily Markdown Report Generator from Array Data to .md File',
    },
    prompt: {
      id: 'Buatkan utilitas CLI UNUL yang menyusun laporan sprint berbentuk tabel Markdown dari array tugas lalu menulisnya ke berkas laporan_sprint.md.',
      en: 'Build an UNUL CLI utility formatting sprint task arrays into a Markdown table and writing it to laporan_sprint.md.',
    },
    intro: {
      id: 'String laporan dirakit secara inkremental lalu ditulis dengan `tulis()` dan diverifikasi ukurannya memakai `baca()`.',
      en: 'The Markdown table is assembled cleanly, persisted via `tulis()`, and verified via `baca()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/generator-markdown',
    unulCode: `datang
untuk array.dinamis
^^ Generator berkas laporan Markdown dari daftar tugas sprint

takdir.soft tugas = ["Refactor parser CSV", "Tambah tes HTTP", "Rapikan menu TUI"]
takdir.soft status = ["Selesai", "Proses", "Selesai"]

takdir.soft md = "# Laporan Sprint\n\n| No | Tugas | Status |\n| --- | --- | --- |\n"
takdir.soft selesai = 0
takdir.soft i = 1
siklus selama i <= panjang(tugas) maka
    md = md + "| " + i + " | " + tugas[i] + " | " + status[i] + " |\n"
    jika status[i] == "Selesai" maka selesai = selesai + 1 putus
    i = i + 1
putus
md = md + "\nSelesai: " + selesai + "/" + panjang(tugas) + "\n"

tulis("laporan_sprint.md", md)
ketik("Tersimpan (" + panjang(baca("laporan_sprint.md")) + " byte).")
pergi`,
  },
  {
    key: 'd2_06_penggabung_log_waktu',
    domain: 'cli_unll_imah',
    title: {
      id: 'Penggabung Log Harian dengan Stempel waktu() dan Cek Keberadaan Berkas',
      en: 'Daily Log Merger with waktu() Timestamps and File Existence Guards',
    },
    prompt: {
      id: 'Tulis skrip UNUL menengah yang memeriksa keberadaan dua berkas log memakai cari(), menggabungkannya dengan stempel waktu(), dan menyimpan hasil gabungan.',
      en: 'Write an intermediate UNUL script checking log files with cari(), merging them with a waktu() header, and writing the combined log.',
    },
    intro: {
      id: 'Pemeriksaan `cari(berkas)` mencegah kegagalan baca pada berkas opsional sebelum proses penggabungan dimulai.',
      en: 'Guarding each input with `cari(file)` safely skips missing optional logs.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/penggabung-log',
    unulCode: `datang
untuk array.dinamis
^^ Penggabung berkas log dengan stempel waktu()

tulis("log_auth.txt", "[INFO] Login sukses\n")
tulis("log_api.txt", "[INFO] GET /health 200\n")

takdir.soft sumber = ["log_auth.txt", "log_api.txt", "log_opsional.txt"]
takdir.soft gabungan = "=== LOG @" + waktu() + " ===\n"
takdir.soft termuat = 0

takdir.soft i = 1
siklus selama i <= panjang(sumber) maka
    jika panjang(cari(sumber[i])) > 0 maka
        gabungan = gabungan + baca(sumber[i])
        termuat = termuat + 1
    lain maka
        ketik("[LEWATI] " + sumber[i])
    putus
    i = i + 1
putus

tulis("log_gabungan.txt", gabungan)
ketik("Digabungkan: " + termuat + " berkas.")
pergi`,
  },
  {
    key: 'd2_07_todolist_prioritas_unll',
    domain: 'cli_unll_imah',
    title: {
      id: 'Daftar Tugas Prioritas CLI dengan Modul Penyaring prioritas.unll',
      en: 'Priority To-Do CLI Using a Reusable prioritas.unll Filter Module',
    },
    prompt: {
      id: 'Buatkan pengelola daftar tugas CLI menengah di UNUL yang mengelompokkan tugas berdasarkan prioritas (Tinggi/Sedang/Rendah) melalui modul prioritas.unll.',
      en: 'Create an intermediate UNUL CLI task list filtering tasks by priority (High/Medium/Low) via a prioritas.unll library module.',
    },
    intro: {
      id: 'Logika bobot dan label prioritas ditaruh di `prioritas.unll` agar program utama tetap ringkas.',
      en: 'Priority badge formatting lives inside `prioritas.unll` so the main script stays declarative.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/todo-prioritas',
    unulCode: `datang
untuk array.dinamis
sowan "prioritas.unll"

takdir.soft tugas = ["Tambal memori", "Rapikan README", "Siapkan rilis v2", "Bersihkan log"]
takdir.soft tingkat = ["Tinggi", "Rendah", "Tinggi", "Sedang"]

takdir.soft i = 1
takdir.soft mendesak = 0
siklus selama i <= panjang(tugas) maka
    jika apakah_mendesak(tingkat[i]) == 1 maka
        mendesak = mendesak + 1
        ketik(label_prioritas(tingkat[i]) + " " + tugas[i])
    putus
    i = i + 1
putus
ketik("Total mendesak: " + mendesak)
pergi`,
    extraFiles: [
      {
        filename: 'prioritas.unll',
        lang: 'unul',
        content: `^^ Modul utilitas prioritas tugas (.unll)
ciptakan fungsi apakah_mendesak(level) maka
    takdir.soft l = level |> huruf_besar()
    jika l == "TINGGI" maka pulang 1 putus
    pulang 0
putus

ciptakan fungsi label_prioritas(level) maka
    takdir.soft a = level |> huruf_besar()
    jika a == "TINGGI" maka pulang "[!!!]" putus
    jika a == "SEDANG" maka pulang "[ !!]" putus
    pulang "[  !]"
putus`,
      },
    ],
  },
  {
    key: 'd2_08_backup_konfigurasi_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Utilitas Backup & Verifikasi Konfigurasi .imah dengan Hash Integritas',
      en: 'Configuration .imah Backup & Integrity Hash Verification Tool',
    },
    prompt: {
      id: 'Tulis skrip UNUL menengah untuk menyalin konfigurasi aplikasi .imah ke berkas cadangan lalu membandingkan hash() keduanya untuk memastikan backup identik.',
      en: 'Write an intermediate UNUL backup tool copying an .imah config to a backup path and comparing hash() digests for parity.',
    },
    intro: {
      id: 'Setelah salinan tertulis, fungsi `hash(baca(...))` memverifikasi bahwa berkas cadangan sama persis dengan sumbernya.',
      en: 'After writing the backup file, `hash(baca(...))` verifies exact source/backup parity.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/backup-imah',
    unulCode: `datang
^^ Utilitas backup konfigurasi .imah dengan verifikasi hash()

takdir.hard SUMBER = "app_config.imah"
takdir.hard CADANGAN = "app_config.bak.imah"

ekspor({ "aplikasi": "PortalUNUL", "port": 3000, "mode": "produksi" }, SUMBER)
jika panjang(cari(SUMBER)) > 0 maka
    takdir.soft asli = baca(SUMBER)
    tulis(CADANGAN, asli)
    jika hash(asli) == hash(baca(CADANGAN)) maka
        ketik("[OK] Backup identik. Digest=" + hash(asli))
    lain maka
        ketik("[GALAT] Checksum berbeda!")
    putus
putus
pergi`,
  },
  {
    key: 'd2_09_split_bill_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Kalkulator Split Bill Makan Bersama + Simpan Riwayat ke .imah',
      en: 'Group Dinner Split-Bill Calculator with .imah History Storage',
    },
    prompt: {
      id: 'Buatkan kalkulator split bill menengah di UNUL yang menambahkan biaya layanan 5% dan pajak 10%, membagi rata per peserta, lalu menyimpan ringkasan ke .imah.',
      en: 'Build an intermediate UNUL split-bill calculator adding 5% service and 10% tax, dividing equally per diner, and saving to .imah.',
    },
    intro: {
      id: 'Pembagian jumlah peserta dilindungi `coba/tabu` terhadap pembagian nol (Hukum Enlil) sebelum ringkasan disimpan ke `.imah`.',
      en: 'Dividing by participant count is wrapped in `coba/tabu` to guard against division by zero before exporting.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/split-bill',
    unulCode: `datang
untuk array.dinamis
^^ Kalkulator split bill dengan pajak, layanan, dan simpan .imah

takdir.soft peserta = ["Dina", "Fajar", "Gilang", "Hana"]
takdir.soft subtotal = 360000
takdir.soft layanan = bulatkan(subtotal * 5 / 100)
takdir.soft pajak = bulatkan((subtotal + layanan) * 10 / 100)
takdir.soft grand = subtotal + layanan + pajak

coba
    takdir.soft patungan = bulatkan(grand / panjang(peserta))
    ekspor({ "grand_total": grand, "patungan": patungan }, "riwayat_splitbill.imah")
    takdir.soft i = 1
    siklus selama i <= panjang(peserta) maka
        ketik("- " + peserta[i] + " bayar Rp" + patungan)
        i = i + 1
    putus
tabu melanggar galat maka
    ketik("Gagal membagi tagihan: " + galat)
pasrah
pergi`,
  },
  {
    key: 'd2_10_daftar_buku_bacaan',
    domain: 'cli_unll_imah',
    title: {
      id: 'Manajemen Rak Buku Bacaan CLI dengan Statistik Progres Halaman',
      en: 'CLI Reading List Manager with Page Progress Statistics',
    },
    prompt: {
      id: 'Tulis program manajemen daftar buku bacaan di UNUL yang menghitung persentase progres baca per buku dan menyimpannya ke rak_buku.imah.',
      en: 'Write an UNUL reading-list manager computing per-book reading progress percentages and saving state to rak_buku.imah.',
    },
    intro: {
      id: 'Status otomatis ditetapkan menjadi `Selesai`, `Dibaca`, atau `Antre` berdasarkan perbandingan halaman dibaca terhadap total halaman.',
      en: 'Status is derived automatically (`Selesai`, `Dibaca`, or `Antre`) from pages read versus total page count.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/rak-buku',
    unulCode: `datang
untuk array.dinamis
^^ Pelacak progres buku bacaan dan simpan ke rak_buku.imah

takdir.soft judul = ["Arsitektur Compiler", "Clean Code Praktis", "Dasar Jaringan"]
takdir.soft dibaca = [320, 145, 0]
takdir.soft total = [320, 290, 240]

takdir.soft tuntas = 0
takdir.soft i = 1
siklus selama i <= panjang(judul) maka
    takdir.soft persen = bulatkan((dibaca[i] * 100) / total[i])
    takdir.soft st = "Antre"
    jika persen >= 100 maka
        st = "Selesai"
    lain jika persen > 0 maka
        st = "Dibaca"
    putus
    jika st == "Selesai" maka tuntas = tuntas + 1 putus
    ketik(i + ". " + judul[i] + " [" + st + "] " + persen + "%")
    i = i + 1
putus

ekspor({ "judul": judul, "dibaca": dibaca, "total": total }, "rak_buku.imah")
ketik("Tuntas: " + tuntas + "/" + panjang(judul) + " buku.")
pergi`,
  },
  {
    key: 'd2_11_filter_ekstensi_berkas',
    domain: 'cli_unll_imah',
    title: {
      id: 'Pengelompok Berkas Proyek UNUL Berdasarkan Ekstensi via modul berkas.unll',
      en: 'Grouping UNUL Project Files by Extension via berkas.unll',
    },
    prompt: {
      id: 'Buatkan skrip UNUL menengah dengan pustaka berkas.unll untuk mengelompokkan daftar nama berkas proyek ke kategori .unul, .unll, dan .imah.',
      en: 'Create an intermediate UNUL script with a berkas.unll module to classify project filenames into .unul, .unll, and .imah groups.',
    },
    intro: {
      id: 'Pengecekan akhiran ekstensi memakai `cocok(nama, ...)` di modul `berkas.unll` agar rapi dan bebas false-positive.',
      en: 'Regex suffix matching via `cocok()` inside `berkas.unll` classifies filenames accurately.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/pengelompok-berkas',
    unulCode: `datang
untuk array.dinamis
sowan "berkas.unll"

takdir.soft daftar = ["main.unul", "helper.unll", "cache.imah", "cli.unul", "README.md"]
takdir.soft c_unul = 0
takdir.soft c_unll = 0
takdir.soft c_imah = 0

takdir.soft i = 1
siklus selama i <= panjang(daftar) maka
    takdir.soft jenis = deteksi_ekstensi_unul(daftar[i])
    ketik("- " + daftar[i] + " => " + jenis)
    jika jenis == "PROGRAM" maka c_unul = c_unul + 1 putus
    jika jenis == "PUSTAKA" maka c_unll = c_unll + 1 putus
    jika jenis == "DATABASE" maka c_imah = c_imah + 1 putus
    i = i + 1
putus
ketik("Rekap -> .unul:" + c_unul + " .unll:" + c_unll + " .imah:" + c_imah)
pergi`,
    extraFiles: [
      {
        filename: 'berkas.unll',
        lang: 'unul',
        content: `^^ Pustaka klasifikasi ekstensi berkas ekosistem UNUL
ciptakan fungsi deteksi_ekstensi_unul(nama) maka
    jika cocok(nama, "\\.unul$") maka pulang "PROGRAM" putus
    jika cocok(nama, "\\.unll$") maka pulang "PUSTAKA" putus
    jika cocok(nama, "\\.imah$") maka pulang "DATABASE" putus
    pulang "LAINNYA"
putus`,
      },
    ],
  },
  {
    key: 'd2_12_pomodoro_effort_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Sesi Fokus Pomodoro CLI Memakai effort dan Simpan Log ke .imah',
      en: 'CLI Pomodoro Focus Session Tracker Using effort and .imah Logging',
    },
    prompt: {
      id: 'Tulis utilitas Pomodoro CLI ringkas di UNUL yang menjalankan 3 siklus fokus memakai perulangan effort lalu mencatat total menit fokus ke pomodoro.imah.',
      en: 'Write a concise UNUL CLI Pomodoro session runner using effort loops and persisting completed focus minutes to pomodoro.imah.',
    },
    intro: {
      id: 'Perulangan `effort 3 kali` sangat idiomatik untuk jumlah siklus tetap, lalu hasil akumulasi diekspor ke `.imah`.',
      en: '`effort 3 kali` expresses fixed-cycle focus sessions cleanly before exporting accumulated minutes.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/pomodoro-cli',
    unulCode: `datang
^^ Pencatat sesi fokus Pomodoro CLI memakai effort

takdir.hard MENIT_SESI = 25
takdir.soft sesi = 0
takdir.soft total_menit = 0

effort 3 kali maka
    sesi = sesi + 1
    total_menit = total_menit + MENIT_SESI
    ketik("[FOKUS #" + sesi + "] +" + MENIT_SESI + " mnt (total: " + total_menit + " mnt)")
putus

ekspor({ "sesi": sesi, "total_menit": total_menit, "waktu": waktu() }, "pomodoro.imah")
ketik("Progres tersimpan di pomodoro.imah.")
pergi`,
  },
  {
    key: 'd2_13_migrasi_csv_ke_imah',
    domain: 'cli_unll_imah',
    title: {
      id: 'Konverter Berkas CSV Pelanggan ke Arsip Terstruktur .imah',
      en: 'Customer CSV File Importer to Structured .imah Archive',
    },
    prompt: {
      id: 'Buatkan skrip CLI menengah di UNUL yang membaca berkas CSV pelanggan dari disk, membersihkan huruf email, dan mengekspornya menjadi pelanggan.imah.',
      en: 'Build an intermediate UNUL CLI converter reading a customer CSV file from disk, normalizing emails, and exporting pelanggan.imah.',
    },
    intro: {
      id: 'Membaca CSV memakai `baca()`, memisahkan baris dengan `pecah_teks(..., "\\n")`, lalu menormalkan email lewat pipa `|>`.',
      en: 'Reads the CSV with `baca()`, splits rows via `pecah_teks`, normalizes emails with `|>`, and exports `.imah`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/csv-ke-imah',
    unulCode: `datang
untuk array.dinamis
^^ Migrasi data berkas CSV pelanggan menjadi kapsul .imah

tulis("pelanggan.csv", "Ayu,AYU@UNUL.ID,Bandung\nBagas,Bagas@UNUL.id,Surabaya\n")
takdir.soft baris = pecah_teks(baca("pelanggan.csv"), "\n")
takdir.soft nama_list = []
takdir.soft email_list = []

takdir.soft i = 1
siklus selama i <= panjang(baris) maka
    takdir.soft kol = pecah_teks(baris[i], ",")
    jika panjang(kol) >= 3 maka
        tambah_array(nama_list, kol[1])
        tambah_array(email_list, kol[2] |> huruf_kecil())
    putus
    i = i + 1
putus

ekspor({ "nama": nama_list, "email": email_list }, "pelanggan.imah")
ketik("Terkonversi: " + panjang(nama_list) + " pelanggan.")
pergi`,
  },
  {
    key: 'd2_14_kalkulator_ipk_unll',
    domain: 'cli_unll_imah',
    title: {
      id: 'Kalkulator IPK & SKS Mahasiswa dengan Pustaka akademik.unll + .imah',
      en: 'Student GPA & Credit Calculator with akademik.unll + .imah',
    },
    prompt: {
      id: 'Buatkan kalkulator IPK mahasiswa di UNUL yang mengonversi nilai huruf (A/B/C/D) ke bobot melalui pustaka akademik.unll dan menyimpan transkrip ke .imah.',
      en: 'Create an UNUL student GPA calculator converting letter grades (A/B/C/D) via akademik.unll and exporting the transcript to .imah.',
    },
    intro: {
      id: 'Fungsi konversi mutu di `akademik.unll` menjaga skrip utama tetap bersih saat menghitung rata-rata tertimbang SKS.',
      en: 'Grade-point mapping in `akademik.unll` keeps the weighted GPA loop readable and modular.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/kalkulator-ipk',
    unulCode: `datang
untuk array.dinamis
sowan "akademik.unll"

takdir.soft matkul = ["Struktur Data", "Sistem Operasi", "Basis Data", "Jaringan"]
takdir.soft sks = [4, 3, 3, 2]
takdir.soft huruf = ["A", "B", "A", "B"]

takdir.soft mutu = 0
takdir.soft total_sks = 0
takdir.soft i = 1
siklus selama i <= panjang(matkul) maka
    mutu = mutu + (bobot_nilai(huruf[i]) * sks[i])
    total_sks = total_sks + sks[i]
    i = i + 1
putus

takdir.soft ipk = bulatkan((mutu * 100) / total_sks) / 100
ekspor({ "total_sks": total_sks, "ipk": ipk }, "transkrip.imah")
ketik("Total SKS: " + total_sks + " | IPK: " + ipk)
pergi`,
    extraFiles: [
      {
        filename: 'akademik.unll',
        lang: 'unul',
        content: `^^ Modul bobot nilai akademik (.unll)
ciptakan fungsi bobot_nilai(huruf) maka
    takdir.soft h = huruf |> huruf_besar()
    jika h == "A" maka pulang 4 putus
    jika h == "B" maka pulang 3 putus
    jika h == "C" maka pulang 2 putus
    jika h == "D" maka pulang 1 putus
    pulang 0
putus`,
      },
    ],
  },
  {
    key: 'd2_15_habit_streak_tracker',
    domain: 'cli_unll_imah',
    title: {
      id: 'Pelacak Kebiasaan Harian (Habit Streak Tracker) 7 Hari di .imah',
      en: '7-Day Habit Streak Tracker with Longest-Run Calculation in .imah',
    },
    prompt: {
      id: 'Tulis program pelacak kebiasaan di UNUL yang menghitung streak beruntun terpanjang dari log 7 hari (1=selesai, 0=lewat) dan menyimpannya ke habit.imah.',
      en: 'Write an UNUL habit tracker computing the longest consecutive streak from a 7-day log (1=done, 0=missed) and persisting to habit.imah.',
    },
    intro: {
      id: 'Satu lintasan loop 1-indexed cukup untuk melacak `streak_kini` dan `streak_terbaik` sekaligus menghitung tingkat konsistensi.',
      en: 'A single 1-indexed pass computes both `streak_kini` and `streak_terbaik` alongside completion count.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/habit-streak',
    unulCode: `datang
untuk array.dinamis
^^ Pelacak kebiasaan harian dan rekor streak beruntun

takdir.soft log_7 = [1, 1, 1, 0, 1, 1, 1]
takdir.soft kini = 0
takdir.soft terbaik = 0
takdir.soft aktif = 0

takdir.soft i = 1
siklus selama i <= panjang(log_7) maka
    jika log_7[i] == 1 maka
        aktif = aktif + 1
        kini = kini + 1
        jika kini > terbaik maka terbaik = kini putus
    lain maka
        kini = 0
    putus
    i = i + 1
putus

ekspor({ "aktif": aktif, "terbaik": terbaik }, "habit.imah")
ketik("Tercapai: " + aktif + "/7 | Streak Terbaik: " + terbaik + " hari")
pergi`,
  },
  {
    key: 'd2_16_generator_nomor_faktur',
    domain: 'cli_unll_imah',
    title: {
      id: 'Generator Nomor Faktur Berurutan (Auto-Increment Counter di .imah)',
      en: 'Sequential Invoice Number Generator (Auto-Increment Counter in .imah)',
    },
    prompt: {
      id: 'Buatkan generator nomor faktur CLI di UNUL yang membaca nomor urut terakhir dari counter_faktur.imah, menambahkannya, memformat 4 digit, dan menyimpan ulang.',
      en: 'Build an UNUL CLI invoice number generator reading the last counter from counter_faktur.imah, incrementing it, zero-padding to 4 digits, and saving it back.',
    },
    intro: {
      id: 'Zero-padding manual pada fungsi `pad4()` memastikan kode seperti `INV-2026-0001` selalu seragam tanpa bergantung pada `printf`.',
      en: 'A compact `pad4()` helper guarantees uniform `INV-2026-0001` codes while persisting state cleanly in `.imah`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/nomor-faktur',
    unulCode: `datang
^^ Generator nomor faktur berurutan persisten via .imah

ciptakan fungsi pad4(angka) maka
    jika angka < 10 maka pulang "000" + angka putus
    jika angka < 100 maka pulang "00" + angka putus
    jika angka < 1000 maka pulang "0" + angka putus
    pulang "" + angka
putus

takdir.hard BERKAS = "counter_faktur.imah"
takdir.soft nomor = 0
jika panjang(cari(BERKAS)) > 0 maka
    coba
        takdir.soft data_lama = impor(BERKAS)
        nomor = data_lama.terakhir
    tabu melanggar galat maka
        nomor = 0
    pasrah
putus

effort 3 kali maka
    nomor = nomor + 1
    ketik("Terbitkan: INV-2026-" + pad4(nomor))
putus
ekspor({ "terakhir": nomor }, BERKAS)
pergi`,
  },

  // ==========================================================================
  // DOMAIN 3: KLIEN HTTP, AUTENTIKASI LOKAL & KRIPTO .choe/.anu (16 archetypes)
  // ==========================================================================
  {
    key: 'd3_01_http_get_retry',
    domain: 'http_auth_kripto',
    title: {
      id: 'Klien HTTP GET ambil() dengan Mekanisme Retry 3x & Perisai Tabu',
      en: 'Resilient HTTP GET Client Using ambil() with 3x Retry & Tabu Shield',
    },
    prompt: {
      id: 'Buatkan klien HTTP GET menengah di UNUL memakai ambil() dengan hingga 3 kali percobaan ulang jika jaringan gagal, dilindungi coba/tabu/pasrah.',
      en: 'Write an intermediate UNUL HTTP GET client using ambil() with up to 3 retry attempts guarded by coba/tabu/pasrah.',
    },
    intro: {
      id: 'Pola retry menjaga aplikasi tetap stabil saat endpoint sementara gagal, menggunakan `jeda("1s")` yang aman dari bug satuan ms.',
      en: 'The retry loop shields transient network failures and uses `jeda("1s")` (safe second unit).',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/http-retry',
    unulCode: `datang
^^ Klien HTTP GET tangguh dengan 3x percobaan ulang

ciptakan fungsi ambil_retry(url, maks) maka
    takdir.soft coba_ke = 1
    siklus selama coba_ke <= maks maka
        coba
            takdir.soft res = ambil(url)
            jika panjang(res) > 0 maka pulang res putus
        tabu melanggar galat maka
            ketik("[ULANG #" + coba_ke + "] " + galat)
        pasrah
        coba_ke = coba_ke + 1
        jika coba_ke <= maks maka jeda("1s") putus
    putus
    pulang ""
putus

takdir.soft data = ambil_retry("https://httpbin.org/get", 3)
ketik("Byte diterima: " + panjang(data))
pergi`,
  },
  {
    key: 'd3_02_http_post_webhook',
    domain: 'http_auth_kripto',
    title: {
      id: 'Pengirim Notifikasi Webhook POST kirim() dengan Validasi Payload',
      en: 'Webhook POST Notifier via kirim() with Payload Validation',
    },
    prompt: {
      id: 'Tulis fungsi pengirim webhook HTTP POST di UNUL memakai kirim() yang memvalidasi judul dan pesan sebelum mengirim serta mencatat hasilnya.',
      en: 'Write an UNUL HTTP POST webhook notifier using kirim() that validates non-empty title/message fields before sending and logs status.',
    },
    intro: {
      id: 'Validasi lokal sebelum `kirim()` mencegah request sia-sia dan memudahkan diagnostik saat URL webhook tidak terjangkau.',
      en: 'Pre-flight payload validation avoids malformed POST requests while `coba/tabu` handles network exceptions.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/http-webhook',
    unulCode: `datang
^^ Pengirim notifikasi webhook HTTP POST memakai kirim()

takdir.hard HOOK = "https://httpbin.org/post"

ciptakan fungsi kirim_notif(judul, isi) maka
    jika panjang(judul) == 0  atau  panjang(isi) == 0 maka pulang 0 putus
    takdir.soft body = "{\\\"judul\\\":\\\"" + judul + "\\\",\\\"isi\\\":\\\"" + isi + "\\\"}"
    coba
        takdir.soft res = setor(HOOK, body)
        ketik("[TERKIRIM] Respon=" + panjang(res) + "B")
        pulang 1
    tabu melanggar galat maka
        ketik("[GAGAL] " + galat)
        pulang 0
    pasrah
putus

kirim_notif("Deploy Selesai", "Build UNUL v2.4 sukses.")
pergi`,
  },
  {
    key: 'd3_03_http_put_cache_fallback',
    domain: 'http_auth_kripto',
    title: {
      id: 'Pembaru Profil REST PUT ubah() dengan Fallback Cache Lokal .imah',
      en: 'REST PUT Profile Updater via ubah() with Local .imah Fallback',
    },
    prompt: {
      id: 'Buatkan skrip UNUL menengah untuk memperbarui profil pengguna lewat HTTP PUT ubah(), dan bila jaringan gagal otomatis menyimpan antrean sinkronisasi ke .imah.',
      en: 'Create an intermediate UNUL profile updater using HTTP PUT ubah() that queues unsent updates to a local .imah file on network failure.',
    },
    intro: {
      id: 'Pola offline-first memastikan pembaruan profil tidak hilang ketika server down dengan menyimpannya ke `antrean_sync.imah`.',
      en: 'An offline-first fallback writes unsynced profile updates to `antrean_sync.imah` whenever `ubah()` fails.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/http-put-fallback',
    unulCode: `datang
^^ Sinkronisasi profil via HTTP PUT ubah() dengan cadangan offline .imah

takdir.soft profil = { "nama": "Rani Pratama", "peran": "Maintainer", "tersinkron": 0 }
coba
    takdir.soft res = setor("https://httpbin.org/put", "{\\\"nama\\\":\\\"Rani Pratama\\\"}")
    jika panjang(res) > 0 maka profil.tersinkron = 1 putus
tabu melanggar galat maka
    ketik("[OFFLINE] Simpan ke antrean lokal (" + galat + ")")
pasrah

ekspor(profil, "antrean_sync.imah")
ketik("Status tersinkron: " + profil.tersinkron)
pergi`,
  },
  {
    key: 'd3_04_registrasi_hash_salt',
    domain: 'http_auth_kripto',
    title: {
      id: 'Sistem Registrasi Pengguna Lokal Memakai bisik(), hash() + Salt, & .imah',
      en: 'Local User Registration Using bisik(), Salted hash(), and .imah',
    },
    prompt: {
      id: 'Buatkan alur registrasi pengguna aman di UNUL yang membaca kata sandi tersembunyi via bisik(), memvalidasi minimal 8 karakter, lalu menyimpan hash bersalt ke .imah.',
      en: 'Build a secure local registration flow in UNUL using masked bisik() input, an 8-char password check, and salted hash() storage in .imah.',
    },
    intro: {
      id: 'Kata sandi mentah tidak pernah disimpan ke disk; hanya hasil `hash(sandi + GARAM)` yang diekspor ke `akun_lokal.imah`.',
      en: 'Plaintext passwords are never saved to disk; only `hash(password + GARAM)` is persisted.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/registrasi-aman',
    unulCode: `datang
^^ Registrasi pengguna lokal dengan bisik() + hash() bersalt

takdir.hard GARAM = "UNUL_SALT_2026_V9"

ciptakan fungsi daftarkan(user, sandi) maka
    jika panjang(user) < 3  atau  panjang(sandi) < 8 maka
        ketik("[TOLAK] Username >= 3 kar & sandi >= 8 kar.")
        pulang 0
    putus
    ekspor({ "pengguna": user, "sandi_hash": hash(sandi + GARAM), "waktu": waktu() }, "akun_lokal.imah")
    ketik("[SUKSES] Akun '" + user + "' tersimpan aman.")
    pulang 1
putus

takdir.soft sandi = bisik("Masukkan sandi baru: ")
daftarkan("nadia_dev", sandi)
pergi`,
  },
  {
    key: 'd3_05_login_cari_imah_batas',
    domain: 'http_auth_kripto',
    title: {
      id: 'Verifikasi Login Lokal cari_imah() dengan Batas Percobaan Gagal 3x',
      en: 'Local Login Verification via cari_imah() with 3-Attempt Lockout',
    },
    prompt: {
      id: 'Tulis modul autentikasi login UNUL menengah yang mencocokkan hash sandi terhadap arsip .imah melalui cari_imah() dan mengunci akses setelah 3 kali gagal.',
      en: 'Write an intermediate UNUL login verifier comparing salted password hashes against cari_imah() with a 3-attempt lockout.',
    },
    intro: {
      id: 'Pembatasan percobaan gagal mencegah brute-force sederhana sekaligus melatih kontrol alur `selama` yang bersih.',
      en: 'Capping failed login attempts mitigates brute-force guessing with clean loop control.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/login-lockout',
    unulCode: `datang
untuk array.dinamis
^^ Verifikasi login lokal memakai cari_imah() dengan lockout 3x

takdir.hard GARAM = "UNUL_AUTH_99"
takdir.hard DB = "users_auth.imah"
ekspor({ "admin": hash("RahasiaKu2026" + GARAM) }, DB)

takdir.soft coba_list = ["salah1", "salah2", "RahasiaKu2026"]
takdir.soft target = tarik_imah(DB, "admin")
takdir.soft gagal = 0
takdir.soft masuk = 0
takdir.soft i = 1

siklus selama i <= panjang(coba_list)  dan  gagal < 3  dan  masuk == 0 maka
    jika hash(coba_list[i] + GARAM) == target maka
        masuk = 1
        ketik("[LOGIN OK] Percobaan #" + i)
    lain maka
        gagal = gagal + 1
        ketik("[GAGAL " + gagal + "/3]")
    putus
    i = i + 1
putus
jika masuk == 0 maka ketik("[TERKUNCI] Akun dibekukan sementara.") putus
pergi`,
  },
  {
    key: 'd3_06_segel_dokumen_choe',
    domain: 'http_auth_kripto',
    title: {
      id: 'Penyegel Dokumen Sensitif .choe dengan enkripsi_berkas() & bisik()',
      en: 'Sensitive Document Sealer to .choe via enkripsi_berkas() & bisik()',
    },
    prompt: {
      id: 'Buatkan utilitas UNUL menengah untuk menyegel berkas laporan rahasia menjadi berkas terenkripsi .choe memakai enkripsi_berkas() dan kunci dari bisik().',
      en: 'Build an intermediate UNUL utility sealing a confidential report into a .choe file using enkripsi_berkas() and a bisik() passphrase.',
    },
    intro: {
      id: 'Enki secara otomatis menambahkan ekstensi `.choe` pada berkas keluaran `enkripsi_berkas()`, lalu keberadaannya diverifikasi dengan `cari()`.',
      en: 'Enki automatically appends `.choe` on `enkripsi_berkas()`, which we confirm via `cari()`.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/kripto-choe',
    unulCode: `datang
^^ Penyegelan berkas sensitif ke format terenkripsi .choe

takdir.hard ASLI = "laporan_gaji.txt"
tulis(ASLI, "RAHASIA: Rekap Bonus Q4 - Rp125.000.000\n")

takdir.soft kunci = bisik("Kunci penyegelan .choe (min 6 kar): ")
jika panjang(kunci) >= 6 maka
    coba
        enkripsi_berkas(ASLI, kunci, ASLI + ".choe")
        jika panjang(cari(ASLI + ".choe")) > 0 maka ketik("[TERSEGEL] " + ASLI + ".choe") putus
    tabu melanggar galat maka
        ketik("[GALAT] " + galat)
    pasrah
lain maka
    ketik("[TOLAK] Kunci terlalu pendek.")
putus
pergi`,
  },
  {
    key: 'd3_07_buka_dokumen_choe',
    domain: 'http_auth_kripto',
    title: {
      id: 'Pembuka Arsip .choe Aman dengan Validasi Ekstensi & dekripsi_berkas()',
      en: 'Safe .choe Archive Unsealer with Extension Check & dekripsi_berkas()',
    },
    prompt: {
      id: 'Tulis program UNUL menengah yang memeriksa apakah berkas berakhiran .choe tersedia sebelum memanggil dekripsi_berkas() di dalam coba/tabu.',
      en: 'Write an intermediate UNUL unsealer verifying a .choe extension and file existence before calling dekripsi_berkas() inside coba/tabu.',
    },
    intro: {
      id: 'Validasi akhiran `.choe` memakai `cocok()` mencegah kesalahan umum lupa menyertakan ekstensi `.choe` saat dekripsi.',
      en: 'Checking `.choe` via `cocok()` prevents the common mistake of passing an unsealed filename.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/dekripsi-choe',
    unulCode: `datang
^^ Pembuka berkas terenkripsi .choe dengan validasi ekstensi

takdir.hard KUNCI = "KunciTim2026"
tulis("dokumen_klien.txt", "Kontrak Layanan Tahunan UNUL Cloud")
enkripsi_berkas("dokumen_klien.txt", KUNCI, "dokumen_klien.txt.choe")

takdir.soft target = "dokumen_klien.txt.choe"
jika cocok(target, "\\.choe$") == 1  dan  panjang(cari(target)) > 0 maka
    coba
        dekripsi_berkas(target, KUNCI, "pulih.txt")
        ketik("[TERBUKA] " + baca("pulih.txt"))
    tabu melanggar galat maka
        ketik("[GALAT] " + galat)
    pasrah
lain maka
    ketik("[TOLAK] Target wajib ada dan berekstensi .choe.")
putus
pergi`,
  },
  {
    key: 'd3_08_loader_brankas_anu',
    domain: 'http_auth_kripto',
    title: {
      id: 'Loader Kunci API Aman Memakai Pragma butuh .anu & Masking Log',
      en: 'Secure API Key Loader Using butuh .anu Pragma & Log Masking',
    },
    prompt: {
      id: 'Buatkan skrip UNUL menengah yang membuka brankas rahasia .anu dengan pragma butuh .anu lalu memverifikasi ketersediaan kunci API tanpa mencetak nilai rahasianya.',
      en: 'Create an intermediate UNUL loader declaring butuh .anu to validate API secrets without printing plaintext credentials to logs.',
    },
    intro: {
      id: 'Pragma `butuh .anu` membuka akses ke brankas rahasia dan kita hanya mencetak panjang serta hash digest-nya demi keamanan log.',
      en: '`butuh .anu` unlocks vault secrets while logging only masked length and hash indicators.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/brankas-anu',
    unulCode: `datang
butuh .anu
^^ Loader konfigurasi rahasia dari brankas .anu tanpa membocorkan plaintext

ciptakan fungsi cek_rahasia(nama, nilai) maka
    jika nilai != kosong  dan  panjang(nilai) >= 8 maka
        ketik("[OK] " + nama + " termuat (len=" + panjang(nilai) + ", hash=" + hash(nilai) + ")")
        pulang 1
    putus
    ketik("[PERINGATAN] " + nama + " kosong atau terlalu pendek.")
    pulang 0
putus

takdir.hard TOKEN_SIM = "sk_live_unul_99887766"
cek_rahasia("API_GATEWAY_TOKEN", TOKEN_SIM)
pergi`,
  },
  {
    key: 'd3_09_rotasi_token_sesi',
    domain: 'http_auth_kripto',
    title: {
      id: 'Generator & Rotasi Token Sesi Lokal Menggunakan hash(), waktu(), dan acak()',
      en: 'Local Session Token Generator & Rotation via hash(), waktu(), and acak()',
    },
    prompt: {
      id: 'Tulis fungsi rotasi token sesi di UNUL yang menggabungkan ID pengguna, stempel waktu(), angka acak(), dan garam takdir.hard lalu menyimpannya ke sesi.imah.',
      en: 'Write an UNUL session token rotation helper combining user ID, waktu(), acak(), and a takdir.hard salt, saved to sesi.imah.',
    },
    intro: {
      id: 'Setiap rotasi menghasilkan digest sesi baru yang unik dan menyimpan token aktif terbaru ke `sesi_aktif.imah`.',
      en: 'Each rotation generates a fresh session digest and persists the active token cleanly.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/rotasi-token',
    unulCode: `datang
^^ Generator dan rotasi token sesi pengguna

takdir.hard GARAM = "SESI_RAHASIA_2026"

ciptakan fungsi terbitkan_token(uid) maka
    pulang hash(uid + ":" + waktu() + ":" + acak(10000, 99999) + ":" + GARAM)
putus

takdir.soft lama = terbitkan_token("usr_402")
takdir.soft baru = terbitkan_token("usr_402")
ekspor({ "uid": "usr_402", "token": baru, "waktu": waktu() }, "sesi_aktif.imah")
ketik("Dicabut: " + lama)
ketik("Aktif  : " + baru)
pergi`,
  },
  {
    key: 'd3_10_enkripsi_ram_pesan',
    domain: 'http_auth_kripto',
    title: {
      id: 'Enkripsi & Dekripsi Pesan Rahasia di RAM Memakai enkripsi() & dekripsi()',
      en: 'In-Memory Secret Message Encryption & Decryption via enkripsi() & dekripsi()',
    },
    prompt: {
      id: 'Buatkan contoh menengah UNUL yang mengenkripsi catatan rahasia di memori menggunakan enkripsi() dan memulihkannya dengan dekripsi(), disertai verifikasi kesamaan teks.',
      en: 'Write an intermediate UNUL snippet encrypting an in-memory note with enkripsi(), decrypting with dekripsi(), and asserting round-trip parity.',
    },
    intro: {
      id: 'Berbeda dari `.choe` yang bekerja pada berkas disk, `enkripsi()` dan `dekripsi()` memproses string langsung di RAM.',
      en: 'Unlike `.choe` file sealing, `enkripsi()` and `dekripsi()` transform string payloads directly in memory.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/enkripsi-ram',
    unulCode: `datang
^^ Enkripsi dan dekripsi teks langsung di RAM

takdir.hard KUNCI = "KunciSesiTim77"
takdir.soft asli = "Jadwal rilis server: Jumat 21:00 WIB"

takdir.soft sandi = enkripsi(asli, KUNCI)
takdir.soft pulih = dekripsi(sandi, KUNCI)

ketik("Panjang sandi: " + panjang(sandi))
jika pulih == asli maka
    ketik("[VERIFIED] Pulih identik: " + pulih)
lain maka
    ketik("[GALAT] Hasil dekripsi tidak cocok.")
putus
pergi`,
  },
  {
    key: 'd3_11_cek_integritas_checksum',
    domain: 'http_auth_kripto',
    title: {
      id: 'Verifikator Integritas Berkas Rilis Memakai Daftar Checksum hash()',
      en: 'Release Artifact Integrity Verifier Using hash() Checksum Manifest',
    },
    prompt: {
      id: 'Buatkan skrip pemeriksa integritas berkas di UNUL yang membuat manifes checksum hash() untuk beberapa berkas lalu mendeteksi jika ada berkas yang berubah.',
      en: 'Build an UNUL file integrity verifier generating a hash() checksum manifest for multiple files and detecting tampering.',
    },
    intro: {
      id: 'Membandingkan `hash(baca(berkas))` terhadap nilai referensi memudahkan deteksi korupsi atau perubahan tak sah.',
      en: 'Comparing `hash(baca(file))` against recorded digests catches corruption or unauthorized edits.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/verifikasi-checksum',
    unulCode: `datang
untuk array.dinamis
^^ Verifikasi integritas berkas rilis menggunakan hash()

tulis("artefak_a.txt", "versi=2.4.0\n")
tulis("artefak_b.txt", "modul=enki_core\n")

takdir.soft berkas = ["artefak_a.txt", "artefak_b.txt"]
takdir.soft ref = [hash(baca("artefak_a.txt")), hash(baca("artefak_b.txt"))]
tulis("artefak_b.txt", "modul=diubah\n")

takdir.soft i = 1
siklus selama i <= panjang(berkas) maka
    jika hash(baca(berkas[i])) == ref[i] maka
        ketik("[UTUH] " + berkas[i])
    lain maka
        ketik("[BERUBAH] " + berkas[i])
    putus
    i = i + 1
putus
pergi`,
  },
  {
    key: 'd3_12_uptime_monitor_http',
    domain: 'http_auth_kripto',
    title: {
      id: 'Monitor Kesehatan (Health Check) 3 Endpoint HTTP dengan Ringkasan Status',
      en: '3-Endpoint HTTP Health Check Monitor with Availability Summary',
    },
    prompt: {
      id: 'Tulis utilitas health check menengah di UNUL yang memeriksa 3 URL layanan menggunakan ambil() dalam coba/tabu lalu menampilkan rasio layanan aktif.',
      en: 'Write an intermediate UNUL health checker probing 3 HTTP URLs via ambil() inside coba/tabu and reporting uptime ratio.',
    },
    intro: {
      id: 'Setiap endpoint diuji secara terisolasi dalam `coba/tabu` sehingga kegagalan satu layanan tidak menghentikan layanan lainnya.',
      en: 'Isolating each probe in `coba/tabu` ensures one down service never halts remaining checks.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/uptime-monitor',
    unulCode: `datang
untuk array.dinamis
^^ Monitor kesehatan 3 endpoint HTTP

takdir.soft nama = ["Gateway API", "Docs Portal", "Webhook Echo"]
takdir.soft url = ["https://httpbin.org/status/200", "https://httpbin.org/get", "https://httpbin.org/uuid"]

takdir.soft sehat = 0
takdir.soft i = 1
siklus selama i <= panjang(url) maka
    coba
        takdir.soft res = ambil(url[i])
        sehat = sehat + 1
        ketik("[UP]   " + nama[i] + " (" + panjang(res) + "B)")
    tabu melanggar galat maka
        ketik("[DOWN] " + nama[i] + " -> " + galat)
    pasrah
    i = i + 1
putus
ketik("Uptime: " + sehat + "/" + panjang(url) + " aktif.")
pergi`,
  },
  {
    key: 'd3_13_masking_pii_log',
    domain: 'http_auth_kripto',
    title: {
      id: 'Penyamar Data Pribadi (PII Masker) untuk Email & Telepon Sebelum Simpan Log',
      en: 'PII Data Masker for Emails & Phone Numbers Before Writing Logs',
    },
    prompt: {
      id: 'Buatkan fungsi sanitasi PII di UNUL yang menyamarkan alamat email dan nomor telepon pelanggan sebelum dicatat ke berkas log audit.',
      en: 'Create UNUL PII masking helpers redacting customer email local-parts and phone numbers before writing audit logs.',
    },
    intro: {
      id: 'Memecah email dengan `pecah_teks(..., "@")` menjaga domain tetap terlihat untuk debugging sambil melindungi identitas pengguna.',
      en: 'Splitting on `"@"` preserves the domain for diagnostics while hiding user handles.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/masking-pii',
    unulCode: `datang
untuk array.dinamis
^^ Penyamaran data pribadi (PII) sebelum pencatatan log

ciptakan fungsi samarkan_email(email) maka
    takdir.soft b = pecah_teks(email, "@")
    jika panjang(b) == 2 maka pulang "***@" + b[2] putus
    pulang "[EMAIL-INVALID]"
putus

ciptakan fungsi samarkan_hp(nomor) maka
    pulang "****-" + hash(ganti_teks(nomor, "-", ""))
putus

takdir.soft log_aman = "User=" + samarkan_email("sari@contoh.id") + " | HP=" + samarkan_hp("0812-8899-1122")
tulis("audit_bersih.log", log_aman + "\n")
ketik("Tercatat aman: " + log_aman)
pergi`,
  },
  {
    key: 'd3_14_generator_sandi_acak',
    domain: 'http_auth_kripto',
    title: {
      id: 'Generator Sandi Acak Kuat Memakai acak() & Uji Kekuatan Regex cocok()',
      en: 'Strong Random Password Generator Using acak() & cocok() Strength Check',
    },
    prompt: {
      id: 'Tulis generator kata sandi acak di UNUL memakai acak() dari kumpulan karakter beragam lalu verifikasi kekuatannya dengan fungsi cocok().',
      en: 'Write an UNUL random password generator picking characters via acak() and verifying complexity rules with cocok().',
    },
    intro: {
      id: 'Mengambil elemen dari 4 kelompok karakter menjamin sandi selalu memenuhi kebijakan keamanan dasar.',
      en: 'Drawing across uppercase, lowercase, digit, and symbol pools guarantees baseline complexity.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/generator-sandi',
    unulCode: `datang
untuk array.dinamis
^^ Generator sandi acak dan validator kekuatan kata sandi

takdir.soft besar = ["A", "C", "E", "G", "K", "M", "P", "R"]
takdir.soft kecil = ["b", "d", "f", "h", "j", "n", "q", "v"]
takdir.soft angka = ["2", "3", "4", "5", "6", "7", "8", "9"]
takdir.soft simbol = ["!", "@", "#", "%", "&", "*"]

takdir.soft sandi = ""
effort 3 kali maka
    sandi = sandi + besar[acak(1, panjang(besar))]
    sandi = sandi + kecil[acak(1, panjang(kecil))]
    sandi = sandi + angka[acak(1, panjang(angka))]
    sandi = sandi + simbol[acak(1, panjang(simbol))]
putus

takdir.soft kuat = jika panjang(sandi) >= 12 dan cocok(sandi, "[A-Z]") == 1 dan cocok(sandi, "[0-9]") == 1 maka 1 lain 0
takdir.soft status_sandi = jika kuat == 1 maka "KUAT" lain "ULANG"
ketik("Sandi: " + sandi + " | Status: " + status_sandi)
pergi`,
  },
  {
    key: 'd3_15_kapsul_biner_imah',
    domain: 'http_auth_kripto',
    title: {
      id: 'Pengarsip Berkas Biner Mini ke Kapsul .imah Memakai baca_biner() + Base64',
      en: 'Mini Binary File Archiver to .imah Capsule via baca_biner() + Base64',
    },
    prompt: {
      id: 'Buatkan program UNUL menengah yang membaca berkas lewat baca_biner(), mengodekannya ke Base64, menyimpan ke kapsul .imah, lalu memulihkannya kembali.',
      en: 'Create an intermediate UNUL archiver reading a file with baca_biner(), encoding as Base64 into .imah, and restoring it cleanly.',
    },
    intro: {
      id: 'Transmutasi `baca_biner()` ke Base64 memungkinkan aset biner kecil disimpan aman di dalam berkas `.imah`.',
      en: 'Encoding `baca_biner()` payloads as Base64 lets small binary assets live cleanly inside `.imah` capsules.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/kapsul-biner-imah',
    unulCode: `datang
^^ Arsip berkas ke kapsul .imah berbasis baca_biner() & Base64

tulis("aset_ikon.dat", "UNUL-BIN-HEADER-V1")
coba
    takdir.soft b64 = ke_base64(baca_biner("aset_ikon.dat"))
    ekspor({ "berkas": "aset_ikon.dat", "payload_b64": b64, "checksum": hash(b64) }, "kapsul_aset.imah")
    takdir.soft muat = impor("kapsul_aset.imah")
    tulis_biner("aset_pulih.dat", dari_base64(muat.payload_b64))
    ketik("[OK] Pulih. Checksum=" + muat.checksum)
tabu melanggar galat maka
    ketik("[GALAT] " + galat)
pasrah
pergi`,
  },
  {
    key: 'd3_16_rbac_cli_peran',
    domain: 'http_auth_kripto',
    title: {
      id: 'Penjaga Kontrol Akses Berbasis Peran (RBAC) untuk Perintah CLI',
      en: 'Role-Based Access Control (RBAC) Guard for CLI Commands',
    },
    prompt: {
      id: 'Tulis fungsi penjaga izin RBAC menengah di UNUL yang menentukan apakah peran (admin, editor, tamu) berhak menjalankan aksi baca, tulis, atau hapus.',
      en: 'Write an intermediate UNUL RBAC authorization guard deciding whether admin, editor, or guest roles may execute read, write, or delete commands.',
    },
    intro: {
      id: 'Aturan izin dipusatkan pada satu fungsi `boleh_aksi(peran, aksi)` sehingga tidak tersebar di banyak cabang bisnis.',
      en: 'Centralizing permissions in `boleh_aksi(role, action)` keeps authorization auditable and consistent.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/menengah/rbac-cli',
    unulCode: `datang
untuk array.dinamis
^^ Kontrol akses berbasis peran (RBAC) untuk perintah CLI

ciptakan fungsi boleh_aksi(peran, aksi) maka
    takdir.soft p = peran |> huruf_kecil()
    takdir.soft a = aksi |> huruf_kecil()
    jika p == "admin" maka pulang 1 putus
    jika p == "editor" dan a == "baca" maka pulang 1 putus
    jika p == "editor" dan a == "tulis" maka pulang 1 putus
    jika p == "tamu" dan a == "baca" maka pulang 1 putus
    pulang 0
putus

takdir.soft peran = ["admin", "editor", "editor", "tamu"]
takdir.soft aksi = ["hapus", "tulis", "hapus", "baca"]
takdir.soft i = 1
siklus selama i <= panjang(peran) maka
    takdir.soft status_izin = jika boleh_aksi(peran[i], aksi[i]) == 1 maka "IZIN" lain "TOLAK"
    ketik(peran[i] + ":" + aksi[i] + " => " + status_izin)
    i = i + 1
putus
pergi`,
  },
];

export const DEEP_STATIC_V9_CODEGEN_PART_A: DatasetEntry[] = compileV9CodeGenArchetypes(
  ARCHETYPES_PART_A,
  1
);
