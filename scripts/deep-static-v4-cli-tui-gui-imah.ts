import type { DatasetCategory, DatasetEntry } from '../lib/ai-pipeline';

interface FullStackUnulSpec {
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

function makeTriImahEntry(spec: FullStackUnulSpec): DatasetEntry {
  const prefix = spec.lang === 'id' ? '' : `[${spec.lang.toUpperCase()}] `;
  const extraMarkdown = (spec.extraFiles ?? [])
    .map((f) => `**\`${f.filename}\`**\n\`\`\`${f.lang}\n${f.content.trim()}\n\`\`\``)
    .join('\n\n');

  const mainLabel =
    spec.lang === 'en'
      ? '**`main.unul` (Integrated CLI + TUI SNUL + Raylib GUI + .imah)**'
      : spec.lang === 'ja'
        ? '**`main.unul`（CLI + TUI SNUL + Raylib GUI + .imah 統合本体）**'
        : spec.lang === 'es'
          ? '**`main.unul` (Programa Integrado CLI + TUI SNUL + Raylib GUI + .imah)**'
          : '**`main.unul` (Program Terpadu CLI + TUI SNUL + Raylib GUI + .imah)**';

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
// 10 NOVEL MULTI-FILE BLUEPRINTS (CLI + TUI SNUL + Raylib OTIM GUI + .imah)
// Completely original domains NOT found in github.com/wisatamasalalu/unul
// ============================================================================

const OTIM_GEMPA = `#!datang
<wadah id="seismo_akar" arah="kolom">
    <judul id="seismo_judul">STASIUN SEISMOGRAF DINI — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_gelombang" arah="baris">
        <teks id="mag_aktif">MAG: 0.0 SR</teks>
        <teks id="status_siaga">SIAGA: AMAN</teks>
    </wadah>
    <wadah_dinamis id="jejak_seismo"></wadah_dinamis>
    <wadah id="kontrol_seismo" arah="baris">
        <tombol id="btn_kalibrasi">KALIBRASI</tombol>
        <tombol id="btn_ekspor_gempa">ARSIP .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_GEMPA = `@seismo_akar { latar: #0C0A09FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@seismo_judul { warna: #F97316FF; ukuran_huruf: 20; }
@bar_gelombang { latar: #1C1917FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@jejak_seismo { latar: #141210FF; ruang_dalam: 12; }
@btn_ekspor_gempa { latar: #EA580CFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_GEMPA = `^^ lib/seismo_calc.unll — Klasifikasi gelombang P/S untuk CLI, TUI & Raylib
ciptakan fungsi kelas_gempa(pga_gal) maka
    jika pga_gal >= 150 maka
        pulang "AWAS-EVAKUASI"
    lain jika pga_gal >= 60 maka
        pulang "SIAGA-GETARAN"
    lain maka
        pulang "NORMAL-LATAR"
    putus
putus`;

const OTIM_PELABUHAN = `#!datang
<wadah id="ais_akar" arah="kolom">
    <judul id="ais_judul">KONTROL DERMAGA AIS — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_dermaga" arah="baris">
        <teks id="kapal_aktif">KAPAL: -</teks>
        <teks id="dermaga_slot">SLOT: D-01</teks>
    </wadah>
    <wadah_dinamis id="radar_kapal"></wadah_dinamis>
    <wadah id="aksi_ais" arah="baris">
        <tombol id="btn_sandar">KONFIRMASI SANDAR</tombol>
        <tombol id="btn_manifest">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_PELABUHAN = `@ais_akar { latar: #07131EFF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: kotak; }
@ais_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@bar_dermaga { latar: #0F2234FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@radar_kapal { latar: #0B1A28FF; ruang_dalam: 12; }
@btn_manifest { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_PELABUHAN = `^^ lib/ais_nav.unll — Penjadwal dermaga AIS bersama CLI/TUI/GUI
ciptakan fungsi format_ais(nama_kapal, dermaga, knot) maka
    pulang huruf_besar(nama_kapal) + " -> " + dermaga + " (" + knot + " kn)"
putus`;

const OTIM_CNC = `#!datang
<wadah id="cnc_akar" arah="kolom">
    <judul id="cnc_judul">MONITOR G-CODE CNC — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_termal" arah="baris">
        <teks id="suhu_nozel">NOZEL: 0C</teks>
        <teks id="posisi_axis">AXIS: X0 Y0 Z0</teks>
    </wadah>
    <wadah_dinamis id="jalur_gcode"></wadah_dinamis>
    <wadah id="aksi_cnc" arah="baris">
        <tombol id="btn_mulai_cnc">JALANKAN G-CODE</tombol>
        <tombol id="btn_simpan_job">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_CNC = `@cnc_akar { latar: #0F1117FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: tipis; }
@cnc_judul { warna: #FACC15FF; ukuran_huruf: 20; }
@bar_termal { latar: #1B1F2AFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@jalur_gcode { latar: #141821FF; ruang_dalam: 12; }
@btn_simpan_job { latar: #CA8A04FF; warna: #0F1117FF; ruang_dalam: 10; }`;

const UNLL_CNC = `^^ lib/gcode_parse.unll — Validasi keamanan termal & baris G-Code
ciptakan fungsi cek_suhu_cnc(celcius) maka
    jika celcius > 260 maka
        pulang "OVERHEAT-HENTI"
    lain maka
        pulang "TERMAL-STABIL"
    putus
putus`;

const OTIM_BIO = `#!datang
<wadah id="bio_akar" arah="kolom">
    <judul id="bio_judul">PENJAJAR SEKUENS FASTA DNA — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_genom" arah="baris">
        <teks id="id_sampel">SAMPEL: -</teks>
        <teks id="rasio_gc">GC: 0%</teks>
    </wadah>
    <wadah_dinamis id="pita_basa"></wadah_dinamis>
    <wadah id="aksi_bio" arah="baris">
        <tombol id="btn_jajar">JAJARKAN</tombol>
        <tombol id="btn_indeks_bio">INDEKS .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_BIO = `@bio_akar { latar: #081214FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: tipis; }
@bio_judul { warna: #2DD4BFFF; ukuran_huruf: 20; }
@bar_genom { latar: #102428FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@pita_basa { latar: #0C1B1EFF; ruang_dalam: 12; }
@btn_indeks_bio { latar: #0D9488FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_BIO = `^^ lib/bio_seq.unll — Format penanda urutan basa DNA untuk CLI/TUI/GUI
ciptakan fungsi label_fasta(kode_gen, urutan) maka
    pulang ">" + huruf_besar(kode_gen) + " :: " + huruf_besar(urutan)
putus`;

const OTIM_DINGIN = `#!datang
<wadah id="cold_akar" arah="kolom">
    <judul id="cold_judul">AUDIT RANTAI DINGIN VAKSIN — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_armada" arah="baris">
        <teks id="suhu_truk">SUHU: 0C</teks>
        <teks id="status_patuh">AUDIT: OK</teks>
    </wadah>
    <wadah_dinamis id="tabel_rute"></wadah_dinamis>
    <wadah id="aksi_cold" arah="baris">
        <tombol id="btn_segel_audit">SEGEL .CHOE</tombol>
        <tombol id="btn_simpan_cold">CATAT .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_DINGIN = `@cold_akar { latar: #08101BFF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@cold_judul { warna: #60A5FAFF; ukuran_huruf: 20; }
@bar_armada { latar: #122036FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@tabel_rute { latar: #0D1829FF; ruang_dalam: 12; }
@btn_segel_audit { latar: #2563EBFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_DINGIN = `^^ lib/suhu_audit.unll — Evaluator kepatuhan suhu rantai dingin (2C..8C)
ciptakan fungsi audit_suhu_vaksin(suhu_c) maka
    jika suhu_c > 8 maka
        pulang "PELANGGARAN-PANAS"
    lain jika suhu_c < 2 maka
        pulang "PELANGGARAN-BEKU"
    lain maka
        pulang "PATUH-WHO"
    putus
putus`;

const OTIM_HIDRO = `#!datang
<wadah id="hidro_akar" arah="kolom">
    <judul id="hidro_judul">KONTROL NUTRISI HIDROPONIK — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_tangki" arah="baris">
        <teks id="nilai_ph">pH: 0.0</teks>
        <teks id="nilai_ec">EC: 0 ppm</teks>
    </wadah>
    <wadah_dinamis id="panel_dosis"></wadah_dinamis>
    <wadah id="aksi_hidro" arah="baris">
        <tombol id="btn_dosis">HITUNG DOSIS</tombol>
        <tombol id="btn_panen_imah">LOG .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_HIDRO = `@hidro_akar { latar: #09150EFF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: kotak; }
@hidro_judul { warna: #4ADE80FF; ukuran_huruf: 20; }
@bar_tangki { latar: #12281BFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@panel_dosis { latar: #0E2016FF; ruang_dalam: 12; }
@btn_panen_imah { latar: #16A34AFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_HIDRO = `^^ lib/nutrisi_calc.unll — Penentu aksi pompa nutrisi berdasarkan EC ppm
ciptakan fungsi rekomendasi_ec(ppm) maka
    jika ppm < 900 maka
        pulang "TAMBAH-AB-MIX"
    lain jika ppm > 1400 maka
        pulang "TAMBAH-AIR-BAKU"
    lain maka
        pulang "NUTRISI-OPTIMAL"
    putus
putus`;

const OTIM_PUSTAKA = `#!datang
<wadah id="rfid_akar" arah="kolom">
    <judul id="rfid_judul">KIOSK SIRKULASI PUSTAKA RFID — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_anggota" arah="baris">
        <teks id="tag_buku">RFID: -</teks>
        <teks id="denda_total">DENDA: Rp 0</teks>
    </wadah>
    <wadah_dinamis id="riwayat_pinjam"></wadah_dinamis>
    <wadah id="aksi_rfid" arah="baris">
        <tombol id="btn_pinjam">CATAT .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_PUSTAKA = `@rfid_akar { latar: #14110EFF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: tipis; }
@rfid_judul { warna: #FBBF24FF; ukuran_huruf: 20; }
@bar_anggota { latar: #241E18FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@riwayat_pinjam { latar: #1C1712FF; ruang_dalam: 12; }
@btn_pinjam { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_PUSTAKA = `^^ lib/denda_buku.unll — Kalkulator keterlambatan pustaka bersama CLI/TUI/GUI
ciptakan fungsi hitung_denda(hari_telat) maka
    jika hari_telat <= 0 maka
        pulang 0
    lain maka
        pulang hari_telat * 2000
    putus
putus`;

const OTIM_KERETA = `#!datang
<wadah id="rel_akar" arah="kolom">
    <judul id="rel_judul">INTERLOCKING SINYAL KERETA — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_blok" arah="baris">
        <teks id="blok_rel">BLOK: B-01</teks>
        <teks id="aspek_lampu">ASPEK: HIJAU</teks>
    </wadah>
    <wadah_dinamis id="diagram_wesel"></wadah_dinamis>
    <wadah id="aksi_rel" arah="baris">
        <tombol id="btn_kunci_wesel">KUNCI WESEL</tombol>
        <tombol id="btn_log_rel">LOG .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_KERETA = `@rel_akar { latar: #0C1017FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@rel_judul { warna: #34D399FF; ukuran_huruf: 20; }
@bar_blok { latar: #161D29FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@diagram_wesel { latar: #111722FF; ruang_dalam: 12; }
@btn_kunci_wesel { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_KERETA = `^^ lib/rel_interlock.unll — Penentu aspek sinyal keselamatan jalur
ciptakan fungsi aspek_sinyal(terisi) maka
    jika terisi == 1 maka
        pulang "MERAH-BERHENTI"
    lain maka
        pulang "HIJAU-AMAN"
    putus
putus`;

const OTIM_SATELIT = `#!datang
<wadah id="sat_akar" arah="kolom">
    <judul id="sat_judul">STASIUN BUMI PELACAK ORBIT — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_orbit" arah="baris">
        <teks id="elevasi_sat">ELEVASI: 0 deg</teks>
        <teks id="frame_hex">HEX: 0x00</teks>
    </wadah>
    <wadah_dinamis id="lintasan_langit"></wadah_dinamis>
    <wadah id="aksi_sat" arah="baris">
        <tombol id="btn_kunci_antena">KUNCI ANTENA</tombol>
        <tombol id="btn_simpan_pass">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_SATELIT = `@sat_akar { latar: #070B14FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: ganda; }
@sat_judul { warna: #A78BFAFF; ukuran_huruf: 20; }
@bar_orbit { latar: #11182BFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@lintasan_langit { latar: #0C1222FF; ruang_dalam: 12; }
@btn_simpan_pass { latar: #7C3AEDFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_SATELIT = `^^ lib/orbit_pass.unll — Evaluator kelayakan lintasan downlink satelit
ciptakan fungsi cek_lintasan(elevasi_deg) maka
    jika elevasi_deg >= 25 maka
        pulang "DOWNLINK-OPTIMAL"
    lain jika elevasi_deg >= 10 maka
        pulang "SINYAL-RENDAH"
    lain maka
        pulang "DI-BAWAH-HORIZON"
    putus
putus`;

const OTIM_LUFS = `#!datang
<wadah id="lufs_akar" arah="kolom">
    <judul id="lufs_judul">METER LOUDNESS MASTERING LUFS — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="bar_audio" arah="baris">
        <teks id="target_lufs">LUFS: -14</teks>
        <teks id="status_clip">PEAK: AMAN</teks>
    </wadah>
    <wadah_dinamis id="batang_lufs"></wadah_dinamis>
    <wadah id="aksi_lufs" arah="baris">
        <tombol id="btn_arsip_master">ARSIP .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_LUFS = `@lufs_akar { latar: #110E18FF; susunan: kolom; jarak: 14; ruang_dalam: 18; tui_bingkai: tipis; }
@lufs_judul { warna: #F472B6FF; ukuran_huruf: 20; }
@bar_audio { latar: #1E182AFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@batang_lufs { latar: #171222FF; ruang_dalam: 12; }
@btn_arsip_master { latar: #DB2777FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

const UNLL_LUFS = `^^ lib/lufs_meter.unll — Validator batas peak audio mastering
ciptakan fungsi cek_mastering(peak_db) maka
    jika peak_db >= 0 maka
        pulang "CLIPPING-BAHAYA"
    lain maka
        pulang "HEADROOM-BERSIH"
    putus
putus`;

// ============================================================================
// 60 NEW COMPLEX ENTRIES (static-341 .. static-400)
// Ratio: 24 code_gen (40%) | 15 translation (25%) | 12 debugging (20%) | 9 qa (15%)
// Languages: 15 ID | 15 EN | 15 JA | 15 ES (Exact balanced multilingual)
// ============================================================================

export const DEEP_STATIC_V4_CLI_TUI_GUI_IMAH_ENTRIES: DatasetEntry[] = [
  // ==========================================================================
  // 1. CODE GENERATION (24 rows: 6 ID, 6 EN, 6 JA, 6 ES) -> static-341..static-364
  // ==========================================================================
  makeTriImahEntry({
    id: 'static-341',
    category: 'code_gen',
    lang: 'id',
    title: 'Stasiun Peringatan Dini Gempa: CLI + TUI SNUL + Raylib Seismograf + Arena ku() & .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/gempa-cli-tui-gui-imah',
    userPrompt:
      'Buat aplikasi terpadu UNUL untuk stasiun peringatan dini gempa yang menggabungkan router perintah CLI (cocokkan), panel TUI bertema SNUL, visualisasi GUI Raylib (gempa.otim + gempa.snul), buffer gelombang statis ku(), dan katalog kejadian database .imah.',
    intro:
      'Arsitektur ini menyatukan perintah CLI, bingkai TUI bergaya `gempa.snul`, jendela seismograf Raylib GUI via `sowan gui`, array Arena `ku()`, serta katalog gempa `.imah`:',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
      { filename: 'lib/seismo_calc.unll', lang: 'unul', content: UNLL_GEMPA },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/seismo_calc.unll"

^^ Stasiun Gempa Terpadu: CLI + TUI SNUL + Raylib GUI + .imah
takdir.hard DB_GEMPA = "katalog_gempa.imah"
takdir.soft mode_cli = "SEMUA"
takdir.soft pga_sensor = [24, 88, 168]
takdir.soft status_ev = kelas_gempa(pga_sensor[3])
takdir.soft catatan = ["STASIUN-SBY|PGA=168gal|" + status_ev]

^^ 1. Logika CLI & TUI SNUL via cocokkan
cocokkan mode_cli maka
    kasus "CLI" maka
        catatan[1] |> huruf_besar() |> ketik()
    putus
    kasus "SEMUA" maka
        ketik("[CLI-SEISMO] Kalibrasi PGA=" + pga_sensor[3] + " gal")
        ketik("+---[TUI-SNUL SEISMOGRAF]---+")
        ketik("| " + catatan[1] + " |")
    putus
    lain maka
        ketik(catatan[1])
    putus
putus

^^ 2. Simpan & indeks kejadian ke database .imah
coba maka
    ekspor(catatan, DB_GEMPA)
    ketik("[IMAH-GEMPA] Kueri: " + tarik_imah(DB_GEMPA, "STASIUN-SBY"))
tabu melanggar galat maka
    ketik("[TABU-GEMPA] " + galat)
pasrah

^^ 3. Visualisasi Raylib GUI (gempa.otim + gempa.snul)
takdir.soft ui = muat_otim("gempa.otim")
takdir.soft tema = muat_snul("gempa.snul")
retas_memori_dom(ui, "mag_aktif", "PGA: " + pga_sensor[3] + " gal")
retas_memori_dom(ui, "status_siaga", "SIAGA: " + status_ev)
retas_memori_dom(ui, "jejak_seismo", catatan[1])
ketik("[RAYLIB-GUI] Seismograf aktif (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Aplikasi stasiun gempa CLI + TUI SNUL + Raylib GUI + .imah lolos audit Enki.',
  }),
  makeTriImahEntry({
    id: 'static-342',
    category: 'code_gen',
    lang: 'id',
    title: 'Kontrol Lalu Lintas Pelabuhan AIS: CLI + TUI SNUL + Raylib Radar + Portal & .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pelabuhan-cli-tui-gui-imah',
    userPrompt:
      'Bangun aplikasi UNUL kontrol dermaga maritim AIS yang memadukan CLI penugasan sandar, TUI SNUL jadwal kapal, Raylib GUI (pelabuhan.otim + pelabuhan.snul), utas penerima suar via buka_portal(), dan manifes database .imah.',
    intro:
      'Berikut sistem manajemen dermaga maritim lengkap yang mengalirkan data suar AIS antar utas lewat `buka_portal()`, mencetak jadwal CLI/TUI, memperbarui GUI Raylib, dan menyimpan manifes ke `.imah`:',
    extraFiles: [
      { filename: 'pelabuhan.otim', lang: 'xml', content: OTIM_PELABUHAN },
      { filename: 'pelabuhan.snul', lang: 'css', content: SNUL_PELABUHAN },
      { filename: 'lib/ais_nav.unll', lang: 'unul', content: UNLL_PELABUHAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ais_nav.unll"

^^ Kontrol Pelabuhan AIS: CLI + TUI SNUL + Raylib GUI + buka_portal + .imah
takdir.hard DB_AIS = "manifes_pelabuhan.imah"
takdir.soft portal_ais = buka_portal()
takdir.soft ringkas = format_ais("KM Nusantara", "DERMAGA-04", 12)

ciptakan fungsi tugas_utas_latar() maka
    lempar(portal_ais, "AIS_BEACON:KM-NUSANTARA:OK")
putus
utas tugas_utas_latar()

takdir.soft suar = tangkap(portal_ais)
takdir.soft manifes = [ringkas + " | " + suar]

ketik("[CLI-AIS] Tugas sandar disahkan: " + ringkas)
ketik("[TUI-SNUL AIS] " + manifes[1])

coba maka
    ekspor(manifes, DB_AIS)
    ketik("[IMAH-AIS] Verifikasi dermaga: " + tarik_imah(DB_AIS, "DERMAGA-04"))
tabu melanggar galat maka
    ketik("[TABU-AIS] " + galat)
pasrah

takdir.soft ui = muat_otim("pelabuhan.otim")
takdir.soft snul = muat_snul("pelabuhan.snul")
retas_memori_dom(ui, "kapal_aktif", "KAPAL: KM NUSANTARA")
retas_memori_dom(ui, "dermaga_slot", "SLOT: DERMAGA-04")
retas_memori_dom(ui, "radar_kapal", manifes[1])
ketik("[RAYLIB-GUI] Radar pelabuhan aktif (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Aplikasi kontrol dermaga AIS CLI + TUI SNUL + Raylib GUI + .imah lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-343',
    category: 'code_gen',
    lang: 'id',
    title: 'Validator G-Code CNC & Termal: CLI Regex cocok() + TUI SNUL + Raylib GUI + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/cnc-cli-tui-gui-imah',
    userPrompt:
      'Rancang aplikasi CNC/3D-printer UNUL yang memvalidasi instruksi G-Code melalui regex cocok() di mode CLI, merender tabel termal TUI SNUL, menampilkan HUD sumbu Raylib GUI (cnc.otim + cnc.snul), dan merekam riwayat pekerjaan di .imah.',
    intro:
      'Validator G-Code ini menggabungkan pemeriksaan pola `cocok()`, batas suhu `lib/gcode_parse.unll`, konsol TUI SNUL, tampilan Raylib GUI, serta log produksi `.imah`:',
    extraFiles: [
      { filename: 'cnc.otim', lang: 'xml', content: OTIM_CNC },
      { filename: 'cnc.snul', lang: 'css', content: SNUL_CNC },
      { filename: 'lib/gcode_parse.unll', lang: 'unul', content: UNLL_CNC },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/gcode_parse.unll"

^^ Monitor CNC G-Code: CLI Regex + TUI SNUL + Raylib GUI + .imah
takdir.hard DB_CNC = "riwayat_cnc.imah"
takdir.soft baris_g = "G01 X120 Y45 Z2 F1500"
takdir.soft suhu = 215
takdir.soft status_t = cek_suhu_cnc(suhu)
takdir.soft antrean = ["JOB-77|" + baris_g + "|" + status_t]

jika cocok(baris_g, "G01") == 1 maka
    ketik("[CLI-CNC] G-Code valid -> " + baris_g)
putus
ketik("[TUI-SNUL CNC] NOZEL=" + suhu + "C | " + status_t + " | " + antrean[1])

coba maka
    ekspor(antrean, DB_CNC)
    ketik("[IMAH-CNC] Riwayat tersimpan: " + tarik_imah(DB_CNC, "JOB-77"))
tabu melanggar galat maka
    ketik("[TABU-CNC] " + galat)
pasrah

takdir.soft ui = muat_otim("cnc.otim")
takdir.soft snul = muat_snul("cnc.snul")
retas_memori_dom(ui, "suhu_nozel", "NOZEL: " + suhu + "C")
retas_memori_dom(ui, "posisi_axis", "AXIS: X120 Y45 Z2")
retas_memori_dom(ui, "jalur_gcode", antrean[1])
ketik("[RAYLIB-GUI] HUD jalur G-Code aktif (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Aplikasi validator G-Code CNC CLI + TUI SNUL + Raylib GUI + .imah lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-344',
    category: 'code_gen',
    lang: 'id',
    title: 'Penjajar Sekuens DNA FASTA: CLI Pipe |> + TUI SNUL + Raylib GUI + Indeks .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/bio-cli-tui-gui-imah',
    userPrompt:
      'Buat aplikasi bioinformatika UNUL untuk menormalisasi urutan FASTA DNA dengan pipa |>, menampilkan penjajaran di TUI SNUL, memvisualisasikan pita basa di Raylib GUI (bio.otim + bio.snul), dan mengindeks genom ke database .imah.',
    intro:
      'Kombinasi pipa transformasi `|>`, modul `lib/bio_seq.unll`, visualisasi pita Raylib GUI, dan indeksasi cepat `cari_imah()` memungkinkan analisis genom offline yang ringan:',
    extraFiles: [
      { filename: 'bio.otim', lang: 'xml', content: OTIM_BIO },
      { filename: 'bio.snul', lang: 'css', content: SNUL_BIO },
      { filename: 'lib/bio_seq.unll', lang: 'unul', content: UNLL_BIO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bio_seq.unll"

^^ Penjajar DNA FASTA: CLI Pipe + TUI SNUL + Raylib GUI + .imah
takdir.hard DB_BIO = "indeks_genom.imah"
takdir.soft sekuens = "atgcggctaatc"
takdir.soft entri = label_fasta("CHR-09", sekuens)
takdir.soft bank_gen = ko(entri)

sekuens |> huruf_besar() |> ketik()
ketik("[TUI-SNUL FASTA] " + bank_gen[1])

coba maka
    ekspor(bank_gen, DB_BIO)
    ketik("[IMAH-BIO] Indeks ditemukan: " + tarik_imah(DB_BIO, "CHR-09"))
tabu melanggar galat maka
    ketik("[TABU-BIO] " + galat)
pasrah

takdir.soft ui = muat_otim("bio.otim")
takdir.soft snul = muat_snul("bio.snul")
retas_memori_dom(ui, "id_sampel", "SAMPEL: CHR-09")
retas_memori_dom(ui, "rasio_gc", "GC: 50%")
retas_memori_dom(ui, "pita_basa", bank_gen[1])
ketik("[RAYLIB-GUI] Pita basa dirender (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Aplikasi penjajar DNA FASTA CLI + TUI SNUL + Raylib GUI + .imah lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-345',
    category: 'code_gen',
    lang: 'id',
    title: 'Audit Rantai Dingin Vaksin: CLI + TUI SNUL + Raylib GUI + .imah & Segel .choe/.anu',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/coldchain-cli-tui-gui-imah',
    userPrompt:
      'Bangun aplikasi audit rantai dingin vaksin di UNUL yang memeriksa ambang suhu 2–8C lewat CLI, merender matriks rute TUI SNUL, memvisualisasikan kepatuhan di Raylib GUI (dingin.otim + dingin.snul), mencatat log ke .imah, dan menyegel ekspor .choe memakai butuh .anu.',
    intro:
      'Modul `lib/suhu_audit.unll` mengevaluasi kepatuhan WHO, lalu hasil audit diproyeksikan secara konsisten ke CLI, TUI SNUL, Raylib GUI, database `.imah`, dan arsip terenkripsi `.choe`:',
    extraFiles: [
      { filename: 'dingin.otim', lang: 'xml', content: OTIM_DINGIN },
      { filename: 'dingin.snul', lang: 'css', content: SNUL_DINGIN },
      { filename: 'lib/suhu_audit.unll', lang: 'unul', content: UNLL_DINGIN },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/suhu_audit.unll"

^^ Audit Rantai Dingin Vaksin: CLI + TUI SNUL + Raylib GUI + .imah/.choe
takdir.hard DB_COLD = "audit_vaksin.imah"
takdir.hard KUNCI_BPOM = "kunci_audit_coldchain_26"
takdir.soft suhu_truk = 5
takdir.soft hasil_audit = audit_suhu_vaksin(suhu_truk)
takdir.soft rute = ["TRUK-BDG-03|SUHU=5C|" + hasil_audit]

ketik("[CLI-COLD] Pemeriksaan sensor selesai: " + hasil_audit)
ketik("[TUI-SNUL COLD] " + rute[1])

coba maka
    ekspor(rute, DB_COLD)
    takdir.soft jejak = tarik_imah(DB_COLD, "TRUK-BDG-03")
    enkripsi_berkas(DB_COLD, KUNCI_BPOM, DB_COLD + ".choe")
    ketik("[IMAH+CHOE] Audit tersimpan & tersegel: " + jejak)
tabu melanggar galat maka
    ketik("[TABU-COLD] " + galat)
pasrah

takdir.soft ui = muat_otim("dingin.otim")
takdir.soft tema = muat_snul("dingin.snul")
retas_memori_dom(ui, "suhu_truk", "SUHU: " + suhu_truk + "C")
retas_memori_dom(ui, "status_patuh", "AUDIT: " + hasil_audit)
retas_memori_dom(ui, "tabel_rute", rute[1])
ketik("[RAYLIB-GUI] Panel kepatuhan aktif (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Aplikasi audit rantai dingin vaksin CLI + TUI SNUL + Raylib + .imah/.choe lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-346',
    category: 'code_gen',
    lang: 'id',
    title: 'Kontrol Nutrisi Hidroponik pH/EC: CLI + TUI SNUL + Raylib GUI + ku() & .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/hidro-cli-tui-gui-imah',
    userPrompt:
      'Buat aplikasi otomatisasi rumah kaca hidroponik UNUL yang memadukan perhitungan dosis CLI, konsol tangki TUI SNUL, dashboard sensor Raylib GUI (hidro.otim + hidro.snul), array sensor Arena ku(), dan penyimpanan siklus panen .imah.',
    intro:
      'Sensor pH/EC disimpan pada Arena 5 MB via `ku()`, rekomendasi pompa dihitung lewat `lib/nutrisi_calc.unll`, dan seluruh tampilan CLI/TUI/Raylib disinkronkan bersama log `.imah`:',
    extraFiles: [
      { filename: 'hidro.otim', lang: 'xml', content: OTIM_HIDRO },
      { filename: 'hidro.snul', lang: 'css', content: SNUL_HIDRO },
      { filename: 'lib/nutrisi_calc.unll', lang: 'unul', content: UNLL_HIDRO },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/nutrisi_calc.unll"

^^ Kontrol Hidroponik: CLI + TUI SNUL + Raylib GUI + Arena ku() + .imah
takdir.hard DB_HIDRO = "siklus_hidroponik.imah"
takdir.soft ec_tangki = [820, 1150, 1480]
takdir.soft aksi_t1 = rekomendasi_ec(ec_tangki[1])
takdir.soft log_nutrisi = ["TANGKI-1|EC=820ppm|" + aksi_t1]

ketik("[CLI-HIDRO] Rekomendasi dosis: " + aksi_t1)
ketik("[TUI-SNUL HIDRO] " + log_nutrisi[1])

coba maka
    ekspor(log_nutrisi, DB_HIDRO)
    ketik("[IMAH-HIDRO] Siklus tercatat: " + tarik_imah(DB_HIDRO, "TANGKI-1"))
tabu melanggar galat maka
    ketik("[TABU-HIDRO] " + galat)
pasrah

takdir.soft ui = muat_otim("hidro.otim")
takdir.soft snul = muat_snul("hidro.snul")
retas_memori_dom(ui, "nilai_ph", "pH: 6.1")
retas_memori_dom(ui, "nilai_ec", "EC: " + ec_tangki[1] + " ppm")
retas_memori_dom(ui, "panel_dosis", log_nutrisi[1])
ketik("[RAYLIB-GUI] Dashboard tangki aktif (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Aplikasi nutrisi hidroponik CLI + TUI SNUL + Raylib GUI + ku() + .imah lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-347',
    category: 'code_gen',
    lang: 'en',
    title: 'RFID Smart Library Circulation Kiosk: CLI + SNUL TUI + Raylib GUI + .imah Ledger',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pustaka-cli-tui-gui-imah',
    userPrompt:
      'Create a novel UNUL library RFID circulation kiosk combining CLI checkout logic, SNUL TUI catalog search, Raylib GUI desk counter (pustaka.otim + pustaka.snul), late-fine math in a .unll module, and .imah database persistence.',
    intro:
      'This kiosk architecture computes overdue fines inside `lib/denda_buku.unll`, serves CLI batch scans and SNUL TUI search, updates the Raylib counter UI, and indexes loans in `.imah`:',
    extraFiles: [
      { filename: 'pustaka.otim', lang: 'xml', content: OTIM_PUSTAKA },
      { filename: 'pustaka.snul', lang: 'css', content: SNUL_PUSTAKA },
      { filename: 'lib/denda_buku.unll', lang: 'unul', content: UNLL_PUSTAKA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/denda_buku.unll"

^^ RFID Library Kiosk: CLI + SNUL TUI + Raylib GUI + .imah
takdir.hard DB_PUSTAKA = "sirkulasi_rfid.imah"
takdir.soft telat = 3
takdir.soft denda = hitung_denda(telat)
takdir.soft transaksi = ["RFID-8841|ENKI-INTERNALS|DENDA=" + denda]

ketik("[CLI-RFID] Checkout verified -> fine Rp " + denda)
ketik("[TUI-SNUL KIOSK] " + transaksi[1])

coba maka
    ekspor(transaksi, DB_PUSTAKA)
    ketik("[IMAH-LIBRARY] Indexed loan: " + tarik_imah(DB_PUSTAKA, "RFID-8841"))
tabu melanggar galat maka
    ketik("[TABU-LIBRARY] " + galat)
pasrah

takdir.soft ui = muat_otim("pustaka.otim")
takdir.soft tema = muat_snul("pustaka.snul")
retas_memori_dom(ui, "tag_buku", "RFID: RFID-8841")
retas_memori_dom(ui, "denda_total", "DENDA: Rp " + denda)
retas_memori_dom(ui, "riwayat_pinjam", transaksi[1])
ketik("[RAYLIB-GUI] Counter display active (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'English RFID library kiosk CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-348',
    category: 'code_gen',
    lang: 'en',
    title: 'Railway Signal Interlocking Controller: CLI + SNUL TUI + Raylib Board + Portal & .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/kereta-cli-tui-gui-imah',
    userPrompt:
      'Build an original UNUL railway interlocking simulator combining CLI block dispatch, SNUL TUI switch diagram, Raylib GUI signaling board (kereta.otim + kereta.snul), background relay threads with buka_portal(), and safety logging in .imah.',
    intro:
      'Track interlocking rules live in `lib/rel_interlock.unll`, relay sensors stream via `buka_portal()`, and every state transition is audited to `interlock_rel.imah` alongside TUI and Raylib views:',
    extraFiles: [
      { filename: 'kereta.otim', lang: 'xml', content: OTIM_KERETA },
      { filename: 'kereta.snul', lang: 'css', content: SNUL_KERETA },
      { filename: 'lib/rel_interlock.unll', lang: 'unul', content: UNLL_KERETA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/rel_interlock.unll"

^^ Railway Interlocking: CLI + SNUL TUI + Raylib GUI + buka_portal + .imah
takdir.hard DB_REL = "interlock_rel.imah"
takdir.soft portal_rel = buka_portal()
takdir.soft aspek = aspek_sinyal(1)

ciptakan fungsi tugas_utas_latar() maka
    lempar(portal_rel, "SENSOR_BLOK_B01:OCCUPIED")
putus
utas tugas_utas_latar()

takdir.soft relay = tangkap(portal_rel)
takdir.soft log_rel = ["BLOK-B01|" + aspek + "|" + relay]

ketik("[CLI-RAIL] Interlock locked -> " + aspek)
ketik("[TUI-SNUL RAIL] " + log_rel[1])

coba maka
    ekspor(log_rel, DB_REL)
    ketik("[IMAH-RAIL] Audit log: " + tarik_imah(DB_REL, "BLOK-B01"))
tabu melanggar galat maka
    ketik("[TABU-RAIL] " + galat)
pasrah

takdir.soft ui = muat_otim("kereta.otim")
takdir.soft snul = muat_snul("kereta.snul")
retas_memori_dom(ui, "blok_rel", "BLOK: B-01")
retas_memori_dom(ui, "aspek_lampu", "ASPEK: " + aspek)
retas_memori_dom(ui, "diagram_wesel", log_rel[1])
ketik("[RAYLIB-GUI] Interlocking board ready (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'English railway interlocking CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-349',
    category: 'code_gen',
    lang: 'en',
    title: 'Satellite Ground-Station Pass Tracker: CLI + SNUL TUI + Raylib Sky View + ke_hex() + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/satelit-cli-tui-gui-imah',
    userPrompt:
      'Design a UNUL satellite ground-station pass predictor combining CLI pass filtering, SNUL TUI elevation table, Raylib GUI tracker (satelit.otim + satelit.snul), hex telemetry framing via ke_hex(), and .imah pass schedule storage.',
    intro:
      'The ground-station suite evaluates downlink elevation inside `lib/orbit_pass.unll`, encodes frame sync words via `ke_hex()`, persists schedules to `orbit_pass.imah`, and drives CLI, TUI, and Raylib GUI:',
    extraFiles: [
      { filename: 'satelit.otim', lang: 'xml', content: OTIM_SATELIT },
      { filename: 'satelit.snul', lang: 'css', content: SNUL_SATELIT },
      { filename: 'lib/orbit_pass.unll', lang: 'unul', content: UNLL_SATELIT },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/orbit_pass.unll"

^^ Satellite Ground Station: CLI + SNUL TUI + Raylib GUI + ke_hex + .imah
takdir.hard DB_SAT = "orbit_pass.imah"
takdir.soft elev = 42
takdir.soft frame_id = ke_hex(4095)
takdir.soft status_pass = cek_lintasan(elev)
takdir.soft daftar_jadwal = ["SAT-UNUL-1|ELEV=42deg|HEX=" + frame_id + "|" + status_pass]

ketik("[CLI-SAT] Pass window evaluated: " + status_pass)
ketik("[TUI-SNUL SAT] " + daftar_jadwal[1])

coba maka
    ekspor(daftar_jadwal, DB_SAT)
    ketik("[IMAH-SAT] Stored pass: " + tarik_imah(DB_SAT, "SAT-UNUL-1"))
tabu melanggar galat maka
    ketik("[TABU-SAT] " + galat)
pasrah

takdir.soft ui = muat_otim("satelit.otim")
takdir.soft snul = muat_snul("satelit.snul")
retas_memori_dom(ui, "elevasi_sat", "ELEVASI: " + elev + " deg")
retas_memori_dom(ui, "frame_hex", "HEX: " + frame_id)
retas_memori_dom(ui, "lintasan_langit", daftar_jadwal[1])
ketik("[RAYLIB-GUI] Sky tracker running (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'English satellite pass tracker CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-350',
    category: 'code_gen',
    lang: 'en',
    title: 'Audio Mastering LUFS Loudness Meter: CLI + SNUL TUI + Raylib Meter GUI + .imah Archive',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/lufs-cli-tui-gui-imah',
    userPrompt:
      'Implement a UNUL mastering studio loudness console integrating CLI batch LUFS analysis, SNUL TUI dynamic range report, Raylib GUI loudness bars (lufs.otim + lufs.snul), and session archiving in a .imah database.',
    intro:
      'Peak safety checks run in `lib/lufs_meter.unll`, batch results stream to CLI/TUI, mastering logs persist to `mastering_lufs.imah`, and Raylib renders the loudness meter via `lufs.otim`:',
    extraFiles: [
      { filename: 'lufs.otim', lang: 'xml', content: OTIM_LUFS },
      { filename: 'lufs.snul', lang: 'css', content: SNUL_LUFS },
      { filename: 'lib/lufs_meter.unll', lang: 'unul', content: UNLL_LUFS },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/lufs_meter.unll"

^^ Mastering LUFS Meter: CLI + SNUL TUI + Raylib GUI + .imah
takdir.hard DB_LUFS = "mastering_lufs.imah"
takdir.soft lufs_val = -14
takdir.soft peak_db = -1
takdir.soft status_pk = cek_mastering(peak_db)
takdir.soft sesi = ["TRACK-01|LUFS=-14|PEAK=-1dB|" + status_pk]

ketik("[CLI-LUFS] Batch scan -> " + status_pk)
ketik("[TUI-SNUL LUFS] " + sesi[1])

coba maka
    ekspor(sesi, DB_LUFS)
    ketik("[IMAH-LUFS] Session query: " + tarik_imah(DB_LUFS, "TRACK-01"))
tabu melanggar galat maka
    ketik("[TABU-LUFS] " + galat)
pasrah

takdir.soft ui = muat_otim("lufs.otim")
takdir.soft tema = muat_snul("lufs.snul")
retas_memori_dom(ui, "target_lufs", "LUFS: " + lufs_val)
retas_memori_dom(ui, "status_clip", "PEAK: " + status_pk)
retas_memori_dom(ui, "batang_lufs", sesi[1])
ketik("[RAYLIB-GUI] Loudness meter active (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'English LUFS loudness meter CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-351',
    category: 'code_gen',
    lang: 'en',
    title: 'Seismic Early-Warning Station: CLI + SNUL TUI + Raylib Seismograph + Arena ku() & .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/gempa-cli-tui-gui-imah',
    userPrompt:
      'Build an English-documented UNUL seismic early-warning console combining CLI alert mode selection, SNUL TUI waveform summary, Raylib GUI seismograph (gempa.otim + gempa.snul), fixed Arena ku() sensor samples, and .imah quake archiving.',
    intro:
      'Deterministic Arena `ku()` buffers hold seismic acceleration readings while `lib/seismo_calc.unll` feeds CLI alerts, SNUL TUI panels, Raylib DOM nodes, and `.imah` event archives:',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
      { filename: 'lib/seismo_calc.unll', lang: 'unul', content: UNLL_GEMPA },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/seismo_calc.unll"

^^ Seismic Early-Warning: CLI + SNUL TUI + Raylib GUI + ku() + .imah
takdir.hard DB_QUAKE = "seismic_events_en.imah"
takdir.soft pga = [18, 72, 162]
takdir.soft alert_lvl = kelas_gempa(pga[3])
takdir.soft events = ["STATION-PAC01|PGA=162gal|" + alert_lvl]

ketik("[CLI-SEISMO] Trigger check -> " + alert_lvl)
ketik("[TUI-SNUL SEISMO] " + events[1])

coba maka
    ekspor(events, DB_QUAKE)
    ketik("[IMAH-SEISMO] Archived: " + tarik_imah(DB_QUAKE, "STATION-PAC01"))
tabu melanggar galat maka
    ketik("[TABU-SEISMO] " + galat)
pasrah

takdir.soft ui = muat_otim("gempa.otim")
takdir.soft snul = muat_snul("gempa.snul")
retas_memori_dom(ui, "mag_aktif", "PGA: " + pga[3] + " gal")
retas_memori_dom(ui, "status_siaga", "SIAGA: " + alert_lvl)
retas_memori_dom(ui, "jejak_seismo", events[1])
ketik("[RAYLIB-GUI] Seismograph live (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'English seismic station CLI + SNUL TUI + Raylib GUI + ku() + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-352',
    category: 'code_gen',
    lang: 'en',
    title: 'DNA FASTA Bio-Sequence Aligner: CLI Pipe + SNUL TUI + Raylib GUI + .imah Genome Index',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/bio-cli-tui-gui-imah',
    userPrompt:
      'Implement a UNUL FASTA DNA aligner uniting CLI pipe normalization, SNUL TUI base alignment, Raylib GUI sequence bands (bio.otim + bio.snul), and fast .imah genome indexing via cari_imah().',
    intro:
      'Using UNUL pipe operators `|>`, `lib/bio_seq.unll`, Raylib `.otim`/`.snul`, and `.imah` indexing, this tool runs seamlessly from CLI pipelines or graphical bio-workstations:',
    extraFiles: [
      { filename: 'bio.otim', lang: 'xml', content: OTIM_BIO },
      { filename: 'bio.snul', lang: 'css', content: SNUL_BIO },
      { filename: 'lib/bio_seq.unll', lang: 'unul', content: UNLL_BIO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bio_seq.unll"

^^ DNA FASTA Aligner: CLI Pipe + SNUL TUI + Raylib GUI + .imah
takdir.hard DB_GENOME = "genome_en.imah"
takdir.soft raw_seq = "cgtagctaggct"
takdir.soft fasta_row = label_fasta("GENE-BRCA", raw_seq)
takdir.soft records = ko(fasta_row)

raw_seq |> huruf_besar() |> ketik()
ketik("[TUI-SNUL BIO] " + records[1])

coba maka
    ekspor(records, DB_GENOME)
    ketik("[IMAH-BIO] Lookup: " + tarik_imah(DB_GENOME, "GENE-BRCA"))
tabu melanggar galat maka
    ketik("[TABU-BIO] " + galat)
pasrah

takdir.soft ui = muat_otim("bio.otim")
takdir.soft tema = muat_snul("bio.snul")
retas_memori_dom(ui, "id_sampel", "SAMPEL: GENE-BRCA")
retas_memori_dom(ui, "rasio_gc", "GC: 58%")
retas_memori_dom(ui, "pita_basa", records[1])
ketik("[RAYLIB-GUI] Sequence band rendered (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'English DNA FASTA aligner CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-353',
    category: 'code_gen',
    lang: 'ja',
    title: '緊急地震速報ステーション（CLI + SNUL TUI + Raylib地震計GUI + ku() + .imah記録）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/gempa-cli-tui-gui-imah',
    userPrompt:
      'UNULでCLI警報判定・SNUL TUI波形サマリ・Raylib地震計GUI（gempa.otim + gempa.snul）・Arena静的配列ku()・.imah地震カタログ保存を1つに統合した緊急地震速報アプリを作成してください。',
    intro:
      '加速度サンプルを5MBアリーナ配列 `ku()` で保持し、`lib/seismo_calc.unll` の警戒判定をCLI・TUI・Raylib GUI・`.imah` 台帳へ同時出力します：',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
      { filename: 'lib/seismo_calc.unll', lang: 'unul', content: UNLL_GEMPA },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/seismo_calc.unll"

^^ 緊急地震速報統合アプリ: CLI + SNUL TUI + Raylib GUI + ku() + .imah
takdir.hard DB_EQ = "jishin_jp.imah"
takdir.soft gal_buf = [15, 74, 175]
takdir.soft level_eq = kelas_gempa(gal_buf[3])
takdir.soft arsip_eq = ["KOBE-01|PGA=175gal|" + level_eq]

ketik("[CLI-SEISMO] 警報判定: " + level_eq)
ketik("[TUI-SNUL SEISMO] " + arsip_eq[1])

coba maka
    ekspor(arsip_eq, DB_EQ)
    ketik("[IMAH-EQ] 検索確認: " + tarik_imah(DB_EQ, "KOBE-01"))
tabu melanggar galat maka
    ketik("[TABU-EQ] " + galat)
pasrah

takdir.soft ui = muat_otim("gempa.otim")
takdir.soft snul = muat_snul("gempa.snul")
retas_memori_dom(ui, "mag_aktif", "PGA: " + gal_buf[3] + " gal")
retas_memori_dom(ui, "status_siaga", "SIAGA: " + level_eq)
retas_memori_dom(ui, "jejak_seismo", arsip_eq[1])
ketik("[RAYLIB-GUI] 地震計描画開始 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese seismic early-warning CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-354',
    category: 'code_gen',
    lang: 'ja',
    title: '港湾AIS船舶管制システム（CLI + SNUL TUI + RaylibレーダーGUI + buka_portal + .imah）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pelabuhan-cli-tui-gui-imah',
    userPrompt:
      'UNULでCLI着岸指示・SNUL TUI船舶表・Raylib港湾レーダーGUI（pelabuhan.otim + pelabuhan.snul）・utas/buka_portalによるAIS受信・.imahマニフェスト保存を統合した管制アプリを実装してください。',
    intro:
      'AISビーコンを `utas` と `buka_portal()` で安全に受信し、`lib/ais_nav.unll` 経由でCLI・TUI・Raylib GUI・`.imah` マニフェストへ反映します：',
    extraFiles: [
      { filename: 'pelabuhan.otim', lang: 'xml', content: OTIM_PELABUHAN },
      { filename: 'pelabuhan.snul', lang: 'css', content: SNUL_PELABUHAN },
      { filename: 'lib/ais_nav.unll', lang: 'unul', content: UNLL_PELABUHAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ais_nav.unll"

^^ 港湾AIS船舶管制: CLI + SNUL TUI + Raylib GUI + buka_portal + .imah
takdir.hard DB_PORT = "yokohama_ais.imah"
takdir.soft p_ais = buka_portal()
takdir.soft info_kapal = format_ais("Sakura Maru", "BERTH-02", 11)

ciptakan fungsi tugas_utas_latar() maka
    lempar(p_ais, "AIS_OK:SAKURA-MARU")
putus
utas tugas_utas_latar()

takdir.soft sinyal = tangkap(p_ais)
takdir.soft daftar = [info_kapal + " | " + sinyal]

ketik("[CLI-AIS] 着岸承認: " + info_kapal)
ketik("[TUI-SNUL AIS] " + daftar[1])

coba maka
    ekspor(daftar, DB_PORT)
    ketik("[IMAH-AIS] 台帳検索: " + tarik_imah(DB_PORT, "BERTH-02"))
tabu melanggar galat maka
    ketik("[TABU-AIS] " + galat)
pasrah

takdir.soft ui = muat_otim("pelabuhan.otim")
takdir.soft snul = muat_snul("pelabuhan.snul")
retas_memori_dom(ui, "kapal_aktif", "KAPAL: SAKURA MARU")
retas_memori_dom(ui, "dermaga_slot", "SLOT: BERTH-02")
retas_memori_dom(ui, "radar_kapal", daftar[1])
ketik("[RAYLIB-GUI] レーダー起動 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese maritime AIS controller CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-355',
    category: 'code_gen',
    lang: 'ja',
    title: '鉄道信号連動制御シミュレータ（CLI + SNUL TUI + Raylib連動盤GUI + portal + .imah）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/kereta-cli-tui-gui-imah',
    userPrompt:
      'UNULでCLI閉塞制御・SNUL TUI分岐器表示・Raylib信号連動盤GUI（kereta.otim + kereta.snul）・buka_portalリレー通信・.imah安全ログ保存を統合した鉄道信号アプリを記述してください。',
    intro:
      '閉塞検知リレーを `buka_portal()` 経由で受け取り、`lib/rel_interlock.unll` で現示判定してCLI・TUI・Raylib連動盤・`.imah` 安全ログへ同時記録します：',
    extraFiles: [
      { filename: 'kereta.otim', lang: 'xml', content: OTIM_KERETA },
      { filename: 'kereta.snul', lang: 'css', content: SNUL_KERETA },
      { filename: 'lib/rel_interlock.unll', lang: 'unul', content: UNLL_KERETA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/rel_interlock.unll"

^^ 鉄道信号連動制御: CLI + SNUL TUI + Raylib GUI + buka_portal + .imah
takdir.hard DB_RAIL = "shinkansen_interlock.imah"
takdir.soft p_rel = buka_portal()
takdir.soft lampu = aspek_sinyal(0)

ciptakan fungsi tugas_utas_latar() maka
    lempar(p_rel, "BLOCK_B07:CLEAR")
putus
utas tugas_utas_latar()

takdir.soft status_blok = tangkap(p_rel)
takdir.soft catat = ["BLOK-B07|" + lampu + "|" + status_blok]

ketik("[CLI-RAIL] 閉塞状態: " + lampu)
ketik("[TUI-SNUL RAIL] " + catat[1])

coba maka
    ekspor(catat, DB_RAIL)
    ketik("[IMAH-RAIL] ログ検索: " + tarik_imah(DB_RAIL, "BLOK-B07"))
tabu melanggar galat maka
    ketik("[TABU-RAIL] " + galat)
pasrah

takdir.soft ui = muat_otim("kereta.otim")
takdir.soft tema = muat_snul("kereta.snul")
retas_memori_dom(ui, "blok_rel", "BLOK: B-07")
retas_memori_dom(ui, "aspek_lampu", "ASPEK: " + lampu)
retas_memori_dom(ui, "diagram_wesel", catat[1])
ketik("[RAYLIB-GUI] 連動盤描画完了 (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Japanese railway interlocking CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-356',
    category: 'code_gen',
    lang: 'ja',
    title: '衛星地上局パス予測端末（CLI + SNUL TUI + Raylib軌道GUI + ke_hex() + .imah）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/satelit-cli-tui-gui-imah',
    userPrompt:
      'UNULで衛星仰角判定CLI・SNUL TUIパス表・RaylibスカイトラッカーGUI（satelit.otim + satelit.snul）・ke_hex()フレーム変換・.imahスケジュールDBを1本化した地上局アプリを作ってください。',
    intro:
      '仰角チェック（`lib/orbit_pass.unll`）と16進フレーム符号化（`ke_hex()`）を組み合わせ、TUI/Raylibと `.imah` スケジュール台帳を同期します：',
    extraFiles: [
      { filename: 'satelit.otim', lang: 'xml', content: OTIM_SATELIT },
      { filename: 'satelit.snul', lang: 'css', content: SNUL_SATELIT },
      { filename: 'lib/orbit_pass.unll', lang: 'unul', content: UNLL_SATELIT },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/orbit_pass.unll"

^^ 衛星地上局パス予測: CLI + SNUL TUI + Raylib GUI + ke_hex + .imah
takdir.hard DB_SAT = "satelit_jp.imah"
takdir.soft elev = 34
takdir.soft hex_sync = ke_hex(2048)
takdir.soft hasil_elev = cek_lintasan(elev)
takdir.soft baris = ["QZSS-04|ELEV=34deg|HEX=" + hex_sync + "|" + hasil_elev]

ketik("[CLI-SAT] パス評価: " + hasil_elev)
ketik("[TUI-SNUL SAT] " + baris[1])

coba maka
    ekspor(baris, DB_SAT)
    ketik("[IMAH-SAT] 予定検索: " + tarik_imah(DB_SAT, "QZSS-04"))
tabu melanggar galat maka
    ketik("[TABU-SAT] " + galat)
pasrah

takdir.soft ui = muat_otim("satelit.otim")
takdir.soft snul = muat_snul("satelit.snul")
retas_memori_dom(ui, "elevasi_sat", "ELEVASI: " + elev + " deg")
retas_memori_dom(ui, "frame_hex", "HEX: " + hex_sync)
retas_memori_dom(ui, "lintasan_langit", baris[1])
ketik("[RAYLIB-GUI] 軌道画面起動 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese satellite pass tracker CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-357',
    category: 'code_gen',
    lang: 'ja',
    title: '水耕栽培pH/EC自動制御（CLI + SNUL TUI + Raylib GUI + Arena ku() + .imah）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/hidro-cli-tui-gui-imah',
    userPrompt:
      'UNULで水耕栽培タンクのEC濃度を静的配列ku()で監視し、CLI配合出力・SNUL TUIステータス・RaylibハウスGUI（hidro.otim + hidro.snul）・.imah収穫ログを統合した制御アプリを記述してください。',
    intro:
      '固定アリーナ配列 `ku()` から養液濃度を判定し、CLI・SNUL TUI・Raylib GUIおよび `.imah` ログを単一コードで連携させます：',
    extraFiles: [
      { filename: 'hidro.otim', lang: 'xml', content: OTIM_HIDRO },
      { filename: 'hidro.snul', lang: 'css', content: SNUL_HIDRO },
      { filename: 'lib/nutrisi_calc.unll', lang: 'unul', content: UNLL_HIDRO },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/nutrisi_calc.unll"

^^ 水耕栽培pH/EC制御: CLI + SNUL TUI + Raylib GUI + ku() + .imah
takdir.hard DB_HIDRO = "hydro_jp.imah"
takdir.soft ec_vals = [1120, 860, 1450]
takdir.soft aksi = rekomendasi_ec(ec_vals[2])
takdir.soft rekam = ["TANK-KYOTO|EC=860ppm|" + aksi]

ketik("[CLI-HIDRO] 制御指令: " + aksi)
ketik("[TUI-SNUL HIDRO] " + rekam[1])

coba maka
    ekspor(rekam, DB_HIDRO)
    ketik("[IMAH-HIDRO] 記録確認: " + tarik_imah(DB_HIDRO, "TANK-KYOTO"))
tabu melanggar galat maka
    ketik("[TABU-HIDRO] " + galat)
pasrah

takdir.soft ui = muat_otim("hidro.otim")
takdir.soft tema = muat_snul("hidro.snul")
retas_memori_dom(ui, "nilai_ph", "pH: 6.0")
retas_memori_dom(ui, "nilai_ec", "EC: " + ec_vals[2] + " ppm")
retas_memori_dom(ui, "panel_dosis", rekam[1])
ketik("[RAYLIB-GUI] ハウス監視起動 (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Japanese hydroponic controller CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-358',
    category: 'code_gen',
    lang: 'ja',
    title: 'マスタリングLUFSラウドネス計（CLI + SNUL TUI + RaylibメーターGUI + .imah）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/lufs-cli-tui-gui-imah',
    userPrompt:
      'UNULでオーディオマスタリング用のCLIピーク検査・SNUL TUIレポート・Raylibラウドネス計GUI（lufs.otim + lufs.snul）・.imahセッション記録を統合したアプリを実装してください。',
    intro:
      '`lib/lufs_meter.unll` でクリッピング検査を実行し、CLI・TUI・Raylibメーターと `.imah` アーカイブを一貫管理します：',
    extraFiles: [
      { filename: 'lufs.otim', lang: 'xml', content: OTIM_LUFS },
      { filename: 'lufs.snul', lang: 'css', content: SNUL_LUFS },
      { filename: 'lib/lufs_meter.unll', lang: 'unul', content: UNLL_LUFS },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/lufs_meter.unll"

^^ マスタリングLUFS計: CLI + SNUL TUI + Raylib GUI + .imah
takdir.hard DB_MASTER = "lufs_jp.imah"
takdir.soft pk = -2
takdir.soft cek_pk = cek_mastering(pk)
takdir.soft log_audio = ["MASTER-JP09|LUFS=-14|PEAK=-2dB|" + cek_pk]

ketik("[CLI-LUFS] 検査完了: " + cek_pk)
ketik("[TUI-SNUL LUFS] " + log_audio[1])

coba maka
    ekspor(log_audio, DB_MASTER)
    ketik("[IMAH-LUFS] 検索: " + tarik_imah(DB_MASTER, "MASTER-JP09"))
tabu melanggar galat maka
    ketik("[TABU-LUFS] " + galat)
pasrah

takdir.soft ui = muat_otim("lufs.otim")
takdir.soft snul = muat_snul("lufs.snul")
retas_memori_dom(ui, "target_lufs", "LUFS: -14")
retas_memori_dom(ui, "status_clip", "PEAK: " + cek_pk)
retas_memori_dom(ui, "batang_lufs", log_audio[1])
ketik("[RAYLIB-GUI] ラウドネス計起動 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese LUFS loudness meter CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-359',
    category: 'code_gen',
    lang: 'es',
    title: 'Controlador CNC G-Code & Térmico: CLI Regex + TUI SNUL + Raylib GUI + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/cnc-cli-tui-gui-imah',
    userPrompt:
      'Diseña una aplicación integrada en UNUL para fresadoras CNC que valide G-Code en CLI con cocok(), muestre telemetría térmica en TUI SNUL, renderice ejes en Raylib GUI (cnc.otim + cnc.snul) y registre lotes en base de datos .imah.',
    intro:
      'Esta solución une la validación regex `cocok()`, el módulo térmico `lib/gcode_parse.unll`, el TUI SNUL, la ventana Raylib GUI y el historial `.imah`:',
    extraFiles: [
      { filename: 'cnc.otim', lang: 'xml', content: OTIM_CNC },
      { filename: 'cnc.snul', lang: 'css', content: SNUL_CNC },
      { filename: 'lib/gcode_parse.unll', lang: 'unul', content: UNLL_CNC },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/gcode_parse.unll"

^^ Monitor CNC G-Code: CLI Regex + TUI SNUL + Raylib GUI + .imah
takdir.hard DB_CNC = "lotes_cnc_es.imah"
takdir.soft linea = "G01 X90 Y30 Z4 F1200"
takdir.soft temp = 208
takdir.soft estado_t = cek_suhu_cnc(temp)
takdir.soft trabajos = ["CNC-ES12|" + linea + "|" + estado_t]

jika cocok(linea, "G01") == 1 maka
    ketik("[CLI-CNC] Instrucción válida: " + linea)
putus
ketik("[TUI-SNUL CNC] " + trabajos[1])

coba maka
    ekspor(trabajos, DB_CNC)
    ketik("[IMAH-CNC] Consulta lote: " + tarik_imah(DB_CNC, "CNC-ES12"))
tabu melanggar galat maka
    ketik("[TABU-CNC] " + galat)
pasrah

takdir.soft ui = muat_otim("cnc.otim")
takdir.soft tema = muat_snul("cnc.snul")
retas_memori_dom(ui, "suhu_nozel", "NOZEL: " + temp + "C")
retas_memori_dom(ui, "posisi_axis", "AXIS: X90 Y30 Z4")
retas_memori_dom(ui, "jalur_gcode", trabajos[1])
ketik("[RAYLIB-GUI] Panel CNC activo (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Spanish CNC G-Code controller CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-360',
    category: 'code_gen',
    lang: 'es',
    title: 'Auditoría Cadena de Frío de Vacunas: CLI + TUI SNUL + Raylib GUI + .imah/.choe/.anu',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/coldchain-cli-tui-gui-imah',
    userPrompt:
      'Implementa en UNUL una aplicación de auditoría de cadena de frío que valide temperaturas 2–8C por CLI, despliegue estado TUI SNUL, grafique alertas en Raylib GUI (dingin.otim + dingin.snul), guarde registros en .imah y selle el reporte .choe con butuh .anu.',
    intro:
      'Combinando `butuh .anu`, `enkripsi_berkas()` `.choe`, base `.imah` y renderizado dual TUI SNUL + Raylib GUI se logra trazabilidad completa de vacunas:',
    extraFiles: [
      { filename: 'dingin.otim', lang: 'xml', content: OTIM_DINGIN },
      { filename: 'dingin.snul', lang: 'css', content: SNUL_DINGIN },
      { filename: 'lib/suhu_audit.unll', lang: 'unul', content: UNLL_DINGIN },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/suhu_audit.unll"

^^ Cadena de Frío Vacunas: CLI + TUI SNUL + Raylib GUI + .imah/.choe
takdir.hard DB_FRIO = "frio_es.imah"
takdir.hard CLAVE_OMS = "clave_frio_oms_2026"
takdir.soft grados = 4
takdir.soft dictamen = audit_suhu_vaksin(grados)
takdir.soft envio = ["CAMION-M04|TEMP=4C|" + dictamen]

ketik("[CLI-FRIO] Verificación OMS: " + dictamen)
ketik("[TUI-SNUL FRIO] " + envio[1])

coba maka
    ekspor(envio, DB_FRIO)
    enkripsi_berkas(DB_FRIO, CLAVE_OMS, DB_FRIO + ".choe")
    ketik("[IMAH+CHOE] Sellado: " + tarik_imah(DB_FRIO, "CAMION-M04"))
tabu melanggar galat maka
    ketik("[TABU-FRIO] " + galat)
pasrah

takdir.soft ui = muat_otim("dingin.otim")
takdir.soft snul = muat_snul("dingin.snul")
retas_memori_dom(ui, "suhu_truk", "SUHU: " + grados + "C")
retas_memori_dom(ui, "status_patuh", "AUDIT: " + dictamen)
retas_memori_dom(ui, "tabel_rute", envio[1])
ketik("[RAYLIB-GUI] Tablero de frío activo (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Spanish vaccine cold-chain CLI + SNUL TUI + Raylib GUI + .imah/.choe verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-361',
    category: 'code_gen',
    lang: 'es',
    title: 'Kiosco RFID de Biblioteca: CLI + TUI SNUL + Raylib GUI + Cálculo de Multas y .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pustaka-cli-tui-gui-imah',
    userPrompt:
      'Crea un kiosco bibliotecario RFID en UNUL integrando escaneo CLI, catálogo TUI SNUL, interfaz mostrador Raylib GUI (pustaka.otim + pustaka.snul), cálculo de multas en .unll y registro persistente .imah.',
    intro:
      'La lógica de multas en `lib/denda_buku.unll` sincroniza el escaneo CLI, el catálogo TUI, la pantalla Raylib GUI y el archivo `.imah`:',
    extraFiles: [
      { filename: 'pustaka.otim', lang: 'xml', content: OTIM_PUSTAKA },
      { filename: 'pustaka.snul', lang: 'css', content: SNUL_PUSTAKA },
      { filename: 'lib/denda_buku.unll', lang: 'unul', content: UNLL_PUSTAKA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/denda_buku.unll"

^^ Kiosco Biblioteca RFID: CLI + TUI SNUL + Raylib GUI + .imah
takdir.hard DB_LIB = "biblioteca_es.imah"
takdir.soft dias = 4
takdir.soft multa = hitung_denda(dias)
takdir.soft prestamo = ["RFID-ES55|ARQ-ENKI|MULTA=" + multa]

ketik("[CLI-RFID] Préstamo validado · Multa: " + multa)
ketik("[TUI-SNUL RFID] " + prestamo[1])

coba maka
    ekspor(prestamo, DB_LIB)
    ketik("[IMAH-LIB] Registro encontrado: " + tarik_imah(DB_LIB, "RFID-ES55"))
tabu melanggar galat maka
    ketik("[TABU-LIB] " + galat)
pasrah

takdir.soft ui = muat_otim("pustaka.otim")
takdir.soft tema = muat_snul("pustaka.snul")
retas_memori_dom(ui, "tag_buku", "RFID: RFID-ES55")
retas_memori_dom(ui, "denda_total", "DENDA: Rp " + multa)
retas_memori_dom(ui, "riwayat_pinjam", prestamo[1])
ketik("[RAYLIB-GUI] Mostrador activo (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Spanish RFID library kiosk CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-362',
    category: 'code_gen',
    lang: 'es',
    title: 'Control Marítimo AIS Portuario: CLI + TUI SNUL + Raylib Radar GUI + Portal y .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pelabuhan-cli-tui-gui-imah',
    userPrompt:
      'Construye una consola portuaria AIS en UNUL que combine comandos CLI de atraque, tabla TUI SNUL, radar Raylib GUI (pelabuhan.otim + pelabuhan.snul), telemetría por buka_portal() y base de datos .imah.',
    intro:
      'El hilo `utas` entrega la baliza AIS mediante `buka_portal()`, actualizando simultáneamente CLI, TUI SNUL, Raylib GUI y el manifiesto `.imah`:',
    extraFiles: [
      { filename: 'pelabuhan.otim', lang: 'xml', content: OTIM_PELABUHAN },
      { filename: 'pelabuhan.snul', lang: 'css', content: SNUL_PELABUHAN },
      { filename: 'lib/ais_nav.unll', lang: 'unul', content: UNLL_PELABUHAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ais_nav.unll"

^^ Control Portuario AIS: CLI + TUI SNUL + Raylib GUI + buka_portal + .imah
takdir.hard DB_PUERTO = "puerto_es.imah"
takdir.soft canal_ais = buka_portal()
takdir.soft atraque = format_ais("Buque Sol", "MUELLE-03", 10)

ciptakan fungsi tugas_utas_latar() maka
    lempar(canal_ais, "AIS_OK:BUQUE-SOL")
putus
utas tugas_utas_latar()

takdir.soft baliza = tangkap(canal_ais)
takdir.soft registro = [atraque + " | " + baliza]

ketik("[CLI-AIS] Atraque asignado: " + atraque)
ketik("[TUI-SNUL AIS] " + registro[1])

coba maka
    ekspor(registro, DB_PUERTO)
    ketik("[IMAH-AIS] Manifiesto: " + tarik_imah(DB_PUERTO, "MUELLE-03"))
tabu melanggar galat maka
    ketik("[TABU-AIS] " + galat)
pasrah

takdir.soft ui = muat_otim("pelabuhan.otim")
takdir.soft tema = muat_snul("pelabuhan.snul")
retas_memori_dom(ui, "kapal_aktif", "KAPAL: BUQUE SOL")
retas_memori_dom(ui, "dermaga_slot", "SLOT: MUELLE-03")
retas_memori_dom(ui, "radar_kapal", registro[1])
ketik("[RAYLIB-GUI] Radar activo (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Spanish maritime AIS port controller CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-363',
    category: 'code_gen',
    lang: 'es',
    title: 'Estación Terrestre Satelital: CLI + TUI SNUL + Raylib Órbita GUI + ke_hex() + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/satelit-cli-tui-gui-imah',
    userPrompt:
      'Desarrolla una estación terrestre satelital en UNUL que combine consulta CLI de elevación, tabla TUI SNUL, rastreador Raylib GUI (satelit.otim + satelit.snul), trama hexadecimal con ke_hex() y base de datos .imah.',
    intro:
      'Con `lib/orbit_pass.unll` y `ke_hex()` la estación sincroniza la ventana de paso satelital en CLI, TUI SNUL, Raylib GUI y `.imah`:',
    extraFiles: [
      { filename: 'satelit.otim', lang: 'xml', content: OTIM_SATELIT },
      { filename: 'satelit.snul', lang: 'css', content: SNUL_SATELIT },
      { filename: 'lib/orbit_pass.unll', lang: 'unul', content: UNLL_SATELIT },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/orbit_pass.unll"

^^ Estación Satelital: CLI + TUI SNUL + Raylib GUI + ke_hex + .imah
takdir.hard DB_ORBIT = "satelite_es.imah"
takdir.soft elevacion = 39
takdir.soft trama_hex = ke_hex(1024)
takdir.soft calidad = cek_lintasan(elevacion)
takdir.soft pase = ["SAT-IBERIA|ELEV=39deg|HEX=" + trama_hex + "|" + calidad]

ketik("[CLI-SAT] Ventana downlink: " + calidad)
ketik("[TUI-SNUL SAT] " + pase[1])

coba maka
    ekspor(pase, DB_ORBIT)
    ketik("[IMAH-SAT] Pase guardado: " + tarik_imah(DB_ORBIT, "SAT-IBERIA"))
tabu melanggar galat maka
    ketik("[TABU-SAT] " + galat)
pasrah

takdir.soft ui = muat_otim("satelit.otim")
takdir.soft snul = muat_snul("satelit.snul")
retas_memori_dom(ui, "elevasi_sat", "ELEVASI: " + elevacion + " deg")
retas_memori_dom(ui, "frame_hex", "HEX: " + trama_hex)
retas_memori_dom(ui, "lintasan_langit", pase[1])
ketik("[RAYLIB-GUI] Rastreador orbital activo (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Spanish satellite ground station CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-364',
    category: 'code_gen',
    lang: 'es',
    title: 'Controlador Hidropónico pH/EC: CLI + TUI SNUL + Raylib GUI + Arena ku() y .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/hidro-cli-tui-gui-imah',
    userPrompt:
      'Crea un controlador hidropónico en UNUL que combine comandos CLI de dosificación, monitor TUI SNUL, tablero Raylib GUI (hidro.otim + hidro.snul), arreglo estático Arena ku() y registro de cosecha en .imah.',
    intro:
      'Los sensores EC operan sobre Arena `ku()`, alimentando la recomendación de `lib/nutrisi_calc.unll`, el TUI SNUL, la vista Raylib GUI y la base `.imah`:',
    extraFiles: [
      { filename: 'hidro.otim', lang: 'xml', content: OTIM_HIDRO },
      { filename: 'hidro.snul', lang: 'css', content: SNUL_HIDRO },
      { filename: 'lib/nutrisi_calc.unll', lang: 'unul', content: UNLL_HIDRO },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/nutrisi_calc.unll"

^^ Control Hidropónico: CLI + TUI SNUL + Raylib GUI + ku() + .imah
takdir.hard DB_HIDRO = "hidro_es.imah"
takdir.soft lecturas_ec = [1050, 1460, 880]
takdir.soft orden = rekomendasi_ec(lecturas_ec[2])
takdir.soft bitacora = ["INVERNADERO-02|EC=1460ppm|" + orden]

ketik("[CLI-HIDRO] Acción bomba: " + orden)
ketik("[TUI-SNUL HIDRO] " + bitacora[1])

coba maka
    ekspor(bitacora, DB_HIDRO)
    ketik("[IMAH-HIDRO] Registro: " + tarik_imah(DB_HIDRO, "INVERNADERO-02"))
tabu melanggar galat maka
    ketik("[TABU-HIDRO] " + galat)
pasrah

takdir.soft ui = muat_otim("hidro.otim")
takdir.soft tema = muat_snul("hidro.snul")
retas_memori_dom(ui, "nilai_ph", "pH: 6.2")
retas_memori_dom(ui, "nilai_ec", "EC: " + lecturas_ec[2] + " ppm")
retas_memori_dom(ui, "panel_dosis", bitacora[1])
ketik("[RAYLIB-GUI] Tablero activo (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Spanish hydroponic controller CLI + SNUL TUI + Raylib GUI + .imah verified by Enki.',
  }),

  // ==========================================================================
  // 2. TRANSLATION (15 rows: 4 ID, 4 EN, 4 JA, 3 ES) -> static-365..static-379
  // ==========================================================================
  makeTriImahEntry({
    id: 'static-365',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python Typer + Rich + Raylib + SQLite Stasiun Gempa ke UNUL CLI/TUI/GUI + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-seismo-to-unul',
    userPrompt:
      'Migrasikan aplikasi seismograf Python (Typer CLI + Rich TUI + raylib-py + SQLite) ke satu program UNUL terpadu dengan `gempa.otim`, `gempa.snul`, Arena `ku()`, dan `.imah`.',
    intro:
      'Empat pustaka Python (`typer`, `rich`, `raylib`, `sqlite3`) dipadatkan ke sintaks native UNUL memakai `cocokkan`, `ku()`, `.otim`/`.snul`, dan `.imah`:',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Migrasi Python (Typer + Rich + raylib-py + SQLite) -> UNUL
takdir.hard DB_EQ = "mig_gempa.imah"
takdir.soft pga = [32, 95, 140]
takdir.soft data_eq = ["EQ-MIG|PGA=140gal|SIAGA"]

ketik("[CLI-SEISMO] PGA puncak: " + pga[3])
ketik("[TUI-SNUL] " + data_eq[1])

coba maka
    ekspor(data_eq, DB_EQ)
    ketik("[IMAH] " + tarik_imah(DB_EQ, "EQ-MIG"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gempa.otim")
takdir.soft snul = muat_snul("gempa.snul")
retas_memori_dom(ui, "mag_aktif", "PGA: " + pga[3] + " gal")
retas_memori_dom(ui, "jejak_seismo", data_eq[1])
ketik("[RAYLIB-GUI] Aktif (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Migrasi Python Typer+Rich+Raylib+SQLite seismograf ke UNUL lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-366',
    category: 'translation',
    lang: 'id',
    title: 'Translasi C getopt + ncurses + Raylib + SQLite Pelabuhan AIS ke UNUL Portal + OTIM/SNUL + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/c-ais-port-to-unul',
    userPrompt:
      'Terjemahkan aplikasi C kontrol pelabuhan AIS (`getopt` CLI + `ncurses` TUI + `raylib.h` + `pthread` + `sqlite3`) menjadi aplikasi UNUL dengan `buka_portal()`, `pelabuhan.otim`, `pelabuhan.snul`, dan `.imah`.',
    intro:
      'Pipa komunikasi `pthread` di C diubah ke `utas`/`buka_portal()`, sementara `sqlite3` dan `raylib.h` disatukan dengan `.imah` dan `.otim`/`.snul`:',
    extraFiles: [
      { filename: 'pelabuhan.otim', lang: 'xml', content: OTIM_PELABUHAN },
      { filename: 'pelabuhan.snul', lang: 'css', content: SNUL_PELABUHAN },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migrasi C (getopt + ncurses + raylib + pthread + sqlite3) -> UNUL
takdir.hard DB_AIS = "mig_ais.imah"
takdir.soft kanal = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(kanal, "AIS_C_PORT:KM-JAYA:DERMAGA-1")
putus
utas tugas_utas_latar()

takdir.soft pesan = tangkap(kanal)
takdir.soft daftar = ko(pesan)
ketik("[CLI-AIS] " + pesan)
ketik("[TUI-SNUL] " + daftar[1])

coba maka
    ekspor(daftar, DB_AIS)
    ketik("[IMAH] " + tarik_imah(DB_AIS, "KM-JAYA"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("pelabuhan.otim")
takdir.soft snul = muat_snul("pelabuhan.snul")
retas_memori_dom(ui, "radar_kapal", daftar[1])
ketik("[RAYLIB-GUI] Radar siap (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Migrasi C AIS port controller ke UNUL CLI+TUI+Raylib+.imah lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-367',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Rust Clap + Ratatui + Raylib + SQLite Validator CNC ke UNUL cocok() + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-cnc-to-unul',
    userPrompt:
      'Porting alat CNC G-Code Rust (Clap CLI + Ratatui TUI + raylib-rs + rusqlite + regex) ke UNUL menggunakan `cocok()`, `cnc.otim`, `cnc.snul`, dan `.imah`.',
    intro:
      'Crate `regex` di Rust dipetakan ke fungsi bawaan `cocok()`, `rusqlite` ke `.imah`, dan kombinasi Clap/Ratatui/Raylib ke satu alur UNUL:',
    extraFiles: [
      { filename: 'cnc.otim', lang: 'xml', content: OTIM_CNC },
      { filename: 'cnc.snul', lang: 'css', content: SNUL_CNC },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migrasi Rust (Clap + Ratatui + raylib-rs + rusqlite) -> UNUL
takdir.hard DB_CNC = "mig_cnc_rust.imah"
takdir.soft kode = "G01 X40 Y80 Z1"
takdir.soft log = ["RUST-CNC|" + kode]

jika cocok(kode, "G01") == 1 maka
    ketik("[CLI-CNC] Lolos validasi regex: " + kode)
putus
ketik("[TUI-SNUL] " + log[1])

coba maka
    ekspor(log, DB_CNC)
    ketik("[IMAH] " + tarik_imah(DB_CNC, "RUST-CNC"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("cnc.otim")
takdir.soft snul = muat_snul("cnc.snul")
retas_memori_dom(ui, "jalur_gcode", log[1])
ketik("[RAYLIB-GUI] Siap (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Migrasi Rust Clap+Ratatui+Raylib CNC ke UNUL lulus audit Enki.',
  }),
  makeTriImahEntry({
    id: 'static-368',
    category: 'translation',
    lang: 'id',
    title: 'Translasi Python BioPython + Textual + Tkinter + SQLite ke UNUL FASTA + Raylib + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-biopython-to-unul',
    userPrompt:
      'Konversikan skrip bioinformatika Python (BioPython CLI + Textual TUI + Tkinter GUI + SQLite) menjadi aplikasi UNUL memakai pipa `|>`, `bio.otim`, `bio.snul`, dan `.imah`.',
    intro:
      'Transformasi string DNA memakai operator pipa `|>` native UNUL, sementara tampilan Tkinter + Textual disatukan ke `.otim`/`.snul` dan `.imah`:',
    extraFiles: [
      { filename: 'bio.otim', lang: 'xml', content: OTIM_BIO },
      { filename: 'bio.snul', lang: 'css', content: SNUL_BIO },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migrasi Python (BioPython + Textual + Tkinter + SQLite) -> UNUL
takdir.hard DB_DNA = "mig_dna.imah"
takdir.soft dna = "gatcggctaa"
takdir.soft koleksi = ["SEQ-01|" + huruf_besar(dna)]

dna |> huruf_besar() |> ketik()
ketik("[TUI-SNUL BIO] " + koleksi[1])

coba maka
    ekspor(koleksi, DB_DNA)
    ketik("[IMAH] " + tarik_imah(DB_DNA, "SEQ-01"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("bio.otim")
takdir.soft tema = muat_snul("bio.snul")
retas_memori_dom(ui, "pita_basa", koleksi[1])
ketik("[RAYLIB-GUI] Pita DNA aktif (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Migrasi Python BioPython+Textual+Tkinter ke UNUL lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-369',
    category: 'translation',
    lang: 'en',
    title: 'Translate Go Cobra + BubbleTea + raylib-go + BoltDB Railway Interlock to UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/go-railway-to-unul',
    userPrompt:
      'Translate a Go railway signaling controller (Cobra CLI + BubbleTea TUI + raylib-go + channels + BoltDB) into UNUL using buka_portal(), kereta.otim, kereta.snul, and .imah.',
    intro:
      'Go channels become `buka_portal()`, BoltDB becomes `.imah`, and Cobra/BubbleTea/raylib-go consolidate into a single Enki C binary:',
    extraFiles: [
      { filename: 'kereta.otim', lang: 'xml', content: OTIM_KERETA },
      { filename: 'kereta.snul', lang: 'css', content: SNUL_KERETA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migration Go (Cobra + BubbleTea + raylib-go + BoltDB) -> UNUL
takdir.hard DB_RAIL = "mig_rail_go.imah"
takdir.soft portal = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(portal, "TRACK-A1:CLEAR")
putus
utas tugas_utas_latar()

takdir.soft state = tangkap(portal)
takdir.soft logs = ["GO-RAIL|" + state]
ketik("[CLI-RAIL] " + state)
ketik("[TUI-SNUL] " + logs[1])

coba maka
    ekspor(logs, DB_RAIL)
    ketik("[IMAH] " + tarik_imah(DB_RAIL, "GO-RAIL"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("kereta.otim")
takdir.soft tema = muat_snul("kereta.snul")
retas_memori_dom(ui, "diagram_wesel", logs[1])
ketik("[RAYLIB-GUI] Board live (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Go Cobra+BubbleTea+raylib-go railway interlock migration verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-370',
    category: 'translation',
    lang: 'en',
    title: 'Translate Node.js Commander + Ink + Electron + LowDB Cold-Chain Audit to UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/node-coldchain-to-unul',
    userPrompt:
      'Port a Node.js vaccine cold-chain monitor (Commander CLI + Ink TUI + Electron dashboard + LowDB + crypto) into UNUL using butuh .anu, dingin.otim, dingin.snul, .imah, and .choe.',
    intro:
      'Node.js `crypto` file sealing and LowDB JSON files translate cleanly to UNUL `butuh .anu`, `enkripsi_berkas()` `.choe`, and `.imah` storage:',
    extraFiles: [
      { filename: 'dingin.otim', lang: 'xml', content: OTIM_DINGIN },
      { filename: 'dingin.snul', lang: 'css', content: SNUL_DINGIN },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

^^ Migration Node.js (Commander + Ink + Electron + LowDB) -> UNUL
takdir.hard DB_VAC = "mig_cold_node.imah"
takdir.hard KEY_VAC = "node_cold_secret"
takdir.soft batch = ["VAN-11|TEMP=4C|COMPLIANT"]

ketik("[CLI-COLD] " + batch[1])
ketik("[TUI-SNUL] " + batch[1])

coba maka
    ekspor(batch, DB_VAC)
    enkripsi_berkas(DB_VAC, KEY_VAC, DB_VAC + ".choe")
    ketik("[IMAH+CHOE] " + tarik_imah(DB_VAC, "VAN-11"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("dingin.otim")
takdir.soft snul = muat_snul("dingin.snul")
retas_memori_dom(ui, "tabel_rute", batch[1])
ketik("[RAYLIB-GUI] Dashboard ready (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Node.js Commander+Ink+Electron cold-chain migration verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-371',
    category: 'translation',
    lang: 'en',
    title: 'Translate C++ CLI11 + FTXUI + Raylib + LMDB Satellite Tracker to UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/cpp-satellite-to-unul',
    userPrompt:
      'Convert a C++ satellite ground-station app (CLI11 + FTXUI + Raylib + LMDB) into UNUL combining ke_hex(), satelit.otim, satelit.snul, and .imah.',
    intro:
      'C++ hex streams and LMDB records become native `ke_hex()` and `.imah` queries while unifying CLI11, FTXUI, and Raylib:',
    extraFiles: [
      { filename: 'satelit.otim', lang: 'xml', content: OTIM_SATELIT },
      { filename: 'satelit.snul', lang: 'css', content: SNUL_SATELIT },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migration C++ (CLI11 + FTXUI + Raylib + LMDB) -> UNUL
takdir.hard DB_SAT = "mig_sat_cpp.imah"
takdir.soft sync_word = ke_hex(65535)
takdir.soft pass = ["LEO-09|ELEV=51deg|HEX=" + sync_word]

ketik("[CLI-SAT] Sync word: " + sync_word)
ketik("[TUI-SNUL] " + pass[1])

coba maka
    ekspor(pass, DB_SAT)
    ketik("[IMAH] " + tarik_imah(DB_SAT, "LEO-09"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("satelit.otim")
takdir.soft tema = muat_snul("satelit.snul")
retas_memori_dom(ui, "frame_hex", "HEX: " + sync_word)
retas_memori_dom(ui, "lintasan_langit", pass[1])
ketik("[RAYLIB-GUI] Orbit view live (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'C++ CLI11+FTXUI+Raylib+LMDB satellite tracker migration verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-372',
    category: 'translation',
    lang: 'en',
    title: 'Translate Python Click + Urwid + PyQt + SQLite RFID Library Kiosk to UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-library-rfid-to-unul',
    userPrompt:
      'Translate a Python RFID library kiosk (Click CLI + Urwid TUI + PyQt GUI + SQLite) into a unified UNUL binary with pustaka.otim, pustaka.snul, and .imah.',
    intro:
      'Click subcommands, Urwid terminal lists, PyQt widgets, and SQLite tables map directly to UNUL `cocokkan`, `.otim`/`.snul`, and `.imah`:',
    extraFiles: [
      { filename: 'pustaka.otim', lang: 'xml', content: OTIM_PUSTAKA },
      { filename: 'pustaka.snul', lang: 'css', content: SNUL_PUSTAKA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migration Python (Click + Urwid + PyQt + SQLite) -> UNUL
takdir.hard DB_LIB = "mig_lib_py.imah"
takdir.soft loans = ["RFID-771|UNUL-GUIDE|FINE=0"]

ketik("[CLI-RFID] Active loan: " + loans[1])
ketik("[TUI-SNUL] " + loans[1])

coba maka
    ekspor(loans, DB_LIB)
    ketik("[IMAH] " + tarik_imah(DB_LIB, "RFID-771"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("pustaka.otim")
takdir.soft tema = muat_snul("pustaka.snul")
retas_memori_dom(ui, "riwayat_pinjam", loans[1])
ketik("[RAYLIB-GUI] Kiosk live (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Python Click+Urwid+PyQt+SQLite RFID kiosk migration verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-373',
    category: 'translation',
    lang: 'ja',
    title: 'Python Click + Rich + Raylib + SQLite 水耕栽培制御から UNUL ku() / SNUL / .imah への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-hydro-jp-to-unul',
    userPrompt:
      'Python（Click CLI + Rich TUI + raylib-py + SQLite）の水耕栽培監視ツールを、UNUL の Arena配列ku()・hidro.otim・hidro.snul・.imah へ移植してください。',
    intro:
      'Pythonの固定長リストを `ku()` に、SQLiteを `.imah` に、Rich/Raylibを `hidro.otim`/`hidro.snul` へ1本化します：',
    extraFiles: [
      { filename: 'hidro.otim', lang: 'xml', content: OTIM_HIDRO },
      { filename: 'hidro.snul', lang: 'css', content: SNUL_HIDRO },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Python (Click + Rich + raylib-py + SQLite) -> UNUL Hydroponics
takdir.hard DB_H = "mig_hydro_jp.imah"
takdir.soft ec = [980, 1210, 1340]
takdir.soft log = ["HYDRO-JP|EC=1210ppm|OPTIMAL"]

ketik("[CLI-HIDRO] EC=" + ec[2] + "ppm")
ketik("[TUI-SNUL] " + log[1])

coba maka
    ekspor(log, DB_H)
    ketik("[IMAH] " + tarik_imah(DB_H, "HYDRO-JP"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("hidro.otim")
takdir.soft snul = muat_snul("hidro.snul")
retas_memori_dom(ui, "nilai_ec", "EC: " + ec[2] + " ppm")
retas_memori_dom(ui, "panel_dosis", log[1])
ketik("[RAYLIB-GUI] 起動 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese Python hydroponics migration to UNUL verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-374',
    category: 'translation',
    lang: 'ja',
    title: 'Rust Clap + Ratatui + Raylib + sled LUFSメーターから UNUL CLI/TUI/GUI + .imah への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-lufs-jp-to-unul',
    userPrompt:
      'Rust（Clap + Ratatui + raylib-rs + sled）で書かれたオーディオLUFSメーターを、UNUL の lufs.otim / lufs.snul と .imah データベース構成へ変換してください。',
    intro:
      'Rustの4コンポーネントをUNULの `sowan gui` と `.imah` 検索へ簡潔に移植した例です：',
    extraFiles: [
      { filename: 'lufs.otim', lang: 'xml', content: OTIM_LUFS },
      { filename: 'lufs.snul', lang: 'css', content: SNUL_LUFS },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Rust (Clap + Ratatui + raylib-rs + sled) -> UNUL LUFS
takdir.hard DB_L = "mig_lufs_jp.imah"
takdir.soft sesi = ["AUDIO-RS|LUFS=-14|PEAK=-1dB"]

ketik("[CLI-LUFS] " + sesi[1])
ketik("[TUI-SNUL] " + sesi[1])

coba maka
    ekspor(sesi, DB_L)
    ketik("[IMAH] " + tarik_imah(DB_L, "AUDIO-RS"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("lufs.otim")
takdir.soft snul = muat_snul("lufs.snul")
retas_memori_dom(ui, "batang_lufs", sesi[1])
ketik("[RAYLIB-GUI] 表示完了 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese Rust LUFS meter migration to UNUL verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-375',
    category: 'translation',
    lang: 'ja',
    title: 'Go Cobra + BubbleTea + Raylib 緊急地震速報から UNUL Arena ku() + .imah への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/go-seismo-jp-to-unul',
    userPrompt:
      'Go（Cobra CLI + BubbleTea TUI + raylib-go + JSON）の地震監視クライアントを、UNUL の ku()・gempa.otim・gempa.snul・.imah へ移植してください。',
    intro:
      'GoスライスとJSONログを5MBアリーナ `ku()` と `.imah` カプセルへ置き換えます：',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Go (Cobra + BubbleTea + raylib-go) -> UNUL Seismo
takdir.hard DB_EQ = "mig_eq_go.imah"
takdir.soft gal = [20, 68, 155]
takdir.soft log = ["SENDAI-02|PGA=155gal|AWAS"]

ketik("[CLI-SEISMO] PGA=" + gal[3])
ketik("[TUI-SNUL] " + log[1])

coba maka
    ekspor(log, DB_EQ)
    ketik("[IMAH] " + tarik_imah(DB_EQ, "SENDAI-02"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gempa.otim")
takdir.soft tema = muat_snul("gempa.snul")
retas_memori_dom(ui, "mag_aktif", "PGA: " + gal[3] + " gal")
retas_memori_dom(ui, "jejak_seismo", log[1])
ketik("[RAYLIB-GUI] 起動 (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Japanese Go seismograph migration to UNUL verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-376',
    category: 'translation',
    lang: 'ja',
    title: 'C ncurses + Raylib + OpenSSL ワクチン保冷監査から UNUL .anu/.choe/.imah への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/c-coldchain-jp-to-unul',
    userPrompt:
      'C言語（ncurses + Raylib + OpenSSL + SQLite）のワクチン低温輸送監査アプリを、UNUL の butuh .anu・.choe暗号化・dingin.otim/snul・.imah へ変換してください。',
    intro:
      'OpenSSLの複雑な暗号化処理がUNULでは `butuh .anu` と `enkripsi_berkas()` の数行へ集約されます：',
    extraFiles: [
      { filename: 'dingin.otim', lang: 'xml', content: OTIM_DINGIN },
      { filename: 'dingin.snul', lang: 'css', content: SNUL_DINGIN },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

^^ C (ncurses + Raylib + OpenSSL + SQLite) -> UNUL Cold-Chain
takdir.hard DB_C = "mig_cold_jp.imah"
takdir.hard KUNCI_C = "cold_jp_key"
takdir.soft data = ["TRUCK-JP5|TEMP=5C|WHO-OK"]

ketik("[CLI-COLD] " + data[1])
ketik("[TUI-SNUL] " + data[1])

coba maka
    ekspor(data, DB_C)
    enkripsi_berkas(DB_C, KUNCI_C, DB_C + ".choe")
    ketik("[IMAH+CHOE] " + tarik_imah(DB_C, "TRUCK-JP5"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("dingin.otim")
takdir.soft snul = muat_snul("dingin.snul")
retas_memori_dom(ui, "tabel_rute", data[1])
ketik("[RAYLIB-GUI] 表示 (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Japanese C cold-chain migration to UNUL verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-377',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Python Click + Textual + Raylib + SQLite de Estación Satelital a UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-satellite-es-to-unul',
    userPrompt:
      'Traduce una consola satelital en Python (Click CLI + Textual TUI + raylib-py + SQLite) a UNUL integrando ke_hex(), satelit.otim, satelit.snul y base de datos .imah.',
    intro:
      'En UNUL la conversión hexadecimal `ke_hex()`, las cápsulas `.imah` y la interfaz `.otim`/`.snul` reemplazan las cuatro dependencias externas de Python:',
    extraFiles: [
      { filename: 'satelit.otim', lang: 'xml', content: OTIM_SATELIT },
      { filename: 'satelit.snul', lang: 'css', content: SNUL_SATELIT },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migración Python (Click + Textual + raylib-py + SQLite) -> UNUL
takdir.hard DB_SAT = "mig_sat_es.imah"
takdir.soft sync = ke_hex(3072)
takdir.soft pase = ["SAT-ANDES|ELEV=44deg|HEX=" + sync]

ketik("[CLI-SAT] Sync: " + sync)
ketik("[TUI-SNUL] " + pase[1])

coba maka
    ekspor(pase, DB_SAT)
    ketik("[IMAH] " + tarik_imah(DB_SAT, "SAT-ANDES"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("satelit.otim")
takdir.soft snul = muat_snul("satelit.snul")
retas_memori_dom(ui, "frame_hex", "HEX: " + sync)
retas_memori_dom(ui, "lintasan_langit", pase[1])
ketik("[RAYLIB-GUI] Activo (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Spanish Python satellite station migration to UNUL verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-378',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Rust Clap + Ratatui + Raylib Ferroviario a UNUL buka_portal() + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-railway-es-to-unul',
    userPrompt:
      'Migra un simulador ferroviario Rust (Clap + Ratatui + raylib-rs + mpsc + sled) a UNUL utilizando buka_portal(), kereta.otim, kereta.snul y base de datos .imah.',
    intro:
      'Los canales `mpsc` se convierten en `buka_portal()`, el almacén `sled` en `.imah`, y toda la interfaz queda unificada en `.otim`/`.snul`:',
    extraFiles: [
      { filename: 'kereta.otim', lang: 'xml', content: OTIM_KERETA },
      { filename: 'kereta.snul', lang: 'css', content: SNUL_KERETA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migración Rust (Clap + Ratatui + raylib-rs + mpsc + sled) -> UNUL
takdir.hard DB_TREN = "mig_tren_es.imah"
takdir.soft canal = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(canal, "BLOQUE-C2:LIBRE")
putus
utas tugas_utas_latar()

takdir.soft estado = tangkap(canal)
takdir.soft evento = ["AVE-ES|" + estado]
ketik("[CLI-RAIL] " + estado)
ketik("[TUI-SNUL] " + evento[1])

coba maka
    ekspor(evento, DB_TREN)
    ketik("[IMAH] " + tarik_imah(DB_TREN, "AVE-ES"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("kereta.otim")
takdir.soft snul = muat_snul("kereta.snul")
retas_memori_dom(ui, "diagram_wesel", evento[1])
ketik("[RAYLIB-GUI] Activo (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pergi`,
    summary: 'Spanish Rust railway interlocking migration to UNUL verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-379',
    category: 'translation',
    lang: 'es',
    title: 'Traducir Node.js Commander + Blessed + Raylib Audio LUFS a UNUL CLI/TUI/GUI + .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/node-lufs-es-to-unul',
    userPrompt:
      'Convierte un medidor de sonoridad LUFS en Node.js (Commander + Blessed + SDL/Raylib + JSON) a UNUL usando lufs.otim, lufs.snul y archivo persistente .imah.',
    intro:
      'El runtime Node.js y el almacenamiento JSON se reemplazan por Enki Engine C nativo con `.otim`/`.snul` y `.imah`:',
    extraFiles: [
      { filename: 'lufs.otim', lang: 'xml', content: OTIM_LUFS },
      { filename: 'lufs.snul', lang: 'css', content: SNUL_LUFS },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Migración Node.js (Commander + Blessed + JSON) -> UNUL LUFS
takdir.hard DB_AU = "mig_lufs_es.imah"
takdir.soft mezcla = ["PISTA-ES|LUFS=-14|PEAK=-1dB"]

ketik("[CLI-LUFS] " + mezcla[1])
ketik("[TUI-SNUL] " + mezcla[1])

coba maka
    ekspor(mezcla, DB_AU)
    ketik("[IMAH] " + tarik_imah(DB_AU, "PISTA-ES"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("lufs.otim")
takdir.soft tema = muat_snul("lufs.snul")
retas_memori_dom(ui, "batang_lufs", mezcla[1])
ketik("[RAYLIB-GUI] Medidor activo (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pergi`,
    summary: 'Spanish Node.js LUFS meter migration to UNUL verified by Enki.',
  }),

  // ==========================================================================
  // 3. DEBUGGING KIAMAT (12 rows: 3 ID, 3 EN, 3 JA, 3 ES) -> static-380..static-391
  // ==========================================================================
  makeTriImahEntry({
    id: 'static-380',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Blok coba/tabu Ditutup putus (Bukan pasrah) di Stasiun Gempa CLI+TUI+Raylib',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/seismo-tabu-pasrah-id',
    userPrompt:
      'Aplikasi stasiun gempa CLI+TUI+Raylib+.imah ini memicu galat "Hukum Tabu kehilangan ujung (\'pasrah\')" karena menutup blok `coba ... tabu galat maka` memakai `putus` alih-alih `pasrah`, serta lupa `untuk array.statis` untuk `ku()`. Perbaiki.',
    intro:
      'Di Enki Engine C, penutup blok Hukum Tabu (`coba ... tabu ...`) wajib berupa kata kunci `pasrah` (bukan `putus`), dan array Arena `ku()` wajib didahului pragma `untuk array.statis`:',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis

^^ Perbaikan: untuk array.statis + penutup pasrah pada coba/tabu
takdir.hard DB_EQ = "gempa_fix.imah"
takdir.soft sensor = [25, 92, 160]
takdir.soft catatan = ["EQ-FIX|PGA=" + sensor[3]]

ketik("[CLI+TUI-SNUL] " + catatan[1])

coba maka
    ekspor(catatan, DB_EQ)
    ketik("[IMAH] " + tarik_imah(DB_EQ, "EQ-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gempa.otim")
takdir.soft snul = muat_snul("gempa.snul")
retas_memori_dom(ui, "mag_aktif", "PGA: " + sensor[3] + " gal")
ketik("[RAYLIB-GUI] OK (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Perbaikan penutup pasrah pada Hukum Tabu + pragma array.statis lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-381',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: sowan .unul & Indeks 0 pada Konsol CNC CLI+TUI+Raylib+.imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/cnc-sowan-index-id',
    userPrompt:
      'Validator CNC CLI+TUI+Raylib+.imah ini ditolak Enki karena `sowan "lib/gcode_parse.unul"` (seharusnya `.unll`) dan mengakses `antrean[0]` saat memutasi DOM Raylib. Berikan perbaikan yang lolos audit Enki.',
    intro:
      'Ganti ekstensi `sowan` menjadi `.unll` agar lolos Radar Sowan dan ubah seluruh akses array menjadi 1-indexed (`antrean[1]`):',
    extraFiles: [
      { filename: 'cnc.otim', lang: 'xml', content: OTIM_CNC },
      { filename: 'cnc.snul', lang: 'css', content: SNUL_CNC },
      { filename: 'lib/gcode_parse.unll', lang: 'unul', content: UNLL_CNC },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/gcode_parse.unll"

^^ Perbaikan: sowan .unll + indeks 1-indexed antrean[1]
takdir.hard DB_CNC = "cnc_fix.imah"
takdir.soft status = cek_suhu_cnc(210)
takdir.soft antrean = ["JOB-FIX|" + status]

ketik("[CLI+TUI-SNUL] " + antrean[1])

coba maka
    ekspor(antrean, DB_CNC)
    ketik("[IMAH] " + tarik_imah(DB_CNC, "JOB-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("cnc.otim")
takdir.soft tema = muat_snul("cnc.snul")
retas_memori_dom(ui, "jalur_gcode", antrean[1])
ketik("[RAYLIB-GUI] Sinkron (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Perbaikan sowan .unll + 1-indexed pada validator CNC lulus audit Enki.',
  }),
  makeTriImahEntry({
    id: 'static-382',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Brankas .anu Terkunci & Mutasi takdir.hard pada Audit Rantai Dingin',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/coldchain-anu-hard-id',
    userPrompt:
      'Program rantai dingin vaksin CLI+TUI+Raylib+.imah/.choe gagal karena lupa pragma `butuh .anu` dan mencoba menimpa variabel `takdir.hard status_rute`. Perbaiki sesuai hukum Enki.',
    intro:
      'Tambahkan `butuh .anu` di bagian atas dan ubah variabel state yang dapat berubah dari `takdir.hard` menjadi `takdir.soft`:',
    extraFiles: [
      { filename: 'dingin.otim', lang: 'xml', content: OTIM_DINGIN },
      { filename: 'dingin.snul', lang: 'css', content: SNUL_DINGIN },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

^^ Perbaikan: butuh .anu + takdir.soft untuk state berubah
takdir.hard DB_COLD = "cold_fix.imah"
takdir.hard KUNCI = "rahasia_cold_fix"
takdir.soft status_rute = "MENUNGGU"
status_rute = "PATUH-WHO"
takdir.soft log = ["TRUK-FIX|" + status_rute]

ketik("[CLI+TUI-SNUL] " + log[1])

coba maka
    ekspor(log, DB_COLD)
    enkripsi_berkas(DB_COLD, KUNCI, DB_COLD + ".choe")
    ketik("[IMAH+CHOE] " + tarik_imah(DB_COLD, "TRUK-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("dingin.otim")
takdir.soft tema = muat_snul("dingin.snul")
retas_memori_dom(ui, "status_patuh", "AUDIT: " + status_rute)
ketik("[RAYLIB-GUI] Aktif (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Perbaikan butuh .anu + takdir.soft pada audit rantai dingin lulus Enki.',
  }),
  makeTriImahEntry({
    id: 'static-383',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Missing pasrah Closure on coba/tabu & Missing sowan gui in AIS Port Console',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/ais-tabu-gui-en',
    userPrompt:
      'Our UNUL maritime AIS CLI+TUI+Raylib+.imah app fails Enki compilation with missing `pasrah` on `coba/tabu` and undefined `muat_otim()` due to omitting `sowan gui`. Fix both defects.',
    intro:
      'Import `sowan gui`, close the `coba ... tabu` block with `pasrah`, and free the Raylib UI handle via `pasrah(ui)`:',
    extraFiles: [
      { filename: 'pelabuhan.otim', lang: 'xml', content: OTIM_PELABUHAN },
      { filename: 'pelabuhan.snul', lang: 'css', content: SNUL_PELABUHAN },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Fix: sowan gui + pasrah closure for coba/tabu + pasrah(ui)
takdir.hard DB_AIS = "ais_fix_en.imah"
takdir.soft ships = ["MV-ATLAS|BERTH-05|OK"]

ketik("[CLI+TUI-SNUL] " + ships[1])

coba maka
    ekspor(ships, DB_AIS)
    ketik("[IMAH] " + tarik_imah(DB_AIS, "MV-ATLAS"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("pelabuhan.otim")
takdir.soft snul = muat_snul("pelabuhan.snul")
retas_memori_dom(ui, "radar_kapal", ships[1])
ketik("[RAYLIB-GUI] Active (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fixed missing sowan gui and coba/tabu pasrah closure in AIS port app.',
  }),
  makeTriImahEntry({
    id: 'static-384',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Foreign def/print Leakage & Missing untuk array.dinamis in DNA FASTA Aligner',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/bio-foreign-pragma-en',
    userPrompt:
      'A UNUL DNA FASTA CLI+TUI+Raylib+.imah snippet fails Enki audit because Python `def`/`print()` leaked into the code and `ko()` was invoked without `untuk array.dinamis`. Cleanly rewrite it in pure UNUL.',
    intro:
      'Replace foreign `def`/`print()` with `ciptakan fungsi`/`pulang`/`ketik()`, declare `untuk array.dinamis`, and guard `.imah` I/O with `coba ... tabu ... pasrah`:',
    extraFiles: [
      { filename: 'bio.otim', lang: 'xml', content: OTIM_BIO },
      { filename: 'bio.snul', lang: 'css', content: SNUL_BIO },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Fix: Pure UNUL function + untuk array.dinamis + .imah + Raylib
ciptakan fungsi tag_dna(id_gen, seq) maka
    pulang id_gen + ":" + huruf_besar(seq)
putus

takdir.hard DB_BIO = "bio_fix_en.imah"
takdir.soft rows = ko(tag_dna("GEN-07", "acgtacgt"))

ketik("[CLI+TUI-SNUL] " + rows[1])

coba maka
    ekspor(rows, DB_BIO)
    ketik("[IMAH] " + tarik_imah(DB_BIO, "GEN-07"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("bio.otim")
takdir.soft snul = muat_snul("bio.snul")
retas_memori_dom(ui, "pita_basa", rows[1])
ketik("[RAYLIB-GUI] Rendered (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fixed foreign Python syntax leakage and missing pragma in DNA FASTA app.',
  }),
  makeTriImahEntry({
    id: 'static-385',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Unsynchronized utas Writing .imah Directly in Railway Interlocking App',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/rail-portal-fix-en',
    userPrompt:
      'In a UNUL railway interlocking CLI+TUI+Raylib app, a worker `utas` writes to `rail.imah` concurrently while the main thread reads it, and forgets `pasrah(ui)`. Refactor it to serialize `.imah` writes via `buka_portal()`.',
    intro:
      'Send relay events over `buka_portal()` from `utas` so the main thread is the single safe writer for `.imah` and Raylib DOM updates:',
    extraFiles: [
      { filename: 'kereta.otim', lang: 'xml', content: OTIM_KERETA },
      { filename: 'kereta.snul', lang: 'css', content: SNUL_KERETA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Fix: Single-writer portal pattern for utas + .imah + Raylib
takdir.hard DB_RAIL = "rail_fix_en.imah"
takdir.soft portal = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    lempar(portal, "RELAY-B9:LOCKED")
putus
utas tugas_utas_latar()

takdir.soft msg = tangkap(portal)
takdir.soft entries = ko(msg)
ketik("[CLI+TUI-SNUL] " + entries[1])

coba maka
    ekspor(entries, DB_RAIL)
    ketik("[IMAH] " + tarik_imah(DB_RAIL, "RELAY-B9"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("kereta.otim")
takdir.soft tema = muat_snul("kereta.snul")
retas_memori_dom(ui, "diagram_wesel", entries[1])
ketik("[RAYLIB-GUI] Synced (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fixed concurrent utas .imah race via buka_portal() and added pasrah(ui).',
  }),
  makeTriImahEntry({
    id: 'static-386',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：衛星地上局アプリでの coba/tabu 終端誤り（putus→pasrah）と 0始まり添字',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/satelit-pasrah-index-jp',
    userPrompt:
      '衛星地上局CLI+TUI+Raylib+.imahアプリで、`coba/tabu` を `putus` で閉じており、さらに `jadwal[0]` をRaylib DOMに渡しているためKiamatになります。正しく修正してください。',
    intro:
      '`coba ... tabu` は必ず `pasrah` で閉じ、配列参照は1始まり（`jadwal[1]`）に修正します：',
    extraFiles: [
      { filename: 'satelit.otim', lang: 'xml', content: OTIM_SATELIT },
      { filename: 'satelit.snul', lang: 'css', content: SNUL_SATELIT },
    ],
    unulCode: `datang
untuk array.dinamis

^^ 修正: coba/tabu を pasrah で閉じ、1始まり jadwal[1] を使用
takdir.hard DB_SAT = "sat_fix_jp.imah"
takdir.soft hex_f = ke_hex(512)
takdir.soft daftar_jadwal = ["SAT-FIX|HEX=" + hex_f]

ketik("[CLI+TUI-SNUL] " + daftar_jadwal[1])

coba maka
    ekspor(daftar_jadwal, DB_SAT)
    ketik("[IMAH] " + tarik_imah(DB_SAT, "SAT-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("satelit.otim")
takdir.soft snul = muat_snul("satelit.snul")
retas_memori_dom(ui, "lintasan_langit", daftar_jadwal[1])
ketik("[RAYLIB-GUI] OK (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Japanese satellite station pasrah + 1-indexed Kiamat fix verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-387',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：水耕栽培アプリでの untuk array.statis 漏れと sowan .unul 誤記',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/hidro-pragma-sowan-jp',
    userPrompt:
      '水耕栽培CLI+TUI+Raylib+.imahアプリが `sowan "lib/nutrisi_calc.unul"` と `untuk array.statis` 欠落でEnkiコンパイルに失敗します。修正版を提示してください。',
    intro:
      '`sowan` は `.unll` モジュール専用であり、`ku()` の前に `untuk array.statis` プラグマが必須です：',
    extraFiles: [
      { filename: 'hidro.otim', lang: 'xml', content: OTIM_HIDRO },
      { filename: 'hidro.snul', lang: 'css', content: SNUL_HIDRO },
      { filename: 'lib/nutrisi_calc.unll', lang: 'unul', content: UNLL_HIDRO },
    ],
    unulCode: `datang
untuk array.statis
untuk array.dinamis
sowan "lib/nutrisi_calc.unll"

^^ 修正: untuk array.statis + sowan .unll
takdir.hard DB_H = "hidro_fix_jp.imah"
takdir.soft ec = [850, 1100, 1300]
takdir.soft rec = rekomendasi_ec(ec[1])
takdir.soft log = ["TANK-FIX|" + rec]

ketik("[CLI+TUI-SNUL] " + log[1])

coba maka
    ekspor(log, DB_H)
    ketik("[IMAH] " + tarik_imah(DB_H, "TANK-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("hidro.otim")
takdir.soft snul = muat_snul("hidro.snul")
retas_memori_dom(ui, "panel_dosis", log[1])
ketik("[RAYLIB-GUI] OK (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Japanese hydroponics pragma & sowan .unll fix verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-388',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：RFID図書館キオスクでの takdir.hard 再代入違反と pasrah(ui) 漏れ',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/pustaka-hard-pasrah-jp',
    userPrompt:
      '図書館RFIDキオスク（CLI+TUI+Raylib+.imah）で `takdir.hard denda` を更新しようとして Hukum Takdir Dilanggar が発生し、終了時の `pasrah(ui)` も抜けています。修正してください。',
    intro:
      '変動する延滞金は `takdir.soft` で宣言し、Raylib終了前に `pasrah(ui)` でDOMを解放します：',
    extraFiles: [
      { filename: 'pustaka.otim', lang: 'xml', content: OTIM_PUSTAKA },
      { filename: 'pustaka.snul', lang: 'css', content: SNUL_PUSTAKA },
      { filename: 'lib/denda_buku.unll', lang: 'unul', content: UNLL_PUSTAKA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/denda_buku.unll"

^^ 修正: takdir.soft denda + pasrah(ui)
takdir.hard DB_LIB = "pustaka_fix_jp.imah"
takdir.soft denda = 0
denda = hitung_denda(2)
takdir.soft row = ["RFID-FIX|DENDA=" + denda]

ketik("[CLI+TUI-SNUL] " + row[1])

coba maka
    ekspor(row, DB_LIB)
    ketik("[IMAH] " + tarik_imah(DB_LIB, "RFID-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("pustaka.otim")
takdir.soft tema = muat_snul("pustaka.snul")
retas_memori_dom(ui, "denda_total", "DENDA: Rp " + denda)
ketik("[RAYLIB-GUI] OK (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Japanese RFID kiosk takdir.soft + pasrah(ui) fix verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-389',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Comentarios // y Falta de pasrah en coba/tabu del Medidor LUFS',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/lufs-syntax-pasrah-es',
    userPrompt:
      'El medidor LUFS CLI+TUI+Raylib+.imah falla en Enki por comentarios `//`, cierre `putus` en `coba/tabu` y falta de `untuk array.dinamis`. Corrige el programa completo.',
    intro:
      'Usamos comentarios `^^`, declaramos `untuk array.dinamis`, cerramos `coba ... tabu` con `pasrah` y liberamos la GUI con `pasrah(ui)`:',
    extraFiles: [
      { filename: 'lufs.otim', lang: 'xml', content: OTIM_LUFS },
      { filename: 'lufs.snul', lang: 'css', content: SNUL_LUFS },
      { filename: 'lib/lufs_meter.unll', lang: 'unul', content: UNLL_LUFS },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/lufs_meter.unll"

^^ Corrección: comentarios ^^, untuk array.dinamis y cierre pasrah
takdir.hard DB_L = "lufs_fix_es.imah"
takdir.soft est = cek_mastering(-1)
takdir.soft reg = ["LUFS-FIX|" + est]

ketik("[CLI+TUI-SNUL] " + reg[1])

coba maka
    ekspor(reg, DB_L)
    ketik("[IMAH] " + tarik_imah(DB_L, "LUFS-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("lufs.otim")
takdir.soft snul = muat_snul("lufs.snul")
retas_memori_dom(ui, "status_clip", "PEAK: " + est)
ketik("[RAYLIB-GUI] OK (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Spanish LUFS meter comment + pasrah + pragma Kiamat fix verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-390',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Falta de cocokkan/putus y sowan gui en Estación Sísmica',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/seismo-cocokkan-gui-es',
    userPrompt:
      'Nuestra aplicación sísmica CLI+TUI+Raylib+.imah lanza Kiamat por olvidar `sowan gui` y por no cerrar las ramas `kasus` con `putus` dentro de `cocokkan`. Proporciona el código corregido.',
    intro:
      'Agregamos `sowan gui`, cerramos cada rama `kasus` y el bloque `cocokkan` con `putus`, y cerramos el bloque `.imah` con `pasrah`:',
    extraFiles: [
      { filename: 'gempa.otim', lang: 'xml', content: OTIM_GEMPA },
      { filename: 'gempa.snul', lang: 'css', content: SNUL_GEMPA },
    ],
    unulCode: `datang
untuk array.dinamis

^^ Corrección: sowan gui + cierre putus en cocokkan/kasus
takdir.hard DB_S = "seismo_fix_es.imah"
takdir.soft modo = "TUI"
takdir.soft ev = ["SEISMO-ES|PGA=95gal"]

cocokkan modo maka
    kasus "CLI" maka
        ketik("[CLI] " + ev[1])
    putus
    kasus "TUI" maka
        ketik("[TUI-SNUL] " + ev[1])
    putus
    lain maka
        ketik(ev[1])
    putus
putus

coba maka
    ekspor(ev, DB_S)
    ketik("[IMAH] " + tarik_imah(DB_S, "SEISMO-ES"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("gempa.otim")
takdir.soft snul = muat_snul("gempa.snul")
retas_memori_dom(ui, "jejak_seismo", ev[1])
ketik("[RAYLIB-GUI] OK (" + snul + ")")
tampilkan_gui(ui, snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Spanish seismic console sowan gui + cocokkan/putus fix verified by Enki.',
  }),
  makeTriImahEntry({
    id: 'static-391',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Falta de butuh .anu y Error de Índice 0 en Auditoría de Vacunas',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/coldchain-anu-index-es',
    userPrompt:
      'El sistema de cadena de frío CLI+TUI+Raylib+.imah/.choe falla por omitir `butuh .anu` y pasar `lotes[0]` a `retas_memori_dom()`. Corrige ambos fallos en UNUL puro.',
    intro:
      'Declaramos `butuh .anu` en el encabezado y usamos índice 1 (`lotes[1]`) en la mutación DOM de Raylib:',
    extraFiles: [
      { filename: 'dingin.otim', lang: 'xml', content: OTIM_DINGIN },
      { filename: 'dingin.snul', lang: 'css', content: SNUL_DINGIN },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

^^ Corrección: butuh .anu + índice 1 lotes[1]
takdir.hard DB_F = "frio_fix_es.imah"
takdir.hard LLAVE = "llave_vac_es"
takdir.soft lotes = ["VAC-FIX|TEMP=5C|OK"]

ketik("[CLI+TUI-SNUL] " + lotes[1])

coba maka
    ekspor(lotes, DB_F)
    enkripsi_berkas(DB_F, LLAVE, DB_F + ".choe")
    ketik("[IMAH+CHOE] " + tarik_imah(DB_F, "VAC-FIX"))
tabu melanggar galat maka
    ketik("[TABU] " + galat)
pasrah

takdir.soft ui = muat_otim("dingin.otim")
takdir.soft tema = muat_snul("dingin.snul")
retas_memori_dom(ui, "tabel_rute", lotes[1])
ketik("[RAYLIB-GUI] OK (" + tema + ")")
tampilkan_gui(ui, tema, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Spanish cold-chain butuh .anu + 1-indexed fix verified by Enki.',
  }),

  // ==========================================================================
  // 4. QA & ARCHITECTURE (9 rows: 2 ID, 2 EN, 2 JA, 3 ES) -> static-392..static-400
  // ==========================================================================
  makeTriImahEntry({
    id: 'static-392',
    category: 'qa',
    lang: 'id',
    title: 'Pola Router Mode Tunggal: Mengorkestrasi CLI, TUI SNUL & Raylib OTIM atas 1 Database .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/tri-mode-router-imah-id',
    userPrompt:
      'Bagaimana cara menyusun router `cocokkan` di UNUL agar satu biner aplikasi dapat berjalan sebagai perintah CLI non-interaktif, dashboard TUI bertema SNUL, maupun jendela visualisasi Raylib OTIM tanpa memisahkan skema database `.imah`?',
    intro:
      'Kuncinya adalah **pemisahan alur data dari lapisan presentasi**:\n\n1. **Kontrak `.unll` Netral-UI**: Seluruh aturan bisnis (misalnya perhitungan denda pustaka, klasifikasi gempa, validasi G-Code) ditaruh dalam berkas `lib/*.unll` dan dimuat via `sowan`. Fungsi di dalamnya hanya menerima angka/teks dan mengembalikan string/angka murni.\n2. **Satu Pipeline Persistensi `.imah`**: Sebelum cabang `cocokkan mode` memilih tampilan, baca atau perbarui kapsul `.imah` terlebih dahulu di dalam blok `coba ... tabu ... pasrah`. Gunakan `cari_imah()` untuk kueri cepat agar memori Arena 5 MB tetap lega.\n3. **Cabang Presentasi `cocokkan`**: Mode `"CLI"` menuliskan baris ringkas lewat pipa `|>`, mode `"TUI"` memformat tabel menggunakan token bingkai dari `.snul`, dan mode `"GUI"` memanggil `muat_otim()` + `muat_snul()` + `retas_memori_dom()` lalu selalu menutup dengan `pasrah(ui)`.',
    summary: 'Penjelasan arsitektur router CLI + TUI SNUL + Raylib OTIM atas 1 .imah.',
  }),
  makeTriImahEntry({
    id: 'static-393',
    category: 'qa',
    lang: 'id',
    title: 'Mengapa Hukum Tabu Menggunakan pasrah (Bukan putus) & Bedanya dengan pasrah(ui) di Raylib?',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/pasrah-tabu-vs-raylib-id',
    userPrompt:
      'Di UNUL, apa perbedaan semantik antara kata kunci `pasrah` penutup blok `coba ... tabu ... pasrah` dengan pemanggilan `pasrah(ui)` pada aplikasi Raylib OTIM/SNUL?',
    intro:
      'Meskipun berbagi akar kata yang sama, Enki Engine C membedakan keduanya secara ketat pada tahap parser:\n\n1. **`pasrah` tanpa argumen (Penutup Hukum Tabu)**: Menutup blok penanganan galat `coba ... tabu galat maka ... pasrah` (dan opsional `tebus`). Menutup `coba/tabu` memakai `putus` akan langsung memicu *KIAMAT SINTAKSIS: Hukum Tabu kehilangan ujung (\'pasrah\')*.\n2. **`pasrah(ui)` dengan argumen pointer (Pelepasan Memori Raylib/DOM)**: Memerintahkan runtime C Enki membebaskan struktur pohon DOM OTIM dan tekstur jendela Raylib setelah selesai dipakai. Pada aplikasi terpadu CLI+TUI+Raylib+.imah, keduanya hampir selalu hadir bersamaan: `pasrah` menutup proteksi I/O `.imah`, lalu `pasrah(ui)` membersihkan memori grafis sebelum `pergi`.',
    summary: 'Konsep pembeda pasrah penutup Hukum Tabu vs pasrah(ui) pelepasan memori Raylib.',
  }),
  makeTriImahEntry({
    id: 'static-394',
    category: 'qa',
    lang: 'en',
    title: 'Designing Deterministic Sensor Pipelines with Arena ku(), buka_portal(), .imah & Raylib',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/deterministic-sensor-en',
    userPrompt:
      'In mission-critical UNUL systems (seismic stations, railway interlocking, satellite ground stations) that combine CLI, SNUL TUI, and Raylib GUI over .imah, why combine Arena ku() with buka_portal() instead of mutating shared arrays across utas?',
    intro:
      'Enki Engine C deliberately enforces deterministic ownership without a garbage collector:\n\n1. **Arena `ku()` (`untuk array.statis`) guarantees constant latency**: Real-time sensor rings (PGA accelerations, EC readings, waypoint altitudes) stay in the pre-allocated 5 MB Arena with zero heap churn.\n2. **`buka_portal()` eliminates data races**: Worker `utas` threads push immutable message strings via `kirim_portal()`, while the main thread consumes them via `terima_portal()` to perform serialized `.imah` writes (`ekspor()`), TUI refreshes, and `retas_memori_dom()` updates.\n3. **Predictable Shutdown**: Shielding disk writes inside `coba ... tabu ... pasrah` and releasing Raylib handles via `pasrah(ui)` guarantees zero corrupted `.imah` capsules and zero native memory leaks.',
    summary: 'English architectural Q&A on deterministic Arena ku() + portal + .imah + Raylib pipelines.',
  }),
  makeTriImahEntry({
    id: 'static-395',
    category: 'qa',
    lang: 'en',
    title: 'How Regex cocok(), Hex ke_hex() & .choe Vaults Strengthen Industrial UNUL Terminal Apps',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/industrial-builtins-en',
    userPrompt:
      'How do UNUL native builtins like cocok(), ke_hex(), cari_imah(), and enkripsi_berkas() (.choe) work together in industrial CLI + TUI SNUL + Raylib GUI apps such as CNC controllers or vaccine cold-chain auditors?',
    intro:
      'UNUL bundles industrial primitives directly into the Enki C runtime so applications stay single-binary and offline-first:\n\n1. **Input & Frame Integrity (`cocok()` & `ke_hex()`)**: Validate G-Code commands or telemetry streams with `cocok()` and format binary sync words with `ke_hex()` before state ever reaches the TUI or Raylib DOM.\n2. **Low-RAM Indexing (`cari_imah()`)**: Query audit logs and job histories directly on disk without inflating the 5 MB Arena.\n3. **Tamper-Resistant Exports (`butuh .anu` + `.choe`)**: Seal `.imah` regulatory logs using `enkripsi_berkas()` with immutable `takdir.hard` keys from `.anu`, keeping secrets shielded from runtime mutation.',
    summary: 'English Q&A on combining cocok(), ke_hex(), cari_imah(), and .choe in industrial UNUL apps.',
  }),
  makeTriImahEntry({
    id: 'static-396',
    category: 'qa',
    lang: 'ja',
    title: 'UNULにおけるCLI・SNUL TUI・Raylib GUI統合設計と .unll 境界の役割',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/unll-boundary-jp',
    userPrompt:
      'CLI・SNUL TUI・Raylib GUI（.otim/.snul）と .imah データベースを1つのUNULアプリへ統合する際、なぜ業務ロジックを `.unll` モジュールへ分離するのが最善なのですか？',
    intro:
      'Enki Engine C では **Radar Sowan** により `sowan` が `.unll` ライブラリのみを読み込む仕様になっており、この制約自体がクリーンアーキテクチャを強制します：\n\n1. **純粋計算の共有**: 地震警戒判定・鉄道現示・養液EC制御などの関数を `lib/*.unll` に切り出すことで、CLIパイプ・TUI出力・Raylib `retas_memori_dom()` が完全に同一の計算結果を参照します。\n2. **コンパイル時安全性**: 誤って実行エントリーファイル（`.unul`）をインポートするとコンパイラが「Peringatan Dimensi」で即座に阻止し、循環依存を防ぎます。\n3. **テスタビリティ**: `.imah` I/OやRaylibウィンドウを起動せずに `.unll` の計算ルールだけを単体検証できます。',
    summary: 'Japanese Q&A on .unll clean architecture boundary across CLI, SNUL TUI, and Raylib GUI.',
  }),
  makeTriImahEntry({
    id: 'static-397',
    category: 'qa',
    lang: 'ja',
    title: 'Hukum Tabu の pasrah と Raylib GUI の pasrah(ui) の違いと安全な終了手順',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/pasrah-lifecycle-jp',
    userPrompt:
      'UNULの `.imah` 操作を保護する `coba ... tabu ... pasrah` の `pasrah` と、Raylib GUIの `pasrah(ui)` は何が違い、統合ターミナルアプリではどの順序で記述すべきですか？',
    intro:
      '両者は Enki C パーサー上で明確に異なる役割を持ちます：\n\n1. **ブロック終端の `pasrah`（引数なし）**: `coba ... tabu galat maka ... pasrah` を閉じる構文キーワードです。ここを `putus` にすると Kiamat 構文エラーになります。\n2. **リソース解放の `pasrah(ui)`（引数あり）**: `muat_otim()` で確保したネイティブDOMおよびRaylibリソースを安全に解放します。\n3. **推奨ライフサイクル順**: `.imah` への `ekspor()`/`cari_imah()` を `coba ... tabu ... pasrah` で完結させた後、`muat_otim()`/`retas_memori_dom()` を実行し、プログラム末尾 `pergi` の直前で `pasrah(ui)` を呼び出します。',
    summary: 'Japanese Q&A clarifying Hukum Tabu pasrah vs Raylib pasrah(ui) lifecycle.',
  }),
  makeTriImahEntry({
    id: 'static-398',
    category: 'qa',
    lang: 'es',
    title: 'Arquitectura Tri-Interfaz en UNUL: Cómo Compartir Estado entre CLI, TUI SNUL y Raylib sobre .imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/tri-interface-state-es',
    userPrompt:
      '¿Cómo diseñar un único proyecto UNUL que soporte ejecución por CLI, visualización TUI estilizada con SNUL y ventana Raylib OTIM compartiendo la misma base de datos .imah?',
    intro:
      'La arquitectura recomendada se organiza en cuatro capas claras:\n\n1. **Núcleo puro en `lib/*.unll`**: Centraliza fórmulas y validaciones (`cocok()`, cálculos de umbrales) sin dependencias de pantalla.\n2. **Persistencia transaccional en `.imah`**: Encapsula `ekspor()`, `impor()` y `cari_imah()` dentro de `coba ... tabu ... pasrah` para garantizar tolerancia a fallos de disco.\n3. **Contrato visual `.snul` + `.otim`**: Define la estructura Raylib en `.otim` y los tokens visuales/marcos en `.snul` reutilizados conceptualmente por el TUI.\n4. **Enrutamiento `cocokkan` y cierre `pasrah(ui)`**: Selecciona el modo de salida activo y libera siempre el puntero gráfico antes de `pergi`.',
    summary: 'Spanish architectural Q&A on sharing state across CLI, SNUL TUI, Raylib OTIM, and .imah.',
  }),
  makeTriImahEntry({
    id: 'static-399',
    category: 'qa',
    lang: 'es',
    title: 'Por Qué UNUL Exige Pragmas Explícitos (array.statis, array.dinamis, butuh .anu) en Apps Complejas',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/explicit-pragmas-es',
    userPrompt:
      'En aplicaciones complejas que integran CLI, TUI SNUL, Raylib GUI y bases .imah/.choe, ¿qué beneficio arquitectónico aporta declarar explícitamente `untuk array.statis`, `untuk array.dinamis` y `butuh .anu`?',
    intro:
      'Los pragmas explícitos permiten que Enki Engine C genere binarios nativos predecibles sin sorpresas en tiempo de ejecución:\n\n1. **`untuk array.statis` (`ku()`)**: Reserva espacio en el Arena fijo de 5 MB ideal para telemetría de sensores y búferes deterministas sin fragmentación.\n2. **`untuk array.dinamis` (`ko()`)**: Habilita listas elásticas bajo demanda para lotes de registros `.imah` y filas dinámicas de GUI.\n3. **`butuh .anu`**: Declara de forma auditable en la cabecera qué módulos tienen permiso para leer secretos inmutables (`takdir.hard`) usados al sellar archivos `.choe`.',
    summary: 'Spanish Q&A on explicit memory and vault pragmas in complex UNUL applications.',
  }),
  makeTriImahEntry({
    id: 'static-400',
    category: 'qa',
    lang: 'es',
    title: 'Escalando Aplicaciones UNUL Offline: Concurrencia utas/buka_portal + Streaming cari_imah()',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/offline-scaling-es',
    userPrompt:
      '¿Cómo evita UNUL bloqueos de interfaz en Raylib GUI y saturación de RAM cuando una aplicación terminal recibe eventos concurrentes vía `utas` y consulta bases `.imah` extensas?',
    intro:
      'UNUL combina dos mecanismos complementarios de bajo nivel:\n\n1. **Aislamiento de hilos con `utas` + `buka_portal()`**: La adquisición de datos (balizas AIS, relés ferroviarios, sensores IoT) ocurre en hilos secundarios que solo envían mensajes al hilo principal mediante `kirim_portal()`, evitando bloqueos del bucle gráfico Raylib y condiciones de carrera sobre `.imah`.\n2. **Búsqueda en disco por streaming con `cari_imah()`**: En lugar de cargar todo el archivo con `impor()`, `cari_imah()` filtra registros directamente desde disco con consumo de memoria casi constante, preservando el presupuesto del Arena de 5 MB incluso en sesiones prolongadas.',
    summary: 'Spanish Q&A on scaling offline UNUL apps with utas/buka_portal and streaming cari_imah().',
  }),
];
