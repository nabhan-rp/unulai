import type { DatasetCategory, DatasetEntry } from '../lib/ai-pipeline';

export interface DeepV5Spec {
  id: string;
  category: DatasetCategory;
  lang: 'id' | 'en' | 'ja' | 'es' | 'fr' | 'de' | 'zh' | 'ko';
  title: string;
  sourceRef: string;
  userPrompt: string;
  intro: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  unulCode?: string;
  summary: string;
}

export function makeV5Entry(spec: DeepV5Spec): DatasetEntry {
  const prefix = spec.lang === 'id' ? '' : `[${spec.lang.toUpperCase()}] `;
  const extraMarkdown = (spec.extraFiles ?? [])
    .map((f) => `**\`${f.filename}\`**\n\`\`\`${f.lang}\n${f.content.trim()}\n\`\`\``)
    .join('\n\n');

  const mainLabel =
    spec.lang === 'en'
      ? '**`main.unul` (Enki C Verified UNUL Implementation)**'
      : spec.lang === 'ja'
        ? '**`main.unul`（Enki C 準拠 UNUL 実装本体）**'
        : spec.lang === 'es'
          ? '**`main.unul` (Implementación UNUL Verificada por Enki C)**'
          : spec.lang === 'fr'
            ? '**`main.unul` (Implémentation UNUL Vérifiée par Enki C)**'
            : spec.lang === 'de'
              ? '**`main.unul` (Enki-C-verifizierte UNUL-Implementierung)**'
              : spec.lang === 'zh'
                ? '**`main.unul`（通过 Enki C 验证的 UNUL 实现）**'
                : spec.lang === 'ko'
                  ? '**`main.unul` (Enki C 검증 UNUL 구현체)**'
                  : '**`main.unul` (Implementasi UNUL Terverifikasi Enki C)**';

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
// 10 NOVEL V5 DOMAIN BLUEPRINTS (Progressive: Simple CLI/TUI -> Ultra-Complex
// Tri-Mode CLI + TUI SNUL + Raylib OTIM GUI + .imah/.choe/.anu + utas/portal + HTTP + Binary)
// ============================================================================

export const OTIM_LABIRIN = `#!datang
<wadah id="lab_akar" arah="kolom">
    <judul id="lab_judul">ARCADE SOKOBAN & LABIRIN — CLI / TUI SNUL / RAYLIB</judul>
    <wadah id="lab_hud" arah="baris">
        <teks id="lab_level">LANTAI: 1</teks>
        <teks id="lab_langkah">LANGKAH: 0</teks>
    </wadah>
    <wadah_dinamis id="peta_kotak"></wadah_dinamis>
    <wadah id="lab_aksi" arah="baris">
        <tombol id="btn_ulang">ULANG LANTAI</tombol>
        <tombol id="btn_simpan_skor">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_LABIRIN = `@lab_akar { latar: #0B1020FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@lab_judul { warna: #FACC15FF; ukuran_huruf: 20; }
@lab_hud { latar: #161F38FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@peta_kotak { latar: #0F172AFF; ruang_dalam: 12; }
@btn_simpan_skor { latar: #CA8A04FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_LABIRIN = `^^ lib/peta_grid.unll — Penghitung koordinat 1-indexed papan labirin
ciptakan fungsi indeks_petak(kolom, baris, lebar) maka
    pulang ((baris - 1) * lebar) + kolom
putus

ciptakan fungsi hitung_skor_labirin(langkah, peti_masuk) maka
    takdir.soft dasar = (peti_masuk * 250) - (langkah * 4)
    jika dasar < 50 maka
        pulang 50
    putus
    pulang dasar
putus`;

export const OTIM_KAS = `#!datang
<wadah id="kas_akar" arah="kolom">
    <judul id="kas_judul">BUKU KAS TERENKRIPSI — .IMAH + .CHOE + .ANU</judul>
    <wadah id="kas_ringkas" arah="baris">
        <teks id="kas_saldo">SALDO: Rp 0</teks>
        <teks id="kas_segel">SEGEL: .CHOE AKTIF</teks>
    </wadah>
    <wadah_dinamis id="mutasi_daftar"></wadah_dinamis>
    <wadah id="kas_aksi" arah="baris">
        <tombol id="btn_catat">CATAT TRANSAKSI</tombol>
        <tombol id="btn_segel_kas">SEGEL .CHOE</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_KAS = `@kas_akar { latar: #091412FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@kas_judul { warna: #34D399FF; ukuran_huruf: 20; }
@kas_ringkas { latar: #102420FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@mutasi_daftar { latar: #0C1C19FF; ruang_dalam: 12; }
@btn_segel_kas { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_KAS = `^^ lib/akuntansi.unll — Perhitungan saldo & kategori pengeluaran
ciptakan fungsi saldo_bersih(masuk, keluar) maka
    pulang masuk - keluar
putus

ciptakan fungsi status_anggaran(sisa, batas_aman) maka
    jika sisa < batas_aman maka
        pulang "PERINGATAN-HEMAT"
    putus
    pulang "SEHAT"
putus`;

export const OTIM_RUMAH = `#!datang
<wadah id="iot_akar" arah="kolom">
    <judul id="iot_judul">HUB RUMAH PINTAR — HTTP + PORTAL UTAS + RAYLIB</judul>
    <wadah id="iot_status" arah="baris">
        <teks id="iot_suhu">RUANG: 24C</teks>
        <teks id="iot_relay">RELAY: TERKONEKSI</teks>
    </wadah>
    <wadah_dinamis id="daftar_sensor"></wadah_dinamis>
    <wadah id="iot_aksi" arah="baris">
        <tombol id="btn_sync_web">TARIK HTTP</tombol>
        <tombol id="btn_arsip_iot">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_RUMAH = `@iot_akar { latar: #0A111CFF; susunan: kolom; jarak: 14; ruang_dalam: 16; tui_bingkai: ganda; }
@iot_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@iot_status { latar: #132035FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_sensor { latar: #0E1828FF; ruang_dalam: 12; }
@btn_sync_web { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_RUMAH = `^^ lib/sensor_iot.unll — Evaluasi ambang suhu & aksi relay otomatis
ciptakan fungsi keputusan_ac(suhu_c, batas_c) maka
    jika suhu_c > batas_c maka
        pulang "NYALAKAN-PENDINGIN"
    putus
    pulang "MODE-HEMAT"
putus`;

export const OTIM_PAKET = `#!datang
<wadah id="pkt_akar" arah="kolom">
    <judul id="pkt_judul">ANALISATOR PAKET BINER — HEX / BASE64 / .IMAH</judul>
    <wadah id="pkt_meta" arah="baris">
        <teks id="pkt_header">HEADER: 0x00</teks>
        <teks id="pkt_ukuran">UKURAN: 0 B</teks>
    </wadah>
    <wadah_dinamis id="tabel_hex"></wadah_dinamis>
    <wadah id="pkt_aksi" arah="baris">
        <tombol id="btn_bedah">BEDAH FRAME</tombol>
        <tombol id="btn_kapsul">KAPSUL .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_PAKET = `@pkt_akar { latar: #110E1BFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@pkt_judul { warna: #C084FCFF; ukuran_huruf: 20; }
@pkt_meta { latar: #1E1930FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@tabel_hex { latar: #171326FF; ruang_dalam: 12; }
@btn_kapsul { latar: #9333EAFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_PAKET = `^^ lib/biner_frame.unll — Format header heksadesimal, oktal, dan biner
ciptakan fungsi ringkas_frame(kode_tipe, panjang_byte) maka
    pulang "HEX=" + ke_hex(kode_tipe) + " | OCT=" + ke_oktal(kode_tipe) + " | BIN=" + ke_biner(kode_tipe) + " | LEN=" + panjang_byte
putus`;

export const OTIM_APOTEK = `#!datang
<wadah id="apt_akar" arah="kolom">
    <judul id="apt_judul">DISPENSER RESEP APOTEK — CARI_IMAH + .ANU + .CHOE</judul>
    <wadah id="apt_hud" arah="baris">
        <teks id="apt_resep">RESEP: -</teks>
        <teks id="apt_batch">STATUS BATCH: AMAN</teks>
    </wadah>
    <wadah_dinamis id="antrian_obat"></wadah_dinamis>
    <wadah id="apt_aksi" arah="baris">
        <tombol id="btn_verif_pin">VERIFIKASI PIN</tombol>
        <tombol id="btn_cetak_audit">AUDIT .CHOE</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_APOTEK = `@apt_akar { latar: #081519FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@apt_judul { warna: #2DD4BFFF; ukuran_huruf: 20; }
@apt_hud { latar: #11262CFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@antrian_obat { latar: #0D1E23FF; ruang_dalam: 12; }
@btn_cetak_audit { latar: #0D9488FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_APOTEK = `^^ lib/dosis_obat.unll — Cek stok dan kedaluwarsa batch obat
ciptakan fungsi cek_batch(hari_tersisa, stok) maka
    jika hari_tersisa <= 0 maka
        pulang "DITOLAK-KADALUWARSA"
    kecuali stok <= 5 maka
        pulang "PERINGATAN-STOK-TIPIS"
    lain maka
        pulang "LAYAK-SERAH"
    putus
putus`;

export const OTIM_SURYA = `#!datang
<wadah id="sry_akar" arah="kolom">
    <judul id="sry_judul">KONTROLER MICROGRID MPPT — ARENA KU() + PORTAL + .IMAH</judul>
    <wadah id="sry_hud" arah="baris">
        <teks id="sry_watt">DAYA PV: 0 W</teks>
        <teks id="sry_soc">SOC BATERAI: 0%</teks>
    </wadah>
    <wadah_dinamis id="log_mppt"></wadah_dinamis>
    <wadah id="sry_aksi" arah="baris">
        <tombol id="btn_lacak_mppt">LACAK MPPT</tombol>
        <tombol id="btn_simpan_pv">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_SURYA = `@sry_akar { latar: #141008FF; susunan: kolom; jarak: 14; ruang_dalam: 16; tui_bingkai: ganda; }
@sry_judul { warna: #FBBF24FF; ukuran_huruf: 20; }
@sry_hud { latar: #261E0FFF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@log_mppt { latar: #1D170BFF; ruang_dalam: 12; }
@btn_simpan_pv { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_SURYA = `^^ lib/mppt_daya.unll — Perhitungan daya panel surya & proteksi baterai
ciptakan fungsi hitung_watt(volt, ampere) maka
    pulang volt * ampere
putus

ciptakan fungsi mode_cas(soc_persen) maka
    jika soc_persen < 25 maka
        pulang "BULK-PRIORITAS"
    kecuali soc_persen < 85 maka
        pulang "ABSORPSI-MPPT"
    lain maka
        pulang "FLOAT-AMAN"
    putus
putus`;

export const OTIM_CI = `#!datang
<wadah id="ci_akar" arah="kolom">
    <judul id="ci_judul">RUNNER PIPELINE CI/CD — UTAS PARALEL + HASH + .IMAH</judul>
    <wadah id="ci_hud" arah="baris">
        <teks id="ci_tahap">TAHAP: IDLE</teks>
        <teks id="ci_sig">HASH: -</teks>
    </wadah>
    <wadah_dinamis id="dag_build"></wadah_dinamis>
    <wadah id="ci_aksi" arah="baris">
        <tombol id="btn_picu_build">JALANKAN PIPELINE</tombol>
        <tombol id="btn_simpan_ci">ARSIP .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_CI = `@ci_akar { latar: #0B0F17FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@ci_judul { warna: #60A5FAFF; ukuran_huruf: 20; }
@ci_hud { latar: #161F2FFF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@dag_build { latar: #101724FF; ruang_dalam: 12; }
@btn_picu_build { latar: #2563EBFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_CI = `^^ lib/pipeline_hash.unll — Penandaan artefak build dengan hash deterministik
ciptakan fungsi tanda_artefak(nama_rilis, garam) maka
    pulang hash(nama_rilis + "::" + garam)
putus`;

export const OTIM_UDARA = `#!datang
<wadah id="aqi_akar" arah="kolom">
    <judul id="aqi_judul">STASIUN AQI & BALON CUACA — HTTP + KO() + RAYLIB</judul>
    <wadah id="aqi_hud" arah="baris">
        <teks id="aqi_nilai">PM2.5: 0 ug/m3</teks>
        <teks id="aqi_kelas">KATEGORI: BAIK</teks>
    </wadah>
    <wadah_dinamis id="seri_aqi"></wadah_dinamis>
    <wadah id="aqi_aksi" arah="baris">
        <tombol id="btn_tarik_aqi">AMBIL STASIUN</tombol>
        <tombol id="btn_simpan_aqi">EKSPOR .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_UDARA = `@aqi_akar { latar: #09131AFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@aqi_judul { warna: #4ADE80FF; ukuran_huruf: 20; }
@aqi_hud { latar: #122430FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@seri_aqi { latar: #0E1B24FF; ruang_dalam: 12; }
@btn_simpan_aqi { latar: #16A34AFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_UDARA = `^^ lib/aqi_hitung.unll — Klasifikasi indeks kualitas udara PM2.5
ciptakan fungsi kelas_aqi(pm25) maka
    jika pm25 >= 150 maka
        pulang "BERBAHAYA"
    kecuali pm25 >= 55 maka
        pulang "TIDAK-SEHAT"
    lain maka
        pulang "BAIK"
    putus
putus`;

export const OTIM_EV = `#!datang
<wadah id="ev_akar" arah="kolom">
    <judul id="ev_judul">LOAD BALANCER CHARGER EV — PORTAL + .ANU + .IMAH</judul>
    <wadah id="ev_hud" arah="baris">
        <teks id="ev_daya">ALOKASI: 0 kW</teks>
        <teks id="ev_bay">SLOT AKTIF: 0</teks>
    </wadah>
    <wadah_dinamis id="bay_list"></wadah_dinamis>
    <wadah id="ev_aksi" arah="baris">
        <tombol id="btn_imbang">SEIMBANGKAN BEBAN</tombol>
        <tombol id="btn_tagihan">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_EV = `@ev_akar { latar: #0C1118FF; susunan: kolom; jarak: 14; ruang_dalam: 16; tui_bingkai: kotak; }
@ev_judul { warna: #A3E635FF; ukuran_huruf: 20; }
@ev_hud { latar: #182230FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@bay_list { latar: #111923FF; ruang_dalam: 12; }
@btn_tagihan { latar: #65A30DFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_EV = `^^ lib/beban_ev.unll — Pembagi daya aman gardu pengisian kendaraan listrik
ciptakan fungsi bagi_daya_ev(kapasitas_kw, jumlah_mobil) maka
    jika jumlah_mobil <= 0 maka
        pulang 0
    putus
    pulang kapasitas_kw / jumlah_mobil
putus`;

export const OTIM_MUSIK = `#!datang
<wadah id="msk_akar" arah="kolom">
    <judul id="msk_judul">STEP-SEQUENCER CHIPTUNE — EFFORT + TUI + RAYLIB + .IMAH</judul>
    <wadah id="msk_hud" arah="baris">
        <teks id="msk_bpm">TEMPO: 120 BPM</teks>
        <teks id="msk_pola">POLA: A-01</teks>
    </wadah>
    <wadah_dinamis id="piano_roll"></wadah_dinamis>
    <wadah id="msk_aksi" arah="baris">
        <tombol id="btn_putar">PUTAR STEP</tombol>
        <tombol id="btn_simpan_bank">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_MUSIK = `@msk_akar { latar: #130B1AFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@msk_judul { warna: #F472B6FF; ukuran_huruf: 20; }
@msk_hud { latar: #241630FF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@piano_roll { latar: #1A1024FF; ruang_dalam: 12; }
@btn_simpan_bank { latar: #DB2777FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_MUSIK = `^^ lib/pola_nada.unll — Pemetaan langkah 1-indexed sequencer ke notasi nada
ciptakan fungsi label_ketukan(langkah, nada) maka
    pulang "STEP-" + langkah + " [" + huruf_besar(nada) + "]"
putus`;

// ============================================================================
// 40 NEW CODE_GEN ENTRIES (static-401 .. static-440): 10 ID / 10 EN / 10 JA / 10 ES
// ============================================================================

export const DEEP_STATIC_V5_CODEGEN_ENTRIES: DatasetEntry[] = [
  // -------------------- INDONESIAN (10 rows: static-401 .. static-410) --------------------
  makeV5Entry({
    id: 'static-401',
    category: 'code_gen',
    lang: 'id',
    title: 'Mini-Game Sokoban & Labirin Terminal: CLI + TUI SNUL + Raylib GUI + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buatkan game mini Sokoban & Labirin bertahap dalam UNUL yang mudah dibaca tapi terintegrasi penuh: perhitungan grid 1-indexed via modul .unll, pratinjau CLI, kanvas TUI layar_piksel(), tampilan Raylib OTIM/SNUL, dan penyimpanan skor tertinggi ke skor_labirin.imah.',
    intro:
      'Arsitektur mini-game ini memisahkan logika grid 1-indexed di `lib/peta_grid.unll`, merender arena di terminal TUI (`layar_piksel`) sekaligus GUI Raylib (`labirin.otim` + `labirin.snul`), dan menyimpan rekor ke kapsul `.imah` dengan pelindung Hukum Tabu (`coba ... tabu ... pasrah`).',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

^^ 1. Inisialisasi peta 1-indexed (lebar 5, tinggi 3)
takdir.hard LEBAR = 5
takdir.soft peta = ko("#", "#", "#", "#", "#", "#", "P", ".", "B", "#", "#", "#", "#", "#", "#")
takdir.soft langkah = 6
takdir.soft peti_masuk = 2
takdir.soft skor = hitung_skor_labirin(langkah, peti_masuk)
takdir.soft idx_pemain = indeks_petak(2, 2, LEBAR)

^^ 2. Mode CLI + TUI kanvas terminal
ketik("[CLI] Pemain di indeks 1-based=" + idx_pemain + " simbol=" + peta[idx_pemain] + " | Skor=" + skor)
layar_bersih()
layar_piksel(1, 1, "garis_h", "#FACC15")
layar_piksel(2, 2, "penuh", "#38BDF8")
layar_piksel(4, 2, "kotak", "#F97316")

^^ 3. Persistensi rekor ke .imah
takdir.soft arsip = { "pemain": "Raka", "lantai": 1, "langkah": langkah, "skor": skor }
coba maka
    ekspor("skor_labirin.imah", arsip)
    takdir.soft muat = impor("skor_labirin.imah")
    ketik("[IMAH] Rekor tersimpan: " + muat["pemain"] + " -> " + muat["skor"])
tabu galat maka
    ketik("[IMAH] Gagal arsip skor: " + galat)
pasrah

^^ 4. Visualisasi Raylib GUI (OTIM + SNUL) dengan mutasi DOM 1-indexed
takdir.soft ui = rakit_ui("labirin.otim", "labirin.snul")
retas_memori_dom(ui, 1, "LANTAI: 1 | SKOR: " + skor)
retas_memori_dom(ui, 2, "LANGKAH: " + langkah + " | PETI: " + peti_masuk)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Mini-game Sokoban CLI+TUI+Raylib+.imah+.unll.',
  }),

  makeV5Entry({
    id: 'static-402',
    category: 'code_gen',
    lang: 'id',
    title: 'Buku Kas Pribadi Terenkripsi: CLI + TUI + Raylib GUI + .imah + .choe + butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Bangun aplikasi pencatat keuangan pribadi di UNUL yang menggabungkan modul .unll, input kunci rahasia pakai bisik() dan brankas butuh .anu, penyimpanan dompet.imah yang disegel memakai enkripsi_berkas() (.choe), plus ringkasan TUI dan Raylib OTIM/SNUL.',
    intro:
      'Contoh ini memadukan keamanan brankas `.anu` (`butuh .anu`), penyegelan berkas `.choe`, kalkulasi bersih lewat `lib/akuntansi.unll`, serta antarmuka gabungan CLI, TUI, dan Raylib GUI.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/akuntansi.unll"

^^ 1. Kunci brankas .anu dan input frasa sandi aman
takdir.hard PIN_KAS = rahasia("PIN_DOMPET_UTAMA")
takdir.soft masuk = 4500000
takdir.soft keluar = 1850000
takdir.soft sisa = saldo_bersih(masuk, keluar)
takdir.soft status = status_anggaran(sisa, 1000000)
takdir.soft rincian = ko("Gaji:+4500000", "Sewa:-1200000", "Makan:-650000")

^^ 2. Output CLI dan TUI ringkas
ketik("[CLI] Saldo bersih Rp " + sisa + " (" + status + ") | Item#1=" + rincian[1])
layar_bersih()
layar_piksel(2, 2, "garis_h", "#34D399")
ketik("[TUI] Buku Kas Terenkripsi -> Status: " + status)

^^ 3. Ekspor .imah lalu segel ke dompet.imah.choe
takdir.soft buku = { "saldo": sisa, "status": status, "segel_hash": hash(PIN_KAS + "::kas") }
coba maka
    ekspor("dompet.imah", buku)
    enkripsi_berkas("dompet.imah", PIN_KAS)
    dekripsi_berkas("dompet.imah.choe", PIN_KAS)
    takdir.soft hasil = cari_imah("dompet.imah", "status")
    ketik("[IMAH/CHOE] Verifikasi segel berhasil, status=" + hasil)
tabu galat maka
    ketik("[KRIPTO] Galat penyegelan kas: " + galat)
pasrah

^^ 4. Render Raylib OTIM/SNUL dan bebaskan memori
takdir.soft ui = rakit_ui("kas.otim", "kas.snul")
retas_memori_dom(ui, 1, "SALDO: Rp " + sisa)
retas_memori_dom(ui, 2, "SEGEL: .CHOE (" + status + ")")
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Buku kas terenkripsi .imah/.choe/.anu + CLI/TUI/GUI.',
  }),

  makeV5Entry({
    id: 'static-403',
    category: 'code_gen',
    lang: 'id',
    title: 'Hub Rumah Pintar IoT: HTTP ambil_web + utas/buka_portal + TUI SNUL + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi hub rumah pintar UNUL yang mengambil telemetri sensor lewat HTTP ambil_web(), memproses keputusan relay di utas paralel melalui buka_portal(), menampilkan panel TUI & Raylib OTIM/SNUL, dan mencatat status perangkat ke perangkat.imah.',
    intro:
      'Desain ini menjalankan pengambilan telemetri HTTP secara aman di dalam `coba/tabu/pasrah`, mengalirkan keputusan kontrol AC melalui `utas` + `buka_portal`, lalu menyinkronkan CLI, TUI, Raylib GUI, dan `.imah`.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

^^ 1. Konfigurasi sensor dan portal komunikasi utas
takdir.hard URL_SENSOR = "http://127.0.0.1:8080/api/sensor/ruang-tamu"
takdir.soft ruang = ko("RuangTamu", "Dapur", "KamarUtama")
takdir.soft suhu_terukur = 29
takdir.soft p = buka_portal()

coba maka
    takdir.soft respon = ambil_web(URL_SENSOR)
    ketik("[HTTP] Payload sensor: " + respon)
tabu galat maka
    ketik("[HTTP] Mode luring aktif (" + galat + "), gunakan suhu lokal=" + suhu_terukur)
pasrah

^^ 2. Utas pekerja mengevaluasi relay AC via portal
utas maka
    takdir.soft aksi = keputusan_ac(suhu_terukur, 26)
    kirim_portal(p, ruang[1] + ":" + aksi)
putus

takdir.soft perintah_relay = terima_portal(p)
tutup_portal(p)

^^ 3. Tampilan CLI + TUI + penyimpanan perangkat.imah
ketik("[CLI] Perintah portal -> " + perintah_relay)
layar_bersih()
layar_piksel(1, 1, "kotak", "#38BDF8")
takdir.soft log_iot = { "ruang": ruang[1], "suhu": suhu_terukur, "aksi": perintah_relay }
coba maka
    ekspor("perangkat.imah", log_iot)
tabu galat maka
    ketik("[IMAH] Gagal tulis log IoT: " + galat)
pasrah

^^ 4. Panel Raylib GUI (OTIM + SNUL)
takdir.soft ui = rakit_ui("rumah.otim", "rumah.snul")
retas_memori_dom(ui, 1, "RUANG: " + suhu_terukur + "C")
retas_memori_dom(ui, 2, "RELAY: " + perintah_relay)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — IoT Hub HTTP + utas/portal + TUI/Raylib/.imah.',
  }),

  makeV5Entry({
    id: 'static-404',
    category: 'code_gen',
    lang: 'id',
    title: 'Inspektor Paket Biner & Kapsul Base64: baca_biner + ke_hex/ke_biner + TUI + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat utilitas analisator paket biner di UNUL yang mengonversi kode frame ke heksadesimal, oktal, dan biner (ke_hex, ke_oktal, ke_biner), mengemas payload biner memakai baca_biner() ke tangkap_paket.imah, dan menampilkannya pada CLI, TUI, dan Raylib GUI.',
    intro:
      'Aplikasi ini memanfaatkan fungsi olah bilangan biner bawaan Enki (`ke_hex`, `ke_oktal`, `ke_biner`) dan transmutasi biner Base64 (`baca_biner`) ke kapsul `.imah`, dipadukan dengan tampilan CLI, TUI, dan Raylib OTIM/SNUL.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

^^ 1. Buffer statis Arena 5 MB untuk 4 kode tipe frame jaringan
takdir.soft tipe_frame = ku(4)
tipe_frame[1] = 170
tipe_frame[2] = 204
tipe_frame[3] = 240
tipe_frame[4] = 255
takdir.soft ringkas = ringkas_frame(tipe_frame[1], 64)
ketik("[CLI] Bedah frame#1: " + ringkas)

^^ 2. Transmutasi berkas biner ke Base64 dan simpan dalam kapsul .imah
takdir.soft muatan_b64 = "QkVSVEFfQlVGRkVS"
coba maka
    muatan_b64 = baca_biner("contoh_frame.bin")
tabu galat maka
    ketik("[BINER] Berkas sampel belum ada, pakai payload bawaan (" + galat + ")")
pasrah

takdir.soft kapsul = { "header_hex": ke_hex(tipe_frame[1]), "ringkas": ringkas, "payload_b64": muatan_b64 }
coba maka
    ekspor("tangkap_paket.imah", kapsul)
    takdir.soft cek = cari_imah("tangkap_paket.imah", "header_hex")
    ketik("[IMAH] Kapsul paket tersimpan, header=" + cek)
tabu galat maka
    ketik("[IMAH] Galat kapsul: " + galat)
pasrah

^^ 3. Visualisasi TUI dan Raylib GUI
layar_bersih()
layar_piksel(3, 2, "garis_h", "#C084FC")
takdir.soft ui = rakit_ui("paket.otim", "paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(tipe_frame[1]))
retas_memori_dom(ui, 2, ringkas)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Analisator biner Arena ku() + ke_hex/ke_biner + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-405',
    category: 'code_gen',
    lang: 'id',
    title: 'Sistem Dispenser Resep Apotek: cari_imah + butuh .anu + .choe + CLI/TUI/Raylib GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Rancang aplikasi apotek UNUL yang memeriksa kelayakan batch obat via lib/dosis_obat.unll, mencari nomor resep secara hemat RAM dengan cari_imah(), mengautentikasi apoteker via butuh .anu + hash(), menyegel log ke .choe, dan merender TUI + Raylib OTIM/SNUL.',
    intro:
      'Sistem farmasi ini memakai `cari_imah()` agar pencarian resep tidak memuat seluruh database ke RAM, mengunci PIN apoteker lewat `butuh .anu`, dan menampilkan antrean di TUI maupun Raylib GUI.',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/dosis_obat.unll"

^^ 1. Kredensial apoteker imutabel dari .anu dan evaluasi batch
takdir.hard KUNCI_APOTEK = rahasia("KUNCI_AUDIT_APOTEK")
takdir.soft daftar_obat = ko("Parasetamol-500", "Amoksisilin-250", "VitaminC-1000")
takdir.soft kelayakan = cek_batch(120, 18)
takdir.soft jejak_apoteker = hash("APT-04::" + KUNCI_APOTEK)

^^ 2. Arsip resep ke resep.imah + pencarian streaming cari_imah() + segel .choe
takdir.soft resep_data = { "kode": "RX-2026-09", "obat": daftar_obat[1], "status": kelayakan, "audit": jejak_apoteker }
coba maka
    ekspor("resep.imah", resep_data)
    takdir.soft ketemu = cari_imah("resep.imah", "kode")
    enkripsi_berkas("resep.imah", KUNCI_APOTEK)
    ketik("[CLI/IMAH] Resep " + ketemu + " (" + daftar_obat[1] + ") -> " + kelayakan)
tabu galat maka
    ketik("[APOTEK] Galat transaksi resep: " + galat)
pasrah

^^ 3. Tampilan TUI SNUL dan Raylib GUI
layar_bersih()
layar_piksel(2, 1, "garis_h", "#2DD4BF")
takdir.soft ui = rakit_ui("apotek.otim", "apotek.snul")
retas_memori_dom(ui, 1, "RESEP: RX-2026-09 (" + daftar_obat[1] + ")")
retas_memori_dom(ui, 2, "STATUS BATCH: " + kelayakan)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Apotek cari_imah() + .anu + .choe + CLI/TUI/GUI.',
  }),

  makeV5Entry({
    id: 'static-406',
    category: 'code_gen',
    lang: 'id',
    title: 'Kontroler Microgrid Surya MPPT: Arena ku() + utas/portal + TUI SNUL + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat sistem kontroler microgrid panel surya MPPT dalam UNUL menggunakan buffer statis ku() (Arena 5 MB), kalkulasi daya di lib/mppt_daya.unll, utas pembaca sensor via buka_portal(), TUI terminal, Raylib OTIM/SNUL, dan pencatatan siklus ke baterai.imah.',
    intro:
      'Arsitektur microgrid ini menempatkan buffer sampling tegangan pada Arena 5 MB (`untuk array.statis` + `ku()`), menjalankan pelacakan MPPT pada `utas` terpisah, dan menyinkronkan ke TUI, Raylib GUI, serta `baterai.imah`.',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/mppt_daya.unll"

^^ 1. Ring buffer statis 4 sampel tegangan PV di Arena 5 MB
takdir.soft volt_buf = ku(4)
volt_buf[1] = 48
volt_buf[2] = 49
volt_buf[3] = 50
volt_buf[4] = 49
takdir.soft ampere_pv = 12
takdir.soft soc = 68

^^ 2. Pelacakan MPPT paralel memakai utas dan portal dimensi
takdir.soft portal_pv = buka_portal()
utas maka
    takdir.soft daya = hitung_watt(volt_buf[3], ampere_pv)
    takdir.soft mode = mode_cas(soc)
    kirim_portal(portal_pv, daya + "W::" + mode)
putus

takdir.soft hasil_mppt = terima_portal(portal_pv)
tutup_portal(portal_pv)
ketik("[CLI] Telemetri MPPT: " + hasil_mppt + " | SOC=" + soc + "%")

^^ 3. TUI bar energi dan arsip baterai.imah
layar_bersih()
layar_piksel(1, 2, "garis_h", "#FBBF24")
takdir.soft log_pv = { "volt": volt_buf[3], "ampere": ampere_pv, "soc": soc, "hasil": hasil_mppt }
coba maka
    ekspor("baterai.imah", log_pv)
tabu galat maka
    ketik("[IMAH] Gagal arsip baterai: " + galat)
pasrah

^^ 4. Render panel Raylib OTIM/SNUL
takdir.soft ui = rakit_ui("surya.otim", "surya.snul")
retas_memori_dom(ui, 1, "DAYA PV: " + hasil_mppt)
retas_memori_dom(ui, 2, "SOC BATERAI: " + soc + "%")
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — MPPT Surya Arena ku() + utas/portal + TUI/Raylib/.imah.',
  }),

  makeV5Entry({
    id: 'static-407',
    category: 'code_gen',
    lang: 'id',
    title: 'Runner Pipeline CI/CD: utas Paralel + hash() Artefak + SNUL TUI + Raylib DAG + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Bangun runner pipeline CI/CD terpadu di UNUL yang menjalankan tahap lint & build via utas + buka_portal(), menandatangani artefak dengan hash() di lib/pipeline_hash.unll, menyimpan riwayat ke build_log.imah, serta memantau status lewat CLI, TUI, dan Raylib GUI.',
    intro:
      'Runner CI/CD ini memisahkan tanda tangan artefak ke `lib/pipeline_hash.unll`, mengorkestrasi eksekusi tahap build secara paralel lewat `utas` dan `buka_portal`, lalu mencatat hasil ke `build_log.imah` dan dashboard Raylib.',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

^^ 1. Daftar tahap pipeline 1-indexed dan portal hasil
takdir.soft tahap = ko("lint-enki", "tes-unit", "paket-rilis")
takdir.soft p_ci = buka_portal()
takdir.hard VERSI_RILIS = "unul-v5.0.0"

^^ 2. Eksekusi tahap build di utas terpisah
utas maka
    takdir.soft sig = tanda_artefak(VERSI_RILIS, tahap[3])
    kirim_portal(p_ci, "LULUS::" + sig)
putus

takdir.soft laporan_ci = terima_portal(p_ci)
tutup_portal(p_ci)
ketik("[CLI] Pipeline " + VERSI_RILIS + " (" + tahap[1] + " -> " + tahap[3] + "): " + laporan_ci)

^^ 3. Arsip build_log.imah dan indikator TUI
layar_bersih()
layar_piksel(2, 2, "kotak", "#60A5FA")
takdir.soft catatan = { "versi": VERSI_RILIS, "tahap_akhir": tahap[3], "hasil": laporan_ci }
coba maka
    ekspor("build_log.imah", catatan)
    takdir.soft ambil = impor("build_log.imah")
    ketik("[IMAH] Build terarsip: " + ambil["versi"])
tabu galat maka
    ketik("[IMAH] Gagal arsip build: " + galat)
pasrah

^^ 4. Tampilan DAG Raylib GUI (OTIM + SNUL)
takdir.soft ui = rakit_ui("ci.otim", "ci.snul")
retas_memori_dom(ui, 1, "TAHAP: " + tahap[3] + " (SELESAI)")
retas_memori_dom(ui, 2, "HASH: " + laporan_ci)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — CI/CD Runner utas/portal + hash() + .imah + Raylib GUI.',
  }),

  makeV5Entry({
    id: 'static-408',
    category: 'code_gen',
    lang: 'id',
    title: 'Stasiun Kualitas Udara AQI & Balon Cuaca: ambil_web + ko() + TUI + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat stasiun pemantau kualitas udara AQI UNUL yang mengambil data PM2.5 via ambil_web(), menyimpan deret sensor ke ko(), mengklasifikasikan kategori lewat lib/aqi_hitung.unll, menampilkan grafik TUI & Raylib GUI, serta mengekspor ke cuaca_aqi.imah.',
    intro:
      'Stasiun AQI ini memadukan ingest HTTP (`ambil_web`) berpelindung `coba/tabu/pasrah`, array dinamis `ko()` (`untuk array.dinamis`), klasifikasi PM2.5 modular (`.unll`), dan visualisasi Tri-Interface.',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

^^ 1. Deret pembacaan PM2.5 1-indexed dan ingest HTTP berpelindung
takdir.soft seri_pm = ko(28, 42, 64)
takdir.soft sumber_web = "LOKAL"
coba maka
    sumber_web = ambil_web("http://127.0.0.1:8081/aqi/terkini")
tabu galat maka
    sumber_web = "FALLBACK-SENSOR (" + galat + ")"
pasrah

takdir.soft pm_akhir = seri_pm[3]
takdir.soft kategori = kelas_aqi(pm_akhir)
ketik("[CLI] PM2.5=" + pm_akhir + " ug/m3 -> " + kategori + " | Sumber=" + sumber_web)

^^ 2. Kanvas TUI dan ekspor historis cuaca_aqi.imah
layar_bersih()
layar_piksel(1, 3, "garis_h", "#4ADE80")
takdir.soft rekaman = { "pm25": pm_akhir, "kategori": kategori, "sumber": sumber_web }
coba maka
    ekspor("cuaca_aqi.imah", rekaman)
tabu galat maka
    ketik("[IMAH] Galat simpan AQI: " + galat)
pasrah

^^ 3. Dashboard Raylib OTIM/SNUL
takdir.soft ui = rakit_ui("udara.otim", "udara.snul")
retas_memori_dom(ui, 1, "PM2.5: " + pm_akhir + " ug/m3")
retas_memori_dom(ui, 2, "KATEGORI: " + kategori)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Stasiun AQI HTTP + ko() + TUI/Raylib/.imah.',
  }),

  makeV5Entry({
    id: 'static-409',
    category: 'code_gen',
    lang: 'id',
    title: 'Load Balancer Charger EV OCPP: utas/portal + butuh .anu + CLI/TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat pengendali pembagi beban stasiun pengisian EV UNUL yang mengamankan token OCPP lewat butuh .anu, membagi daya gardu di lib/beban_ev.unll secara paralel memakai utas dan buka_portal(), menampilkan TUI + Raylib GUI, serta menyimpan sesi ke sesi_ev.imah.',
    intro:
      'Sistem OCPP ini menggabungkan kredensial imutabel `.anu`, kalkulasi pembagian daya aman (anti-pembagian nol Hukum Enlil) di `lib/beban_ev.unll`, orkestrasi `utas`/`buka_portal`, dan persistensi `sesi_ev.imah`.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/beban_ev.unll"

^^ 1. Token OCPP imutabel dan daftar slot pengisian aktif
takdir.hard TOKEN_OCPP = rahasia("OCPP_STATION_TOKEN")
takdir.soft bay_aktif = ko("BAY-01", "BAY-02", "BAY-03", "BAY-04")
takdir.soft kapasitas_gardu = 240
takdir.soft p_ev = buka_portal()

^^ 2. Utas penyeimbang beban daya per kendaraan
utas maka
    takdir.soft alokasi = bagi_daya_ev(kapasitas_gardu, 4)
    kirim_portal(p_ev, alokasi)
putus

takdir.soft kw_per_bay = terima_portal(p_ev)
tutup_portal(p_ev)
ketik("[CLI] Slot#1=" + bay_aktif[1] + " | Daya per mobil=" + kw_per_bay + " kW")

^^ 3. TUI status bay dan simpan tagihan ke sesi_ev.imah
layar_bersih()
layar_piksel(2, 2, "garis_h", "#A3E635")
takdir.soft sesi = { "bay": bay_aktif[1], "kw_bay": kw_per_bay, "sig": hash(TOKEN_OCPP + "::ev") }
coba maka
    ekspor("sesi_ev.imah", sesi)
tabu galat maka
    ketik("[IMAH] Galat sesi EV: " + galat)
pasrah

^^ 4. Panel Raylib GUI (OTIM + SNUL)
takdir.soft ui = rakit_ui("ev.otim", "ev.snul")
retas_memori_dom(ui, 1, "ALOKASI: " + kw_per_bay + " kW/Bay")
retas_memori_dom(ui, 2, "SLOT AKTIF: 4 (" + bay_aktif[1] + ")")
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Load Balancer EV OCPP utas/portal + .anu + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-410',
    category: 'code_gen',
    lang: 'id',
    title: 'Step-Sequencer Musik Chiptune: effort + ko() + SNUL TUI + Raylib Piano Roll + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi step-sequencer musik chiptune dalam UNUL yang memutar pola 4 ketukan 1-indexed memakai effort dan ko(), memformat notasi di lib/pola_nada.unll, menampilkan TUI bar & Raylib piano roll OTIM/SNUL, dan menyimpan bank patch ke lagu_bank.imah.',
    intro:
      'Sequencer chiptune ini menunjukkan bagaimana perulangan `effort` UNUL, array 1-indexed `ko()`, tampilan TUI `layar_piksel`, Raylib GUI (`musik.otim`/`musik.snul`), dan bank `.imah` berpadu rapi.',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

^^ 1. Pola nada 4 langkah 1-indexed dan tempo
takdir.soft pola = ko("c4", "e4", "g4", "b4")
takdir.soft bpm = 128
takdir.soft idx = 1

^^ 2. Pemutar ketukan CLI + visualisasi TUI memakai effort
layar_bersih()
effort 4 kali maka
    takdir.soft teks_step = label_ketukan(idx, pola[idx])
    ketik("[CLI-SEQ] " + teks_step)
    layar_piksel(idx * 4, 2, "penuh", "#F472B6")
    idx = idx + 1
putus

^^ 3. Simpan bank patch ke lagu_bank.imah
takdir.soft bank = { "nama": "Chiptune-A01", "bpm": bpm, "nada_awal": pola[1] }
coba maka
    ekspor("lagu_bank.imah", bank)
    takdir.soft cek_bank = impor("lagu_bank.imah")
    ketik("[IMAH] Bank tersimpan: " + cek_bank["nama"] + " @ " + cek_bank["bpm"] + " BPM")
tabu galat maka
    ketik("[IMAH] Gagal simpan bank musik: " + galat)
pasrah

^^ 4. Piano roll Raylib GUI (OTIM + SNUL)
takdir.soft ui = rakit_ui("musik.otim", "musik.snul")
retas_memori_dom(ui, 1, "TEMPO: " + bpm + " BPM")
retas_memori_dom(ui, 2, "POLA: " + label_ketukan(1, pola[1]))
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Chiptune Sequencer effort + ko() + TUI/Raylib/.imah.',
  }),

  // -------------------- ENGLISH (10 rows: static-411 .. static-420) --------------------
  makeV5Entry({
    id: 'static-411',
    category: 'code_gen',
    lang: 'en',
    title: 'Roguelike Dungeon Seed Explorer: CLI + SNUL TUI Map + Raylib Minimap + .imah Save',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Write a complete UNUL Roguelike dungeon explorer combining 1-indexed grid math in a .unll module, CLI seed report, TUI layar_piksel() map rendering, Raylib OTIM/SNUL HUD, and persistent save-state in skor_labirin.imah.',
    intro:
      'This multi-layer UNUL game shares 1-indexed tile arithmetic from `lib/peta_grid.unll` across its CLI seed log, terminal pixel canvas (`layar_piksel`), Raylib GUI (`labirin.otim`/`labirin.snul`), and `.imah` save file.',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

^^ 1. Generate 1-indexed dungeon rooms and score
takdir.soft ruang = ko("ENTRANCE", "TORCH-HALL", "TREASURE-VAULT")
takdir.soft seed_acak = acak(1000, 9999)
takdir.soft posisi = indeks_petak(3, 1, 3)
takdir.soft skor_akhir = hitung_skor_labirin(9, 3)
ketik("[CLI] Seed=" + seed_acak + " | Room#" + posisi + "=" + ruang[posisi] + " | Score=" + skor_akhir)

^^ 2. Render TUI dungeon radar and persist to .imah
layar_bersih()
layar_piksel(1, 1, "kotak", "#FACC15")
layar_piksel(3, 1, "penuh", "#22D3EE")
takdir.soft simpanan = { "seed": seed_acak, "ruang": ruang[posisi], "skor": skor_akhir }
coba maka
    ekspor("skor_labirin.imah", simpanan)
    takdir.soft muat = cari_imah("skor_labirin.imah", "ruang")
    ketik("[IMAH] Restored room checkpoint: " + muat)
tabu galat maka
    ketik("[IMAH] Save failed: " + galat)
pasrah

^^ 3. Mount Raylib OTIM/SNUL minimap HUD
takdir.soft ui = rakit_ui("labirin.otim", "labirin.snul")
retas_memori_dom(ui, 1, "FLOOR: " + ruang[posisi] + " (SEED " + seed_acak + ")")
retas_memori_dom(ui, 2, "SCORE: " + skor_akhir)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Roguelike CLI+TUI+Raylib+.imah+.unll.',
  }),

  makeV5Entry({
    id: 'static-412',
    category: 'code_gen',
    lang: 'en',
    title: 'Multi-Currency Sealed Expense Vault: butuh .anu + .choe + .imah + CLI/TUI/Raylib GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build an end-to-end UNUL personal finance vault using butuh .anu for the master passphrase, lib/akuntansi.unll for net balance checks, .imah persistence sealed with enkripsi_berkas() (.choe), plus TUI and Raylib OTIM/SNUL UI.',
    intro:
      'The vault enforces Enki immutability via `butuh .anu`, computes net cashflow through `lib/akuntansi.unll`, encrypts `dompet.imah` into `dompet.imah.choe`, and updates both TUI and Raylib panels.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/akuntansi.unll"

^^ 1. Immutable vault key & net ledger computation
takdir.hard MASTER_KEY = rahasia("LEDGER_MASTER_KEY")
takdir.soft mata_uang = ko("USD", "IDR", "JPY")
takdir.soft sisa = saldo_bersih(3200, 1450)
takdir.soft status = status_anggaran(sisa, 800)
ketik("[CLI] Primary=" + mata_uang[1] + " | Net=" + sisa + " | Health=" + status)

^^ 2. Export .imah ledger and seal reversibly with .choe
takdir.soft catatan = { "currency": mata_uang[1], "net": sisa, "health": status, "digest": hash(MASTER_KEY) }
coba maka
    ekspor("dompet.imah", catatan)
    enkripsi_berkas("dompet.imah", MASTER_KEY)
    dekripsi_berkas("dompet.imah.choe", MASTER_KEY)
    ketik("[CHOE] Sealed and verified dompet.imah.choe cleanly")
tabu galat maka
    ketik("[CHOE] Vault error: " + galat)
pasrah

^^ 3. TUI bar + Raylib GUI dashboard
layar_bersih()
layar_piksel(2, 1, "garis_h", "#34D399")
takdir.soft ui = rakit_ui("kas.otim", "kas.snul")
retas_memori_dom(ui, 1, "BALANCE: " + mata_uang[1] + " " + sisa)
retas_memori_dom(ui, 2, "VAULT: " + status)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Sealed finance ledger .anu/.choe/.imah + CLI/TUI/GUI.',
  }),

  makeV5Entry({
    id: 'static-413',
    category: 'code_gen',
    lang: 'en',
    title: 'Smart Home Watchdog Gateway: HTTP kirim_web + utas/portal + TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Create a UNUL smart-home telemetry gateway that dispatches relay commands via utas + buka_portal(), posts alerts with kirim_web() guarded by coba/tabu/tebus/pasrah, persists state to perangkat.imah, and renders TUI and Raylib OTIM/SNUL views.',
    intro:
      'This implementation demonstrates full Hukum Tabu (`coba/tabu/tebus/pasrah`) around HTTP `kirim_web()`, concurrent relay decisioning via `utas`/`buka_portal`, and unified CLI/TUI/Raylib output.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

^^ 1. Spawn worker thread for thermostat decision
takdir.soft zona = ko("LivingRoom", "ServerCloset")
takdir.soft temp_c = 31
takdir.soft kanal = buka_portal()

utas maka
    takdir.soft cmd = keputusan_ac(temp_c, 25)
    kirim_portal(kanal, zona[2] + "=" + cmd)
putus

takdir.soft keputusan = terima_portal(kanal)
tutup_portal(kanal)

^^ 2. Dispatch HTTP webhook safely with coba/tabu/tebus/pasrah
coba maka
    takdir.soft resp = kirim_web("http://127.0.0.1:8080/relay", keputusan)
    ketik("[HTTP] Relay ACK: " + resp)
tabu galat maka
    ketik("[HTTP] Offline fallback queued: " + galat)
tebus maka
    ketik("[HTTP] Watchdog cycle closed cleanly")
pasrah

^^ 3. Save .imah snapshot + render TUI & Raylib GUI
layar_bersih()
layar_piksel(1, 2, "kotak", "#38BDF8")
takdir.soft snap = { "zone": zona[2], "temp": temp_c, "decision": keputusan }
coba maka
    ekspor("perangkat.imah", snap)
tabu galat maka
    ketik("[IMAH] Persist failed: " + galat)
pasrah

takdir.soft ui = rakit_ui("rumah.otim", "rumah.snul")
retas_memori_dom(ui, 1, "ZONE: " + temp_c + "C")
retas_memori_dom(ui, 2, "CMD: " + keputusan)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Smart home HTTP + utas/portal + tebus + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-414',
    category: 'code_gen',
    lang: 'en',
    title: 'Binary Firmware Capsule Inspector: Arena ku() + ke_hex/ke_biner + tulis_biner + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Write a UNUL binary protocol & firmware capsule tool that stores opcodes in a static Arena buffer ku(), formats hex/octal/binary headers via lib/biner_frame.unll, writes Base64 payloads with tulis_biner() and tangkap_paket.imah, and displays CLI, TUI, and Raylib GUI.',
    intro:
      'By combining `untuk array.statis` (`ku()`), `ke_hex`/`ke_oktal`/`ke_biner`, `tulis_biner()`, `.imah` archival, and Raylib OTIM/SNUL, this tool handles low-level binary inspection cleanly in Enki C.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

^^ 1. Static Arena 5 MB opcode table (1-indexed)
takdir.soft opcodes = ku(3)
opcodes[1] = 127
opcodes[2] = 192
opcodes[3] = 254
takdir.soft header_str = ringkas_frame(opcodes[2], 128)
ketik("[CLI] Decoded Opcode#2 -> " + header_str)

^^ 2. Persist binary payload capsule into .imah and binary mirror
takdir.soft b64_img = "VU5VTF9GSVJNV0FSRQ=="
coba maka
    tulis_biner("firmware_out.bin", b64_img)
    takdir.soft paket = { "opcode": ke_hex(opcodes[2]), "summary": header_str, "b64": b64_img }
    ekspor("tangkap_paket.imah", paket)
    ketik("[BINER/IMAH] Capsule written cleanly")
tabu galat maka
    ketik("[BINER] I/O warning: " + galat)
pasrah

^^ 3. Render TUI hex strip & Raylib GUI panel
layar_bersih()
layar_piksel(2, 2, "garis_h", "#C084FC")
takdir.soft ui = rakit_ui("paket.otim", "paket.snul")
retas_memori_dom(ui, 1, "OPCODE: " + ke_hex(opcodes[2]))
retas_memori_dom(ui, 2, header_str)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Binary firmware capsule Arena ku() + tulis_biner + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-415',
    category: 'code_gen',
    lang: 'en',
    title: 'Pharmacy Cold-Batch Audit Terminal: cari_imah + butuh .anu + .choe + CLI/TUI/Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build a UNUL pharmacy dispensing auditor that checks batch expiry using lib/dosis_obat.unll, queries resep.imah via memory-safe cari_imah(), seals logs with .choe and butuh .anu, and outputs to CLI, TUI, and Raylib GUI.',
    intro:
      'This pharmacy auditor enforces batch expiry rules before dispensing, avoids full-DB RAM loads via `cari_imah()`, and protects audit trails with `.anu` secrets and `.choe` encryption.',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/dosis_obat.unll"

^^ 1. Verify batch expiry & pharmacist vault seal
takdir.hard SEAL_KEY = rahasia("PHARMA_SEAL_KEY")
takdir.soft rak = ko("Insulin-Glargine", "Cefixime-200")
takdir.soft verdict = cek_batch(45, 4)
takdir.soft rec = { "rx": "RX-8841", "drug": rak[1], "verdict": verdict, "sig": hash("RX-8841::" + SEAL_KEY) }

coba maka
    ekspor("resep.imah", rec)
    takdir.soft found = cari_imah("resep.imah", "verdict")
    enkripsi_berkas("resep.imah", SEAL_KEY)
    ketik("[CLI] RX-8841 (" + rak[1] + ") verdict=" + found)
tabu galat maka
    ketik("[PHARMA] Audit error: " + galat)
pasrah

^^ 2. TUI alert banner + Raylib GUI
layar_bersih()
layar_piksel(1, 1, "garis_h", "#2DD4BF")
takdir.soft ui = rakit_ui("apotek.otim", "apotek.snul")
retas_memori_dom(ui, 1, "RX-8841: " + rak[1])
retas_memori_dom(ui, 2, "BATCH: " + verdict)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Pharmacy cari_imah() + .anu + .choe + CLI/TUI/GUI.',
  }),

  makeV5Entry({
    id: 'static-416',
    category: 'code_gen',
    lang: 'en',
    title: 'Solar Microgrid MPPT Fault Monitor: Arena ku() + utas/portal + TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Create a UNUL solar MPPT monitor using a fixed Arena 5 MB buffer ku(), worker thread utas with buka_portal(), charge-mode classification via lib/mppt_daya.unll, battery cycle archival in baterai.imah, and TUI + Raylib OTIM/SNUL views.',
    intro:
      'By allocating telemetry samples in Enki static Arena (`untuk array.statis` + `ku()`) and isolating MPPT calculation inside `utas`, the Raylib UI thread stays responsive while writing cycle logs to `baterai.imah`.',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/mppt_daya.unll"

^^ 1. Fixed 3-slot Arena buffer for panel currents
takdir.soft arus = ku(3)
arus[1] = 9
arus[2] = 14
arus[3] = 11
takdir.soft soc_now = 22
takdir.soft portal = buka_portal()

utas maka
    takdir.soft watt = hitung_watt(52, arus[2])
    takdir.soft stage = mode_cas(soc_now)
    kirim_portal(portal, watt + "W | " + stage)
putus

takdir.soft telemetry = terima_portal(portal)
tutup_portal(portal)
ketik("[CLI] MPPT Snapshot -> " + telemetry)

^^ 2. Archive to baterai.imah + render TUI & Raylib
layar_bersih()
layar_piksel(2, 1, "garis_h", "#FBBF24")
coba maka
    ekspor("baterai.imah", { "telemetry": telemetry, "soc": soc_now })
tabu galat maka
    ketik("[IMAH] Battery log failed: " + galat)
pasrah

takdir.soft ui = rakit_ui("surya.otim", "surya.snul")
retas_memori_dom(ui, 1, "PV: " + telemetry)
retas_memori_dom(ui, 2, "SOC: " + soc_now + "%")
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Solar MPPT Arena ku() + utas/portal + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-417',
    category: 'code_gen',
    lang: 'en',
    title: 'CI/CD Artifact Signer & Build Tracker: butuh .anu + utas/portal + .choe + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build a UNUL CI/CD artifact signing runner that reads a signing salt from butuh .anu, hashes artifacts in a background utas via buka_portal(), seals build_log.imah with .choe, and displays build progress in CLI, TUI, and Raylib GUI.',
    intro:
      'This CI runner pairs `butuh .anu` signing secrets with parallel `utas` execution, `.choe` build-log sealing, and unified CLI/TUI/Raylib observability.',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

^^ 1. Signing salt from .anu vault & parallel stage portal
takdir.hard SIGN_SALT = rahasia("CI_SIGNING_SALT")
takdir.soft stages = ko("compile-enki", "audit-tests", "release-zip")
takdir.soft p = buka_portal()

utas maka
    takdir.soft digest = tanda_artefak(stages[3], SIGN_SALT)
    kirim_portal(p, digest)
putus

takdir.soft sig_out = terima_portal(p)
tutup_portal(p)
ketik("[CLI] Signed " + stages[3] + " -> " + sig_out)

^^ 2. Save build_log.imah and seal into .choe
coba maka
    ekspor("build_log.imah", { "stage": stages[3], "digest": sig_out })
    enkripsi_berkas("build_log.imah", SIGN_SALT)
tabu galat maka
    ketik("[CI] Seal error: " + galat)
pasrah

^^ 3. Render TUI + Raylib DAG
layar_bersih()
layar_piksel(1, 2, "kotak", "#60A5FA")
takdir.soft ui = rakit_ui("ci.otim", "ci.snul")
retas_memori_dom(ui, 1, "STAGE: " + stages[3] + " OK")
retas_memori_dom(ui, 2, "SIG: " + sig_out)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — CI/CD Signer .anu + utas/portal + .choe + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-418',
    category: 'code_gen',
    lang: 'en',
    title: 'Weather Balloon AQI Regex & HTTP Telemetry Station: cocok + ko() + TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Write a UNUL weather-balloon AQI station that validates telemetry packet IDs with regex cocok, fetches remote readings via ambil_web(), classifies PM2.5 through lib/aqi_hitung.unll, exports to cuaca_aqi.imah, and renders CLI, TUI, and Raylib GUI.',
    intro:
      'Using UNUL native regex `cocok`, HTTP `ambil_web()`, dynamic lists `ko()`, and `.imah` archival, this telemetry station validates incoming balloon packets cleanly across all three interfaces.',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

^^ 1. Validate balloon callsign with regex cocok
takdir.soft callsign = "BALON-2026-A9"
takdir.soft valid = cocok(callsign, "^BALON-[0-9]{4}-[A-Z][0-9]$")
takdir.soft readings = ko(18, 37, 162)
takdir.soft status_aqi = kelas_aqi(readings[3])
ketik("[CLI] Callsign=" + callsign + " valid=" + valid + " | PM2.5=" + readings[3] + " (" + status_aqi + ")")

^^ 2. Push telemetry summary via HTTP & persist cuaca_aqi.imah
coba maka
    takdir.soft ack = kirim_web("http://127.0.0.1:8081/balloon", callsign + ":" + status_aqi)
    ketik("[HTTP] Ingest ACK: " + ack)
tabu galat maka
    ketik("[HTTP] Buffered locally: " + galat)
pasrah

coba maka
    ekspor("cuaca_aqi.imah", { "callsign": callsign, "pm25": readings[3], "kelas": status_aqi })
tabu galat maka
    ketik("[IMAH] Export error: " + galat)
pasrah

^^ 3. TUI strip + Raylib OTIM/SNUL view
layar_bersih()
layar_piksel(2, 2, "garis_h", "#4ADE80")
takdir.soft ui = rakit_ui("udara.otim", "udara.snul")
retas_memori_dom(ui, 1, "PM2.5: " + readings[3] + " (" + callsign + ")")
retas_memori_dom(ui, 2, "AQI: " + status_aqi)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Weather Balloon regex cocok + HTTP + .imah + CLI/TUI/GUI.',
  }),

  makeV5Entry({
    id: 'static-419',
    category: 'code_gen',
    lang: 'en',
    title: 'EV Fleet Dynamic Tariff & OCPP Load Balancer: utas/portal + butuh .anu + Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Create a UNUL EV charging load balancer that distributes substation power safely via lib/beban_ev.unll on a worker utas + buka_portal(), authenticates station keys via butuh .anu, logs billing into sesi_ev.imah, and renders CLI, TUI, and Raylib GUI.',
    intro:
      'This OCPP controller protects against division-by-zero (`Hukum Enlil`), allocates power per vehicle concurrently via `utas`/`buka_portal`, and records signed billing capsules in `sesi_ev.imah`.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/beban_ev.unll"

^^ 1. Station API secret & active EV bay list
takdir.hard API_SECRET = rahasia("EV_OCPP_KEY")
takdir.soft bays = ko("DC-FAST-1", "DC-FAST-2", "DC-FAST-3")
takdir.soft p = buka_portal()

utas maka
    takdir.soft kw = bagi_daya_ev(180, 3)
    kirim_portal(p, kw)
putus

takdir.soft per_bay = terima_portal(p)
tutup_portal(p)
ketik("[CLI] Active bays=3 | Allocated=" + per_bay + " kW | First=" + bays[1])

^^ 2. Save billing record to sesi_ev.imah + render TUI & Raylib GUI
layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")
coba maka
    ekspor("sesi_ev.imah", { "bay": bays[1], "kw": per_bay, "auth": hash(API_SECRET) })
tabu galat maka
    ketik("[IMAH] Billing write error: " + galat)
pasrah

takdir.soft ui = rakit_ui("ev.otim", "ev.snul")
retas_memori_dom(ui, 1, "ALLOCATION: " + per_bay + " kW")
retas_memori_dom(ui, 2, "ACTIVE BAY: " + bays[1])
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — EV OCPP balancer utas/portal + .anu + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-420',
    category: 'code_gen',
    lang: 'en',
    title: 'Chiptune Chord Arpeggiator & Patch Bank: effort + ko() + TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build a UNUL chiptune step-sequencer that steps through a 4-note 1-indexed arpeggio using effort and ko(), formats labels in lib/pola_nada.unll, renders a TUI bar and Raylib piano-roll GUI, and saves patches to lagu_bank.imah.',
    intro:
      'Using UNUL `effort` loops, 1-indexed `ko()` arrays, shared `.unll` formatting, and `.imah` persistence, this music tracker coordinates terminal and Raylib piano-roll visuals cleanly.',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

^^ 1. 4-step 1-indexed arpeggio sequence
takdir.soft notes = ko("a3", "c4", "e4", "a4")
takdir.soft step = 1
layar_bersih()

effort 4 kali maka
    takdir.soft line = label_ketukan(step, notes[step])
    ketik("[CLI-ARP] " + line)
    layar_piksel(step * 3, 2, "penuh", "#F472B6")
    step = step + 1
putus

^^ 2. Export patch bank to lagu_bank.imah & launch Raylib GUI
coba maka
    ekspor("lagu_bank.imah", { "patch": "Arp-Minor", "bpm": 140, "root": notes[1] })
tabu galat maka
    ketik("[IMAH] Patch export error: " + galat)
pasrah

takdir.soft ui = rakit_ui("musik.otim", "musik.snul")
retas_memori_dom(ui, 1, "TEMPO: 140 BPM")
retas_memori_dom(ui, 2, "ROOT: " + label_ketukan(1, notes[1]))
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C verified (0 errors) — Chiptune arpeggiator effort + ko() + .imah + Raylib GUI.',
  }),

  // -------------------- JAPANESE (10 rows: static-421 .. static-430) --------------------
  makeV5Entry({
    id: 'static-421',
    category: 'code_gen',
    lang: 'ja',
    title: '倉庫番＆ダンジョン探索ゲーム（CLI + SNUL TUI + Raylib GUI + .imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語で1始まり座標の倉庫番・ダンジョン探索アプリを作成してください。.unllモジュールでスコア計算を行い、CLI出力・TUI描画（layar_piksel）・Raylib OTIM/SNUL画面・skor_labirin.imah保存を統合してください。',
    intro:
      '`lib/peta_grid.unll` で1始まり座標計算を共通化し、CLIログ・TUIピクセル描画・Raylib GUI（`labirin.otim`/`labirin.snul`）・`.imah` ハイスコア保存を統合した完全実装です。',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

^^ 1始まりグリッドとスコア計算
takdir.soft grid = ko("#", "P", ".", "B", "#")
takdir.soft pos = indeks_petak(2, 1, 5)
takdir.soft skor = hitung_skor_labirin(7, 2)
ketik("[CLI] 位置=" + pos + " 記号=" + grid[pos] + " スコア=" + skor)

^^ TUI描画と .imah 保存
layar_bersih()
layar_piksel(2, 1, "penuh", "#FACC15")
coba maka
    ekspor("skor_labirin.imah", { "pemain": "Kenji", "skor": skor })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

^^ Raylib OTIM/SNUL 表示と解放
takdir.soft ui = rakit_ui("labirin.otim", "labirin.snul")
retas_memori_dom(ui, 1, "FLOOR: 1 | SCORE: " + skor)
retas_memori_dom(ui, 2, "PLAYER TILE: " + grid[pos])
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 倉庫番ゲーム CLI+TUI+Raylib+.imah。',
  }),

  makeV5Entry({
    id: 'static-422',
    category: 'code_gen',
    lang: 'ja',
    title: '暗号化家計簿金庫（butuh .anu + .choe + .imah + CLI/TUI/Raylib GUI）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語で暗号化家計簿アプリを作成してください。butuh .anu の秘密鍵と lib/akuntansi.unll を使い、dompet.imah を enkripsi_berkas()（.choe）で封印し、CLI・TUI・Raylib OTIM/SNUL を統合してください。',
    intro:
      '不変の `.anu` 秘密金庫と `.choe` 可逆暗号化を組み合わせ、家計残高を CLI・TUI・Raylib GUI の3画面へ同時反映します。',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/akuntansi.unll"

^^ 秘密鍵取得と収支計算
takdir.hard KAGI = rahasia("KAKEIBO_MASTER_PIN")
takdir.soft item = ko("Kyuryo:+320000", "Yachin:-95000")
takdir.soft zandaka = saldo_bersih(320000, 95000)
takdir.soft jotai = status_anggaran(zandaka, 100000)
ketik("[CLI] 残高=" + zandaka + " JPY (" + jotai + ") | 1件目=" + item[1])

^^ .imah 出力と .choe 暗号化検証
coba maka
    ekspor("dompet.imah", { "zandaka": zandaka, "jotai": jotai, "sig": hash(KAGI) })
    enkripsi_berkas("dompet.imah", KAGI)
    dekripsi_berkas("dompet.imah.choe", KAGI)
tabu galat maka
    ketik("[CHOE] 暗号化エラー: " + galat)
pasrah

^^ TUI と Raylib GUI 描画
layar_bersih()
layar_piksel(1, 1, "garis_h", "#34D399")
takdir.soft ui = rakit_ui("kas.otim", "kas.snul")
retas_memori_dom(ui, 1, "BALANCE: " + zandaka + " JPY")
retas_memori_dom(ui, 2, "SEAL: " + jotai)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 暗号化家計簿 .anu/.choe/.imah + CLI/TUI/GUI。',
  }),

  makeV5Entry({
    id: 'static-423',
    category: 'code_gen',
    lang: 'ja',
    title: 'スマートホームHTTP＆並列リレーハブ（ambil_web + utas/portal + Raylib + .imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語でスマートホーム制御ハブを構築してください。ambil_web() によるセンサー取得、utas + buka_portal() の並列リレー判定、perangkat.imah 保存、TUIおよびRaylib OTIM/SNUL表示を統合してください。',
    intro:
      'HTTPセンサー取得を `coba/tabu/pasrah` で保護し、`utas` と `buka_portal` で空調リレー判定を非同期実行する統合スマートホーム実装です。',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

^^ センサー取得とポータル初期化
takdir.soft heya = ko("Living", "Study")
takdir.soft ondo = 28
takdir.soft p = buka_portal()

coba maka
    takdir.soft web_res = ambil_web("http://127.0.0.1:8080/home/temp")
    ketik("[HTTP] 受信: " + web_res)
tabu galat maka
    ketik("[HTTP] オフライン継続: " + galat)
pasrah

utas maka
    kirim_portal(p, heya[1] + ":" + keputusan_ac(ondo, 25))
putus

takdir.soft cmd = terima_portal(p)
tutup_portal(p)
ketik("[CLI] リレー指令: " + cmd)

^^ .imah 保存と TUI / Raylib 表示
layar_bersih()
layar_piksel(1, 2, "kotak", "#38BDF8")
coba maka
    ekspor("perangkat.imah", { "heya": heya[1], "ondo": ondo, "cmd": cmd })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("rumah.otim", "rumah.snul")
retas_memori_dom(ui, 1, "ROOM: " + ondo + "C")
retas_memori_dom(ui, 2, "RELAY: " + cmd)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— スマートホーム HTTP + utas/portal + .imah + GUI。',
  }),

  makeV5Entry({
    id: 'static-424',
    category: 'code_gen',
    lang: 'ja',
    title: 'バイナリパケット解析器（Arena ku() + ke_hex/ke_biner + .imah + Raylib GUI）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語でバイナリフレーム解析器を作成してください。untuk array.statis の ku() バッファ、ke_hex/ke_oktal/ke_biner 変換、tangkap_paket.imah 保存、TUIおよびRaylib GUIを統合してください。',
    intro:
      '5MB静的アリーナ `ku()` にパケットヘッダを格納し、16進・8進・2進変換と `.imah` カプセル保存・Raylib表示を一気通貫で行います。',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

^^ 静的アリーナ5MBバッファ（1始まり）
takdir.soft hdr = ku(3)
hdr[1] = 165
hdr[2] = 210
hdr[3] = 255
takdir.soft desc = ringkas_frame(hdr[1], 96)
ketik("[CLI] フレーム解析: " + desc)

^^ .imah カプセル保存と TUI / Raylib 表示
layar_bersih()
layar_piksel(2, 2, "garis_h", "#C084FC")
coba maka
    ekspor("tangkap_paket.imah", { "hex": ke_hex(hdr[1]), "desc": desc })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("paket.otim", "paket.snul")
retas_memori_dom(ui, 1, "HEADER: " + ke_hex(hdr[1]))
retas_memori_dom(ui, 2, desc)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— バイナリ解析 Arena ku() + ke_hex + .imah + GUI。',
  }),

  makeV5Entry({
    id: 'static-425',
    category: 'code_gen',
    lang: 'ja',
    title: '調剤薬局バッチ監査システム（cari_imah + butuh .anu + .choe + CLI/TUI/Raylib）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語で調剤薬局の処方箋監査ツールを作成してください。lib/dosis_obat.unll による期限チェック、cari_imah() の省メモリ検索、butuh .anu と .choe 封印、TUI/Raylib GUI を統合してください。',
    intro:
      '省メモリ検索 `cari_imah()` と `.anu`/`.choe` 暗号封印を組み合わせた調剤監査ターミナルです。',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/dosis_obat.unll"

takdir.hard PIN = rahasia("YAKKYOKU_PIN")
takdir.soft kusuri = ko("Loxoprofen-60", "Amoxicillin-250")
takdir.soft hantei = cek_batch(90, 24)

coba maka
    ekspor("resep.imah", { "kode": "RX-JP-12", "kusuri": kusuri[1], "hantei": hantei })
    takdir.soft found = cari_imah("resep.imah", "hantei")
    enkripsi_berkas("resep.imah", PIN)
    ketik("[CLI] 処方箋監査=" + found + " (" + kusuri[1] + ")")
tabu galat maka
    ketik("[APOTEK] 監査エラー: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 2, "garis_h", "#2DD4BF")
takdir.soft ui = rakit_ui("apotek.otim", "apotek.snul")
retas_memori_dom(ui, 1, "RX-JP-12: " + kusuri[1])
retas_memori_dom(ui, 2, "STATUS: " + hantei)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 調剤監査 cari_imah() + .anu + .choe + GUI。',
  }),

  makeV5Entry({
    id: 'static-426',
    category: 'code_gen',
    lang: 'ja',
    title: '太陽光マイクログリッドMPPT制御（Arena ku() + utas/portal + .imah + Raylib）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語で太陽光MPPTコントローラを作成してください。untuk array.statis の ku()、utas と buka_portal() による電力計算、baterai.imah ログ保存、TUIとRaylib OTIM/SNUL画面を統合してください。',
    intro:
      '静的アリーナ配列 `ku()` と並列ワーカー `utas` により、太陽光発電量と蓄電池SOCをリアルタイム監視します。',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/mppt_daya.unll"

takdir.soft v_ring = ku(3)
v_ring[1] = 47
v_ring[2] = 51
v_ring[3] = 50
takdir.soft soc = 88
takdir.soft p = buka_portal()

utas maka
    kirim_portal(p, hitung_watt(v_ring[2], 15) + "W::" + mode_cas(soc))
putus

takdir.soft mppt = terima_portal(p)
tutup_portal(p)
ketik("[CLI] 太陽光MPPT=" + mppt)

layar_bersih()
layar_piksel(2, 1, "garis_h", "#FBBF24")
coba maka
    ekspor("baterai.imah", { "mppt": mppt, "soc": soc })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("surya.otim", "surya.snul")
retas_memori_dom(ui, 1, "PV: " + mppt)
retas_memori_dom(ui, 2, "SOC: " + soc + "%")
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 太陽光MPPT Arena ku() + utas/portal + .imah + GUI。',
  }),

  makeV5Entry({
    id: 'static-427',
    category: 'code_gen',
    lang: 'ja',
    title: 'CI/CD並列ビルドランナー＆署名器（utas/portal + hash() + .imah + Raylib）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語でCI/CDビルドランナーを作成してください。utas と buka_portal() でビルドステージを実行し、lib/pipeline_hash.unll の hash() 署名、build_log.imah 記録、TUIおよびRaylib GUIを統合してください。',
    intro:
      '並列ジョブの署名ハッシュをポータル経由で集約し、`.imah` ログと Raylib DAG 画面へ反映します。',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

takdir.soft jobs = ko("lint", "unit-test", "deploy-worker")
takdir.soft p = buka_portal()

utas maka
    kirim_portal(p, tanda_artefak("unul-500", jobs[3]))
putus

takdir.soft digest = terima_portal(p)
tutup_portal(p)
ketik("[CLI] ビルド署名=" + digest)

layar_bersih()
layar_piksel(1, 2, "kotak", "#60A5FA")
coba maka
    ekspor("build_log.imah", { "job": jobs[3], "digest": digest })
tabu galat maka
    ketik("[IMAH] 記録失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("ci.otim", "ci.snul")
retas_memori_dom(ui, 1, "JOB: " + jobs[3])
retas_memori_dom(ui, 2, "HASH: " + digest)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— CI/CD ランナー utas/portal + hash() + .imah + GUI。',
  }),

  makeV5Entry({
    id: 'static-428',
    category: 'code_gen',
    lang: 'ja',
    title: '大気質AQI＆気象観測ステーション（ambil_web + ko() + .imah + Raylib GUI）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語で大気質AQI観測アプリを作成してください。ambil_web() でのデータ取得、ko() 配列管理、lib/aqi_hitung.unll 判定、cuaca_aqi.imah 出力、TUI/Raylib GUI表示を統合してください。',
    intro:
      'PM2.5系列データを動的配列 `ko()` で保持し、HTTP取得失敗時も安全にローカル継続して `.imah` と Raylib へ出力します。',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

takdir.soft pm = ko(19, 34, 72)
takdir.soft kelas = kelas_aqi(pm[3])

coba maka
    takdir.soft raw = ambil_web("http://127.0.0.1:8081/aqi/tokyo")
    ketik("[HTTP] 観測データ: " + raw)
tabu galat maka
    ketik("[HTTP] ローカル測定を使用: " + galat)
pasrah

ketik("[CLI] PM2.5=" + pm[3] + " 判定=" + kelas)
layar_bersih()
layar_piksel(2, 2, "garis_h", "#4ADE80")
coba maka
    ekspor("cuaca_aqi.imah", { "pm25": pm[3], "kelas": kelas })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("udara.otim", "udara.snul")
retas_memori_dom(ui, 1, "PM2.5: " + pm[3])
retas_memori_dom(ui, 2, "CLASS: " + kelas)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— 大気質AQI HTTP + ko() + .imah + GUI。',
  }),

  makeV5Entry({
    id: 'static-429',
    category: 'code_gen',
    lang: 'ja',
    title: 'EV急速充電器OCPP負荷分散システム（utas/portal + butuh .anu + .imah + Raylib）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語でEV充電器の電力負荷分散アプリを作成してください。butuh .anu の秘密トークン、utas と buka_portal() による並列配分計算、sesi_ev.imah 保存、TUI/Raylib GUI を統合してください。',
    intro:
      '複数EVベイへの電力配分を `lib/beban_ev.unll` と並列 `utas` で算出し、`.anu` 署名付きで `sesi_ev.imah` へ記録します。',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/beban_ev.unll"

takdir.hard TOKEN = rahasia("OCPP_JP_SECRET")
takdir.soft bay = ko("EV-A1", "EV-A2")
takdir.soft p = buka_portal()

utas maka
    kirim_portal(p, bagi_daya_ev(150, 2))
putus

takdir.soft kw = terima_portal(p)
tutup_portal(p)
ketik("[CLI] 配分電力=" + kw + " kW | 先頭ベイ=" + bay[1])

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")
coba maka
    ekspor("sesi_ev.imah", { "bay": bay[1], "kw": kw, "sig": hash(TOKEN) })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("ev.otim", "ev.snul")
retas_memori_dom(ui, 1, "POWER: " + kw + " kW")
retas_memori_dom(ui, 2, "BAY: " + bay[1])
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— EV負荷分散 utas/portal + .anu + .imah + GUI。',
  }),

  makeV5Entry({
    id: 'static-430',
    category: 'code_gen',
    lang: 'ja',
    title: 'チップチューン・ステップシーケンサー（effort + ko() + TUI/Raylib + .imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL言語で4ステップのチップチューンシーケンサーを作成してください。effort ループと 1始まり配列 ko()、lib/pola_nada.unll、TUI描画、Raylib ピアノロール、lagu_bank.imah 保存を統合してください。',
    intro:
      'UNULの `effort` 反復と1始まり配列 `ko()` で4拍パターンを再生・可視化し、パッチを `lagu_bank.imah` へ保存します。',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

takdir.soft nada = ko("d4", "f4", "a4", "c5")
takdir.soft i = 1
layar_bersih()

effort 4 kali maka
    ketik("[CLI-SEQ] " + label_ketukan(i, nada[i]))
    layar_piksel(i * 3, 2, "penuh", "#F472B6")
    i = i + 1
putus

coba maka
    ekspor("lagu_bank.imah", { "bank": "Chip-JP01", "bpm": 132, "root": nada[1] })
tabu galat maka
    ketik("[IMAH] 保存失敗: " + galat)
pasrah

takdir.soft ui = rakit_ui("musik.otim", "musik.snul")
retas_memori_dom(ui, 1, "TEMPO: 132 BPM")
retas_memori_dom(ui, 2, label_ketukan(1, nada[1]))
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Enki C 検証合格（エラー0件）— チップチューンシーケンサー effort + ko() + .imah + GUI。',
  }),

  // -------------------- SPANISH (10 rows: static-431 .. static-440) --------------------
  makeV5Entry({
    id: 'static-431',
    category: 'code_gen',
    lang: 'es',
    title: 'Arcade Sokoban y Mazmorra: CLI + TUI SNUL + Raylib GUI + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea un minijuego Sokoban en UNUL que integre cálculo de cuadrícula 1-indexed en lib/peta_grid.unll, reporte CLI, lienzo TUI layar_piksel(), interfaz Raylib OTIM/SNUL y guardado de puntajes en skor_labirin.imah.',
    intro:
      'Este minijuego comparte la matemática de celdas 1-indexed desde `lib/peta_grid.unll` entre la consola CLI, el mapa TUI `layar_piksel`, el HUD Raylib y el archivo `skor_labirin.imah`.',
    extraFiles: [
      { filename: 'lib/peta_grid.unll', lang: 'unul', content: UNLL_LABIRIN },
      { filename: 'labirin.otim', lang: 'xml', content: OTIM_LABIRIN },
      { filename: 'labirin.snul', lang: 'css', content: SNUL_LABIRIN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/peta_grid.unll"

takdir.soft mapa = ko("#", "P", ".", "B", "#")
takdir.soft idx = indeks_petak(2, 1, 5)
takdir.soft puntos = hitung_skor_labirin(5, 2)
ketik("[CLI] Celda=" + idx + " (" + mapa[idx] + ") | Puntos=" + puntos)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FACC15")
coba maka
    ekspor("skor_labirin.imah", { "jugador": "Mateo", "puntos": puntos })
tabu galat maka
    ketik("[IMAH] Error al guardar puntaje: " + galat)
pasrah

takdir.soft ui = rakit_ui("labirin.otim", "labirin.snul")
retas_memori_dom(ui, 1, "NIVEL 1 | PUNTOS: " + puntos)
retas_memori_dom(ui, 2, "FICHA: " + mapa[idx])
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Arcade Sokoban CLI+TUI+Raylib+.imah.',
  }),

  makeV5Entry({
    id: 'static-432',
    category: 'code_gen',
    lang: 'es',
    title: 'Libro Contable Cifrado: butuh .anu + .choe + .imah + CLI/TUI/Raylib GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Desarrolla una app de finanzas personales en UNUL con bóveda butuh .anu, lógica en lib/akuntansi.unll, exportación a dompet.imah sellada con enkripsi_berkas() (.choe) y visualización CLI, TUI y Raylib OTIM/SNUL.',
    intro:
      'Combina secretos inmutables `.anu`, sellado reversible `.choe` sobre `dompet.imah` y actualización simultánea en CLI, TUI y Raylib GUI.',
    extraFiles: [
      { filename: 'lib/akuntansi.unll', lang: 'unul', content: UNLL_KAS },
      { filename: 'kas.otim', lang: 'xml', content: OTIM_KAS },
      { filename: 'kas.snul', lang: 'css', content: SNUL_KAS },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/akuntansi.unll"

takdir.hard CLAVE = rahasia("CLAVE_LIBRO_CONTABLE")
takdir.soft movs = ko("Ingreso:+2400", "Alquiler:-850")
takdir.soft saldo = saldo_bersih(2400, 850)
takdir.soft estado = status_anggaran(saldo, 600)
ketik("[CLI] Saldo=" + saldo + " EUR (" + estado + ") | #1=" + movs[1])

coba maka
    ekspor("dompet.imah", { "saldo": saldo, "estado": estado, "hash": hash(CLAVE) })
    enkripsi_berkas("dompet.imah", CLAVE)
    dekripsi_berkas("dompet.imah.choe", CLAVE)
tabu galat maka
    ketik("[CHOE] Error de sellado: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 2, "garis_h", "#34D399")
takdir.soft ui = rakit_ui("kas.otim", "kas.snul")
retas_memori_dom(ui, 1, "SALDO: " + saldo + " EUR")
retas_memori_dom(ui, 2, "ESTADO: " + estado)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Libro contable .anu/.choe/.imah + CLI/TUI/GUI.',
  }),

  makeV5Entry({
    id: 'static-433',
    category: 'code_gen',
    lang: 'es',
    title: 'Hub Domótico IoT: HTTP ambil_web + utas/portal + TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea un controlador domótico en UNUL que consulte telemetría vía ambil_web(), decida el relé en un hilo utas mediante buka_portal(), guarde estado en perangkat.imah y renderice TUI y Raylib OTIM/SNUL.',
    intro:
      'Orquesta peticiones HTTP protegidas con Hukum Tabu, hilos concurrentes `utas`/`buka_portal` y persistencia `.imah` en un solo flujo UNUL.',
    extraFiles: [
      { filename: 'lib/sensor_iot.unll', lang: 'unul', content: UNLL_RUMAH },
      { filename: 'rumah.otim', lang: 'xml', content: OTIM_RUMAH },
      { filename: 'rumah.snul', lang: 'css', content: SNUL_RUMAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_iot.unll"

takdir.soft salas = ko("Salon", "Oficina")
takdir.soft temp = 30
takdir.soft p = buka_portal()

coba maka
    takdir.soft resp = ambil_web("http://127.0.0.1:8080/domotica/temp")
    ketik("[HTTP] Respuesta: " + resp)
tabu galat maka
    ketik("[HTTP] Modo local activo: " + galat)
pasrah

utas maka
    kirim_portal(p, salas[1] + ":" + keputusan_ac(temp, 25))
putus

takdir.soft orden = terima_portal(p)
tutup_portal(p)
ketik("[CLI] Orden relé: " + orden)

layar_bersih()
layar_piksel(1, 2, "kotak", "#38BDF8")
coba maka
    ekspor("perangkat.imah", { "sala": salas[1], "temp": temp, "orden": orden })
tabu galat maka
    ketik("[IMAH] Error de guardado: " + galat)
pasrah

takdir.soft ui = rakit_ui("rumah.otim", "rumah.snul")
retas_memori_dom(ui, 1, "SALA: " + temp + "C")
retas_memori_dom(ui, 2, "RELE: " + orden)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Domótica HTTP + utas/portal + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-434',
    category: 'code_gen',
    lang: 'es',
    title: 'Inspector Binario de Tramas: Arena ku() + ke_hex/ke_biner + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Construye un analizador de tramas binarias en UNUL con buffer estático ku() (Arena 5 MB), conversión ke_hex/ke_oktal/ke_biner vía lib/biner_frame.unll, cápsula tangkap_paket.imah y vistas TUI + Raylib GUI.',
    intro:
      'Aprovecha la Arena estática de 5 MB (`untuk array.statis` + `ku()`) para inspeccionar cabeceras en hexadecimal, octal y binario antes de archivarlas en `.imah`.',
    extraFiles: [
      { filename: 'lib/biner_frame.unll', lang: 'unul', content: UNLL_PAKET },
      { filename: 'paket.otim', lang: 'xml', content: OTIM_PAKET },
      { filename: 'paket.snul', lang: 'css', content: SNUL_PAKET },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/biner_frame.unll"

takdir.soft tramas = ku(3)
tramas[1] = 175
tramas[2] = 200
tramas[3] = 250
takdir.soft resumen = ringkas_frame(tramas[1], 48)
ketik("[CLI] Trama#1 -> " + resumen)

layar_bersih()
layar_piksel(2, 2, "garis_h", "#C084FC")
coba maka
    ekspor("tangkap_paket.imah", { "hex": ke_hex(tramas[1]), "resumen": resumen })
tabu galat maka
    ketik("[IMAH] Error de cápsula: " + galat)
pasrah

takdir.soft ui = rakit_ui("paket.otim", "paket.snul")
retas_memori_dom(ui, 1, "CABECERA: " + ke_hex(tramas[1]))
retas_memori_dom(ui, 2, resumen)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Inspector binario Arena ku() + ke_hex + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-435',
    category: 'code_gen',
    lang: 'es',
    title: 'Terminal de Farmacia y Lotes: cari_imah + butuh .anu + .choe + CLI/TUI/Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea un dispensador de farmacia en UNUL que valide caducidad con lib/dosis_obat.unll, busque recetas con cari_imah(), selle logs con butuh .anu y .choe, y muestre CLI, TUI y Raylib GUI.',
    intro:
      'Implementa búsqueda en streaming `cari_imah()` junto a protección `.anu`/`.choe` para auditar dispensación de medicamentos en terminal y escritorio.',
    extraFiles: [
      { filename: 'lib/dosis_obat.unll', lang: 'unul', content: UNLL_APOTEK },
      { filename: 'apotek.otim', lang: 'xml', content: OTIM_APOTEK },
      { filename: 'apotek.snul', lang: 'css', content: SNUL_APOTEK },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/dosis_obat.unll"

takdir.hard SELLO = rahasia("PIN_FARMACIA")
takdir.soft meds = ko("Ibuprofeno-400", "Omeprazol-20")
takdir.soft estado = cek_batch(60, 12)

coba maka
    ekspor("resep.imah", { "receta": "RX-ES-44", "med": meds[1], "estado": estado })
    takdir.soft hallado = cari_imah("resep.imah", "receta")
    enkripsi_berkas("resep.imah", SELLO)
    ketik("[CLI] Receta " + hallado + " (" + meds[1] + ") -> " + estado)
tabu galat maka
    ketik("[FARMACIA] Error de auditoría: " + galat)
pasrah

layar_bersih()
layar_piksel(1, 2, "garis_h", "#2DD4BF")
takdir.soft ui = rakit_ui("apotek.otim", "apotek.snul")
retas_memori_dom(ui, 1, "RECETA: RX-ES-44 (" + meds[1] + ")")
retas_memori_dom(ui, 2, "LOTE: " + estado)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Farmacia cari_imah() + .anu + .choe + GUI.',
  }),

  makeV5Entry({
    id: 'static-436',
    category: 'code_gen',
    lang: 'es',
    title: 'Controlador Solar MPPT Microrred: Arena ku() + utas/portal + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Diseña un controlador solar MPPT en UNUL usando buffer estático ku(), cálculo en hilo utas con buka_portal(), guardado en baterai.imah y visualización TUI + Raylib OTIM/SNUL.',
    intro:
      'Almacena lecturas fotovoltaicas en la Arena de 5 MB (`ku()`) y procesa el modo de carga en un hilo `utas` sin bloquear la interfaz Raylib.',
    extraFiles: [
      { filename: 'lib/mppt_daya.unll', lang: 'unul', content: UNLL_SURYA },
      { filename: 'surya.otim', lang: 'xml', content: OTIM_SURYA },
      { filename: 'surya.snul', lang: 'css', content: SNUL_SURYA },
    ],
    unulCode: `datang
untuk array.statis
sowan "lib/mppt_daya.unll"

takdir.soft volt = ku(3)
volt[1] = 48
volt[2] = 50
volt[3] = 52
takdir.soft soc = 74
takdir.soft p = buka_portal()

utas maka
    kirim_portal(p, hitung_watt(volt[3], 13) + "W::" + mode_cas(soc))
putus

takdir.soft tele = terima_portal(p)
tutup_portal(p)
ketik("[CLI] MPPT Solar -> " + tele)

layar_bersih()
layar_piksel(2, 1, "garis_h", "#FBBF24")
coba maka
    ekspor("baterai.imah", { "tele": tele, "soc": soc })
tabu galat maka
    ketik("[IMAH] Error al registrar batería: " + galat)
pasrah

takdir.soft ui = rakit_ui("surya.otim", "surya.snul")
retas_memori_dom(ui, 1, "POTENCIA: " + tele)
retas_memori_dom(ui, 2, "SOC: " + soc + "%")
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Controlador MPPT Arena ku() + utas/portal + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-437',
    category: 'code_gen',
    lang: 'es',
    title: 'Ejecutor CI/CD Paralelo y Firma Hash: utas/portal + .imah + TUI/Raylib GUI',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea un runner CI/CD en UNUL que firme artefactos en un hilo utas usando buka_portal() y lib/pipeline_hash.unll, archive resultados en build_log.imah y muestre progreso en CLI, TUI y Raylib GUI.',
    intro:
      'Combina firmas deterministas `hash()`, ejecución paralela mediante `utas`/`buka_portal` y auditoría persistente en `build_log.imah`.',
    extraFiles: [
      { filename: 'lib/pipeline_hash.unll', lang: 'unul', content: UNLL_CI },
      { filename: 'ci.otim', lang: 'xml', content: OTIM_CI },
      { filename: 'ci.snul', lang: 'css', content: SNUL_CI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pipeline_hash.unll"

takdir.soft fases = ko("lint", "pruebas", "empaquetar")
takdir.soft p = buka_portal()

utas maka
    kirim_portal(p, tanda_artefak("unul-es-500", fases[3]))
putus

takdir.soft firma = terima_portal(p)
tutup_portal(p)
ketik("[CLI] Firma artefacto=" + firma)

layar_bersih()
layar_piksel(1, 2, "kotak", "#60A5FA")
coba maka
    ekspor("build_log.imah", { "fase": fases[3], "firma": firma })
tabu galat maka
    ketik("[IMAH] Error en build_log: " + galat)
pasrah

takdir.soft ui = rakit_ui("ci.otim", "ci.snul")
retas_memori_dom(ui, 1, "FASE: " + fases[3])
retas_memori_dom(ui, 2, "HASH: " + firma)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Runner CI/CD utas/portal + hash() + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-438',
    category: 'code_gen',
    lang: 'es',
    title: 'Estación de Calidad del Aire AQI: ambil_web + ko() + .imah + TUI/Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Construye una estación meteorológica AQI en UNUL con captura HTTP ambil_web(), arreglo dinámico ko(), clasificación en lib/aqi_hitung.unll, exportación a cuaca_aqi.imah y vistas TUI + Raylib GUI.',
    intro:
      'Integra lectura HTTP con respaldo local, clasificación PM2.5 modular en `.unll`, almacenamiento `.imah` y paneles CLI/TUI/Raylib.',
    extraFiles: [
      { filename: 'lib/aqi_hitung.unll', lang: 'unul', content: UNLL_UDARA },
      { filename: 'udara.otim', lang: 'xml', content: OTIM_UDARA },
      { filename: 'udara.snul', lang: 'css', content: SNUL_UDARA },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/aqi_hitung.unll"

takdir.soft lecturas = ko(22, 41, 88)
takdir.soft nivel = kelas_aqi(lecturas[3])

coba maka
    takdir.soft web = ambil_web("http://127.0.0.1:8081/aqi/madrid")
    ketik("[HTTP] Estación remota: " + web)
tabu galat maka
    ketik("[HTTP] Respaldo local activo: " + galat)
pasrah

ketik("[CLI] PM2.5=" + lecturas[3] + " -> " + nivel)
layar_bersih()
layar_piksel(2, 2, "garis_h", "#4ADE80")
coba maka
    ekspor("cuaca_aqi.imah", { "pm25": lecturas[3], "nivel": nivel })
tabu galat maka
    ketik("[IMAH] Error al guardar AQI: " + galat)
pasrah

takdir.soft ui = rakit_ui("udara.otim", "udara.snul")
retas_memori_dom(ui, 1, "PM2.5: " + lecturas[3])
retas_memori_dom(ui, 2, "NIVEL: " + nivel)
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Estación AQI HTTP + ko() + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-439',
    category: 'code_gen',
    lang: 'es',
    title: 'Balanceador OCPP para Cargadores EV: utas/portal + butuh .anu + .imah + Raylib',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Desarrolla un balanceador de carga EV en UNUL con token seguro butuh .anu, cálculo concurrente en utas + buka_portal() vía lib/beban_ev.unll, registro en sesi_ev.imah y paneles TUI + Raylib GUI.',
    intro:
      'Reparte la potencia de la subestación entre plazas EV de forma segura ante divisiones por cero, protegiendo las credenciales con `butuh .anu`.',
    extraFiles: [
      { filename: 'lib/beban_ev.unll', lang: 'unul', content: UNLL_EV },
      { filename: 'ev.otim', lang: 'xml', content: OTIM_EV },
      { filename: 'ev.snul', lang: 'css', content: SNUL_EV },
    ],
    unulCode: `datang
butuh .anu
untuk array.dinamis
sowan "lib/beban_ev.unll"

takdir.hard TOKEN_EV = rahasia("OCPP_ES_TOKEN")
takdir.soft plazas = ko("PLAZA-1", "PLAZA-2", "PLAZA-3")
takdir.soft p = buka_portal()

utas maka
    kirim_portal(p, bagi_daya_ev(210, 3))
putus

takdir.soft kw_plaza = terima_portal(p)
tutup_portal(p)
ketik("[CLI] Potencia asignada=" + kw_plaza + " kW | Plaza=" + plazas[1])

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")
coba maka
    ekspor("sesi_ev.imah", { "plaza": plazas[1], "kw": kw_plaza, "sig": hash(TOKEN_EV) })
tabu galat maka
    ketik("[IMAH] Error de sesión EV: " + galat)
pasrah

takdir.soft ui = rakit_ui("ev.otim", "ev.snul")
retas_memori_dom(ui, 1, "ASIGNACION: " + kw_plaza + " kW")
retas_memori_dom(ui, 2, "PLAZA: " + plazas[1])
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Balanceador EV utas/portal + .anu + .imah + GUI.',
  }),

  makeV5Entry({
    id: 'static-440',
    category: 'code_gen',
    lang: 'es',
    title: 'Secuenciador Chiptune de 4 Pasos: effort + ko() + TUI/Raylib + .imah',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea un secuenciador musical chiptune en UNUL con bucle effort, notas 1-indexed en ko(), formato en lib/pola_nada.unll, vista TUI, piano roll Raylib OTIM/SNUL y banco lagu_bank.imah.',
    intro:
      'Sincroniza pasos musicales 1-indexed con bucles `effort`, renderizado TUI `layar_piksel`, piano roll Raylib y persistencia de parches en `lagu_bank.imah`.',
    extraFiles: [
      { filename: 'lib/pola_nada.unll', lang: 'unul', content: UNLL_MUSIK },
      { filename: 'musik.otim', lang: 'xml', content: OTIM_MUSIK },
      { filename: 'musik.snul', lang: 'css', content: SNUL_MUSIK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/pola_nada.unll"

takdir.soft notas = ko("e4", "g4", "b4", "e5")
takdir.soft paso = 1
layar_bersih()

effort 4 kali maka
    ketik("[CLI-SEQ] " + label_ketukan(paso, notas[paso]))
    layar_piksel(paso * 3, 2, "penuh", "#F472B6")
    paso = paso + 1
putus

coba maka
    ekspor("lagu_bank.imah", { "banco": "Chip-ES01", "bpm": 124, "nota": notas[1] })
tabu galat maka
    ketik("[IMAH] Error al guardar banco: " + galat)
pasrah

takdir.soft ui = rakit_ui("musik.otim", "musik.snul")
retas_memori_dom(ui, 1, "TEMPO: 124 BPM")
retas_memori_dom(ui, 2, label_ketukan(1, notas[1]))
jalan_ui(ui)
pasrah(ui)
pergi`,
    summary: 'Verificado Enki C (0 errores) — Secuenciador chiptune effort + ko() + .imah + GUI.',
  }),
];
