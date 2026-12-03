import { BuiltinFunctionSpec, SearchableDocItem } from './docs-search';

export interface DocCodeTab {
  label: string;
  language: string;
  filename?: string;
  code: string;
}

export interface DocCallout {
  variant: 'info' | 'warning' | 'tip' | 'danger';
  title: string;
  body: string;
}

export interface DocTable {
  headers: string[];
  rows: string[][];
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeTabs?: DocCodeTab[];
  callout?: DocCallout;
  table?: DocTable;
  bullets?: string[];
}

export interface DocPage extends SearchableDocItem {
  readingMinutes: number;
  sourceFiles: string[];
  lead: string;
  sections: DocSection[];
  showBuiltinExplorer?: boolean;
  showKiamatCatalog?: boolean;
  showDeployExport?: boolean;
  showGameShowcase?: boolean;
}

export interface UnulGameExample {
  id: string;
  title: string;
  mode: 'TUI Kanvas Piksel' | 'TUI Interaktif' | 'Hibrida TUI + OTIM/SNUL' | 'GUI Desktop Raylib';
  repoPath: string;
  controls: string;
  persistence: string;
  keyApis: string[];
  summary: string;
  architectureNotes: string[];
  code: string;
  sandboxCode: string;
}

export interface KiamatHintCatalogEntry {
  code: string;
  title: string;
  origin: string;
  triggerExample: string;
  compilerMessage: string;
  smartHint: string;
  solutionCode: string;
}

export const DOC_GROUPS: { title: string; slugs: string[] }[] = [
  { title: 'Mulai Cepat', slugs: ['pendahuluan', 'instalasi-cli'] },
  { title: 'Inti Bahasa', slugs: ['sintaksis-dasar', 'aliran-kontrol', 'fungsi-pipa', 'hukum-tabu'] },
  { title: 'Sistem & Memori', slugs: ['memori-array', 'pustaka-sowan', 'konkurensi-portal'] },
  { title: 'UI, Data & OS', slugs: ['otim-snul-ui', 'contoh-game-tui-gui', 'imah-kripto-anu', 'jaringan-os-biner'] },
  { title: 'Referensi & Deploy', slugs: ['referensi-bawaan', 'deploy-mintlify'] },
];

export const UNUL_BUILTIN_FUNCTIONS: BuiltinFunctionSpec[] = [
  // I/O & Interaktif
  {
    name: 'ketik',
    category: 'I/O & Interaktif',
    signature: 'ketik(nilai)',
    description: 'Mencetak teks, angka, array, atau objek ke stdout. Dapat menerima data langsung dari operator pipa (|>).',
    example: 'ketik("Halo Dimensi UNUL")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'dengar',
    category: 'I/O & Interaktif',
    signature: 'dengar()',
    description: 'Membaca satu baris input dari stdin tanpa prompt. Sering dipasangkan dengan pipa aliran.',
    example: 'dengar() |> huruf_besar() |> ketik()',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tanya',
    category: 'I/O & Interaktif',
    signature: 'tanya(prompt)',
    description: 'Menampilkan prompt interaktif di terminal dan mengembalikan teks jawaban pengguna.',
    example: 'takdir.soft nama = tanya("Masukkan nama: ")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'bisik',
    category: 'I/O & Interaktif',
    signature: 'bisik(prompt)',
    description: 'Membaca input rahasia (kata sandi / kunci kripto) dengan menonaktifkan echo terminal.',
    example: 'takdir.soft sandi = bisik("Kunci Rahasia: ")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'debug',
    category: 'I/O & Interaktif',
    signature: 'debug(nilai)',
    description: 'Menampilkan tipe internal EnkiObject dan struktur mentah variabel untuk keperluan inspeksi.',
    example: 'debug(pengguna)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'evaluasi',
    category: 'I/O & Interaktif',
    signature: 'evaluasi(kode_teks)',
    description: 'Mengeksekusi string kode UNUL secara dinamis di dalam konteks RAM Enki saat ini.',
    example: 'evaluasi("ketik(2 + 2)")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Teks & Konversi
  {
    name: 'huruf_besar',
    category: 'Teks & Konversi',
    signature: 'huruf_besar(teks)',
    description: 'Mengubah seluruh huruf pada teks menjadi kapital. Mendukung input dari pipa (|>).',
    example: '"unul" |> huruf_besar() |> ketik()',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'huruf_kecil',
    category: 'Teks & Konversi',
    signature: 'huruf_kecil(teks)',
    description: 'Mengubah seluruh huruf pada teks menjadi huruf kecil. Mendukung input dari pipa (|>).',
    example: 'huruf_kecil("ENKI ENGINE")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'udang',
    category: 'Teks & Konversi',
    signature: 'udang(teks)',
    description: 'Sihir sandi udang: membalik urutan seluruh karakter dalam teks.',
    example: 'udang("halo")  ^^ hasil: "olah"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ganti_teks',
    category: 'Teks & Konversi',
    signature: 'ganti_teks(teks, cari, ganti)',
    description: 'Mengganti kemunculan substring tertentu dengan teks baru.',
    example: 'ganti_teks("Halo Dunia", "Dunia", "UNUL")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'pecah_teks',
    category: 'Teks & Konversi',
    signature: 'pecah_teks(teks, pemisah)',
    description: 'Memecah string menjadi Enki Array berdasarkan delimiter tertentu.',
    example: 'pecah_teks("a,b,c", ",")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'cocok',
    category: 'Teks & Konversi',
    signature: 'cocok(teks, pola_regex)',
    description: 'Mencocokkan string terhadap ekspresi reguler POSIX (regex.h) dan mengembalikan 1 jika cocok.',
    example: 'cocok("enki@unul.id", "^[a-z]+@")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_hex',
    category: 'Teks & Konversi',
    signature: 'ke_hex(angka)',
    description: 'Mengonversi bilangan desimal atau biner ke representasi heksadesimal.',
    example: 'ke_hex(255)  ^^ "0xFF"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_oktal',
    category: 'Teks & Konversi',
    signature: 'ke_oktal(angka)',
    description: 'Mengonversi bilangan ke representasi oktal (basis 8).',
    example: 'ke_oktal(64)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_biner',
    category: 'Teks & Konversi',
    signature: 'ke_biner(angka)',
    description: 'Mengonversi bilangan ke string biner (basis 2).',
    example: 'ke_biner(15)  ^^ "0b1111"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_angka / ke_desimal',
    category: 'Teks & Konversi',
    signature: 'ke_angka(nilai)',
    description: 'Mengonversi string angka, heksadesimal, atau biner menjadi tipe ENKI_ANGKA (double).',
    example: 'ke_angka("42.5")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'bulatkan',
    category: 'Teks & Konversi',
    signature: 'bulatkan(angka)',
    description: 'Membulatkan angka pecahan ke bilangan bulat terdekat.',
    example: 'bulatkan(3.7)  ^^ 4',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_ascii',
    category: 'Teks & Konversi',
    signature: 'ke_ascii(karakter)',
    description: 'Mengambil kode integer ASCII dari karakter pertama teks.',
    example: 'ke_ascii("A")  ^^ 65',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'dari_ascii / ke_karakter',
    category: 'Teks & Konversi',
    signature: 'dari_ascii(kode)',
    description: 'Mengubah kode integer ASCII kembali menjadi karakter teks.',
    example: 'dari_ascii(65)  ^^ "A"',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Array & Memori
  {
    name: 'ko',
    category: 'Array & Memori',
    signature: 'ko(...elemen)',
    description: 'Menciptakan array dinamis di Heap. Wajib mengaktifkan pragma "untuk array.dinamis".',
    example: 'takdir.soft daftar = ko("Air", "Api")',
    sourceFile: 'src/core/array/ko.c',
  },
  {
    name: 'ku',
    category: 'Array & Memori',
    signature: 'ku(...elemen)',
    description: 'Menciptakan array statis di Kolam Arena 5 MB. Wajib mengaktifkan pragma "untuk array.statis".',
    example: 'takdir.soft matriks = ku(10, 20, 30)',
    sourceFile: 'src/core/array/ku.c',
  },
  {
    name: 'panjang',
    category: 'Array & Memori',
    signature: 'panjang(koleksi_atau_teks)',
    description: 'Mengembalikan jumlah elemen array, jumlah properti objek, atau panjang karakter string.',
    example: 'panjang("Enki")  ^^ 4',
    sourceFile: 'src/core/array/panjang.c',
  },
  {
    name: 'ambil_array',
    category: 'Array & Memori',
    signature: 'ambil_array(array, indeks)',
    description: 'Mengambil elemen array pada indeks berbasis 1 secara aman.',
    example: 'ambil_array(daftar, 1)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tambah_array',
    category: 'Array & Memori',
    signature: 'tambah_array(array, nilai)',
    description: 'Menambahkan elemen baru ke ujung array dinamis.',
    example: 'tambah_array(daftar, "Angin")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Kripto & Rahasia
  {
    name: 'hash',
    category: 'Kripto & Rahasia',
    signature: 'hash(teks, garam?)',
    description: 'Menghasilkan sidik jari hash kriptografis dari string, mendukung garam (salt) untuk keamanan sandi.',
    example: 'hash("rahasia123", GARAM)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'enkripsi / dekripsi',
    category: 'Kripto & Rahasia',
    signature: 'enkripsi(teks, kunci)',
    description: 'Mengenkripsi atau mendekripsi teks di memori dengan kunci rahasia.',
    example: 'enkripsi("Pesan penting", kunci)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'enkripsi_berkas / dekripsi_berkas',
    category: 'Kripto & Rahasia',
    signature: 'enkripsi_berkas(sumber, kunci, target)',
    description: 'Menyegel file menjadi brankas biner eksklusif (.choe) jika target tanpa ekstensi, atau memulihkannya kembali.',
    example: 'enkripsi_berkas("data.csv", kunci, "brankas")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tarik_rahasia / tarik_anu / secret',
    category: 'Kripto & Rahasia',
    signature: 'tarik_rahasia(nama_kunci)',
    description: 'Membaca nilai environment/secret dari file .anu setelah pragma "butuh .anu" diaktifkan.',
    example: 'takdir.hard KUNCI = tarik_rahasia("KUNCI_MUTLAK")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Berkas & Biner
  {
    name: 'cari',
    category: 'Berkas & Biner',
    signature: 'cari(nama_berkas)',
    description: 'Melacak koordinat jalur file pada sistem berkas lokal.',
    example: 'cari("pustaka.unll")',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
  {
    name: 'baca',
    category: 'Berkas & Biner',
    signature: 'baca(path_berkas)',
    description: 'Membaca seluruh isi file teks ke dalam variabel ENKI_TEKS.',
    example: 'takdir.soft isi = baca("catatan.txt")',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
  {
    name: 'tulis',
    category: 'Berkas & Biner',
    signature: 'tulis(path_berkas, konten)',
    description: 'Menulis string ke berkas target di harddisk.',
    example: 'tulis("log.txt", "Selesai")',
    sourceFile: 'src/core_c/enki_file_system.c',
  },
  {
    name: 'baca_biner / tulis_biner',
    category: 'Berkas & Biner',
    signature: 'baca_biner(path)',
    description: 'Membaca dan menulis byte mentah sebagai tipe ENKI_BLOB (mendukung steganografi & file media).',
    example: 'takdir.soft img = baca_biner("logo.png")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'panjang_biner / potong_biner / gabung_biner',
    category: 'Berkas & Biner',
    signature: 'gabung_biner(blob_a, blob_b)',
    description: 'Manipulasi buffer biner tingkat byte: ukur panjang, iris offset, dan gabungkan dua blob.',
    example: 'takdir.soft paket = gabung_biner(gambar, pesan_blob)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'ke_base64 / dari_base64',
    category: 'Berkas & Biner',
    signature: 'ke_base64(blob_atau_teks)',
    description: 'Mengonversi data biner/teks ke format Base64 dan mendekodekannya kembali.',
    example: 'ke_base64(baca_biner("ikon.png"))',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Database Imah
  {
    name: 'ekspor / impor',
    category: 'Database Imah',
    signature: 'ekspor(objek, "berkas.imah")',
    description: 'Membekukan struktur EnkiObject bersarang ke berkas .imah dan mencairkannya kembali ke RAM.',
    example: 'ekspor(dewa, "kapsul_waktu.imah")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tanam_imah',
    category: 'Database Imah',
    signature: 'tanam_imah(file_db, jalur_kunci, nilai)',
    description: 'Menyimpan atau memperbarui pasangan kunci bersarang (dot-notation) secara persisten di file .imah.',
    example: 'tanam_imah("database.imah", "pengguna.enki", hash_sandi)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tarik_imah',
    category: 'Database Imah',
    signature: 'tarik_imah(file_db, jalur_kunci)',
    description: 'Mengambil nilai kunci dari berkas .imah, mengembalikan "hampa" jika tidak ditemukan.',
    example: 'tarik_imah("database.imah", "pengguna.enki")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'cari_imah',
    category: 'Database Imah',
    signature: 'cari_imah(file_db, pola)',
    description: 'Mencari entri atau kunci yang cocok di dalam berkas database .imah.',
    example: 'cari_imah("tugas.imah", "selesai")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Jaringan & OS
  {
    name: 'ambil',
    category: 'Jaringan & OS',
    signature: 'ambil(url)',
    description: 'Melakukan HTTP GET menggunakan libcurl dan mengembalikan isi body respons sebagai teks.',
    example: 'takdir.soft res = ambil("https://api.github.com/repos/wisatamasalalu/unul")',
    sourceFile: 'src/core_c/enki_network.c',
  },
  {
    name: 'setor / ubah',
    category: 'Jaringan & OS',
    signature: 'setor(url, payload, header?)',
    description: 'Mengirim permintaan HTTP POST (setor) atau PUT (ubah) melalui libcurl.',
    example: 'setor("https://httpbin.org/post", "{\\"halo\\":1}")',
    sourceFile: 'src/core_c/enki_network.c',
  },
  {
    name: 'jalankan / eksekusi',
    category: 'Jaringan & OS',
    signature: 'eksekusi(perintah_shell)',
    description: 'Menjalankan perintah sistem operasi Linux/POSIX dan menangkap status atau outputnya.',
    example: 'takdir.soft os = eksekusi("uname -a")',
    sourceFile: 'src/core_c/enki_os.c',
  },
  {
    name: 'waktu / waktu_sekarang',
    category: 'Jaringan & OS',
    signature: 'waktu()',
    description: 'Mengembalikan timestamp UNIX (detik sejak epoch) dari jam sistem.',
    example: 'ketik(waktu())',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'acak',
    category: 'Jaringan & OS',
    signature: 'acak(min, maks)',
    description: 'Menghasilkan bilangan acak dalam rentang yang ditentukan.',
    example: 'takdir.soft dadu = acak(1, 6)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // UI: OTIM, SNUL & Layar
  {
    name: 'muat_otim',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'muat_otim(path_otim)',
    description: 'Mem-parsing berkas markup antarmuka .otim (#!datang ... pergi!#) menjadi pohon DOM UNUL.',
    example: 'takdir.soft ui = muat_otim("login.otim")',
    sourceFile: 'src/otim/otim_parser.c',
  },
  {
    name: 'muat_snul',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'muat_snul(path_snul)',
    description: 'Mem-parsing berkas stylesheet .snul (@selector, warna_latar, :hover) untuk TUI/GUI.',
    example: 'takdir.soft gaya = muat_snul("gaya.snul")',
    sourceFile: 'src/snul/snul_parser.c',
  },
  {
    name: 'tampilkan_gui',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'tampilkan_gui(dom_otim, gaya_snul, judul)',
    description: 'Merender jendela aplikasi desktop native berbasis Raylib + Raygui dan mengembalikan event interaksi.',
    example: 'takdir.soft respon = tampilkan_gui(ui_login, gaya_utama, "Portal UNUL")',
    sourceFile: 'src/gui/gui_renderer.c',
  },
  {
    name: 'tampilkan_tui',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'tampilkan_tui(dom_otim, gaya_snul)',
    description: 'Merender antarmuka OTIM + SNUL langsung di terminal (TUI) dengan pembersih crash otomatis.',
    example: 'tampilkan_tui(ui_beranda, gaya_utama)',
    sourceFile: 'src/cli/tui_renderer.c',
  },
  {
    name: 'retas_memori_dom',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'retas_memori_dom(dom_otim, id_elemen, teks_baru)',
    description: 'Memperbarui isi teks elemen DOM OTIM secara reaktif berdasarkan id sebelum frame berikutnya dirender.',
    example: 'retas_memori_dom(ui_login, "id_notif", "Sandi salah!")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'layar_bersih / layar_kursor / layar_cetak / layar_piksel',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'layar_kursor(x, y)',
    description: 'Primitif kanvas terminal berkecepatan tinggi untuk membangun game TUI seperti Snake dan Flappy Bird.',
    example: 'layar_alternatif_buka()\nlayar_kursor(10, 5)\nlayar_cetak("@")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'layar_baca_tombol',
    category: 'UI: OTIM, SNUL & Layar',
    signature: 'layar_baca_tombol()',
    description: 'Membaca tombol keyboard secara non-blocking untuk loop permainan real-time di terminal.',
    example: 'takdir.soft tombol = layar_baca_tombol()',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },

  // Konkurensi & Portal
  {
    name: 'buka_portal',
    category: 'Konkurensi & Portal',
    signature: 'buka_portal(kapasitas?)',
    description: 'Menciptakan channel komunikasi lintas-utas thread-safe (ENKI_PORTAL) dengan Mutex dan Condition Variable.',
    example: 'takdir.soft saluran = buka_portal()',
    sourceFile: 'src/core/enki_object.c',
  },
  {
    name: 'lempar',
    category: 'Konkurensi & Portal',
    signature: 'lempar(portal, data)',
    description: 'Mengirim objek ke dalam antrian portal dari sebuah utas latar belakang.',
    example: 'lempar(saluran, "Selesai diproses")',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'tangkap',
    category: 'Konkurensi & Portal',
    signature: 'tangkap(portal)',
    description: 'Menunggu dan mengambil objek berikutnya dari portal secara aman antar-thread.',
    example: 'takdir.soft hasil = tangkap(saluran)',
    sourceFile: 'src/core_c/enki_interpreter.c',
  },
  {
    name: 'jeda',
    category: 'Konkurensi & Portal',
    signature: 'jeda(durasi_teks)',
    description: 'Menunda eksekusi utas saat ini sesuai satuan waktu (contoh: "500ms", "2s").',
    example: 'jeda("2s")',
    sourceFile: 'src/core_c/enki_scheduler.c',
  },
];

export const KIAMAT_HINT_CATALOG: KiamatHintCatalogEntry[] = [
  {
    code: 'DIMENSI-SOWAN-01',
    title: 'Penolakan Ekstensi .unul pada Perintah sowan',
    origin: 'src/core_c/enki_interpreter.c & unul.diary',
    triggerExample: 'sowan "pustaka.unul"',
    compilerMessage: "KIAMAT SINTAKSIS: Pustaka 'pustaka.unul' DITOLAK!",
    smartHint:
      "PERINGATAN DIMENSI: Sesuai Hukum Dasar UNUL, perintah 'sowan' HANYA untuk pustaka (.unll). Ekstensi '.unul' tidak diizinkan di jalur ini. SOLUSI: Gunakan 'baca()' jika ingin mengambil data.",
    solutionCode: 'sowan "pustaka.unll"  ^^ atau: takdir.soft isi = baca("pustaka.unul")',
  },
  {
    code: 'DIMENSI-RADAR-02',
    title: 'Pustaka .unll Tidak Ditemukan di 5 Jalur Radar',
    origin: 'src/core_c/enki_interpreter.c',
    triggerExample: 'sowan "hilang.unll"',
    compilerMessage: "KIAMAT SINTAKSIS: Pustaka 'hilang.unll' tidak ditemukan di alam manapun!",
    smartHint:
      'Radar UNUL menyisir 5 lokasi berurutan: (1) ./, (2) ./lib/, (3) /usr/lib/unul/ atau /opt/unul/lib/, (4) ~/.unul/lib/, (5) ~/.local/lib/unul/. Pastikan file ada atau gunakan cari().',
    solutionCode: '^^ Simpan pustaka di ./lib/modul.unll lalu panggil:\nsowan "modul.unll"',
  },
  {
    code: 'ENLIL-DIV0-03',
    title: 'Pembagian dengan Nol (Hukum Enlil)',
    origin: 'src/core_c/enki_interpreter.c (baris 1574–1585)',
    triggerExample: 'ketik(10 / 0)',
    compilerMessage: 'KIAMAT SINTAKSIS: Kehancuran Dimensi!',
    smartHint: 'Pembagian dengan nol (0) dilarang oleh Hukum Enlil! Bungkus operasi berisiko dalam blok coba ... tabu ... pasrah.',
    solutionCode: 'coba\n    ketik(10 / pembagi)\ntabu\n    ketik("Pembagi tidak boleh nol")\npasrah',
  },
  {
    code: 'TAKDIR-IMMUT-04',
    title: 'Pelanggaran Mutasi Variabel Abadi (takdir.hard)',
    origin: 'src/core_c/enki_interpreter.c (baris 1487)',
    triggerExample: 'takdir.hard PI = 3.14\nPI = 4',
    compilerMessage: 'KIAMAT SINTAKSIS: Hukum Takdir Dilanggar!',
    smartHint: 'Variabel abadi (takdir.hard) tidak bisa diubah setelah diciptakan. Gunakan takdir.soft untuk variabel yang dapat berubah.',
    solutionCode: 'takdir.soft nilai = 3.14\nnilai = 4',
  },
  {
    code: 'TYPO-FUZZY-05',
    title: 'Deteksi Salah Eja Variabel Otomatis (cari_saran_typo)',
    origin: 'src/core_c/enki_interpreter.c (baris 348 & 1361)',
    triggerExample: 'takdir.soft pengguna = "Enki"\nketik(penguna)',
    compilerMessage: "KIAMAT SINTAKSIS: Variabel 'penguna' tidak ditemukan. Apakah maksud Anda 'pengguna'?",
    smartHint: 'Mesin Enki menghitung jarak edit (fuzzy matching) terhadap seluruh kavling RAM aktif dan mengusulkan nama variabel terdekat.',
    solutionCode: 'takdir.soft pengguna = "Enki"\nketik(pengguna)',
  },
  {
    code: 'ARRAY-PRAGMA-06',
    title: 'Sihir Array Tertidur (Pragma Belum Aktif)',
    origin: 'src/core_c/enki_interpreter.c (baris 1817 & 1856)',
    triggerExample: 'takdir.soft arr = ko("A", "B")',
    compilerMessage: 'KIAMAT SINTAKSIS: Sihir Array Tertidur!',
    smartHint: "Gunakan pragma 'untuk array.dinamis' sebelum memakai ko(), atau 'untuk array.statis' sebelum memakai ku().",
    solutionCode: 'untuk array.dinamis\ntakdir.soft arr = ko("A", "B")',
  },
  {
    code: 'PARSER-BLOK-07',
    title: 'Blok Kehilangan Gerbang maka atau Penutup putus',
    origin: 'src/core_c/enki_parser.c (baris 769–1073)',
    triggerExample: 'jika x > 5 maka\n    ketik("Besar")',
    compilerMessage: "KIAMAT SINTAKSIS: Hukum Karma kehilangan ujung ('putus')!",
    smartHint: "Setiap blok percabangan (jika/cocokkan), siklus (siklus/effort/jadwal), dan fungsi wajib dibuka dengan 'maka' dan ditutup dengan 'putus'.",
    solutionCode: 'jika x > 5 maka\n    ketik("Besar")\nputus',
  },
  {
    code: 'PIPA-TARGET-08',
    title: 'Tujuan Operator Pipa (|>) Bukan Fungsi',
    origin: 'src/core_c/enki_parser.c (baris 526) & enki_interpreter.c (baris 1895)',
    triggerExample: 'huruf_besar()',
    compilerMessage: 'KIAMAT SINTAKSIS: Fungsi kehilangan objek sasaran!',
    smartHint: "Fungsi huruf_besar/huruf_kecil membutuhkan argumen teks langsung atau dialiri data dari pipa '|>', contoh: dengar() |> huruf_besar() |> ketik().",
    solutionCode: '"enki" |> huruf_besar() |> ketik()',
  },
];

export const UNUL_DOC_PAGES: DocPage[] = [
  {
    slug: 'pendahuluan',
    title: 'Pengenalan UNUL & Enki Engine',
    group: 'Mulai Cepat',
    description:
      'Arsitektur bahasa pemrograman UNUL dari repositori wisatamasalalu/unul: transisi dari Python legacy ke Enki Engine berbasis C murni dengan UI OTIM/SNUL dan database Imah.',
    keywords: ['unul', 'enki', 'pengenalan', 'arsitektur', 'bahasa', 'wisatamasalalu', 'c', 'linuxdnc'],
    readingMinutes: 4,
    sourceFiles: ['src/cli/main.c', 'src/cli/Makefile', 'src/core/enki_memory.h', 'src/core/enki_object.h'],
    lead: 'UNUL adalah bahasa pemrograman beridiom bahasa Indonesia yang ditenagai oleh Enki Engine — sebuah interpreter, pengelola memori dual-mode, renderer TUI/GUI, dan sistem database native yang dikompilasi langsung ke biner C.',
    sections: [
      {
        id: 'mengapa-unul',
        heading: 'Filosofi & Latar Belakang',
        paragraphs: [
          'Dikembangkan oleh @wisatamasalalu, UNUL berangkat dari prototipe interpreter Python (unul-legacy) lalu ditulis ulang sepenuhnya dalam bahasa C (src/core_c, src/core, src/otim, src/snul, src/gui) untuk mengejar kecepatan eksekusi native, kontrol memori deterministik, dan kemampuan membangun aplikasi desktop maupun terminal tanpa dependensi runtime berat.',
          'Ciri khas terbesar UNUL adalah sistem diagnostik Kiamat Presisi: alih-alih melempar pesan error kriptik, lexer, parser, dan interpreter C-nya secara otomatis mencetak panduan perbaikan kontekstual (PANDUAN CERDAS) lengkap dengan saran typo variabel dan mencatat setiap kejadian ke dalam berkas unul.diary.',
        ],
        callout: {
          variant: 'info',
          title: 'Sumber Kebenaran Dokumentasi',
          body: 'Seluruh sintaksis, nama fungsi bawaan, pesan Kiamat, dan flag kompilasi pada portal dokumentasi ini diekstrak langsung dari kode sumber C aktual di repositori github.com/wisatamasalalu/unul.',
        },
      },
      {
        id: 'ekosistem-berkas',
        heading: 'Peta Ekstensi Ekosistem UNUL',
        paragraphs: [
          'UNUL memisahkan tanggung jawab kode, pustaka, antarmuka, gaya visual, basis data, dan rahasia ke dalam delapan jenis berkas yang saling terintegrasi secara native di tingkat mesin C:',
        ],
        table: {
          headers: ['Ekstensi', 'Peran Dimensi', 'Cara Muat / Perintah Utama'],
          rows: [
            ['.unul', 'Skrip program utama', 'unul ayo main.unul'],
            ['.unll', 'Modul pustaka reusable', 'sowan "modul.unll"'],
            ['.otim', 'Markup layout UI (TUI & Raylib GUI)', 'muat_otim("halaman.otim")'],
            ['.snul', 'Stylesheet warna, ukuran & :hover', 'muat_snul("gaya.snul")'],
            ['.imah', 'Database objek & key-value persisten', 'ekspor(), impor(), tanam_imah(), tarik_imah()'],
            ['.choe', 'Brankas berkas terenkripsi biner', 'enkripsi_berkas(), dekripsi_berkas()'],
            ['.anu', 'Konfigurasi environment & kunci rahasia', 'butuh .anu + tarik_rahasia("KEY")'],
            ['unul.diary', 'Log kronik crash & saran otomatis', 'Ditulis otomatis saat KIAMAT terjadi'],
          ],
        },
      },
      {
        id: 'program-pertama',
        heading: 'Program Pertama Anda',
        paragraphs: [
          'Setiap kitab UNUL umumnya dibuka dengan kata kunci datang dan ditutup dengan pergi. Komentar satu baris menggunakan awalan ^^.',
        ],
        codeTabs: [
          {
            label: 'halo.unul',
            language: 'unul',
            filename: 'halo.unul',
            code: `datang
^^ Program pertama di Enki Engine
takdir.hard PEMBUAT = "wisatamasalalu"
takdir.soft sapaan = "selamat datang di unul"

ketik("Arsitek: " + PEMBUAT)
sapaan |> huruf_besar() |> ketik()
pergi`,
          },
          {
            label: 'Terminal',
            language: 'bash',
            code: `# Jalankan skrip menggunakan biner native C
./bin/unul ayo halo.unul

# Atau masuk ke mode REPL interaktif
./bin/unul`,
          },
        ],
      },
    ],
  },
  {
    slug: 'instalasi-cli',
    title: 'Instalasi, Kompilasi GCC & CLI',
    group: 'Mulai Cepat',
    description:
      'Cara mengompilasi biner native bin/unul dari source C dengan Makefile, dependensi sistem (readline, libcurl, raylib), serta seluruh sub-perintah CLI (ayo, ingat, lupa, REPL).',
    keywords: ['instalasi', 'gcc', 'makefile', 'cli', 'ayo', 'ingat', 'lupa', 'repl', 'raylib', 'libcurl'],
    readingMinutes: 5,
    sourceFiles: ['src/cli/Makefile', 'src/cli/main.c', 'install-legacy.sh'],
    lead: 'Repositori UNUL menyertakan biner Linux siap pakai di bin/unul sekaligus Makefile lengkap untuk mengompilasi ulang seluruh 19 modul C Enki Engine di mesin Anda.',
    sections: [
      {
        id: 'kompilasi-dari-sumber',
        heading: 'Kompilasi Enki Engine dari Kode Sumber C',
        paragraphs: [
          'Mesin C UNUL menautkan lima pustaka sistem standar Linux: -lm (matematika), -lreadline (riwayat REPL), -pthread (utas paralel), -lcurl (jaringan HTTP), dan -lraylib (antarmuka GUI desktop).',
        ],
        codeTabs: [
          {
            label: 'Ubuntu / Debian',
            language: 'bash',
            code: `# 1. Pasang dependensi kompilasi C
sudo apt update
sudo apt install -y build-essential libreadline-dev libcurl4-openssl-dev libraylib-dev

# 2. Kloning repositori UNUL
git clone https://github.com/wisatamasalalu/unul.git
cd unul/src/cli

# 3. Bangun biner ../../bin/unul
make build

# 4. Uji jalankan dari root repo
cd ../..
./bin/unul ayo example/kalkulator/main.unul`,
          },
          {
            label: 'src/cli/Makefile',
            language: 'makefile',
            filename: 'src/cli/Makefile',
            code: `CC = gcc
CFLAGS = -Wall -Wextra -g
TARGET = ../../bin/unul
LIBS = -lm -lreadline -pthread -lcurl -lraylib

build:
\t$(CC) $(CFLAGS) $(SRCS) -o $(TARGET) $(LIBS)

clean:
\trm -f $(TARGET)`,
          },
          {
            label: 'Legacy Python',
            language: 'bash',
            code: `# Jika ingin menjalankan versi Python lama (unul-legacy)
chmod +x install-legacy.sh
./install-legacy.sh
source ~/.bashrc
unul-legacy ayo tests/main.unul`,
          },
        ],
      },
      {
        id: 'perintah-cli',
        heading: 'Daftar Perintah CLI & Sistem Kenangan',
        paragraphs: [
          'Selain mengeksekusi berkas skrip, CLI UNUL memiliki fitur unik bernama Kenangan (.ingatan-unul): berkas .unll atau data teks yang didaftarkan melalui perintah ingat akan otomatis disuntikkan ke RAM Enki setiap kali program atau REPL dimulai.',
        ],
        table: {
          headers: ['Perintah', 'Fungsi', 'Catatan Perilaku'],
          rows: [
            ['unul ayo <berkas.unul>', 'Menjalankan skrip utama', 'Memuat .anu dan .ingatan-unul terlebih dahulu'],
            ['unul <berkas.unul>', 'Pintasan eksekusi langsung', 'Ekuivalen dengan unul ayo <berkas.unul>'],
            ['unul', 'Membuka REPL interaktif (unul>)', 'Keluar dengan: pergi, exit, keluar, out, atau quit'],
            ['unul ingat <berkas>', 'Menyimpan berkas ke .ingatan-unul', '.unll dieksekusi; berkas lain disuntik jadi variabel RAM'],
            ['unul ingat list', 'Melihat daftar kenangan aktif', 'Menampilkan seluruh jalur dalam .ingatan-unul'],
            ['unul lupa <berkas>', 'Menghapus satu berkas kenangan', 'Menghapus entri dari .ingatan-unul'],
            ['unul lupa semua', 'Amnesia total', 'Menghapus berkas .ingatan-unul sepenuhnya'],
          ],
        },
        callout: {
          variant: 'tip',
          title: 'Suntikan Variabel Otomatis oleh Kenangan',
          body: 'Ketika Anda menjalankan "unul ingat catatan.txt", fungsi buat_nama_variabel() di main.c mengubah karakter non-alfanumerik menjadi garis bawah sehingga isinya otomatis tersedia di RAM sebagai variabel catatan_txt.',
        },
      },
    ],
  },
  {
    slug: 'sintaksis-dasar',
    title: 'Sintaksis Dasar, Takdir & Tipe Data',
    group: 'Inti Bahasa',
    description:
      'Aturan komentar ^^, struktur datang/pergi, perbedaan takdir.soft dan takdir.hard, serta 7 tipe internal EnkiObject di level C.',
    keywords: ['sintaksis', 'takdir.soft', 'takdir.hard', 'hampa', 'datang', 'pergi', 'komentar', 'tipe data', 'objek'],
    readingMinutes: 5,
    sourceFiles: ['src/core_c/enki_lexer.c', 'src/core/enki_object.h'],
    lead: 'UNUL menggabungkan keterbacaan bahasa Indonesia alami dengan sistem tipe dinamis yang dipetakan langsung ke struktur gabungan (tagged union) EnkiObject dalam C.',
    sections: [
      {
        id: 'struktur-komentar',
        heading: 'Batas Program & Komentar',
        paragraphs: [
          'Komentar satu baris pada lexer C Enki (enki_lexer.c) menggunakan tanda ganda ^^ hingga akhir baris. Kata kunci datang menandai dimulainya kitab, sedangkan pergi langsung menghentikan eksekusi program sehingga baris sesudahnya tidak pernah dijalankan.',
        ],
        codeTabs: [
          {
            label: 'struktur.unul',
            language: 'unul',
            code: `datang
^^ Baris ini diabaikan oleh Character Stepper enki_lexer.c
ketik("Baris aktif dijalankan")
pergi
ketik("Baris ini tidak akan pernah tercetak!")`,
          },
        ],
      },
      {
        id: 'variabel-takdir',
        heading: 'Deklarasi Variabel: takdir.soft vs takdir.hard',
        paragraphs: [
          'UNUL membedakan secara tegas variabel yang boleh bermutasi (takdir.soft) dan konstanta abadi (takdir.hard). Upaya mengubah nilai variabel takdir.hard akan langsung memicu KIAMAT SINTAKSIS: Hukum Takdir Dilanggar!.',
        ],
        codeTabs: [
          {
            label: 'takdir.unul',
            language: 'unul',
            code: `datang
takdir.soft skor = 10
skor = skor + 5                 ^^ Sah: takdir.soft boleh berubah
ketik("Skor sekarang: " + skor)

takdir.hard NAMA_OS = "LinuxDNC"
^^ Baris berikut akan memicu Kiamat 'Hukum Takdir Dilanggar!':
^^ NAMA_OS = "Lainnya"
pergi`,
          },
        ],
      },
      {
        id: 'tipe-enki-object',
        heading: '7 Tipe Zat Dimensi (TipeEnki)',
        paragraphs: [
          'Setiap nilai yang hidup di RAM Enki dibungkus dalam struct EnkiObject (src/core/enki_object.h) dengan tujuh kemungkinan identitas tipe:',
        ],
        table: {
          headers: ['Enum C', 'Literal / Pembuat di UNUL', 'Keterangan Teknis'],
          rows: [
            ['ENKI_ANGKA', '42, 3.14, -7', 'Presisi ganda (double) IEEE-754'],
            ['ENKI_TEKS', '"Halo", \'UNUL\'', 'String dengan dukungan escape character (\\n, \\t, \\")'],
            ['ENKI_ARRAY', '["Air", "Api"] / ko() / ku()', 'Indeks dimulai dari 1 (1-indexed: data[1])'],
            ['ENKI_OBJEK', '{ "nama": "Enki", "energi": 9999 }', 'Kamus key-value dengan akses titik (dewa.nama) atau kurung siku (dewa["nama"])'],
            ['ENKI_BLOB', 'baca_biner("logo.png")', 'Buffer unsigned char* + ukuran byte untuk file biner'],
            ['ENKI_KOSONG', 'hampa, kosong, NULL', 'Representasi ketiadaan nilai (null)'],
            ['ENKI_PORTAL', 'buka_portal()', 'Antrian pesan thread-safe dengan Mutex & CondVar OS'],
          ],
        },
        callout: {
          variant: 'warning',
          title: 'Perhatian: Array di UNUL Berbasis Indeks 1',
          body: 'Berbeda dari C atau JavaScript, elemen pertama pada Array UNUL diakses dengan indeks 1 (contoh: kekuatan[1]). Mengakses indeks di luar batas atau menggunakan kunci string pada array akan memicu Indeks Array Cacat!.',
        },
      },
    ],
  },
  {
    slug: 'aliran-kontrol',
    title: 'Aliran Kontrol: Hukum Karma & Siklus',
    group: 'Inti Bahasa',
    description:
      'Percabangan jika/kecuali/lain/putus, ekspresi ternari sebaris, cocokkan/kasus, perulangan siklus selama, effort N kali, jadwal cron, serta kontrol henti dan terus.',
    keywords: ['jika', 'kecuali', 'maka', 'lain', 'putus', 'cocokkan', 'kasus', 'siklus', 'effort', 'jadwal', 'henti', 'terus', 'logika'],
    readingMinutes: 6,
    sourceFiles: ['src/core_c/enki_parser.c', 'src/core_c/enki_lexer.c', 'tests/c/tes_cocok.unul'],
    lead: 'Semua blok aliran kontrol di UNUL mengikuti tata bahasa seragam: gerbang pembuka maka dan gerbang penutup putus — tanpa kurung kurawal untuk blok pernyataan.',
    sections: [
      {
        id: 'percabangan-karma',
        heading: 'Percabangan (Hukum Karma) & Operator Logika',
        paragraphs: [
          'Gunakan jika ... maka, cabang tambahan kecuali ... maka (else-if), cabang bawaan lain maka, dan akhiri dengan putus. Operator logika memakai kata kunci dan, atau, serta bukan.',
        ],
        codeTabs: [
          {
            label: 'percabangan.unul',
            language: 'unul',
            code: `datang
takdir.soft nilai = 85
takdir.soft hadir = 1

jika nilai >= 80 dan hadir == 1 maka
    ketik("Lulus dengan predikat A")
kecuali nilai >= 65 maka
    ketik("Lulus standar")
lain maka
    ketik("Perlu mengulang")
putus

^^ Ternari sebaris (wajib memiliki 'maka' dan 'lain')
takdir.soft status = nilai >= 75 maka "Aman" lain "Waspada"
ketik(status)
pergi`,
          },
        ],
      },
      {
        id: 'cocokkan-kasus',
        heading: 'Pencocokan Pola (cocokkan / kasus)',
        paragraphs: [
          'Pernyataan cocokkan berfungsi layaknya switch-case. Setiap cabang kasus ... maka maupun cabang lain maka wajib ditutup dengan putus, demikian pula blok induk cocokkan.',
        ],
        codeTabs: [
          {
            label: 'tes_cocok.unul',
            language: 'unul',
            filename: 'tests/c/tes_cocok.unul',
            code: `datang
takdir.soft nama = tanya("Masukkan wujud dewa: ")

cocokkan nama maka
    kasus "Enki" maka
        ketik("Dewa Kebijaksanaan Sumeria")
    putus
    kasus "Enlil" maka
        ketik("Dewa Badai Sumeria")
    putus
    lain maka
        ketik("Dewa asing tidak dikenali!")
    putus
putus
pergi`,
          },
        ],
      },
      {
        id: 'siklus-effort-jadwal',
        heading: 'Perulangan: siklus selama, effort & jadwal',
        paragraphs: [
          'UNUL menyediakan tiga mekanisme iterasi native: siklus selama (while-loop), effort N kali (counted loop), dan jadwal (penjadwal berkala berbasis waktu). Gunakan henti untuk break dan terus untuk continue.',
        ],
        codeTabs: [
          {
            label: 'siklus.unul',
            language: 'unul',
            code: `datang
^^ 1. Siklus berbasis kondisi (while)
takdir.soft hitung = 1
siklus selama hitung <= 5 maka
    jika hitung == 3 maka
        hitung = hitung + 1
        terus   ^^ Lewati iterasi 3
    putus
    ketik("Iterasi ke-" + hitung)
    hitung = hitung + 1
putus

^^ 2. Siklus hitung pasti (effort ... kali)
effort 3 kali maka
    ketik("Denyut Enki Engine")
putus

^^ 3. Jadwal berkala (scheduler)
jadwal "1s" maka
    ketik("Tugas periodik berjalan")
    henti
putus
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'fungsi-pipa',
    title: 'Fungsi, Panah (=>) & Pipa Aliran (|>)',
    group: 'Inti Bahasa',
    description:
      'Cara mendefinisikan fungsi dengan ciptakan fungsi dan pulang, fungsi anonim panah (=>), serta gaya pemrograman fungsional menggunakan operator pipa aliran (|>).',
    keywords: ['fungsi', 'ciptakan', 'pulang', 'panah', '=>', 'pipa', '|>', 'pipeline'],
    readingMinutes: 4,
    sourceFiles: ['src/core_c/enki_parser.c', 'tests/c/tes_pipa.unul', 'example/todo-gui/app.unul'],
    lead: 'Fungsi di UNUL memiliki ruang lingkup lokal (Mini RAM Enki) tersendiri yang mewarisi konfigurasi pragma memori dari induknya, serta terintegrasi mulus dengan operator pipa aliran |>.',
    sections: [
      {
        id: 'ciptakan-fungsi',
        heading: 'Mendeklarasikan & Memanggil Fungsi',
        paragraphs: [
          'Gunakan frasa ciptakan fungsi nama(param1, param2) maka ... putus dan kembalikan hasil dengan kata kunci pulang.',
        ],
        codeTabs: [
          {
            label: 'fungsi.unul',
            language: 'unul',
            code: `datang
ciptakan fungsi hitung_luas(panjang_sisi, lebar_sisi) maka
    takdir.soft hasil = panjang_sisi * lebar_sisi
    pulang hasil
putus

takdir.soft luas = hitung_luas(12, 8)
ketik("Luas bidang: " + luas)
pergi`,
          },
        ],
      },
      {
        id: 'pipa-aliran',
        heading: 'Operator Pipa Aliran (|>) & Fungsi Panah (=>)',
        paragraphs: [
          'Operator pipa |> mengalirkan keluaran ekspresi di sisi kiri menjadi argumen pertama fungsi di sisi kanan. Parser memverifikasi bahwa target di sisi kanan pipa wajib berupa pemanggilan fungsi.',
        ],
        codeTabs: [
          {
            label: 'tes_pipa.unul',
            language: 'unul',
            filename: 'tests/c/tes_pipa.unul',
            code: `datang
^^ Mengalirkan input pengguna -> huruf besar -> cetak ke layar
dengar() |> huruf_besar() |> ketik()

^^ Rantai transformasi teks
"Arsitek UNUL" |> udang() |> huruf_besar() |> ketik()
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'hukum-tabu',
    title: 'Hukum Tabu, Kiamat Hints & unul.diary',
    group: 'Inti Bahasa',
    description:
      'Penanganan galat dengan coba/tabu/tebus/pasrah serta katalog lengkap sistem diagnostik KIAMAT SINTAKSIS dan PANDUAN CERDAS langsung dari enki_parser.c dan enki_interpreter.c.',
    keywords: ['tabu', 'coba', 'tebus', 'pasrah', 'kiamat', 'hint', 'error', 'diary', 'enlil', 'typo'],
    readingMinutes: 7,
    sourceFiles: ['src/core_c/enki_interpreter.c', 'src/core_c/enki_parser.c', 'unul.diary', 'tests/c/tes_tabu.unul'],
    lead: 'Saat kode UNUL mengalami kesalahan sintaksis atau pelanggaran hukum runtime, Enki Engine tidak sekadar berhenti: ia mencetak lokasi baris/kolom bergaya GCC, menyertakan PANDUAN CERDAS, menyarankan perbaikan typo variabel, dan menulis arsipnya ke unul.diary.',
    showKiamatCatalog: true,
    sections: [
      {
        id: 'perisai-coba-tabu',
        heading: 'Menangkap Galat dengan Hukum Tabu',
        paragraphs: [
          'Bungkus operasi yang berpotensi memicu Kiamat (seperti pembagian nol, gagal akses berkas, atau pembacaan pustaka) di dalam blok coba ... tabu ... pasrah. Anda juga dapat menambahkan blok tebus (finally) yang selalu dieksekusi baik terjadi Kiamat maupun tidak.',
        ],
        codeTabs: [
          {
            label: 'tes_tabu.unul',
            language: 'unul',
            filename: 'tests/c/tes_tabu.unul',
            code: `datang
ketik("=== MENGUJI PERISAI HUKUM TABU ===")

coba
    ketik("Memasuki zona berbahaya...")
    ketik(10 / 0)  ^^ Memicu Hukum Enlil (bagi nol)
    ketik("Ini tidak akan pernah tercetak!")
tabu
    ketik("Perisai Tabu aktif! OS berhasil diselamatkan dari kiamat.")
tebus
    ketik("Pembersihan sumber daya selalu dijalankan di blok tebus.")
pasrah

ketik("Program selesai dengan selamat!")
pergi`,
          },
          {
            label: 'unul.diary (Log Otomatis)',
            language: 'text',
            filename: 'unul.diary',
            code: `=== [WAKTU KIAMAT: 1775371483] ===
[<unul-cli>: Baris 1:1] KIAMAT SINTAKSIS: Pustaka 'pustaka.unul' DITOLAK!
   Saran: PERINGATAN DIMENSI:
Sesuai Hukum Dasar UNUL, perintah 'sowan' HANYA untuk pustaka (.unll).
Ekstensi '.unul' tidak diizinkan di jalur ini.
SOLUSI: Gunakan 'baca()' jika ingin mengambil data.
Contoh: takdir.soft data = baca("pustaka.unul")
====================================`,
          },
        ],
      },
      {
        id: 'katalog-kiamat',
        heading: 'Katalog Lengkap Kiamat Presisi & Panduan Cerdas',
        paragraphs: [
          'Berikut adalah delapan pemicu diagnostik paling penting yang tertanam langsung di fungsi pemicu_kiamat_presisi() dan kiamat_sintaksis() dalam kode C UNUL:',
        ],
      },
    ],
  },
  {
    slug: 'memori-array',
    title: 'Manajemen Memori Dual-Mode & Array',
    group: 'Sistem & Memori',
    description:
      'Kolam Arena Statis 5 MB (enki_memory.h) vs Heap Dinamis, pragma untuk array.statis dan untuk array.dinamis, serta fungsi array ko(), ku(), dan panjang().',
    keywords: ['memori', 'arena', 'statis', 'dinamis', 'array', 'ko', 'ku', 'panjang', 'enki_memory'],
    readingMinutes: 5,
    sourceFiles: ['src/core/enki_memory.h', 'src/core/enki_memory.c', 'src/core/array/ko.c', 'src/core/array/ku.c'],
    lead: 'Dewa Memori Enki (enki_memory.c) menggantikan seluruh malloc/realloc/free standar dengan pengelola memori dual-mode: Arena Statis 5 MB berlatensi nol dan Heap Dinamis fleksibel.',
    sections: [
      {
        id: 'kolam-memori-enki',
        heading: 'Arsitektur Kolam Memori 5 MB vs Heap Dinamis',
        paragraphs: [
          'Saat binary UNUL berjalan, inisialisasi_kolam_memori() menyiapkan arena statis sebesar UKURAN_KOLAM_STATIS = 5 * 1024 * 1024 byte (5 Megabyte) untuk aplikasi sistem tertanam atau perulangan padat tanpa fragmentasi heap. Sebaliknya, objek berukuran dinamis dapat dialokasikan dengan mode_dinamis = 1.',
        ],
        table: {
          headers: ['Mode Pragma', 'Fungsi Pembuat', 'Lokasi Alokasi C', 'Cocok Untuk'],
          rows: [
            ['untuk array.statis', 'ku(...)', 'Kolam Arena Statis 5 MB', 'Matriks tetap, buffer game TUI, sistem tertanam'],
            ['untuk array.dinamis', 'ko(...)', 'Heap OS via enki_alokasi(..., 1)', 'Daftar tumbuh dinamis, JSON/Imah, aplikasi GUI'],
          ],
        },
      },
      {
        id: 'contoh-array',
        heading: 'Mengaktifkan Pragma & Manipulasi Array',
        paragraphs: [
          'Memanggil ko() atau ku() sebelum mengaktifkan pragmanya akan memicu Kiamat Sihir Array Tertidur!. Anda dapat mengaktifkan kedua pragma sekaligus di awal program seperti pada contoh todo-gui.',
        ],
        codeTabs: [
          {
            label: 'array_dual.unul',
            language: 'unul',
            code: `datang
untuk array.statis
untuk array.dinamis

takdir.soft daftar = ko("Air", "Tanah", "Angin")
tambah_array(daftar, "Api")

ketik("Elemen pertama (indeks 1): " + daftar[1])
ketik("Total elemen: " + panjang(daftar))

takdir.soft koordinat = ku(10, 20, 30)
ketik("Koordinat Y: " + ambil_array(koordinat, 2))
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'pustaka-sowan',
    title: 'Modularitas: Pustaka .unll & Radar sowan',
    group: 'Sistem & Memori',
    description:
      'Cara menulis modul pustaka .unll, hukum dimensi perintah sowan, 5 tingkatan jalur pencarian Radar UNUL, serta perbandingan dengan baca().',
    keywords: ['sowan', 'unll', 'pustaka', 'modul', 'import', 'radar', 'lib'],
    readingMinutes: 4,
    sourceFiles: ['src/core_c/enki_interpreter.c', 'example/todo-gui/lib/gui.unll', 'tests/stress/app-unul/pustaka/modul_inti.unll'],
    lead: 'Perintah sowan memuat berkas pustaka .unll ke dalam ruang nama aktif melalui 5 jalur pencarian Radar UNUL — dan secara ketat menolak ekstensi .unul demi menjaga disiplin arsitektur.',
    sections: [
      {
        id: 'radar-5-jalur',
        heading: '5 Tingkatan Jalur Radar UNUL',
        paragraphs: [
          'Saat interpreter menemui sowan "nama.unll" (atau nama modul singkat seperti sowan gui), Radar UNUL menyisir lima lokasi berikut secara berurutan hingga berkas ditemukan:',
        ],
        bullets: [
          '1. Folder Lokal (./) — sejajar dengan skrip yang sedang dijalankan.',
          '2. Folder Pustaka Aplikasi (./lib/) — konvensi standar proyek multi-berkas UNUL.',
          '3. Jalur Sistem (/usr/lib/unul/ atau /opt/unul/lib/) — pustaka global lintas pengguna.',
          '4. Jalur User (~/.unul/lib/) — koleksi pustaka pribadi pengembang.',
          '5. Jalur Lokal User (~/.local/lib/unul/) — mengikuti spesifikasi XDG Linux.',
        ],
        codeTabs: [
          {
            label: 'lib/sapa.unll',
            language: 'unul',
            filename: 'lib/sapa.unll',
            code: `^^ Pustaka reusable berekstensi .unll
ciptakan fungsi salam_arsitek(nama) maka
    pulang "Halo, Arsitek " + nama + "!"
putus`,
          },
          {
            label: 'main.unul',
            language: 'unul',
            filename: 'main.unul',
            code: `datang
sowan "sapa.unll"
ketik(salam_arsitek("Enki"))
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'konkurensi-portal',
    title: 'Konkurensi: Utas Paralel & Portal Antar-Dimensi',
    group: 'Sistem & Memori',
    description:
      'Menjalankan fungsi secara asinkron di thread POSIX menggunakan utas/gaib, komunikasi aman dengan buka_portal(), lempar(), tangkap(), dan penundaan jeda().',
    keywords: ['utas', 'gaib', 'thread', 'pthread', 'portal', 'buka_portal', 'lempar', 'tangkap', 'jeda', 'konkurensi'],
    readingMinutes: 5,
    sourceFiles: ['src/core_c/enki_scheduler.c', 'src/core/enki_object.h', 'tests/c/tes_utas.unul'],
    lead: 'Didukung oleh pthread di level C, UNUL memungkinkan pemrosesan paralel non-blocking lewat kata kunci utas (atau gaib) dan pertukaran data bebas race-condition melalui ENKI_PORTAL.',
    sections: [
      {
        id: 'utas-latar-belakang',
        heading: 'Meluncurkan Utas Latar Belakang',
        paragraphs: [
          'Menambahkan kata kunci utas (atau sinonimnya gaib) di depan pemanggilan fungsi akan menjalankan fungsi tersebut pada thread terpisah sehingga alur utama langsung berlanjut tanpa menunggu.',
        ],
        codeTabs: [
          {
            label: 'tes_utas.unul',
            language: 'unul',
            filename: 'tests/c/tes_utas.unul',
            code: `datang
ciptakan fungsi tugas_berat() maka
    jeda("2s")
    ketik("Tugas berat di latar belakang SELESAI!")
putus

ketik("1. Memulai program...")
utas tugas_berat()  ^^ Dijalankan paralel tanpa memblokir
ketik("2. Program utama langsung lanjut!")

jeda("3s")
ketik("3. Program utama selesai.")
pergi`,
          },
        ],
      },
      {
        id: 'portal-komunikasi',
        heading: 'Sinkronisasi Aman dengan buka_portal, lempar & tangkap',
        paragraphs: [
          'Struct ENKI_PORTAL menyimpan antrian objek yang dilindungi oleh OS Wrapper Mutex (gembok) dan Condition Variable (sinyal), identik dengan pola Go Channels.',
        ],
        codeTabs: [
          {
            label: 'portal_channel.unul',
            language: 'unul',
            code: `datang
takdir.soft saluran = buka_portal()

ciptakan fungsi pekerja() maka
    jeda("1s")
    lempar(saluran, "Paket data dari utas pekerja")
putus

utas pekerja()
takdir.soft pesan = tangkap(saluran)
ketik("Diterima dari portal: " + pesan)
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'otim-snul-ui',
    title: 'Antarmuka Native: OTIM & SNUL (TUI & Raylib GUI)',
    group: 'UI, Data & OS',
    description:
      'Membangun aplikasi desktop Raylib dan antarmuka terminal TUI dengan markup .otim (#!datang ... pergi!#), stylesheet .snul (@selector, :hover), serta manipulasi DOM reaktif retas_memori_dom().',
    keywords: ['otim', 'snul', 'gui', 'tui', 'raylib', 'raygui', 'muat_otim', 'muat_snul', 'tampilkan_gui', 'retas_memori_dom'],
    readingMinutes: 6,
    sourceFiles: ['src/otim/otim_lexer.h', 'src/snul/snul_lexer.h', 'src/gui/gui_renderer.c', 'example/todo-gui/login.otim', 'example/todo-gui/gaya.snul'],
    lead: 'Alih-alih menggambar piksel secara manual, UNUL memisahkan struktur tampilan (.otim) dan gaya visual (.snul) — satu pasang berkas yang dapat dirender ke terminal (TUI) maupun jendela grafis Raylib (GUI).',
    sections: [
      {
        id: 'markup-otim-snul',
        heading: 'Anatomi Berkas .otim dan .snul',
        paragraphs: [
          'Berkas .otim selalu dibuka dengan header #!datang dan ditutup dengan pergi!#. Tag mendukung atribut id="..." dan pengait gaya @nama_selector yang didefinisikan di berkas .snul (termasuk pseudo-state :hover).',
        ],
        codeTabs: [
          {
            label: 'login.otim',
            language: 'html',
            filename: 'example/todo-gui/login.otim',
            code: `#!datang
<wadah id="layar_login" @layar.utama>
    <judul id="t1"> === PORTAL TODO URANTIA === </judul>
    <masukan id="id_nama"> Nama Pengguna : </masukan>
    <masukan_sandi id="id_sandi"> Kata Sandi : </masukan_sandi>
    <teks id="id_notif" @teks.peringatan> </teks>
    <tombol id="btn_masuk" @tombol> Masuk Sistem </tombol>
</wadah>
pergi!#`,
          },
          {
            label: 'gaya.snul',
            language: 'css',
            filename: 'example/todo-gui/gaya.snul',
            code: `@layar.utama {
    warna_latar: #1E1E1EFF;
    warna_teks: #00FF00FF;
    susunan: kolom;
    lebar: penuh;
}

@tombol {
    warna_latar: #2C3E50FF;
    warna_teks: #FFFFFFFF;
    lebar: 300;
    tinggi: 40;
}

@tombol:hover {
    warna_latar: #E74C3CFF;
    warna_teks: #FFFFFFFF;
}`,
          },
          {
            label: 'app.unul',
            language: 'unul',
            filename: 'example/todo-gui/app.unul',
            code: `datang
untuk array.dinamis
sowan gui

takdir.soft ui_login = muat_otim("login.otim")
takdir.soft gaya_utama = muat_snul("gaya.snul")

^^ Perbarui teks notifikasi DOM secara dinamis
retas_memori_dom(ui_login, "id_notif", "Silakan masuk dengan akun Anda.")

^^ Render ke jendela Raylib GUI (atau tampilkan_tui untuk terminal)
takdir.soft respon = tampilkan_gui(ui_login, gaya_utama, "Portal Todo UNUL")
pergi`,
          },
        ],
      },
      {
        id: 'kanvas-game-tui',
        heading: 'Mode Kanvas Terminal untuk Mini-Game',
        paragraphs: [
          'Untuk aplikasi real-time seperti Snake atau Flappy Bird (lihat folder example/mini-games/), UNUL menyediakan primitif layar terminal langsung: layar_alternatif_buka(), layar_bersih(), layar_kursor(x, y), layar_piksel(), dan pembacaan input non-blocking layar_baca_tombol().',
        ],
      },
    ],
  },
  {
    slug: 'contoh-game-tui-gui',
    title: 'Contoh Game TUI & Aplikasi GUI UNUL',
    group: 'UI, Data & OS',
    description:
      'Bedah kode nyata 5 proyek interaktif dari repositori wisatamasalalu/unul: Snake Sakti, Flappy Kotak Sakti, Tic-Tac-Toe PvP & Bot, Monster CLI UNULZILLA, dan Todo GUI Multi-User Raylib.',
    keywords: [
      'game',
      'snake',
      'flappy',
      'tic-tac-toe',
      'monster',
      'unulzilla',
      'todo-gui',
      'tui',
      'gui',
      'layar_piksel',
      'layar_baca_tombol',
      'layar_alternatif_buka',
      'raylib',
    ],
    readingMinutes: 8,
    sourceFiles: [
      'example/mini-games/snake.unul',
      'example/mini-games/flappy.unul',
      'example/tic-tac-toe/app.unul',
      'example/monster-cli/main.unul',
      'example/todo-gui/app.unul',
    ],
    lead: 'Pelajari langsung cara membangun game terminal berlatensi rendah (TUI kanvas piksel) maupun aplikasi desktop grafis berbasis Raylib dari lima contoh nyata di repositori wisatamasalalu/unul.',
    showGameShowcase: true,
    sections: [
      {
        id: 'primitif-kanvas-tui',
        heading: 'Primitif Kanvas Terminal & Input Non-Blocking',
        paragraphs: [
          'Seluruh mini-game terminal di UNUL menggunakan buffer layar alternatif agar tidak mengotori riwayat terminal pengguna. Setiap frame dibersihkan lalu digambar ulang menggunakan koordinat (x, y) dan warna heksadesimal langsung dari fungsi C di tui_renderer.c.',
        ],
        table: {
          headers: ['Fungsi Bawaan', 'Peran di Game Loop', 'Contoh Pemakaian Nyata'],
          rows: [
            ['layar_alternatif_buka()', 'Masuk ke alternate screen buffer tanpa scroll', 'Dipanggil sekali sebelum siklus selama aktif'],
            ['layar_bersih()', 'Membersihkan kanvas di setiap tick frame', 'Awal iterasi loop Snake & Flappy'],
            ['layar_piksel(x, y, bentuk, hex)', 'Menggambar karakter piksel/garis berwarna', 'layar_piksel(50, y, "garis_v", "#4444FF")'],
            ['layar_cetak(x, y, teks, hex)', 'Mencetak skor, HUD, atau sprite teks di posisi presisi', 'layar_cetak(2, 22, "SKOR: " + skor, "#FFFF00")'],
            ['layar_baca_tombol()', 'Membaca tombol WASD / PANAH / SPASI / ESC non-blocking', 'Jika tombol == "PANAH_ATAS" maka arah = "ATAS"'],
            ['acak(min, maks)', 'Generator angka acak integer untuk makanan, pipa & Bot', 'makanan_x = acak(2, 48)'],
          ],
        },
        callout: {
          variant: 'tip',
          title: 'Indeks Array 1-Based di Semua Game UNUL',
          body: 'Baik koordinat ekor ular (ular_x[1]) maupun papan Tic-Tac-Toe (papan[1] hingga papan[9]) selalu menggunakan indeks mulai dari 1 mengikuti konvensi Enki Engine.',
        },
      },
      {
        id: 'bedah-5-proyek-nyata',
        heading: 'Penjelajah Interaktif 5 Game TUI & GUI Asli',
        paragraphs: [
          'Pilih salah satu dari lima proyek contoh di bawah ini untuk meninjau arsitektur loop, kontrol tombol, penyimpanan .imah, serta cuplikan kode sumber asli dari github.com/wisatamasalalu/unul.',
        ],
      },
    ],
  },
  {
    slug: 'imah-kripto-anu',
    title: 'Database Imah (.imah), Brankas .choe & Rahasia .anu',
    group: 'UI, Data & OS',
    description:
      'Persistensi objek bersarang di berkas .imah (ekspor, impor, tanam_imah, tarik_imah, cari_imah), penyegelan kriptografi .choe, hashing bergaram, serta pemuatan environment .anu.',
    keywords: ['imah', 'database', 'ekspor', 'impor', 'tanam_imah', 'tarik_imah', 'choe', 'enkripsi', 'hash', 'anu', 'tarik_rahasia'],
    readingMinutes: 6,
    sourceFiles: ['tests/c/tes_imah.unul', 'tests/c/tes_kripto.unul', 'example/todo-gui/app.unul'],
    lead: 'UNUL dilengkapi penyimpanan data persisten tanpa server eksternal (.imah), enkripsi berkas native (.choe), dan pemuatan kunci rahasia berbasis environment (.anu).',
    sections: [
      {
        id: 'database-imah',
        heading: 'Membekukan & Mengakses Data di Berkas .imah',
        paragraphs: [
          'Gunakan ekspor()/impor() untuk serialisasi objek kompleks secara menyeluruh, atau tanam_imah()/tarik_imah() untuk pembacaan dan penulisan kunci spesifik menggunakan dot-notation (contoh: "pengguna.enki").',
        ],
        codeTabs: [
          {
            label: 'tes_imah.unul',
            language: 'unul',
            filename: 'tests/c/tes_imah.unul',
            code: `datang
untuk array.dinamis

takdir.soft dewa = {
    "nama": "Enki",
    "gelar": "Arsitek",
    "kekuatan": ["Air", "Kecerdasan", "Ciptaan"],
    "status": {"hidup": 1, "energi": 9999}
}

^^ Membekukan objek ke kapsul .imah
ekspor(dewa, "kapsul_waktu.imah")

^^ Mencairkan kembali ke RAM
takdir.soft wujud_baru = impor("kapsul_waktu.imah")
ketik(wujud_baru.kekuatan[2]) ^^ Output: Kecerdasan

^^ Mutasi langsung berdasarkan jalur kunci
tanam_imah("database.imah", "pengguna.arsitek", hash("sandi_ku", "GARAM_1"))
takdir.soft tersimpan = tarik_imah("database.imah", "pengguna.arsitek")
pergi`,
          },
        ],
      },
      {
        id: 'kripto-choe-anu',
        heading: 'Kriptografi .choe & Pemuatan Rahasia .anu',
        paragraphs: [
          'Saat memanggil enkripsi_berkas() dengan nama target tanpa ekstensi, Enki Engine otomatis membubuhkan ekstensi eksklusif .choe. Sementara untuk manajemen secret, aktifkan pragma butuh .anu lalu panggil tarik_rahasia("NAMA_KUNCI").',
        ],
        codeTabs: [
          {
            label: 'rahasia_dan_choe.unul',
            language: 'unul',
            code: `datang
butuh .anu

takdir.hard KUNCI = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft sandi_input = bisik("Masukkan kunci penyegelan: ")

^^ Menyegel CSV menjadi list_rahasia.choe
enkripsi_berkas("list_test.csv", sandi_input, "list_rahasia")

^^ Memulihkan kembali ke format asli
enkripsi_berkas("list_rahasia.choe", sandi_input, "list_pulih.csv")
pergi`,
          },
          {
            label: '.anu.example',
            language: 'bash',
            filename: '.anu.example',
            code: `KUNCI_MUTLAK=rahasia_dimensi_enki
GARAM_SANDI=garam_acak_produksi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'jaringan-os-biner',
    title: 'Jaringan HTTP, Biner (BLOB) & Eksekusi OS',
    group: 'UI, Data & OS',
    description:
      'Permintaan HTTP via libcurl (ambil, setor, ubah), manipulasi file biner & steganografi (baca_biner, gabung_biner, potong_biner, Base64), serta integrasi shell OS.',
    keywords: ['http', 'curl', 'ambil', 'setor', 'ubah', 'biner', 'blob', 'base64', 'stegano', 'eksekusi', 'jalankan'],
    readingMinutes: 4,
    sourceFiles: ['src/core_c/enki_network.c', 'src/core_c/enki_file_system.c', 'src/core_c/enki_os.c', 'tests/c/tes_jaringan.unul'],
    lead: 'Berkat tautan native ke libcurl dan syscall POSIX, skrip UNUL dapat menarik API eksternal, memproses byte biner gambar untuk steganografi, hingga mengorkestrasi perintah sistem Linux.',
    sections: [
      {
        id: 'http-curl',
        heading: 'Permintaan Jaringan (ambil, setor, ubah)',
        paragraphs: [
          'Fungsi ambil(url) melakukan HTTP GET langsung melalui libcurl, sementara setor() dan ubah() menangani pengiriman payload POST dan PUT.',
        ],
        codeTabs: [
          {
            label: 'tes_jaringan.unul',
            language: 'unul',
            filename: 'tests/c/tes_jaringan.unul',
            code: `datang
takdir.soft data = ambil("https://raw.githubusercontent.com/wisatamasalalu/unul/main/README.MD")
ketik("Isi README dari GitHub:")
ketik(data)
pergi`,
          },
        ],
      },
      {
        id: 'manipulasi-biner',
        heading: 'Manipulasi Buffer Biner & Base64',
        paragraphs: [
          'Operasi baca_biner(), panjang_biner(), potong_biner(), gabung_biner(), dan tulis_biner() bekerja langsung pada struct ENKI_BLOB (unsigned char*). Di folder tests/c/stegano.unul, fitur ini dipakai untuk menyisipkan data rahasia ke akhir berkas gambar PNG/JPG.',
        ],
        codeTabs: [
          {
            label: 'biner_base64.unul',
            language: 'unul',
            code: `datang
takdir.soft mentah = baca_biner("logo.png")
ketik("Ukuran byte: " + panjang_biner(mentah))

takdir.soft encoded = ke_base64(mentah)
takdir.soft dipulihkan = dari_base64(encoded)
tulis_biner("logo_salinan.png", dipulihkan)
pergi`,
          },
        ],
      },
    ],
  },
  {
    slug: 'referensi-bawaan',
    title: 'Referensi Lengkap 60+ Fungsi Bawaan',
    group: 'Referensi & Deploy',
    description:
      'Kamus interaktif seluruh fungsi bawaan Enki Engine C lengkap dengan kategori, tanda tangan parameter, contoh penggunaan, dan lokasi berkas C aslinya.',
    keywords: ['referensi', 'api', 'fungsi', 'bawaan', 'stdlib', 'ketik', 'imah', 'otim', 'snul'],
    readingMinutes: 8,
    sourceFiles: ['src/core_c/enki_interpreter.c', 'src/core_c/enki_network.c', 'src/gui/gui_renderer.c'],
    lead: 'Cari dan saring seluruh fungsi standar bawaan yang terdaftar di Enki Engine (enki_interpreter.c, enki_network.c, enki_file_system.c, tui_renderer.c, dan gui_renderer.c).',
    showBuiltinExplorer: true,
    sections: [
      {
        id: 'indeks-fungsi',
        heading: 'Penjelajah Fungsi Standar UNUL',
        paragraphs: [
          'Gunakan filter kategori atau kotak pencarian di bawah untuk menemukan fungsi bawaan, parameter, dan contoh kode yang Anda butuhkan.',
        ],
      },
    ],
  },
  {
    slug: 'deploy-mintlify',
    title: 'Deploy Statis & Ekspor Template Mintlify',
    group: 'Referensi & Deploy',
    description:
      'Panduan lengkap men-deploy portal UNUL AI ke Cloudflare Workers (@opennextjs/cloudflare dengan R2 Incremental + Regional Cache), GitHub Pages, Netlify, dan Vercel, dilengkapi generator docs.json bergaya Mintlify dan README.md siap pakai.',
    keywords: [
      'deploy',
      'mintlify',
      'github pages',
      'netlify',
      'vercel',
      'cloudflare workers',
      'cloudflare pages',
      'opennext',
      'wrangler',
      'r2 cache',
      'docs.json',
      'readme',
    ],
    readingMinutes: 6,
    sourceFiles: ['wrangler.toml', 'open-next.config.ts', 'scripts/smart-build.mjs', 'README.MD'],
    lead: 'Anda dapat langsung mempublikasikan portal UNUL AI ini ke Cloudflare Workers (dengan OpenNext R2 Incremental + Regional Cache), Vercel, Netlify, GitHub Pages, atau mengekspor paket docs.json & MDX Mintlify siap pakai.',
    showDeployExport: true,
    sections: [
      {
        id: 'auto-config-multi-platform',
        heading: 'Auto-Konfigurasi Lintas Platform via .env.example',
        paragraphs: [
          'Portal dokumentasi UNUL kini dilengkapi detektor lingkungan otomatis di next.config.ts dan scripts/smart-build.mjs yang membaca variabel DEPLOY_TARGET, WORKERS_CI, NEXT_PUBLIC_BASE_PATH, dan NEXT_PUBLIC_ENABLE_AI. Dengan nilai bawaan DEPLOY_TARGET=auto, satu basis kode yang sama otomatis menyesuaikan mode build untuk Cloudflare Workers (OpenNext), GitHub Pages, Vercel, Netlify, maupun server AI Studio.',
          'Khusus pada Cloudflare Workers (Worker unulai), adaptor @opennextjs/cloudflare dikonfigurasi memakai r2IncrementalCache yang dibungkus withRegionalCache (mode "long-lived", shouldLazilyUpdateOnCacheHit: true) dengan binding NEXT_INC_CACHE_R2_BUCKET ke bucket unulai-opennext-cache serta WORKER_SELF_REFERENCE ke "unulai" (bebas galat API Cloudflare 10143). Seluruh 31 chunk dataset statis (.jsonl.txt) dan arsip ZIP disajikan langsung oleh binding ASSETS di edge, sementara API /api/engine/* memakai D1 (ENKI_DB), KV (ENKI_KV), dan R2 (ENKI_R2) secara dinamis sehingga tidak memerlukan Durable Objects.',
        ],
        callout: {
          variant: 'tip',
          title: 'R2 Incremental + Regional Cache Tanpa Durable Objects',
          body: 'Jika Anda men-deploy ke Worker dengan nama berbeda di akun Cloudflare Anda, pastikan nilai name dan WORKER_SELF_REFERENCE di wrangler.toml diubah identik mengikuti nama Worker tujuan, serta pastikan bucket R2 untuk NEXT_INC_CACHE_R2_BUCKET sudah tersedia di dashboard Cloudflare.',
        },
      },
      {
        id: 'perbandingan-hosting',
        heading: 'Opsi Deployment: Cloudflare Workers, Vercel, Netlify & GitHub Pages',
        paragraphs: [
          'Pilih strategi deployment sesuai kebutuhan fitur: gunakan Next.js full-stack (Cloudflare Workers OpenNext / Vercel / Netlify) jika ingin tetap menjalankan Asisten AI Gemini dan Enki Bug Tracker di server, atau gunakan GitHub Pages static export / paket ZIP MDX Mintlify untuk dokumentasi statis murni.',
        ],
        table: {
          headers: ['Platform', 'Deteksi Otomatis', 'Output Build', 'Status Fitur AI Server'],
          rows: [
            ['Cloudflare Workers', 'WORKERS_CI=1 (OpenNext)', '.open-next/worker.js + assets', 'Aktif Penuh (Workers + R2 Regional Cache + D1/KV)'],
            ['Vercel', 'VERCEL=1 (auto)', 'standalone / Next.js', 'Aktif Penuh (Serverless / Edge)'],
            ['Netlify', 'NETLIFY=true (auto)', '@netlify/plugin-nextjs', 'Aktif Penuh (Netlify Functions)'],
            ['GitHub Pages', 'GITHUB_ACTIONS=true / DEPLOY_TARGET=github-pages', 'out/ (output: export)', 'Mode Statis (Kiamat Lab, Cari, SVG & ZIP aktif)'],
            ['Mintlify Cloud', 'Langsung dari repo GitHub', 'docs.json + *.mdx', 'Built-in Mintlify'],
          ],
        },
      },
    ],
  },
];

export const UNUL_GAME_EXAMPLES: UnulGameExample[] = [
  {
    id: 'snake',
    title: 'Snake Sakti (TUI)',
    mode: 'TUI Kanvas Piksel',
    repoPath: 'example/mini-games/snake.unul',
    controls: 'W / A / S / D atau Tombol Panah · ESC untuk keluar',
    persistence: 'skor_ular.imah (Highscore persisten)',
    keyApis: [
      'untuk array.dinamis',
      'layar_alternatif_buka()',
      'layar_bersih()',
      'layar_piksel(x, y, tipe, hex)',
      'layar_cetak(x, y, teks, hex)',
      'layar_baca_tombol()',
      'acak(2, 48)',
    ],
    summary:
      'Game ular klasik berbasis kanvas terminal berwarna heksadesimal (#4444FF dinding, #00FF00 tubuh ular, #FF0000 apel) dengan array dinamis koordinat ular_x dan ular_y.',
    architectureNotes: [
      'Memakai pragma untuk array.dinamis agar panjang tubuh ular (ular_x, ular_y) dapat tumbuh tak terbatas saat memakan apel.',
      'Setiap tick frame membaca tombol secara non-blocking lewat layar_baca_tombol() dengan pencegahan berbalik arah 180 derajat.',
      'Menggambar arena 50×20 memakai bentuk "garis_h", "garis_v", "titik", dan "penuh" langsung ke buffer terminal.',
    ],
    code: `datang
untuk array.dinamis

^^ Buka kanvas layar alternatif terminal (TUI)
layar_alternatif_buka()

takdir.soft ular_x = [10, 9, 8]
takdir.soft ular_y = [10, 10, 10]
takdir.soft arah = "KANAN"
takdir.soft makanan_x = acak(2, 48)
takdir.soft makanan_y = acak(2, 18)
takdir.soft skor = 0
takdir.soft hidup = 1

siklus selama hidup == 1 maka
    layar_bersih()

    ^^ Gambar dinding arena 50 x 20 berwarna biru (#4444FF)
    takdir.soft x = 1
    siklus selama x <= 50 maka
        layar_piksel(x, 1, "garis_h", "#4444FF")
        layar_piksel(x, 20, "garis_h", "#4444FF")
        x = x + 1
    putus

    ^^ Gambar makanan (#FF0000) & tubuh ular (#00FF00)
    layar_piksel(makanan_x, makanan_y, "titik", "#FF0000")
    layar_piksel(ular_x[1], ular_y[1], "penuh", "#00FF00")
    layar_cetak(2, 22, "SNAKE SAKTI | SKOR: " + skor, "#FFFF00")

    ^^ Input non-blocking WASD / Panah / ESC
    takdir.soft tombol = layar_baca_tombol()
    jika tombol == "w" atau tombol == "PANAH_ATAS" maka
        arah = "ATAS"
    putus
    jika tombol == "ESC" maka
        hidup = 0
    putus
    jeda("100ms")
putus
pergi`,
    sandboxCode: `datang
untuk array.dinamis
^^ Simulasi langkah pertama Snake Sakti (example/mini-games/snake.unul)
takdir.soft kepala_x = 10
takdir.soft kepala_y = 10
takdir.soft makanan_x = 11
takdir.soft skor = 0

kepala_x = kepala_x + 1
skor = skor + 10
takdir.soft ekor = ko(11, 10, 9)
ketik("Kepala Snake bergerak ke X = " + kepala_x)
ketik("Apel dimakan! Skor = " + skor)
ketik("Koordinat X tubuh = " + ekor)
pergi`,
  },
  {
    id: 'flappy',
    title: 'Flappy Kotak Sakti (TUI)',
    mode: 'TUI Kanvas Piksel',
    repoPath: 'example/mini-games/flappy.unul',
    controls: 'W / PANAH_ATAS / SPASI untuk mengepak · ESC untuk keluar',
    persistence: 'Stateless sesi terminal (reset instan)',
    keyApis: [
      'layar_alternatif_buka()',
      'layar_bersih()',
      'layar_piksel(x, y, tipe, hex)',
      'layar_baca_tombol()',
      'acak(6, 14)',
      'jeda("80ms")',
    ],
    summary:
      'Mini-game fisika gravitasi real-time: burung jatuh dengan percepatan kecepatan_y + 1, melompat ke atas dengan impuls -3, dan menghindari pipa bergerak dengan celah acak.',
    architectureNotes: [
      'Loop fisika sederhana namun responsif: tombol lompat langsung menimpa kecepatan_y = -3 sementara gravitasi menambah +1 di setiap frame.',
      'Pipa bergeser ke kiri sebesar 3 kolom per tick (pipa_x = pipa_x - 3) dan di-respawn di kanan layar dengan celah vertikal acak(6, 14).',
      'Tabrakan mendeteksi batas atas/bawah layar (burung_y >= 20 atau burung_y <= 1) maupun tumbukan kolom pipa.',
    ],
    code: `datang
layar_alternatif_buka()

takdir.soft burung_y = 10
takdir.soft kecepatan_y = 0
takdir.soft pipa_x = 46
takdir.soft celah_y = acak(6, 14)
takdir.soft skor = 0
takdir.soft jalan = 1

siklus selama jalan == 1 maka
    layar_bersih()

    ^^ Baca tombol kepak sayap non-blocking
    takdir.soft tombol = layar_baca_tombol()
    jika tombol == "w" atau tombol == "PANAH_ATAS" atau tombol == " " maka
        kecepatan_y = -3
    putus
    jika tombol == "ESC" maka
        jalan = 0
    putus

    ^^ Fisika gravitasi & pergerakan pipa
    kecepatan_y = kecepatan_y + 1
    burung_y = burung_y + kecepatan_y
    pipa_x = pipa_x - 3

    jika pipa_x < 2 maka
        pipa_x = 48
        celah_y = acak(6, 14)
        skor = skor + 1
    putus

    ^^ Deteksi tabrakan lantai / langit-langit
    jika burung_y >= 20 atau burung_y <= 1 maka
        jalan = 0
    putus

    layar_piksel(10, burung_y, "penuh", "#FFFF00")
    layar_cetak(2, 22, "FLAPPY KOTAK SAKTI | SKOR: " + skor, "#00FFAA")
    jeda("80ms")
putus
pergi`,
    sandboxCode: `datang
^^ Simulasi fisika Flappy Kotak Sakti (example/mini-games/flappy.unul)
takdir.soft burung_y = 10
takdir.soft kecepatan_y = -3
takdir.soft pipa_x = 46
takdir.soft skor = 0

kecepatan_y = kecepatan_y + 1
burung_y = burung_y + kecepatan_y
pipa_x = pipa_x - 3
skor = skor + 1

ketik("Burung Y setelah kepak = " + burung_y)
ketik("Pipa X bergeser ke     = " + pipa_x)
ketik("Skor melewati celah    = " + skor)
pergi`,
  },
  {
    id: 'tictactoe',
    title: 'Tic-Tac-Toe PvP & Bot',
    mode: 'TUI Interaktif',
    repoPath: 'example/tic-tac-toe/app.unul',
    controls: 'Pilih Mode 1 (Bot) / 2 (PvP) · Navigasi sel 1–9',
    persistence: 'Memori papan array dinamis 1-indexed',
    keyApis: [
      'untuk array.dinamis',
      'layar_bersih()',
      'acak(1, 2)',
      'tanya(prompt)',
      'ciptakan fungsi ... maka ... putus',
    ],
    summary:
      'Permainan papan 3×3 lengkap dengan menu pilihan mode (Lawan Komputer Bot vs Player vs Player), pengacakan adil simbol X/O, dan pemeriksaan 8 garis kemenangan.',
    architectureNotes: [
      'Menyimpan papan pada array 1-indexed berukuran 9 sel aktif ("-" untuk kosong, "X" dan "O" untuk terisi).',
      'Pada mode Bot, peran siapa yang mulai lebih dulu diundi memakai acak(1, 2) sehingga permainan adil.',
      'Validasi langkah mencegah pemain menimpa kotak yang sudah terisi sebelum berganti giliran.',
    ],
    code: `datang
untuk array.dinamis

takdir.soft papan = ["-", "-", "-", "-", "-", "-", "-", "-", "-"]
ketik("=== TIC-TAC-TOE UNUL ===")
ketik("1. Lawan Komputer (Bot)")
ketik("2. Player vs Player")
takdir.soft mode = tanya("Pilih mode (1/2): ")

^^ Undian peran X / O secara adil
takdir.soft undi = acak(1, 2)
takdir.soft pemain_simbol = "X"
jika undi == 2 maka
    pemain_simbol = "O"
putus

ciptakan fungsi cetak_papan(p) maka
    ketik(" " + p[1] + " | " + p[2] + " | " + p[3])
    ketik("---+---+---")
    ketik(" " + p[4] + " | " + p[5] + " | " + p[6])
    ketik("---+---+---")
    ketik(" " + p[7] + " | " + p[8] + " | " + p[9])
putus

papan[5] = pemain_simbol
cetak_papan(papan)
ketik("Anda bermain sebagai: " + pemain_simbol + " (Mode " + mode + ")")
pergi`,
    sandboxCode: `datang
untuk array.dinamis
^^ Contoh papan Tic-Tac-Toe 1-indexed (example/tic-tac-toe/app.unul)
takdir.soft baris1 = ko("X", "O", "-")
takdir.soft baris2 = ko("-", "X", "-")
takdir.soft baris3 = ko("O", "-", "X")
ketik("Baris 1: " + baris1)
ketik("Baris 2: " + baris2)
ketik("Baris 3: " + baris3)
ketik("Diagonal utama penuh -> X menang!")
pergi`,
  },
  {
    id: 'monster-cli',
    title: 'UNULZILLA Monster CLI',
    mode: 'Hibrida TUI + OTIM/SNUL',
    repoPath: 'example/monster-cli/main.unul',
    controls: 'Tombol OTIM: Beri Makan · Ajak Main · Tidur · Simpan & Keluar',
    persistence: 'monster.imah (Save/Load otomatis dengan Hukum Tabu)',
    keyApis: [
      'muat_snul("gaya.snul")',
      'cari("monster.imah")',
      'impor("monster.imah")',
      'ekspor(db, "monster.imah")',
      'tampilkan_tui(otim, snul)',
      'coba ... tabu ... pasrah',
    ],
    summary:
      'Virtual pet ala Tamagotchi yang menggabungkan markup .otim dinamis, stylesheet .snul, ekspresi ASCII monster adaptif, dan save game persisten .imah yang dilindungi perisai Hukum Tabu.',
    architectureNotes: [
      'Memeriksa keberadaan monster.imah saat boot; jika file belum ada atau rusak, blok coba/tabu menangkap Kiamat dan menetaskan monster baru.',
      'Merakit string markup #!datang ... <areanulis id="layar_monster"> ... pergi!# secara dinamis sesuai mood monster: ( O _ O ) saat bahagia atau ( T _ T ) saat lapar.',
      'Setiap interaksi (makan, main, tidur) mengubah stat_lapar, stat_bahagia, dan stat_umur lalu menyimpan ulang ke monster.imah.',
    ],
    code: `datang
untuk array.dinamis

takdir.soft gaya = muat_snul("gaya.snul")
takdir.soft stat_lapar = 20
takdir.soft stat_bahagia = 80
takdir.soft stat_umur = 1

^^ Muat data monster dari monster.imah dengan perisai Hukum Tabu
jika cari("monster.imah") == 1 maka
    coba
        takdir.soft db = impor("monster.imah")
        stat_lapar = db.lapar
        stat_bahagia = db.bahagia
        stat_umur = db.umur
    tabu
        ketik("Save lama rusak, menetaskan UNULZILLA baru...")
    pasrah
putus

^^ Tentukan ekspresi ASCII berdasarkan status mood
takdir.soft wajah = "( O _ O )  Bahagia!"
jika stat_lapar > 70 maka
    wajah = "( T _ T )  Lapar banget!"
putus

^^ Rakit UI .otim dinamis dan tampilkan di terminal (TUI)
takdir.soft ui_otim = "#!datang\\n<wadah id=\\"utama\\">\\n<judul>=== UNULZILLA v1 ===</judul>\\n<areanulis id=\\"layar_monster\\">" + wajah + "</areanulis>\\n<tombol id=\\"btn_makan\\">Beri Makan</tombol>\\n</wadah>\\npergi!#"
ketik("Umur UNULZILLA: " + stat_umur + " hari | " + wajah)
pergi`,
    sandboxCode: `datang
^^ Simulasi status & perisai Hukum Tabu UNULZILLA (example/monster-cli/main.unul)
takdir.soft stat_lapar = 25
takdir.soft stat_bahagia = 85
takdir.soft wajah = "( O _ O ) Bahagia!"

coba
    ketik("Memeriksa brankas monster.imah...")
    ketik("Status UNULZILLA -> Lapar: " + stat_lapar + ", Bahagia: " + stat_bahagia)
    ketik("Ekspresi: " + wajah)
tabu
    ketik("Fallback menetaskan monster baru.")
pasrah
pergi`,
  },
  {
    id: 'todo-gui',
    title: 'Todo GUI Multi-User SPA',
    mode: 'GUI Desktop Raylib',
    repoPath: 'example/todo-gui/app.unul',
    controls: 'Mouse & Keyboard native Raylib (Login, Register, Reset, Dashboard)',
    persistence: 'database.imah + .anu (KUNCI_MUTLAK & hash sandi)',
    keyApis: [
      'butuh .anu',
      'tarik_rahasia("KUNCI_MUTLAK")',
      'muat_otim("login.otim")',
      'muat_snul("gaya.snul")',
      'tampilkan_gui(ui, gaya, judul)',
      'retas_memori_dom(ui, id, teks)',
      'tanam_imah / tarik_imah / hash',
    ],
    summary:
      'Aplikasi desktop grafis multi-halaman penuh di atas Raylib + Raygui: memiliki alur autentikasi lengkap (Login, Register, Reset Sandi) dan Dashboard Todo per pengguna.',
    architectureNotes: [
      'Memisahkan 4 layar tampilan dalam berkas .otim terpisah (login.otim, register.otim, reset.otim, dashboard.otim) dengan satu tema terpusat gaya.snul.',
      'Menggunakan pragma butuh .anu dan tarik_rahasia("KUNCI_MUTLAK") sebagai garam kriptografi untuk fungsi hash(sandi, GARAM) sebelum ditulis via tanam_imah().',
      'Pembaruan pesan galat atau daftar tugas langsung menyuntikkan teks baru ke node DOM dengan retas_memori_dom(ui, "id_notif", pesan) tanpa memuat ulang jendela.',
    ],
    code: `datang
untuk array.dinamis
butuh .anu
sowan gui

takdir.hard GARAM = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft ui_login = muat_otim("login.otim")
takdir.soft ui_dash  = muat_otim("dashboard.otim")
takdir.soft gaya     = muat_snul("gaya.snul")

^^ Perbarui teks notifikasi DOM sebelum jendela Raylib tampil
retas_memori_dom(ui_login, "id_notif", "Masukkan akun untuk membuka Dashboard Todo.")

^^ Render jendela desktop native via Raylib
takdir.soft aksi = tampilkan_gui(ui_login, gaya, "Portal Todo UNUL")

^^ Contoh penyimpanan akun terenkripsi ke database.imah
takdir.soft sandi_aman = hash("rahasia_arsitek", GARAM)
tanam_imah("database.imah", "pengguna.enki.sandi", sandi_aman)
ketik("Hash tersimpan aman di database.imah!")
pergi`,
    sandboxCode: `datang
^^ Simulasi alur sesi Todo GUI Multi-User (example/todo-gui/app.unul)
takdir.hard GARAM = "KUNCI_MUTLAK_ENKI"
takdir.soft pengguna = "arsitek_unul"
takdir.soft pesan_dom = "Selamat datang kembali di Portal Todo UNUL"

pengguna |> huruf_besar() |> ketik()
ketik("DOM #id_notif => " + pesan_dom)
ketik("Garam kripto aktif: " + GARAM)
pergi`,
  },
];

export const ENV_AUTO_CONFIG_TEMPLATE = `# GEMINI_API_KEY: Server-side only (Vercel / Netlify / Cloudflare / AI Studio)
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# DEPLOY_TARGET: auto | github-pages | vercel | netlify | cloudflare | standalone
# Nilai "auto" otomatis mendeteksi penyedia hosting dari environment CI/CD.
DEPLOY_TARGET="auto"

# NEXT_PUBLIC_BASE_PATH: Isi "/nama-repo" untuk GitHub Pages project site, atau "" untuk domain root
NEXT_PUBLIC_BASE_PATH=""

# NEXT_PUBLIC_ENABLE_AI: auto | true | false
# Pada GitHub Pages (static export), "auto" otomatis beralih ke mode dokumentasi statis.
NEXT_PUBLIC_ENABLE_AI="auto"`;

export const DEPLOY_CONFIG_SNIPPETS: Record<string, { label: string; filename: string; language: string; code: string }> = {
  env: {
    label: 'Auto-Config (.env)',
    filename: '.env.example',
    language: 'bash',
    code: ENV_AUTO_CONFIG_TEMPLATE,
  },
  github: {
    label: 'GitHub Pages',
    filename: '.github/workflows/deploy-docs.yml',
    language: 'yaml',
    code: `name: Deploy UNUL Docs to GitHub Pages
on:
  push:
    branches: ["main"]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build_and_deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      # Hapus rute API server khusus saat build statis GitHub Pages
      - name: Siapkan mode static export
        run: rm -rf app/api
      - name: Build static export otomatis
        env:
          DEPLOY_TARGET: github-pages
          NEXT_PUBLIC_BASE_PATH: "/\${{ github.event.repository.name }}"
          NEXT_PUBLIC_ENABLE_AI: "false"
        run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out
      - id: deployment
        uses: actions/deploy-pages@v4`,
  },
  netlify: {
    label: 'Netlify',
    filename: 'netlify.toml',
    language: 'toml',
    code: `[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "20"
  DEPLOY_TARGET = "auto"`,
  },
  vercel: {
    label: 'Vercel',
    filename: 'vercel.json',
    language: 'json',
    code: `{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "regions": ["sin1"]
}`,
  },
  cloudflare: {
    label: 'Cloudflare Workers (OpenNext)',
    filename: 'wrangler.toml',
    language: 'toml',
    code: `name = "unulai"
main = ".open-next/worker.js"
compatibility_date = "2026-11-01"
compatibility_flags = ["nodejs_compat"]

[assets]
directory = ".open-next/assets"
binding = "ASSETS"

[[services]]
binding = "WORKER_SELF_REFERENCE"
service = "unulai"

[[d1_databases]]
binding = "ENKI_DB"
database_name = "enki-bugs-db"
database_id = "<D1_DATABASE_ID>"
migrations_dir = "migrations"

[[kv_namespaces]]
binding = "ENKI_KV"
id = "<KV_NAMESPACE_ID>"

[[r2_buckets]]
binding = "ENKI_R2"
bucket_name = "enki-bug-artifacts"

[[r2_buckets]]
binding = "NEXT_INC_CACHE_R2_BUCKET"
bucket_name = "unulai-opennext-cache"

[observability]
enabled = true`,
  },
};

export const GENERATED_UNUL_README = `# UNUL — Bahasa Pemrograman Berbasis C (Enki Engine)

**UNUL** adalah bahasa pemrograman beridiom bahasa Indonesia yang ditenagai oleh **Enki Engine** dalam bahasa C murni — lengkap dengan sistem manajemen memori dual-mode (Arena Statis 5 MB & Heap Dinamis), diagnostik cerdas **Kiamat Presisi**, antarmuka TUI/GUI deklaratif (**OTIM + SNUL** berbasis Raylib), database persisten native (**Imah**), brankas kriptografi (**Choe**), dan konkurensi lintas-utas (**Utas + Portal**).

## Fitur Utama

- **Enki Engine Native C**: Dikompilasi dengan \`gcc\` bersama \`libreadline\`, \`pthread\`, \`libcurl\`, dan \`raylib\`.
- **Diagnostik Cerdas (Kiamat Presisi)**: Pesan galat bergaya GCC dengan \`PANDUAN CERDAS\`, saran perbaikan typo variabel otomatis, dan log \`unul.diary\`.
- **Dual-Mode Memory Arena**: Pilih antara \`untuk array.statis\` (Arena 5 MB) dan \`untuk array.dinamis\` (Heap).
- **UI Deklaratif OTIM & SNUL**: Satu markup \`.otim\` + gaya \`.snul\` untuk terminal (\`tampilkan_tui\`) dan desktop (\`tampilkan_gui\`).
- **Database & Kripto Native**: Simpan objek ke \`.imah\`, segel berkas ke \`.choe\`, dan muat rahasia dari \`.anu\`.

## Instalasi & Kompilasi

\`\`\`bash
sudo apt install -y build-essential libreadline-dev libcurl4-openssl-dev libraylib-dev
git clone https://github.com/wisatamasalalu/unul.git
cd unul/src/cli && make build
cd ../..
./bin/unul ayo example/kalkulator/main.unul
\`\`\`

## Contoh Cepat

\`\`\`unul
datang
takdir.hard SEMESTA = "Enki Engine"
takdir.soft pesan = "halo dunia unul"

ketik("Selamat datang di " + SEMESTA)
pesan |> huruf_besar() |> ketik()
pergi
\`\`\`

## Perintah CLI

| Perintah | Keterangan |
| :--- | :--- |
| \`unul ayo main.unul\` | Menjalankan kitab UNUL |
| \`unul\` | Membuka REPL interaktif (\`unul>\`) |
| \`unul ingat lib/alat.unll\` | Menyimpan pustaka/berkas ke \`.ingatan-unul\` |
| \`unul ingat list\` | Melihat daftar kenangan aktif |
| \`unul lupa semua\` | Menghapus seluruh kenangan |

## Lisensi & Penulis

Dikembangkan oleh [@wisatamasalalu](https://github.com/wisatamasalalu/unul).
`;

export function getDocBySlug(slug: string): DocPage | undefined {
  return UNUL_DOC_PAGES.find((p) => p.slug === slug);
}

export function getAdjacentDocs(slug: string): { prev: DocPage | null; next: DocPage | null } {
  const orderedSlugs = DOC_GROUPS.flatMap((g) => g.slugs);
  const idx = orderedSlugs.indexOf(slug);
  if (idx === -1) return { prev: null, next: null };
  const prev = idx > 0 ? getDocBySlug(orderedSlugs[idx - 1]) ?? null : null;
  const next = idx < orderedSlugs.length - 1 ? getDocBySlug(orderedSlugs[idx + 1]) ?? null : null;
  return { prev, next };
}
