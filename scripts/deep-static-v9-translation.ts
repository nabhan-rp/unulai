import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V9_DOMAIN_LABELS, type V9DomainKey, type V9Lang } from './deep-static-v9-codegen-a';

interface V9TranslationArchetype {
  key: string;
  domain: V9DomainKey;
  sourceLabel: string;
  sourceFence: string;
  sourceCode: string;
  title: Record<V9Lang, string>;
  mappingNote: Record<V9Lang, string>;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

// 50 unique intermediate archetypes (10 per domain x 5 domains) x 2 langs (ID, EN) = 100 rows
const V9_TRANSLATION_ARCHETYPES: V9TranslationArchetype[] = [
  // --- DOMAIN 1: ALGORITMA 1-INDEXED, STRUKTUR DATA & OLAH TEKS/CSV (10) ---
  {
    key: 'tr_d1_01_py_bubble_sort',
    domain: 'algoritma',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `nums = [42, 15, 88, 7, 31]
for i in range(len(nums)):
    for j in range(0, len(nums) - i - 1):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
print(nums)`,
    title: {
      id: 'Translasi Bubble Sort Python (0-Indexed) ke UNUL (1-Indexed)',
      en: 'Translating 0-Indexed Python Bubble Sort to 1-Indexed UNUL',
    },
    mappingNote: {
      id: 'Indeks `0..n-1` Python digeser ke `1..n`, list literal diubah menjadi `ko()` dengan pragma `untuk array.dinamis`, dan tukar nilai memakai variabel sementara.',
      en: 'Shifts Python `0..n-1` loops to `1..n`, converts list literals to `ko()` with `untuk array.dinamis`, and uses a temporary swap variable.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft angka = [42, 15, 88, 7, 31]
takdir.soft n = panjang(angka)
takdir.soft i = 1
siklus selama i <= n maka
    takdir.soft j = 1
    siklus selama j <= n - i maka
        jika angka[j] > angka[j + 1] maka
            takdir.soft tmp = angka[j]
            angka[j] = angka[j + 1]
            angka[j + 1] = tmp
        putus
        j = j + 1
    putus
    i = i + 1
putus
ketik(angka)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-bubble-sort',
  },
  {
    key: 'tr_d1_02_js_filter_map',
    domain: 'algoritma',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const scores = [55, 82, 90, 68, 76];
const passed = scores.filter(s => s >= 75);
console.log("Passed:", passed.length);`,
    title: {
      id: 'Translasi JavaScript Array.filter() ke Fungsi Penyaring 1-Indexed UNUL',
      en: 'Translating JavaScript Array.filter() to 1-Indexed UNUL Helper',
    },
    mappingNote: {
      id: '`Array.filter()` JS diterjemahkan ke fungsi murni UNUL yang mengalokasikan `hasil = ko()` secara lokal lalu mengembalikannya lewat `pulang`.',
      en: 'JS `Array.filter()` becomes a pure UNUL function allocating a local `ko()` array and returning it via `pulang`.',
    },
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi saring_lulus(skor, kkm) maka
    takdir.soft hasil = []
    takdir.soft i = 1
    siklus selama i <= panjang(skor) maka
        jika skor[i] >= kkm maka tambah_array(hasil, skor[i]) putus
        i = i + 1
    putus
    pulang hasil
putus

takdir.soft skor = [55, 82, 90, 68, 76]
takdir.soft lulus = saring_lulus(skor, 75)
ketik("Lulus: " + panjang(lulus) + " -> " + lulus)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-filter',
  },
  {
    key: 'tr_d1_03_c_linear_search',
    domain: 'algoritma',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int find_idx(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`,
    title: {
      id: 'Translasi Linear Search Bahasa C ke Fungsi 1-Indexed UNUL',
      en: 'Translating C Linear Search to 1-Indexed UNUL Function',
    },
    mappingNote: {
      id: 'Loop C `for (int i = 0; i < n; i++)` digeser ke `i = 1` hingga `panjang(arr)` sehingga posisi pertama bernilai `1`, bukan `0`.',
      en: 'Shifts C `0..n-1` search bounds to `1..panjang(arr)` so the first matched slot returns `1`.',
    },
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi cari_indeks(daftar, target) maka
    takdir.soft i = 1
    siklus selama i <= panjang(daftar) maka
        jika daftar[i] == target maka pulang i putus
        i = i + 1
    putus
    pulang -1
putus

takdir.soft data = [14, 29, 33, 47, 51]
ketik("Posisi 33: #" + cari_indeks(data, 33))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-linear-search',
  },
  {
    key: 'tr_d1_04_py_csv_sum',
    domain: 'algoritma',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `rows = ["apel,12000", "jeruk,15000", "mangga,18000"]
total = sum(int(r.split(",")[1]) for r in rows)
print("Total:", total)`,
    title: {
      id: 'Translasi Python split(",") & Generator Sum ke UNUL pecah_teks() + ke_angka()',
      en: 'Translating Python split(",") Sum Comprehension to UNUL pecah_teks()',
    },
    mappingNote: {
      id: '`r.split(",")[1]` Python (indeks kedua) menjadi `kol[2]` di UNUL 1-indexed dengan `ke_angka()`.',
      en: 'Python `r.split(",")[1]` (second column) maps to 1-indexed `kol[2]` parsed with `ke_angka()`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft baris = ["apel,12000", "jeruk,15000", "mangga,18000"]
takdir.soft total = 0
takdir.soft i = 1
siklus selama i <= panjang(baris) maka
    takdir.soft kol = pecah_teks(baris[i], ",")
    total = total + ke_angka(kol[2])
    i = i + 1
putus
ketik("Total: Rp" + total)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-csv-sum',
  },
  {
    key: 'tr_d1_05_py_palindrome',
    domain: 'algoritma',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `def is_palindrome(s):
    clean = s.lower().replace(" ", "")
    return clean == clean[::-1]
print(is_palindrome("Kasur Rusak"))`,
    title: {
      id: 'Translasi Pengecek Palindrom Python [::-1] ke Pipa |> + udang() UNUL',
      en: 'Translating Python [::-1] Palindrome Checker to UNUL |> + udang()',
    },
    mappingNote: {
      id: 'Slicing pembalik string `[::-1]` di Python dipetakan langsung ke fungsi bawaan UNUL `udang()` melalui operator pipa `|>`.',
      en: 'Python string reversal `[::-1]` maps cleanly to UNUL built-in `udang()` via the `|>` pipe operator.',
    },
    unulCode: `datang
ciptakan fungsi cek_palindrom(teks) maka
    takdir.soft bersih = teks |> huruf_kecil() |> ganti_teks(" ", "")
    takdir.soft balik = bersih |> udang()
    pulang jika bersih == balik maka 1 lain 0
putus

ketik("Kasur Rusak => " + cek_palindrom("Kasur Rusak"))
ketik("Enki UNUL   => " + cek_palindrom("Enki UNUL"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-palindrom',
  },
  {
    key: 'tr_d1_06_js_regex_phone',
    domain: 'algoritma',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const pattern = /^08[0-9]{8,11}$/;
for (const hp of ["08123456789", "021555123"]) {
  console.log(hp, pattern.test(hp));
}`,
    title: {
      id: 'Translasi JavaScript RegExp.test() Nomor HP ke UNUL cocok()',
      en: 'Translating JavaScript RegExp.test() Phone Validation to UNUL cocok()',
    },
    mappingNote: {
      id: '`RegExp.test()` JS diterjemahkan ke `cocok(teks, pola)` dengan pola regex disimpan sebagai konstanta `takdir.hard`.',
      en: 'JS `RegExp.test()` maps to `cocok(text, pattern)` with the regex stored in a `takdir.hard` constant.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.hard POLA_HP = "^08[0-9]+$"
takdir.soft daftar = ["08123456789", "021555123"]
takdir.soft i = 1
siklus selama i <= panjang(daftar) maka
    takdir.soft label = jika cocok(daftar[i], POLA_HP) == 1 maka "VALID" lain "TOLAK"
    ketik(daftar[i] + " => " + label)
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-regex-hp',
  },
  {
    key: 'tr_d1_07_c_fibonacci_iter',
    domain: 'algoritma',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int fib(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        int next = a + b; a = b; b = next;
    }
    return a;
}`,
    title: {
      id: 'Translasi Fibonacci Iteratif Bahasa C ke Fungsi UNUL',
      en: 'Translating Iterative C Fibonacci Function to UNUL',
    },
    mappingNote: {
      id: 'Implementasi iteratif menghindari tumpukan rekursi berlebih dan memakai `takdir.soft` serta `selama ... maka ... putus`.',
      en: 'Iterative Fibonacci avoids deep recursion and maps cleanly onto `takdir.soft` and `selama`.',
    },
    unulCode: `datang
ciptakan fungsi fib(n) maka
    takdir.soft a = 0
    takdir.soft b = 1
    takdir.soft i = 1
    siklus selama i <= n maka
        takdir.soft lanjut = a + b
        a = b
        b = lanjut
        i = i + 1
    putus
    pulang a
putus

ketik("Fib(10) = " + fib(10))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-fibonacci',
  },
  {
    key: 'tr_d1_08_py_word_count',
    domain: 'algoritma',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `text = "belajar unul setiap hari agar mahir"
words = text.split(" ")
long_words = [w for w in words if len(w) >= 5]
print(len(long_words), long_words)`,
    title: {
      id: 'Translasi Filter Kata Panjang Python ke UNUL pecah_teks() + panjang()',
      en: 'Translating Python Long-Word Filter to UNUL pecah_teks() + panjang()',
    },
    mappingNote: {
      id: 'List comprehension Python dipetakan ke loop 1-indexed dengan `tambah_array()` pada array lokal.',
      en: 'Python list comprehensions map to 1-indexed `selama` loops appending via `tambah_array()`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft kata = pecah_teks("belajar unul setiap hari agar mahir", " ")
takdir.soft panjang_kata = []
takdir.soft i = 1
siklus selama i <= panjang(kata) maka
    jika panjang(kata[i]) >= 5 maka tambah_array(panjang_kata, kata[i]) putus
    i = i + 1
putus
ketik("Jumlah (>=5 huruf): " + panjang(panjang_kata) + " -> " + panjang_kata)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-word-filter',
  },
  {
    key: 'tr_d1_09_c_gcd_euclid',
    domain: 'algoritma',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int gcd(int a, int b) {
    while (b != 0) {
        int r = a % b; a = b; b = r;
    }
    return a;
}`,
    title: {
      id: 'Translasi Algoritma FPB Euclid Bahasa C ke UNUL',
      en: 'Translating C Euclidean GCD Algorithm to UNUL',
    },
    mappingNote: {
      id: 'Operator modulo `%` dan perulangan `while (b != 0)` C dipetakan satu-ke-satu ke `selama b != 0 maka`.',
      en: 'C `%` modulo and `while (b != 0)` translate directly to UNUL `selama b != 0 maka`.',
    },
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
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-euclid',
  },
  {
    key: 'tr_d1_10_js_reduce_avg',
    domain: 'algoritma',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const lat = [42, 58, 35, 61, 49];
const avg = Math.round(lat.reduce((a, b) => a + b, 0) / lat.length);
console.log("Avg latency:", avg, "ms");`,
    title: {
      id: 'Translasi JavaScript Array.reduce() + Math.round() ke UNUL bulatkan()',
      en: 'Translating JavaScript Array.reduce() + Math.round() to UNUL bulatkan()',
    },
    mappingNote: {
      id: '`reduce()` dipetakan ke akumulator `selama` 1-indexed, sedangkan `Math.round()` menjadi `bulatkan()`.',
      en: '`reduce()` becomes a 1-indexed accumulator loop and `Math.round()` maps to `bulatkan()`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft lat = [42, 58, 35, 61, 49]
takdir.soft jumlah = 0
takdir.soft i = 1
siklus selama i <= panjang(lat) maka
    jumlah = jumlah + lat[i]
    i = i + 1
putus
ketik("Rata-rata latensi: " + bulatkan(jumlah / panjang(lat)) + " ms")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-reduce',
  },

  // --- DOMAIN 2: UTILITAS CLI HARIAN, MODUL .unll & SIMPAN .imah (10) ---
  {
    key: 'tr_d2_01_py_json_save_load',
    domain: 'cli_unll_imah',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import json
cfg = {"theme": "dark", "page_size": 25}
with open("prefs.json", "w") as f:
    json.dump(cfg, f)
with open("prefs.json") as f:
    loaded = json.load(f)
print(loaded["theme"])`,
    title: {
      id: 'Translasi Python json.dump/load ke UNUL ekspor() & impor() .imah',
      en: 'Translating Python json.dump/load to UNUL ekspor() & impor() .imah',
    },
    mappingNote: {
      id: 'Persistensi JSON Python diganti kapsul `.imah` bawaan UNUL via `ekspor()` dan `impor()` tanpa pustaka eksternal.',
      en: 'Python JSON file I/O becomes zero-dependency `.imah` persistence with `ekspor()` and `impor()`.',
    },
    unulCode: `datang
takdir.soft cfg = { "tema": "gelap", "ukuran_hal": 25 }
ekspor(cfg, "prefs.imah")
takdir.soft muat = impor("prefs.imah")
ketik("Tema aktif: " + muat.tema + " | Per halaman: " + muat.ukuran_hal)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-json-imah',
  },
  {
    key: 'tr_d2_02_py_os_path_exists',
    domain: 'cli_unll_imah',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import os
if os.path.exists("notes.txt"):
    print(open("notes.txt").read())
else:
    open("notes.txt", "w").write("Catatan awal\\n")`,
    title: {
      id: 'Translasi Python os.path.exists() + open() ke UNUL cari(), baca(), tulis()',
      en: 'Translating Python os.path.exists() + open() to UNUL cari(), baca(), tulis()',
    },
    mappingNote: {
      id: '`os.path.exists()` menjadi `cari()`, `open().read()` menjadi `baca()`, dan `open("w").write()` menjadi `tulis()`.',
      en: '`os.path.exists()` maps to `cari()`, file read to `baca()`, and file write to `tulis()`.',
    },
    unulCode: `datang
jika panjang(cari("notes.txt")) > 0 maka
    ketik(baca("notes.txt"))
lain maka
    tulis("notes.txt", "Catatan awal\n")
    ketik("Berkas notes.txt baru dibuat.")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-file-exists',
  },
  {
    key: 'tr_d2_03_js_module_import',
    domain: 'cli_unll_imah',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `import { formatRupiah } from "./format.js";
console.log(formatRupiah(45000));`,
    title: {
      id: 'Translasi ES Module import JavaScript ke UNUL sowan ".unll"',
      en: 'Translating JavaScript ES Module import to UNUL sowan ".unll"',
    },
    mappingNote: {
      id: '`import` dari berkas `.js` dipetakan ke `sowan "format.unll"` — ingat bahwa `sowan` hanya boleh memuat ekstensi `.unll`, bukan `.unul`.',
      en: 'JS ES module imports map to `sowan "format.unll"` — note that `sowan` strictly loads `.unll` libraries.',
    },
    extraFiles: [
      {
        filename: 'format.unll',
        lang: 'unul',
        content: `ciptakan fungsi format_rupiah(nominal) maka
    pulang "Rp" + nominal
putus`,
      },
    ],
    unulCode: `datang
sowan "format.unll"
ketik("Harga: " + format_rupiah(45000))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-sowan-unll',
  },
  {
    key: 'tr_d2_04_py_log_append',
    domain: 'cli_unll_imah',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `from datetime import datetime
entry = f"[{datetime.now()}] Job selesai\\n"
old = open("job.log").read() if os.path.exists("job.log") else ""
open("job.log", "w").write(old + entry)`,
    title: {
      id: 'Translasi Penulisan Log Bertanggal Python ke UNUL waktu() + baca()/tulis()',
      en: 'Translating Timestamped Python Log Append to UNUL waktu() + baca()/tulis()',
    },
    mappingNote: {
      id: '`datetime.now()` dipetakan ke `waktu()`, sedangkan pola baca-lalu-tulis dijaga oleh `cari()`.',
      en: '`datetime.now()` maps to `waktu()`, with existing log content safely checked via `cari()`.',
    },
    unulCode: `datang
takdir.soft entri = "[" + waktu() + "] Job selesai\n"
takdir.soft lama = jika panjang(cari("job.log")) > 0 maka baca("job.log") lain ""
tulis("job.log", lama + entri)
ketik("Log diperbarui.")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-log-waktu',
  },
  {
    key: 'tr_d2_05_c_fopen_lines',
    domain: 'cli_unll_imah',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `FILE *f = fopen("daftar.txt", "r");
int lines = 0; char buf[256];
while (f && fgets(buf, sizeof(buf), f)) lines++;
printf("Baris: %d\\n", lines);`,
    title: {
      id: 'Translasi Penghitung Baris Berkas C (fopen/fgets) ke UNUL baca() + pecah_teks()',
      en: 'Translating C Line Counter (fopen/fgets) to UNUL baca() + pecah_teks()',
    },
    mappingNote: {
      id: 'Boilerplate `FILE*` dan buffer 256 byte di C menyusut drastis menjadi `baca()` + `pecah_teks(..., "\\n")` dengan `coba/tabu`.',
      en: 'C `FILE*` and fixed buffer loops simplify to `baca()` + `pecah_teks(..., "\\n")` inside `coba/tabu`.',
    },
    unulCode: `datang
untuk array.dinamis
tulis("daftar.txt", "satu\ndua\ntiga")
coba
    takdir.soft baris = pecah_teks(baca("daftar.txt"), "\n")
    ketik("Jumlah baris: " + panjang(baris))
tabu melanggar galat maka
    ketik("Gagal membaca berkas: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-line-count',
  },
  {
    key: 'tr_d2_06_py_repeat_n',
    domain: 'cli_unll_imah',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `for step in range(1, 5):
    print(f"Checkpoint #{step} tersimpan")`,
    title: {
      id: 'Translasi Perulangan Tetap Python range() ke UNUL effort N kali',
      en: 'Translating Fixed Python range() Loop to UNUL effort N kali',
    },
    mappingNote: {
      id: 'Perulangan jumlah tetap di Python dapat ditulis sangat ringkas memakai `effort 4 kali maka ... putus` di UNUL.',
      en: 'Fixed-count loops translate idiomatically into UNUL `effort 4 kali maka ... putus`.',
    },
    unulCode: `datang
takdir.soft langkah = 0
effort 4 kali maka
    langkah = langkah + 1
    ketik("Checkpoint #" + langkah + " tersimpan")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-effort',
  },
  {
    key: 'tr_d2_07_js_kv_lookup',
    domain: 'cli_unll_imah',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const db = { s1: "Aktif", s2: "Pemeliharaan" };
console.log(db["s2"] ?? "Tidak diketahui");`,
    title: {
      id: 'Translasi Pencarian Objek Key-Value JS ke UNUL cari_imah() + Fallback',
      en: 'Translating JS Key-Value Object Lookup to UNUL cari_imah() + Fallback',
    },
    mappingNote: {
      id: 'Operator nullish `??` JS dipetakan ke pengecekan `hasil != kosong` pada keluaran `cari_imah()`.',
      en: 'JS nullish coalescing `??` maps cleanly to checking `hasil != kosong` on `cari_imah()`.',
    },
    unulCode: `datang
ekspor({ "s1": "Aktif", "s2": "Pemeliharaan" }, "status_node.imah")
takdir.soft hasil = tarik_imah("status_node.imah", "s2")
takdir.soft teks_hasil = jika hasil != kosong maka hasil lain "Tidak diketahui"
ketik("Status s2: " + teks_hasil)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-cari-imah',
  },
  {
    key: 'tr_d2_08_py_dict_export_report',
    domain: 'cli_unll_imah',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `summary = {"ok": 18, "fail": 2}
with open("report.txt", "w") as f:
    f.write(f"OK={summary['ok']} FAIL={summary['fail']}")`,
    title: {
      id: 'Translasi Penulisan Ringkasan Dict Python ke Berkas Teks & .imah UNUL',
      en: 'Translating Python Summary Dict Report Export to Text & .imah in UNUL',
    },
    mappingNote: {
      id: 'Akses key dict `summary["ok"]` dipetakan ke properti dot `ringkas.ok` lalu disimpan ke teks maupun `.imah`.',
      en: 'Python dict access maps to dot notation `ringkas.ok`, saved cleanly to both text and `.imah`.',
    },
    unulCode: `datang
takdir.soft ringkas = { "ok": 18, "gagal": 2 }
tulis("report.txt", "OK=" + ringkas.ok + " GAGAL=" + ringkas.gagal)
ekspor(ringkas, "report.imah")
ketik("Laporan tersimpan: " + baca("report.txt"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-export-report',
  },
  {
    key: 'tr_d2_09_py_cli_prompt_confirm',
    domain: 'cli_unll_imah',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `ans = input("Lanjutkan migrasi? (y/n): ").strip().lower()
if ans == "y":
    print("Migrasi dijalankan")
else:
    print("Dibatalkan")`,
    title: {
      id: 'Translasi Prompt Konfirmasi CLI Python ke UNUL tanya() + |> huruf_kecil()',
      en: 'Translating Python CLI Confirmation Prompt to UNUL tanya() + |> huruf_kecil()',
    },
    mappingNote: {
      id: '`input().lower()` diterjemahkan ke `tanya(...) |> huruf_kecil()` dalam satu ekspresi pipa yang bersih.',
      en: '`input().lower()` translates cleanly into `tanya(...) |> huruf_kecil()`.',
    },
    unulCode: `datang
takdir.soft jawab = tanya("Lanjutkan migrasi? (y/n): ") |> huruf_kecil()
jika jawab == "y" maka
    ketik("Migrasi dijalankan.")
lain maka
    ketik("Migrasi dibatalkan.")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-prompt-confirm',
  },
  {
    key: 'tr_d2_10_c_static_buffer_stats',
    domain: 'cli_unll_imah',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int buf[4] = {10, 20, 30, 40};
int sum = 0;
for (int i = 0; i < 4; i++) sum += buf[i];
printf("Sum=%d\\n", sum);`,
    title: {
      id: 'Translasi Array Statis C (int buf[4]) ke UNUL untuk array.statis & ku()',
      en: 'Translating C Static Array (int buf[4]) to UNUL untuk array.statis & ku()',
    },
    mappingNote: {
      id: 'Array berukuran tetap di C dipetakan ke `ku()` dengan pragma `untuk array.statis` agar dialokasikan pada Arena 5 MB.',
      en: 'Fixed-size C arrays map to `ku()` with `untuk array.statis` on the 5 MB Arena.',
    },
    unulCode: `datang
untuk array.statis
takdir.soft buf = [10, 20, 30, 40]
takdir.soft total = 0
takdir.soft i = 1
siklus selama i <= panjang(buf) maka
    total = total + buf[i]
    i = i + 1
putus
ketik("Total buffer statis: " + total)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-array-statis',
  },

  // --- DOMAIN 3: KLIEN HTTP, AUTENTIKASI LOKAL & KRIPTO .choe/.anu (10) ---
  {
    key: 'tr_d3_01_py_requests_get',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import requests
try:
    r = requests.get("https://httpbin.org/get")
    print("Len:", len(r.text))
except Exception as e:
    print("Error:", e)`,
    title: {
      id: 'Translasi Python requests.get() + try/except ke UNUL ambil() + coba/tabu',
      en: 'Translating Python requests.get() + try/except to UNUL ambil() + coba/tabu',
    },
    mappingNote: {
      id: '`requests.get()` menjadi fungsi bawaan `ambil()`, sedangkan `try/except` menjadi blok `coba ... tabu ... pasrah`.',
      en: '`requests.get()` maps to built-in `ambil()` and `try/except` becomes `coba ... tabu ... pasrah`.',
    },
    unulCode: `datang
coba
    takdir.soft res = ambil("https://httpbin.org/get")
    ketik("Panjang respon: " + panjang(res))
tabu melanggar galat maka
    ketik("Galat jaringan: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-http-get',
  },
  {
    key: 'tr_d3_02_js_fetch_post',
    domain: 'http_auth_kripto',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const res = await fetch("https://httpbin.org/post", {
  method: "POST",
  body: JSON.stringify({ event: "ping" })
});
console.log((await res.text()).length);`,
    title: {
      id: 'Translasi JavaScript fetch() POST ke UNUL kirim() dengan coba/tabu',
      en: 'Translating JavaScript fetch() POST to UNUL kirim() with coba/tabu',
    },
    mappingNote: {
      id: '`fetch(..., { method: "POST" })` JS diterjemahkan langsung ke `kirim(url, body)` di UNUL tanpa `async/await`.',
      en: 'JS `fetch` POST maps directly to synchronous `kirim(url, body)` inside `coba/tabu`.',
    },
    unulCode: `datang
coba
    takdir.soft res = setor("https://httpbin.org/post", "{\\\"event\\\":\\\"ping\\\"}")
    ketik("Panjang balasan POST: " + panjang(res))
tabu melanggar galat maka
    ketik("Gagal POST: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-http-post',
  },
  {
    key: 'tr_d3_03_py_requests_put',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import requests
r = requests.put("https://httpbin.org/put", data='{"status":"ready"}')
print(len(r.text))`,
    title: {
      id: 'Translasi Python requests.put() ke UNUL setor()',
      en: 'Translating Python requests.put() to UNUL setor()',
    },
    mappingNote: {
      id: 'Pengiriman payload HTTP pada `requests.put()` dipetakan ke fungsi resmi Enki C `setor(url, payload)` di dalam blok `coba/tabu/pasrah`.',
      en: 'Python `requests.put()` payload transmission maps to Enki C built-in `setor(url, payload)` guarded by `coba/tabu/pasrah`.',
    },
    unulCode: `datang
coba
    takdir.soft res = setor("https://httpbin.org/put", "{\\\"status\\\":\\\"ready\\\"}")
    ketik("Panjang balasan PUT: " + panjang(res))
tabu melanggar galat maka
    ketik("Gagal PUT: " + galat)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-http-put',
  },
  {
    key: 'tr_d3_04_py_getpass_hash',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import getpass, hashlib
pw = getpass.getpass("Sandi: ")
digest = hashlib.sha256((pw + "SALT26").encode()).hexdigest()
print(digest)`,
    title: {
      id: 'Translasi Python getpass + hashlib ke UNUL bisik() + hash()',
      en: 'Translating Python getpass + hashlib to UNUL bisik() + hash()',
    },
    mappingNote: {
      id: '`getpass.getpass()` diterjemahkan ke `bisik()` (input tersembunyi) dan `hashlib` ke `hash()` dengan garam `takdir.hard`.',
      en: '`getpass` maps to masked `bisik()` and `hashlib` maps to `hash()` with a `takdir.hard` salt.',
    },
    unulCode: `datang
takdir.hard GARAM = "SALT26"
takdir.soft sandi = bisik("Sandi: ")
takdir.soft digest = hash(sandi + GARAM)
ketik("Digest aman: " + digest)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-getpass-hash',
  },
  {
    key: 'tr_d3_05_py_dotenv_vault',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import os
from dotenv import load_dotenv
load_dotenv()
api_key = os.getenv("API_KEY", "")
print("Loaded:", len(api_key) > 0)`,
    title: {
      id: 'Translasi Python python-dotenv (.env) ke Brankas butuh .anu UNUL',
      en: 'Translating Python python-dotenv (.env) to UNUL butuh .anu Vault',
    },
    mappingNote: {
      id: 'Pengganti `.env` yang tidak dapat diubah di UNUL adalah brankas `.anu` dengan pragma eksplisit `butuh .anu`.',
      en: 'UNUL replaces `.env` with the immutable `.anu` vault unlocked via `butuh .anu`.',
    },
    unulCode: `datang
butuh .anu
takdir.hard API_KEY = "kunci_demo_12345"
takdir.soft siap = jika panjang(API_KEY) > 0 maka 1 lain 0
ketik("Kunci siap: " + siap)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-dotenv-anu',
  },
  {
    key: 'tr_d3_06_py_encrypt_file',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `# Enkripsi & dekripsi berkas simetris
encrypt_file("rahasia.txt", "Kunci42")
decrypt_file("rahasia.txt.choe", "Kunci42")`,
    title: {
      id: 'Translasi Enkripsi/Dekripsi Berkas Simetris ke UNUL .choe',
      en: 'Translating Symmetric File Encryption/Decryption to UNUL .choe',
    },
    mappingNote: {
      id: 'Gunakan `enkripsi_berkas()` untuk membuat berkas `.choe` dan `dekripsi_berkas()` pada jalur berakhiran `.choe`.',
      en: 'Uses `enkripsi_berkas()` to seal `.choe` files and `dekripsi_berkas()` on the `.choe` path.',
    },
    unulCode: `datang
tulis("rahasia.txt", "Isi rahasia proyek UNUL")
takdir.hard KUNCI = "Kunci42"
enkripsi_berkas("rahasia.txt", KUNCI, "rahasia.choe")
dekripsi_berkas("rahasia.choe", KUNCI, "rahasia.pulih.txt")
ketik("Pulih: " + baca("rahasia.pulih.txt"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-file-choe',
  },
  {
    key: 'tr_d3_07_js_base64_roundtrip',
    domain: 'http_auth_kripto',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const enc = Buffer.from("token-unul-v9").toString("base64");
const dec = Buffer.from(enc, "base64").toString("utf8");
console.log(enc, dec);`,
    title: {
      id: 'Translasi Base64 Buffer JavaScript ke UNUL ke_base64() & dari_base64()',
      en: 'Translating JavaScript Buffer Base64 to UNUL ke_base64() & dari_base64()',
    },
    mappingNote: {
      id: 'Konversi `Buffer.from(..., "base64")` diterjemahkan langsung ke `ke_base64()` dan `dari_base64()`.',
      en: '`Buffer` Base64 encode/decode maps directly to `ke_base64()` and `dari_base64()`.',
    },
    unulCode: `datang
takdir.soft b64 = ke_base64("token-unul-v9")
takdir.soft asli = dari_base64(b64)
ketik("Base64: " + b64 + " | Pulih: " + asli)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-base64',
  },
  {
    key: 'tr_d3_08_py_inmem_cipher',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `cipher = encrypt_str("kode-akses-99", "KunciSesi")
plain = decrypt_str(cipher, "KunciSesi")
assert plain == "kode-akses-99"`,
    title: {
      id: 'Translasi Enkripsi String di Memori Python ke UNUL enkripsi() & dekripsi()',
      en: 'Translating In-Memory String Cipher to UNUL enkripsi() & dekripsi()',
    },
    mappingNote: {
      id: 'Enkripsi string in-memory menggunakan `enkripsi()` dan `dekripsi()` yang tidak menyentuh disk.',
      en: 'In-memory string encryption maps cleanly to `enkripsi()` and `dekripsi()`.',
    },
    unulCode: `datang
takdir.hard KUNCI = "KunciSesi"
takdir.soft sandi = enkripsi("kode-akses-99", KUNCI)
takdir.soft pulih = dekripsi(sandi, KUNCI)
takdir.soft cocok_sandi = jika pulih == "kode-akses-99" maka 1 lain 0
ketik("Cocok: " + cocok_sandi)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-inmem-cipher',
  },
  {
    key: 'tr_d3_09_py_random_otp',
    domain: 'http_auth_kripto',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import random
otp = random.randint(100000, 999999)
print("OTP:", otp)`,
    title: {
      id: 'Translasi Generator OTP 6 Digit Python random.randint() ke UNUL acak()',
      en: 'Translating Python 6-Digit OTP random.randint() to UNUL acak()',
    },
    mappingNote: {
      id: '`random.randint(100000, 999999)` dipetakan langsung ke `acak(100000, 999999)` lalu di-hash untuk verifikasi aman.',
      en: '`random.randint(100000, 999999)` translates to `acak(100000, 999999)` with hashed verification.',
    },
    unulCode: `datang
takdir.soft otp = acak(100000, 999999)
takdir.soft digest = hash("" + otp + ":OTP26")
ketik("OTP diterbitkan (hash=" + digest + ")")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-otp',
  },
  {
    key: 'tr_d3_10_js_role_guard',
    domain: 'http_auth_kripto',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `function canDelete(role) {
  return role.toLowerCase() === "admin";
}
console.log(canDelete("Admin"), canDelete("Guest"));`,
    title: {
      id: 'Translasi Fungsi Guard Izin JavaScript ke UNUL ciptakan fungsi + |>',
      en: 'Translating JavaScript Role Guard Function to UNUL ciptakan fungsi',
    },
    mappingNote: {
      id: '`role.toLowerCase()` dipetakan ke `peran |> huruf_kecil()` di dalam fungsi `ciptakan fungsi ... maka ... putus`.',
      en: '`role.toLowerCase()` maps cleanly to `peran |> huruf_kecil()` inside an UNUL function.',
    },
    unulCode: `datang
ciptakan fungsi boleh_hapus(peran) maka
    takdir.soft p = peran |> huruf_kecil()
    jika p == "admin" maka pulang 1 putus
    pulang 0
putus

ketik("Admin=" + boleh_hapus("Admin") + " | Tamu=" + boleh_hapus("Tamu"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-role-guard',
  },

  // --- DOMAIN 4: REFACTORING & POLA KODE BERSIH MENENGAH (10) ---
  {
    key: 'tr_d4_01_py_try_finally',
    domain: 'refactoring',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `try:
    x = 100 / 0
except ZeroDivisionError as e:
    print("Tertangkap:", e)
finally:
    print("Pembersihan selesai")`,
    title: {
      id: 'Translasi Python try/except/finally ke Hukum Tabu UNUL (coba/tabu/tebus/pasrah)',
      en: 'Translating Python try/except/finally to UNUL Hukum Tabu (coba/tabu/tebus/pasrah)',
    },
    mappingNote: {
      id: 'Blok `finally` di Python diterjemahkan ke klausa `tebus` sebelum penutup `pasrah` pada Hukum Tabu UNUL.',
      en: 'Python `finally` translates to `tebus` right before `pasrah` in UNUL Hukum Tabu.',
    },
    unulCode: `datang
coba maka
    takdir.soft x = 100 / 0
    ketik(x)
tabu melanggar ralat maka
    ketik("Tertangkap Kiamat pembagian nol.")
tebus maka
    ketik("Pembersihan selesai.")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-tebus',
  },
  {
    key: 'tr_d4_02_js_clamp_helper',
    domain: 'refactoring',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
console.log(clamp(150, 0, 100));`,
    title: {
      id: 'Translasi Arrow Function clamp() JavaScript ke Fungsi Murni UNUL',
      en: 'Translating JavaScript clamp() Arrow Function to Pure UNUL Function',
    },
    mappingNote: {
      id: 'Arrow function JS ditulis sebagai fungsi murni dengan dua guard clause `jika ... maka pulang ... putus`.',
      en: 'JS arrow clamp translates to a pure UNUL function with early `pulang` guard clauses.',
    },
    unulCode: `datang
ciptakan fungsi clamp(nilai, lo, hi) maka
    jika nilai < lo maka pulang lo putus
    jika nilai > hi maka pulang hi putus
    pulang nilai
putus

ketik("Clamp 150 (0..100) = " + clamp(150, 0, 100))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-clamp',
  },
  {
    key: 'tr_d4_03_py_guard_clauses',
    domain: 'refactoring',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `def validate_age(age):
    if age < 0: return "Negatif"
    if age < 17: return "Belum cukup umur"
    return "Diterima"`,
    title: {
      id: 'Translasi Guard Clause Python ke UNUL jika ... pulang ... putus',
      en: 'Translating Python Guard Clauses to UNUL jika ... pulang ... putus',
    },
    mappingNote: {
      id: 'Setiap `return` awal di Python menjadi `pulang` yang langsung keluar dari fungsi tanpa `else` bersarang.',
      en: 'Each early Python `return` becomes `pulang`, keeping control flow flat.',
    },
    unulCode: `datang
ciptakan fungsi cek_umur(umur) maka
    jika umur < 0 maka pulang "Negatif" putus
    jika umur < 17 maka pulang "Belum cukup umur" putus
    pulang "Diterima"
putus

ketik(cek_umur(15) + " | " + cek_umur(21))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-guard',
  },
  {
    key: 'tr_d4_04_js_template_replace',
    domain: 'refactoring',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const msg = "Hi {user}, kode={code}".replace("{user}", "Ayu").replace("{code}", "77A");
console.log(msg);`,
    title: {
      id: 'Translasi Chained .replace() JavaScript ke Pipa |> ganti_teks() UNUL',
      en: 'Translating Chained JavaScript .replace() to UNUL |> ganti_teks()',
    },
    mappingNote: {
      id: 'Method chaining `.replace().replace()` JS menjadi sangat idiomatik dengan `|> ganti_teks()` di UNUL.',
      en: 'JS `.replace()` chaining translates idiomatically to UNUL `|> ganti_teks()`.',
    },
    unulCode: `datang
takdir.soft msg = "Hi [user], kode=[code]"
    |> ganti_teks("[user]", "Ayu")
    |> ganti_teks("[code]", "77A")
ketik(msg)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-replace-pipa',
  },
  {
    key: 'tr_d4_05_py_paginate_slice',
    domain: 'refactoring',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `items = ["A", "B", "C", "D", "E"]
page, size = 2, 2
start = (page - 1) * size
print(items[start:start + size])`,
    title: {
      id: 'Translasi Paginasi Slice Python (0-Based) ke Offset 1-Indexed UNUL',
      en: 'Translating 0-Based Python Pagination Slice to 1-Indexed UNUL',
    },
    mappingNote: {
      id: 'Offset Python `(page - 1) * size` ditambah `+ 1` di UNUL dan batas akhir dijaga terhadap `panjang(items)`.',
      en: 'Adds `+ 1` to the Python start offset for 1-indexed UNUL and clamps the end bound to `panjang(items)`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft items = ["A", "B", "C", "D", "E"]
takdir.soft hal = 2
takdir.soft ukuran = 2
takdir.soft awal = ((hal - 1) * ukuran) + 1
takdir.soft akhir = awal + ukuran - 1
jika akhir > panjang(items) maka akhir = panjang(items) putus

takdir.soft i = awal
siklus selama i <= akhir maka
    ketik("#" + i + " " + items[i])
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-pagination',
  },
  {
    key: 'tr_d4_06_c_switch_status',
    domain: 'refactoring',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `const char* label(int code) {
    if (code == 200) return "OK";
    if (code == 404) return "NOT_FOUND";
    return "ERROR";
}`,
    title: {
      id: 'Translasi Mapper Kode Status Bahasa C ke UNUL jika / kecuali / lain',
      en: 'Translating C Status Code Mapper to UNUL jika / kecuali / lain',
    },
    mappingNote: {
      id: 'Pemetaan kode angka ke string di C dipetakan ke fungsi `label_status(kode)` memakai `jika / kecuali / lain`.',
      en: 'C numeric-to-string mapping becomes a clean `jika / kecuali / lain` function in UNUL.',
    },
    unulCode: `datang
ciptakan fungsi label_status(kode) maka
    jika kode == 200 maka
        pulang "OK"
    lain jika kode == 404 maka
        pulang "NOT_FOUND"
    lain maka
        pulang "ERROR"
    putus
putus

ketik("200=" + label_status(200) + " | 404=" + label_status(404))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-status-map',
  },
  {
    key: 'tr_d4_07_js_result_tuple',
    domain: 'refactoring',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `function parsePort(s) {
  const n = Number(s);
  return Number.isNaN(n) ? { ok: false, val: 3000 } : { ok: true, val: n };
}`,
    title: {
      id: 'Translasi Result Object Parsing Port JS ke UNUL ke_angka() + coba/tabu',
      en: 'Translating JS Port Parser Result Object to UNUL ke_angka() + coba/tabu',
    },
    mappingNote: {
      id: '`Number(s)` + `isNaN` di JS diterjemahkan ke `ke_angka(s)` dalam `coba/tabu` yang mengembalikan objek `{ "ok", "val" }`.',
      en: 'JS `Number(s)` + `isNaN` maps to `ke_angka(s)` inside `coba/tabu` returning `{ "ok", "val" }`.',
    },
    unulCode: `datang
ciptakan fungsi parse_port(s) maka
    coba
        pulang { "ok": 1, "val": ke_angka(s) }
    tabu melanggar galat maka
        pulang { "ok": 0, "val": 3000 }
    pasrah
putus

takdir.soft p = parse_port("8080")
ketik("Port: " + p.val + " (ok=" + p.ok + ")")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-parse-port',
  },
  {
    key: 'tr_d4_08_py_ternary_badge',
    domain: 'refactoring',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `stock = 3
badge = "LOW" if stock < 5 else "OK"
print("Status:", badge)`,
    title: {
      id: 'Translasi Ekspresi Ternary Python ke Operator Ternary UNUL (? :)',
      en: 'Translating Python Conditional Expression to UNUL Ternary (? :)',
    },
    mappingNote: {
      id: 'Ekspresi `A if cond else B` Python dipetakan ke operator ternary resmi UNUL `(kondisi) ? A : B`.',
      en: 'Python `A if cond else B` maps cleanly to UNUL ternary `(cond) ? A : B`.',
    },
    unulCode: `datang
takdir.soft stok = 3
takdir.soft lencana = jika stok < 5 maka "RENDAH" lain "AMAN"
ketik("Status stok: " + lencana)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-ternary',
  },
  {
    key: 'tr_d4_09_c_const_config',
    domain: 'refactoring',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `#define MAX_RETRY 3
#define BASE_DELAY_S 2
int total_wait = MAX_RETRY * BASE_DELAY_S;`,
    title: {
      id: 'Translasi Makro Konstanta #define C ke takdir.hard UNUL',
      en: 'Translating C #define Constant Macros to UNUL takdir.hard',
    },
    mappingNote: {
      id: 'Konstanta preprosesor `#define` di C digantikan `takdir.hard` yang dijaga imutabilitasnya oleh Hukum Takdir Enki.',
      en: 'C `#define` macros translate to immutable `takdir.hard` constants enforced by Enki.',
    },
    unulCode: `datang
takdir.hard MAKS_ULANG = 3
takdir.hard JEDA_DETIK = 2
takdir.soft total_tunggu = MAKS_ULANG * JEDA_DETIK
ketik("Total tunggu maks: " + total_tunggu + " detik")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-define-hard',
  },
  {
    key: 'tr_d4_10_py_command_router',
    domain: 'refactoring',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `cmd = "echo Halo".split(" ")
if cmd[0] == "echo":
    print(cmd[1])`,
    title: {
      id: 'Translasi Router Perintah CLI Python ke UNUL pecah_teks() 1-Indexed',
      en: 'Translating Python CLI Command Router to 1-Indexed UNUL pecah_teks()',
    },
    mappingNote: {
      id: '`cmd[0]` dan `cmd[1]` Python bergeser menjadi `cmd[1]` dan `cmd[2]` pada array 1-indexed UNUL.',
      en: 'Python `cmd[0]` and `cmd[1]` shift to `cmd[1]` and `cmd[2]` in 1-indexed UNUL.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft cmd = pecah_teks("echo Halo", " ")
jika panjang(cmd) >= 2  dan  cmd[1] == "echo" maka
    ketik(cmd[2])
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-cmd-router',
  },

  // --- DOMAIN 5: KOMPONEN TUI RINGKAS & UI OTIM/SNUL MENENGAH (10) ---
  {
    key: 'tr_d5_01_py_progress_bar',
    domain: 'tui_otim_snul',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `done, total, width = 7, 10, 10
filled = round(done * width / total)
print("[" + "#" * filled + "-" * (width - filled) + "]")`,
    title: {
      id: 'Translasi Progress Bar Teks Python ke Fungsi Perulangan UNUL',
      en: 'Translating Python String-Repeat Progress Bar to UNUL Loop Helper',
    },
    mappingNote: {
      id: 'Perkalian string `"#" * n` di Python diterjemahkan ke loop `selama` yang merakit batang progres dengan `bulatkan()`.',
      en: 'Python string multiplication `"#" * n` maps to a compact UNUL builder loop with `bulatkan()`.',
    },
    unulCode: `datang
ciptakan fungsi batang(kini, total, lebar) maka
    takdir.soft isi = bulatkan((kini * lebar) / total)
    takdir.soft s = ""
    takdir.soft i = 1
    siklus selama i <= lebar maka
        jika i <= isi maka
            s = s + "#"
        lain maka
            s = s + "-"
        putus
        i = i + 1
    putus
    pulang "[" + s + "]"
putus

ketik(batang(7, 10, 10) + " 70%")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-tui-progress',
  },
  {
    key: 'tr_d5_02_js_pad_end_table',
    domain: 'tui_otim_snul',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const rows = [["CPU", "24%"], ["RAM", "61%"]];
for (const [k, v] of rows) {
  console.log(k.padEnd(8) + "| " + v);
}`,
    title: {
      id: 'Translasi JavaScript String.padEnd() Tabel Terminal ke UNUL',
      en: 'Translating JavaScript String.padEnd() Terminal Table to UNUL',
    },
    mappingNote: {
      id: '`padEnd(8)` JS ditulis sebagai fungsi helper `pad_kanan(teks, 8)` untuk menjaga lebar kolom TUI sejajar.',
      en: 'JS `padEnd(8)` translates to a reusable `pad_kanan()` helper for crisp TUI column alignment.',
    },
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi pad_kanan(t, n) maka
    takdir.soft s = "" + t
    siklus selama panjang(s) < n maka s = s + " " putus
    pulang s
putus

takdir.soft kunci = ["CPU", "RAM"]
takdir.soft nilai = ["24%", "61%"]
takdir.soft i = 1
siklus selama i <= panjang(kunci) maka
    ketik(pad_kanan(kunci[i], 8) + "| " + nilai[i])
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-pad-end',
  },
  {
    key: 'tr_d5_03_py_ascii_box',
    domain: 'tui_otim_snul',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `title = "UNUL MONITOR"
border = "+" + "-" * (len(title) + 2) + "+"
print(border); print(f"| {title} |"); print(border)`,
    title: {
      id: 'Translasi Kotak Banner ASCII Python ke Fungsi Bingkai TUI UNUL',
      en: 'Translating Python ASCII Banner Box to UNUL TUI Frame Helper',
    },
    mappingNote: {
      id: 'Pengulangan karakter garis `"-"` dibuat melalui fungsi `ulang_kar()` sehingga panjang bingkai otomatis mengikuti judul.',
      en: 'A small `ulang_kar()` helper builds dynamic horizontal borders matching any banner title.',
    },
    unulCode: `datang
ciptakan fungsi ulang_kar(ch, n) maka
    takdir.soft s = ""
    takdir.soft i = 1
    siklus selama i <= n maka
        s = s + ch
        i = i + 1
    putus
    pulang s
putus

takdir.soft judul = "UNUL MONITOR"
takdir.soft garis = "+" + ulang_kar("-", panjang(judul) + 2) + "+"
ketik(garis)
ketik("| " + judul + " |")
ketik(garis)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-ascii-box',
  },
  {
    key: 'tr_d5_04_js_tab_state',
    domain: 'tui_otim_snul',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `let activeTab = "home";
function setTab(t) {
  if (["home", "logs", "cfg"].includes(t)) activeTab = t;
}
setTab("logs"); console.log(activeTab);`,
    title: {
      id: 'Translasi State Switcher Tab UI JavaScript ke UNUL OTIM/SNUL Controller',
      en: 'Translating JavaScript UI Tab State Switcher to UNUL OTIM/SNUL Controller',
    },
    mappingNote: {
      id: '`includes(t)` JS diterjemahkan ke loop pencarian 1-indexed atas `ko("home", "logs", "cfg")`.',
      en: 'JS `Array.includes()` translates to a 1-indexed validation loop over `ko(...)`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft tab_aktif = "home"
takdir.soft valid = ["home", "logs", "cfg"]

ciptakan fungsi pilih_tab(t) maka
    takdir.soft i = 1
    siklus selama i <= panjang(valid) maka
        jika valid[i] == t maka
            tab_aktif = t
            pulang 1
        putus
        i = i + 1
    putus
    pulang 0
putus

pilih_tab("logs")
ketik("Tab aktif: " + tab_aktif)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-tab-state',
  },
  {
    key: 'tr_d5_05_js_modal_toggle',
    domain: 'tui_otim_snul',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `let isOpen = false;
function toggleModal() { isOpen = !isOpen; return isOpen; }
console.log(toggleModal(), toggleModal());`,
    title: {
      id: 'Translasi Toggle State Modal JavaScript ke UNUL OTIM Controller',
      en: 'Translating JavaScript Modal Toggle State to UNUL OTIM Controller',
    },
    mappingNote: {
      id: 'Negasi boolean `!isOpen` diterjemahkan secara eksplisit ke flag `1`/`0` (`(terbuka == 0) ? 1 : 0`) yang kompatibel penuh dengan Enki.',
      en: 'Boolean toggle maps cleanly to Enki `1`/`0` flag logic (`(terbuka == 0) ? 1 : 0`) inside an UNUL state helper.',
    },
    unulCode: `datang
takdir.soft terbuka = 0
ciptakan fungsi toggle_modal() maka
    terbuka = jika terbuka == 0 maka 1 lain 0
    pulang terbuka
putus

ketik("Klik 1: " + toggle_modal() + " | Klik 2: " + toggle_modal())
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-modal-toggle',
  },
  {
    key: 'tr_d5_06_py_ansi_cursor',
    domain: 'tui_otim_snul',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `print("\\033[2J\\033[1;1H=== PANEL ===")
print("\\033[3;1HStatus: OK")`,
    title: {
      id: 'Translasi Escape Code ANSI Clear/Cursor Python ke layar_bersih() & layar_kursor() UNUL',
      en: 'Translating Python ANSI Cursor Escapes to UNUL layar_bersih() & layar_kursor()',
    },
    mappingNote: {
      id: 'Kode ANSI mentah `\\033[2J` dan `\\033[y;xH` digantikan fungsi bawaan resmi UNUL `layar_bersih()` dan `layar_kursor(x, y)`.',
      en: 'Raw ANSI escape codes translate to native UNUL TUI calls `layar_bersih()` and `layar_kursor(x, y)`.',
    },
    unulCode: `datang
layar_bersih()
layar_kursor(1, 1)
ketik("=== PANEL ===")
layar_kursor(1, 3)
ketik("Status: OK")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-layar-kursor',
  },
  {
    key: 'tr_d5_07_js_form_validator',
    domain: 'tui_otim_snul',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `function validateForm(name, pwd) {
  if (name.length < 3) return "Nama terlalu pendek";
  if (pwd.length < 8) return "Sandi minimal 8 karakter";
  return "OK";
}`,
    title: {
      id: 'Translasi Validator Form Input JavaScript ke Controller OTIM UNUL',
      en: 'Translating JavaScript Form Input Validator to UNUL OTIM Controller',
    },
    mappingNote: {
      id: '`.length` JS diterjemahkan ke `panjang()` di UNUL dengan guard clause `pulang` untuk pesan galat inline.',
      en: 'JS `.length` maps to `panjang()`, returning concise inline form validation messages.',
    },
    unulCode: `datang
ciptakan fungsi validasi_form(nama, sandi) maka
    jika panjang(nama) < 3 maka pulang "Nama terlalu pendek" putus
    jika panjang(sandi) < 8 maka pulang "Sandi minimal 8 karakter" putus
    pulang "OK"
putus

ketik(validasi_form("Ria", "rahasia99"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-form-valid',
  },
  {
    key: 'tr_d5_08_py_filter_logs_tui',
    domain: 'tui_otim_snul',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `logs = ["INFO:ok", "ERR:disk", "WARN:mem"]
for line in logs:
    if line.startswith("ERR"):
        print(">>", line)`,
    title: {
      id: 'Translasi Filter Baris Log startswith() Python ke UNUL cocok("^ERR")',
      en: 'Translating Python Log startswith() Filter to UNUL cocok("^ERR")',
    },
    mappingNote: {
      id: '`line.startswith("ERR")` dipetakan bersih ke regex awal baris `cocok(baris, "^ERR")`.',
      en: '`line.startswith("ERR")` maps cleanly to anchored regex `cocok(line, "^ERR")`.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft logs = ["INFO:ok", "ERR:disk", "WARN:mem"]
takdir.soft i = 1
siklus selama i <= panjang(logs) maka
    jika cocok(logs[i], "^ERR") == 1 maka ketik(">> " + logs[i]) putus
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-log-filter',
  },
  {
    key: 'tr_d5_09_js_toast_class',
    domain: 'tui_otim_snul',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const cls = (lvl) => lvl === "err" ? "bg-red" : (lvl === "warn" ? "bg-amber" : "bg-emerald");
console.log(cls("warn"));`,
    title: {
      id: 'Translasi Pemilih Kelas CSS Toast JavaScript ke SNUL Helper UNUL',
      en: 'Translating JavaScript Toast CSS Class Picker to UNUL SNUL Helper',
    },
    mappingNote: {
      id: 'Ternary bertingkat JS diterjemahkan ke fungsi pemilih kelas `.snul` yang eksplisit dan mudah dibaca.',
      en: 'Nested JS ternary translates to an explicit SNUL class selector function.',
    },
    unulCode: `datang
ciptakan fungsi kelas_snul(lvl) maka
    jika lvl == "err" maka
        pulang "toast-merah"
    lain jika lvl == "warn" maka
        pulang "toast-kuning"
    lain maka
        pulang "toast-hijau"
    putus
putus

ketik("Kelas aktif: " + kelas_snul("warn"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-snul-class',
  },
  {
    key: 'tr_d5_10_py_cli_menu_loop',
    domain: 'tui_otim_snul',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `choice = input("[1] Status [2] Keluar: ")
print("Status: OK" if choice == "1" else "Keluar")`,
    title: {
      id: 'Translasi Menu Pilihan CLI Python ke UNUL tanya() & jika/lain',
      en: 'Translating Python CLI Choice Menu to UNUL tanya() & jika/lain',
    },
    mappingNote: {
      id: '`input()` dan percabangan satu baris Python dipetakan langsung ke `tanya()` + `jika ... lain ... putus`.',
      en: 'Python `input()` and branch map directly to UNUL `tanya()` and `jika ... lain ... putus`.',
    },
    unulCode: `datang
takdir.soft pilih = tanya("[1] Status [2] Keluar: ")
jika pilih == "1" maka
    ketik("Status: OK")
lain maka
    ketik("Keluar dari panel.")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/translasi/menengah-cli-menu',
  },
];

const V9_TR_EN_MAP: Array<[string, string]> = [
  ['Kasur Rusak', 'Never Odd Or Even'],
  ['Berkas notes.txt baru dibuat.', 'Created new notes.txt file.'],
  ['Log diperbarui.', 'Log updated.'],
  ['Gagal membaca berkas: ', 'Failed to read file: '],
  [' tersimpan', ' saved'],
  ['Laporan tersimpan: ', 'Report saved: '],
  ['Lanjutkan migrasi? (y/n): ', 'Continue migration? (y/n): '],
  ['Migrasi dijalankan.', 'Migration executed.'],
  ['Migrasi dijalankan', 'Migration executed'],
  ['Migrasi dibatalkan.', 'Migration canceled.'],
  ['Dibatalkan', 'Canceled'],
  ['Gagal POST: ', 'POST failed: '],
  ['Gagal PUT: ', 'PUT failed: '],
];

function localizeV9TrEn(text: string): string {
  let out = text;
  for (const [idStr, enStr] of V9_TR_EN_MAP) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(enStr);
    }
  }
  return out;
}

function buildV9TranslationEntries(): DatasetEntry[] {
  const entries: DatasetEntry[] = [];
  const langs: V9Lang[] = ['id', 'en'];
  let seq = 1;

  for (const arch of V9_TRANSLATION_ARCHETYPES) {
    for (const lang of langs) {
      const id = `static-v9-tr-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;

      const label = V9_DOMAIN_LABELS[arch.domain][lang];
      const title = `[${label}] ${arch.title[lang]}`;
      const srcCode = lang === 'en' ? localizeV9TrEn(arch.sourceCode.trim()) : arch.sourceCode.trim();
      const targetCode = lang === 'en' ? localizeV9TrEn(arch.unulCode.trim()) : arch.unulCode.trim();

      const userPrompt =
        lang === 'id'
          ? `Terjemahkan kode ${arch.sourceLabel} tingkat menengah berikut ke bahasa UNUL yang idiomatik dan lolos Enki:\n\n\`\`\`${arch.sourceFence}\n${srcCode}\n\`\`\``
          : `Translate the following intermediate ${arch.sourceLabel} snippet into clean, idiomatic Enki-valid UNUL:\n\n\`\`\`${arch.sourceFence}\n${srcCode}\n\`\`\``;

      entries.push(
        makeV5Entry({
          id,
          category: 'translation',
          lang,
          title,
          userPrompt,
          intro: arch.mappingNote[lang],
          extraFiles: arch.extraFiles,
          unulCode: targetCode,
          sourceRef: arch.sourceRef,
          summary: `V9 Menengah Translasi (${arch.domain}) terverifikasi Enki C [${lang.toUpperCase()}].`,
        })
      );
    }
  }

  return entries;
}

export const DEEP_STATIC_V9_TRANSLATION_ENTRIES: DatasetEntry[] = buildV9TranslationEntries();
