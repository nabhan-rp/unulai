import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

// ============================================================================
// 10 NOVEL V6 DOMAIN BLUEPRINTS (CLI + SNUL TUI + Raylib/OTIM GUI + .imah DB)
// Zero overlap with official wisatamasalalu/unul examples/tests or V1-V5 sets.
// ============================================================================

export const OTIM_TAMBAK = `#!datang
<wadah id="tmb_akar" arah="kolom">
    <judul id="tmb_judul">AKUAKULTUR TAMBAK UDANG IoT — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="tmb_hud" arah="baris">
        <teks id="tmb_do">OKSIGEN DO: 6.2 mg/L</teks>
        <teks id="tmb_kincir">KINCIR AERATOR: SIAGA</teks>
    </wadah>
    <wadah_dinamis id="daftar_kolam"></wadah_dinamis>
    <wadah id="tmb_aksi" arah="baris">
        <tombol id="btn_kincir">NYALAKAN KINCIR</tombol>
        <tombol id="btn_simpan_tmb">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_TAMBAK = `@tmb_akar { latar: #07191FFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@tmb_judul { warna: #2DD4BFFF; ukuran_huruf: 20; }
@tmb_hud { latar: #0D2B33FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_kolam { latar: #0A2128FF; ruang_dalam: 12; }
@btn_simpan_tmb { latar: #0D9488FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_TAMBAK = `^^ lib/tambak_udang.unll — Evaluasi kualitas air tambak & kincir aerator
ciptakan fungsi status_oksigen(do_mg, batas_kritis) maka
    jika do_mg < batas_kritis maka
        pulang "DARURAT-AERATOR-PENUH"
    putus
    pulang "STABIL-NORMAL"
putus

ciptakan fungsi estimasi_pakan_harian(biomassa_kg, persen_pakan) maka
    pulang (biomassa_kg * persen_pakan) / 100
putus`;

export const OTIM_PARKIR = `#!datang
<wadah id="prk_akar" arah="kolom">
    <judul id="prk_judul">GERBANG PARKIR LPR OTOMATIS — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="prk_hud" arah="baris">
        <teks id="prk_slot">SLOT TERSEDIA: 42/120</teks>
        <teks id="prk_palang">PALANG LPR: TERBUKA</teks>
    </wadah>
    <wadah_dinamis id="antrean_plat"></wadah_dinamis>
    <wadah id="prk_aksi" arah="baris">
        <tombol id="btn_buka_palang">BUKA PALANG</tombol>
        <tombol id="btn_arsip_prk">REKAM .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_PARKIR = `@prk_akar { latar: #11131AFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@prk_judul { warna: #60A5FAFF; ukuran_huruf: 20; }
@prk_hud { latar: #1C2230FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@antrean_plat { latar: #151924FF; ruang_dalam: 12; }
@btn_arsip_prk { latar: #2563EBFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_PARKIR = `^^ lib/tarif_parkir.unll — Hitung tarif progresif parkir LPR & okupansi
ciptakan fungsi hitung_tarif_parkir(jam_durasi, tarif_dasar, tarif_lanjut) maka
    jika jam_durasi <= 1 maka
        pulang tarif_dasar
    putus
    pulang tarif_dasar + ((jam_durasi - 1) * tarif_lanjut)
putus

ciptakan fungsi sisa_slot_parkir(kapasitas, terisi) maka
    jika terisi >= kapasitas maka
        pulang 0
    putus
    pulang kapasitas - terisi
putus`;

export const OTIM_DRONE = `#!datang
<wadah id="drn_akar" arah="kolom">
    <judul id="drn_judul">KORIDOR DRONE PENGIRIMAN MEDIS — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="drn_hud" arah="baris">
        <teks id="drn_baterai">BATERAI: 88%</teks>
        <teks id="drn_koridor">KORIDOR: AMAN</teks>
    </wadah>
    <wadah_dinamis id="daftar_misi"></wadah_dinamis>
    <wadah id="drn_aksi" arah="baris">
        <tombol id="btn_luncur">IZIN TERBANG</tombol>
        <tombol id="btn_log_misi">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_DRONE = `@drn_akar { latar: #0B1120FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@drn_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@drn_hud { latar: #152238FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_misi { latar: #0F172AFF; ruang_dalam: 12; }
@btn_log_misi { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_DRONE = `^^ lib/drone_medis.unll — Kelayakan terbang drone medis & konsumsi baterai
ciptakan fungsi estimasi_sisa_baterai(awal_persen, jarak_km, beban_kg) maka
    takdir.soft pakai = (jarak_km * 3) + (beban_kg * 5)
    pulang awal_persen - pakai
putus

ciptakan fungsi status_terbang(sisa_baterai, angin_knot) maka
    jika sisa_baterai < 25 maka
        pulang "TUNDA-BATERAI-RENDAH"
    putus
    jika angin_knot > 22 maka
        pulang "TUNDA-ANGIN-KENCANG"
    putus
    pulang "IZIN-TERBANG"
putus`;

export const OTIM_DMX = `#!datang
<wadah id="dmx_akar" arah="kolom">
    <judul id="dmx_judul">KONSOL PENCAHAYAAN PANGGUNG DMX512 — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="dmx_hud" arah="baris">
        <teks id="dmx_cue">ADEGAN AKTIF: CUE-01</teks>
        <teks id="dmx_beban">DAYA RIG: 4200 W</teks>
    </wadah>
    <wadah_dinamis id="kanal_dimmer"></wadah_dinamis>
    <wadah id="dmx_aksi" arah="baris">
        <tombol id="btn_blackout">BLACKOUT AMAN</tombol>
        <tombol id="btn_simpan_cue">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_DMX = `@dmx_akar { latar: #140D1FFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@dmx_judul { warna: #E879F9FF; ukuran_huruf: 20; }
@dmx_hud { latar: #241638FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@kanal_dimmer { latar: #1B112BFF; ruang_dalam: 12; }
@btn_simpan_cue { latar: #9333EAFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_DMX = `^^ lib/panggung_dmx.unll — Skala kanal DMX512 (0..255) & estimasi daya lampu
ciptakan fungsi clamp_dmx(nilai) maka
    jika nilai < 0 maka
        pulang 0
    putus
    jika nilai > 255 maka
        pulang 255
    putus
    pulang nilai
putus

ciptakan fungsi hitung_watt_rig(jumlah_lampu, intensitas_dmx) maka
    pulang (jumlah_lampu * 200 * intensitas_dmx) / 255
putus`;

export const OTIM_KOPI = `#!datang
<wadah id="kpi_akar" arah="kolom">
    <judul id="kpi_judul">KILANG ROASTING KOPI & KURVA ROR — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="kpi_hud" arah="baris">
        <teks id="kpi_suhu">SUHU BIJI: 196C</teks>
        <teks id="kpi_fase">FASE: FIRST CRACK</teks>
    </wadah>
    <wadah_dinamis id="log_roast"></wadah_dinamis>
    <wadah id="kpi_aksi" arah="baris">
        <tombol id="btn_drop">DROP COOLING TRAY</tombol>
        <tombol id="btn_simpan_roast">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_KOPI = `@kpi_akar { latar: #1A120BFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@kpi_judul { warna: #F59E0BFF; ukuran_huruf: 20; }
@kpi_hud { latar: #2D1F14FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@log_roast { latar: #22170EFF; ruang_dalam: 12; }
@btn_simpan_roast { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_KOPI = `^^ lib/roasting_kopi.unll — Rate of Rise (RoR) & rasio waktu pengembangan
ciptakan fungsi hitung_ror(suhu_kini, suhu_sebelum) maka
    pulang suhu_kini - suhu_sebelum
putus

ciptakan fungsi klasifikasi_sangrai(suhu_drop) maka
    jika suhu_drop < 198 maka
        pulang "LIGHT-ROAST"
    putus
    jika suhu_drop <= 212 maka
        pulang "MEDIUM-ROAST"
    putus
    pulang "DARK-ROAST"
putus`;

export const OTIM_DARAH = `#!datang
<wadah id="drh_akar" arah="kolom">
    <judul id="drh_judul">BANK DARAH & CROSS-MATCH RHESUS — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="drh_hud" arah="baris">
        <teks id="drh_stok">STOK O-NEGATIF: 18 KANTONG</teks>
        <teks id="drh_suhu">LEMARI PENDINGIN: 4C</teks>
    </wadah>
    <wadah_dinamis id="daftar_kantong"></wadah_dinamis>
    <wadah id="drh_aksi" arah="baris">
        <tombol id="btn_alokasi">ALOKASI IGD</tombol>
        <tombol id="btn_simpan_drh">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_DARAH = `@drh_akar { latar: #1C0D12FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@drh_judul { warna: #FB7185FF; ukuran_huruf: 20; }
@drh_hud { latar: #30161EFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_kantong { latar: #241016FF; ruang_dalam: 12; }
@btn_simpan_drh { latar: #E11D48FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_DARAH = `^^ lib/bank_darah.unll — Status cadangan kantong darah & kompatibilitas dasar
ciptakan fungsi status_cadangan_darah(jumlah_kantong, batas_siaga) maka
    jika jumlah_kantong < batas_siaga maka
        pulang "KRITIS-BUTUH-DONOR"
    putus
    pulang "AMAN-TERSEDIA"
putus

ciptakan fungsi sisa_masa_simpan(hari_maks, umur_hari) maka
    jika umur_hari >= hari_maks maka
        pulang 0
    putus
    pulang hari_maks - umur_hari
putus`;

export const OTIM_BENDUNGAN = `#!datang
<wadah id="bnd_akar" arah="kolom">
    <judul id="bnd_judul">TELEMETRY BENDUNGAN & PINTU AIR — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="bnd_hud" arah="baris">
        <teks id="bnd_tma">TMA WADUK: 98.4 m</teks>
        <teks id="bnd_pintu">SPILLWAY: SIAGA 2</teks>
    </wadah>
    <wadah_dinamis id="daftar_sektor_air"></wadah_dinamis>
    <wadah id="bnd_aksi" arah="baris">
        <tombol id="btn_buka_spill">ATUR PINTU AIR</tombol>
        <tombol id="btn_simpan_bnd">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_BENDUNGAN = `@bnd_akar { latar: #081526FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@bnd_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@bnd_hud { latar: #102642FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_sektor_air { latar: #0B1D33FF; ruang_dalam: 12; }
@btn_simpan_bnd { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_BENDUNGAN = `^^ lib/bendungan_hidro.unll — Evaluasi tinggi muka air & debit pelimpah
ciptakan fungsi neraca_debit(inflow_m3s, outflow_m3s) maka
    pulang inflow_m3s - outflow_m3s
putus

ciptakan fungsi status_siaga_waduk(tma_cm, batas_awas_cm) maka
    jika tma_cm >= batas_awas_cm maka
        pulang "SIAGA-1-BUKA-SPILLWAY"
    putus
    pulang "NORMAL-TERKENDALI"
putus`;

export const OTIM_IPAL = `#!datang
<wadah id="ipl_akar" arah="kolom">
    <judul id="ipl_judul">PENGOLAHAN LIMBAH IPAL & DOSIS KOAGULAN — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="ipl_hud" arah="baris">
        <teks id="ipl_ntu">KEKERUHAN: 18 NTU</teks>
        <teks id="ipl_dosis">DOSIS TAWAS: 35 mg/L</teks>
    </wadah>
    <wadah_dinamis id="bak_klarifier"></wadah_dinamis>
    <wadah id="ipl_aksi" arah="baris">
        <tombol id="btn_pompa_dosis">INJEKSI KOAGULAN</tombol>
        <tombol id="btn_simpan_ipl">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_IPAL = `@ipl_akar { latar: #091914FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@ipl_judul { warna: #4ADE80FF; ukuran_huruf: 20; }
@ipl_hud { latar: #122E25FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@bak_klarifier { latar: #0D231CFF; ruang_dalam: 12; }
@btn_simpan_ipl { latar: #16A34AFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_IPAL = `^^ lib/ipal_limbah.unll — Hitung dosis koagulan & baku mutu efluen IPAL
ciptakan fungsi hitung_dosis_koagulan(debit_m3, konsentrasi_mg) maka
    pulang (debit_m3 * konsentrasi_mg) / 1000
putus

ciptakan fungsi cek_baku_mutu(cod_mg, batas_cod) maka
    jika cod_mg > batas_cod maka
        pulang "TAHAN-RESIRKULASI"
    putus
    pulang "LAYAK-BUANG"
putus`;

export const OTIM_GEOTERMAL = `#!datang
<wadah id="geo_akar" arah="kolom">
    <judul id="geo_judul">TELEMETRY PLTP GEOTERMAL & TURBIN UAP — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="geo_hud" arah="baris">
        <teks id="geo_bar">TEKANAN SUMUR: 14.5 BAR</teks>
        <teks id="geo_mw">DAYA TURBIN: 55 MW</teks>
    </wadah>
    <wadah_dinamis id="daftar_sumur"></wadah_dinamis>
    <wadah id="geo_aksi" arah="baris">
        <tombol id="btn_bypass_uap">BYPASS SEPARATOR</tombol>
        <tombol id="btn_simpan_geo">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_GEOTERMAL = `@geo_akar { latar: #1A100CFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@geo_judul { warna: #FB923CFF; ukuran_huruf: 20; }
@geo_hud { latar: #2E1C15FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_sumur { latar: #22140FFF; ruang_dalam: 12; }
@btn_simpan_geo { latar: #EA580CFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_GEOTERMAL = `^^ lib/geotermal_pltp.unll — Estimasi daya uap & pengamanan tekanan sumur
ciptakan fungsi estimasi_mw_turbin(laju_uap_ton, faktor_efisiensi) maka
    pulang (laju_uap_ton * faktor_efisiensi) / 10
putus

ciptakan fungsi status_tekanan_sumur(bar_kini, batas_bar) maka
    jika bar_kini > batas_bar maka
        pulang "BUKA-KATUP-PELEPAS"
    putus
    pulang "OPERASI-OPTIMAL"
putus`;

export const OTIM_SILO = `#!datang
<wadah id="slo_akar" arah="kolom">
    <judul id="slo_judul">PENGERING GABAH & SILO BERAS PINTAR — CLI / TUI SNUL / RAYLIB + .IMAH</judul>
    <wadah id="slo_hud" arah="baris">
        <teks id="slo_kadar">KADAR AIR: 13.8%</teks>
        <teks id="slo_blower">BLOWER: OTOMATIS</teks>
    </wadah>
    <wadah_dinamis id="daftar_silo"></wadah_dinamis>
    <wadah id="slo_aksi" arah="baris">
        <tombol id="btn_aerate">AERASI SILO</tombol>
        <tombol id="btn_simpan_slo">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`;

export const SNUL_SILO = `@slo_akar { latar: #14170BFF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: kotak; }
@slo_judul { warna: #A3E635FF; ukuran_huruf: 20; }
@slo_hud { latar: #242914FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_silo { latar: #1B1F0FFF; ruang_dalam: 12; }
@btn_simpan_slo { latar: #65A30DFF; warna: #FFFFFFFF; ruang_dalam: 10; }`;

export const UNLL_SILO = `^^ lib/silo_gabah.unll — Kontrol kadar air gabah & penyusutan bobot
ciptakan fungsi status_kadar_air(persen_x10, target_x10) maka
    jika persen_x10 > target_x10 maka
        pulang "LANJUT-PENGERINGAN"
    putus
    pulang "SIAP-GILING-SIMPAN"
putus

ciptakan fungsi bobot_kering_est(bobot_basah_kg, susut_persen) maka
    pulang bobot_basah_kg - ((bobot_basah_kg * susut_persen) / 100)
putus`;

// ============================================================================
// 40 NEW V6 CODE_GEN ENTRIES (static-501 .. static-540)
// Exact balanced language split: 10 ID, 10 EN, 10 JA, 10 ES
// Every entry integrates CLI + TUI SNUL + Raylib/OTIM GUI + .imah DB!
// ============================================================================

export const DEEP_STATIC_V6_CODEGEN_ENTRIES: DatasetEntry[] = [
  // --------------------------------------------------------------------------
  // CODE_GEN ID (10 rows: static-501 .. static-510)
  // --------------------------------------------------------------------------
  makeV5Entry({
    id: 'static-501',
    category: 'code_gen',
    lang: 'id',
    title: 'Kontrol Aerator Tambak Udang IoT (CLI + TUI SNUL + Raylib OTIM + tambak_udang.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi UNUL lengkap untuk pemantauan tambak udang IoT yang menggabungkan perhitungan CLI oksigen terlarut & pakan harian, tampilan TUI SNUL berbasis layar_piksel(), dashboard GUI Raylib/OTIM dengan retas_memori_dom() 1-indexed, serta penyimpanan persisten ke tambak_udang.imah.',
    intro:
      'Aplikasi ini menyatukan logika akuakultur di `lib/tambak_udang.unll`, eksekusi CLI + pembaruan TUI terminal, panel visual Raylib/OTIM, dan penyimpanan data aman ke `tambak_udang.imah` dengan `coba/tabu/pasrah`.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.hard BATAS_DO = 4
takdir.soft kolam = ["Kolam-A1:DO=3.6", "Kolam-A2:DO=6.1", "Kolam-B1:DO=5.4"]
takdir.soft status_a1 = status_oksigen(3, BATAS_DO)
takdir.soft pakan_kg = estimasi_pakan_harian(1800, 3)

ketik("[CLI-TAMBAK] Kolam utama: " + kolam[1] + " | Status=" + status_a1 + " | Pakan=" + pakan_kg + "kg")

layar_bersih()
layar_piksel(2, 1, "garis_h", "#2DD4BF")
layar_piksel(4, 2, "penuh", "#F59E0B")

coba maka
    ekspor({ "kolam_awal": kolam[1], "status": status_a1, "pakan_kg": pakan_kg }, "tambak_udang.imah")
    takdir.soft arsip = impor("tambak_udang.imah")
    ketik("[IMAH] Tersimpan -> " + arsip)
tabu melanggar galat maka
    ketik("[IMAH-GALAT] " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, "OKSIGEN DO: 3.6 mg/L (" + status_a1 + ")")
retas_memori_dom(ui, 2, "PAKAN HARIAN: " + pakan_kg + " kg | " + kolam[1])
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Aplikasi CLI + TUI SNUL + Raylib GUI + tambak_udang.imah.',
  }),

  makeV5Entry({
    id: 'static-502',
    category: 'code_gen',
    lang: 'id',
    title: 'Sistem Gerbang Parkir LPR Otomatis (CLI Tarif + TUI SNUL + Raylib GUI + parkir_lpr.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Bangun aplikasi UNUL terintegrasi untuk manajemen gerbang parkir LPR otomatis: hitung tarif progresif dan sisa slot di CLI, tampilkan indikator gerbang di TUI SNUL, perbarui papan okupansi Raylib/OTIM via retas_memori_dom(), dan simpan transaksi ke parkir_lpr.imah.',
    intro:
      'Menggunakan pragma `untuk array.dinamis` untuk antrean pelat nomor LPR 1-indexed, modul `lib/tarif_parkir.unll`, visualisasi TUI/Raylib, dan audit log pada `parkir_lpr.imah`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.hard KAPASITAS_GEDUNG = 120
takdir.soft antrean = ["B-1042-UNL|4jam", "D-8821-KCA|2jam", "L-3190-ENK|1jam"]
takdir.soft biaya = hitung_tarif_parkir(4, 5000, 3000)
takdir.soft sisa = sisa_slot_parkir(KAPASITAS_GEDUNG, 78)

ketik("[CLI-PARKIR] Plat=" + antrean[1] + " | Tarif=Rp" + biaya + " | SisaSlot=" + sisa)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")
layar_piksel(3, 2, "penuh", "#22C55E")

coba maka
    ekspor({ "plat_aktif": antrean[1], "tarif": biaya, "sisa_slot": sisa }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH] Gagal mencatat gerbang: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "SLOT TERSEDIA: " + sisa + "/120")
retas_memori_dom(ui, 2, "TAGIHAN " + antrean[1] + " = Rp " + biaya)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Aplikasi Gerbang Parkir LPR CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-503',
    category: 'code_gen',
    lang: 'id',
    title: 'Dispatcher Drone Pengiriman Medis dengan Portal Utas (CLI + SNUL TUI + Raylib + drone_medis.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Susun program UNUL untuk dispatcher drone pengiriman vaksin & darah medis yang menggabungkan evaluasi baterai/angin di CLI, sinkronisasi telemetri via utas + buka_portal(), radar TUI SNUL, GUI Raylib/OTIM, dan penyimpanan misi ke drone_medis.imah.',
    intro:
      'Telemetri angin dikirim secara paralel lewat `utas` dan `buka_portal()`, lalu digabungkan dengan perhitungan konsumsi baterai di `lib/drone_medis.unll` sebelum direkam ke `drone_medis.imah`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft rute = ["RSUD-Timur:12km", "Puskesmas-Utara:8km", "Klinik-Pulau:15km"]
takdir.soft sisa_bat = estimasi_sisa_baterai(92, 12, 2)
takdir.soft izin = status_terbang(sisa_bat, 14)

takdir.soft p = buka_portal()
ciptakan fungsi tugas_utas_latar() maka
    lempar(p, "KORIDOR-HIJAU:" + rute[1])
putus
utas tugas_utas_latar()
takdir.soft sinyal = tangkap(p)

ketik("[CLI-DRONE] " + sinyal + " | SisaBaterai=" + sisa_bat + "% | Status=" + izin)

layar_bersih()
layar_piksel(5, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "rute": rute[1], "sisa_baterai": sisa_bat, "izin": izin }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH-DRONE] Galat: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, "BATERAI TIBA: " + sisa_bat + "%")
retas_memori_dom(ui, 2, sinyal + " -> " + izin)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Dispatcher Drone Medis utas/portal + CLI/TUI/GUI/.imah.',
  }),

  makeV5Entry({
    id: 'static-504',
    category: 'code_gen',
    lang: 'id',
    title: 'Konsol Pencahayaan Panggung DMX512 (CLI Cue + TUI Fader SNUL + Raylib Rig + panggung_dmx.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi UNUL pengendali pencahayaan panggung DMX512 yang menghitung clamp dimmer 0..255 dan estimasi daya Watt di CLI, merender bar fader di TUI SNUL, memperbarui panel Raylib/OTIM, dan menyimpan adegan cue ke panggung_dmx.imah.',
    intro:
      'Fungsi `clamp_dmx` dan `hitung_watt_rig` di `lib/panggung_dmx.unll` memastikan nilai kanal selalu sah sebelum didorong ke rig TUI, GUI Raylib, dan `panggung_dmx.imah`.',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft daftar_cue = ["CUE-01:Pembukaan", "CUE-02:SoloVokal", "CUE-03:Finale"]
takdir.soft dimmer = clamp_dmx(240)
takdir.soft daya_w = hitung_watt_rig(16, dimmer)

ketik("[CLI-DMX] " + daftar_cue[1] + " | DMX=" + dimmer + " | Daya=" + daya_w + "W")

layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")
layar_piksel(4, 1, "penuh", "#9333EA")

coba maka
    ekspor({ "cue": daftar_cue[1], "dimmer": dimmer, "watt": daya_w }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH-DMX] Gagal simpan cue: " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "ADEGAN: " + daftar_cue[1] + " (DMX " + dimmer + ")")
retas_memori_dom(ui, 2, "ESTIMASI DAYA RIG: " + daya_w + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Konsol DMX512 CLI + TUI SNUL + Raylib + panggung_dmx.imah.',
  }),

  makeV5Entry({
    id: 'static-505',
    category: 'code_gen',
    lang: 'id',
    title: 'Profiler Kilang Roasting Kopi & Kurva RoR (CLI + SNUL TUI + Raylib GUI + roasting_kopi.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Rancang aplikasi UNUL untuk mesin roasting kopi yang menghitung Rate of Rise (RoR) dan klasifikasi tingkat sangrai di CLI, memvisualisasikan kurva TUI SNUL + dashboard Raylib/OTIM, serta mengarsipkan profil batch ke roasting_kopi.imah.',
    intro:
      'Profil sangrai Arabika diproses melalui `lib/roasting_kopi.unll` dengan operator pipa `|>`, lalu ditampilkan di terminal TUI, GUI Raylib, dan `roasting_kopi.imah`.',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft batch = ["Gayo-Washed-01", "Toraja-Honey-02", "Flores-Natural-03"]
takdir.soft ror = hitung_ror(205, 197)
takdir.soft profil = 205 |> klasifikasi_sangrai()

ketik("[CLI-KOPI] Batch=" + batch[1] + " | RoR=" + ror + "C/mnt | Profil=" + profil)

layar_bersih()
layar_piksel(1, 3, "garis_h", "#F59E0B")
layar_piksel(6, 2, "penuh", "#D97706")

coba maka
    ekspor({ "batch": batch[1], "suhu_drop": 205, "ror": ror, "profil": profil }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH-KOPI] Galat simpan batch: " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, "SUHU DROP: 205C | RoR: " + ror)
retas_memori_dom(ui, 2, batch[1] + " -> " + profil)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Profiler Roasting Kopi CLI + TUI + Raylib + roasting_kopi.imah.',
  }),

  makeV5Entry({
    id: 'static-506',
    category: 'code_gen',
    lang: 'id',
    title: 'Manajemen Bank Darah & Segel .choe (CLI + SNUL TUI + Raylib GUI + bank_darah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi UNUL manajemen stok bank darah rumah sakit yang membaca kunci brankas lewat butuh .anu, mengecek status cadangan & masa simpan di CLI, memunculkan TUI SNUL + panel Raylib/OTIM, serta mengekspor dan menyegel bank_darah.imah ke .choe.',
    intro:
      'Data stok golongan darah sensitif direkam ke `bank_darah.imah` dan disegel menggunakan `enkripsi_berkas()` dengan kunci rahasia dari `butuh .anu`.',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/bank_darah.unll"

takdir.hard KUNCI_PMI = tarik_rahasia("BLOOD_VAULT_KEY")
takdir.soft golongan = ["O-Neg:9", "A-Pos:24", "B-Pos:19", "AB-Neg:6"]
takdir.soft status_o = status_cadangan_darah(9, 12)
takdir.soft sisa_hari = sisa_masa_simpan(35, 11)

ketik("[CLI-DARAH] " + golongan[1] + " | Status=" + status_o + " | Sisa=" + sisa_hari + " hari")

layar_bersih()
layar_piksel(2, 2, "penuh", "#FB7185")

coba maka
    ekspor({ "prioritas": golongan[1], "status": status_o, "sisa_hari": sisa_hari }, "bank_darah.imah")
    enkripsi_berkas("bank_darah.imah", KUNCI_PMI, "bank_darah.choe")
tabu melanggar galat maka
    ketik("[IMAH-DARAH] Galat segel: " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, golongan[1] + " | " + status_o)
retas_memori_dom(ui, 2, "MASA SIMPAN TERSISA: " + sisa_hari + " HARI")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Bank Darah .anu/.choe + CLI + TUI + Raylib + bank_darah.imah.',
  }),

  makeV5Entry({
    id: 'static-507',
    category: 'code_gen',
    lang: 'id',
    title: 'Telemetry Bendungan & Pintu Air Spillway (CLI + SNUL TUI + Raylib GUI + bendungan_hidro.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Kembangkan aplikasi UNUL untuk stasiun telemetry bendungan yang menghitung neraca debit inflow/outflow dan status siaga spillway di CLI, menampilkan hidrograf TUI SNUL + GUI Raylib/OTIM, serta mencatat elevasi ke bendungan_hidro.imah.',
    intro:
      'Seluruh perhitungan hidrologi terisolasi di `lib/bendungan_hidro.unll` agar mudah diuji, sementara antarmuka TUI SNUL dan GUI Raylib menampilkan status siaga secara simultan.',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft sensor_hulu = ["Pos-Hulu-1:420m3s", "Pos-Tengah-2:310m3s", "Spillway-A:280m3s"]
takdir.soft neraca = neraca_debit(420, 280)
takdir.soft status_waduk = status_siaga_waduk(9920, 9850)

ketik("[CLI-HIDRO] " + sensor_hulu[1] + " | Neraca=+" + neraca + " m3/s | " + status_waduk)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")
layar_piksel(4, 2, "penuh", "#EF4444")

coba maka
    ekspor({ "pos": sensor_hulu[1], "neraca": neraca, "siaga": status_waduk }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH-HIDRO] Galat simpan: " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "NERACA DEBIT: +" + neraca + " m3/s")
retas_memori_dom(ui, 2, "STATUS WADUK: " + status_waduk)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Telemetry Bendungan CLI + TUI + Raylib + bendungan_hidro.imah.',
  }),

  makeV5Entry({
    id: 'static-508',
    category: 'code_gen',
    lang: 'id',
    title: 'Kontrol Dosis Koagulan IPAL Limbah Industri (CLI + SNUL TUI + Raylib + ipal_limbah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi UNUL pengolahan limbah IPAL yang menghitung dosis koagulan tawas (kg) dan verifikasi baku mutu COD di CLI, merender bak klarifier di TUI SNUL + Raylib/OTIM GUI, dan menyimpan log kepatuhan ke ipal_limbah.imah.',
    intro:
      'Kombinasi kalkulator dosis kimia pada `lib/ipal_limbah.unll`, peringatan visual TUI/Raylib, dan audit kepatuhan baku mutu lingkungan pada `ipal_limbah.imah`.',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft bak = ["Bak-Ekualisasi", "Bak-Koagulasi", "Bak-Klarifier"]
takdir.soft dosis_kg = hitung_dosis_koagulan(600, 40)
takdir.soft mutu = cek_baku_mutu(68, 100)

ketik("[CLI-IPAL] Unit=" + bak[2] + " | Tawas=" + dosis_kg + "kg | Efluen=" + mutu)

layar_bersih()
layar_piksel(3, 1, "garis_h", "#4ADE80")

coba maka
    ekspor({ "bak": bak[2], "dosis_kg": dosis_kg, "baku_mutu": mutu }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH-IPAL] Galat ekspor: " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "DOSIS KOAGULAN: " + dosis_kg + " kg")
retas_memori_dom(ui, 2, "BAKU MUTU COD: " + mutu)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Kontrol IPAL Limbah CLI + TUI + Raylib + ipal_limbah.imah.',
  }),

  makeV5Entry({
    id: 'static-509',
    category: 'code_gen',
    lang: 'id',
    title: 'Telemetry PLTP Geotermal & Turbin Uap (CLI + SNUL TUI + Raylib GUI + geotermal_pltp.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Bangun aplikasi UNUL untuk pembangkit listrik tenaga panas bumi (PLTP) yang menghitung keluaran MW turbin dan status tekanan kepala sumur di CLI, memperbarui panel TUI SNUL dan GUI Raylib/OTIM, serta mengarsipkan log operasi ke geotermal_pltp.imah.',
    intro:
      'Mengintegrasikan pengawasan tekanan sumur uap panas bumi dari `lib/geotermal_pltp.unll` dengan indikator TUI terminal, jendela Raylib/OTIM, dan basis data lokal `geotermal_pltp.imah`.',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.soft sumur = ["KMJ-14:15bar", "KMJ-19:18bar", "KMJ-22:13bar"]
takdir.soft daya_mw = estimasi_mw_turbin(320, 2)
takdir.soft katup = status_tekanan_sumur(18, 16)

ketik("[CLI-PLTP] Sumur=" + sumur[2] + " | Daya=" + daya_mw + "MW | Katup=" + katup)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "sumur": sumur[2], "mw": daya_mw, "status_katup": katup }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH-PLTP] Galat tulis: " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, "SUMUR AKTIF: " + sumur[2] + " (" + katup + ")")
retas_memori_dom(ui, 2, "ESTIMASI TURBIN: " + daya_mw + " MW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Telemetry PLTP Geotermal CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-510',
    category: 'code_gen',
    lang: 'id',
    title: 'Kontrol Pengering Gabah & Silo Beras Pintar (CLI + SNUL TUI + Raylib + silo_gabah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Buat aplikasi UNUL kontrol pengering gabah dan silo beras pintar yang menghitung status kadar air serta bobot kering di CLI, merender status blower di TUI SNUL dan GUI Raylib/OTIM, serta menyimpan batch panen ke silo_gabah.imah.',
    intro:
      'Kadar air disimpan dalam bilangan bulat skala x10 (`145` = 14.5%) untuk akurasi deterministik di Enki C, kemudian divisualisasikan pada TUI SNUL, GUI Raylib, dan `silo_gabah.imah`.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft daftar_silo = ["Silo-01:IR64", "Silo-02:Ciherang", "Silo-03:PandanWangi"]
takdir.soft status_air = status_kadar_air(138, 140)
takdir.soft bobot_kering = bobot_kering_est(12000, 8)

ketik("[CLI-SILO] " + daftar_silo[1] + " | Status=" + status_air + " | Kering=" + bobot_kering + "kg")

layar_bersih()
layar_piksel(1, 1, "garis_h", "#A3E635")

coba maka
    ekspor({ "silo": daftar_silo[1], "status": status_air, "bobot_kg": bobot_kering }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH-SILO] Galat arsip: " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, "STATUS GABAH: " + status_air)
retas_memori_dom(ui, 2, daftar_silo[1] + " | BOBOT: " + bobot_kering + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Lolos audit Enki C (0 galat) — Silo Gabah Pintar CLI + TUI + Raylib + silo_gabah.imah.',
  }),

  // --------------------------------------------------------------------------
  // CODE_GEN EN (10 rows: static-511 .. static-520)
  // --------------------------------------------------------------------------
  makeV5Entry({
    id: 'static-511',
    category: 'code_gen',
    lang: 'en',
    title: 'Multi-Pond Shrimp Aquaculture Telemetry with Portal Threads (CLI + SNUL TUI + Raylib + .imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build an integrated UNUL application for multi-pond shrimp aquaculture that dispatches dissolved-oxygen checks via utas + buka_portal(), renders SNUL TUI indicators, updates a Raylib/OTIM dashboard using 1-indexed retas_memori_dom(), and persists telemetry to tambak_udang.imah.',
    intro:
      'Combines `lib/tambak_udang.unll`, a concurrent `utas` telemetry worker bridged by `buka_portal()`, terminal TUI drawing, Raylib/OTIM GUI hydration, and `.imah` persistence.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft ponds = ["Pond-North:DO=6", "Pond-South:DO=3", "Pond-West:DO=5"]
takdir.soft feed_kg = estimasi_pakan_harian(2400, 4)
takdir.soft ch = buka_portal()

ciptakan fungsi tugas_utas_latar() maka
    takdir.soft alert = status_oksigen(3, 4)
    lempar(ch, ponds[2] + "|" + alert)
putus
utas tugas_utas_latar()

takdir.soft report = tangkap(ch)
ketik("[CLI-AQUA] " + report + " | DailyFeed=" + feed_kg + "kg")

layar_bersih()
layar_piksel(2, 2, "penuh", "#2DD4BF")

coba maka
    ekspor({ "report": report, "feed_kg": feed_kg }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, "ALERT: " + report)
retas_memori_dom(ui, 2, "FEED QUOTA: " + feed_kg + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Multi-pond aquaculture CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-512',
    category: 'code_gen',
    lang: 'en',
    title: 'Automated LPR Parking Gate & Revenue Ledger (CLI + SNUL TUI + Raylib + parkir_lpr.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Create a full-stack UNUL application for an automated license-plate recognition (LPR) parking garage combining progressive CLI fee billing, SNUL TUI gate indicators, Raylib/OTIM occupancy GUI, and persistent revenue snapshots in parkir_lpr.imah.',
    intro:
      'Uses 1-indexed dynamic arrays (`untuk array.dinamis`), `lib/tarif_parkir.unll`, SNUL terminal rendering, Raylib/OTIM DOM updates, and `.imah` storage wrapped in `coba/tabu/pasrah`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.hard MAX_BAYS = 200
takdir.soft plates = ["CA-7741-EV", "NY-3092-UX", "TX-5520-GT"]
takdir.soft fee = hitung_tarif_parkir(5, 6000, 2500)
takdir.soft free_bays = sisa_slot_parkir(MAX_BAYS, 146)

ketik("[CLI-LPR] Plate=" + plates[1] + " | Fee=" + fee + " | FreeBays=" + free_bays)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "plate": plates[1], "fee": fee, "free_bays": free_bays }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH-LPR] Save failed: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "OPEN BAYS: " + free_bays + "/200")
retas_memori_dom(ui, 2, "EXIT " + plates[1] + " | FEE: " + fee)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Automated LPR Parking CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-513',
    category: 'code_gen',
    lang: 'en',
    title: 'Medical Delivery Drone Corridor & Weather Check (CLI + SNUL TUI + Raylib + drone_medis.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Write an end-to-end UNUL medical drone flight-dispatch console that calculates battery margin and wind clearance in CLI, draws a SNUL TUI corridor beacon, updates a Raylib/OTIM flight HUD, and stores dispatch records in drone_medis.imah.',
    intro:
      'Evaluates flight clearance deterministically using `lib/drone_medis.unll` while updating CLI logs, SNUL TUI graphics, Raylib GUI nodes, and `drone_medis.imah`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft payloads = ["INSULIN-PACK-A", "ANTIVENOM-B", "PLASMA-C"]
takdir.soft margin = estimasi_sisa_baterai(95, 14, 3)
takdir.soft clearance = status_terbang(margin, 16)

ketik("[CLI-DRONE] Cargo=" + payloads[1] + " | BatteryMargin=" + margin + "% | " + clearance)

layar_bersih()
layar_piksel(3, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "cargo": payloads[1], "margin": margin, "clearance": clearance }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH-DRONE] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, "CARGO: " + payloads[1] + " (" + margin + "%)")
retas_memori_dom(ui, 2, "CLEARANCE: " + clearance)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Medical Drone Corridor CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-514',
    category: 'code_gen',
    lang: 'en',
    title: 'DMX512 Stage Lighting Cue Deck (CLI + SNUL TUI + Raylib OTIM + panggung_dmx.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build a UNUL DMX512 stage lighting controller that clamps channel values and computes rig wattage via CLI pipes, paints a SNUL TUI dimmer deck, updates a Raylib/OTIM console, and persists show cues to panggung_dmx.imah.',
    intro:
      'Uses the UNUL pipe operator `|>` to sanitize incoming DMX brightness levels via `clamp_dmx()`, then synchronizes CLI, SNUL TUI, Raylib GUI, and `panggung_dmx.imah`.',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft scenes = ["SCENE-INTRO", "SCENE-CHORUS", "SCENE-ENCORE"]
takdir.soft level = 290 |> clamp_dmx()
takdir.soft watts = hitung_watt_rig(24, level)

ketik("[CLI-DMX] Scene=" + scenes[2] + " | ClampedDMX=" + level + " | Rig=" + watts + "W")

layar_bersih()
layar_piksel(2, 1, "garis_h", "#E879F9")

coba maka
    ekspor({ "scene": scenes[2], "dmx": level, "watts": watts }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH-DMX] Write error: " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "ACTIVE SCENE: " + scenes[2])
retas_memori_dom(ui, 2, "DMX=" + level + " | LOAD=" + watts + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — DMX512 Lighting Deck CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-515',
    category: 'code_gen',
    lang: 'en',
    title: 'Coffee Roastery Curve & Batch Tracker (CLI + SNUL TUI + Raylib + roasting_kopi.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Create a UNUL coffee roastery profiler that computes bean Rate-of-Rise (RoR) and roast profile in CLI, renders a SNUL TUI heat strip, hydrates a Raylib/OTIM roaster dashboard, and archives batches to roasting_kopi.imah.',
    intro:
      'Combines `lib/roasting_kopi.unll` calculations with CLI telemetry, SNUL TUI feedback, Raylib/OTIM widgets, and persistent `.imah` batch records.',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft lots = ["Ethiopia-Yirga-09", "Colombia-Huila-12", "Sumatra-Mandheling-15"]
takdir.soft ror = hitung_ror(214, 208)
takdir.soft tier = klasifikasi_sangrai(214)

ketik("[CLI-ROAST] Lot=" + lots[1] + " | RoR=" + ror + " | Profile=" + tier)

layar_bersih()
layar_piksel(4, 2, "penuh", "#F59E0B")

coba maka
    ekspor({ "lot": lots[1], "ror": ror, "tier": tier }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH-ROAST] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, "LOT: " + lots[1] + " | RoR " + ror)
retas_memori_dom(ui, 2, "ROAST PROFILE: " + tier)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Coffee Roastery CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-516',
    category: 'code_gen',
    lang: 'en',
    title: 'Hospital Blood Bank Cross-Match & Expiry Console (CLI + SNUL TUI + Raylib + bank_darah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Design a UNUL blood-bank inventory console that evaluates reserve thresholds and remaining shelf life in CLI, displays SNUL TUI cold-storage status, updates Raylib/OTIM stock widgets, and stores encrypted stock logs in bank_darah.imah.',
    intro:
      'Protects hospital blood-inventory records with `coba/tabu/pasrah` around `ekspor("bank_darah.imah", ...)` while synchronizing CLI, SNUL TUI, and Raylib GUI.',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bank_darah.unll"

takdir.soft units = ["UNIT-O-NEG-101", "UNIT-A-POS-204", "UNIT-B-NEG-309"]
takdir.soft reserve = status_cadangan_darah(15, 10)
takdir.soft days_left = sisa_masa_simpan(42, 18)

ketik("[CLI-BLOOD] " + units[1] + " | Reserve=" + reserve + " | DaysLeft=" + days_left)

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "unit": units[1], "reserve": reserve, "days_left": days_left }, "bank_darah.imah")
tabu melanggar galat maka
    ketik("[IMAH-BLOOD] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, units[1] + " -> " + reserve)
retas_memori_dom(ui, 2, "SHELF LIFE: " + days_left + " DAYS")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Blood Bank Console CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-517',
    category: 'code_gen',
    lang: 'en',
    title: 'Hydroelectric Dam Spillway Telemetry (CLI + SNUL TUI + Raylib + bendungan_hidro.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Implement a UNUL hydroelectric dam telemetry monitor combining CLI inflow/outflow water balance, SNUL TUI level bars, Raylib/OTIM spillway warning UI, and persistent hydrograph entries in bendungan_hidro.imah.',
    intro:
      'Computes net reservoir balance and floodgate alertness via `lib/bendungan_hidro.unll` while updating terminal TUI pixels, Raylib GUI labels, and `bendungan_hidro.imah`.',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft gates = ["Gate-1:OPEN", "Gate-2:HALF", "Gate-3:CLOSED"]
takdir.soft delta = neraca_debit(510, 390)
takdir.soft alert = status_siaga_waduk(9780, 9850)

ketik("[CLI-DAM] " + gates[1] + " | NetInflow=" + delta + "m3/s | " + alert)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "gate": gates[1], "delta": delta, "alert": alert }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH-DAM] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "NET INFLOW: +" + delta + " m3/s")
retas_memori_dom(ui, 2, gates[1] + " | " + alert)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Dam Spillway Telemetry CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-518',
    category: 'code_gen',
    lang: 'en',
    title: 'Wastewater IPAL Coagulant Dosing Monitor (CLI + SNUL TUI + Raylib + ipal_limbah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Create a UNUL wastewater treatment (IPAL) console that calculates alum coagulant dosing and COD effluent compliance in CLI, visualizes clarifier state in SNUL TUI + Raylib/OTIM GUI, and logs audits to ipal_limbah.imah.',
    intro:
      'Delivers deterministic environmental compliance checks through `lib/ipal_limbah.unll`, paired with SNUL terminal bars, Raylib GUI indicators, and `ipal_limbah.imah` storage.',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft basins = ["Clarifier-East", "Clarifier-West", "Outfall-Final"]
takdir.soft dose_kg = hitung_dosis_koagulan(900, 45)
takdir.soft compliance = cek_baku_mutu(112, 100)

ketik("[CLI-WWTP] " + basins[1] + " | Alum=" + dose_kg + "kg | Status=" + compliance)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "basin": basins[1], "dose_kg": dose_kg, "compliance": compliance }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH-WWTP] Save failed: " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "COAGULANT DOSE: " + dose_kg + " kg")
retas_memori_dom(ui, 2, basins[1] + " -> " + compliance)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Wastewater IPAL Dosing CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-519',
    category: 'code_gen',
    lang: 'en',
    title: 'Geothermal Steam Wellhead & Turbine Monitor (CLI + SNUL TUI + Raylib + geotermal_pltp.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Write a UNUL geothermal power plant console integrating CLI steam-turbine MW estimation and wellhead pressure safety, SNUL TUI separator indicators, Raylib/OTIM turbine GUI, and persistent snapshots in geotermal_pltp.imah.',
    intro:
      'Pairs `lib/geotermal_pltp.unll` thermodynamic checks with SNUL TUI status glyphs, Raylib/OTIM panels, and resilient `.imah` logging.',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.soft wells = ["WELL-G01:14bar", "WELL-G02:17bar", "WELL-G03:15bar"]
takdir.soft output_mw = estimasi_mw_turbin(280, 2)
takdir.soft valve = status_tekanan_sumur(14, 16)

ketik("[CLI-GEO] " + wells[1] + " | Turbine=" + output_mw + "MW | Valve=" + valve)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "well": wells[1], "mw": output_mw, "valve": valve }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH-GEO] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, wells[1] + " | " + valve)
retas_memori_dom(ui, 2, "TURBINE DISPATCH: " + output_mw + " MW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Geothermal PLTP Monitor CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-520',
    category: 'code_gen',
    lang: 'en',
    title: 'Smart Grain Silo Moisture & Dryer Controller (CLI + SNUL TUI + Raylib + silo_gabah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Build a UNUL smart grain-silo dryer controller that checks moisture targets and dry-weight yield in CLI, displays SNUL TUI blower indicators, updates Raylib/OTIM silo telemetry, and exports batch state to silo_gabah.imah.',
    intro:
      'Evaluates grain moisture safely via integer x10 thresholds in `lib/silo_gabah.unll` and syncs CLI, SNUL TUI, Raylib/OTIM, and `silo_gabah.imah`.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft silos = ["SILO-ALPHA", "SILO-BETA", "SILO-GAMMA"]
takdir.soft drying = status_kadar_air(162, 140)
takdir.soft dry_kg = bobot_kering_est(15000, 9)

ketik("[CLI-SILO] " + silos[1] + " | State=" + drying + " | DryWeight=" + dry_kg + "kg")

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")

coba maka
    ekspor({ "silo": silos[1], "state": drying, "dry_kg": dry_kg }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH-SILO] Write failed: " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, silos[1] + " | " + drying)
retas_memori_dom(ui, 2, "EST DRY YIELD: " + dry_kg + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Passed Enki C audit (0 errors) — Smart Grain Silo CLI + TUI + Raylib + .imah.',
  }),

  // --------------------------------------------------------------------------
  // CODE_GEN JA (10 rows: static-521 .. static-530)
  // --------------------------------------------------------------------------
  makeV5Entry({
    id: 'static-521',
    category: 'code_gen',
    lang: 'ja',
    title: 'エビ養殖場 IoT 酸素・水車制御（CLI + SNUL TUI + Raylib GUI + tambak_udang.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'UNUL 言語でエビ養殖場の溶存酸素 (DO) と日次給餌量を CLI 計算し、layar_piksel() による SNUL TUI 表示、1-indexed retas_memori_dom() の Raylib/OTIM GUI、さらに tambak_udang.imah への永続保存を統合した完全アプリを作成してください。',
    intro:
      '`lib/tambak_udang.unll` の水質判定ロジックと `untuk array.dinamis` を組み合わせ、CLI・SNUL TUI・Raylib GUI・`.imah` データベースを一つの UNUL アプリに統合します。',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft ike = ["Ike-01:DO=5", "Ike-02:DO=3", "Ike-03:DO=6"]
takdir.soft joutai = status_oksigen(3, 4)
takdir.soft esa_kg = estimasi_pakan_harian(1500, 3)

ketik("[CLI-YOSHOKU] " + ike[2] + " | " + joutai + " | Esa=" + esa_kg + "kg")

layar_bersih()
layar_piksel(2, 1, "penuh", "#2DD4BF")

coba maka
    ekspor({ "ike": ike[2], "joutai": joutai, "esa_kg": esa_kg }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH-ERR] " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, ike[2] + " | " + joutai)
retas_memori_dom(ui, 2, "KYUJI RYOU: " + esa_kg + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — エビ養殖場 CLI + TUI + Raylib + tambak_udang.imah。',
  }),

  makeV5Entry({
    id: 'static-522',
    category: 'code_gen',
    lang: 'ja',
    title: 'ナンバー認識 LPR 駐車場ゲート管理（CLI + SNUL TUI + Raylib + parkir_lpr.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'ナンバープレート認識 (LPR) 駐車場の段階料金計算と空き枠管理を行う UNUL アプリを作成してください。CLI、SNUL TUI、Raylib/OTIM GUI、parkir_lpr.imah 永続保存をすべて組み合わせてください。',
    intro:
      '1-indexed 配列 `ko()` と `lib/tarif_parkir.unll` で駐車料金と空き枠を算出し、TUI・Raylib GUI・`parkir_lpr.imah` に即時反映します。',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft kuruma = ["Shinagawa-301", "Yokohama-502", "Osaka-778"]
takdir.soft ryoukin = hitung_tarif_parkir(3, 500, 300)
takdir.soft aki = sisa_slot_parkir(150, 96)

ketik("[CLI-LPR] " + kuruma[1] + " | Fee=" + ryoukin + " | Aki=" + aki)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "plate": kuruma[1], "fee": ryoukin, "aki": aki }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH-LPR] " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "AKI WAKU: " + aki + "/150")
retas_memori_dom(ui, 2, kuruma[1] + " | RYOUKIN: " + ryoukin)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — LPR 駐車場 CLI + TUI + Raylib + parkir_lpr.imah。',
  }),

  makeV5Entry({
    id: 'static-523',
    category: 'code_gen',
    lang: 'ja',
    title: '医療配送ドローン飛行管制（CLI + SNUL TUI + Raylib + drone_medis.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '離島向け医療配送ドローンの残バッテリー計算と風速判定を行う UNUL 統合アプリを作成してください。CLI・SNUL TUI・Raylib/OTIM GUI・drone_medis.imah への記録を含めてください。',
    intro:
      '飛行可否を `lib/drone_medis.unll` で判定し、結果ログを `drone_medis.imah` と TUI/Raylib 画面へ同時反映します。',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft bin = ["ISLAND-MED-01", "ISLAND-MED-02", "CLINIC-EAST-03"]
takdir.soft zan_bat = estimasi_sisa_baterai(90, 10, 2)
takdir.soft kyoka = status_terbang(zan_bat, 12)

ketik("[CLI-DRONE] " + bin[1] + " | Bat=" + zan_bat + "% | " + kyoka)

layar_bersih()
layar_piksel(4, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "bin": bin[1], "bat": zan_bat, "kyoka": kyoka }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH-DRONE] " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, bin[1] + " | BAT: " + zan_bat + "%")
retas_memori_dom(ui, 2, "HIKOU: " + kyoka)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 医療ドローン管制 CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-524',
    category: 'code_gen',
    lang: 'ja',
    title: '舞台照明 DMX512 キュー制御（CLI + SNUL TUI + Raylib + panggung_dmx.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '舞台照明 DMX512 のディマー値クランプと消費電力試算を行う UNUL アプリを実装してください。CLI 計算、SNUL TUI フェーダー表示、Raylib/OTIM GUI、panggung_dmx.imah 保存を統合してください。',
    intro:
      'DMX512 値 (0..255) を `lib/panggung_dmx.unll` で安全に正規化し、コンソール GUI と `.imah` へ保存します。',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft cues = ["CUE-OPEN", "CUE-MC", "CUE-FINALE"]
takdir.soft dmx_v = clamp_dmx(210)
takdir.soft watt = hitung_watt_rig(20, dmx_v)

ketik("[CLI-DMX] " + cues[3] + " | DMX=" + dmx_v + " | Watt=" + watt)

layar_bersih()
layar_piksel(3, 1, "penuh", "#E879F9")

coba maka
    ekspor({ "cue": cues[3], "dmx": dmx_v, "watt": watt }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH-DMX] " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "ACTIVE: " + cues[3])
retas_memori_dom(ui, 2, "DMX=" + dmx_v + " | " + watt + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — DMX512 照明制御 CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-525',
    category: 'code_gen',
    lang: 'ja',
    title: '珈琲焙煎 RoR プロファイラ（CLI + SNUL TUI + Raylib + roasting_kopi.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'コーヒー焙煎の RoR (温度上昇率) と焙煎度判定を行う UNUL アプリを、CLI・SNUL TUI・Raylib/OTIM GUI・roasting_kopi.imah 保存まで一気通貫で作成してください。',
    intro:
      '焙煎バッチの RoR とドロップ温度を `lib/roasting_kopi.unll` で評価し、TUI と Raylib GUI・`.imah` 台帳を更新します。',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft mame = ["Kenya-AA-04", "Guatemala-SHB-08", "Bali-Kintamani-11"]
takdir.soft ror = hitung_ror(202, 195)
takdir.soft baisen = klasifikasi_sangrai(202)

ketik("[CLI-ROAST] " + mame[3] + " | RoR=" + ror + " | " + baisen)

layar_bersih()
layar_piksel(2, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "mame": mame[3], "ror": ror, "baisen": baisen }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH-ROAST] " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, mame[3] + " | RoR: " + ror)
retas_memori_dom(ui, 2, "PROFILE: " + baisen)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 珈琲焙煎 RoR CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-526',
    category: 'code_gen',
    lang: 'ja',
    title: '血液銀行 Rh 在庫・有効期限管理（CLI + SNUL TUI + Raylib + bank_darah.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '病院向け血液銀行の在庫しきい値と残有効日数を管理する UNUL アプリを作成してください。CLI・SNUL TUI・Raylib/OTIM GUI・bank_darah.imah 永続化をすべて含めてください。',
    intro:
      '血液在庫と有効日数を `lib/bank_darah.unll` で算出し、緊急アラートを TUI/Raylib 画面と `bank_darah.imah` へ記録します。',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bank_darah.unll"

takdir.soft zaiko = ["O-Neg:7", "A-Pos:22", "AB-Neg:5"]
takdir.soft keikoku = status_cadangan_darah(7, 10)
takdir.soft nokori = sisa_masa_simpan(35, 14)

ketik("[CLI-BLOOD] " + zaiko[1] + " | " + keikoku + " | Nokori=" + nokori + "d")

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "zaiko": zaiko[1], "keikoku": keikoku, "nokori": nokori }, "bank_darah.imah")
tabu melanggar galat maka
    ketik("[IMAH-BLOOD] " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, zaiko[1] + " | " + keikoku)
retas_memori_dom(ui, 2, "YUKOU NISSU: " + nokori + " DAYS")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 血液銀行在庫管理 CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-527',
    category: 'code_gen',
    lang: 'ja',
    title: 'ダム貯水位・放流ゲート監視（CLI + SNUL TUI + Raylib + bendungan_hidro.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'ダム流入量・放流量の収支と警戒水位を監視する UNUL アプリを作成してください。CLI・SNUL TUI・Raylib/OTIM GUI・bendungan_hidro.imah への保存を統合してください。',
    intro:
      '流入/放流収支と警戒段階を `lib/bendungan_hidro.unll` で算出し、TUI/Raylib ダッシュボードと `.imah` へ保存します。',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft mon = ["Gate-North:OPEN", "Gate-Center:OPEN", "Gate-South:STANDBY"]
takdir.soft sabu = neraca_debit(480, 320)
takdir.soft keikai = status_siaga_waduk(9910, 9850)

ketik("[CLI-DAM] " + mon[1] + " | Delta=" + sabu + " | " + keikai)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "gate": mon[1], "delta": sabu, "keikai": keikai }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH-DAM] " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "RYUNYU SA: +" + sabu + " m3/s")
retas_memori_dom(ui, 2, mon[1] + " | " + keikai)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — ダム放流監視 CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-528',
    category: 'code_gen',
    lang: 'ja',
    title: '工場排水処理 IPAL 凝集剤投入制御（CLI + SNUL TUI + Raylib + ipal_limbah.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '工場排水処理施設 (IPAL) の凝集剤投入量計算と COD 排出基準判定を統合した UNUL アプリ（CLI + SNUL TUI + Raylib/OTIM GUI + ipal_limbah.imah）を作成してください。',
    intro:
      '凝集剤投入量と排水基準を `lib/ipal_limbah.unll` で算出し、TUI・Raylib GUI・`ipal_limbah.imah` 監査ログを更新します。',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft tank = ["Tank-A1", "Tank-B2", "Outfall-C3"]
takdir.soft ryou = hitung_dosis_koagulan(750, 36)
takdir.soft kijun = cek_baku_mutu(74, 100)

ketik("[CLI-IPAL] " + tank[1] + " | Dose=" + ryou + "kg | " + kijun)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "tank": tank[1], "dose": ryou, "kijun": kijun }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH-IPAL] " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "DOSE: " + ryou + " kg")
retas_memori_dom(ui, 2, tank[1] + " | " + kijun)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 排水処理 IPAL CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-529',
    category: 'code_gen',
    lang: 'ja',
    title: '地熱発電所 PLTP 蒸気タービン監視（CLI + SNUL TUI + Raylib + geotermal_pltp.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '地熱発電所 (PLTP) の蒸気タービン出力 (MW) と坑井圧力安全弁を監視する UNUL アプリを作成してください。CLI・SNUL TUI・Raylib/OTIM GUI・geotermal_pltp.imah をすべて統合してください。',
    intro:
      '坑井圧力と発電出力を `lib/geotermal_pltp.unll` で算出し、TUI/Raylib 監視パネルと `geotermal_pltp.imah` に記録します。',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.soft ido = ["WELL-JP01:15bar", "WELL-JP02:19bar", "WELL-JP03:14bar"]
takdir.soft mw = estimasi_mw_turbin(310, 2)
takdir.soft ben = status_tekanan_sumur(19, 16)

ketik("[CLI-GEO] " + ido[2] + " | MW=" + mw + " | " + ben)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "well": ido[2], "mw": mw, "valve": ben }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH-GEO] " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, ido[2] + " | " + ben)
retas_memori_dom(ui, 2, "TURBINE OUTPUT: " + mw + " MW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 地熱発電 PLTP CLI + TUI + Raylib + .imah。',
  }),

  makeV5Entry({
    id: 'static-530',
    category: 'code_gen',
    lang: 'ja',
    title: '籾乾燥・スマート穀物サイロ制御（CLI + SNUL TUI + Raylib + silo_gabah.imah）',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      '穀物サイロの水分率判定と乾燥後重量を管理する UNUL アプリを作成してください。CLI・SNUL TUI・Raylib/OTIM GUI・silo_gabah.imah への永続保存を統合してください。',
    intro:
      '整数 x10 スケールで水分率を安全に評価し、乾燥ステータスを TUI・Raylib GUI・`silo_gabah.imah` に反映します。',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft kuras = ["Silo-Koshihikari-01", "Silo-Akitakomachi-02"]
takdir.soft suibun = status_kadar_air(135, 140)
takdir.soft kansou = bobot_kering_est(10000, 7)

ketik("[CLI-SILO] " + kuras[1] + " | " + suibun + " | " + kansou + "kg")

layar_bersih()
layar_piksel(1, 1, "garis_h", "#A3E635")

coba maka
    ekspor({ "silo": kuras[1], "status": suibun, "kg": kansou }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH-SILO] " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, kuras[1] + " | " + suibun)
retas_memori_dom(ui, 2, "KANSOU WEIGHT: " + kansou + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Enki C 検証合格 (エラー 0) — 穀物サイロ乾燥制御 CLI + TUI + Raylib + .imah。',
  }),

  // --------------------------------------------------------------------------
  // CODE_GEN ES (10 rows: static-531 .. static-540)
  // --------------------------------------------------------------------------
  makeV5Entry({
    id: 'static-531',
    category: 'code_gen',
    lang: 'es',
    title: 'Control IoT de Acuicultura Camaronera (CLI + TUI SNUL + Raylib GUI + tambak_udang.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Desarrolla una aplicación UNUL completa para acuicultura camaronera IoT que calcule oxígeno disuelto y ración diaria en CLI, dibuje indicadores TUI SNUL, actualice un panel GUI Raylib/OTIM con retas_memori_dom() 1-indexed y guarde registros en tambak_udang.imah.',
    intro:
      'Integra `lib/tambak_udang.unll`, arreglos dinámicos 1-indexed (`untuk array.dinamis`), interfaz TUI/Raylib y persistencia segura en `tambak_udang.imah`.',
    extraFiles: [
      { filename: 'lib/tambak_udang.unll', lang: 'unul', content: UNLL_TAMBAK },
      { filename: 'tambak.otim', lang: 'xml', content: OTIM_TAMBAK },
      { filename: 'tambak.snul', lang: 'css', content: SNUL_TAMBAK },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tambak_udang.unll"

takdir.soft estanques = ["Estanque-1:DO=5", "Estanque-2:DO=3", "Estanque-3:DO=6"]
takdir.soft estado = status_oksigen(3, 4)
takdir.soft alimento = estimasi_pakan_harian(2100, 3)

ketik("[CLI-ACUA] " + estanques[2] + " | " + estado + " | Alimento=" + alimento + "kg")

layar_bersih()
layar_piksel(2, 1, "penuh", "#2DD4BF")

coba maka
    ekspor({ "estanque": estanques[2], "estado": estado, "alimento": alimento }, "tambak_udang.imah")
tabu melanggar galat maka
    ketik("[IMAH-ACUA] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("tambak.otim")
takdir.soft gaya_snul = muat_snul("tambak.snul")
retas_memori_dom(ui, 1, estanques[2] + " | " + estado)
retas_memori_dom(ui, 2, "RACION DIARIA: " + alimento + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Acuicultura IoT CLI + TUI + Raylib + tambak_udang.imah.',
  }),

  makeV5Entry({
    id: 'static-532',
    category: 'code_gen',
    lang: 'es',
    title: 'Control de Estacionamiento LPR Automático (CLI + TUI SNUL + Raylib + parkir_lpr.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea una aplicación UNUL para gestión de estacionamiento con barrera LPR que calcule tarifas progresivas y plazas libres en CLI, renderice un tablero TUI SNUL + GUI Raylib/OTIM y registre operaciones en parkir_lpr.imah.',
    intro:
      'Utiliza `lib/tarif_parkir.unll` para calcular tarifas y plazas libres sincronizando CLI, TUI terminal, GUI Raylib y `parkir_lpr.imah`.',
    extraFiles: [
      { filename: 'lib/tarif_parkir.unll', lang: 'unul', content: UNLL_PARKIR },
      { filename: 'parkir.otim', lang: 'xml', content: OTIM_PARKIR },
      { filename: 'parkir.snul', lang: 'css', content: SNUL_PARKIR },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tarif_parkir.unll"

takdir.soft placas = ["MAD-4821-K", "BCN-9012-L", "VAL-3310-M"]
takdir.soft tarifa = hitung_tarif_parkir(4, 4000, 2000)
takdir.soft libres = sisa_slot_parkir(180, 125)

ketik("[CLI-LPR] Placa=" + placas[1] + " | Tarifa=" + tarifa + " | Libres=" + libres)

layar_bersih()
layar_piksel(1, 1, "garis_h", "#60A5FA")

coba maka
    ekspor({ "placa": placas[1], "tarifa": tarifa, "libres": libres }, "parkir_lpr.imah")
tabu melanggar galat maka
    ketik("[IMAH-LPR] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("parkir.otim")
takdir.soft gaya_snul = muat_snul("parkir.snul")
retas_memori_dom(ui, 1, "PLAZAS LIBRES: " + libres + "/180")
retas_memori_dom(ui, 2, "SALIDA " + placas[1] + " | TARIFA: " + tarifa)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Estacionamiento LPR CLI + TUI + Raylib + parkir_lpr.imah.',
  }),

  makeV5Entry({
    id: 'static-533',
    category: 'code_gen',
    lang: 'es',
    title: 'Despacho de Drones Médicos (CLI + TUI SNUL + Raylib GUI + drone_medis.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Construye una aplicación UNUL para despacho de drones de suministro médico que evalúe margen de batería y viento en CLI, dibuje un radar TUI SNUL, actualice la consola GUI Raylib/OTIM y guarde misiones en drone_medis.imah.',
    intro:
      'Valida la autorización de vuelo con `lib/drone_medis.unll` y mantiene consistentes las salidas CLI, TUI SNUL, Raylib GUI y `drone_medis.imah`.',
    extraFiles: [
      { filename: 'lib/drone_medis.unll', lang: 'unul', content: UNLL_DRONE },
      { filename: 'drone.otim', lang: 'xml', content: OTIM_DRONE },
      { filename: 'drone.snul', lang: 'css', content: SNUL_DRONE },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/drone_medis.unll"

takdir.soft envios = ["VACUNA-ANDES-01", "SUERO-COSTA-02"]
takdir.soft bateria = estimasi_sisa_baterai(94, 11, 2)
takdir.soft permiso = status_terbang(bateria, 15)

ketik("[CLI-DRONE] " + envios[1] + " | Bat=" + bateria + "% | " + permiso)

layar_bersih()
layar_piksel(3, 2, "penuh", "#38BDF8")

coba maka
    ekspor({ "envio": envios[1], "bateria": bateria, "permiso": permiso }, "drone_medis.imah")
tabu melanggar galat maka
    ketik("[IMAH-DRONE] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("drone.otim")
takdir.soft gaya_snul = muat_snul("drone.snul")
retas_memori_dom(ui, 1, envios[1] + " | BAT: " + bateria + "%")
retas_memori_dom(ui, 2, "PERMISO: " + permiso)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Despacho Drones Médicos CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-534',
    category: 'code_gen',
    lang: 'es',
    title: 'Consola de Iluminación Escénica DMX512 (CLI + TUI SNUL + Raylib + panggung_dmx.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Implementa en UNUL una consola DMX512 para iluminación de escenario que limite canales 0..255 y calcule vatios en CLI, muestre faders en TUI SNUL y Raylib/OTIM GUI, y guarde escenas en panggung_dmx.imah.',
    intro:
      'Combina `clamp_dmx` y `hitung_watt_rig` de `lib/panggung_dmx.unll` con interfaz terminal SNUL, panel Raylib/OTIM y almacenamiento `.imah`.',
    extraFiles: [
      { filename: 'lib/panggung_dmx.unll', lang: 'unul', content: UNLL_DMX },
      { filename: 'dmx.otim', lang: 'xml', content: OTIM_DMX },
      { filename: 'dmx.snul', lang: 'css', content: SNUL_DMX },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/panggung_dmx.unll"

takdir.soft escenas = ["ESCENA-APERTURA", "ESCENA-SOLO", "ESCENA-CIERRE"]
takdir.soft nivel = clamp_dmx(230)
takdir.soft vatios = hitung_watt_rig(18, nivel)

ketik("[CLI-DMX] " + escenas[1] + " | DMX=" + nivel + " | Potencia=" + vatios + "W")

layar_bersih()
layar_piksel(2, 1, "penuh", "#E879F9")

coba maka
    ekspor({ "escena": escenas[1], "dmx": nivel, "vatios": vatios }, "panggung_dmx.imah")
tabu melanggar galat maka
    ketik("[IMAH-DMX] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("dmx.otim")
takdir.soft gaya_snul = muat_snul("dmx.snul")
retas_memori_dom(ui, 1, "ACTIVA: " + escenas[1])
retas_memori_dom(ui, 2, "DMX=" + nivel + " | " + vatios + " W")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Consola DMX512 CLI + TUI + Raylib + panggung_dmx.imah.',
  }),

  makeV5Entry({
    id: 'static-535',
    category: 'code_gen',
    lang: 'es',
    title: 'Perfilador de Tueste de Café y Curva RoR (CLI + TUI SNUL + Raylib + roasting_kopi.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea una aplicación UNUL para tostaduría de café que calcule la tasa RoR y clasificación del tueste en CLI, dibuje la curva en TUI SNUL y GUI Raylib/OTIM, y archive cada lote en roasting_kopi.imah.',
    intro:
      'Evalúa la curva de tueste con `lib/roasting_kopi.unll` y actualiza simultáneamente la consola CLI, TUI SNUL, GUI Raylib y `roasting_kopi.imah`.',
    extraFiles: [
      { filename: 'lib/roasting_kopi.unll', lang: 'unul', content: UNLL_KOPI },
      { filename: 'kopi.otim', lang: 'xml', content: OTIM_KOPI },
      { filename: 'kopi.snul', lang: 'css', content: SNUL_KOPI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/roasting_kopi.unll"

takdir.soft lotes = ["Huila-Lavado-01", "Antigua-Honey-02", "Tarrazu-Natural-03"]
takdir.soft ror = hitung_ror(208, 200)
takdir.soft perfil = klasifikasi_sangrai(208)

ketik("[CLI-CAFE] " + lotes[1] + " | RoR=" + ror + " | Perfil=" + perfil)

layar_bersih()
layar_piksel(3, 2, "garis_h", "#F59E0B")

coba maka
    ekspor({ "lote": lotes[1], "ror": ror, "perfil": perfil }, "roasting_kopi.imah")
tabu melanggar galat maka
    ketik("[IMAH-CAFE] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("kopi.otim")
takdir.soft gaya_snul = muat_snul("kopi.snul")
retas_memori_dom(ui, 1, lotes[1] + " | RoR: " + ror)
retas_memori_dom(ui, 2, "PERFIL TUESTE: " + perfil)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Perfilador de Café CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-536',
    category: 'code_gen',
    lang: 'es',
    title: 'Gestión de Banco de Sangre y Factor Rh (CLI + TUI SNUL + Raylib + bank_darah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Construye una consola UNUL de banco de sangre hospitalario que verifique reservas y días de vigencia en CLI, muestre alertas en TUI SNUL + GUI Raylib/OTIM y guarde el inventario en bank_darah.imah.',
    intro:
      'Integra alertas de stock crítico desde `lib/bank_darah.unll` con visualización TUI/Raylib y almacenamiento seguro en `bank_darah.imah`.',
    extraFiles: [
      { filename: 'lib/bank_darah.unll', lang: 'unul', content: UNLL_DARAH },
      { filename: 'darah.otim', lang: 'xml', content: OTIM_DARAH },
      { filename: 'darah.snul', lang: 'css', content: SNUL_DARAH },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bank_darah.unll"

takdir.soft bolsas = ["O-NEG-88", "A-POS-41", "B-NEG-19"]
takdir.soft reserva = status_cadangan_darah(8, 12)
takdir.soft vigencia = sisa_masa_simpan(35, 9)

ketik("[CLI-SANGRE] " + bolsas[1] + " | " + reserva + " | Vigencia=" + vigencia + "d")

layar_bersih()
layar_piksel(2, 1, "penuh", "#FB7185")

coba maka
    ekspor({ "bolsa": bolsas[1], "reserva": reserva, "vigencia": vigencia }, "bank_darah.imah")
tabu melanggar galat maka
    ketik("[IMAH-SANGRE] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("darah.otim")
takdir.soft gaya_snul = muat_snul("darah.snul")
retas_memori_dom(ui, 1, bolsas[1] + " | " + reserva)
retas_memori_dom(ui, 2, "VIGENCIA: " + vigencia + " DIAS")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Banco de Sangre CLI + TUI + Raylib + bank_darah.imah.',
  }),

  makeV5Entry({
    id: 'static-537',
    category: 'code_gen',
    lang: 'es',
    title: 'Telemetría de Represa Hidroeléctrica y Compuertas (CLI + TUI SNUL + Raylib + bendungan_hidro.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea una aplicación UNUL de telemetría para represa hidroeléctrica que calcule el balance de caudal y nivel de alerta en CLI, actualice TUI SNUL + GUI Raylib/OTIM y archive mediciones en bendungan_hidro.imah.',
    intro:
      'Aplica las reglas hidrológicas de `lib/bendungan_hidro.unll` para controlar compuertas y persistir el registro en `bendungan_hidro.imah`.',
    extraFiles: [
      { filename: 'lib/bendungan_hidro.unll', lang: 'unul', content: UNLL_BENDUNGAN },
      { filename: 'bendungan.otim', lang: 'xml', content: OTIM_BENDUNGAN },
      { filename: 'bendungan.snul', lang: 'css', content: SNUL_BENDUNGAN },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/bendungan_hidro.unll"

takdir.soft compuertas = ["Compuerta-1:ABIERTA", "Compuerta-2:MEDIA"]
takdir.soft balance = neraca_debit(460, 340)
takdir.soft alerta = status_siaga_waduk(9890, 9850)

ketik("[CLI-REPRESA] " + compuertas[1] + " | Balance=" + balance + " | " + alerta)

layar_bersih()
layar_piksel(1, 2, "garis_h", "#38BDF8")

coba maka
    ekspor({ "compuerta": compuertas[1], "balance": balance, "alerta": alerta }, "bendungan_hidro.imah")
tabu melanggar galat maka
    ketik("[IMAH-REPRESA] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("bendungan.otim")
takdir.soft gaya_snul = muat_snul("bendungan.snul")
retas_memori_dom(ui, 1, "BALANCE CAUDAL: +" + balance + " m3/s")
retas_memori_dom(ui, 2, compuertas[1] + " | " + alerta)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Telemetría de Represa CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-538',
    category: 'code_gen',
    lang: 'es',
    title: 'Control de Planta IPAL y Dosis de Coagulante (CLI + TUI SNUL + Raylib + ipal_limbah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Desarrolla una aplicación UNUL para planta de tratamiento de aguas residuales (IPAL) que calcule dosis de coagulante y cumplimiento COD en CLI, muestre tanques en TUI SNUL + GUI Raylib/OTIM y registre auditorías en ipal_limbah.imah.',
    intro:
      'Calcula dosificación química y cumplimiento ambiental mediante `lib/ipal_limbah.unll`, reflejando el estado en TUI, Raylib GUI y `ipal_limbah.imah`.',
    extraFiles: [
      { filename: 'lib/ipal_limbah.unll', lang: 'unul', content: UNLL_IPAL },
      { filename: 'ipal.otim', lang: 'xml', content: OTIM_IPAL },
      { filename: 'ipal.snul', lang: 'css', content: SNUL_IPAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/ipal_limbah.unll"

takdir.soft tanques = ["Clarificador-1", "Clarificador-2", "Descarga-Final"]
takdir.soft dosis = hitung_dosis_koagulan(800, 38)
takdir.soft norma = cek_baku_mutu(82, 100)

ketik("[CLI-IPAL] " + tanques[1] + " | Dosis=" + dosis + "kg | " + norma)

layar_bersih()
layar_piksel(2, 2, "penuh", "#4ADE80")

coba maka
    ekspor({ "tanque": tanques[1], "dosis": dosis, "norma": norma }, "ipal_limbah.imah")
tabu melanggar galat maka
    ketik("[IMAH-IPAL] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("ipal.otim")
takdir.soft gaya_snul = muat_snul("ipal.snul")
retas_memori_dom(ui, 1, "DOSIS COAGULANTE: " + dosis + " kg")
retas_memori_dom(ui, 2, tanques[1] + " | " + norma)
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Planta IPAL CLI + TUI + Raylib + ipal_limbah.imah.',
  }),

  makeV5Entry({
    id: 'static-539',
    category: 'code_gen',
    lang: 'es',
    title: 'Telemetría Geotérmica PLTP y Turbina de Vapor (CLI + TUI SNUL + Raylib + geotermal_pltp.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Escribe una aplicación UNUL para central geotérmica (PLTP) que estime potencia MW y seguridad de presión de pozo en CLI, actualice TUI SNUL y GUI Raylib/OTIM, y guarde métricas en geotermal_pltp.imah.',
    intro:
      'Usa `lib/geotermal_pltp.unll` para supervisar pozos geotérmicos de vapor y sincronizar la telemetría con TUI, Raylib GUI y `geotermal_pltp.imah`.',
    extraFiles: [
      { filename: 'lib/geotermal_pltp.unll', lang: 'unul', content: UNLL_GEOTERMAL },
      { filename: 'geotermal.otim', lang: 'xml', content: OTIM_GEOTERMAL },
      { filename: 'geotermal.snul', lang: 'css', content: SNUL_GEOTERMAL },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/geotermal_pltp.unll"

takdir.soft pozos = ["POZO-S01:15bar", "POZO-S02:18bar", "POZO-S03:13bar"]
takdir.soft mw = estimasi_mw_turbin(300, 2)
takdir.soft valvula = status_tekanan_sumur(15, 16)

ketik("[CLI-GEO] " + pozos[1] + " | MW=" + mw + " | " + valvula)

layar_bersih()
layar_piksel(3, 1, "penuh", "#FB923C")

coba maka
    ekspor({ "pozo": pozos[1], "mw": mw, "valvula": valvula }, "geotermal_pltp.imah")
tabu melanggar galat maka
    ketik("[IMAH-GEO] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("geotermal.otim")
takdir.soft gaya_snul = muat_snul("geotermal.snul")
retas_memori_dom(ui, 1, pozos[1] + " | " + valvula)
retas_memori_dom(ui, 2, "POTENCIA TURBINA: " + mw + " MW")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Central Geotérmica CLI + TUI + Raylib + .imah.',
  }),

  makeV5Entry({
    id: 'static-540',
    category: 'code_gen',
    lang: 'es',
    title: 'Secador de Grano y Silo de Arroz Inteligente (CLI + TUI SNUL + Raylib + silo_gabah.imah)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Crea una aplicación UNUL para control de humedad en silos de arroz que calcule peso seco y estado de secado en CLI, dibuje indicadores TUI SNUL y GUI Raylib/OTIM, y persista lotes en silo_gabah.imah.',
    intro:
      'Calcula humedad en escala entera x10 mediante `lib/silo_gabah.unll` y refleja el estado del ventilador en TUI, Raylib GUI y `silo_gabah.imah`.',
    extraFiles: [
      { filename: 'lib/silo_gabah.unll', lang: 'unul', content: UNLL_SILO },
      { filename: 'silo.otim', lang: 'xml', content: OTIM_SILO },
      { filename: 'silo.snul', lang: 'css', content: SNUL_SILO },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/silo_gabah.unll"

takdir.soft silos = ["Silo-Norte-01", "Silo-Sur-02", "Silo-Este-03"]
takdir.soft estado = status_kadar_air(148, 140)
takdir.soft peso_seco = bobot_kering_est(14000, 8)

ketik("[CLI-SILO] " + silos[1] + " | " + estado + " | Seco=" + peso_seco + "kg")

layar_bersih()
layar_piksel(1, 2, "garis_h", "#A3E635")

coba maka
    ekspor({ "silo": silos[1], "estado": estado, "peso_seco": peso_seco }, "silo_gabah.imah")
tabu melanggar galat maka
    ketik("[IMAH-SILO] Error: " + galat)
pasrah

takdir.soft ui = muat_otim("silo.otim")
takdir.soft gaya_snul = muat_snul("silo.snul")
retas_memori_dom(ui, 1, silos[1] + " | " + estado)
retas_memori_dom(ui, 2, "PESO SECO EST: " + peso_seco + " kg")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pergi`,
    summary: 'Aprobado Enki C (0 errores) — Silo de Grano Inteligente CLI + TUI + Raylib + .imah.',
  }),
];
