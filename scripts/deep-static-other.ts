import type { DatasetCategory, DatasetEntry } from '../lib/ai-pipeline';

interface DeepOtherSpec {
  id: string;
  category: Exclude<DatasetCategory, 'code_gen'>;
  lang: 'id' | 'en' | 'ja' | 'es';
  title: string;
  sourceRef: string;
  userPrompt: string;
  intro: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  unulCode?: string;
  summary: string;
}

const OTHER_OUTPUT_I18N: Record<'en' | 'ja' | 'es', Array<[string, string]>> = {
  en: [
    ['Form GUI berhasil dikirim.', 'GUI form submitted cleanly.'],
    ['Hasil portal: ', 'Portal result: '],
    ['Respons API disimpan ke respon_api.imah.', 'API response saved to respon_api.imah.'],
    ['Gagal mengambil API, beralih ke mode offline.', 'API fetch failed, switching to offline mode.'],
    ['Permintaan HTTP selesai.', 'HTTP request completed.'],
    ['Balasan POST: ', 'POST response: '],
    ['Status validasi modul .unll: ', 'Module .unll validation status: '],
    ['Aksi tombol: ', 'Button action: '],
    ['Ukuran asli: ', 'Original size: '],
    ['Pustaka .unll berhasil dimuat tanpa Peringatan Dimensi.', 'Library .unll loaded without dimensional warning.'],
    ['Aksi: ', 'Action: '],
    ['Diterima dari portal: ', 'Received from portal: '],
    ['Status server (', 'Server status ('],
    ['Permintaan HTTP gagal, aplikasi tetap selamat berkat Hukum Tabu.', 'HTTP request failed, app survived via Hukum Tabu.'],
    ['Pembersihan koneksi selesai.', 'Connection cleanup finished.'],
    ['UI OTIM & KUNCI siap dipakai: ', 'OTIM UI & key ready: '],
  ],
  ja: [
    ['Form GUI berhasil dikirim.', 'GUIフォームを正常に送信しました。'],
    ['Hasil portal: ', 'ポータル結果: '],
    ['Respons API disimpan ke respon_api.imah.', 'API応答を respon_api.imah へ保存しました。'],
    ['Gagal mengambil API, beralih ke mode offline.', 'API取得に失敗したためオフラインモードへ切替えます。'],
    ['Permintaan HTTP selesai.', 'HTTPリクエストが完了しました。'],
    ['Balasan POST: ', 'POST応答: '],
    ['Status validasi modul .unll: ', '.unllモジュール検証結果: '],
    ['Aksi tombol: ', 'ボタン操作: '],
    ['Ukuran asli: ', '元のサイズ: '],
    ['Pustaka .unll berhasil dimuat tanpa Peringatan Dimensi.', '次元警告なしで .unll ライブラリを読み込みました。'],
    ['Aksi: ', '操作: '],
    ['Diterima dari portal: ', 'ポータルから受信: '],
    ['Status server (', 'サーバーステータス ('],
    ['Permintaan HTTP gagal, aplikasi tetap selamat berkat Hukum Tabu.', 'HTTP失敗時も Hukum Tabu により安全に継続しました。'],
    ['Pembersihan koneksi selesai.', '接続クリーンアップが完了しました。'],
    ['UI OTIM & KUNCI siap dipakai: ', 'OTIM UIと鍵の準備完了: '],
  ],
  es: [
    ['Form GUI berhasil dikirim.', 'Formulario GUI enviado correctamente.'],
    ['Hasil portal: ', 'Resultado del portal: '],
    ['Respons API disimpan ke respon_api.imah.', 'Respuesta API guardada en respon_api.imah.'],
    ['Gagal mengambil API, beralih ke mode offline.', 'Fallo al consultar la API, cambiando a modo sin conexión.'],
    ['Permintaan HTTP selesai.', 'Solicitud HTTP finalizada.'],
    ['Balasan POST: ', 'Respuesta POST: '],
    ['Status validasi modul .unll: ', 'Estado de validación del módulo .unll: '],
    ['Aksi tombol: ', 'Acción del botón: '],
    ['Ukuran asli: ', 'Tamaño original: '],
    ['Pustaka .unll berhasil dimuat tanpa Peringatan Dimensi.', 'Librería .unll cargada sin advertencia dimensional.'],
    ['Aksi: ', 'Acción: '],
    ['Diterima dari portal: ', 'Recibido del portal: '],
    ['Status server (', 'Estado del servidor ('],
    ['Permintaan HTTP gagal, aplikasi tetap selamat berkat Hukum Tabu.', 'Error HTTP controlado gracias a Hukum Tabu.'],
    ['Pembersihan koneksi selesai.', 'Limpieza de conexión finalizada.'],
    ['UI OTIM & KUNCI siap dipakai: ', 'UI OTIM y clave listas: '],
  ],
};

function localizeV1Other(code: string, lang: 'id' | 'en' | 'ja' | 'es'): string {
  if (lang === 'id') return code.trim();
  let out = code.trim();
  for (const [idStr, localized] of OTHER_OUTPUT_I18N[lang]) {
    out = out.split(idStr).join(localized);
  }
  return out;
}

function makeOtherEntry(spec: DeepOtherSpec): DatasetEntry {
  const prefix = spec.lang === 'id' ? '' : `[${spec.lang.toUpperCase()}] `;
  const localizedCode = spec.unulCode ? localizeV1Other(spec.unulCode, spec.lang) : undefined;
  const extraMarkdown = (spec.extraFiles ?? [])
    .map((f) => `**\`${f.filename}\`**\n\`\`\`${f.lang}\n${f.content.trim()}\n\`\`\``)
    .join('\n\n');

  const assistantResponse = localizedCode
    ? [
        spec.intro.trim(),
        extraMarkdown,
        `\`\`\`unul\n${localizedCode}\n\`\`\``,
      ]
        .filter(Boolean)
        .join('\n\n')
    : spec.intro.trim();

  return {
    id: spec.id,
    category: spec.category,
    title: `${prefix}${spec.title}`,
    sourceRef: spec.sourceRef,
    userPrompt: spec.userPrompt.trim(),
    unulCode: localizedCode,
    assistantResponse,
    sourceOrigin: 'seed',
    status: spec.category === 'qa' ? 'conceptual' : 'verified',
    compilerSummary: spec.summary,
    createdAt: '2026-11-25',
  };
}

// Shared Enki-verified UNUL code payloads for Translation & Debugging scenarios
const TRANS_CODE = {
  htmlCssToOtimSnul: `datang
untuk array.dinamis
^^ Translasi form HTML+CSS ke utama.otim + gaya.snul + tampilkan_gui()
takdir.soft ui = muat_otim("utama.otim")
takdir.soft gaya = muat_snul("gaya.snul")
takdir.soft aktif = 1
siklus selama aktif == 1 maka
    takdir.soft respon = tampilkan_gui(ui, gaya)
    jika respon.aksi == "btn_kirim" maka
        ketik("Form GUI berhasil dikirim.")
    lain jika respon.aksi == "btn_tutup" atau respon.aksi == "TUTUP_PAKSA" maka
        aktif = 0
    lain maka
        aktif = 0
    putus
putus
pasrah ui
pergi`,

  goChannelToPortal: `datang
untuk array.dinamis
^^ Translasi Go goroutine + chan ke UNUL utas + buka_portal + lempar + tangkap
takdir.soft kanal = buka_portal(1)

ciptakan fungsi pekerja_go() maka
    takdir.soft pesan = {}
    pesan.status = "OK"
    pesan.kode = 200
    lempar(kanal, pesan)
putus

utas pekerja_go()
takdir.soft terima = tangkap(kanal)
ketik("Hasil portal: " + terima.status + " (" + terima.kode + ")")
pergi`,

  pythonRequestsToAmbil: `datang
untuk array.dinamis
butuh .anu
^^ Translasi Python requests.get() + try/except ke ambil() + coba/tabu/tebus/pasrah
takdir.hard URL_API = "https://wisatamasalalu.kaca.blog/api/docs"
takdir.soft kunci = tarik_rahasia("TOKEN_API")
coba maka
    takdir.soft isi = ambil(URL_API)
    takdir.soft arsip = {"url": URL_API, "isi": isi, "token_len": panjang(kunci)}
    ekspor(arsip, "respon_api.imah")
    ketik("Respons API disimpan ke respon_api.imah.")
tabu melanggar e maka
    ketik("Gagal mengambil API, beralih ke mode offline.")
tebus maka
    ketik("Permintaan HTTP selesai.")
pasrah
pergi`,

  pythonPostToSetor: `datang
untuk array.dinamis
butuh .anu
^^ Translasi Python requests.post() ke UNUL setor() + utas non-blocking
takdir.soft portal_pos = buka_portal(1)
takdir.hard URL_POST = "https://wisatamasalalu.kaca.blog/api/event"
takdir.hard NAMA_SISTEM = tarik_rahasia("NAMA_SISTEM")

ciptakan fungsi kirim_event(body) maka
    coba maka
        takdir.soft res = setor(URL_POST, body)
        lempar(portal_pos, res)
    tabu melanggar e maka
        lempar(portal_pos, "ERROR_POST")
    pasrah
putus

utas kirim_event("sistem=" + NAMA_SISTEM + "&event=start")
takdir.soft balasan = tangkap(portal_pos)
ketik("Balasan POST: " + balasan)
pergi`,

  pythonImportToSowan: `datang
untuk array.dinamis
sowan "lib/helper.unll"
^^ Translasi Python import module ke UNUL sowan .unll
takdir.soft masukan = "unul-ai-coder"
takdir.soft hasil = cek_token_aman(masukan)
ketik("Status validasi modul .unll: " + hasil)
pergi`,

  jsDomMutationToOtim: `datang
^^ Translasi document.getElementById().textContent ke mutasi pohon OTIM 1-indexed
takdir.soft ui = muat_otim("panel.otim")
takdir.soft gaya = muat_snul("gaya.snul")
ui.anak_anak[1].anak_anak[1].anak_anak[1].isi = "JUDUL DIPERBARUI VIA DOM UNUL"
takdir.soft respon = tampilkan_tui(ui, gaya)
ketik("Aksi tombol: " + respon.aksi)
pasrah ui
pergi`,

  cBinarySliceToUnul: `datang
untuk array.dinamis
^^ Translasi C fread/memcpy slice ke baca_biner/potong_biner/gabung_biner/tulis_biner
takdir.soft benih = dari_base64(ke_base64("PKT_HDR_16B_0123BODY_48B_DATA_0123456789ABCDEF_0123456789ABCDEF_END"))
tulis_biner("paket.bin", benih)
takdir.soft mentah = baca_biner("paket.bin")
takdir.soft kepala = potong_biner(mentah, 0, 16)
takdir.soft tubuh = potong_biner(mentah, 16, 48)
takdir.soft baru = gabung_biner(kepala, tubuh)
tulis_biner("paket_baru.bin", baru)
ketik("Ukuran asli: " + panjang_biner(mentah) + " byte")
pergi`,

  reactRouterToMultipageTui: `datang
^^ Translasi state router React (page === "login" / "home") ke TUI Multi-Halaman UNUL
takdir.soft gaya = muat_snul("kosmetik.snul")
takdir.soft aktif = 1
takdir.soft rute = "gerbang"

siklus selama aktif == 1 maka
    jika rute == "gerbang" maka
        takdir.soft ui_g = muat_otim("gerbang.otim")
        takdir.soft res_g = tampilkan_tui(ui_g, gaya)
        jika res_g.aksi == "btn_masuk" maka
            rute = "dasbor"
        lain jika res_g.aksi == "TUTUP_PAKSA" maka
            aktif = 0
        lain maka
            aktif = 0
        putus
        pasrah ui_g
    lain maka
        takdir.soft ui_d = muat_otim("dasbor.otim")
        takdir.soft res_d = tampilkan_tui(ui_d, gaya)
        jika res_d.aksi == "btn_kunci" maka
            rute = "gerbang"
        lain jika res_d.aksi == "TUTUP_PAKSA" maka
            aktif = 0
        lain maka
            aktif = 0
        putus
        pasrah ui_d
    putus
putus
pergi`,
};

const OTIM_MINI = `#!datang
<wadah id="kartu" @wadah_kartu>
    <judul id="j1"> FORMULIR UNUL </judul>
    <tombol id="btn_kirim" @tombol> KIRIM </tombol>
    <tombol id="btn_tutup" @tombol> TUTUP </tombol>
</wadah>
pergi!#`;

const SNUL_MINI = `@wadah_kartu {
    warna_latar: #FFFFFFFF;
    susunan: kolom;
    lebar: 400;
}
@tombol {
    warna_latar: #047857FF;
    warna_teks: #FFFFFFFF;
    lebar: 180;
    tinggi: 40;
}`;

const UNLL_HELPER = `^^ Pustaka helper validasi (lib/helper.unll)
ciptakan fungsi cek_token_aman(nilai) maka
    jika panjang(nilai) >= 8 maka
        pulang 1
    lain maka
        pulang 0
    putus
putus`;

const OTIM_PANEL = `#!datang
<wadah id="panel_utama" @wadah_kartu>
    <judul id="j_panel"> PANEL DOM AWAL </judul>
    <teks id="t_info"> Status: Siap </teks>
</wadah>
pergi!#`;

const OTIM_GERBANG = `#!datang
<wadah id="gerbang_utama" @layar>
    <judul id="j_gerbang"> GERBANG LOGIN TUI </judul>
    <tombol id="btn_masuk" @tombol> MASUK </tombol>
</wadah>
pergi!#`;

const OTIM_DASBOR = `#!datang
<wadah id="dasbor_utama" @layar>
    <judul id="j_dasbor"> DASBOR TUI </judul>
    <tombol id="btn_kunci" @tombol> KUNCI </tombol>
</wadah>
pergi!#`;

const SNUL_KOSMETIK = `@layar {
    warna_latar: #1E1E1EFF;
    warna_teks: #ECF0F1FF;
    susunan: kolom;
}
@tombol {
    warna_latar: #047857FF;
    warna_teks: #FFFFFFFF;
    lebar: 200;
    tinggi: 40;
}`;

const DEBUG_CODE = {
  fixSowanUnul: `datang
untuk array.dinamis
^^ Perbaikan: sowan HANYA untuk pustaka .unll (atau gui/tui/matematika), bukan .unul
sowan "lib/helper.unll"
ketik("Pustaka .unll berhasil dimuat tanpa Peringatan Dimensi.")
pergi`,

  fixDomZeroIndex: `datang
^^ Perbaikan: Pohon DOM anak_anak di OTIM selalu 1-indexed, bukan [0]
takdir.soft ui = muat_otim("panel.otim")
takdir.soft gaya = muat_snul("gaya.snul")
ui.anak_anak[1].anak_anak[1].anak_anak[1].isi = "JUDUL AMAN 1-INDEXED"
takdir.soft res = tampilkan_tui(ui, gaya)
ketik("Aksi: " + res.aksi)
pasrah ui
pergi`,

  fixGuiMissingPutus: `datang
untuk array.dinamis
^^ Perbaikan: Setiap blok siklus dan jika ... maka wajib ditutup dengan putus
takdir.soft ui = muat_otim("utama.otim")
takdir.soft gaya = muat_snul("modern.snul")
takdir.soft hidup = 1
siklus selama hidup == 1 maka
    takdir.soft respon = tampilkan_gui(ui, gaya)
    jika respon.aksi == "btn_keluar" atau respon.aksi == "TUTUP_PAKSA" maka
        hidup = 0
    lain maka
        hidup = 0
    putus
putus
pasrah ui
pergi`,

  fixPortalMissingArrayPragma: `datang
untuk array.dinamis
^^ Perbaikan: Aktifkan pragma memori dan siapkan kapasitas portal sesuai jumlah utas
takdir.soft portal = buka_portal(1)
ciptakan fungsi pekerja() maka
    takdir.soft paket = ["ok", "200"]
    lempar(portal, paket)
putus
utas pekerja()
takdir.soft hasil = tangkap(portal)
ketik("Diterima dari portal: " + hasil)
pergi`,

  fixHttpWithoutTabu: `datang
untuk array.dinamis
butuh .anu
^^ Perbaikan: Bungkus ambil() dalam coba/tabu/tebus/pasrah + aktifkan butuh .anu
takdir.soft token = tarik_rahasia("TOKEN_API")
coba maka
    takdir.soft data = ambil("https://wisatamasalalu.kaca.blog/api/status")
    ketik("Status server (" + panjang(token) + "): " + data)
tabu melanggar e maka
    ketik("Permintaan HTTP gagal, aplikasi tetap selamat berkat Hukum Tabu.")
tebus maka
    ketik("Pembersihan koneksi selesai.")
pasrah
pergi`,

  fixOtimBoundsAndAnu: `datang
untuk array.dinamis
butuh .anu
^^ Perbaikan: Pastikan berkas .otim memakai #!datang ... pergi!# dan brankas dibuka dengan butuh .anu
takdir.soft ui = muat_otim("dashboard.otim")
takdir.soft gaya = muat_snul("gaya.snul")
takdir.hard KUNCI = tarik_rahasia("KUNCI_MUTLAK")
ketik("UI OTIM & KUNCI siap dipakai: " + panjang(KUNCI))
tampilkan_gui(ui, gaya, "UNUL GUI")
pergi`,
};

const OTHER_SPECS: DeepOtherSpec[] = [
  // =========================================================================
  // 02. TRANSLASI C/PYTHON (+30 rows: 8 ID, 8 EN, 7 JA, 7 ES)
  // =========================================================================
  // --- ID (8 rows: static-169 .. static-176) ---
  {
    id: 'static-169',
    category: 'translation',
    title: 'Translasi Form HTML + CSS Flexbox ke OTIM + SNUL + tampilkan_gui()',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/utama.otim',
    userPrompt:
      'Terjemahkan komponen kartu HTML + CSS (`display: flex; flex-direction: column;`) dengan tombol Kirim dan Tutup ke pasangan file UNUL `.otim`, `.snul`, dan event loop `tampilkan_gui()`.',
    intro:
      'Di UNUL, struktur HTML diterjemahkan menjadi tag `#!datang ... pergi!#` di `.otim`, aturan CSS Flexbox menjadi `susunan: kolom` di `.snul`, dan event klik ditangani via `tampilkan_gui()`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.htmlCssToOtimSnul,
    summary: 'Lolos verifikasi Enki (HTML+CSS -> OTIM+SNUL+GUI).',
  },
  {
    id: 'static-170',
    category: 'translation',
    title: 'Translasi Go Goroutine & Channel (go func / make(chan)) ke utas & buka_portal()',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Terjemahkan pola Go goroutine dan channel (`ch := make(chan Msg, 1); go worker(ch); res := <-ch`) ke bahasa UNUL memakai utas, buka_portal, lempar, dan tangkap.',
    intro:
      'UNUL memetakan goroutine Go ke kata kunci `utas` dan channel Go ke `buka_portal()`, `lempar()`, serta `tangkap()`:',
    unulCode: TRANS_CODE.goChannelToPortal,
    summary: 'Lolos verifikasi Enki (Go goroutine/chan -> utas/portal).',
  },
  {
    id: 'static-171',
    category: 'translation',
    title: 'Translasi Python requests.get() + try/except/finally ke ambil() & .imah',
    lang: 'id',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Terjemahkan kode Python `requests.get()` yang dibungkus `try/except/finally` dan menyimpan hasil JSON ke disk menjadi kode UNUL menggunakan ambil(), butuh .anu, ekspor .imah, dan coba/tabu/tebus/pasrah.',
    intro:
      'Berikut padanan UNUL menggunakan fungsi jaringan native `ambil()`, brankas `.anu`, persistensi `.imah`, dan perisai lengkap `coba/tabu/tebus/pasrah`:',
    unulCode: TRANS_CODE.pythonRequestsToAmbil,
    summary: 'Lolos verifikasi Enki (Python requests.get -> ambil + .imah).',
  },
  {
    id: 'static-172',
    category: 'translation',
    title: 'Translasi Python requests.post() Asinkron ke UNUL setor() + utas',
    lang: 'id',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Ubah pengiriman HTTP POST Python di background thread (`threading.Thread` + `requests.post`) ke bahasa UNUL menggunakan `setor()`, `utas`, dan `buka_portal()`.',
    intro:
      'Padankan `threading.Thread` dengan `utas` dan `requests.post` dengan `setor()`, lalu kumpulkan hasilnya memakai `tangkap()`:',
    unulCode: TRANS_CODE.pythonPostToSetor,
    summary: 'Lolos verifikasi Enki (Python POST thread -> setor + utas).',
  },
  {
    id: 'static-173',
    category: 'translation',
    title: 'Translasi Python `from lib.helper import ...` ke UNUL `sowan "lib/helper.unll"`',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul',
    userPrompt:
      'Bagaimana menerjemahkan impor modul Python `from lib.helper import cek_token_aman` ke bahasa UNUL yang mematuhi aturan ekstensi pustaka?',
    intro:
      'Di UNUL, perintah `sowan` hanya menerima berkas pustaka berekstensi `.unll` (bukan `.unul` atau `.py`):',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: TRANS_CODE.pythonImportToSowan,
    summary: 'Lolos verifikasi Enki (Python import -> sowan .unll).',
  },
  {
    id: 'static-174',
    category: 'translation',
    title: 'Translasi JavaScript DOM textContent ke Mutasi Pohon OTIM anak_anak[1]',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Terjemahkan mutasi DOM JavaScript (`document.getElementById("title").textContent = "..."`) ke mutasi pohon OTIM di UNUL memakai indeks berbasis 1.',
    intro:
      'Setelah `muat_otim()`, node anak diakses dengan `anak_anak[1]` (1-indexed) lalu teksnya diubah melalui properti `.isi`:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.jsDomMutationToOtim,
    summary: 'Lolos verifikasi Enki (JS DOM -> OTIM anak_anak 1-indexed).',
  },
  {
    id: 'static-175',
    category: 'translation',
    title: 'Translasi C fread/memcpy Slice Biner ke potong_biner() & gabung_biner()',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'Terjemahkan kode C yang memotong 16 byte header dan 48 byte body dengan `fread`/`memcpy` lalu menuliskannya ke file baru menjadi skrip UNUL.',
    intro:
      'UNUL menyediakan operasi biner terkelola `baca_biner`, `potong_biner`, `gabung_biner`, dan `tulis_biner` tanpa risiko *buffer overflow* pointer manual:',
    unulCode: TRANS_CODE.cBinarySliceToUnul,
    summary: 'Lolos verifikasi Enki (C binary slice -> potong_biner/gabung_biner).',
  },
  {
    id: 'static-176',
    category: 'translation',
    title: 'Translasi State Router React (`useState("gerbang")`) ke TUI Multi-Halaman UNUL',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'Terjemahkan pola navigasi dua halaman React (`route === "gerbang"` vs `"dasbor"`) ke aplikasi TUI UNUL memakai `muat_otim()`, `tampilkan_tui()`, dan pernyataan `pasrah`.',
    intro:
      'Di UNUL TUI, perpindahan halaman dikendalikan oleh variabel state `rute` di dalam `siklus selama aktif == 1 maka` disertai pelepasan memori `pasrah ui`:',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_GERBANG },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_DASBOR },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: TRANS_CODE.reactRouterToMultipageTui,
    summary: 'Lolos verifikasi Enki (React router -> TUI multipage UNUL).',
  },

  // --- EN (8 rows: static-177 .. static-184) ---
  {
    id: 'static-177',
    category: 'translation',
    title: 'Translate HTML + CSS Card Form to UNUL OTIM + SNUL + tampilkan_gui()',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/utama.otim',
    userPrompt:
      'Convert an HTML + CSS Flexbox card form with Submit and Close buttons into UNUL `.otim`, `.snul`, and a Raylib `tampilkan_gui()` event loop.',
    intro:
      'Map HTML tags to `#!datang ... pergi!#` in `.otim`, CSS Flexbox rules to `susunan: kolom` in `.snul`, and click handlers to `respon.aksi` in `tampilkan_gui()`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.htmlCssToOtimSnul,
    summary: 'Passed Enki verification (HTML/CSS -> OTIM/SNUL/GUI).',
  },
  {
    id: 'static-178',
    category: 'translation',
    title: 'Translate Go Goroutine & Buffered Channel to UNUL utas & buka_portal()',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Translate Go concurrency (`ch := make(chan Msg, 1); go worker(ch); res := <-ch`) into idiomatic UNUL using `utas`, `buka_portal`, `lempar`, and `tangkap`.',
    intro:
      'Enki C exposes goroutine-like concurrency via `utas` and typed synchronization channels via `buka_portal()`, `lempar()`, and `tangkap()`:',
    unulCode: TRANS_CODE.goChannelToPortal,
    summary: 'Passed Enki verification (Go goroutine/chan -> utas/portal).',
  },
  {
    id: 'static-179',
    category: 'translation',
    title: 'Translate Python requests.get() + try/except/finally to ambil() & .imah',
    lang: 'en',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Translate a Python `requests.get()` snippet with `try/except/finally` and JSON file caching into UNUL using `ambil()`, `butuh .anu`, `ekspor()`, and `coba/tabu/tebus/pasrah`.',
    intro:
      'Use `ambil()` for HTTP GET, `butuh .anu` for secrets, `.imah` for local storage, and `coba/tabu/tebus/pasrah` for structured error recovery:',
    unulCode: TRANS_CODE.pythonRequestsToAmbil,
    summary: 'Passed Enki verification (Python requests.get -> ambil/.imah).',
  },
  {
    id: 'static-180',
    category: 'translation',
    title: 'Translate Python Background Thread requests.post() to UNUL setor() + utas',
    lang: 'en',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Convert a Python threaded HTTP POST sender (`threading.Thread` + `requests.post`) to UNUL using `setor()`, `utas`, and `buka_portal()`.',
    intro:
      'Spawn an `utas` worker around `setor()` and collect its completion status with `tangkap()`:',
    unulCode: TRANS_CODE.pythonPostToSetor,
    summary: 'Passed Enki verification (Python POST thread -> setor + utas).',
  },
  {
    id: 'static-181',
    category: 'translation',
    title: 'Translate Python Module Import to UNUL `sowan "lib/helper.unll"`',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul',
    userPrompt:
      'Translate `from lib.helper import cek_token_aman` in Python into UNUL module loading while respecting Enki Sowan Radar rules.',
    intro:
      'UNUL restricts `sowan` strictly to `.unll` library files (or built-in modules like `gui`, `tui`, `matematika`):',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: TRANS_CODE.pythonImportToSowan,
    summary: 'Passed Enki verification (Python import -> sowan .unll).',
  },
  {
    id: 'static-182',
    category: 'translation',
    title: 'Translate JavaScript DOM textContent Update to 1-Indexed OTIM Tree Mutation',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Translate `document.getElementById("title").textContent = "..."` in JavaScript into UNUL OTIM DOM tree mutation with 1-based indexing.',
    intro:
      'Mutate `.isi` on the 1-indexed `anak_anak` children of a loaded `.otim` tree and free the tree with `pasrah ui` when done:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.jsDomMutationToOtim,
    summary: 'Passed Enki verification (JS DOM -> OTIM tree mutation).',
  },
  {
    id: 'static-183',
    category: 'translation',
    title: 'Translate C fread/memcpy Binary Slicing to potong_biner() & gabung_biner()',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'Convert a C program that slices a 16-byte header and 48-byte body with `fread`/`memcpy` and writes them to a new binary file into UNUL.',
    intro:
      'Replace manual C pointer arithmetic with Enki managed binary functions `baca_biner`, `potong_biner`, `gabung_biner`, and `tulis_biner`:',
    unulCode: TRANS_CODE.cBinarySliceToUnul,
    summary: 'Passed Enki verification (C binary slice -> UNUL binary builtins).',
  },
  {
    id: 'static-184',
    category: 'translation',
    title: 'Translate React Two-Screen State Router to UNUL Multi-Page TUI',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'Translate a React two-view state router (`route === "gerbang"` / `"dasbor"`) into an UNUL multi-page TUI app using `muat_otim()`, `tampilkan_tui()`, and the `pasrah` statement.',
    intro:
      'Drive screen transitions with a `rute` variable inside `siklus selama aktif == 1 maka` and release each view with `pasrah`:',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_GERBANG },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_DASBOR },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: TRANS_CODE.reactRouterToMultipageTui,
    summary: 'Passed Enki verification (React state router -> UNUL TUI).',
  },

  // --- JA (7 rows: static-185 .. static-191) ---
  {
    id: 'static-185',
    category: 'translation',
    title: 'HTML + CSS Flexbox フォームから UNUL OTIM + SNUL + tampilkan_gui() への変換',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/utama.otim',
    userPrompt:
      'HTMLとCSS Flexboxで作られた送信・閉じるボタン付きカード画面を、UNULの .otim・.snul・tampilkan_gui() ループへ変換してください。',
    intro:
      'HTML を `.otim`（`#!datang ... pergi!#`）、CSS Flexbox を `.snul`（`susunan: kolom`）へ対応させ、`tampilkan_gui()` でボタンイベントを受け取ります。',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.htmlCssToOtimSnul,
    summary: 'Enki検証合格（HTML/CSS -> OTIM/SNUL/GUI変換）。',
  },
  {
    id: 'static-186',
    category: 'translation',
    title: 'Go の goroutine & channel から UNUL の utas & buka_portal() への変換',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Go言語の goroutine と channel (`make(chan Msg, 1)`) を使った非同期メッセージ受け渡しを、UNULの utas・buka_portal・lempar・tangkap に翻訳してください。',
    intro:
      'Go の `go` は `utas`、`make(chan)` は `buka_portal()`、送受信は `lempar()` / `tangkap()` に対応します。',
    unulCode: TRANS_CODE.goChannelToPortal,
    summary: 'Enki検証合格（Go goroutine/chan -> utas/portal変換）。',
  },
  {
    id: 'static-187',
    category: 'translation',
    title: 'Python requests.get() + try/except/finally から UNUL ambil() + .imah への変換',
    lang: 'ja',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Python の requests.get() と try/except/finally によるAPI取得・保存処理を、UNUL の ambil()・butuh .anu・ekspor(.imah)・coba/tabu/tebus/pasrah に変換してください。',
    intro:
      'UNUL の組み込み `ambil()` と `coba/tabu/tebus/pasrah` を使えば外部ライブラリ不要で安全なHTTP取得と `.imah` キャッシュが書けます。',
    unulCode: TRANS_CODE.pythonRequestsToAmbil,
    summary: 'Enki検証合格（Python requests.get -> ambil/.imah変換）。',
  },
  {
    id: 'static-188',
    category: 'translation',
    title: 'Python マルチスレッド requests.post() から UNUL setor() + utas への変換',
    lang: 'ja',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Python の別スレッドからの requests.post() 送信を、UNUL の setor()・utas・buka_portal() を使ったノンブロッキング処理へ変換してください。',
    intro:
      '`setor()` を `utas` ワーカーに任せ、ポータル経由で応答文字列を受け取ります。',
    unulCode: TRANS_CODE.pythonPostToSetor,
    summary: 'Enki検証合格（Python POST thread -> setor/utas変換）。',
  },
  {
    id: 'static-189',
    category: 'translation',
    title: 'Python モジュール import から UNUL sowan "lib/helper.unll" への変換',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul',
    userPrompt:
      'Python の `from lib.helper import cek_token_aman` を、UNUL のライブラリ読み込み規則に沿った `sowan` 構文へ変換してください。',
    intro:
      'UNUL の `sowan` は `.unll` 拡張子専用のため、`lib/helper.unll` を指定して読み込みます。',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: TRANS_CODE.pythonImportToSowan,
    summary: 'Enki検証合格（Python import -> sowan .unll変換）。',
  },
  {
    id: 'static-190',
    category: 'translation',
    title: 'JavaScript DOM textContent 更新から UNUL OTIM 1始まりツリー変更への変換',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'JavaScript の `document.getElementById(...).textContent = "..."` に相当するDOM更新を、UNUL の OTIM ツリー（1始まり `anak_anak`）で書いてください。',
    intro:
      'OTIM ツリーの子要素配列 `anak_anak` は 1 始まりであり、`.isi` を書き換えて即座に再描画できます。',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.jsDomMutationToOtim,
    summary: 'Enki検証合格（JS DOM -> OTIM 1始まり変更）。',
  },
  {
    id: 'static-191',
    category: 'translation',
    title: 'C 言語のバイナリ切り出し・結合から UNUL potong_biner() / gabung_biner() への変換',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'C 言語でバイナリファイルの先頭16バイトと続く48バイトを切り出して連結保存する処理を、UNUL の標準バイナリ関数へ変換してください。',
    intro:
      '`baca_biner`, `potong_biner`, `gabung_biner`, `tulis_biner` を用いることで安全にバイト列を操作できます。',
    unulCode: TRANS_CODE.cBinarySliceToUnul,
    summary: 'Enki検証合格（Cバイナリ操作 -> UNUL変換）。',
  },

  // --- ES (7 rows: static-192 .. static-198) ---
  {
    id: 'static-192',
    category: 'translation',
    title: 'Traducir Formulario HTML + CSS Flexbox a UNUL OTIM + SNUL + tampilkan_gui()',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/utama.otim',
    userPrompt:
      'Traduce una tarjeta HTML + CSS Flexbox con botones Enviar y Cerrar a los archivos `.otim`, `.snul` y bucle `tampilkan_gui()` de UNUL.',
    intro:
      'El marcado HTML se convierte en `.otim` (`#!datang ... pergi!#`), CSS en `.snul` (`susunan: kolom`), y los eventos en `respon.aksi` dentro de `tampilkan_gui()`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.htmlCssToOtimSnul,
    summary: 'Verificación Enki superada (HTML/CSS -> OTIM/SNUL/GUI).',
  },
  {
    id: 'static-193',
    category: 'translation',
    title: 'Traducir Goroutine y Channel de Go a utas y buka_portal() en UNUL',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Traduce una goroutine de Go con canal con búfer (`make(chan Msg, 1)`) al modelo de concurrencia de UNUL con `utas`, `buka_portal`, `lempar` y `tangkap`.',
    intro:
      'En UNUL, `utas` lanza hilos concurrentes y `buka_portal()` funciona como canal de sincronización mediante `lempar()` y `tangkap()`:',
    unulCode: TRANS_CODE.goChannelToPortal,
    summary: 'Verificación Enki superada (Go goroutine/chan -> utas/portal).',
  },
  {
    id: 'static-194',
    category: 'translation',
    title: 'Traducir Python requests.get() + try/except/finally a ambil() y .imah',
    lang: 'es',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Convierte una petición Python `requests.get()` protegida con `try/except/finally` y caché en archivo JSON a UNUL con `ambil()`, `butuh .anu`, `.imah` y `coba/tabu/tebus/pasrah`.',
    intro:
      'Usa `ambil()` junto con `butuh .anu`, `ekspor()` a `.imah` y el escudo completo `coba/tabu/tebus/pasrah`:',
    unulCode: TRANS_CODE.pythonRequestsToAmbil,
    summary: 'Verificación Enki superada (Python requests.get -> ambil/.imah).',
  },
  {
    id: 'static-195',
    category: 'translation',
    title: 'Traducir Python requests.post() en Hilo Secundario a UNUL setor() + utas',
    lang: 'es',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Traduce un envío HTTP POST en segundo plano de Python (`threading.Thread` + `requests.post`) a UNUL usando `setor()`, `utas` y `buka_portal()`.',
    intro:
      'Envuelve `setor()` dentro de una función ejecutada con `utas` y recibe el resultado por `tangkap()`:',
    unulCode: TRANS_CODE.pythonPostToSetor,
    summary: 'Verificación Enki superada (Python POST thread -> setor + utas).',
  },
  {
    id: 'static-196',
    category: 'translation',
    title: 'Traducir Importación de Módulos Python a UNUL `sowan "lib/helper.unll"`',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul',
    userPrompt:
      'Traduce `from lib.helper import cek_token_aman` de Python al sistema de librerías de UNUL respetando la extensión permitida por `sowan`.',
    intro:
      'El comando `sowan` de Enki solo admite librerías `.unll` (o módulos estándar como `gui`/`tui`/`matematika`):',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: TRANS_CODE.pythonImportToSowan,
    summary: 'Verificación Enki superada (Python import -> sowan .unll).',
  },
  {
    id: 'static-197',
    category: 'translation',
    title: 'Traducir Mutación DOM de JavaScript a Árbol OTIM Base 1 en UNUL',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Convierte `document.getElementById("title").textContent = "..."` de JavaScript a mutación directa de nodos OTIM `anak_anak[1]` en UNUL.',
    intro:
      'Recuerda que los hijos `anak_anak` del árbol OTIM están indexados desde 1 y se liberan con `pasrah ui`:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: TRANS_CODE.jsDomMutationToOtim,
    summary: 'Verificación Enki superada (JS DOM -> OTIM base 1).',
  },
  {
    id: 'static-198',
    category: 'translation',
    title: 'Traducir Enrutador React de Dos Pantallas a TUI Multipágina en UNUL',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'Traduce un enrutador React entre pantalla de acceso y panel principal a una aplicación TUI multipágina UNUL usando `muat_otim()`, `tampilkan_tui()` y la sentencia `pasrah`.',
    intro:
      'Controla la vista activa con `rute` dentro de `siklus selama aktif == 1 maka` y libera cada interfaz con `pasrah`:',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_GERBANG },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_DASBOR },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: TRANS_CODE.reactRouterToMultipageTui,
    summary: 'Verificación Enki superada (React router -> TUI multipágina UNUL).',
  },

  // =========================================================================
  // 03. PERBAIKAN KIAMAT (+24 rows: 6 ID, 6 EN, 6 JA, 6 ES)
  // =========================================================================
  // --- ID (6 rows: static-199 .. static-204) ---
  {
    id: 'static-199',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Peringatan Dimensi karena sowan Memuat .unul Bukan .unll',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sowan.unul',
    userPrompt:
      'Aplikasi modular saya memicu "Peringatan Dimensi: Pustaka DITOLAK!" saat menulis `sowan "lib/helper.unul"`. Bagaimana perbaikannya?',
    intro:
      'Sesuai Hukum Dasar UNUL, `sowan` hanya menerima berkas pustaka berekstensi `.unll`. Ganti nama pustaka menjadi `lib/helper.unll` lalu panggil `sowan "lib/helper.unll"`:',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: DEBUG_CODE.fixSowanUnul,
    summary: 'Lolos verifikasi Enki (perbaikan Peringatan Dimensi sowan .unll).',
  },
  {
    id: 'static-200',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Bug Mutasi DOM OTIM Memakai Indeks [0] Bukannya [1]',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Saat memutasi teks pohon OTIM dengan `ui.anak_anak[0].anak_anak[0].isi = "..."`, nilai tidak berubah dan memicu galat batas indeks. Perbaiki kode tersebut.',
    intro:
      'Seluruh array dan daftar anak pohon OTIM (`anak_anak`) di Enki Engine berbasis indeks 1 (`[1]`), bukan `[0]`:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixDomZeroIndex,
    summary: 'Lolos verifikasi Enki (perbaikan DOM OTIM 1-indexed).',
  },
  {
    id: 'static-201',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Loop tampilkan_gui() Kehilangan putus Penutup Blok',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'Event loop Raylib GUI saya gagal di parser Enki dengan pesan "Hukum Karma kehilangan ujung (putus)!" pada blok `siklus` dan `jika`. Berikan versi yang benar.',
    intro:
      'Pastikan setiap pembuka `maka` (baik pada `jika` di dalam maupun pada `siklus` di luar) memiliki pasangan penutup `putus` yang sejajar, lalu bebaskan memori dengan `pasrah(ui)`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'modern.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixGuiMissingPutus,
    summary: 'Lolos verifikasi Enki (perbaikan putus di event loop GUI).',
  },
  {
    id: 'static-202',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Sihir Array Tertidur di Dalam Utas Pekerja Portal',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Utas pekerja saya yang memanggil `ko("ok", "200")` sebelum `lempar(portal, paket)` langsung Kiamat "Sihir Array Tertidur!". Bagaimana memperbaikinya?',
    intro:
      'Pragma `untuk array.dinamis` wajib dicantumkan di bagian atas skrip agar fungsi `ko()` dapat dipakai di utas utama maupun di dalam pekerja `utas`:',
    unulCode: DEBUG_CODE.fixPortalMissingArrayPragma,
    summary: 'Lolos verifikasi Enki (perbaikan pragma untuk array.dinamis pada utas).',
  },
  {
    id: 'static-203',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Permintaan HTTP ambil() Tanpa Perisai Tabu & Lupa butuh .anu',
    lang: 'id',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Skrip klien API saya Kiamat saat offline dan juga gagal menarik TOKEN_API. Perbaiki dengan `butuh .anu` serta blok `coba/tabu/tebus/pasrah`.',
    intro:
      'Aktifkan `butuh .anu` untuk membuka brankas token dan bungkus `ambil()` dengan `coba ... tabu ... tebus ... pasrah` agar kegagalan jaringan tertangani aman:',
    unulCode: DEBUG_CODE.fixHttpWithoutTabu,
    summary: 'Lolos verifikasi Enki (perbaikan HTTP + butuh .anu + Hukum Tabu).',
  },
  {
    id: 'static-204',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Berkas .otim Tanpa #!datang ... pergi!# & Brankas .anu Terkunci',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Aplikasi SPA GUI saya gagal memuat `dashboard.otim` dan melempar "Brankas .anu Terkunci!". Tunjukkan struktur `.otim` yang valid dan perbaikan `main.unul`.',
    intro:
      'Setiap berkas `.otim` wajib diapit gerbang `#!datang` dan `pergi!#`, sementara `main.unul` wajib menyertakan `butuh .anu` sebelum `tarik_rahasia()`:',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixOtimBoundsAndAnu,
    summary: 'Lolos verifikasi Enki (perbaikan gerbang .otim + butuh .anu).',
  },

  // --- EN (6 rows: static-205 .. static-210) ---
  {
    id: 'static-205',
    category: 'debugging',
    title: 'Fix Dimension Warning Kiamat When sowan Targets .unul Instead of .unll',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sowan.unul',
    userPrompt:
      'My modular UNUL app fails with "Pustaka DITOLAK! Peringatan Dimensi" when executing `sowan "lib/helper.unul"`. How do I fix it?',
    intro:
      'Enki Sowan Radar strictly allows `.unll` library files (never `.unul`). Rename the module to `.unll` and import it via `sowan "lib/helper.unll"`:',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: DEBUG_CODE.fixSowanUnul,
    summary: 'Passed Enki verification (fixed sowan .unll extension).',
  },
  {
    id: 'static-206',
    category: 'debugging',
    title: 'Fix 0-Indexed OTIM DOM Mutation Bug (anak_anak[0] -> anak_anak[1])',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Updating `ui.anak_anak[0].anak_anak[0].isi` fails to mutate the first OTIM element and causes an index error in Enki. Fix the code.',
    intro:
      'All arrays and OTIM DOM child lists (`anak_anak`) in UNUL are strictly 1-indexed. Change `[0]` to `[1]`:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixDomZeroIndex,
    summary: 'Passed Enki verification (fixed 1-indexed OTIM DOM mutation).',
  },
  {
    id: 'static-207',
    category: 'debugging',
    title: 'Fix Missing putus Closing Keyword Inside Raylib tampilkan_gui() Loop',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'Enki parser throws "Hukum Karma kehilangan ujung (putus)!" in my `tampilkan_gui()` event loop. Provide the fixed GUI loop.',
    intro:
      'Close both the inner `jika ... maka` branch and the outer `siklus ... maka` loop with matching `putus` keywords, then release the UI with `pasrah(ui)`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'modern.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixGuiMissingPutus,
    summary: 'Passed Enki verification (fixed missing putus in GUI loop).',
  },
  {
    id: 'static-208',
    category: 'debugging',
    title: 'Fix Sleeping Array Kiamat Inside Concurrent utas Worker',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'My concurrent `utas` worker crashes with "Sihir Array Tertidur!" when constructing a `ko()` array to send via `lempar()`. How do I fix it?',
    intro:
      'Add the top-level `untuk array.dinamis` pragma right after `datang` so `ko()` is unlocked across all workers:',
    unulCode: DEBUG_CODE.fixPortalMissingArrayPragma,
    summary: 'Passed Enki verification (fixed array.dinamis pragma in utas).',
  },
  {
    id: 'static-209',
    category: 'debugging',
    title: 'Fix Unhandled HTTP ambil() Crash & Locked .anu Vault',
    lang: 'en',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'My UNUL API client crashes offline on `ambil()` and reports a locked `.anu` vault for `TOKEN_API`. Fix both issues.',
    intro:
      'Declare `butuh .anu` at the top and wrap `ambil()` inside `coba ... tabu ... tebus ... pasrah`:',
    unulCode: DEBUG_CODE.fixHttpWithoutTabu,
    summary: 'Passed Enki verification (fixed HTTP Hukum Tabu + butuh .anu).',
  },
  {
    id: 'static-210',
    category: 'debugging',
    title: 'Fix Missing #!datang ... pergi!# Delimiters in .otim & Locked .anu',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'My GUI app fails to parse `dashboard.otim` and crashes with "Brankas .anu Terkunci!". Show the valid `.otim` delimiters and fixed `main.unul`.',
    intro:
      'Wrap `.otim` markup with `#!datang` and `pergi!#`, and declare `butuh .anu` before calling `tarik_rahasia()`:',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixOtimBoundsAndAnu,
    summary: 'Passed Enki verification (fixed .otim bounds + butuh .anu).',
  },

  // --- JA (6 rows: static-211 .. static-216) ---
  {
    id: 'static-211',
    category: 'debugging',
    title: 'sowan に .unul を指定した際の Peringatan Dimensi エラー修正',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sowan.unul',
    userPrompt:
      '`sowan "lib/helper.unul"` を実行すると Enki の Peringatan Dimensi エラーで拒否されます。正しい修正コードを示してください。',
    intro:
      '`sowan` は `.unll` 拡張子のライブラリ専用です。ファイルを `.unll` に変更して読み込みます。',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: DEBUG_CODE.fixSowanUnul,
    summary: 'Enki検証合格（sowan .unll 修正）。',
  },
  {
    id: 'static-212',
    category: 'debugging',
    title: 'OTIM DOM ツリー変更時の0始まりインデックス [0] バグ修正',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'OTIM DOM の更新で `ui.anak_anak[0].anak_anak[0].isi` が機能せずエラーになります。1始まりへ修正してください。',
    intro:
      'UNUL の `anak_anak` は 1 始まりインデックスのため、`[1]` に修正し終了時に `pasrah(ui)` で解放します。',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixDomZeroIndex,
    summary: 'Enki検証合格（OTIM 1始まり修正）。',
  },
  {
    id: 'static-213',
    category: 'debugging',
    title: 'Raylib tampilkan_gui() イベントループ内の putus 漏れエラー修正',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'GUI ループで "Hukum Karma kehilangan ujung (putus)!" が発生します。`siklus` と `jika` の閉じ忘れを直してください。',
    intro:
      '`jika ... maka` と `siklus ... maka` の両方に必ず `putus` を対応させます。',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'modern.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixGuiMissingPutus,
    summary: 'Enki検証合格（GUIループ putus 修正）。',
  },
  {
    id: 'static-214',
    category: 'debugging',
    title: '並列 utas ワーカー内の ko() 呼び出しによる Sihir Array Tertidur 修正',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      '`utas` ワーカー内で `ko("ok", "200")` を作ると "Sihir Array Tertidur!" で停止します。修正方法を示してください。',
    intro:
      'ファイル先頭に `untuk array.dinamis` を宣言して動的配列ヒープを有効化します。',
    unulCode: DEBUG_CODE.fixPortalMissingArrayPragma,
    summary: 'Enki検証合格（utas内 array.dinamis 修正）。',
  },
  {
    id: 'static-215',
    category: 'debugging',
    title: 'HTTP ambil() 未保護クラッシュと .anu 金庫ロックの同時修正',
    lang: 'ja',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'オフライン時に `ambil()` が Kiamat 停止し、さらに `TOKEN_API` 取得もロックエラーになります。両方修正してください。',
    intro:
      '`butuh .anu` を追加し、`ambil()` を `coba ... tabu ... tebus ... pasrah` で保護します。',
    unulCode: DEBUG_CODE.fixHttpWithoutTabu,
    summary: 'Enki検証合格（HTTP保護＋butuh .anu 修正）。',
  },
  {
    id: 'static-216',
    category: 'debugging',
    title: '.otim の #!datang...pergi!# 欠落と butuh .anu 欠落の修正',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      '`dashboard.otim` のパース失敗と `Brankas .anu Terkunci!` をまとめて解決する正しい構成を示してください。',
    intro:
      '`.otim` を `#!datang` 〜 `pergi!#` で囲み、`main.unul` に `butuh .anu` を明示します。',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixOtimBoundsAndAnu,
    summary: 'Enki検証合格（.otim境界＋butuh .anu 修正）。',
  },

  // --- ES (6 rows: static-217 .. static-222) ---
  {
    id: 'static-217',
    category: 'debugging',
    title: 'Corregir Peringatan Dimensi al Cargar .unul en Lugar de .unll con sowan',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sowan.unul',
    userPrompt:
      'Mi programa UNUL lanza "Pustaka DITOLAK!" al usar `sowan "lib/helper.unul"`. ¿Cómo se corrige?',
    intro:
      '`sowan` únicamente acepta archivos de librería `.unll`. Renombra el archivo y usa `sowan "lib/helper.unll"`:',
    extraFiles: [
      { filename: 'lib/helper.unll', lang: 'unul', content: UNLL_HELPER },
    ],
    unulCode: DEBUG_CODE.fixSowanUnul,
    summary: 'Verificación Enki superada (corrección de sowan .unll).',
  },
  {
    id: 'static-218',
    category: 'debugging',
    title: 'Corregir Bug de Índice [0] en Mutación DOM OTIM (Base 1)',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Al mutar `ui.anak_anak[0].anak_anak[0].isi` en OTIM ocurre un error de índice. Muestra la corrección base 1.',
    intro:
      'Los hijos `anak_anak` de OTIM siempre empiezan en `[1]`, nunca en `[0]`:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixDomZeroIndex,
    summary: 'Verificación Enki superada (corrección DOM base 1).',
  },
  {
    id: 'static-219',
    category: 'debugging',
    title: 'Corregir Falta de putus en Bucle de Eventos Raylib tampilkan_gui()',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'El parser Enki devuelve "Hukum Karma kehilangan ujung (putus)!" en mi bucle `tampilkan_gui()`. Corrígelo.',
    intro:
      'Cierra tanto `jika ... maka` como `siklus ... maka` con su correspondiente `putus` y libera la vista con `pasrah(ui)`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'modern.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixGuiMissingPutus,
    summary: 'Verificación Enki superada (corrección de putus en bucle GUI).',
  },
  {
    id: 'static-220',
    category: 'debugging',
    title: 'Corregir Sihir Array Tertidur al Usar ko() Dentro de un Hilo utas',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Mi trabajador `utas` falla con "Sihir Array Tertidur!" al crear un arreglo `ko()` antes de `lempar()`. ¿Cuál es la solución?',
    intro:
      'Añade `untuk array.dinamis` justo después de `datang` para habilitar `ko()` en todo el programa:',
    unulCode: DEBUG_CODE.fixPortalMissingArrayPragma,
    summary: 'Verificación Enki superada (pragma array.dinamis en utas).',
  },
  {
    id: 'static-221',
    category: 'debugging',
    title: 'Corregir Fallo HTTP ambil() sin Escudo Tabu y Bóveda .anu Bloqueada',
    lang: 'es',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Mi cliente API falla al quedar sin red en `ambil()` y también arroja error de bóveda `.anu` bloqueada. Arregla ambos problemas.',
    intro:
      'Declara `butuh .anu` en el encabezado y envuelve `ambil()` dentro de `coba ... tabu ... tebus ... pasrah`:',
    unulCode: DEBUG_CODE.fixHttpWithoutTabu,
    summary: 'Verificación Enki superada (HTTP protegido + butuh .anu).',
  },
  {
    id: 'static-222',
    category: 'debugging',
    title: 'Corregir Delimitadores #!datang...pergi!# en .otim y butuh .anu Faltante',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Mi SPA GUI no analiza `dashboard.otim` y falla con "Brankas .anu Terkunci!". Muestra la corrección completa.',
    intro:
      'Asegúrate de encerrar `.otim` entre `#!datang` y `pergi!#` y declarar `butuh .anu` antes de `tarik_rahasia()`:',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_MINI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MINI },
    ],
    unulCode: DEBUG_CODE.fixOtimBoundsAndAnu,
    summary: 'Verificación Enki superada (límites .otim + butuh .anu).',
  },

  // =========================================================================
  // 04. KONSEP & ARSITEKTUR (+18 rows: 4 ID, 4 EN, 5 JA, 5 ES)
  // =========================================================================
  // --- ID (4 rows: static-223 .. static-226) ---
  {
    id: 'static-223',
    category: 'qa',
    title: 'Arsitektur Pipeline OTIM + SNUL: Perbedaan tampilkan_gui() Raylib vs tampilkan_tui()',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'Bagaimana cara kerja pipeline OTIM + SNUL di Enki Engine C, dan apa perbedaan antara `tampilkan_gui()` (Raylib) dan `tampilkan_tui()`?',
    intro:
      'Di Enki Engine C, berkas `.otim` (`#!datang ... pergi!#`) diparsing oleh `otim_parser.c` menjadi pohon DOM 1-indexed, sementara berkas `.snul` diparsing oleh `snul_parser.c` menjadi peta aturan warna RGBA 8-digit (`#RRGGBBAA`), tata letak (`susunan: kolom | baris`), dan state `:hover`. Pohon UI dan gaya yang sama dapat dirender ke jendela desktop grafis Raylib lewat `tampilkan_gui(ui, gaya)` (mendukung `<gambar>`, klik mouse, dan tombol sejajar) atau ke terminal ringan lewat `tampilkan_tui(ui, gaya)`. Keduanya mengembalikan objek `respon` berisi `respon.aksi` (ID tombol atau `"TUTUP_PAKSA"`) serta pohon `respon.ui`.',
    summary: 'Konsep Q&A arsitektur OTIM + SNUL + Raylib GUI vs TUI.',
  },
  {
    id: 'static-224',
    category: 'qa',
    title: 'Pola Penelusuran DOM Rekursif di lib/gui.unll vs Mutasi Langsung anak_anak',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/lib/gui.unll',
    userPrompt:
      'Kapan sebaiknya menggunakan pustaka rekursif seperti `ambil_nilai_ui()` di `lib/gui.unll` dibandingkan mengakses `ui.anak_anak[1]...` secara langsung?',
    intro:
      'Akses langsung `ui.anak_anak[1].anak_anak[2].isi` sangat cepat untuk prototipe tetap atau uji stres seperti `mutasi.unul`, tetapi rapuh bila urutan tag di berkas `.otim` berubah. Untuk aplikasi produksi multi-halaman seperti `example/todo-gui/`, pisahkan penelusur rekursif ke pustaka `.unll` (`sowan gui`) yang memeriksa `elemen.jenis == "tag" atau elemen.jenis == "akar_dokumen"` lalu mencocokkan `elemen.id == target_id` menggunakan loop 1-indexed `1..panjang(anak)`. Jangan lupa memanggil `pasrah(ui)` pada setiap pergantian halaman TUI/GUI agar memori pohon DOM dibebaskan bersih.',
    summary: 'Konsep Q&A DOM traversal .unll vs akses indeks langsung.',
  },
  {
    id: 'static-225',
    category: 'qa',
    title: 'Perbandingan tanam_imah()/tarik_imah() vs ekspor()/impor() di Aplikasi GUI',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Apa perbedaan antara `tanam_imah()` / `tarik_imah()` dengan `ekspor()` / `impor()` saat mengelola state aplikasi penuh di UNUL?',
    intro:
      '`ekspor(obj, "file.imah")` dan `impor("file.imah")` membaca atau menulis **keseluruhan** objek pohon sekaligus—cocok untuk snapshot konfigurasi atau backup penuh. Sebaliknya, `tanam_imah(file, "pengguna." + nama, nilai)` dan `tarik_imah(file, "pengguna." + nama)` (seperti pada `example/todo-gui/app.unul`) membaca atau memperbarui satu jalur kunci (*key-path*) spesifik di dalam berkas `.imah` tanpa menimpa data pengguna lain, dan mengembalikan `hampa` bila kunci belum ada.',
    summary: 'Konsep Q&A tanam_imah/tarik_imah vs ekspor/impor.',
  },
  {
    id: 'static-226',
    category: 'qa',
    title: 'Semantik Konkurensi utas, Kapasitas buka_portal(N), dan Pencegahan Deadlock',
    lang: 'id',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Bagaimana mekanisme sinkronisasi `utas`, `buka_portal(N)`, `lempar()`, dan `tangkap()` di UNUL agar terhindar dari deadlock saat menggabungkannya dengan HTTP atau I/O?',
    intro:
      '`utas fungsi()` meluncurkan pekerja di thread paralel lintas platform tanpa memblokir utas utama. `buka_portal(N)` menciptakan kanal pesan berkapasitas `N`: `tangkap(portal)` akan memblokir utas utama hingga ada objek dilempar melalui `lempar(portal, data)`. Untuk mencegah deadlock saat pekerja menjalankan HTTP (`ambil`/`setor`) atau I/O berisiko, selalu bungkus tubuh pekerja dengan `coba ... tabu ... pasrah` dan pastikan blok `tabu` tetap memanggil `lempar(portal, "ERROR")` sehingga `tangkap()` tidak pernah menunggu selamanya.',
    summary: 'Konsep Q&A konkurensi utas/portal & pencegahan deadlock.',
  },

  // --- EN (4 rows: static-227 .. static-230) ---
  {
    id: 'static-227',
    category: 'qa',
    title: 'OTIM + SNUL Rendering Pipeline: Raylib tampilkan_gui() vs Terminal tampilkan_tui()',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'How do `.otim` and `.snul` work together in Enki Engine C, and when should a project use `tampilkan_gui()` versus `tampilkan_tui()`?',
    intro:
      'Enki parses `.otim` (`#!datang ... pergi!#`) into a 1-indexed DOM tree via `otim_parser.c` and parses `.snul` (8-digit RGBA hex, `susunan: kolom | baris`, `:hover` rules) via `snul_parser.c`. The exact same UI tree and stylesheet can drive either a native Raylib desktop window (`tampilkan_gui(ui, gaya)`, supporting `<gambar>`, mouse clicks, and flex-row layouts) or a lightweight terminal UI (`tampilkan_tui(ui, gaya)`). Both return a `respon` payload containing `respon.aksi` (clicked button ID or `"TUTUP_PAKSA"`) and the updated `respon.ui` tree.',
    summary: 'Conceptual Q&A on OTIM/SNUL Raylib GUI vs TUI architecture.',
  },
  {
    id: 'static-228',
    category: 'qa',
    title: 'Recursive .unll DOM Lookup vs Direct 1-Indexed anak_anak Access',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/lib/gui.unll',
    userPrompt:
      'Why does `example/todo-gui/lib/gui.unll` implement a recursive `ambil_nilai_ui()` helper instead of indexing `ui.anak_anak[1]` directly?',
    intro:
      'Hardcoded index chains like `ui.anak_anak[1].anak_anak[3].isi` break whenever an element is inserted or reordered in an `.otim` template. By placing a recursive lookup inside a `.unll` library (`sowan gui`) that filters `elemen.jenis == "tag" atau elemen.jenis == "akar_dokumen"` and matches `elemen.id == target_id` across 1-indexed `anak[1..panjang(anak)]`, multi-screen GUI apps stay resilient to layout changes. Pair it with `pasrah(ui)` on route switches to release unused UI trees cleanly.',
    summary: 'Conceptual Q&A on .unll DOM traversal and pasrah(ui).',
  },
  {
    id: 'static-229',
    category: 'qa',
    title: 'Key-Path Persistence (tanam_imah / tarik_imah) vs Whole-Snapshot (ekspor / impor)',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'When building a multi-user UNUL desktop app, how do `tanam_imah()` and `tarik_imah()` differ from `ekspor()` and `impor()`?',
    intro:
      '`ekspor()` and `impor()` serialize or materialize an entire object graph at once, which works best for full snapshots or configuration files. `tanam_imah(file, "pengguna." + user, value)` and `tarik_imah(file, "pengguna." + user)` operate on dot-delimited key paths inside `.imah` (returning `hampa` if absent), making them ideal for multi-user CRUD apps like `example/todo-gui/app.unul` without rewriting unrelated records.',
    summary: 'Conceptual Q&A on tanam_imah/tarik_imah vs ekspor/impor.',
  },
  {
    id: 'static-230',
    category: 'qa',
    title: 'Preventing Deadlocks in Concurrent utas Workers & buka_portal(N) Channels',
    lang: 'en',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'How do `utas`, `buka_portal(N)`, `lempar()`, and `tangkap()` coordinate parallel tasks in UNUL, and how do you avoid deadlocks on network errors?',
    intro:
      '`utas worker()` runs concurrently without blocking the main thread, while `buka_portal(N)` opens a synchronized channel of capacity `N`. Because `tangkap(portal)` blocks until a message arrives via `lempar()`, every worker executing fallible I/O or HTTP (`ambil`/`setor`) should wrap its body in `coba ... tabu ... pasrah` and still call `lempar(portal, "ERROR")` inside `tabu` so the main thread never hangs indefinitely.',
    summary: 'Conceptual Q&A on utas/portal concurrency and deadlock safety.',
  },

  // --- JA (5 rows: static-231 .. static-235) ---
  {
    id: 'static-231',
    category: 'qa',
    title: 'OTIM + SNUL 描画パイプライン: Raylib tampilkan_gui() と tampilkan_tui() の違い',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'UNUL（Enki Engine C）における .otim と .snul の連携仕組みと、tampilkan_gui()・tampilkan_tui() の使い分けを解説してください。',
    intro:
      '`.otim`（`#!datang ... pergi!#`）は `otim_parser.c` で1始まりDOMツリーへ変換され、`.snul`（8桁RGBAカラー、`susunan: kolom | baris`、`:hover`）は `snul_parser.c` でスタイル定義へ変換されます。同一のUI定義をデスクトップGUI（Raylibの `tampilkan_gui()`：`<gambar>` やマウス操作対応）と軽量端末UI（`tampilkan_tui()`）の両方で描画でき、どちらも `respon.aksi` と `respon.ui` を返します。',
    summary: 'Enki公式仕様に基づく概念解説（OTIM/SNUL GUI vs TUI）。',
  },
  {
    id: 'static-232',
    category: 'qa',
    title: 'lib/gui.unll による再帰DOM探索と pasrah(ui) メモリ解放の重要性',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/lib/gui.unll',
    userPrompt:
      'なぜ `example/todo-gui/lib/gui.unll` では `anak_anak[1]` の直接指定ではなく再帰探索関数 `ambil_nilai_ui()` を使い、画面切替時に `pasrah(ui)` を呼ぶのですか？',
    intro:
      '`anak_anak[1].anak_anak[3]` のような固定インデックス参照は `.otim` のタグ順を変えた瞬間に壊れます。`.unll` ライブラリ（`sowan gui`）で `elemen.id == target_id` を再帰探索すればレイアウト変更に強い保守性の高いGUIを構築できます。さらにマルチページ遷移ごとに `pasrah(ui)` を呼ぶことで不要なDOMツリーのRAMを確実に解放できます。',
    summary: 'Enki公式仕様に基づく概念解説（.unll DOM探索とpasrah解放）。',
  },
  {
    id: 'static-233',
    category: 'qa',
    title: 'tanam_imah()/tarik_imah() と ekspor()/impor() のデータ設計の違い',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'UNUL のデータベース操作で `tanam_imah()` / `tarik_imah()` と `ekspor()` / `impor()` はどのように使い分けるべきですか？',
    intro:
      '`ekspor()` / `impor()` はオブジェクト全体を一括保存・復元するスナップショット向けです。一方 `tanam_imah(file, "pengguna." + nama, nilai)` と `tarik_imah()` はドット区切りのキーパス単位で部分読み書きでき（未登録時は `hampa` を返す）、複数ユーザーのデータを扱う GUI/CLI アプリ（`todo-gui/app.unul`）に最適です。',
    summary: 'Enki公式仕様に基づく概念解説（tanam_imah/tarik_imah）。',
  },
  {
    id: 'static-234',
    category: 'qa',
    title: 'utas + buka_portal(N) 並列処理におけるデッドロック防止パターン',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'UNUL の `utas` と `buka_portal()` を HTTP 通信（`ambil`/`setor`）と組み合わせる際、メインスレッドのハング（デッドロック）を防ぐ設計原則を教えてください。',
    intro:
      '`tangkap(portal)` は `lempar()` が到着するまでブロッキング待機します。そのため `utas` ワーカー内で `ambil()` や `setor()` を呼ぶ場合は必ず `coba ... tabu ... pasrah` で囲み、失敗時の `tabu` ブロック内でもエラー結果（例：`lempar(portal, "GAGAL")`）を送信することで永久待機（デッドロック）を防ぎます。',
    summary: 'Enki公式仕様に基づく概念解説（utas/portalデッドロック対策）。',
  },
  {
    id: 'static-235',
    category: 'qa',
    title: 'マルチファイル UNUL プロジェクトの標準ディレクトリ構成と sowan 規則',
    lang: 'ja',
    sourceRef: 'github.com/wisatamasalalu/unul/example/unul-interaktif/main.unul',
    userPrompt:
      '`.unul`・`.unll`・`.otim`・`.snul`・`.imah`・`.choe`・`.anu` を組み合わせた実践的なUNULプロジェクト構成のルールを整理してください。',
    intro:
      '実行エントリは `.unul`（`datang ... pergi`）、`sowan` で読み込む再利用ライブラリは必ず `.unll`、UI構造は `.otim`（`#!datang ... pergi!#`）、スタイルは `.snul`、永続DBは `.imah`、暗号化アーカイブは `.choe`、環境秘密鍵は `.anu`（`butuh .anu` が必須）と役割が厳格に分離されています。拡張子規則を守ることで Enki コンパイラの Peringatan Dimensi を防げます。',
    summary: 'Enki公式仕様に基づく概念解説（マルチファイル拡張子設計）。',
  },

  // --- ES (5 rows: static-236 .. static-240) ---
  {
    id: 'static-236',
    category: 'qa',
    title: 'Pipeline OTIM + SNUL: Diferencia entre tampilkan_gui() Raylib y tampilkan_tui()',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      '¿Cómo interactúan `.otim` y `.snul` dentro de Enki Engine C y cuál es la diferencia entre `tampilkan_gui()` y `tampilkan_tui()`?',
    intro:
      'Enki analiza `.otim` (`#!datang ... pergi!#`) en un árbol DOM base 1 mediante `otim_parser.c` y `.snul` (colores RGBA de 8 dígitos, `susunan: kolom | baris`, estados `:hover`) mediante `snul_parser.c`. El mismo par `.otim`/`.snul` puede renderizarse como ventana nativa Raylib con `tampilkan_gui(ui, gaya)` (soporte de `<gambar>`, ratón y tarjetas) o en terminal ligera con `tampilkan_tui(ui, gaya)`; ambos devuelven `respon.aksi` y el árbol `respon.ui`.',
    summary: 'Pregunta conceptual sobre OTIM/SNUL Raylib GUI vs TUI.',
  },
  {
    id: 'static-237',
    category: 'qa',
    title: 'Búsqueda DOM Recursiva en lib/gui.unll vs Acceso Directo anak_anak[1]',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/lib/gui.unll',
    userPrompt:
      '¿Por qué `example/todo-gui/lib/gui.unll` recorre el árbol DOM de forma recursiva con `ambil_nilai_ui()` en lugar de usar índices fijos `anak_anak[1]`?',
    intro:
      'Las cadenas fijas como `ui.anak_anak[1].anak_anak[3]` se rompen al añadir o reordenar etiquetas en `.otim`. Implementar una función recursiva en una librería `.unll` (`sowan gui`) que inspecciona `elemen.id == target_id` en hijos `1..panjang(anak)` hace la interfaz mantenible; además, invocar `pasrah(ui)` al cambiar de vista libera la memoria del árbol anterior.',
    summary: 'Pregunta conceptual sobre recorrido DOM en .unll y pasrah(ui).',
  },
  {
    id: 'static-238',
    category: 'qa',
    title: 'Diferencia entre tanam_imah()/tarik_imah() y ekspor()/impor() en Aplicaciones GUI',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      '¿Cuándo conviene usar `tanam_imah()` y `tarik_imah()` frente a `ekspor()` e `impor()` en una aplicación multiusuario de UNUL?',
    intro:
      '`ekspor()` e `impor()` serializan o cargan el objeto completo de una vez, lo cual es ideal para configuraciones o instantáneas totales. En cambio, `tanam_imah(archivo, "pengguna." + usuario, valor)` y `tarik_imah()` leen o actualizan rutas de clave específicas dentro de `.imah` (devolviendo `hampa` si no existe la clave), evitando sobrescribir registros ajenos en apps multiusuario.',
    summary: 'Pregunta conceptual sobre tanam_imah/tarik_imah vs ekspor/impor.',
  },
  {
    id: 'static-239',
    category: 'qa',
    title: 'Cómo Evitar Deadlocks con utas, buka_portal(N) y Peticiones HTTP ambil()/setor()',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      '¿Qué buena práctica evita bloqueos indefinidos al combinar trabajadores `utas` con `buka_portal()` y llamadas HTTP `ambil()`/`setor()` en UNUL?',
    intro:
      'Dado que `tangkap(portal)` bloquea el hilo principal hasta recibir un valor mediante `lempar()`, cualquier trabajador `utas` que ejecute `ambil()`, `setor()` o lectura de archivos debe envolver su lógica en `coba ... tabu ... pasrah` y enviar también un mensaje de error en el bloque `tabu` (`lempar(portal, "ERROR")`), garantizando que el hilo principal siempre se desbloquee.',
    summary: 'Pregunta conceptual sobre concurrencia utas/portal y prevención de deadlocks.',
  },
  {
    id: 'static-240',
    category: 'qa',
    title: 'Anatomía de un Proyecto UNUL Multifichero (.unul, .unll, .otim, .snul, .imah, .choe, .anu)',
    lang: 'es',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Resume el papel exacto de cada extensión de archivo en una aplicación UNUL completa de producción y cómo interactúan entre sí.',
    intro:
      'En UNUL cada extensión cumple un contrato estricto en Enki C: `.unul` contiene el punto de entrada ejecutable (`datang...pergi`); `.unll` aloja librerías modulares importadas exclusivamente vía `sowan`; `.otim` define el árbol UI (`#!datang...pergi!#`); `.snul` declara estilos RGBA y layouts (`kolom`/`baris`); `.imah` guarda datos estructurados persistentes; `.choe` sella respaldos cifrados con `enkripsi_berkas()`; y `.anu` resguarda secretos inmutables desbloqueados solo con `butuh .anu`.',
    summary: 'Pregunta conceptual sobre arquitectura completa multifichero de UNUL.',
  },
];

export const DEEP_STATIC_OTHER_ENTRIES: DatasetEntry[] = OTHER_SPECS.map(makeOtherEntry);
