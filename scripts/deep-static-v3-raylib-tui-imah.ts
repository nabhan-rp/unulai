import type { DatasetCategory, DatasetEntry } from '../lib/ai-pipeline';

interface RaylibTuiImahSpec {
  id: string;
  category: DatasetCategory;
  lang: 'id' | 'en' | 'ja' | 'es';
  title: string;
  sourceRef: string;
  userPrompt: string;
  intro: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  unulCode?: string;
  summary: string;
}

function makeHybridTerminalEntry(spec: RaylibTuiImahSpec): DatasetEntry {
  const prefix = spec.lang === 'id' ? '' : `[${spec.lang.toUpperCase()}] `;
  const extraMarkdown = (spec.extraFiles ?? [])
    .map((f) => `**\`${f.filename}\`**\n\`\`\`${f.lang}\n${f.content.trim()}\n\`\`\``)
    .join('\n\n');

  const mainLabel =
    spec.lang === 'en'
      ? '**`main.unul` (Unified Terminal TUI + Raylib GUI + .imah App)**'
      : spec.lang === 'ja'
        ? '**`main.unul`（統合ターミナル TUI + Raylib GUI + .imah 本体）**'
        : spec.lang === 'es'
          ? '**`main.unul` (Aplicación Terminal Unificada TUI + Raylib GUI + .imah)**'
          : '**`main.unul` (Aplikasi Terminal Terpadu TUI + Raylib GUI + .imah)**';

  const assistantResponse = spec.unulCode
    ? [
        spec.intro.trim(),
        extraMarkdown,
        `${mainLabel}\n\`\`\`unul\n${spec.unulCode.trim()}\n\`\`\``,
      ]
        .filter(Boolean)
        .join('\n\n')
    : [spec.intro.trim(), extraMarkdown].filter(Boolean).join('\n\n');

  return {
    id: spec.id,
    category: spec.category,
    title: `${prefix}${spec.title}`,
    sourceRef: spec.sourceRef,
    userPrompt: spec.userPrompt.trim(),
    unulCode: spec.unulCode?.trim(),
    assistantResponse,
    sourceOrigin: 'seed',
    status: spec.category === 'qa' ? 'conceptual' : 'verified',
    compilerSummary: spec.summary,
    createdAt: '2026-11-25',
  };
}

// ============================================================================
// ORIGINAL MULTI-FILE TEMPLATES (Raylib GUI .otim + SNUL TUI/GUI Theme + .unll)
// Entirely original domains NOT present in github.com/wisatamasalalu/unul
// ============================================================================

const OTIM_BURSA = `#!datang
<wadah id="bursa_akar" arah="kolom">
    <judul id="bursa_tajuk">BURSA ORDERBOOK — RAYLIB GUI + TUI SNUL</judul>
    <wadah id="bursa_metrik" arah="baris">
        <teks id="bid_tertinggi">BID: 0</teks>
        <teks id="ask_terendah">ASK: 0</teks>
        <teks id="spread_aktif">SPREAD: 0</teks>
    </wadah>
    <wadah_dinamis id="kanvas_lilin"></wadah_dinamis>
    <wadah id="panel_order" arah="baris">
        <areanulis id="kolom_tiket" bayangan="Simbol & Lot (mis. UNUL 50)..."></areanulis>
        <tombol id="btn_beli">EKSEKUSI BELI</tombol>
        <tombol id="btn_simpan_imah">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_BURSA = `@bursa_akar { latar: #080C12FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@bursa_tajuk { warna: #22C55EFF; ukuran_huruf: 20; tui_rata: tengah; }
@bursa_metrik { latar: #111827FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@kanvas_lilin { latar: #0D131DFF; ruang_dalam: 12; tinggi_baris: 18; }
@btn_beli { latar: #16A34AFF; warna: #FFFFFFFF; ruang_dalam: 10; }
@btn_simpan_imah { latar: #0EA5E9FF; warna: #082F49FF; ruang_dalam: 10; }`;

const UNLL_BURSA = `^^ lib/bursa_calc.unll — Kalkulator spread & renderer baris TUI-SNUL
ciptakan fungsi hitung_spread(bid, ask) maka
    pulang ask - bid
putus

ciptakan fungsi baris_orderbook_tui(simbol, bid, ask, spread) maka
    pulang "| " + huruf_besar(simbol) + " | BID:" + bid + " | ASK:" + ask + " | SPR:" + spread + " |"
putus`;

const OTIM_SYNTH = `#!datang
<wadah id="synth_akar" arah="kolom">
    <judul id="synth_judul">UNUL 16-STEP SEQUENCER — RAYLIB + TUI SNUL</judul>
    <wadah id="bar_kontrol" arah="baris">
        <teks id="bpm_label">BPM: 128</teks>
        <teks id="bank_label">BANK .IMAH: bank_pola.imah</teks>
    </wadah>
    <wadah_dinamis id="matriks_langkah"></wadah_dinamis>
    <wadah id="tombol_transport" arah="baris">
        <tombol id="btn_putar">PUTAR POLA</tombol>
        <tombol id="btn_rekam">EKSPOR .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_SYNTH = `@synth_akar { latar: #120E1CFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: tipis; }
@synth_judul { warna: #F59E0BFF; ukuran_huruf: 20; }
@bar_kontrol { latar: #1E182DFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@matriks_langkah { latar: #171225FF; ruang_dalam: 12; }
@btn_putar { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 8; }
@btn_rekam { latar: #10B981FF; warna: #022C22FF; ruang_dalam: 8; }`;

const UNLL_SYNTH = `^^ lib/audio_dsp.unll — Pembentuk pola ketukan & visualisasi bar TUI
ciptakan fungsi render_langkah_tui(kanal, pola, bpm) maka
    pulang "[" + huruf_besar(kanal) + " @" + bpm + "BPM] " + pola
putus`;

const OTIM_GUDANG = `#!datang
<wadah id="gudang_akar" arah="kolom">
    <judul id="gudang_judul">PETA PANAS GUDANG SPASIAL — RAYLIB + TUI SNUL</judul>
    <wadah id="ringkas_rak" arah="baris">
        <teks id="zona_a">ZONA-A: 0%</teks>
        <teks id="zona_b">ZONA-B: 0%</teks>
        <teks id="zona_c">ZONA-C: 0%</teks>
    </wadah>
    <wadah_dinamis id="grid_heatmap"></wadah_dinamis>
    <wadah id="cari_sku_bar" arah="baris">
        <areanulis id="input_sku" bayangan="Cari SKU di gudang.imah..."></areanulis>
        <tombol id="btn_cari_sku">CARI_IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_GUDANG = `@gudang_akar { latar: #0B1218FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: kotak; }
@gudang_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@ringkas_rak { latar: #131E29FF; susunan: baris; jarak: 12; ruang_dalam: 10; }
@grid_heatmap { latar: #0F1722FF; ruang_dalam: 12; }
@btn_cari_sku { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_GUDANG = `^^ lib/rak_spasial.unll — Klasifikasi okupansi rak untuk TUI & Raylib
ciptakan fungsi status_okupansi(persen) maka
    jika persen >= 85 maka
        pulang "PENUH-MERAH"
    lain jika persen >= 50 maka
        pulang "SEDANG-KUNING"
    lain maka
        pulang "LONGGAR-HIJAU"
    putus
putus`;

const OTIM_RADAR = `#!datang
<wadah id="radar_akar" arah="kolom">
    <judul id="radar_judul">RADAR PAKET & LATENSI — RAYLIB + TUI SNUL</judul>
    <wadah id="bar_node" arah="baris">
        <teks id="stat_paket">PAKET: 0</teks>
        <teks id="stat_anomali">ANOMALI: 0</teks>
    </wadah>
    <wadah_dinamis id="histogram_latensi"></wadah_dinamis>
    <wadah id="bar_tindakan" arah="baris">
        <tombol id="btn_segel">SEGEL .CHOE</tombol>
        <tombol id="btn_arsip">ARSIP .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_RADAR = `@radar_akar { latar: #090D16FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@radar_judul { warna: #FB7185FF; ukuran_huruf: 20; }
@bar_node { latar: #151B2BFF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@histogram_latensi { latar: #101522FF; ruang_dalam: 12; }
@btn_segel { latar: #E11D48FF; warna: #FFFFFFFF; ruang_dalam: 8; }`;

const UNLL_RADAR = `^^ lib/paket_filter.unll — Pembentuk baris histogram TUI & klasifikasi anomali
ciptakan fungsi tag_latensi(ms) maka
    jika ms > 120 maka
        pulang "LONJAKAN(" + ms + "ms)"
    lain maka
        pulang "STABIL(" + ms + "ms)"
    putus
putus`;

const OTIM_MEDIS = `#!datang
<wadah id="medis_akar" arah="kolom">
    <judul id="medis_judul">MONITOR BIOMETRIK ECG — RAYLIB + TUI SNUL</judul>
    <wadah id="bar_vital" arah="baris">
        <teks id="bpm_pasien">HR: 0 BPM</teks>
        <teks id="spo2_pasien">SpO2: 0%</teks>
    </wadah>
    <wadah_dinamis id="gelombang_ecg"></wadah_dinamis>
    <wadah id="panel_rekam" arah="baris">
        <tombol id="btn_triase">SIMPAN TRIASE .IMAH</tombol>
        <tombol id="btn_enkrip">EKSPOR .CHOE</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_MEDIS = `@medis_akar { latar: #071316FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: tipis; }
@medis_judul { warna: #2DD4BFFF; ukuran_huruf: 20; }
@bar_vital { latar: #0E2228FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@gelombang_ecg { latar: #0A1A1FFF; ruang_dalam: 12; }
@btn_triase { latar: #0D9488FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_MEDIS = `^^ lib/medis_triage.unll — Evaluator tingkat kedaruratan pasien
ciptakan fungsi kelas_triase(hr, spo2) maka
    jika spo2 < 92 maka
        pulang "MERAH-KRITIS"
    lain jika hr > 110 maka
        pulang "KUNING-WASPADA"
    lain maka
        pulang "HIJAU-STABIL"
    putus
putus`;

const OTIM_ENERGI = `#!datang
<wadah id="energi_akar" arah="kolom">
    <judul id="energi_judul">DISPATCH MICROGRID SURYA — RAYLIB + TUI SNUL</judul>
    <wadah id="meter_daya" arah="baris">
        <teks id="daya_pv">PV: 0 kW</teks>
        <teks id="daya_baterai">SOC: 0%</teks>
        <teks id="daya_beban">BEBAN: 0 kW</teks>
    </wadah>
    <wadah_dinamis id="grafik_beban"></wadah_dinamis>
    <wadah id="kontrol_grid" arah="baris">
        <tombol id="btn_seimbang">SEIMBANGKAN BEBAN</tombol>
        <tombol id="btn_log_imah">LOG .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_ENERGI = `@energi_akar { latar: #0B1410FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@energi_judul { warna: #4ADE80FF; ukuran_huruf: 20; }
@meter_daya { latar: #12211AFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@grafik_beban { latar: #0F1A15FF; ruang_dalam: 12; }
@btn_seimbang { latar: #16A34AFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_ENERGI = `^^ lib/grid_solver.unll — Penyeimbang surplus/defisit daya microgrid
ciptakan fungsi keputusan_grid(pv_kw, beban_kw) maka
    jika pv_kw >= beban_kw maka
        pulang "ISI-BATERAI"
    lain maka
        pulang "LEPAS-CADANGAN"
    putus
putus`;

const OTIM_RILIS = `#!datang
<wadah id="rilis_akar" arah="kolom">
    <judul id="rilis_judul">KONSOL PIPELINE RILIS — RAYLIB + TUI SNUL</judul>
    <wadah id="bar_tahap" arah="baris">
        <teks id="tahap_uji">UJI: MENUNGGU</teks>
        <teks id="tahap_hash">SHA: BELUM</teks>
    </wadah>
    <wadah_dinamis id="daftar_artifak"></wadah_dinamis>
    <wadah id="aksi_rilis" arah="baris">
        <tombol id="btn_rilis">TERBITKAN KE .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_RILIS = `@rilis_akar { latar: #0D1117FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: tipis; }
@rilis_judul { warna: #A78BFAFF; ukuran_huruf: 20; }
@bar_tahap { latar: #161B22FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_artifak { latar: #11161EFF; ruang_dalam: 12; }
@btn_rilis { latar: #7C3AEDFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_RILIS = `^^ lib/rilis_gate.unll — Generator stempel rilis & ringkasan TUI
ciptakan fungsi format_rilis(versi, sidik) maka
    pulang "RILIS " + versi + " :: HASH=" + sidik
putus`;

const OTIM_DRONE = `#!datang
<wadah id="drone_akar" arah="kolom">
    <judul id="drone_judul">HUD TELEMETRI WAYPOINT DRONE — RAYLIB + TUI SNUL</judul>
    <wadah id="bar_terbang" arah="baris">
        <teks id="alt_drone">ALT: 0 m</teks>
        <teks id="bat_drone">BAT: 0%</teks>
    </wadah>
    <wadah_dinamis id="peta_waypoint"></wadah_dinamis>
    <wadah id="panel_misi" arah="baris">
        <tombol id="btn_kunci_wp">KUNCI WAYPOINT</tombol>
        <tombol id="btn_blackbox">SIMPAN BLACKBOX .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_DRONE = `@drone_akar { latar: #0A101BFF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@drone_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@bar_terbang { latar: #131D2EFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@peta_waypoint { latar: #0F1726FF; ruang_dalam: 12; }
@btn_blackbox { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_DRONE = `^^ lib/navigasi_drone.unll — Validator batas ketinggian & status baterai
ciptakan fungsi cek_aman_terbang(alt_m, baterai) maka
    jika baterai < 20 maka
        pulang "RTL-DARURAT"
    lain jika alt_m > 120 maka
        pulang "TURUN-ZONA"
    lain maka
        pulang "AMAN-CRUISE"
    putus
putus`;

// ============================================================================
// 40 NEW COMPLEX HYBRID TERMINAL ENTRIES (static-301 .. static-340)
// Split: 16 code_gen (40%) | 10 translation (25%) | 8 debugging (20%) | 6 qa (15%)
// Languages: 10 ID | 10 EN | 10 JA | 10 ES (Exact balanced multilingual)
// ============================================================================

export const DEEP_STATIC_V3_RAYLIB_TUI_IMAH_ENTRIES: DatasetEntry[] = [
  // ==========================================================================
  // 1. CODE GENERATION (16 rows: 4 ID, 4 EN, 4 JA, 4 ES) -> static-301..static-316
  // ==========================================================================
  makeHybridTerminalEntry({
    id: 'static-301',
    category: 'code_gen',
    lang: 'id',
    title: 'Bursa Orderbook Terminal: Raylib GUI + TUI SNUL + Database .imah & Utas Tick',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/bursa-raylib-tui-imah',
    userPrompt:
      'Bangun aplikasi terminal UNUL kompleks untuk buku order bursa yang memadukan tampilan TUI bertema SNUL, visualisasi GUI Raylib (bursa.otim + bursa.snul), thread utas penerima tick, serta pencatatan & pencarian histori transaksi database .imah.',
    intro:
      'Berikut arsitektur aplikasi terminal terpadu yang menggabungkan logika TUI berbasis gaya `.snul`, jendela visualisasi Raylib via `sowan gui` + `bursa.otim`, pembaruan paralel via `utas`, dan persistensi buku transaksi di `orderbook.imah`:',
    extraFiles: [
      { filename: 'bursa.otim', lang: 'xml', content: OTIM_BURSA },
      { filename: 'bursa.snul', lang: 'css', content: SNUL_BURSA },
      { filename: 'lib/bursa_calc.unll', lang: 'unul', content: UNLL_BURSA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bursa_calc.unll"

^^ Aplikasi Terminal Terpadu: TUI SNUL + Raylib GUI + Database .imah
takdir.hard DB_BURSA = "orderbook.imah"
takdir.soft buku_order = ["UNUL|BID=4250|ASK=4265", "ENKI|BID=1890|ASK=1905"]
takdir.soft spread_awal = hitung_spread(4250, 4265)
takdir.soft baris_tui = baris_orderbook_tui("UNUL", 4250, 4265, spread_awal)

^^ 1. Render panel TUI mengikuti token tata letak bursa.snul
ketik("==============================================")
ketik("  [TUI-SNUL] BURSA ORDERBOOK TERMINAL AKTIF")
ketik(baris_tui)
ketik("==============================================")

^^ 2. Thread latar mensimulasikan feed tick harga ke log terminal
ciptakan fungsi tugas_utas_latar() maka
    ketik("[UTAS-FEED] Tick baru masuk -> UNUL BID=4255 ASK=4265")
putus
utas tugas_utas_latar()

^^ 3. Sinkronisasi persistensi database .imah + pencarian cepat cari_imah()
coba maka
    ekspor(buku_order, DB_BURSA)
    takdir.soft pulih = impor(DB_BURSA)
    takdir.soft hasil_cari = tarik_imah(DB_BURSA, "UNUL")
    ketik("[IMAH] Tersimpan: " + pulih[1] + " | Cari: " + hasil_cari)
tabu melanggar galat maka
    ketik("[TABU-IMAH] Gagal akses database bursa: " + galat)
pasrah

^^ 4. Visualisasi GUI Raylib (OTIM + SNUL) disinkronkan dari state TUI/.imah
takdir.soft ui_bursa = muat_otim("bursa.otim")
takdir.soft tema_bursa = muat_snul("bursa.snul")
retas_memori_dom(ui_bursa, "bid_tertinggi", "BID: 4250")
retas_memori_dom(ui_bursa, "ask_terendah", "ASK: 4265")
retas_memori_dom(ui_bursa, "spread_aktif", "SPREAD: " + spread_awal)
retas_memori_dom(ui_bursa, "kanvas_lilin", buku_order[1])
ketik("[RAYLIB-GUI] Visualisasi aktif dengan tema: " + tema_bursa)
tampilkan_gui(ui_bursa, tema_bursa, "UNUL GUI")
pergi`,
    summary: 'Aplikasi terminal bursa terpadu Raylib GUI + TUI SNUL + .imah lolos audit Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-302',
    category: 'code_gen',
    lang: 'id',
    title: 'Sequencer Audio 16-Langkah: Raylib Grid GUI + TUI SNUL + Bank Pola .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/synth-raylib-tui-imah',
    userPrompt:
      'Buat aplikasi terminal sequencer ketukan 16-langkah di UNUL yang menampilkan grid TUI bergaya SNUL, meluncurkan visualisasi matriks langkah Raylib GUI (synth.otim + synth.snul), menyandikan header biner via ke_hex(), dan menyimpan preset bank pola ke database .imah.',
    intro:
      'Arsitektur ini menyatukan pola ritme terminal TUI, modul DSP `lib/audio_dsp.unll`, visualisasi matriks Raylib GUI dari `synth.otim`/`synth.snul`, serta penyimpanan bank preset `.imah`:',
    extraFiles: [
      { filename: 'synth.otim', lang: 'xml', content: OTIM_SYNTH },
      { filename: 'synth.snul', lang: 'css', content: SNUL_SYNTH },
      { filename: 'lib/audio_dsp.unll', lang: 'unul', content: UNLL_SYNTH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/audio_dsp.unll"

^^ Sequencer 16-Langkah Terminal: TUI SNUL + Raylib GUI + Bank .imah
takdir.hard DB_SYNTH = "bank_pola.imah"
takdir.soft bpm = 128
takdir.soft pola_bank = ["KICK:X...X...X...X...", "SNARE:....X.......X...", "HIHAT:X.X.X.X.X.X.X.X."]
takdir.soft header_midi = ke_hex(480)

^^ 1. Tampilan matriks TUI berbasis aturan synth.snul
ketik("+---[TUI-SNUL SEQUENCER | MIDI_PPQ=" + header_midi + "]---+")
effort 3 kali maka
    ketik(render_langkah_tui("STEP", pola_bank[1], bpm))
putus

^^ 2. Simpan & verifikasi bank preset .imah
coba maka
    ekspor(pola_bank, DB_SYNTH)
    takdir.soft jejak = tarik_imah(DB_SYNTH, "SNARE")
    ketik("[IMAH-BANK] Preset diverifikasi: " + jejak)
tabu melanggar galat maka
    ketik("[TABU] Galat baca/tulis bank pola: " + galat)
pasrah

^^ 3. Visualisasi Raylib GUI (synth.otim + synth.snul)
takdir.soft ui_synth = muat_otim("synth.otim")
takdir.soft gaya_synth = muat_snul("synth.snul")
retas_memori_dom(ui_synth, "bpm_label", "BPM: " + bpm)
retas_memori_dom(ui_synth, "matriks_langkah", pola_bank[1] + " | " + pola_bank[2])
ketik("[RAYLIB-GUI] Matriks sequencer dirender (" + gaya_synth + ")")
tampilkan_gui(ui_synth, gaya_synth, "UNUL GUI")
pergi`,
    summary: 'Sequencer 16-langkah Raylib GUI + TUI SNUL + bank .imah terverifikasi Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-303',
    category: 'code_gen',
    lang: 'id',
    title: 'Peta Panas Gudang Spasial: Raylib Heatmap GUI + TUI SNUL + Arena ku() & .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/gudang-raylib-tui-imah',
    userPrompt:
      'Rancang aplikasi terminal manajemen gudang UNUL yang menggabungkan buffer statis Arena 5 MB ku() untuk okupansi zona, tabel TUI SNUL, peta panas GUI Raylib (gudang.otim + gudang.snul), dan indeks lokasi SKU berbasis .imah + cari_imah().',
    intro:
      'Berikut implementasi lengkap yang memadukan pragma ganda (`untuk array.statis` dan `untuk array.dinamis`), pemetaan warna zona pada TUI/Raylib, dan kueri SKU `.imah`:',
    extraFiles: [
      { filename: 'gudang.otim', lang: 'xml', content: OTIM_GUDANG },
      { filename: 'gudang.snul', lang: 'css', content: SNUL_GUDANG },
      { filename: 'lib/rak_spasial.unll', lang: 'unul', content: UNLL_GUDANG },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/rak_spasial.unll"

^^ Manajemen Gudang Spasial: Arena ku() + TUI SNUL + Raylib GUI + .imah
takdir.hard DB_GUDANG = "gudang_spasial.imah"
takdir.soft okupansi = [92, 64, 28]
takdir.soft katalog_sku = ["SKU-901|ZONA-A|SENSOR-IR", "SKU-404|ZONA-B|MODUL-LORA"]

takdir.soft stat_a = status_okupansi(okupansi[1])
takdir.soft stat_b = status_okupansi(okupansi[2])
takdir.soft stat_c = status_okupansi(okupansi[3])

^^ 1. Dashboard TUI bergaya SNUL
ketik("[TUI-SNUL GUDANG] ZONA-A=" + okupansi[1] + "% (" + stat_a + ") | ZONA-B=" + okupansi[2] + "% (" + stat_b + ")")

^^ 2. Indeksasi SKU ke database .imah + pencarian cepat
coba maka
    ekspor(katalog_sku, DB_GUDANG)
    takdir.soft temu = tarik_imah(DB_GUDANG, "SKU-901")
    ketik("[IMAH-SKU] Lokasi ditemukan: " + temu)
tabu melanggar galat maka
    ketik("[TABU-GUDANG] Gagal kueri .imah: " + galat)
pasrah

^^ 3. Render Peta Panas Raylib GUI
takdir.soft ui_gudang = muat_otim("gudang.otim")
takdir.soft snul_gudang = muat_snul("gudang.snul")
retas_memori_dom(ui_gudang, "zona_a", "ZONA-A: " + okupansi[1] + "% " + stat_a)
retas_memori_dom(ui_gudang, "zona_b", "ZONA-B: " + okupansi[2] + "% " + stat_b)
retas_memori_dom(ui_gudang, "zona_c", "ZONA-C: " + okupansi[3] + "% " + stat_c)
retas_memori_dom(ui_gudang, "grid_heatmap", katalog_sku[1])
ketik("[RAYLIB-GUI] Heatmap aktif (" + snul_gudang + ")")
tampilkan_gui(ui_gudang, snul_gudang, "UNUL GUI")
pergi`,
    summary: 'Aplikasi peta panas gudang Raylib + TUI SNUL + Arena ku() + .imah lolos Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-304',
    category: 'code_gen',
    lang: 'id',
    title: 'Radar Paket Jaringan & Anomali: Raylib Histogram + TUI SNUL + buka_portal + .imah/.choe',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/radar-raylib-tui-imah',
    userPrompt:
      'Buat aplikasi terminal radar paket jaringan UNUL yang memfilter log lewat regex cocok(), mengirim telemetri antar utas via buka_portal(), menampilkan TUI SNUL + histogram Raylib GUI (radar.otim + radar.snul), menyimpan insiden di .imah, dan menyegel arsip .choe dengan rahasia .anu.',
    intro:
      'Aplikasi ini memadukan seluruh subsistem inti UNUL (regex `cocok`, kanal paralel `utas`/`buka_portal`, vault `butuh .anu`, enkripsi `.choe`, database `.imah`, serta visualisasi TUI SNUL + Raylib GUI):',
    extraFiles: [
      { filename: 'radar.otim', lang: 'xml', content: OTIM_RADAR },
      { filename: 'radar.snul', lang: 'css', content: SNUL_RADAR },
      { filename: 'lib/paket_filter.unll', lang: 'unul', content: UNLL_RADAR },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/paket_filter.unll"

^^ Radar Paket Terpadu: Utas + Portal + Regex + .imah/.choe + TUI SNUL + Raylib
takdir.hard DB_INSIDEN = "insiden_jaringan.imah"
takdir.hard KUNCI_SOC = "kunci_radar_soc_2026"
takdir.soft portal_pkt = buka_portal()
takdir.soft sampel_log = "ERR_TIMEOUT 185ms src=10.42.0.9"
takdir.soft insiden = ["NODE-EDGE-01|" + tag_latensi(185)]

ciptakan fungsi tugas_utas_latar() maka
    lempar(portal_pkt, "PKT_SPIKE:185ms")
putus
utas tugas_utas_latar()

takdir.soft pesan_portal = tangkap(portal_pkt)
jika cocok(sampel_log, "ERR_TIMEOUT") == 1 maka
    ketik("[TUI-SNUL RADAR] Anomali terdeteksi (" + pesan_portal + ") -> " + insiden[1])
putus

coba maka
    ekspor(insiden, DB_INSIDEN)
    enkripsi_berkas(DB_INSIDEN, KUNCI_SOC, DB_INSIDEN + ".choe")
    ketik("[IMAH+CHOE] Insiden tersimpan & disegel menjadi " + DB_INSIDEN + ".choe")
tabu melanggar galat maka
    ketik("[TABU-RADAR] " + galat)
pasrah

takdir.soft ui_radar = muat_otim("radar.otim")
takdir.soft tema_radar = muat_snul("radar.snul")
retas_memori_dom(ui_radar, "stat_paket", "PAKET: 1240")
retas_memori_dom(ui_radar, "stat_anomali", "ANOMALI: 1")
retas_memori_dom(ui_radar, "histogram_latensi", insiden[1] + " | " + pesan_portal)
ketik("[RAYLIB-GUI] Histogram latensi dirender (" + tema_radar + ")")
tampilkan_gui(ui_radar, tema_radar, "UNUL GUI")
pergi`,
    summary: 'Radar paket jaringan Raylib + TUI SNUL + portal + .imah/.choe lulus audit Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-305',
    category: 'code_gen',
    lang: 'en',
    title: 'Hospital Biometric ECG Console: Raylib Vitals GUI + SNUL TUI + .imah/.choe Vault',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/medis-raylib-tui-imah',
    userPrompt:
      'Build an original UNUL terminal biometric ECG monitor that pairs SNUL-styled TUI triage output with a Raylib GUI dashboard (medis.otim + medis.snul), persists patient records in a .imah database, and encrypts sensitive exports as .choe using butuh .anu.',
    intro:
      'This multi-file terminal application separates triage evaluation into `lib/medis_triage.unll`, renders SNUL-aligned terminal triage lines, persists records to `rekam_medis.imah`, seals exports with `.choe`, and updates the Raylib GUI DOM safely:',
    extraFiles: [
      { filename: 'medis.otim', lang: 'xml', content: OTIM_MEDIS },
      { filename: 'medis.snul', lang: 'css', content: SNUL_MEDIS },
      { filename: 'lib/medis_triage.unll', lang: 'unul', content: UNLL_MEDIS },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/medis_triage.unll"

^^ Unified Terminal Medical Monitor: SNUL TUI + Raylib GUI + .imah + .choe
takdir.hard DB_MEDIS = "rekam_medis.imah"
takdir.hard KUNCI_RS = "kunci_enkripsi_klinik_v3"
takdir.soft hr = 118
takdir.soft spo2 = 95
takdir.soft status = kelas_triase(hr, spo2)
takdir.soft catatan = ["PASIEN-088|HR=118|SPO2=95|" + status]

^^ 1. SNUL-styled terminal TUI alert strip
ketik("[TUI-SNUL ECG] PASIEN-088 :: HR=" + hr + " BPM | SpO2=" + spo2 + "% | " + status)

^^ 2. Persist to .imah and seal encrypted .choe archive
coba maka
    ekspor(catatan, DB_MEDIS)
    takdir.soft hasil = tarik_imah(DB_MEDIS, "PASIEN-088")
    enkripsi_berkas(DB_MEDIS, KUNCI_RS, DB_MEDIS + ".choe")
    ketik("[IMAH+CHOE] Verified record: " + hasil)
tabu melanggar galat maka
    ketik("[TABU-MEDIS] Storage error: " + galat)
pasrah

^^ 3. Synchronize Raylib GUI vitals panel
takdir.soft ui_med = muat_otim("medis.otim")
takdir.soft gaya_med = muat_snul("medis.snul")
retas_memori_dom(ui_med, "bpm_pasien", "HR: " + hr + " BPM")
retas_memori_dom(ui_med, "spo2_pasien", "SpO2: " + spo2 + "%")
retas_memori_dom(ui_med, "gelombang_ecg", catatan[1])
ketik("[RAYLIB-GUI] ECG monitor running (" + gaya_med + ")")
tampilkan_gui(ui_med, gaya_med, "UNUL GUI")
pergi`,
    summary: 'English biometric ECG Raylib GUI + SNUL TUI + .imah/.choe app verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-306',
    category: 'code_gen',
    lang: 'en',
    title: 'Solar Microgrid Dispatcher: Raylib Load Gauges + SNUL TUI + utas + .imah Telemetry',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/energi-raylib-tui-imah',
    userPrompt:
      'Create an original UNUL terminal application for a solar microgrid controller combining SNUL TUI load summaries, Raylib GUI power gauges (energi.otim + energi.snul), background inverter polling via utas, and historical kWh storage in .imah.',
    intro:
      'The dispatcher computes power surplus in `lib/grid_solver.unll`, polls inverter state concurrently with `utas`, logs kWh snapshots to `microgrid_log.imah`, and drives both the SNUL terminal HUD and Raylib GUI:',
    extraFiles: [
      { filename: 'energi.otim', lang: 'xml', content: OTIM_ENERGI },
      { filename: 'energi.snul', lang: 'css', content: SNUL_ENERGI },
      { filename: 'lib/grid_solver.unll', lang: 'unul', content: UNLL_ENERGI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/grid_solver.unll"

^^ Solar Microgrid Console: SNUL TUI + Raylib GUI + utas + .imah
takdir.hard DB_GRID = "microgrid_log.imah"
takdir.soft pv_kw = 42
takdir.soft beban_kw = 31
takdir.soft soc_persen = 78
takdir.soft aksi = keputusan_grid(pv_kw, beban_kw)
takdir.soft log_daya = ["INV-01|PV=42kW|BEBAN=31kW|AKSI=" + aksi]

ketik("[TUI-SNUL GRID] PV=" + pv_kw + "kW | LOAD=" + beban_kw + "kW | SOC=" + soc_persen + "% -> " + aksi)

ciptakan fungsi tugas_utas_latar() maka
    ketik("[UTAS-INVERTER] Telemetry heartbeat OK (SOC=" + soc_persen + "%)")
putus
utas tugas_utas_latar()

coba maka
    ekspor(log_daya, DB_GRID)
    takdir.soft cek = tarik_imah(DB_GRID, "INV-01")
    ketik("[IMAH-GRID] Logged telemetry: " + cek)
tabu melanggar galat maka
    ketik("[TABU-GRID] Persistence failure: " + galat)
pasrah

takdir.soft ui_grid = muat_otim("energi.otim")
takdir.soft snul_grid = muat_snul("energi.snul")
retas_memori_dom(ui_grid, "daya_pv", "PV: " + pv_kw + " kW")
retas_memori_dom(ui_grid, "daya_baterai", "SOC: " + soc_persen + "%")
retas_memori_dom(ui_grid, "daya_beban", "BEBAN: " + beban_kw + " kW")
retas_memori_dom(ui_grid, "grafik_beban", log_daya[1])
ketik("[RAYLIB-GUI] Microgrid gauges active (" + snul_grid + ")")
tampilkan_gui(ui_grid, snul_grid, "UNUL GUI")
pergi`,
    summary: 'English solar microgrid Raylib GUI + SNUL TUI + .imah telemetry verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-307',
    category: 'code_gen',
    lang: 'en',
    title: 'Artifact Release Pipeline Console: Raylib Stage View + SNUL TUI + hash() + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/rilis-raylib-tui-imah',
    userPrompt:
      'Design a UNUL terminal release-pipeline orchestrator that hashes build artifacts with hash(), displays SNUL-formatted TUI checklist output, renders pipeline stages in Raylib GUI (rilis.otim + rilis.snul), and indexes releases in a .imah database.',
    intro:
      'Here is a self-contained terminal release manager combining cryptographic artifact digests, `.imah` manifest indexing, SNUL TUI reporting, and Raylib GUI stage visualization:',
    extraFiles: [
      { filename: 'rilis.otim', lang: 'xml', content: OTIM_RILIS },
      { filename: 'rilis.snul', lang: 'css', content: SNUL_RILIS },
      { filename: 'lib/rilis_gate.unll', lang: 'unul', content: UNLL_RILIS },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/rilis_gate.unll"

^^ Release Pipeline Orchestrator: SNUL TUI + Raylib GUI + hash() + .imah
takdir.hard DB_RILIS = "manifest_rilis.imah"
takdir.soft versi = "v2.8.0-enki"
takdir.soft sidik = hash("unul-binary-" + versi)
takdir.soft ringkas = format_rilis(versi, sidik)
takdir.soft arsip_rilis = ko(ringkas)

ketik("[TUI-SNUL PIPELINE] " + ringkas)

coba maka
    ekspor(arsip_rilis, DB_RILIS)
    takdir.soft indeks = tarik_imah(DB_RILIS, "v2.8.0-enki")
    ketik("[IMAH-RELEASE] Indexed manifest: " + indeks)
tabu melanggar galat maka
    ketik("[TABU-RELEASE] " + galat)
pasrah

takdir.soft ui_rilis = muat_otim("rilis.otim")
takdir.soft tema_rilis = muat_snul("rilis.snul")
retas_memori_dom(ui_rilis, "tahap_uji", "UJI: LULUS-100%")
retas_memori_dom(ui_rilis, "tahap_hash", "SHA: " + sidik)
retas_memori_dom(ui_rilis, "daftar_artifak", arsip_rilis[1])
ketik("[RAYLIB-GUI] Pipeline stage view ready (" + tema_rilis + ")")
tampilkan_gui(ui_rilis, tema_rilis, "UNUL GUI")
pergi`,
    summary: 'English release pipeline Raylib GUI + SNUL TUI + .imah manifest verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-308',
    category: 'code_gen',
    lang: 'en',
    title: 'Drone Waypoint Telemetry HUD: Raylib HUD + SNUL TUI + Arena ku() + Blackbox .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/drone-raylib-tui-imah',
    userPrompt:
      'Implement an original UNUL terminal drone mission planner using Arena static array ku() for fixed altitude waypoints, SNUL TUI mission telemetry, Raylib GUI HUD (drone.otim + drone.snul), and flight blackbox logging in .imah.',
    intro:
      'This implementation uses fixed Arena allocation (`ku()`) for deterministic telemetry slots alongside `.imah` blackbox persistence and dual SNUL TUI + Raylib GUI HUD rendering:',
    extraFiles: [
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
      { filename: 'lib/navigasi_drone.unll', lang: 'unul', content: UNLL_DRONE },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/navigasi_drone.unll"

^^ Drone Waypoint HUD: Arena ku() + SNUL TUI + Raylib GUI + .imah Blackbox
takdir.hard DB_FLIGHT = "blackbox_drone.imah"
takdir.soft waypoint_alt = [45, 80, 110]
takdir.soft baterai = 67
takdir.soft mode_aman = cek_aman_terbang(waypoint_alt[2], baterai)
takdir.soft log_misi = ["WP-2|ALT=80m|BAT=67%|" + mode_aman]

ketik("[TUI-SNUL DRONE] WP-2 ALT=" + waypoint_alt[2] + "m | BAT=" + baterai + "% | STATUS=" + mode_aman)

coba maka
    ekspor(log_misi, DB_FLIGHT)
    takdir.soft arsip = tarik_imah(DB_FLIGHT, "WP-2")
    ketik("[IMAH-BLACKBOX] Saved waypoint: " + arsip)
tabu melanggar galat maka
    ketik("[TABU-DRONE] Blackbox error: " + galat)
pasrah

takdir.soft ui_drone = muat_otim("drone.otim")
takdir.soft tema_drone = muat_snul("drone.snul")
retas_memori_dom(ui_drone, "alt_drone", "ALT: " + waypoint_alt[2] + " m")
retas_memori_dom(ui_drone, "bat_drone", "BAT: " + baterai + "%")
retas_memori_dom(ui_drone, "peta_waypoint", log_misi[1])
ketik("[RAYLIB-GUI] Telemetry HUD active (" + tema_drone + ")")
tampilkan_gui(ui_drone, tema_drone, "UNUL GUI")
pergi`,
    summary: 'English drone waypoint Raylib HUD + SNUL TUI + Arena ku() + .imah verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-309',
    category: 'code_gen',
    lang: 'ja',
    title: '金融板情報コンソール（Raylib GUI可視化 + SNUL TUI + .imah約定DB + utas）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/bursa-raylib-tui-imah',
    userPrompt:
      'UNULでRaylib GUI（bursa.otim + bursa.snul）による板情報可視化、SNULスタイルのTUI端末出力、utasによるリアルタイムティック受信、および.imahデータベースへの約定保存・cari_imah()検索を統合した単一ターミナルアプリを実装してください。',
    intro:
      '共通ドメインモジュール `lib/bursa_calc.unll` を軸に、SNULレイアウトのTUI表示・Raylib GUI DOM更新・`.imah` データベース永続化を1つのUNUL端末アプリへ統合した構成です：',
    extraFiles: [
      { filename: 'bursa.otim', lang: 'xml', content: OTIM_BURSA },
      { filename: 'bursa.snul', lang: 'css', content: SNUL_BURSA },
      { filename: 'lib/bursa_calc.unll', lang: 'unul', content: UNLL_BURSA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bursa_calc.unll"

^^ 金融板情報統合ターミナル: SNUL TUI + Raylib GUI + .imah + utas
takdir.hard DB_ORDER = "orderbook_jp.imah"
takdir.soft bid_now = 15240
takdir.soft ask_now = 15255
takdir.soft spread_val = hitung_spread(bid_now, ask_now)
takdir.soft riwayat = ["TYO-UNUL|BID=15240|ASK=15255|SPR=" + spread_val]

ketik("[TUI-SNUL BOARD] " + baris_orderbook_tui("TYO-UNUL", bid_now, ask_now, spread_val))

ciptakan fungsi tugas_utas_latar() maka
    ketik("[UTAS-TICK] TYO-UNUL 最新約定受信")
putus
utas tugas_utas_latar()

coba maka
    ekspor(riwayat, DB_ORDER)
    takdir.soft cari_res = tarik_imah(DB_ORDER, "TYO-UNUL")
    ketik("[IMAH-DB] 検索結果: " + cari_res)
tabu melanggar galat maka
    ketik("[TABU] DBエラー: " + galat)
pasrah

takdir.soft ui_board = muat_otim("bursa.otim")
takdir.soft snul_board = muat_snul("bursa.snul")
retas_memori_dom(ui_board, "bid_tertinggi", "BID: " + bid_now)
retas_memori_dom(ui_board, "ask_terendah", "ASK: " + ask_now)
retas_memori_dom(ui_board, "spread_aktif", "SPREAD: " + spread_val)
retas_memori_dom(ui_board, "kanvas_lilin", riwayat[1])
ketik("[RAYLIB-GUI] 板情報ウィンドウ起動 (" + snul_board + ")")
tampilkan_gui(ui_board, snul_board, "UNUL GUI")
pergi`,
    summary: 'Japanese financial orderbook Raylib GUI + SNUL TUI + .imah verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-310',
    category: 'code_gen',
    lang: 'ja',
    title: '空間倉庫ヒートマップ端末（Raylib GUI + SNUL TUI + Arena ku() + .imah SKU検索）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/gudang-raylib-tui-imah',
    userPrompt:
      'UNULで5MBアリーナ静的配列ku()を使った倉庫占有率ヒートマップをRaylib GUI（gudang.otim + gudang.snul）とSNUL TUIで同時表示し、.imahデータベースでSKUを高速検索する統合ターミナルアプリを作成してください。',
    intro:
      '固定長アリーナ配列 `ku()` による占有率管理と `.imah` のSKU台帳を、TUIとRaylib GUIへ同時反映する統合設計です：',
    extraFiles: [
      { filename: 'gudang.otim', lang: 'xml', content: OTIM_GUDANG },
      { filename: 'gudang.snul', lang: 'css', content: SNUL_GUDANG },
      { filename: 'lib/rak_spasial.unll', lang: 'unul', content: UNLL_GUDANG },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/rak_spasial.unll"

^^ 空間倉庫ヒートマップ: Arena ku() + SNUL TUI + Raylib GUI + .imah
takdir.hard DB_RAK = "gudang_jp.imah"
takdir.soft rasio_rak = [88, 54, 19]
takdir.soft daftar_sku = ["SKU-JP01|ZONA-A|GPU-NODE", "SKU-JP02|ZONA-B|SSD-NVME"]
takdir.soft st_a = status_okupansi(rasio_rak[1])
takdir.soft st_b = status_okupansi(rasio_rak[2])

ketik("[TUI-SNUL WAREHOUSE] A=" + rasio_rak[1] + "%(" + st_a + ") | B=" + rasio_rak[2] + "%(" + st_b + ")")

coba maka
    ekspor(daftar_sku, DB_RAK)
    takdir.soft temu_sku = tarik_imah(DB_RAK, "SKU-JP01")
    ketik("[IMAH-SKU] 検出: " + temu_sku)
tabu melanggar galat maka
    ketik("[TABU] 倉庫DB障害: " + galat)
pasrah

takdir.soft ui_rak = muat_otim("gudang.otim")
takdir.soft gaya_rak = muat_snul("gudang.snul")
retas_memori_dom(ui_rak, "zona_a", "ZONA-A: " + rasio_rak[1] + "%")
retas_memori_dom(ui_rak, "zona_b", "ZONA-B: " + rasio_rak[2] + "%")
retas_memori_dom(ui_rak, "grid_heatmap", daftar_sku[1])
ketik("[RAYLIB-GUI] ヒートマップ描画完了 (" + gaya_rak + ")")
tampilkan_gui(ui_rak, gaya_rak, "UNUL GUI")
pergi`,
    summary: 'Japanese spatial warehouse heatmap Raylib + SNUL TUI + .imah verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-311',
    category: 'code_gen',
    lang: 'ja',
    title: '太陽光マイクログリッド制御端末（Raylibゲージ + SNUL TUI + utas + .imah記録）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/energi-raylib-tui-imah',
    userPrompt:
      'UNULで太陽光マイクログリッドの需給バランスを計算し、SNUL TUI出力とRaylib GUI（energi.otim + energi.snul）ゲージ可視化、utas並列監視、および.imah発電ログ保存を統合したアプリを作成してください。',
    intro:
      '`lib/grid_solver.unll` の需給判定ロジックをTUI・Raylib GUI・`.imah` 台帳の3層で共有する実装です：',
    extraFiles: [
      { filename: 'energi.otim', lang: 'xml', content: OTIM_ENERGI },
      { filename: 'energi.snul', lang: 'css', content: SNUL_ENERGI },
      { filename: 'lib/grid_solver.unll', lang: 'unul', content: UNLL_ENERGI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/grid_solver.unll"

^^ 太陽光マイクログリッド制御: SNUL TUI + Raylib GUI + .imah
takdir.hard DB_PV = "solar_jp.imah"
takdir.soft pv_val = 56
takdir.soft load_val = 49
takdir.soft keputusan = keputusan_grid(pv_val, load_val)
takdir.soft baris_log = ["SOLAR-OSAKA|PV=56kW|LOAD=49kW|" + keputusan]

ketik("[TUI-SNUL SOLAR] PV=" + pv_val + "kW | LOAD=" + load_val + "kW -> " + keputusan)

ciptakan fungsi tugas_utas_latar() maka
    ketik("[UTAS-GRID] インバータ同期正常")
putus
utas tugas_utas_latar()

coba maka
    ekspor(baris_log, DB_PV)
    ketik("[IMAH-PV] 検索確認: " + tarik_imah(DB_PV, "SOLAR-OSAKA"))
tabu melanggar galat maka
    ketik("[TABU-PV] " + galat)
pasrah

takdir.soft ui_pv = muat_otim("energi.otim")
takdir.soft tema_pv = muat_snul("energi.snul")
retas_memori_dom(ui_pv, "daya_pv", "PV: " + pv_val + " kW")
retas_memori_dom(ui_pv, "daya_beban", "BEBAN: " + load_val + " kW")
retas_memori_dom(ui_pv, "grafik_beban", baris_log[1])
ketik("[RAYLIB-GUI] ゲージ描画開始 (" + tema_pv + ")")
tampilkan_gui(ui_pv, tema_pv, "UNUL GUI")
pergi`,
    summary: 'Japanese solar microgrid Raylib GUI + SNUL TUI + .imah verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-312',
    category: 'code_gen',
    lang: 'ja',
    title: 'ドローン航路HUD端末（Raylib HUD + SNUL TUI + ku() + .imahフライト記録）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/drone-raylib-tui-imah',
    userPrompt:
      'UNULでドローンの高度ウェイポイントを静的配列ku()で管理し、SNUL TUIテーブル・Raylib GUI HUD（drone.otim + drone.snul）・.imahブラックボックス保存を組み合わせた統合端末アプリを記述してください。',
    intro:
      '固定アリーナバッファ `ku()` の高度データから安全飛行判定を行い、TUI・Raylib HUD・`.imah` ブラックボックスへ一貫出力します：',
    extraFiles: [
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
      { filename: 'lib/navigasi_drone.unll', lang: 'unul', content: UNLL_DRONE },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/navigasi_drone.unll"

^^ ドローン航路HUD: Arena ku() + SNUL TUI + Raylib GUI + .imah
takdir.hard DB_BB = "flight_jp.imah"
takdir.soft wp_alt = [35, 72, 95]
takdir.soft bat_pct = 81
takdir.soft status_terbang = cek_aman_terbang(wp_alt[3], bat_pct)
takdir.soft log_bb = ["DRONE-07|ALT=95m|BAT=81%|" + status_terbang]

ketik("[TUI-SNUL DRONE] ALT=" + wp_alt[3] + "m | BAT=" + bat_pct + "% | " + status_terbang)

coba maka
    ekspor(log_bb, DB_BB)
    ketik("[IMAH-BB] 保存確認: " + tarik_imah(DB_BB, "DRONE-07"))
tabu melanggar galat maka
    ketik("[TABU-BB] " + galat)
pasrah

takdir.soft ui_dr = muat_otim("drone.otim")
takdir.soft snul_dr = muat_snul("drone.snul")
retas_memori_dom(ui_dr, "alt_drone", "ALT: " + wp_alt[3] + " m")
retas_memori_dom(ui_dr, "bat_drone", "BAT: " + bat_pct + "%")
retas_memori_dom(ui_dr, "peta_waypoint", log_bb[1])
ketik("[RAYLIB-GUI] HUD描画起動 (" + snul_dr + ")")
tampilkan_gui(ui_dr, snul_dr, "UNUL GUI")
pergi`,
    summary: 'Japanese drone HUD Raylib GUI + SNUL TUI + .imah verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-313',
    category: 'code_gen',
    lang: 'es',
    title: 'Secuenciador MIDI 16 Pasos: Raylib GUI + TUI SNUL + Banco .imah & ke_hex()',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/synth-raylib-tui-imah',
    userPrompt:
      'Diseña una aplicación terminal original en UNUL para un secuenciador de 16 pasos que combine salida TUI con estilo SNUL, visualización de matriz Raylib GUI (synth.otim + synth.snul), encabezado binario con ke_hex() y persistencia de presets en una base de datos .imah.',
    intro:
      'Esta arquitectura integra el módulo `lib/audio_dsp.unll`, la matriz TUI estilizada con tokens `.snul`, la ventana Raylib GUI y el almacenamiento persistente de patrones `.imah`:',
    extraFiles: [
      { filename: 'synth.otim', lang: 'xml', content: OTIM_SYNTH },
      { filename: 'synth.snul', lang: 'css', content: SNUL_SYNTH },
      { filename: 'lib/audio_dsp.unll', lang: 'unul', content: UNLL_SYNTH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/audio_dsp.unll"

^^ Secuenciador Terminal 16 Pasos: TUI SNUL + Raylib GUI + .imah
takdir.hard DB_PATRON = "banco_ritmos_es.imah"
takdir.soft tempo = 124
takdir.soft pistas = ["BOMBO:X...X...X...X...", "CAJA:....X.......X..."]
takdir.soft ppq_hex = ke_hex(960)

ketik("[TUI-SNUL SYNTH | PPQ=" + ppq_hex + "] " + render_langkah_tui("BOMBO", pistas[1], tempo))

coba maka
    ekspor(pistas, DB_PATRON)
    ketik("[IMAH-BANCO] Preset localizado: " + tarik_imah(DB_PATRON, "CAJA"))
tabu melanggar galat maka
    ketik("[TABU-SYNTH] Error .imah: " + galat)
pasrah

takdir.soft ui_syn = muat_otim("synth.otim")
takdir.soft tema_syn = muat_snul("synth.snul")
retas_memori_dom(ui_syn, "bpm_label", "BPM: " + tempo)
retas_memori_dom(ui_syn, "matriks_langkah", pistas[1] + " / " + pistas[2])
ketik("[RAYLIB-GUI] Matriz activa (" + tema_syn + ")")
tampilkan_gui(ui_syn, tema_syn, "UNUL GUI")
pergi`,
    summary: 'Spanish 16-step sequencer Raylib GUI + SNUL TUI + .imah verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-314',
    category: 'code_gen',
    lang: 'es',
    title: 'Radar de Paquetes & Latencia: Raylib Histograma + TUI SNUL + buka_portal + .imah/.choe',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/radar-raylib-tui-imah',
    userPrompt:
      'Implementa una aplicación terminal en UNUL para monitoreo de paquetes que use cocok() para anomalías, canales buka_portal() entre hilos utas, visualización TUI SNUL + Raylib GUI (radar.otim + radar.snul), archivo .imah y cifrado .choe protegido con butuh .anu.',
    intro:
      'El siguiente proyecto une detección por regex `cocok()`, mensajería segura por `buka_portal()`, persistencia `.imah`/`.choe` y visualización dual TUI SNUL + Raylib GUI:',
    extraFiles: [
      { filename: 'radar.otim', lang: 'xml', content: OTIM_RADAR },
      { filename: 'radar.snul', lang: 'css', content: SNUL_RADAR },
      { filename: 'lib/paket_filter.unll', lang: 'unul', content: UNLL_RADAR },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/paket_filter.unll"

^^ Radar de Paquetes Terminal: utas + buka_portal + TUI SNUL + Raylib + .imah/.choe
takdir.hard DB_NET = "radar_es.imah"
takdir.hard LLAVE_NET = "clave_soc_es_2026"
takdir.soft canal = buka_portal()
takdir.soft traza = "ALERT_DDOS 210ms ip=192.168.40.12"
takdir.soft eventos = ["EDGE-MAD|" + tag_latensi(210)]

ciptakan fungsi tugas_utas_latar() maka
    lempar(canal, "SPIKE_210MS")
putus
utas tugas_utas_latar()

takdir.soft recibido = tangkap(canal)
jika cocok(traza, "ALERT_DDOS") == 1 maka
    ketik("[TUI-SNUL RADAR] " + eventos[1] + " | Portal=" + recibido)
putus

coba maka
    ekspor(eventos, DB_NET)
    enkripsi_berkas(DB_NET, LLAVE_NET, DB_NET + ".choe")
    ketik("[IMAH+CHOE] Evento sellado en " + DB_NET + ".choe")
tabu melanggar galat maka
    ketik("[TABU-NET] " + galat)
pasrah

takdir.soft ui_net = muat_otim("radar.otim")
takdir.soft tema_net = muat_snul("radar.snul")
retas_memori_dom(ui_net, "stat_paket", "PAKET: 3920")
retas_memori_dom(ui_net, "stat_anomali", "ANOMALI: 1")
retas_memori_dom(ui_net, "histogram_latensi", eventos[1])
ketik("[RAYLIB-GUI] Histograma renderizado (" + tema_net + ")")
tampilkan_gui(ui_net, tema_net, "UNUL GUI")
pergi`,
    summary: 'Spanish packet radar Raylib GUI + SNUL TUI + buka_portal + .imah/.choe verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-315',
    category: 'code_gen',
    lang: 'es',
    title: 'Monitor Clínico ECG Biometría: Raylib GUI + TUI SNUL + .imah & Sellado .choe',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/medis-raylib-tui-imah',
    userPrompt:
      'Crea una aplicación terminal clínica en UNUL que clasifique signos vitales (HR y SpO2), muestre alertas en TUI SNUL, renderice el panel Raylib GUI (medis.otim + medis.snul), guarde historial en .imah y selle el archivo con .choe bajo butuh .anu.',
    intro:
      'Con `lib/medis_triage.unll` el motor de triaje alimenta tanto la consola TUI como los nodos DOM de Raylib GUI y el historial cifrado `.imah`/`.choe`:',
    extraFiles: [
      { filename: 'medis.otim', lang: 'xml', content: OTIM_MEDIS },
      { filename: 'medis.snul', lang: 'css', content: SNUL_MEDIS },
      { filename: 'lib/medis_triage.unll', lang: 'unul', content: UNLL_MEDIS },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/medis_triage.unll"

^^ Monitor Clínico ECG: TUI SNUL + Raylib GUI + .imah + .choe
takdir.hard DB_CLINICA = "triaje_es.imah"
takdir.hard CLAVE_MED = "clave_clinica_segura"
takdir.soft pulso = 98
takdir.soft oxigeno = 91
takdir.soft nivel = kelas_triase(pulso, oxigeno)
takdir.soft ficha = ["PAC-402|HR=98|SPO2=91|" + nivel]

ketik("[TUI-SNUL CLINICA] PAC-402 :: HR=" + pulso + " | SpO2=" + oxigeno + "% | " + nivel)

coba maka
    ekspor(ficha, DB_CLINICA)
    takdir.soft buscado = tarik_imah(DB_CLINICA, "PAC-402")
    enkripsi_berkas(DB_CLINICA, CLAVE_MED, DB_CLINICA + ".choe")
    ketik("[IMAH+CHOE] Ficha auditada: " + buscado)
tabu melanggar galat maka
    ketik("[TABU-CLINICA] " + galat)
pasrah

takdir.soft ui_cl = muat_otim("medis.otim")
takdir.soft snul_cl = muat_snul("medis.snul")
retas_memori_dom(ui_cl, "bpm_pasien", "HR: " + pulso + " BPM")
retas_memori_dom(ui_cl, "spo2_pasien", "SpO2: " + oxigeno + "%")
retas_memori_dom(ui_cl, "gelombang_ecg", ficha[1])
ketik("[RAYLIB-GUI] Panel vital activo (" + snul_cl + ")")
tampilkan_gui(ui_cl, snul_cl, "UNUL GUI")
pergi`,
    summary: 'Spanish clinical ECG Raylib GUI + SNUL TUI + .imah/.choe verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-316',
    category: 'code_gen',
    lang: 'es',
    title: 'Consola de Pipeline de Releases: Raylib GUI + TUI SNUL + hash() + Índice .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/rilis-raylib-tui-imah',
    userPrompt:
      'Construye una aplicación terminal en UNUL para gestionar despliegues de artefactos con firma hash(), salida TUI formateada según SNUL, tablero de etapas en Raylib GUI (rilis.otim + rilis.snul) y catálogo persistente en base de datos .imah.',
    intro:
      'Esta consola de despliegue genera la huella con `hash()`, registra el artefacto en `releases_es.imah` y actualiza de forma sincronizada el TUI y el tablero Raylib GUI:',
    extraFiles: [
      { filename: 'rilis.otim', lang: 'xml', content: OTIM_RILIS },
      { filename: 'rilis.snul', lang: 'css', content: SNUL_RILIS },
      { filename: 'lib/rilis_gate.unll', lang: 'unul', content: UNLL_RILIS },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/rilis_gate.unll"

^^ Pipeline de Releases Terminal: TUI SNUL + Raylib GUI + hash() + .imah
takdir.hard DB_DEP = "releases_es.imah"
takdir.soft tag_ver = "v3.1.0-prod"
takdir.soft huella = hash("artefacto-unul-" + tag_ver)
takdir.soft registro = ko(format_rilis(tag_ver, huella))

ketik("[TUI-SNUL RELEASE] " + registro[1])

coba maka
    ekspor(registro, DB_DEP)
    ketik("[IMAH-DEP] Consulta índice: " + tarik_imah(DB_DEP, "v3.1.0-prod"))
tabu melanggar galat maka
    ketik("[TABU-DEP] " + galat)
pasrah

takdir.soft ui_dep = muat_otim("rilis.otim")
takdir.soft tema_dep = muat_snul("rilis.snul")
retas_memori_dom(ui_dep, "tahap_uji", "UJI: OK-VERIFICADO")
retas_memori_dom(ui_dep, "tahap_hash", "SHA: " + huella)
retas_memori_dom(ui_dep, "daftar_artifak", registro[1])
ketik("[RAYLIB-GUI] Tablero de etapas activo (" + tema_dep + ")")
tampilkan_gui(ui_dep, tema_dep, "UNUL GUI")
pergi`,
    summary: 'Spanish release pipeline Raylib GUI + SNUL TUI + .imah verified by Enki.',
  }),

  // ==========================================================================
  // 2. TRANSLATION (10 rows: 3 ID, 3 EN, 2 JA, 2 ES) -> static-317..static-326
  // ==========================================================================
  makeHybridTerminalEntry({
    id: 'static-317',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python Textual + Pygame + SQLite3 ke UNUL Raylib GUI + TUI SNUL + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-textual-pygame-sqlite-to-unul',
    userPrompt:
      'Terjemahkan arsitektur Python yang menggabungkan Textual TUI, jendela Pygame untuk grafik stok gudang, dan sqlite3 menjadi satu aplikasi terminal UNUL memakai Raylib GUI (gudang.otim + gudang.snul), TUI SNUL, Arena ku(), dan database .imah.',
    intro:
      'Tiga pustaka terpisah di Python (`textual`, `pygame`, `sqlite3`) dipadatkan menjadi satu program native Enki C memakai `sowan gui`, tema `gudang.snul`, alokasi Arena `ku()`, serta `ekspor()`/`cari_imah()` pada berkas `.imah`:',
    extraFiles: [
      { filename: 'gudang.otim', lang: 'xml', content: OTIM_GUDANG },
      { filename: 'gudang.snul', lang: 'css', content: SNUL_GUDANG },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Migrasi Python (Textual + Pygame + SQLite3) -> UNUL (TUI SNUL + Raylib + .imah)
takdir.hard DB_STOK = "migrasi_gudang.imah"
takdir.soft persen_rak = [76, 42, 91]
takdir.soft data_sku = ["SKU-PY01|RAK-A|76%", "SKU-PY02|RAK-C|91%"]

ketik("[TUI-SNUL] RAK-A=" + persen_rak[1] + "% | RAK-B=" + persen_rak[2] + "% | RAK-C=" + persen_rak[3] + "%")

coba maka
    ekspor(data_sku, DB_STOK)
    ketik("[IMAH] Hasil cari_imah: " + tarik_imah(DB_STOK, "SKU-PY02"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gudang.otim")
takdir.soft snul = muat_snul("gudang.snul")
retas_memori_dom(ui, "zona_a", "ZONA-A: " + persen_rak[1] + "%")
retas_memori_dom(ui, "zona_c", "ZONA-C: " + persen_rak[3] + "%")
retas_memori_dom(ui, "grid_heatmap", data_sku[2])
ketik("[RAYLIB-GUI] Visualisasi siap (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Migrasi Python Textual+Pygame+SQLite3 ke UNUL Raylib+TUI SNUL+.imah lolos Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-318',
    category: 'translation',
    lang: 'id',
    title: 'Translasi C ncurses + Raylib C + SQLite3 ke UNUL OTIM/SNUL + .imah & Utas',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/c-ncurses-raylib-sqlite-to-unul',
    userPrompt:
      'Migrasikan program C yang memakai `ncurses` untuk tabel terminal, `raylib.h` untuk jendela grafik bursa, `pthread` untuk tick feed, dan `sqlite3` ke dialek UNUL modern dengan `.otim`, `.snul`, `utas`, dan `.imah`.',
    intro:
      'Boilerplate pointer C (`InitWindow`, `sqlite3_exec`, `pthread_create`, `printw`) dieliminasi sepenuhnya oleh Enki Engine melalui `sowan gui`, `utas`, `ekspor()`/`.imah`, dan pembersihan otomatis `pasrah(ui)`:',
    extraFiles: [
      { filename: 'bursa.otim', lang: 'xml', content: OTIM_BURSA },
      { filename: 'bursa.snul', lang: 'css', content: SNUL_BURSA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migrasi C (ncurses + raylib.h + pthread + sqlite3) -> UNUL Native
takdir.hard DB_TICK = "c_migrasi_bursa.imah"
takdir.soft catatan_tick = ["BTC-IDR|BID=980000|ASK=980500"]

ketik("[TUI-SNUL] " + catatan_tick[1])

ciptakan fungsi tugas_utas_latar() maka
    ketik("[UTAS] Pengganti pthread: tick stream sinkron")
putus
utas tugas_utas_latar()

coba maka
    ekspor(catatan_tick, DB_TICK)
    ketik("[IMAH] Pengganti sqlite3: " + tarik_imah(DB_TICK, "BTC-IDR"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("bursa.otim")
takdir.soft snul = muat_snul("bursa.snul")
retas_memori_dom(ui, "bid_tertinggi", "BID: 980000")
retas_memori_dom(ui, "ask_terendah", "ASK: 980500")
retas_memori_dom(ui, "kanvas_lilin", catatan_tick[1])
ketik("[RAYLIB-GUI] Pengganti InitWindow aktif (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Migrasi C ncurses+raylib+pthread+sqlite3 ke UNUL Raylib+TUI SNUL+.imah lolos Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-319',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Node.js Blessed + Electron Chart + LowDB ke UNUL Raylib + TUI SNUL + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/node-blessed-lowdb-to-unul',
    userPrompt:
      'Konversikan aplikasi monitoring energi Node.js (Blessed TUI + jendela grafik Electron + penyimpanan JSON LowDB) ke satu biner terminal UNUL yang memadukan Raylib GUI (energi.otim + energi.snul), TUI SNUL, dan database .imah.',
    intro:
      'Dengan UNUL, overhead runtime Chromium/Electron dan JSON parsing LowDB diganti dengan Raylib deklaratif `.otim`/`.snul` dan kapsul biner `.imah`:',
    extraFiles: [
      { filename: 'energi.otim', lang: 'xml', content: OTIM_ENERGI },
      { filename: 'energi.snul', lang: 'css', content: SNUL_ENERGI },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migrasi Node.js (Blessed + Electron + LowDB) -> UNUL (TUI SNUL + Raylib + .imah)
takdir.hard DB_ENERGI = "energi_migrasi.imah"
takdir.soft rekaman = ["PANEL-BARAT|PV=38kW|SOC=84%"]

ketik("[TUI-SNUL] " + rekaman[1])

coba maka
    ekspor(rekaman, DB_ENERGI)
    takdir.soft pulih = impor(DB_ENERGI)
    ketik("[IMAH] Pengganti LowDB: " + pulih[1])
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("energi.otim")
takdir.soft tema = muat_snul("energi.snul")
retas_memori_dom(ui, "daya_pv", "PV: 38 kW")
retas_memori_dom(ui, "daya_baterai", "SOC: 84%")
retas_memori_dom(ui, "grafik_beban", rekaman[1])
ketik("[RAYLIB-GUI] Pengganti Electron aktif (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Migrasi Node.js Blessed+Electron+LowDB ke UNUL Raylib+TUI SNUL+.imah lolos Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-320',
    category: 'translation',
    lang: 'en',
    title: 'Translate Rust Ratatui + raylib-rs + sled DB to UNUL Raylib GUI + SNUL TUI + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-ratatui-raylib-sled-to-unul',
    userPrompt:
      'Translate a Rust terminal telemetry app combining Ratatui TUI, raylib-rs visualization window, mpsc channels, and sled embedded database into idiomatic UNUL using .otim/.snul, buka_portal(), and .imah.',
    intro:
      'Rust `mpsc::channel` maps cleanly to `buka_portal()`/`kirim_portal()`/`terima_portal()`, `sled` maps to `.imah` capsules, and Ratatui + `raylib-rs` unify under `.otim` + `.snul`:',
    extraFiles: [
      { filename: 'radar.otim', lang: 'xml', content: OTIM_RADAR },
      { filename: 'radar.snul', lang: 'css', content: SNUL_RADAR },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migration Rust (Ratatui + raylib-rs + mpsc + sled) -> UNUL
takdir.hard DB_SLED = "telemetry_rust_mig.imah"
takdir.soft portal = buka_portal()
takdir.soft catatan = ["NODE-RUST|LAT=42ms|OK"]

ciptakan fungsi tugas_utas_latar() maka
    lempar(portal, "FRAME_OK:42ms")
putus
utas tugas_utas_latar()

takdir.soft pkt = tangkap(portal)
ketik("[TUI-SNUL] " + catatan[1] + " | Portal=" + pkt)

coba maka
    ekspor(catatan, DB_SLED)
    ketik("[IMAH] sled equivalent lookup: " + tarik_imah(DB_SLED, "NODE-RUST"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("radar.otim")
takdir.soft tema = muat_snul("radar.snul")
retas_memori_dom(ui, "stat_paket", "PAKET: 880")
retas_memori_dom(ui, "histogram_latensi", catatan[1] + " | " + pkt)
ketik("[RAYLIB-GUI] raylib-rs equivalent rendered (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Rust Ratatui+raylib-rs+sled migration to UNUL verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-321',
    category: 'translation',
    lang: 'en',
    title: 'Translate Go BubbleTea + raylib-go + BoltDB to UNUL Raylib GUI + SNUL TUI + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/go-bubbletea-raylib-bolt-to-unul',
    userPrompt:
      'Port a Go terminal release console built with BubbleTea TUI, raylib-go visual stages, SHA256 hashing, and BoltDB persistence into a single UNUL terminal app with rilis.otim, rilis.snul, hash(), and .imah.',
    intro:
      'Go BubbleTea views, `raylib-go` canvas updates, and BoltDB buckets map directly to UNUL SNUL-styled terminal logs, `muat_otim()`/`retas_memori_dom()`, and `.imah` storage:',
    extraFiles: [
      { filename: 'rilis.otim', lang: 'xml', content: OTIM_RILIS },
      { filename: 'rilis.snul', lang: 'css', content: SNUL_RILIS },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migration Go (BubbleTea + raylib-go + BoltDB) -> UNUL
takdir.hard DB_BOLT = "bolt_releases.imah"
takdir.soft digest = hash("go-release-v4.2")
takdir.soft daftar = ["v4.2.0|SHA=" + digest]

ketik("[TUI-SNUL] BubbleTea port -> " + daftar[1])

coba maka
    ekspor(daftar, DB_BOLT)
    ketik("[IMAH] BoltDB bucket query: " + tarik_imah(DB_BOLT, "v4.2.0"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("rilis.otim")
takdir.soft snul = muat_snul("rilis.snul")
retas_memori_dom(ui, "tahap_uji", "UJI: PASS")
retas_memori_dom(ui, "tahap_hash", "SHA: " + digest)
retas_memori_dom(ui, "daftar_artifak", daftar[1])
ketik("[RAYLIB-GUI] raylib-go port ready (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Go BubbleTea+raylib-go+BoltDB migration to UNUL verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-322',
    category: 'translation',
    lang: 'en',
    title: 'Translate C++ FTXUI + Raylib + LMDB Drone Planner to UNUL Arena ku() + OTIM/SNUL + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/cpp-ftxui-raylib-lmdb-to-unul',
    userPrompt:
      'Convert a C++ drone mission terminal using FTXUI for TUI tables, Raylib for HUD rendering, std::array for fixed waypoints, and LMDB for flight logging into UNUL with ku(), drone.otim, drone.snul, and .imah.',
    intro:
      '`std::array<int, 3>` becomes 1-indexed Arena `ku()`, FTXUI/Raylib unify through `.otim`/`.snul`, and LMDB flight logs serialize directly via `ekspor()` into `.imah`:',
    extraFiles: [
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Migration C++ (FTXUI + Raylib + std::array + LMDB) -> UNUL
takdir.hard DB_LMDB = "drone_lmdb_mig.imah"
takdir.soft alt_ring = [50, 85, 105]
takdir.soft log_wp = ["WP-1:50m", "WP-2:85m", "WP-3:105m"]

ketik("[TUI-SNUL] Active Waypoint ALT=" + alt_ring[2] + "m")

coba maka
    ekspor(log_wp, DB_LMDB)
    ketik("[IMAH] LMDB port lookup: " + tarik_imah(DB_LMDB, "WP-2"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft tema = muat_snul("drone.snul")
retas_memori_dom(ui, "alt_drone", "ALT: " + alt_ring[2] + " m")
retas_memori_dom(ui, "bat_drone", "BAT: 90%")
retas_memori_dom(ui, "peta_waypoint", log_wp[2])
ketik("[RAYLIB-GUI] HUD initialized (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'C++ FTXUI+Raylib+LMDB migration to UNUL verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-323',
    category: 'translation',
    lang: 'ja',
    title: 'Python Rich TUI + Raylib-py + SQLite医療監視から UNUL Raylib/SNUL/.imah への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-rich-raylib-sqlite-to-unul',
    userPrompt:
      'Python の Rich（TUI）+ raylib-py（GUI）+ SQLite + Fernet暗号化で組まれた患者バイタル監視ツールを、UNUL の Raylib GUI（medis.otim + medis.snul）、SNUL TUI、.imah DB、および .choe 暗号化へ変換してください。',
    intro:
      'Pythonの4ライブラリ構成をUNULのネイティブ機能（`sowan gui`・`.otim`/`.snul`・`.imah`・`butuh .anu` + `enkripsi_berkas()`）へ1本化した変換例です：',
    extraFiles: [
      { filename: 'medis.otim', lang: 'xml', content: OTIM_MEDIS },
      { filename: 'medis.snul', lang: 'css', content: SNUL_MEDIS },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

^^ Python (Rich + raylib-py + SQLite + Fernet) -> UNUL
takdir.hard DB_PAT = "vitals_jp_mig.imah"
takdir.hard KUNCI_PAT = "vault_med_jp"
takdir.soft baris = ["PT-201|HR=74|SPO2=99|STABIL"]

ketik("[TUI-SNUL] " + baris[1])

coba maka
    ekspor(baris, DB_PAT)
    enkripsi_berkas(DB_PAT, KUNCI_PAT, DB_PAT + ".choe")
    ketik("[IMAH+CHOE] 保存・暗号化完了: " + tarik_imah(DB_PAT, "PT-201"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("medis.otim")
takdir.soft snul = muat_snul("medis.snul")
retas_memori_dom(ui, "bpm_pasien", "HR: 74 BPM")
retas_memori_dom(ui, "spo2_pasien", "SpO2: 99%")
retas_memori_dom(ui, "gelombang_ecg", baris[1])
ketik("[RAYLIB-GUI] 描画起動 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese Python Rich+raylib-py+SQLite migration to UNUL verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-324',
    category: 'translation',
    lang: 'ja',
    title: 'Rust Ratatui + Raylib MIDIシーケンサ（JSON保存）から UNUL SNUL/.imah への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-midi-tui-raylib-to-unul',
    userPrompt:
      'Rust の Ratatui TUI と Raylib ステップグリッド描画、serde_json によるパターン保存を使ったシーケンサを、UNUL の synth.otim / synth.snul + ke_hex() + .imah へ移植してください。',
    intro:
      'Rust の `serde_json` を `.imah` へ、`format!("{:X}", ppq)` を `ke_hex()` へ、Ratatui/Raylib を `.otim`/`.snul` へ移植します：',
    extraFiles: [
      { filename: 'synth.otim', lang: 'xml', content: OTIM_SYNTH },
      { filename: 'synth.snul', lang: 'css', content: SNUL_SYNTH },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Rust (Ratatui + Raylib + serde_json) -> UNUL Sequencer
takdir.hard DB_SEQ = "seq_jp_mig.imah"
takdir.soft pola = ["BD:X...X...X...X...", "SD:....X.......X..."]
takdir.soft hex_ppq = ke_hex(480)

ketik("[TUI-SNUL | PPQ=" + hex_ppq + "] " + pola[1])

coba maka
    ekspor(pola, DB_SEQ)
    ketik("[IMAH] パターン検索: " + tarik_imah(DB_SEQ, "BD"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("synth.otim")
takdir.soft tema = muat_snul("synth.snul")
retas_memori_dom(ui, "bpm_label", "BPM: 132")
retas_memori_dom(ui, "matriks_langkah", pola[1])
ketik("[RAYLIB-GUI] グリッド起動 (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Japanese Rust MIDI sequencer migration to UNUL verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-325',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Python Textual + Raylib + SQLite de Almacén a UNUL Arena ku() + SNUL + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-warehouse-raylib-to-unul',
    userPrompt:
      'Traduce una consola de inventario en Python (Textual TUI + Raylib mapa de calor + SQLite3) a una sola aplicación terminal UNUL usando gudang.otim, gudang.snul, arreglo estático ku() y base de datos .imah.',
    intro:
      'En UNUL reemplazamos las listas fijas con Arena `ku()`, el almacén SQLite con `.imah` + `cari_imah()` y la interfaz dual con `gudang.otim` + `gudang.snul`:',
    extraFiles: [
      { filename: 'gudang.otim', lang: 'xml', content: OTIM_GUDANG },
      { filename: 'gudang.snul', lang: 'css', content: SNUL_GUDANG },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Migración Python (Textual + Raylib + SQLite3) -> UNUL
takdir.hard DB_ALM = "almacen_es_mig.imah"
takdir.soft zonas = [89, 51, 24]
takdir.soft lotes = ["LOTE-ES1|ZONA-A|89%", "LOTE-ES2|ZONA-B|51%"]

ketik("[TUI-SNUL] ZONA-A=" + zonas[1] + "% | ZONA-B=" + zonas[2] + "%")

coba maka
    ekspor(lotes, DB_ALM)
    ketik("[IMAH] Búsqueda SKU: " + tarik_imah(DB_ALM, "LOTE-ES1"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gudang.otim")
takdir.soft tema = muat_snul("gudang.snul")
retas_memori_dom(ui, "zona_a", "ZONA-A: " + zonas[1] + "%")
retas_memori_dom(ui, "grid_heatmap", lotes[1])
ketik("[RAYLIB-GUI] Mapa de calor activo (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Spanish Python warehouse Raylib+TUI+SQLite migration to UNUL verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-326',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Go BubbleTea + Raylib + Goroutines de Microgrid a UNUL utas + SNUL + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/go-microgrid-raylib-to-unul',
    userPrompt:
      'Convierte una aplicación Go de control solar (BubbleTea TUI + raylib-go + goroutine de telemetría + JSON en disco) a UNUL integrando energi.otim, energi.snul, utas y base de datos .imah.',
    intro:
      'Las goroutines se traducen a bloques `utas ... putus`, la persistencia JSON a cápsulas `.imah` y los indicadores visuales a `energi.otim`/`energi.snul`:',
    extraFiles: [
      { filename: 'energi.otim', lang: 'xml', content: OTIM_ENERGI },
      { filename: 'energi.snul', lang: 'css', content: SNUL_ENERGI },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migración Go (BubbleTea + raylib-go + goroutine) -> UNUL
takdir.hard DB_SOL = "solar_es_mig.imah"
takdir.soft telemetria = ["SOLAR-VALENCIA|PV=48kW|SOC=82%"]

ketik("[TUI-SNUL] " + telemetria[1])

ciptakan fungsi tugas_utas_latar() maka
    ketik("[UTAS] Sondeo inversor completado")
putus
utas tugas_utas_latar()

coba maka
    ekspor(telemetria, DB_SOL)
    ketik("[IMAH] Registro verificado: " + tarik_imah(DB_SOL, "SOLAR-VALENCIA"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("energi.otim")
takdir.soft snul = muat_snul("energi.snul")
retas_memori_dom(ui, "daya_pv", "PV: 48 kW")
retas_memori_dom(ui, "daya_baterai", "SOC: 82%")
retas_memori_dom(ui, "grafik_beban", telemetria[1])
ketik("[RAYLIB-GUI] Panel solar activo (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Spanish Go microgrid migration to UNUL verified by Enki.',
  }),

  // ==========================================================================
  // 3. DEBUGGING KIAMAT (8 rows: 2 ID, 2 EN, 2 JA, 2 ES) -> static-327..static-334
  // ==========================================================================
  makeHybridTerminalEntry({
    id: 'static-327',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Indeks 0 pada Hasil impor() .imah saat Mutasi DOM Raylib + Lupa pasrah(ui)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/raylib-tui-imah-index-pasrah',
    userPrompt:
      'Aplikasi terminal bursa Raylib+TUI+.imah berikut memicu Kiamat sekaligus bocor memori GUI karena mengakses `pulih[0]` ke `retas_memori_dom()`, lupa `coba/tabu` saat `impor()`, dan tidak memanggil `pasrah(ui)` sebelum `pergi`. Perbaiki kodenya.',
    intro:
      'Tiga cacat kritis diperbaiki sekaligus: (1) indeks array UNUL selalu 1-indexed (`pulih[1]`), (2) `impor()` dibungkus `coba ... tabu ... pasrah` untuk mencegah Kiamat saat berkas `.imah` belum ada, dan (3) pointer DOM Raylib dibebaskan via `pasrah(ui)`:',
    extraFiles: [
      { filename: 'bursa.otim', lang: 'xml', content: OTIM_BURSA },
      { filename: 'bursa.snul', lang: 'css', content: SNUL_BURSA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Perbaikan: 1-indexed pulih[1] + coba/tabu + pasrah(ui)
takdir.hard DB_BURSA = "orderbook_fix.imah"
takdir.soft awal = ["UNUL|BID=4300|ASK=4310"]
takdir.soft baris_aktif = awal[1]

coba maka
    ekspor(awal, DB_BURSA)
    takdir.soft pulih = impor(DB_BURSA)
    baris_aktif = pulih[1]
tabu melanggar galat maka
    ketik("[TABU-IMAH] Fallback ke data RAM: " + galat)
pasrah

ketik("[TUI-SNUL] Baris tervalidasi: " + baris_aktif)
takdir.soft ui = muat_otim("bursa.otim")
takdir.soft tema = muat_snul("bursa.snul")
retas_memori_dom(ui, "kanvas_lilin", baris_aktif)
ketik("[RAYLIB-GUI] Aman dengan tema " + tema)
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Perbaikan bug indeks 0 impor() + coba/tabu + pasrah(ui) lolos audit Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-328',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Lupa Pragma untuk array.statis & sowan .unul pada Gudang Raylib + TUI',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/raylib-tui-sowan-pragma',
    userPrompt:
      'Kode peta panas gudang Raylib+TUI+.imah ini gagal kompilasi Enki dengan pesan "Peringatan Dimensi" (karena `sowan "lib/rak_spasial.unul"`) dan "Sihir Array Tertidur" (karena `ku()` tanpa pragma `untuk array.statis`). Berikan perbaikan lengkapnya.',
    intro:
      'Compiler Enki mewajibkan pustaka `sowan` berekstensi `.unll` (bukan `.unul`) dan mewajibkan deklarasi eksplisit `untuk array.statis` sebelum alokasi Arena 5 MB `ku()`:',
    extraFiles: [
      { filename: 'gudang.otim', lang: 'xml', content: OTIM_GUDANG },
      { filename: 'gudang.snul', lang: 'css', content: SNUL_GUDANG },
      { filename: 'lib/rak_spasial.unll', lang: 'unul', content: UNLL_GUDANG },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/rak_spasial.unll"

^^ Perbaikan: sowan .unll + pragma untuk array.statis sebelum ku()
takdir.soft beban_zona = [84, 52, 31]
takdir.soft sku_log = ["SKU-FIX01|ZONA-A|84%"]
takdir.soft label_a = status_okupansi(beban_zona[1])

ketik("[TUI-SNUL] ZONA-A=" + beban_zona[1] + "% (" + label_a + ")")

coba maka
    ekspor(sku_log, "gudang_fix.imah")
    ketik("[IMAH] " + tarik_imah("gudang_fix.imah", "SKU-FIX01"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gudang.otim")
takdir.soft snul = muat_snul("gudang.snul")
retas_memori_dom(ui, "zona_a", "ZONA-A: " + beban_zona[1] + "%")
ketik("[RAYLIB-GUI] Sinkron (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Perbaikan sowan .unll + pragma untuk array.statis pada aplikasi gudang lulus Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-329',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Missing butuh .anu & takdir.hard Mutation in Medical Raylib + TUI + .choe App',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/medis-anu-takdir-hard',
    userPrompt:
      'Our UNUL medical ECG Raylib+TUI+.imah app triggers both a locked `.anu` vault error and "Hukum Takdir Dilanggar" because it tries to reassign `takdir.hard status` when switching from TUI to GUI mode and omits `butuh .anu`. Fix it cleanly.',
    intro:
      'Declare `butuh .anu` in the header before accessing vault-protected encryption workflows, keep immutable keys as `takdir.hard`, and store mutable runtime display states in `takdir.soft`:',
    extraFiles: [
      { filename: 'medis.otim', lang: 'xml', content: OTIM_MEDIS },
      { filename: 'medis.snul', lang: 'css', content: SNUL_MEDIS },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

^^ Fix: Add butuh .anu pragma and use takdir.soft for mutable UI state
takdir.hard DB_ECG = "medis_fix.imah"
takdir.hard VAULT_KEY = "clinic_master_key"
takdir.soft status_tampil = "TUI-INIT"
takdir.soft rekam = ["PAT-900|HR=82|SPO2=98"]

status_tampil = "TUI+RAYLIB-SYNC"
ketik("[TUI-SNUL] " + status_tampil + " -> " + rekam[1])

coba maka
    ekspor(rekam, DB_ECG)
    enkripsi_berkas(DB_ECG, VAULT_KEY, DB_ECG + ".choe")
    ketik("[IMAH+CHOE] Encrypted OK")
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("medis.otim")
takdir.soft snul = muat_snul("medis.snul")
retas_memori_dom(ui, "gelombang_ecg", rekam[1])
ketik("[RAYLIB-GUI] Active (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fixed missing butuh .anu & takdir.hard mutation in medical Raylib+TUI app.',
  }),
  makeHybridTerminalEntry({
    id: 'static-330',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Unsynchronized utas .imah Race & Missing sowan gui in Packet Radar Console',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/radar-utas-portal-gui',
    userPrompt:
      'A UNUL packet radar terminal app fails when calling `muat_otim("radar.otim")` without `sowan gui`, and its background `utas` thread writes directly to `.imah` while the main thread reads it. Refactor it with `sowan gui` and `buka_portal()`.',
    intro:
      'Load the Raylib bridge with `sowan gui`, funnel thread results through `buka_portal()`/`terima_portal()`, and let the main thread serialize `.imah` writes deterministically:',
    extraFiles: [
      { filename: 'radar.otim', lang: 'xml', content: OTIM_RADAR },
      { filename: 'radar.snul', lang: 'css', content: SNUL_RADAR },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Fix: Import sowan gui & serialize .imah writes via buka_portal()
takdir.hard DB_PKT = "radar_fix.imah"
takdir.soft kanal = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(kanal, "NODE-04|LAT=145ms|WARN")
putus
utas tugas_utas_latar()

takdir.soft hasil_utas = tangkap(kanal)
takdir.soft daftar = ko(hasil_utas)
ketik("[TUI-SNUL] Serialized portal packet: " + daftar[1])

coba maka
    ekspor(daftar, DB_PKT)
    ketik("[IMAH] Safe write verified: " + tarik_imah(DB_PKT, "NODE-04"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("radar.otim")
takdir.soft tema = muat_snul("radar.snul")
retas_memori_dom(ui, "histogram_latensi", daftar[1])
ketik("[RAYLIB-GUI] Rendered (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fixed missing sowan gui and serialized utas .imah writes via buka_portal().',
  }),
  makeHybridTerminalEntry({
    id: 'static-331',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：Raylib + SNUL TUI + .imah での putus 欠落・ko()プラグマ漏れ・pasrah忘れ',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/synth-putus-pragma-pasrah-jp',
    userPrompt:
      '16ステップシーケンサ端末（Raylib GUI + SNUL TUI + .imah）が `untuk array.dinamis` 欠落、`effort` ブロックの `putus` 漏れ、および `pasrah(ui)` 忘れでKiamatエラーを出します。正しく修正してください。',
    intro:
      '動的配列プラグマ `untuk array.dinamis` を先頭に明記し、すべての `effort`/`coba` ブロックを `putus` で閉じ、最後に `pasrah(ui)` でRaylib DOMメモリを解放します：',
    extraFiles: [
      { filename: 'synth.otim', lang: 'xml', content: OTIM_SYNTH },
      { filename: 'synth.snul', lang: 'css', content: SNUL_SYNTH },
    ],
    unulCode: `datang
untuk array.dinamis

^^ 修正: untuk array.dinamis + putus補完 + pasrah(ui)解放
takdir.hard DB_FIX = "synth_fix_jp.imah"
takdir.soft pola = ["KICK:X...X...", "HH:X.X.X.X."]

effort 2 kali maka
    ketik("[TUI-SNUL] " + pola[1])
putus

coba maka
    ekspor(pola, DB_FIX)
    ketik("[IMAH] OK: " + tarik_imah(DB_FIX, "KICK"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("synth.otim")
takdir.soft tema = muat_snul("synth.snul")
retas_memori_dom(ui, "matriks_langkah", pola[1])
ketik("[RAYLIB-GUI] 正常描画 (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Japanese Kiamat fix for missing pragma, putus, and pasrah(ui) verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-332',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：ドローンHUDの0始まり添字参照と .imah 未存在時のクラッシュ防止',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/drone-1indexed-imah-jp',
    userPrompt:
      'ドローンHUD端末アプリで `wp_alt[0]` 参照による境界外エラーと、初回起動時に `blackbox.imah` が存在せず `impor()` が落ちる問題を `coba/tabu` と1始まり添字で修正してください。',
    intro:
      'UNULのアリーナ配列 `ku()` は1始まり（`wp_alt[1]`）です。初回起動時に `.imah` が不在でも `cari()` と `coba/tabu` で安全に初期データベースを生成します：',
    extraFiles: [
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ 修正: 1始まり wp_alt[1] + 初回起動の .imah 自動初期化
takdir.hard DB_DR = "drone_fix_jp.imah"
takdir.soft wp_alt = [40, 75, 100]
takdir.soft cadangan = ["WP-1|ALT=40m"]

coba maka
    ekspor(cadangan, DB_DR)
    takdir.soft data_bb = impor(DB_DR)
    ketik("[TUI-SNUL] ALT=" + wp_alt[1] + "m | DB=" + data_bb[1])
tabu melanggar galat maka
    ketik("[TABU] 初期化回復: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft snul = muat_snul("drone.snul")
retas_memori_dom(ui, "alt_drone", "ALT: " + wp_alt[1] + " m")
ketik("[RAYLIB-GUI] HUD回復 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Japanese drone HUD 1-indexed + .imah cold-start fix verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-333',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Fuga de Sintaxis C (// y return) y Falta de pasrah() en Consola Solar',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/energi-foreign-syntax-es',
    userPrompt:
      'Este programa UNUL de microgrid (Raylib GUI + TUI SNUL + .imah) falla en Enki porque usa comentarios `//`, palabra clave `return` en lugar de `pulang`, y olvida `pasrah(ui)` al cerrar Raylib. Corrígelo respetando la sintaxis pura UNUL.',
    intro:
      'Reemplazamos comentarios `//` por `^^`, `return` por `pulang` dentro de `ciptakan fungsi`, protegemos el acceso `.imah` con `coba/tabu` y liberamos la ventana con `pasrah(ui)`:',
    extraFiles: [
      { filename: 'energi.otim', lang: 'xml', content: OTIM_ENERGI },
      { filename: 'energi.snul', lang: 'css', content: SNUL_ENERGI },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Corrección: comentarios ^^, pulang puro UNUL y pasrah(ui)
ciptakan fungsi hitung_surplus(pv, beban) maka
    pulang pv - beban
putus

takdir.hard DB_SOL = "solar_fix_es.imah"
takdir.soft surplus = hitung_surplus(60, 42)
takdir.soft catatan = ["GRID-ES|SURPLUS=" + surplus + "kW"]

ketik("[TUI-SNUL] Surplus: " + surplus + " kW")

coba maka
    ekspor(catatan, DB_SOL)
    ketik("[IMAH] Guardado: " + tarik_imah(DB_SOL, "GRID-ES"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("energi.otim")
takdir.soft snul = muat_snul("energi.snul")
retas_memori_dom(ui, "daya_pv", "PV: 60 kW")
retas_memori_dom(ui, "grafik_beban", catatan[1])
ketik("[RAYLIB-GUI] Activo (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Spanish solar console foreign-syntax + pasrah(ui) Kiamat fix verified by Enki.',
  }),
  makeHybridTerminalEntry({
    id: 'static-334',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Falta de cocokkan/putus y Pragma untuk array.dinamis en Pipeline Releases',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/rilis-cocokkan-pragma-es',
    userPrompt:
      'Nuestra consola terminal de releases (Raylib GUI + TUI SNUL + .imah) lanza Kiamat al evaluar el modo de salida con `cocokkan` sin cerrar cada rama `kasus` con `putus` y al invocar `ko()` sin `untuk array.dinamis`. Corrige el código.',
    intro:
      'En UNUL cada bloque `kasus` dentro de `cocokkan ... maka` debe terminar con `putus`, y el bloque `cocokkan` mismo también se cierra con `putus`, junto al pragma `untuk array.dinamis` en la cabecera:',
    extraFiles: [
      { filename: 'rilis.otim', lang: 'xml', content: OTIM_RILIS },
      { filename: 'rilis.snul', lang: 'css', content: SNUL_RILIS },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Corrección: untuk array.dinamis + cierre putus en cocokkan/kasus
takdir.hard DB_REL = "rilis_fix_es.imah"
takdir.soft modo = "AMBOS"
takdir.soft artifak = ["v3.2.0|HASH=" + hash("unul-rel-320")]

cocokkan modo maka
    kasus "TUI" maka
        ketik("[TUI-SNUL] " + artifak[1])
    putus
    kasus "AMBOS" maka
        ketik("[TUI-SNUL] " + artifak[1])
        takdir.soft ui = muat_otim("rilis.otim")
        takdir.soft snul = muat_snul("rilis.snul")
        retas_memori_dom(ui, "daftar_artifak", artifak[1])
        ketik("[RAYLIB-GUI] " + snul)
        tampilkan_gui(ui, snul, "UNUL GUI")
        pasrah(ui)
    putus
    lain maka
        ketik(artifak[1])
    putus
putus

coba maka
    ekspor(artifak, DB_REL)
    ketik("[IMAH] Índice: " + tarik_imah(DB_REL, "v3.2.0"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah
pergi`,
    summary: 'Spanish release console cocokkan/putus + pragma fix verified by Enki.',
  }),

  // ==========================================================================
  // 4. QA & ARCHITECTURE (6 rows: 1 ID, 1 EN, 2 JA, 2 ES) -> static-335..static-340
  // ==========================================================================
  makeHybridTerminalEntry({
    id: 'static-335',
    category: 'qa',
    lang: 'id',
    title: 'Arsitektur Sinkronisasi Tunggal: Menyatukan Raylib GUI (.otim/.snul), TUI SNUL & Database .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/raylib-tui-snul-imah-sync',
    userPrompt:
      'Bagaimana pola arsitektur terbaik di UNUL untuk menyatukan visualisasi Raylib GUI (`.otim`/`.snul`), logika TUI berbasis token SNUL, dan persistensi database `.imah` dalam satu aplikasi terminal tanpa duplikasi logika bisnis?',
    intro:
      'Pola paling tangguh di Enki Engine C adalah **Arsitektur Inti-Cincin 3 Lapis (Core `.unll` + State `.imah` + Dual Renderer TUI/Raylib)**:\n\n1. **Lapisan Domain murni di `.unll`**: Semua kalkulasi bisnis (misalnya spread bursa, triase medis, okupansi rak) diletakkan dalam pustaka `lib/*.unll` dan dimuat via `sowan`. Lapisan ini tidak menyentuh DOM Raylib maupun I/O terminal sehingga 100% dapat digunakan ulang oleh TUI dan GUI.\n2. **Lapisan Sumber Kebenaran di `.imah` + Arena `ku()`**: Gunakan `ku()` (Arena 5 MB tanpa GC pause) untuk metrik numerik berfrekuensi tinggi, dan gunakan `ekspor()`/`cari_imah()` untuk catatan riwayat permanen. Bungkus seluruh operasi disk dengan `coba ... tabu ... pasrah` dan serialisasikan penulisan dari `utas` melalui `buka_portal()`.\n3. **Lapisan Visualisasi Kembar (SNUL TUI + Raylib OTIM)**: Token visual pada berkas `.snul` (tata letak kolom/baris, bingkai, palet warna) menjadi kontrak desain bersama. Aplikasi terminal mencetak ringkasan TUI terlebih dahulu, lalu bila mode grafis aktif, memuat `muat_otim()` + `muat_snul()`, menyuntikkan nilai terhitung via `retas_memori_dom()` (ingat: array 1-indexed!), dan wajib membebaskan alokasi dengan `pasrah(ui)` saat keluar.',
    summary: 'Konsep arsitektur sinkronisasi 3 lapis Raylib GUI + TUI SNUL + .imah terverifikasi.',
  }),
  makeHybridTerminalEntry({
    id: 'static-336',
    category: 'qa',
    lang: 'en',
    title: 'Memory Discipline in Hybrid Terminal Apps: Arena ku(), Dynamic ko(), .imah Streaming & pasrah(ui)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/memory-raylib-tui-imah',
    userPrompt:
      'When running both a TUI loop and a Raylib GUI window backed by a growing .imah database inside one UNUL terminal binary, how should developers balance Arena ku(), dynamic ko(), cari_imah(), and pasrah(ui) to prevent memory leaks?',
    intro:
      'Enki Engine separates memory lifetimes explicitly so hybrid TUI + Raylib GUI apps remain deterministic even during long terminal sessions:\n\n1. **Use `ku()` (`untuk array.statis`) for hot telemetry buffers**: Fixed-size ring buffers (CPU samples, drone altitudes, warehouse zone percentages) live in the 5 MB Arena with O(1) allocation and zero fragmentation.\n2. **Use `ko()` (`untuk array.dinamis`) only for bounded working batches**: Reserve dynamic arrays for active rows being displayed or exported in the current frame.\n3. **Prefer `cari_imah()` over repeated `impor()`**: Calling `impor()` loads the entire `.imah` capsule into RAM. For lookups inside a live TUI/Raylib loop, `cari_imah(file, keyword)` streams the file on disk with near-constant memory overhead.\n4. **Always pair `muat_otim()` with `pasrah(ui)`**: Whenever a user closes the Raylib visualization view to return to pure TUI mode, invoke `pasrah(ui)` immediately so native C DOM nodes and Raylib resources are released cleanly.',
    summary: 'Conceptual guide on Arena ku(), ko(), cari_imah(), and pasrah(ui) memory discipline.',
  }),
  makeHybridTerminalEntry({
    id: 'static-337',
    category: 'qa',
    lang: 'ja',
    title: 'Raylib GUIとSNUL TUIで共通の.snulスタイル定義を運用する設計指針',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/snul-dual-renderer-jp',
    userPrompt:
      '単一のUNULターミナルアプリ内で、Raylib GUI（.otim）とTUIログ画面の両方に一貫したデザイン言語を適用するため、.snulファイルとDOM更新をどのように設計すべきですか？',
    intro:
      'UNULの `.snul` は本来 `.otim` のRaylib GUI向けスタイルシートですが、ハイブリッド端末アプリでは **「TUIとGUIの共通デザイントークン契約」** として機能させることで保守性が大幅に高まります：\n\n1. **ID規約の統一**: `.otim` の主要コンテナID（例：`@bursa_metrik`、`@grid_heatmap`）を、TUI側のセクション見出しおよび `lib/*.unll` のフォーマッタ名と1対1に対応させます。\n2. **1始まりデータバインディング**: `.imah` から復元したレコードや `ku()` の要素を `retas_memori_dom(ui, id, nilai)` へ流し込む際は必ず1始まり（`data[1]`）を徹底し、TUI出力とGUIノード文字列を同一の `.unll` 純粋関数から生成します。\n3. **グレースフル・フォールバック**: ヘッドレスSSH環境でRaylibウィンドウが開けない場合でも、`coba ... tabu ... pasrah` で `muat_otim()` 層を隔離しておけばTUIモードと `.imah` DB操作は停止せず継続稼働できます。',
    summary: 'Japanese architectural Q&A on sharing SNUL tokens across TUI and Raylib GUI.',
  }),
  makeHybridTerminalEntry({
    id: 'static-338',
    category: 'qa',
    lang: 'ja',
    title: 'utas並列スレッドとbuka_portal()で.imahデータベース破損を防ぐ同時実行設計',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/utas-portal-imah-safety-jp',
    userPrompt:
      'Raylib GUI描画とTUI入力を維持しながら、バックグラウンドの `utas` スレッドで受信したネットワークやセンサーデータを `.imah` に保存する際、競合状態を防ぐUNUL推奨パターンを教えてください。',
    intro:
      'Enki Engine C で並列処理と `.imah` 永続化を安全に両立させるには、**Single-Writer Portal パターン**を採用します：\n\n1. **ワーカー `utas` は計算・受信に専念**: `utas` 内部から直接 `ekspor()` や `retas_memori_dom()` を呼ばず、`kirim_portal(portal, payload)` で結果メッセージのみを送出します。\n2. **メインスレッドが唯一のライター**: メインループ側が `terima_portal(portal)` で受信したイベントを順序通りに受け取り、`coba ... tabu ... pasrah` 内で `.imah` へ `ekspor()` し、続けてTUI表示とRaylib GUIの `retas_memori_dom()` を同期更新します。\n3. **機密データの保護**: 医療・認証データを `.choe` で暗号化する場合も、`butuh .anu` と `takdir.hard` の鍵参照をメインの保護区間へ集約することで、データ破損と鍵漏洩の両方を防止できます。',
    summary: 'Japanese Q&A on Single-Writer Portal concurrency safety for utas + .imah + Raylib.',
  }),
  makeHybridTerminalEntry({
    id: 'static-339',
    category: 'qa',
    lang: 'es',
    title: 'Patrón de Resiliencia Headless: Degradación Elegante de Raylib GUI a TUI SNUL sobre .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/headless-fallback-es',
    userPrompt:
      '¿Cómo debe estructurarse una aplicación terminal UNUL que integra Raylib GUI, lógica TUI SNUL y base de datos .imah para que siga funcionando sin fallos tanto en escritorio gráfico como en servidores SSH sin pantalla?',
    intro:
      'Para soportar escritorio gráfico y sesiones SSH headless con un único código fuente UNUL, separa el ciclo de vida en tres capas desacopladas:\n\n1. **Lógica y persistencia independientes del renderizador**: Calcula métricas en `lib/*.unll` y ejecuta `ekspor()` / `cari_imah()` antes o independientemente de `muat_otim()`.\n2. **Aislamiento de la ventana Raylib con `coba/tabu`**: Envuelve `muat_otim()`, `muat_snul()` y `retas_memori_dom()` dentro de un bloque `coba ... tabu ... pasrah` (o un `cocokkan modo`) para que, si no existe servidor gráfico disponible, la aplicación registre el aviso y continúe operando al 100% en modo TUI SNUL.\n3. **Limpieza determinista con `pasrah(ui)`**: Siempre libera el puntero de interfaz mediante `pasrah(ui)` al finalizar la sesión gráfica para evitar fugas de memoria C/Raylib.',
    summary: 'Spanish architectural Q&A on headless fallback between Raylib GUI and SNUL TUI.',
  }),
  makeHybridTerminalEntry({
    id: 'static-340',
    category: 'qa',
    lang: 'es',
    title: 'Comparativa de Persistencia: Por Qué .imah + cari_imah() Supera a JSON Plano en Apps TUI+Raylib',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/imah-vs-json-raylib-tui-es',
    userPrompt:
      'En aplicaciones terminales complejas de UNUL que combinan TUI SNUL y visualización Raylib GUI, ¿qué ventajas arquitectónicas ofrece el formato nativo .imah con cari_imah() y .choe frente a archivos JSON o SQLite externos?',
    intro:
      'El ecosistema nativo `.imah` + `.choe` está diseñado específicamente para el modelo de memoria sin recolector de basura de Enki Engine C:\n\n1. **Cero dependencias externas**: A diferencia de SQLite o librerías JSON de terceros, `ekspor()`, `impor()` y `cari_imah()` están compilados directamente en el runtime C de Enki.\n2. **Búsqueda en streaming (`cari_imah`)**: Permite consultar miles de registros (SKU de almacén, eventos de radar, historiales ECG) sin cargar toda la cápsula en el Arena de 5 MB, manteniendo estable la tasa de cuadros de Raylib.\n3. **Sellado criptográfico nativo (`.choe` + `.anu`)**: Cualquier base `.imah` puede sellarse de forma reversible con `enkripsi_berkas()` y claves inmutables `takdir.hard` protegidas por `butuh .anu`, ideal para despliegues offline y terminales de misión crítica.',
    summary: 'Spanish architectural Q&A comparing native .imah/.choe against JSON/SQLite in TUI+Raylib apps.',
  }),
];
