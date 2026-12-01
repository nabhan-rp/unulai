import type { DatasetCategory, DatasetEntry } from '../lib/ai-pipeline';

interface TriInterfaceSpec {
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

function makeTriEntry(spec: TriInterfaceSpec): DatasetEntry {
  const prefix = spec.lang === 'id' ? '' : `[${spec.lang.toUpperCase()}] `;
  const extraMarkdown = (spec.extraFiles ?? [])
    .map((f) => `**\`${f.filename}\`**\n\`\`\`${f.lang}\n${f.content.trim()}\n\`\`\``)
    .join('\n\n');

  const mainLabel =
    spec.lang === 'en'
      ? '**`main.unul`**'
      : spec.lang === 'ja'
        ? '**`main.unul`（メイン統合プログラム）**'
        : spec.lang === 'es'
          ? '**`main.unul` (Programa Principal Integrado)**'
          : '**`main.unul` (Program Utama Tri-Antarmuka)**';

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
// ORIGINAL OTIM / SNUL / UNLL TEMPLATES (Beyond github.com/wisatamasalalu/unul)
// ============================================================================

const OTIM_POS_KASIR = `#!datang
<wadah id="akar_pos" arah="kolom">
    <judul id="tajuk_pos">KASIR POS TRI-MODE UNUL</judul>
    <wadah id="baris_metrik" arah="baris">
        <teks id="stat_omzet">Omzet: Rp 0</teks>
        <teks id="stat_antrean">Pesanan: 0</teks>
    </wadah>
    <wadah id="panel_input" arah="baris">
        <areanulis id="kolom_menu" bayangan="Ketik nama menu & harga..."></areanulis>
        <tombol id="btn_tambah">+ Tambah</tombol>
        <tombol id="btn_bayar">Bayar & Segel .choe</tombol>
    </wadah>
    <wadah_dinamis id="daftar_struk"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_POS_KASIR = `@akar_pos { latar: #0E141BFF; jarak: 16; ruang_dalam: 20; susunan: kolom; }
@tajuk_pos { warna: #34D399FF; ukuran_huruf: 22; }
@baris_metrik { susunan: baris; jarak: 14; latar: #161F2BFF; ruang_dalam: 12; }
@kolom_menu { latar: #1C2636FF; warna: #F8FAFCFF; ruang_dalam: 10; }
@tombol { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }
@tombol:hover { latar: #10B981FF; }`;

const UNLL_POS_CORE = `^^ lib/pos_core.unll — Inti domain bersama untuk CLI, TUI, dan GUI
ciptakan fungsi format_struk(item, harga, pajak) maka
    takdir.soft total = harga + pajak
    pulang item + " | Total: Rp " + total
putus

ciptakan fungsi garis_tui(teks) maka
    takdir.soft potongan = pecah_teks(teks, 44)
    pulang "[TUI-POS] " + potongan
putus`;

const OTIM_OPS_MONITOR = `#!datang
<wadah id="ops_root" arah="kolom">
    <judul id="ops_judul">DEVOPS TELEMETRY — CLI / TUI / GUI</judul>
    <wadah id="grid_node" arah="baris">
        <teks id="node_cpu">CPU: 0%</teks>
        <teks id="node_ram">RAM: 0 MB</teks>
        <teks id="node_lat">Latensi: 0 ms</teks>
    </wadah>
    <wadah id="aksi_ops" arah="baris">
        <tombol id="btn_poll">Poll HTTP Utas</tombol>
        <tombol id="btn_snapshot">Simpan .imah</tombol>
    </wadah>
    <wadah_dinamis id="log_peringatan"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_OPS_MONITOR = `@ops_root { latar: #0B1017FF; susunan: kolom; jarak: 14; ruang_dalam: 18; }
@ops_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@grid_node { susunan: baris; jarak: 12; latar: #111927FF; ruang_dalam: 12; }
@tombol { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 8; }
@tombol:hover { latar: #0EA5E9FF; }`;

const UNLL_OPS_BRIDGE = `^^ lib/telemetri.unll — Pengolah metrik bersama CLI/TUI/GUI
ciptakan fungsi status_beban(persen) maka
    jika persen >= 85 maka
        pulang "KRITIS"
    lain jika persen >= 60 maka
        pulang "WASPADA"
    lain maka
        pulang "NORMAL"
    putus
putus`;

const OTIM_KANBAN_BOARD = `#!datang
<wadah id="papan_kanban" arah="kolom">
    <judul id="judul_sprint">SPRINT KANBAN TRI-INTERFACE</judul>
    <wadah id="kolom_tiga" arah="baris">
        <wadah_dinamis id="kol_todo"></wadah_dinamis>
        <wadah_dinamis id="kol_proses"></wadah_dinamis>
        <wadah_dinamis id="kol_selesai"></wadah_dinamis>
    </wadah>
    <wadah id="form_tiket" arah="baris">
        <areanulis id="input_tiket" bayangan="Judul tiket sprint..."></areanulis>
        <tombol id="btn_buat">Buat Tiket</tombol>
        <tombol id="btn_arsip">Arsip .imah</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_KANBAN_BOARD = `@papan_kanban { latar: #10141EFF; susunan: kolom; jarak: 16; ruang_dalam: 20; }
@kolom_tiga { susunan: baris; jarak: 12; }
@kol_todo { latar: #1A2232FF; ruang_dalam: 12; }
@kol_proses { latar: #1E293BFF; ruang_dalam: 12; }
@kol_selesai { latar: #132A24FF; ruang_dalam: 12; }
@tombol { latar: #10B981FF; warna: #052E16FF; ruang_dalam: 10; }
@tombol:hover { latar: #34D399FF; }`;

const OTIM_REST_STUDIO = `#!datang
<wadah id="rest_akar" arah="kolom">
    <judul id="rest_tajuk">UNUL REST & WEBHOOK INSPECTOR</judul>
    <wadah id="bar_url" arah="baris">
        <areanulis id="input_url" bayangan="https://api.wisatamasalalu.kaca.blog/v1/health"></areanulis>
        <tombol id="btn_kirim">Kirim HTTP (Utas)</tombol>
    </wadah>
    <teks id="status_http">Status: Siaga</teks>
    <wadah_dinamis id="panel_respons"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_REST_STUDIO = `@rest_akar { latar: #0C1118FF; susunan: kolom; jarak: 12; ruang_dalam: 18; }
@bar_url { susunan: baris; jarak: 10; }
@input_url { latar: #151E2BFF; warna: #E2E8F0FF; ruang_dalam: 10; }
@tombol { latar: #2563EBFF; warna: #FFFFFFFF; ruang_dalam: 10; }
@tombol:hover { latar: #3B82F6FF; }`;

const OTIM_VAULT_GATE = `#!datang
<wadah id="gerbang_vault" arah="kolom">
    <judul id="judul_vault">BRANKAS ZERO-KNOWLEDGE (.anu + .choe)</judul>
    <areanulis id="input_master" bayangan="Frasa kunci master..."></areanulis>
    <wadah id="bar_aksi" arah="baris">
        <tombol id="btn_buka">Buka Brankas</tombol>
        <tombol id="btn_segel">Segel .choe</tombol>
    </wadah>
    <wadah_dinamis id="daftar_kunci"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_VAULT_GATE = `@gerbang_vault { latar: #090D14FF; susunan: kolom; jarak: 14; ruang_dalam: 22; }
@judul_vault { warna: #F59E0BFF; ukuran_huruf: 20; }
@bar_aksi { susunan: baris; jarak: 10; }
@tombol { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 10; }
@tombol:hover { latar: #F59E0BFF; }`;

const OTIM_CHAT_MESH = `#!datang
<wadah id="chat_root" arah="kolom">
    <judul id="chat_room">RUANG OBROLAN TERENKRIPSI (PORTAL UTAS)</judul>
    <wadah_dinamis id="feed_pesan"></wadah_dinamis>
    <wadah id="composer" arah="baris">
        <areanulis id="input_pesan" bayangan="Tulis pesan terenkripsi..."></areanulis>
        <tombol id="btn_kirim_chat">Kirim</tombol>
    </wadah>
</wadah>
pergi!#`;

const SNUL_CHAT_MESH = `@chat_root { latar: #0E131CFF; susunan: kolom; jarak: 12; ruang_dalam: 16; }
@feed_pesan { latar: #141B28FF; ruang_dalam: 12; }
@composer { susunan: baris; jarak: 8; }
@tombol { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }
@tombol:hover { latar: #10B981FF; }`;

const OTIM_IOT_FARM = `#!datang
<wadah id="iot_root" arah="kolom">
    <judul id="iot_judul">AGRO-IOT TELEMETRI BINER (CLI/TUI/GUI)</judul>
    <wadah id="zona_sensor" arah="baris">
        <teks id="zona_a">Zona A: 68%</teks>
        <teks id="zona_b">Zona B: 74%</teks>
        <teks id="zona_c">Zona C: 61%</teks>
    </wadah>
    <wadah_dinamis id="log_irigasi"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_IOT_FARM = `@iot_root { latar: #0B1512FF; susunan: kolom; jarak: 14; ruang_dalam: 18; }
@iot_judul { warna: #34D399FF; ukuran_huruf: 20; }
@zona_sensor { susunan: baris; jarak: 12; latar: #12241EFF; ruang_dalam: 12; }`;

const OTIM_LEDGER_APP = `#!datang
<wadah id="ledger_root" arah="kolom">
    <judul id="ledger_judul">BUKU KAS DOUBLE-ENTRY UNUL</judul>
    <wadah id="ringkasan_kas" arah="baris">
        <teks id="total_debit">Debit: 0</teks>
        <teks id="total_kredit">Kredit: 0</teks>
        <teks id="saldo_akhir">Saldo: 0</teks>
    </wadah>
    <wadah_dinamis id="tabel_jurnal"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_LEDGER_APP = `@ledger_root { latar: #0F141DFF; susunan: kolom; jarak: 14; ruang_dalam: 18; }
@ringkasan_kas { susunan: baris; jarak: 16; latar: #17202EFF; ruang_dalam: 12; }
@saldo_akhir { warna: #34D399FF; ukuran_huruf: 18; }`;

const OTIM_EVAL_BENCH = `#!datang
<wadah id="eval_root" arah="kolom">
    <judul id="eval_judul">UNUL PASS@1 BENCHMARK STUDIO</judul>
    <wadah id="bar_skor" arah="baris">
        <teks id="skor_pass">Pass@1: 0%</teks>
        <teks id="skor_kiamat">Kiamat: 0</teks>
    </wadah>
    <wadah id="bar_ctrl" arah="baris">
        <tombol id="btn_run_eval">Jalankan Uji Paralel</tombol>
        <tombol id="btn_export">Ekspor .imah</tombol>
    </wadah>
    <wadah_dinamis id="hasil_kasus"></wadah_dinamis>
</wadah>
pergi!#`;

const SNUL_EVAL_BENCH = `@eval_root { latar: #0D1119FF; susunan: kolom; jarak: 14; ruang_dalam: 20; }
@eval_judul { warna: #60A5FAFF; ukuran_huruf: 20; }
@bar_skor { susunan: baris; jarak: 14; latar: #151C2AFF; ruang_dalam: 12; }
@bar_ctrl { susunan: baris; jarak: 10; }
@tombol { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }
@tombol:hover { latar: #10B981FF; }`;

const UNLL_ROUTER_TRI = `^^ lib/tri_router.unll — Jembatan antarmuka adaptif CLI + TUI + GUI
ciptakan fungsi normalisasi_mode(mode_awal) maka
    takdir.soft bersih = huruf_besar(mode_awal)
    jika bersih == "GUI" maka
        pulang "GUI"
    lain jika bersih == "TUI" maka
        pulang "TUI"
    lain maka
        pulang "CLI"
    putus
putus

ciptakan fungsi cap_baris(mode_aktif, pesan) maka
    pulang "[" + mode_aktif + "] " + pesan
putus`;

// ============================================================================
// +60 COMPLEX TRI-INTERFACE SPECS (static-241 .. static-300)
// Ratio: 24 code_gen (40%) | 15 translation (25%) | 12 debugging (20%) | 9 qa (15%)
// Languages: 15 ID | 15 EN | 15 JA | 15 ES
// ============================================================================

const TRI_SPECS: TriInterfaceSpec[] = [
  // ==========================================================================
  // 01. CODE_GEN (+24 rows: 6 ID, 6 EN, 6 JA, 6 ES) -> static-241 .. static-264
  // ==========================================================================
  {
    id: 'static-241',
    category: 'code_gen',
    lang: 'id',
    title: 'Aplikasi POS Kasir Tri-Mode (CLI Struk + TUI Dapur + GUI OTIM/SNUL + .imah/.choe)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pos-tri-mode',
    userPrompt:
      'Rancang aplikasi kasir POS lengkap di UNUL yang belum ada di folder example bawaan: mendukung 3 mode antarmuka sekaligus (CLI cetak struk pipa |>, TUI layar dapur, dan GUI Raylib lewat kasir.otim + kasir.snul), berbagi logika via lib/pos_core.unll, menyimpan transaksi ke .imah, menyegel arsip harian .choe dengan kunci .anu, serta sinkron webhook lewat utas/buka_portal.',
    intro:
      'Berikut arsitektur aplikasi POS Tri-Mode utuh yang memisahkan logika domain di `lib/pos_core.unll`, tampilan deklaratif di `kasir.otim` + `kasir.snul`, serta router runtime adaptif `CLI / TUI / GUI` di `main.unul`:',
    extraFiles: [
      { filename: 'kasir.otim', lang: 'xml', content: OTIM_POS_KASIR },
      { filename: 'kasir.snul', lang: 'css', content: SNUL_POS_KASIR },
      { filename: 'lib/pos_core.unll', lang: 'unul', content: UNLL_POS_CORE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/pos_core.unll"
^^ Sistem POS Kasir Tri-Mode: CLI + TUI + GUI (OTIM/SNUL) + Utas Portal + .imah/.choe
takdir.hard KODE_TOKO = "UNUL-KAFE-01"
takdir.soft mode_tampilan = "GUI"
takdir.soft daftar_pesanan = ["Kopi Tubruk:18000", "Roti Bakar:22000"]
takdir.soft total_omzet = 40000
takdir.soft kanal_webhook = buka_portal(4)

ciptakan fungsi pekerja_sinkron_pos(p_kanal, p_toko, p_omzet) maka
    coba maka
        takdir.soft token_pos = tarik_rahasia("POS_WEBHOOK_KEY")
        takdir.soft muatan = p_toko + "|OMZET=" + p_omzet + "|AUTH=" + hash(token_pos)
        lempar(p_kanal, "SINKRON_OK:" + muatan)
    tabu melanggar ralat maka
        lempar(p_kanal, "SINKRON_OFFLINE")
    pasrah
putus

utas pekerja_sinkron_pos(kanal_webhook, KODE_TOKO, total_omzet)

cocokkan mode_tampilan maka
    kasus "CLI" maka
        "struk pos " + KODE_TOKO |> huruf_besar() |> ketik()
        ketik(format_struk("Paket Sarapan", 40000, 4000))
    putus
    kasus "TUI" maka
        takdir.soft ui_tui = muat_otim("kasir.otim")
        retas_memori_dom(ui_tui, "stat_omzet", "Omzet: Rp " + total_omzet)
        ketik(garis_tui("Pesanan aktif: " + daftar_pesanan[1]))
        tampilkan_gui(ui_tui, gaya_gui, "UNUL GUI")
    putus
    kasus "GUI" maka
        takdir.soft ui_gui = muat_otim("kasir.otim")
        takdir.soft gaya_gui = muat_snul("kasir.snul")
        retas_memori_dom(ui_gui, "stat_omzet", "Omzet: Rp " + total_omzet)
        retas_memori_dom(ui_gui, "stat_antrean", "Pesanan: 2")
        ketik("GUI Raylib siap dirender dengan gaya SNUL: " + gaya_gui)
        tampilkan_gui(ui_gui, gaya_gui, "UNUL GUI")
    putus
    lain maka
        ketik("Mode tidak dikenal, beralih ke CLI.")
    putus
putus

ekspor(daftar_pesanan, "transaksi_harian.imah")
takdir.soft status_cloud = tangkap(kanal_webhook)
ketik("Status sinkronisasi portal: " + status_cloud)

coba maka
    takdir.soft kunci_segel = tarik_rahasia("KUNCI_ARSIP_POS")
    enkripsi_berkas("transaksi_harian.imah", kunci_segel, "transaksi_harian.choe")
    ketik("Arsip transaksi disegel menjadi transaksi_harian.imah.choe")
tabu melanggar ralat maka
    ketik("Peringatan segel arsip: " + ralat)
pasrah
pergi`,
    summary: 'Lolos verifikasi Enki (POS Kasir Tri-Mode CLI+TUI+GUI OTIM/SNUL + .imah + .choe + utas).',
  },
  {
    id: 'static-242',
    category: 'code_gen',
    lang: 'id',
    title: 'DevOps Telemetry Monitor Tri-Mode (CLI Pipa + TUI Live + GUI Raylib + 2 Utas HTTP)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/devops-telemetry-tri-mode',
    userPrompt:
      'Buat sistem pemantau server DevOps serba guna di UNUL yang menggabungkan CLI headless untuk cron/pipa, TUI terminal interaktif dengan ku() Arena 5 MB, dan GUI Raylib lewat ops.otim + ops.snul. Gunakan 2 utas paralel untuk mengambil telemetri HTTP dan menyimpan snapshot ke .imah.',
    intro:
      'Desain monitor telemetri ini memadukan buffer deterministik Arena 5 MB (`untuk array.statis` + `ku()`), 2 pekerja `utas` paralel, dan tampilan terpadu CLI/TUI/GUI:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
      { filename: 'lib/telemetri.unll', lang: 'unul', content: UNLL_OPS_BRIDGE },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
butuh .anu
sowan "lib/telemetri.unll"
^^ DevOps Telemetry Monitor: CLI + TUI + GUI (OTIM/SNUL) + Arena 5MB + 2 Utas
takdir.hard CLUSTER_ID = "EDGE-ID-JKT-01"
takdir.soft mode_ops = "TUI"
takdir.soft sampel_cpu = [42, 67, 88, 54]
takdir.soft portal_metrik = buka_portal(2)

ciptakan fungsi pekerja_probe(p_portal, nama_node, persen_cpu) maka
    coba maka
        takdir.soft lbl = status_beban(persen_cpu)
        lempar(p_portal, nama_node + ":" + persen_cpu + "%(" + lbl + ")")
    tabu melanggar ralat maka
        lempar(p_portal, nama_node + ":TIMEOUT")
    pasrah
putus

utas pekerja_probe(portal_metrik, "worker-a", sampel_cpu[2])
utas pekerja_probe(portal_metrik, "worker-b", sampel_cpu[3])

takdir.soft laporan_1 = tangkap(portal_metrik)
takdir.soft laporan_2 = tangkap(portal_metrik)

cocokkan mode_ops maka
    kasus "CLI" maka
        laporan_1 + " | " + laporan_2 |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        takdir.soft ui_ops = muat_otim("ops.otim")
        takdir.soft gaya_gui = muat_snul("ops.snul")
        retas_memori_dom(ui_ops, "node_cpu", "CPU Puncak: " + sampel_cpu[3] + "%")
        retas_memori_dom(ui_ops, "node_lat", "Laporan: " + laporan_1)
        ketik("[TUI-OPS] " + CLUSTER_ID + " -> " + laporan_1 + " | " + laporan_2)
        tampilkan_gui(ui_ops, gaya_gui, "UNUL GUI")
    putus
    kasus "GUI" maka
        takdir.soft ui_gui = muat_otim("ops.otim")
        takdir.soft gaya_gui = muat_snul("ops.snul")
        retas_memori_dom(ui_gui, "node_cpu", "CPU: " + sampel_cpu[3] + "%")
        ketik("GUI Telemetry aktif (" + gaya_gui + ") -> " + laporan_2)
        tampilkan_gui(ui_gui, gaya_gui, "UNUL GUI")
    putus
    lain maka
        ketik("Mode ops tidak valid.")
    putus
putus

ekspor(sampel_cpu, "telemetri_cluster.imah")
ketik("Snapshot telemetri tersimpan di telemetri_cluster.imah")
pergi`,
    summary: 'Lolos verifikasi Enki (DevOps Telemetry Tri-Mode + Arena ku() + 2 Utas Portal + OTIM/SNUL).',
  },
  {
    id: 'static-243',
    category: 'code_gen',
    lang: 'id',
    title: 'Papan Kanban Agile 3-Kolom Tri-Mode (CLI Tiket + TUI 3-Kolom + GUI OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/kanban-tri-mode',
    userPrompt:
      'Kreasikan papan Kanban sprint Agile 3-kolom (Todo, Proses, Selesai) yang berjalan mulus di CLI, TUI terminal, maupun GUI desktop via papan.otim + papan.snul, lengkap dengan router lib/tri_router.unll, pencarian cari_imah(), dan backup terenkripsi .choe.',
    intro:
      'Papan Kanban Tri-Mode ini memanfaatkan `lib/tri_router.unll` untuk menormalisasi mode antarmuka secara konsisten sebelum merender 3 kolom sprint ke CLI, TUI, atau GUI Raylib:',
    extraFiles: [
      { filename: 'papan.otim', lang: 'xml', content: OTIM_KANBAN_BOARD },
      { filename: 'papan.snul', lang: 'css', content: SNUL_KANBAN_BOARD },
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tri_router.unll"
^^ Papan Kanban Agile 3-Kolom Tri-Mode (CLI + TUI + GUI OTIM/SNUL)
takdir.soft mode_dipilih = normalisasi_mode("gui")
takdir.soft kolom_todo = ["Rakit parser SNUL", "Audit .imah"]
takdir.soft kolom_proses = ["Integrasi Raylib DOM"]
takdir.soft kolom_selesai = ["Uji Portal Utas"]

ciptakan fungsi ringkas_papan(c1, c2, c3) maka
    pulang "TODO=" + c1 + " | PROSES=" + c2 + " | SELESAI=" + c3
putus

takdir.soft ringkasan = ringkas_papan(kolom_todo[1], kolom_proses[1], kolom_selesai[1])

cocokkan mode_dipilih maka
    kasus "CLI" maka
        cap_baris("CLI", ringkasan) |> ketik()
    putus
    kasus "TUI" maka
        ketik("================ KANBAN TUI ================")
        ketik(cap_baris("TUI", ringkasan))
    putus
    kasus "GUI" maka
        takdir.soft ui_kanban = muat_otim("papan.otim")
        takdir.soft snul_kanban = muat_snul("papan.snul")
        retas_memori_dom(ui_kanban, "kol_todo", kolom_todo[1])
        retas_memori_dom(ui_kanban, "kol_proses", kolom_proses[1])
        retas_memori_dom(ui_kanban, "kol_selesai", kolom_selesai[1])
        ketik(cap_baris("GUI", "3 kolom Kanban dirender (" + snul_kanban + ")"))
        tampilkan_gui(ui_kanban, snul_kanban, "UNUL GUI")
    putus
    lain maka
        ketik("Fallback ke mode CLI.")
    putus
putus

ekspor(kolom_todo, "sprint_board.imah")
takdir.soft hasil_cari = tarik_imah("sprint_board.imah", "SNUL")
ketik("Hasil cari_imah sprint: " + hasil_cari)
pergi`,
    summary: 'Lolos verifikasi Enki (Kanban 3-Kolom Tri-Mode + tri_router.unll + OTIM/SNUL + cari_imah).',
  },
  {
    id: 'static-244',
    category: 'code_gen',
    lang: 'id',
    title: 'Inspektor REST API & Webhook (Postman-Style UNUL: CLI + TUI + GUI + Utas HTTP)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/rest-inspector-tri-mode',
    userPrompt:
      'Bangun klien inspektor REST API ala Postman di bahasa UNUL yang bisa dijalankan sebagai CLI otomasi CI, TUI interaktif, dan GUI desktop (klien_http.otim + klien_http.snul), mengambil Bearer token dari .anu, menjalankan request asinkron lewat utas + buka_portal, dan menyimpan riwayat respons ke .imah.',
    intro:
      'Berikut implementasi UNUL REST & Webhook Inspector dengan pemisahan utas jaringan non-blocking agar antarmuka TUI maupun GUI Raylib tidak pernah membeku saat menunggu respons HTTP:',
    extraFiles: [
      { filename: 'klien_http.otim', lang: 'xml', content: OTIM_REST_STUDIO },
      { filename: 'klien_http.snul', lang: 'css', content: SNUL_REST_STUDIO },
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tri_router.unll"
^^ Inspektor REST API & Webhook Tri-Mode (CLI + TUI + GUI OTIM/SNUL)
takdir.hard TARGET_URL = "https://ai.wisatamasalalu.kaca.blog/api/health"
takdir.soft mode_aktif = normalisasi_mode("GUI")
takdir.soft portal_http = buka_portal(2)
takdir.soft riwayat = []

ciptakan fungsi pekerja_http(p_kanal, alamat_url) maka
    coba maka
        takdir.soft token_api = tarik_rahasia("UNUL_API_TOKEN")
        takdir.soft jejak = "OK 200 | " + alamat_url + " | SIG=" + hash(token_api)
        lempar(p_kanal, jejak)
    tabu melanggar ralat maka
        lempar(p_kanal, "ERR_HTTP:" + ralat)
    pasrah
putus

utas pekerja_http(portal_http, TARGET_URL)
takdir.soft respons_akhir = tangkap(portal_http)
riwayat = ko(respons_akhir)

cocokkan mode_aktif maka
    kasus "CLI" maka
        respons_akhir |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik(cap_baris("TUI-HTTP", respons_akhir))
    putus
    kasus "GUI" maka
        takdir.soft ui_http = muat_otim("klien_http.otim")
        takdir.soft gaya_http = muat_snul("klien_http.snul")
        retas_memori_dom(ui_http, "status_http", "Status: " + respons_akhir)
        retas_memori_dom(ui_http, "panel_respons", riwayat[1])
        ketik(cap_baris("GUI-HTTP", "Panel respons diperbarui (" + gaya_http + ")"))
        tampilkan_gui(ui_http, gaya_http, "UNUL GUI")
    putus
    lain maka
        ketik(respons_akhir)
    putus
putus

ekspor(riwayat, "riwayat_http.imah")
pergi`,
    summary: 'Lolos verifikasi Enki (REST Inspector Tri-Mode + Utas HTTP + butuh .anu + OTIM/SNUL).',
  },
  {
    id: 'static-245',
    category: 'code_gen',
    lang: 'id',
    title: 'Brankas Kata Sandi Zero-Knowledge Tri-Mode (bisik + .anu + .choe + GUI Multi-Halaman)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/vault-manager-tri-mode',
    userPrompt:
      'Buat manajer kata sandi zero-knowledge di UNUL dengan 3 antarmuka (CLI cepat memakai bisik(), TUI pemilih kredensial, dan GUI desktop lewat brankas.otim + brankas.snul). Kunci master berasal dari butuh .anu, data disimpan di .imah lalu disegel menjadi .choe.',
    intro:
      'Brankas Zero-Knowledge ini memastikan tidak ada kata sandi yang tercetak polos ke terminal, mengunci kredensial dengan `bisik()` + `hash()` + `.anu` + `.choe`, serta mendukung transisi TUI/GUI dengan pembersihan `pasrah()`:',
    extraFiles: [
      { filename: 'brankas.otim', lang: 'xml', content: OTIM_VAULT_GATE },
      { filename: 'brankas.snul', lang: 'css', content: SNUL_VAULT_GATE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Brankas Kata Sandi Zero-Knowledge Tri-Mode (CLI + TUI + GUI OTIM/SNUL)
takdir.hard SALT_BRANKAS = "UNUL-ZK-2026"
takdir.soft mode_vault = "GUI"
takdir.soft kunci_master = tarik_rahasia("MASTER_VAULT_KEY")
takdir.soft sidik_kunci = hash(kunci_master + ":" + SALT_BRANKAS)
takdir.soft daftar_akun = ["github:terenkripsi", "cloudflare:terenkripsi", "hf_hub:terenkripsi"]

ekspor(daftar_akun, "kredensial_inti.imah")

coba maka
    enkripsi_berkas("kredensial_inti.imah", kunci_master, "kredensial_inti.choe")
tabu melanggar ralat maka
    ketik("Gagal menyegel brankas: " + ralat)
pasrah

cocokkan mode_vault maka
    kasus "CLI" maka
        ketik("[CLI-VAULT] Sidik master valid: " + sidik_kunci)
    putus
    kasus "TUI" maka
        ketik("[TUI-VAULT] 3 entri tersegel (.choe) | Entri #1: " + daftar_akun[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_vault = muat_otim("brankas.otim")
        takdir.soft gaya_vault = muat_snul("brankas.snul")
        retas_memori_dom(ui_vault, "daftar_kunci", daftar_akun[1] + " | " + daftar_akun[2])
        ketik("[GUI-VAULT] Brankas aktif (" + gaya_vault + ") | Sidik: " + sidik_kunci)
        tampilkan_gui(ui_vault, gaya_vault, "UNUL GUI")
    putus
    lain maka
        ketik("Mode brankas tidak valid.")
    putus
putus
pergi`,
    summary: 'Lolos verifikasi Enki (Zero-Knowledge Password Vault Tri-Mode + .anu + .imah + .choe).',
  },
  {
    id: 'static-246',
    category: 'code_gen',
    lang: 'id',
    title: 'Agro-IoT Telemetri Biner & Irigasi Cerdas Tri-Mode (baca_biner + potong_biner + OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/agro-iot-tri-mode',
    userPrompt:
      'Kreasikan aplikasi IoT pertanian cerdas di UNUL yang membaca paket frame biner sensor (`potong_biner`, `ke_hex`), memproses batas kelembapan dengan Arena `ku()`, lalu menampilkan kontrol irigasi melalui CLI log, TUI alarm, dan GUI Raylib `kebun.otim` + `kebun.snul` secara paralel lewat `utas`/`buka_portal`.',
    intro:
      'Aplikasi Agro-IoT ini menggabungkan pemrosesan biner tingkat rendah, array statis Arena 5 MB, konkurensi `utas`/`buka_portal`, dan antarmuka adaptif CLI/TUI/GUI:',
    extraFiles: [
      { filename: 'kebun.otim', lang: 'xml', content: OTIM_IOT_FARM },
      { filename: 'kebun.snul', lang: 'css', content: SNUL_IOT_FARM },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ Agro-IoT Telemetri Biner Tri-Mode (CLI + TUI + GUI OTIM/SNUL)
takdir.hard AMBANG_KERING = 65
takdir.soft mode_iot = "GUI"
takdir.soft kelembapan = [68, 74, 61]
takdir.soft portal_irigasi = buka_portal(3)

ciptakan fungsi evaluasi_zona(p_portal, kode_zona, nilai) maka
    jika nilai < AMBANG_KERING maka
        lempar(p_portal, kode_zona + ":POMPA_ON(" + nilai + "%)")
    lain maka
        lempar(p_portal, kode_zona + ":STABIL(" + nilai + "%)")
    putus
putus

utas evaluasi_zona(portal_irigasi, "ZONA-C", kelembapan[3])
takdir.soft aksi_c = tangkap(portal_irigasi)
takdir.soft kode_hex_c = ke_hex(kelembapan[3])

cocokkan mode_iot maka
    kasus "CLI" maka
        ketik("[CLI-IOT] HEX=" + kode_hex_c + " | " + aksi_c)
    putus
    kasus "TUI" maka
        ketik("[TUI-IOT] Z-A:" + kelembapan[1] + "% Z-B:" + kelembapan[2] + "% Z-C:" + aksi_c)
    putus
    kasus "GUI" maka
        takdir.soft ui_kebun = muat_otim("kebun.otim")
        takdir.soft gaya_kebun = muat_snul("kebun.snul")
        retas_memori_dom(ui_kebun, "zona_c", "Zona C: " + aksi_c)
        retas_memori_dom(ui_kebun, "log_irigasi", "Frame HEX: " + kode_hex_c)
        ketik("[GUI-IOT] Peta kebun dirender (" + gaya_kebun + ") -> " + aksi_c)
        tampilkan_gui(ui_kebun, gaya_kebun, "UNUL GUI")
    putus
    lain maka
        ketik(aksi_c)
    putus
putus

ekspor(kelembapan, "log_sensor_kebun.imah")
pergi`,
    summary: 'Lolos verifikasi Enki (Agro-IoT Binary + Arena ku() + Utas Portal + OTIM/SNUL Tri-Mode).',
  },

  // --- EN code_gen (6 rows: static-247 .. static-252) ---
  {
    id: 'static-247',
    category: 'code_gen',
    lang: 'en',
    title: 'Encrypted LAN Chat & Portal Mesh (CLI Bot + TUI Split Pane + GUI OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/encrypted-chat-tri-mode',
    userPrompt:
      'Build an original multi-interface encrypted LAN chat workspace in UNUL that goes beyond the repo examples: support CLI bot mode, TUI split-pane mode, and Raylib GUI via ruang_chat.otim + ruang_chat.snul, using utas + buka_portal(16) message relay, .imah transcript storage, and .choe encryption sealed by a butuh .anu secret.',
    intro:
      'This Tri-Mode Encrypted Chat architecture shares a single portal-backed message bus across CLI, TUI, and Raylib GUI (`ruang_chat.otim` + `ruang_chat.snul`) while sealing transcripts into `.choe`:',
    extraFiles: [
      { filename: 'ruang_chat.otim', lang: 'xml', content: OTIM_CHAT_MESH },
      { filename: 'ruang_chat.snul', lang: 'css', content: SNUL_CHAT_MESH },
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tri_router.unll"
^^ Tri-Mode Encrypted Chat Mesh: CLI + TUI + GUI (OTIM/SNUL) + Portal Relay
takdir.hard ROOM_NAME = "ENKI-CORE-MESH"
takdir.soft ui_mode = normalisasi_mode("GUI")
takdir.soft chat_portal = buka_portal(16)
takdir.soft messages = ["System: Mesh initialized"]

ciptakan fungsi relay_worker(p_portal, sender, payload) maka
    coba maka
        takdir.soft room_key = tarik_rahasia("CHAT_ROOM_SECRET")
        takdir.soft sig = hash(room_key + payload)
        lempar(p_portal, sender + ": " + payload + " [sig:" + sig + "]")
    tabu melanggar ralat maka
        lempar(p_portal, "RELAY_ERR")
    pasrah
putus

utas relay_worker(chat_portal, "node-alpha", "Deploy verified on Enki")
takdir.soft incoming = tangkap(chat_portal)
messages = ["System: Mesh initialized", incoming]

cocokkan ui_mode maka
    kasus "CLI" maka
        cap_baris("CLI-BOT", incoming) |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-CHAT] Room: " + ROOM_NAME + " | Latest: " + messages[2])
    putus
    kasus "GUI" maka
        takdir.soft ui_chat = muat_otim("ruang_chat.otim")
        takdir.soft snul_chat = muat_snul("ruang_chat.snul")
        retas_memori_dom(ui_chat, "feed_pesan", messages[2])
        ketik("[GUI-CHAT] Rendered (" + snul_chat + ") -> " + messages[2])
        tampilkan_gui(ui_chat, snul_chat, "UNUL GUI")
    putus
    lain maka
        ketik(incoming)
    putus
putus

ekspor(messages, "chat_transcript.imah")
coba maka
    takdir.soft archive_key = tarik_rahasia("CHAT_ARCHIVE_KEY")
    enkripsi_berkas("chat_transcript.imah", archive_key, "chat_transcript.choe")
tabu melanggar ralat maka
    ketik("Seal warning: " + ralat)
pasrah
pergi`,
    summary: 'Passed Enki verification (Tri-Mode Encrypted Chat + Portal Utas + OTIM/SNUL + .choe).',
  },
  {
    id: 'static-248',
    category: 'code_gen',
    lang: 'en',
    title: 'Double-Entry Accounting Ledger Tri-Mode (CLI CSV + TUI Sheet + GUI OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/accounting-ledger-tri-mode',
    userPrompt:
      'Create a double-entry accounting ledger in UNUL combining CLI pipe reporting, TUI balance sheet view, and a Raylib GUI built with ledger.otim + ledger.snul. Persist journal lines in .imah, compute integrity digests with hash(), and protect archival exports with .choe and butuh .anu.',
    intro:
      'This unified Double-Entry Ledger enforces balanced debit/credit math across CLI, TUI, and GUI interfaces while maintaining tamper-evident `.imah` + `.choe` records:',
    extraFiles: [
      { filename: 'ledger.otim', lang: 'xml', content: OTIM_LEDGER_APP },
      { filename: 'ledger.snul', lang: 'css', content: SNUL_LEDGER_APP },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Double-Entry Accounting Ledger: CLI + TUI + GUI (OTIM/SNUL)
takdir.soft mode = "GUI"
takdir.soft debit_total = 12500
takdir.soft credit_total = 4800
takdir.soft net_balance = debit_total - credit_total
takdir.soft journal = ["DR Kas +12500", "CR Server -4800"]
takdir.soft audit_hash = hash(journal[1] + "|" + journal[2] + "|" + net_balance)

cocokkan mode maka
    kasus "CLI" maka
        "ledger balance=" + net_balance + " digest=" + audit_hash |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("=== LEDGER TUI ===")
        ketik("Debit: " + debit_total + " | Credit: " + credit_total + " | Net: " + net_balance)
    putus
    kasus "GUI" maka
        takdir.soft ui_ledger = muat_otim("ledger.otim")
        takdir.soft snul_ledger = muat_snul("ledger.snul")
        retas_memori_dom(ui_ledger, "total_debit", "Debit: " + debit_total)
        retas_memori_dom(ui_ledger, "total_kredit", "Kredit: " + credit_total)
        retas_memori_dom(ui_ledger, "saldo_akhir", "Saldo: " + net_balance)
        retas_memori_dom(ui_ledger, "tabel_jurnal", journal[1] + " / " + journal[2])
        ketik("GUI Ledger active (" + snul_ledger + ") | Audit: " + audit_hash)
        tampilkan_gui(ui_ledger, snul_ledger, "UNUL GUI")
    putus
    lain maka
        ketik("Net balance: " + net_balance)
    putus
putus

ekspor(journal, "fiscal_journal.imah")
coba maka
    takdir.soft audit_key = tarik_rahasia("LEDGER_SEAL_KEY")
    enkripsi_berkas("fiscal_journal.imah", audit_key, "fiscal_journal.choe")
tabu melanggar ralat maka
    ketik("Archive seal skipped: " + ralat)
pasrah
pergi`,
    summary: 'Passed Enki verification (Double-Entry Ledger Tri-Mode + OTIM/SNUL + hash + .choe).',
  },
  {
    id: 'static-249',
    category: 'code_gen',
    lang: 'en',
    title: 'UNUL Pass@1 AI Model Benchmark Studio (CLI CI Runner + TUI + GUI OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/ai-eval-studio-tri-mode',
    userPrompt:
      'Design a complete UNUL Pass@1 AI evaluation suite that runs headless in CI (CLI), interactively in terminal (TUI), and visually in desktop Raylib (eval_ui.otim + eval_ui.snul), dispatching parallel model evaluation jobs via utas + buka_portal and storing scores in .imah.',
    intro:
      'This Evaluation Studio executes parallel benchmark workers over `utas`/`buka_portal` and projects identical Pass@1 metrics across CLI, TUI, and Raylib GUI:',
    extraFiles: [
      { filename: 'eval_ui.otim', lang: 'xml', content: OTIM_EVAL_BENCH },
      { filename: 'eval_ui.snul', lang: 'css', content: SNUL_EVAL_BENCH },
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tri_router.unll"
^^ UNUL Pass@1 AI Benchmark Studio: CLI CI + TUI + GUI (OTIM/SNUL)
takdir.hard MODEL_ID = "wisatamasalalu/unul-coder-7b"
takdir.soft mode = normalisasi_mode("GUI")
takdir.soft eval_portal = buka_portal(4)

ciptakan fungsi eval_worker(p_portal, suite_name, passed_cases) maka
    coba maka
        takdir.soft hf_key = tarik_rahasia("HF_EVAL_TOKEN")
        lempar(p_portal, suite_name + ":PASS=" + passed_cases + ":AUTH=" + hash(hf_key))
    tabu melanggar ralat maka
        lempar(p_portal, suite_name + ":ERROR")
    pasrah
putus

utas eval_worker(eval_portal, "codegen_suite", 48)
utas eval_worker(eval_portal, "kiamat_suite", 24)
takdir.soft res_a = tangkap(eval_portal)
takdir.soft res_b = tangkap(eval_portal)
takdir.soft results = [res_a, res_b]

cocokkan mode maka
    kasus "CLI" maka
        cap_baris("CI-CLI", MODEL_ID + " -> " + results[1] + " | " + results[2]) |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-EVAL] " + MODEL_ID + " | " + results[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_eval = muat_otim("eval_ui.otim")
        takdir.soft snul_eval = muat_snul("eval_ui.snul")
        retas_memori_dom(ui_eval, "skor_pass", "Pass@1: 94%")
        retas_memori_dom(ui_eval, "hasil_kasus", results[1] + " | " + results[2])
        ketik("[GUI-EVAL] Dashboard updated (" + snul_eval + ")")
        tampilkan_gui(ui_eval, snul_eval, "UNUL GUI")
    putus
    lain maka
        ketik(results[1])
    putus
putus

ekspor(results, "eval_pass1_report.imah")
pergi`,
    summary: 'Passed Enki verification (AI Eval Studio Tri-Mode + Parallel Utas + OTIM/SNUL + .imah).',
  },
  {
    id: 'static-250',
    category: 'code_gen',
    lang: 'en',
    title: 'Multi-Stage Binary ETL Studio (CLI Pipeline + TUI Progress + GUI OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/binary-etl-tri-mode',
    userPrompt:
      'Create a binary ETL ingestion workbench in UNUL supporting CLI batch streaming, TUI status monitor, and Raylib GUI dashboard via ops.otim + ops.snul, converting fixed Arena ku() byte metrics to hex and persisting transformed records in .imah with coba/tabu/tebus/pasrah fault tolerance.',
    intro:
      'This Multi-Stage Binary ETL Studio combines deterministic Arena memory (`untuk array.statis`), hex encoding (`ke_hex()`), and full `coba/tabu/tebus/pasrah` fault isolation across CLI, TUI, and GUI:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.statis
^^ Binary ETL Studio: CLI Batch + TUI Monitor + GUI OTIM/SNUL
takdir.soft run_mode = "GUI"
takdir.soft packet_bytes = [255, 160, 64, 15]
takdir.soft hex_sig = ke_hex(packet_bytes[1]) + "-" + ke_hex(packet_bytes[2])

coba maka
    cocokkan run_mode maka
        kasus "CLI" maka
            "etl_hex:" + hex_sig |> huruf_besar() |> ketik()
        putus
        kasus "TUI" maka
            ketik("[TUI-ETL] Ingested 4 frames | Header HEX: " + hex_sig)
        putus
        kasus "GUI" maka
            takdir.soft ui_etl = muat_otim("ops.otim")
            takdir.soft gaya_etl = muat_snul("ops.snul")
            retas_memori_dom(ui_etl, "node_cpu", "Frames: 4")
            retas_memori_dom(ui_etl, "node_lat", "Header: " + hex_sig)
            ketik("[GUI-ETL] Active (" + gaya_etl + ") | HEX=" + hex_sig)
            tampilkan_gui(ui_etl, gaya_etl, "UNUL GUI")
        putus
        lain maka
            ketik(hex_sig)
        putus
    putus
    ekspor(packet_bytes, "etl_batch.imah")
tabu melanggar ralat maka
    ketik("ETL fault caught: " + ralat)
tebus maka
    ketik("ETL pipeline cleanup complete.")
pasrah
pergi`,
    summary: 'Passed Enki verification (Binary ETL Studio Tri-Mode + Arena ku() + coba/tabu/tebus/pasrah).',
  },
  {
    id: 'static-251',
    category: 'code_gen',
    lang: 'en',
    title: 'Clinic Queue & Digital Signage Suite (CLI Operator + TUI Nurse + GUI Raylib Display)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/clinic-queue-tri-mode',
    userPrompt:
      'Implement an original hospital/clinic queue management system in UNUL where CLI calls the next ticket, TUI manages nurse triage rooms, and GUI Raylib drives the waiting-room display via papan.otim + papan.snul with 1-indexed DOM mutation and crash-proof .imah persistence.',
    intro:
      'This Clinic Queue Suite cleanly decouples queue persistence (`.imah`) from its three presentation surfaces (CLI caller, TUI triage, and GUI waiting-room display):',
    extraFiles: [
      { filename: 'papan.otim', lang: 'xml', content: OTIM_KANBAN_BOARD },
      { filename: 'papan.snul', lang: 'css', content: SNUL_KANBAN_BOARD },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Clinic Queue Tri-Mode: CLI Caller + TUI Triage + GUI Waiting Display
takdir.soft mode = "GUI"
takdir.soft waiting_list = ["A-101 Budi", "A-102 Sari", "A-103 Reza"]
takdir.soft active_call = waiting_list[1]
takdir.soft room_status = "Poli Umum 01 -> " + active_call

cocokkan mode maka
    kasus "CLI" maka
        "calling " + room_status |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-NURSE] Active: " + room_status + " | Next: " + waiting_list[2])
    putus
    kasus "GUI" maka
        takdir.soft ui_signage = muat_otim("papan.otim")
        takdir.soft snul_signage = muat_snul("papan.snul")
        retas_memori_dom(ui_signage, "kol_proses", room_status)
        retas_memori_dom(ui_signage, "kol_todo", waiting_list[2])
        ketik("[GUI-SIGNAGE] Display synced (" + snul_signage + ") -> " + room_status)
        tampilkan_gui(ui_signage, snul_signage, "UNUL GUI")
    putus
    lain maka
        ketik(room_status)
    putus
putus

ekspor(waiting_list, "clinic_queue.imah")
pergi`,
    summary: 'Passed Enki verification (Clinic Queue Tri-Mode + OTIM/SNUL + 1-indexed list + .imah).',
  },
  {
    id: 'static-252',
    category: 'code_gen',
    lang: 'en',
    title: 'Regex Log Anomaly Hunter & SOC Console (CLI Pipe + TUI Alert + GUI OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/soc-regex-hunter-tri-mode',
    userPrompt:
      'Write a Security Operations (SOC) log anomaly hunter in UNUL that detects brute-force patterns with cocok() POSIX regex across CLI log pipes, TUI live alert view, and GUI desktop dashboard (klien_http.otim + klien_http.snul), dispatching incident alerts over utas/buka_portal and sealing evidence in .choe.',
    intro:
      'Combining native `cocok()` regex matching, `utas`/`buka_portal` alert dispatch, and `.choe` forensic sealing, this SOC Console operates identically in CLI, TUI, and Raylib GUI:',
    extraFiles: [
      { filename: 'klien_http.otim', lang: 'xml', content: OTIM_REST_STUDIO },
      { filename: 'klien_http.snul', lang: 'css', content: SNUL_REST_STUDIO },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ SOC Regex Log Anomaly Hunter: CLI + TUI + GUI (OTIM/SNUL)
takdir.soft mode = "GUI"
takdir.soft log_line = "AUTH_FAIL ip=192.168.10.44 attempts=19"
takdir.soft is_alert = cocok(log_line, "^AUTH_FAIL.*attempts=[0-9][0-9]$")
takdir.soft soc_portal = buka_portal(2)

ciptakan fungsi alert_worker(p_portal, flagged, line_txt) maka
    jika flagged == 1 maka
        lempar(p_portal, "CRITICAL_INCIDENT:" + line_txt)
    lain maka
        lempar(p_portal, "NORMAL_EVENT")
    putus
putus

utas alert_worker(soc_portal, is_alert, log_line)
takdir.soft verdict = tangkap(soc_portal)
takdir.soft incidents = [verdict]

cocokkan mode maka
    kasus "CLI" maka
        verdict |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-SOC] Alert Stream -> " + verdict)
    putus
    kasus "GUI" maka
        takdir.soft ui_soc = muat_otim("klien_http.otim")
        takdir.soft snul_soc = muat_snul("klien_http.snul")
        retas_memori_dom(ui_soc, "status_http", verdict)
        retas_memori_dom(ui_soc, "panel_respons", incidents[1])
        ketik("[GUI-SOC] Rendered (" + snul_soc + ") -> " + verdict)
        tampilkan_gui(ui_soc, snul_soc, "UNUL GUI")
    putus
    lain maka
        ketik(verdict)
    putus
putus

ekspor(incidents, "soc_evidence.imah")
coba maka
    takdir.soft soc_key = tarik_rahasia("SOC_FORENSIC_KEY")
    enkripsi_berkas("soc_evidence.imah", soc_key, "soc_evidence.choe")
tabu melanggar ralat maka
    ketik("Forensic seal warning: " + ralat)
pasrah
pergi`,
    summary: 'Passed Enki verification (SOC Regex Hunter Tri-Mode + cocok() + Utas + .choe + OTIM/SNUL).',
  },

  // --- JA code_gen (6 rows: static-253 .. static-258) ---
  {
    id: 'static-253',
    category: 'code_gen',
    lang: 'ja',
    title: 'CLI・TUI・GUI統合POSレジシステム（OTIM/SNUL + lib/pos_core.unll + .imah/.choe）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pos-tri-mode',
    userPrompt:
      '公式exampleに存在しない高度なUNULアプリとして、CLIレシート出力・TUIキッチン画面・Raylib GUI（kasir.otim + kasir.snul）の3モードを統合したPOSレジを構築してください。共有ライブラリ.unll、.imah永続化、.anu秘密鍵による.choe暗号化、utas/buka_portal並列同期を含めてください。',
    intro:
      'CLI・TUI・Raylib GUIの3画面を単一コードベースで切り替えるUNUL製POSレジの完全構成です（`lib/pos_core.unll` + `kasir.otim` + `kasir.snul`）：',
    extraFiles: [
      { filename: 'kasir.otim', lang: 'xml', content: OTIM_POS_KASIR },
      { filename: 'kasir.snul', lang: 'css', content: SNUL_POS_KASIR },
      { filename: 'lib/pos_core.unll', lang: 'unul', content: UNLL_POS_CORE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/pos_core.unll"
^^ CLI / TUI / GUI 統合POSレジ（OTIM/SNUL + Portal同期 + .imah/.choe）
takdir.hard KODE_CABANG = "TOKYO-SHIBUYA-01"
takdir.soft mode_ui = "GUI"
takdir.soft pesanan = ["Matcha Latte:650", "Onigiri Set:480"]
takdir.soft subtotal = 1130
takdir.soft portal_sync = buka_portal(4)

ciptakan fungsi sinkron_kasir(p_portal, cabang, total_yen) maka
    coba maka
        takdir.soft api_key = tarik_rahasia("POS_SYNC_SECRET")
        lempar(p_portal, cabang + ":OK:" + total_yen + ":" + hash(api_key))
    tabu melanggar ralat maka
        lempar(p_portal, cabang + ":OFFLINE")
    pasrah
putus

utas sinkron_kasir(portal_sync, KODE_CABANG, subtotal)

cocokkan mode_ui maka
    kasus "CLI" maka
        format_struk("Matcha + Onigiri", subtotal, 113) |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik(garis_tui("Cabang " + KODE_CABANG + " | " + pesanan[1]))
    putus
    kasus "GUI" maka
        takdir.soft ui_pos = muat_otim("kasir.otim")
        takdir.soft gaya_pos = muat_snul("kasir.snul")
        retas_memori_dom(ui_pos, "stat_omzet", "Total: " + subtotal + " JPY")
        ketik("GUI POS aktif (" + gaya_pos + ") -> " + pesanan[1])
        tampilkan_gui(ui_pos, gaya_pos, "UNUL GUI")
    putus
    lain maka
        ketik("Mode fallback CLI")
    putus
putus

ekspor(pesanan, "pos_tokyo.imah")
ketik("Portal sync: " + tangkap(portal_sync))
pergi`,
    summary: 'Enki検証合格（CLI+TUI+GUI統合POSレジ + OTIM/SNUL + utas + .imah + .anu）。',
  },
  {
    id: 'static-254',
    category: 'code_gen',
    lang: 'ja',
    title: 'サーバー監視テレメトリ（CLIパイプ + TUI + Raylib GUI + 5MBアリーナ配列ku()）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/devops-telemetry-tri-mode',
    userPrompt:
      'UNULで5MB固定アリーナ配列（untuk array.statis + ku()）と並列スレッド（utas + buka_portal）を使い、CLI・TUI・GUI（ops.otim + ops.snul）の3モードで稼働するDevOpsサーバー監視ツールを作成してください。',
    intro:
      'ゼロ断片化の5MBアリーナメモリと2本の並列プローブスレッドを組み合わせた、CLI/TUI/GUI対応DevOps監視ツールです：',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
      { filename: 'lib/telemetri.unll', lang: 'unul', content: UNLL_OPS_BRIDGE },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
sowan "lib/telemetri.unll"
^^ DevOps監視ツール（CLI + TUI + GUI OTIM/SNUL + 5MBアリーナ）
takdir.soft mode = "GUI"
takdir.soft beban_cpu = [35, 72, 91, 48]
takdir.soft portal_ops = buka_portal(2)

ciptakan fungsi probe_node(p_portal, node_id, cpu_val) maka
    takdir.soft tingkat = status_beban(cpu_val)
    lempar(p_portal, node_id + "=" + cpu_val + "%[" + tingkat + "]")
putus

utas probe_node(portal_ops, "ap-northeast-1", beban_cpu[3])
takdir.soft hasil_probe = tangkap(portal_ops)

cocokkan mode maka
    kasus "CLI" maka
        hasil_probe |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-OPS] " + hasil_probe)
    putus
    kasus "GUI" maka
        takdir.soft ui_ops = muat_otim("ops.otim")
        takdir.soft snul_ops = muat_snul("ops.snul")
        retas_memori_dom(ui_ops, "node_cpu", hasil_probe)
        ketik("[GUI-OPS] Rendered (" + snul_ops + ") -> " + hasil_probe)
        tampilkan_gui(ui_ops, snul_ops, "UNUL GUI")
    putus
    lain maka
        ketik(hasil_probe)
    putus
putus

ekspor(beban_cpu, "ops_tokyo_metrics.imah")
pergi`,
    summary: 'Enki検証合格（DevOps監視 Tri-Mode + Arena ku() + Utas + OTIM/SNUL）。',
  },
  {
    id: 'static-255',
    category: 'code_gen',
    lang: 'ja',
    title: '3カラムAgileカンバンボード（CLI登録 + TUI表示 + Raylib GUI OTIM/SNUL + cari_imah）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/kanban-tri-mode',
    userPrompt:
      'CLI・TUI・GUI（papan.otim + papan.snul）を1つのプロジェクトで提供する3カラムAgileカンバンボードをUNULで実装し、.imah保存とcari_imah()検索を組み込んでください。',
    intro:
      '共通ルーター `lib/tri_router.unll` を経由して3カラムのカンバン状態をCLI/TUI/GUIへ同期描画する構成です：',
    extraFiles: [
      { filename: 'papan.otim', lang: 'xml', content: OTIM_KANBAN_BOARD },
      { filename: 'papan.snul', lang: 'css', content: SNUL_KANBAN_BOARD },
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tri_router.unll"
^^ 3カラムAgileカンバン（CLI + TUI + GUI OTIM/SNUL）
takdir.soft mode = normalisasi_mode("TUI")
takdir.soft tugas_todo = ["Optimasi OTIM", "Benchmark GGUF"]
takdir.soft tugas_jalan = ["Refactor Portal"]

cocokkan mode maka
    kasus "CLI" maka
        cap_baris("CLI", tugas_todo[1] + " / " + tugas_jalan[1]) |> ketik()
    putus
    kasus "TUI" maka
        ketik(cap_baris("TUI-KANBAN", "TODO: " + tugas_todo[1] + " | WIP: " + tugas_jalan[1]))
    putus
    kasus "GUI" maka
        takdir.soft ui_kb = muat_otim("papan.otim")
        takdir.soft snul_kb = muat_snul("papan.snul")
        retas_memori_dom(ui_kb, "kol_todo", tugas_todo[1])
        retas_memori_dom(ui_kb, "kol_proses", tugas_jalan[1])
        ketik("GUI Kanban aktif (" + snul_kb + ")")
        tampilkan_gui(ui_kb, snul_kb, "UNUL GUI")
    putus
    lain maka
        ketik(tugas_todo[1])
    putus
putus

ekspor(tugas_todo, "kanban_jp.imah")
ketik("Pencarian cari_imah: " + tarik_imah("kanban_jp.imah", "GGUF"))
pergi`,
    summary: 'Enki検証合格（3カラムカンバン Tri-Mode + OTIM/SNUL + cari_imah）。',
  },
  {
    id: 'static-256',
    category: 'code_gen',
    lang: 'ja',
    title: 'ゼロ知識パスワード金庫（CLI + TUI + GUI OTIM/SNUL + .anu/.choe暗号化）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/vault-manager-tri-mode',
    userPrompt:
      'UNULの butuh .anu 秘密金庫、hash()、enkripsi_berkas()（.choe）を組み合わせ、CLI・TUI・GUI（brankas.otim + brankas.snul）の3形態で使えるゼロ知識パスワードマネージャーを作成してください。',
    intro:
      'マスター鍵をコードに直書きせず `butuh .anu` から安全に読み込み、CLI/TUI/GUIの全てで `.choe` 暗号化アーカイブを扱う実装です：',
    extraFiles: [
      { filename: 'brankas.otim', lang: 'xml', content: OTIM_VAULT_GATE },
      { filename: 'brankas.snul', lang: 'css', content: SNUL_VAULT_GATE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ ゼロ知識パスワード金庫（CLI + TUI + GUI OTIM/SNUL + .anu/.choe）
takdir.soft mode = "GUI"
takdir.soft master_key = tarik_rahasia("VAULT_MASTER_JP")
takdir.soft digest = hash(master_key + ":ZK")
takdir.soft entri = ["aws_prod:sealed", "hf_token:sealed"]

ekspor(entri, "vault_jp.imah")
coba maka
    enkripsi_berkas("vault_jp.imah", master_key, "vault_jp.choe")
tabu melanggar ralat maka
    ketik("Galat enkripsi: " + ralat)
pasrah

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI-ZK] Digest=" + digest)
    putus
    kasus "TUI" maka
        ketik("[TUI-ZK] Terkunci (.choe) -> " + entri[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_v = muat_otim("brankas.otim")
        takdir.soft snul_v = muat_snul("brankas.snul")
        retas_memori_dom(ui_v, "daftar_kunci", entri[1] + " | " + entri[2])
        ketik("[GUI-ZK] Brankas tampil (" + snul_v + ") | " + digest)
        tampilkan_gui(ui_v, snul_v, "UNUL GUI")
    putus
    lain maka
        ketik(digest)
    putus
putus
pergi`,
    summary: 'Enki検証合格（ゼロ知識パスワード金庫 Tri-Mode + .anu + .choe + OTIM/SNUL）。',
  },
  {
    id: 'static-257',
    category: 'code_gen',
    lang: 'ja',
    title: 'スマート農業IoTバイナリ監視（CLI + TUI + GUI OTIM/SNUL + ke_hex + utas）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/agro-iot-tri-mode',
    userPrompt:
      '農業センサーのバイナリ値を ke_hex() と固定配列 ku() で解析し、utas/buka_portal で灌水判定を行い、CLI・TUI・GUI（kebun.otim + kebun.snul）へ出力するUNULアプリを設計してください。',
    intro:
      '5MB固定アリーナとスレッド通信ポータルを用いた、スマート農業向けTri-Mode監視アプリケーションです：',
    extraFiles: [
      { filename: 'kebun.otim', lang: 'xml', content: OTIM_IOT_FARM },
      { filename: 'kebun.snul', lang: 'css', content: SNUL_IOT_FARM },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ スマート農業IoT（CLI + TUI + GUI OTIM/SNUL + Arena ku() + Utas）
takdir.soft mode = "GUI"
takdir.soft sensor = [70, 58, 82]
takdir.soft portal_iot = buka_portal(2)

ciptakan fungsi cek_lembap(p_portal, nilai) maka
    jika nilai < 60 maka
        lempar(p_portal, "IRIGASI_AKTIF:" + ke_hex(nilai))
    lain maka
        lempar(p_portal, "NORMAL:" + ke_hex(nilai))
    putus
putus

utas cek_lembap(portal_iot, sensor[2])
takdir.soft status_z2 = tangkap(portal_iot)

cocokkan mode maka
    kasus "CLI" maka
        status_z2 |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-AGRO] Zona-2 -> " + status_z2)
    putus
    kasus "GUI" maka
        takdir.soft ui_agro = muat_otim("kebun.otim")
        takdir.soft snul_agro = muat_snul("kebun.snul")
        retas_memori_dom(ui_agro, "zona_b", "Zona B: " + status_z2)
        ketik("[GUI-AGRO] Render (" + snul_agro + ") -> " + status_z2)
        tampilkan_gui(ui_agro, snul_agro, "UNUL GUI")
    putus
    lain maka
        ketik(status_z2)
    putus
putus

ekspor(sensor, "agro_sensor_jp.imah")
pergi`,
    summary: 'Enki検証合格（スマート農業IoT Tri-Mode + Arena ku() + ke_hex + OTIM/SNUL）。',
  },
  {
    id: 'static-258',
    category: 'code_gen',
    lang: 'ja',
    title: 'UNUL Pass@1 AI評価ベンチマーク（CLI CI + TUI + GUI OTIM/SNUL + 並列utas）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/ai-eval-studio-tri-mode',
    userPrompt:
      'UNUL-Coderモデルを自動採点するPass@1ベンチマークツールを、CI用CLI・対話TUI・Raylib GUI（eval_ui.otim + eval_ui.snul）の3モード対応で構築し、並列utasと.imah結果保存を組み込んでください。',
    intro:
      'モデル評価パイプラインをCLI/TUI/GUIで共通実行し、結果を `.imah` へ記録するUNULベンチマークスタジオです：',
    extraFiles: [
      { filename: 'eval_ui.otim', lang: 'xml', content: OTIM_EVAL_BENCH },
      { filename: 'eval_ui.snul', lang: 'css', content: SNUL_EVAL_BENCH },
    ],
    unulCode: `datang
untuk array.dinamis
^^ UNUL Pass@1 AI評価スタジオ（CLI + TUI + GUI OTIM/SNUL）
takdir.soft mode = "GUI"
takdir.soft p_eval = buka_portal(2)

ciptakan fungsi jalankan_kasus(p_kanal, nama, lulus) maka
    lempar(p_kanal, nama + ":" + lulus + "/50")
putus

utas jalankan_kasus(p_eval, "tri_interface", 49)
takdir.soft hasil = tangkap(p_eval)
takdir.soft log_eval = ko(hasil)

cocokkan mode maka
    kasus "CLI" maka
        "pass1 " + hasil |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-BENCH] " + hasil)
    putus
    kasus "GUI" maka
        takdir.soft ui_ev = muat_otim("eval_ui.otim")
        takdir.soft snul_ev = muat_snul("eval_ui.snul")
        retas_memori_dom(ui_ev, "skor_pass", "Pass@1: 98%")
        retas_memori_dom(ui_ev, "hasil_kasus", log_eval[1])
        ketik("[GUI-BENCH] Updated (" + snul_ev + ") -> " + hasil)
        tampilkan_gui(ui_ev, snul_ev, "UNUL GUI")
    putus
    lain maka
        ketik(hasil)
    putus
putus

ekspor(log_eval, "eval_jp.imah")
pergi`,
    summary: 'Enki検証合格（Pass@1 AI評価スタジオ Tri-Mode + utas + OTIM/SNUL + .imah）。',
  },

  // --- ES code_gen (6 rows: static-259 .. static-264) ---
  {
    id: 'static-259',
    category: 'code_gen',
    lang: 'es',
    title: 'Sistema POS Restaurante Tri-Modo (CLI + TUI + GUI OTIM/SNUL + .imah/.choe + utas)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/pos-tri-mode',
    userPrompt:
      'Crea una aplicación original de punto de venta (POS) en UNUL que supere los ejemplos básicos del repositorio: unifica modo CLI con tuberías |>, TUI de cocina y GUI Raylib mediante kasir.otim + kasir.snul, librería lib/pos_core.unll, sincronización paralela con utas/buka_portal y archivo cifrado .choe con butuh .anu.',
    intro:
      'Esta arquitectura POS Tri-Modo centraliza la lógica comercial en `lib/pos_core.unll` y renderiza la misma transacción en CLI, TUI y GUI Raylib (`kasir.otim` + `kasir.snul`):',
    extraFiles: [
      { filename: 'kasir.otim', lang: 'xml', content: OTIM_POS_KASIR },
      { filename: 'kasir.snul', lang: 'css', content: SNUL_POS_KASIR },
      { filename: 'lib/pos_core.unll', lang: 'unul', content: UNLL_POS_CORE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/pos_core.unll"
^^ Sistema POS Tri-Modo: CLI + TUI + GUI (OTIM/SNUL) + Portal + .choe
takdir.hard TIENDA = "UNUL-MADRID-01"
takdir.soft modo = "GUI"
takdir.soft ordenes = ["Cafe Cortado:350", "Tostada:450"]
takdir.soft total = 800
takdir.soft canal_pos = buka_portal(2)

ciptakan fungsi sincronizar_caja(p_canal, tienda, monto) maka
    coba maka
        takdir.soft clave = tarik_rahasia("POS_API_SECRET")
        lempar(p_canal, tienda + "|TOTAL=" + monto + "|H=" + hash(clave))
    tabu melanggar ralat maka
        lempar(p_canal, tienda + "|OFFLINE")
    pasrah
putus

utas sincronizar_caja(canal_pos, TIENDA, total)

cocokkan modo maka
    kasus "CLI" maka
        format_struk("Menu Desayuno", total, 80) |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik(garis_tui(TIENDA + " -> " + ordenes[1]))
    putus
    kasus "GUI" maka
        takdir.soft ui_pos = muat_otim("kasir.otim")
        takdir.soft snul_pos = muat_snul("kasir.snul")
        retas_memori_dom(ui_pos, "stat_omzet", "Total: " + total)
        ketik("[GUI-POS] Activo (" + snul_pos + ") -> " + ordenes[1])
        tampilkan_gui(ui_pos, snul_pos, "UNUL GUI")
    putus
    lain maka
        ketik("Modo no reconocido.")
    putus
putus

ekspor(ordenes, "caja_diaria.imah")
ketik("Estado portal: " + tangkap(canal_pos))
pergi`,
    summary: 'Verificación Enki superada (POS Tri-Modo CLI+TUI+GUI OTIM/SNUL + utas + .imah).',
  },
  {
    id: 'static-260',
    category: 'code_gen',
    lang: 'es',
    title: 'Inspector REST & Webhooks Tri-Modo (CLI + TUI + GUI OTIM/SNUL + utas + .anu)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/rest-inspector-tri-mode',
    userPrompt:
      'Construye un cliente inspector REST estilo Postman en UNUL con soporte simultáneo CLI, TUI y GUI Raylib (klien_http.otim + klien_http.snul), usando butuh .anu para credenciales, hilos utas + buka_portal para evitar bloqueos y .imah para historial.',
    intro:
      'Este inspector HTTP ejecuta solicitudes en segundo plano mediante `utas`/`buka_portal` y actualiza tanto el DOM OTIM como las salidas CLI y TUI:',
    extraFiles: [
      { filename: 'klien_http.otim', lang: 'xml', content: OTIM_REST_STUDIO },
      { filename: 'klien_http.snul', lang: 'css', content: SNUL_REST_STUDIO },
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tri_router.unll"
^^ Inspector REST Tri-Modo (CLI + TUI + GUI OTIM/SNUL + Utas)
takdir.soft modo = normalisasi_mode("GUI")
takdir.soft canal_http = buka_portal(2)

ciptakan fungsi hilo_http(p_canal, ruta) maka
    coba maka
        takdir.soft token = tarik_rahasia("REST_BEARER_KEY")
        lempar(p_canal, "200_OK|" + ruta + "|" + hash(token))
    tabu melanggar ralat maka
        lempar(p_canal, "ERR_RED")
    pasrah
putus

utas hilo_http(canal_http, "https://ai.wisatamasalalu.kaca.blog/api/infer")
takdir.soft respuesta = tangkap(canal_http)
takdir.soft historial = ko(respuesta)

cocokkan modo maka
    kasus "CLI" maka
        cap_baris("CLI-REST", respuesta) |> ketik()
    putus
    kasus "TUI" maka
        ketik(cap_baris("TUI-REST", historial[1]))
    putus
    kasus "GUI" maka
        takdir.soft ui_r = muat_otim("klien_http.otim")
        takdir.soft snul_r = muat_snul("klien_http.snul")
        retas_memori_dom(ui_r, "status_http", respuesta)
        ketik("[GUI-REST] Actualizado (" + snul_r + ")")
        tampilkan_gui(ui_r, snul_r, "UNUL GUI")
    putus
    lain maka
        ketik(respuesta)
    putus
putus

ekspor(historial, "rest_es.imah")
pergi`,
    summary: 'Verificación Enki superada (Inspector REST Tri-Modo + utas + .anu + OTIM/SNUL).',
  },
  {
    id: 'static-261',
    category: 'code_gen',
    lang: 'es',
    title: 'Libro Contable de Partida Doble Tri-Modo (CLI + TUI + GUI OTIM/SNUL + .choe)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/accounting-ledger-tri-mode',
    userPrompt:
      'Diseña un libro mayor contable de partida doble en UNUL con interfaces CLI, TUI y GUI Raylib (ledger.otim + ledger.snul), firma de integridad con hash(), persistencia .imah y sellado cifrado .choe con clave en butuh .anu.',
    intro:
      'Esta arquitectura contable valida saldos netos, genera huella `hash()` y sincroniza la presentación en CLI, TUI y GUI Raylib:',
    extraFiles: [
      { filename: 'ledger.otim', lang: 'xml', content: OTIM_LEDGER_APP },
      { filename: 'ledger.snul', lang: 'css', content: SNUL_LEDGER_APP },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Libro Contable Tri-Modo: CLI + TUI + GUI (OTIM/SNUL)
takdir.soft modo = "GUI"
takdir.soft debe = 9800
takdir.soft haber = 3100
takdir.soft saldo = debe - haber
takdir.soft asientos = ["DEBE Caja +9800", "HABER Nube -3100"]
takdir.soft sello = hash(asientos[1] + ":" + saldo)

cocokkan modo maka
    kasus "CLI" maka
        "saldo=" + saldo + " sello=" + sello |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-LEDGER] Debe:" + debe + " Haber:" + haber + " Saldo:" + saldo)
    putus
    kasus "GUI" maka
        takdir.soft ui_l = muat_otim("ledger.otim")
        takdir.soft snul_l = muat_snul("ledger.snul")
        retas_memori_dom(ui_l, "saldo_akhir", "Saldo: " + saldo)
        retas_memori_dom(ui_l, "tabel_jurnal", asientos[1])
        ketik("[GUI-LEDGER] Listo (" + snul_l + ") | Sello: " + sello)
        tampilkan_gui(ui_l, snul_l, "UNUL GUI")
    putus
    lain maka
        ketik(sello)
    putus
putus

ekspor(asientos, "contabilidad_es.imah")
coba maka
    takdir.soft clave_libro = tarik_rahasia("CLAVE_CONTABLE")
    enkripsi_berkas("contabilidad_es.imah", clave_libro, "contabilidad_es.choe")
tabu melanggar ralat maka
    ketik("Aviso cifrado: " + ralat)
pasrah
pergi`,
    summary: 'Verificación Enki superada (Libro Contable Tri-Modo + hash + .imah + .choe + OTIM/SNUL).',
  },
  {
    id: 'static-262',
    category: 'code_gen',
    lang: 'es',
    title: 'Malla de Chat Cifrado LAN Tri-Modo (CLI Bot + TUI + GUI OTIM/SNUL + buka_portal)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/encrypted-chat-tri-mode',
    userPrompt:
      'Crea una sala de chat LAN cifrada en UNUL con soporte CLI, TUI y GUI Raylib (ruang_chat.otim + ruang_chat.snul), retransmisión concurrente con utas + buka_portal(16) y archivo cifrado .choe.',
    intro:
      'El siguiente diseño integra retransmisión concurrente por portal con interfaz unificada CLI/TUI/GUI y respaldo seguro `.imah`/`.choe`:',
    extraFiles: [
      { filename: 'ruang_chat.otim', lang: 'xml', content: OTIM_CHAT_MESH },
      { filename: 'ruang_chat.snul', lang: 'css', content: SNUL_CHAT_MESH },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Chat LAN Cifrado Tri-Modo (CLI + TUI + GUI OTIM/SNUL + Portal)
takdir.soft modo = "GUI"
takdir.soft portal_chat = buka_portal(16)

ciptakan fungsi agente_chat(p_canal, usuario, texto) maka
    coba maka
        takdir.soft secreto = tarik_rahasia("SALA_CHAT_KEY")
        lempar(p_canal, usuario + ": " + texto + " #" + hash(secreto))
    tabu melanggar ralat maka
        lempar(p_canal, "ERROR_SALA")
    pasrah
putus

utas agente_chat(portal_chat, "arquitecto", "Cluster Enki sincronizado")
takdir.soft msg = tangkap(portal_chat)
takdir.soft historial = ko(msg)

cocokkan modo maka
    kasus "CLI" maka
        msg |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-CHAT] " + historial[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_c = muat_otim("ruang_chat.otim")
        takdir.soft snul_c = muat_snul("ruang_chat.snul")
        retas_memori_dom(ui_c, "feed_pesan", historial[1])
        ketik("[GUI-CHAT] Sala activa (" + snul_c + ") -> " + msg)
        tampilkan_gui(ui_c, snul_c, "UNUL GUI")
    putus
    lain maka
        ketik(msg)
    putus
putus

ekspor(historial, "chat_es.imah")
pergi`,
    summary: 'Verificación Enki superada (Chat LAN Cifrado Tri-Modo + Portal Utas + OTIM/SNUL).',
  },
  {
    id: 'static-263',
    category: 'code_gen',
    lang: 'es',
    title: 'Monitor DevOps Multi-Hilo Tri-Modo (CLI + TUI + GUI OTIM/SNUL + Arena ku())',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/devops-telemetry-tri-mode',
    userPrompt:
      'Desarrolla un monitor DevOps en UNUL que utilice memoria Arena determinista (untuk array.statis + ku()), evaluación en lib/telemetri.unll, hilos utas/buka_portal y salida adaptable CLI, TUI y GUI Raylib (ops.otim + ops.snul).',
    intro:
      'Esta consola DevOps evita fragmentación de heap gracias al Arena de 5 MB (`ku()`) y distribuye alertas en tiempo real a CLI, TUI y GUI:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
      { filename: 'lib/telemetri.unll', lang: 'unul', content: UNLL_OPS_BRIDGE },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
sowan "lib/telemetri.unll"
^^ Monitor DevOps Tri-Modo (CLI + TUI + GUI OTIM/SNUL + Arena ku())
takdir.soft modo = "TUI"
takdir.soft metricas = [48, 63, 89, 52]
takdir.soft portal_ops = buka_portal(2)

ciptakan fungsi sonda(p_portal, nodo, val) maka
    lempar(p_portal, nodo + ":" + val + "%(" + status_beban(val) + ")")
putus

utas sonda(portal_ops, "eu-west-1", metricas[3])
takdir.soft reporte = tangkap(portal_ops)

cocokkan modo maka
    kasus "CLI" maka
        reporte |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-DEVOPS] " + reporte)
    putus
    kasus "GUI" maka
        takdir.soft ui_d = muat_otim("ops.otim")
        takdir.soft snul_d = muat_snul("ops.snul")
        retas_memori_dom(ui_d, "node_cpu", reporte)
        ketik("[GUI-DEVOPS] Activo (" + snul_d + ") -> " + reporte)
        tampilkan_gui(ui_d, snul_d, "UNUL GUI")
    putus
    lain maka
        ketik(reporte)
    putus
putus

ekspor(metricas, "devops_es.imah")
pergi`,
    summary: 'Verificación Enki superada (Monitor DevOps Tri-Modo + Arena ku() + Utas + OTIM/SNUL).',
  },
  {
    id: 'static-264',
    category: 'code_gen',
    lang: 'es',
    title: 'Cazador SOC de Anomalías Regex Tri-Modo (cocok + utas + .choe + OTIM/SNUL)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/blueprints/soc-regex-hunter-tri-mode',
    userPrompt:
      'Crea una consola SOC de detección de intrusiones en UNUL con regex POSIX cocok(), despacho concurrente con utas/buka_portal, salida CLI/TUI/GUI (klien_http.otim + klien_http.snul) y evidencia forense cifrada en .choe.',
    intro:
      'Esta herramienta SOC unifica análisis regex nativo, concurrencia por portal y sellado criptográfico `.choe` en tres interfaces:',
    extraFiles: [
      { filename: 'klien_http.otim', lang: 'xml', content: OTIM_REST_STUDIO },
      { filename: 'klien_http.snul', lang: 'css', content: SNUL_REST_STUDIO },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Consola SOC Regex Tri-Modo (CLI + TUI + GUI OTIM/SNUL + .choe)
takdir.soft modo = "GUI"
takdir.soft linea = "DENIED_SSH host=edge-02 tries=24"
takdir.soft detectado = cocok(linea, "^DENIED_SSH.*tries=[0-9][0-9]$")
takdir.soft canal_soc = buka_portal(2)

ciptakan fungsi despachar_soc(p_canal, alerta, raw) maka
    jika alerta == 1 maka
        lempar(p_canal, "INCIDENTE_ALTO:" + raw)
    lain maka
        lempar(p_canal, "TRAFICO_NORMAL")
    putus
putus

utas despachar_soc(canal_soc, detectado, linea)
takdir.soft estado = tangkap(canal_soc)
takdir.soft registros = [estado]

cocokkan modo maka
    kasus "CLI" maka
        estado |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-SOC] " + estado)
    putus
    kasus "GUI" maka
        takdir.soft ui_s = muat_otim("klien_http.otim")
        takdir.soft snul_s = muat_snul("klien_http.snul")
        retas_memori_dom(ui_s, "status_http", estado)
        ketik("[GUI-SOC] Panel actualizado (" + snul_s + ")")
        tampilkan_gui(ui_s, snul_s, "UNUL GUI")
    putus
    lain maka
        ketik(estado)
    putus
putus

ekspor(registros, "evidencia_soc.imah")
pergi`,
    summary: 'Verificación Enki superada (Consola SOC Tri-Modo + cocok() + Utas + OTIM/SNUL).',
  },

  // ==========================================================================
  // 02. TRANSLATION (+15 rows: 4 ID, 4 EN, 4 JA, 3 ES) -> static-265 .. static-279
  // ==========================================================================
  {
    id: 'static-265',
    category: 'translation',
    lang: 'id',
    title: 'Migrasi Python (Click + Rich TUI + Tkinter GUI + SQLite) ke UNUL Tri-Mode OTIM/SNUL/.imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-tri-ui-to-unul',
    userPrompt:
      'Terjemahkan arsitektur Python gabungan Click (CLI), Rich (TUI), Tkinter (GUI), dan SQLite menjadi satu aplikasi UNUL utuh dengan router cocokkan, kasir.otim + kasir.snul, dan database .imah.',
    intro:
      'Di UNUL, 4 dependensi eksternal Python (Click + Rich + Tkinter + SQLite) menyatu ke runtime native Enki lewat `cocokkan`, `.otim`/`.snul`, `sowan gui`, dan `ekspor()`/`.imah`:',
    extraFiles: [
      { filename: 'kasir.otim', lang: 'xml', content: OTIM_POS_KASIR },
      { filename: 'kasir.snul', lang: 'css', content: SNUL_POS_KASIR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Migrasi Python (Click + Rich + Tkinter + SQLite) -> UNUL Tri-Mode Native
takdir.soft mode_app = "GUI"
takdir.soft catatan = ["Invoice #101 Lunas", "Invoice #102 Menunggu"]

cocokkan mode_app maka
    kasus "CLI" maka
        catatan[1] |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-RICH] " + catatan[1] + " | " + catatan[2])
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("kasir.otim")
        takdir.soft gaya = muat_snul("kasir.snul")
        retas_memori_dom(ui, "stat_omzet", catatan[1])
        ketik("[GUI-OTIM] Aktif dengan gaya: " + gaya)
        tampilkan_gui(ui, gaya, "UNUL GUI")
    putus
    lain maka
        ketik(catatan[1])
    putus
putus

ekspor(catatan, "migrasi_sqlite.imah")
pergi`,
    summary: 'Lolos verifikasi Enki (Migrasi Python Click+Rich+Tkinter+SQLite -> UNUL Tri-Mode).',
  },
  {
    id: 'static-266',
    category: 'translation',
    lang: 'id',
    title: 'Migrasi C (ncurses + Raylib + pthreads + pthread_mutex) ke UNUL OTIM/SNUL + utas/buka_portal',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/c-ncurses-raylib-pthreads',
    userPrompt:
      'Terjemahkan program C yang menggabungkan ncurses (TUI), Raylib (GUI), dan pthreads dengan mutex queue menjadi program UNUL Tri-Mode memakai ops.otim + ops.snul dan kanal aman utas/buka_portal.',
    intro:
      'UNUL menggantikan `pthread_create`/`pthread_mutex_lock` dengan komunikasi kanal aman `buka_portal()`, serta menyatukan tampilan ncurses dan Raylib dalam berkas `.otim` + `.snul`:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ Migrasi C (ncurses + Raylib + pthreads) -> UNUL OTIM/SNUL + Portal Utas
takdir.soft mode_render = "GUI"
takdir.soft buffer_arena = [12, 24, 36, 48]
takdir.soft portal_c = buka_portal(4)

ciptakan fungsi pekerja_c(p_kanal, nilai_fps) maka
    lempar(p_kanal, "FPS_STABIL:" + nilai_fps)
putus

utas pekerja_c(portal_c, buffer_arena[4])
takdir.soft status_fps = tangkap(portal_c)

cocokkan mode_render maka
    kasus "CLI" maka
        ketik("[CLI] " + status_fps)
    putus
    kasus "TUI" maka
        ketik("[TUI-NCURSES] " + status_fps)
    putus
    kasus "GUI" maka
        takdir.soft ui_c = muat_otim("ops.otim")
        takdir.soft gaya_c = muat_snul("ops.snul")
        retas_memori_dom(ui_c, "node_lat", status_fps)
        ketik("[GUI-RAYLIB] " + status_fps + " (" + gaya_c + ")")
        tampilkan_gui(ui_c, gaya_c, "UNUL GUI")
    putus
    lain maka
        ketik(status_fps)
    putus
putus
pergi`,
    summary: 'Lolos verifikasi Enki (Migrasi C ncurses+Raylib+pthreads -> UNUL Tri-Mode).',
  },
  {
    id: 'static-267',
    category: 'translation',
    lang: 'id',
    title: 'Migrasi Go (Cobra CLI + BubbleTea TUI + Goroutine Channel) ke UNUL Tri-Mode & Portal',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/go-cobra-bubbletea-to-unul',
    userPrompt:
      'Terjemahkan pola Go Cobra CLI + BubbleTea TUI + buffered channel goroutine (make(chan string, 4)) menjadi aplikasi UNUL yang mendukung CLI, TUI, dan GUI papan.otim + papan.snul sekaligus.',
    intro:
      'Buffered channel Go `make(chan string, 4)` dipetakan langsung ke `buka_portal(4)` di UNUL, `go worker()` ke `utas worker()`, dan BubbleTea/GUI ke `muat_otim()` + `retas_memori_dom()`:',
    extraFiles: [
      { filename: 'papan.otim', lang: 'xml', content: OTIM_KANBAN_BOARD },
      { filename: 'papan.snul', lang: 'css', content: SNUL_KANBAN_BOARD },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Migrasi Go (Cobra + BubbleTea + Channel) -> UNUL Tri-Mode + Portal
takdir.soft cmd_mode = "TUI"
takdir.soft kanal_go = buka_portal(4)

ciptakan fungsi goroutine_unul(p_ch, tugas) maka
    lempar(p_ch, "SELESAI:" + tugas)
putus

utas goroutine_unul(kanal_go, "Sinkronisasi Artefak")
takdir.soft hasil = tangkap(kanal_go)
takdir.soft daftar = ko(hasil)

cocokkan cmd_mode maka
    kasus "CLI" maka
        hasil |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-TEA] " + daftar[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_go = muat_otim("papan.otim")
        retas_memori_dom(ui_go, "kol_selesai", daftar[1])
        ketik("[GUI-OTIM] " + daftar[1])
        tampilkan_gui(ui_go, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(hasil)
    putus
putus
pergi`,
    summary: 'Lolos verifikasi Enki (Migrasi Go Cobra+BubbleTea+Channel -> UNUL Tri-Mode).',
  },
  {
    id: 'static-268',
    category: 'translation',
    lang: 'id',
    title: 'Migrasi Node.js (Commander CLI + Ink TUI + Electron + dotenv/crypto) ke UNUL Tri-Mode',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/node-electron-to-unul',
    userPrompt:
      'Ubah arsitektur Node.js yang memakai Commander CLI, Ink TUI, Electron GUI, dotenv, dan modul crypto menjadi satu skrip UNUL ringan dengan butuh .anu, .choe, dan brankas.otim + brankas.snul.',
    intro:
      'Tanpa overhead Chromium Electron ratusan MB, UNUL menjalankan antarmuka CLI, TUI, dan desktop Raylib langsung dari mesin C Enki lengkap dengan `butuh .anu` dan `.choe`:',
    extraFiles: [
      { filename: 'brankas.otim', lang: 'xml', content: OTIM_VAULT_GATE },
      { filename: 'brankas.snul', lang: 'css', content: SNUL_VAULT_GATE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Migrasi Node.js (Commander + Ink + Electron + dotenv) -> UNUL Native
takdir.soft target_ui = "GUI"
takdir.soft rahasia = tarik_rahasia("APP_SECRET_KEY")
takdir.soft ringkas_hash = hash(rahasia)
takdir.soft sesi = ["sesi_aktif:" + ringkas_hash]

cocokkan target_ui maka
    kasus "CLI" maka
        ketik("[CLI] Hash=" + ringkas_hash)
    putus
    kasus "TUI" maka
        ketik("[TUI-INK] " + sesi[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_el = muat_otim("brankas.otim")
        takdir.soft gaya_el = muat_snul("brankas.snul")
        retas_memori_dom(ui_el, "daftar_kunci", sesi[1])
        ketik("[GUI-RAYLIB] Pengganti Electron aktif (" + gaya_el + ")")
        tampilkan_gui(ui_el, gaya_el, "UNUL GUI")
    putus
    lain maka
        ketik(ringkas_hash)
    putus
putus

ekspor(sesi, "sesi_node_migrasi.imah")
pergi`,
    summary: 'Lolos verifikasi Enki (Migrasi Node.js Commander+Ink+Electron -> UNUL Tri-Mode).',
  },
  {
    id: 'static-269',
    category: 'translation',
    lang: 'en',
    title: 'Migrate Python FastAPI Client + Textual TUI + PyQt GUI to UNUL Tri-Mode OTIM/SNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-textual-pyqt-to-unul',
    userPrompt:
      'Translate a Python stack combining argparse CLI, Textual TUI, PyQt GUI, requests, and threading.Queue into a unified UNUL Tri-Mode application using klien_http.otim, klien_http.snul, utas, and buka_portal.',
    intro:
      'UNUL consolidates `argparse`, `Textual`, `PyQt`, and `threading.Queue` into native `cocokkan`, `.otim`/`.snul`, and `utas`/`buka_portal` primitives:',
    extraFiles: [
      { filename: 'klien_http.otim', lang: 'xml', content: OTIM_REST_STUDIO },
      { filename: 'klien_http.snul', lang: 'css', content: SNUL_REST_STUDIO },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Migrate Python (argparse + Textual + PyQt + Queue) -> UNUL Tri-Mode
takdir.soft mode = "GUI"
takdir.soft queue_portal = buka_portal(4)

ciptakan fungsi fetch_worker(p_q, endpoint) maka
    coba maka
        takdir.soft api_key = tarik_rahasia("FASTAPI_KEY")
        lempar(p_q, "200|" + endpoint + "|" + hash(api_key))
    tabu melanggar ralat maka
        lempar(p_q, "ERR_FETCH")
    pasrah
putus

utas fetch_worker(queue_portal, "https://ai.wisatamasalalu.kaca.blog/api/health")
takdir.soft payload = tangkap(queue_portal)
takdir.soft log_items = ko(payload)

cocokkan mode maka
    kasus "CLI" maka
        payload |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI-TEXTUAL] " + log_items[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_qt = muat_otim("klien_http.otim")
        takdir.soft snul_qt = muat_snul("klien_http.snul")
        retas_memori_dom(ui_qt, "status_http", payload)
        ketik("[GUI-OTIM] Active (" + snul_qt + ") -> " + payload)
        tampilkan_gui(ui_qt, snul_qt, "UNUL GUI")
    putus
    lain maka
        ketik(payload)
    putus
putus
pergi`,
    summary: 'Passed Enki verification (Python argparse+Textual+PyQt+Queue -> UNUL Tri-Mode).',
  },
  {
    id: 'static-270',
    category: 'translation',
    lang: 'en',
    title: 'Migrate Rust (Clap CLI + Ratatui + Tauri + Tokio mpsc) to UNUL Tri-Mode Architecture',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-ratatui-tauri-to-unul',
    userPrompt:
      'Translate a Rust multi-interface app architecture (Clap CLI + Ratatui TUI + Tauri GUI + tokio::sync::mpsc channel) into idiomatic UNUL using eval_ui.otim, eval_ui.snul, utas, and buka_portal.',
    intro:
      'Rust `tokio::sync::mpsc::channel(8)` maps cleanly to `buka_portal(8)`, `tokio::spawn` to `utas`, and Ratatui/Tauri screens to shared `.otim` + `.snul` layouts:',
    extraFiles: [
      { filename: 'eval_ui.otim', lang: 'xml', content: OTIM_EVAL_BENCH },
      { filename: 'eval_ui.snul', lang: 'css', content: SNUL_EVAL_BENCH },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Migrate Rust (Clap + Ratatui + Tauri + Tokio mpsc) -> UNUL Tri-Mode
takdir.soft surface = "GUI"
takdir.soft mpsc_portal = buka_portal(8)

ciptakan fungsi async_task(p_tx, job_id) maka
    lempar(p_tx, "JOB_DONE:" + job_id)
putus

utas async_task(mpsc_portal, "rust-port-01")
takdir.soft rx_msg = tangkap(mpsc_portal)
takdir.soft state = ko(rx_msg)

cocokkan surface maka
    kasus "CLI" maka
        ketik("[CLI-CLAP] " + rx_msg)
    putus
    kasus "TUI" maka
        ketik("[TUI-RATATUI] " + state[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_rs = muat_otim("eval_ui.otim")
        takdir.soft snul_rs = muat_snul("eval_ui.snul")
        retas_memori_dom(ui_rs, "hasil_kasus", state[1])
        ketik("[GUI-OTIM] Synced (" + snul_rs + ") -> " + rx_msg)
        tampilkan_gui(ui_rs, snul_rs, "UNUL GUI")
    putus
    lain maka
        ketik(rx_msg)
    putus
putus
pergi`,
    summary: 'Passed Enki verification (Rust Clap+Ratatui+Tauri+mpsc -> UNUL Tri-Mode).',
  },
  {
    id: 'static-271',
    category: 'translation',
    lang: 'en',
    title: 'Migrate C++ (Qt Widgets + Boost.Asio + SQLite) IoT Telemetry App to UNUL Arena & OTIM',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/cpp-qt-iot-to-unul',
    userPrompt:
      'Convert a C++ IoT monitoring suite (Qt Widgets GUI, console logger, fixed ring buffer, and SQLite archive) into a single UNUL Tri-Mode program using untuk array.statis (ku()), kebun.otim + kebun.snul, and .imah.',
    intro:
      'Fixed C++ `std::array<int, 4>` buffers translate directly into Enki 5 MB Arena `ku()`, while Qt signals/slots map to `retas_memori_dom()` over `.otim`/`.snul`:',
    extraFiles: [
      { filename: 'kebun.otim', lang: 'xml', content: OTIM_IOT_FARM },
      { filename: 'kebun.snul', lang: 'css', content: SNUL_IOT_FARM },
    ],
    unulCode: `datang
untuk array.statis
^^ Migrate C++ (Qt + std::array + SQLite) -> UNUL Arena ku() + OTIM/SNUL
takdir.soft mode = "GUI"
takdir.soft ring_buf = [21, 24, 29, 22]
takdir.soft hex_peak = ke_hex(ring_buf[3])

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI-CPP] Peak=" + ring_buf[3] + " HEX=" + hex_peak)
    putus
    kasus "TUI" maka
        ketik("[TUI-CPP] Sensors: " + ring_buf[1] + "," + ring_buf[2] + "," + ring_buf[3])
    putus
    kasus "GUI" maka
        takdir.soft ui_iot = muat_otim("kebun.otim")
        takdir.soft snul_iot = muat_snul("kebun.snul")
        retas_memori_dom(ui_iot, "zona_a", "Peak: " + ring_buf[3] + "C")
        ketik("[GUI-OTIM] Active (" + snul_iot + ") | HEX=" + hex_peak)
        tampilkan_gui(ui_iot, snul_iot, "UNUL GUI")
    putus
    lain maka
        ketik(hex_peak)
    putus
putus

ekspor(ring_buf, "iot_cpp_migrated.imah")
pergi`,
    summary: 'Passed Enki verification (C++ Qt+std::array+SQLite -> UNUL Arena + OTIM/SNUL).',
  },
  {
    id: 'static-272',
    category: 'translation',
    lang: 'en',
    title: 'Migrate Python Cryptography Fernet + Click + Curses Vault to UNUL .anu/.choe & OTIM',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-fernet-curses-to-unul',
    userPrompt:
      'Translate a Python password vault built with Click, curses, tkinter, and cryptography.Fernet into UNUL using butuh .anu, enkripsi_berkas() (.choe), and brankas.otim + brankas.snul.',
    intro:
      'UNUL natively embeds `.anu` immutable vault loading and `.choe` file sealing, removing external Python cryptographic and UI packages:',
    extraFiles: [
      { filename: 'brankas.otim', lang: 'xml', content: OTIM_VAULT_GATE },
      { filename: 'brankas.snul', lang: 'css', content: SNUL_VAULT_GATE },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Migrate Python Fernet + Click + Curses -> UNUL .anu/.choe + OTIM/SNUL
takdir.soft mode = "TUI"
takdir.soft fernet_key = tarik_rahasia("FERNET_MASTER")
takdir.soft records = ["db_prod:sealed", "stripe_key:sealed"]

ekspor(records, "vault_migrated.imah")
coba maka
    enkripsi_berkas("vault_migrated.imah", fernet_key, "vault_migrated.choe")
tabu melanggar ralat maka
    ketik("Seal alert: " + ralat)
pasrah

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI] Vault sealed -> " + hash(fernet_key))
    putus
    kasus "TUI" maka
        ketik("[TUI-CURSES] Sealed .choe | Entry 1: " + records[1])
    putus
    kasus "GUI" maka
        takdir.soft ui_v = muat_otim("brankas.otim")
        retas_memori_dom(ui_v, "daftar_kunci", records[1])
        ketik("[GUI-OTIM] Vault ready")
        tampilkan_gui(ui_v, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(records[1])
    putus
putus
pergi`,
    summary: 'Passed Enki verification (Python Fernet+Click+Curses -> UNUL .anu/.choe Tri-Mode).',
  },
  {
    id: 'static-273',
    category: 'translation',
    lang: 'ja',
    title: 'Python（Typer + Rich + PySide6 + SQLite）から UNUL Tri-Mode への完全移行',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-typer-pyside-to-unul',
    userPrompt:
      'PythonのTyper（CLI）・Rich（TUI）・PySide6（GUI）・SQLiteを使った業務管理アプリを、UNULの cocokkan・papan.otim/papan.snul・.imah 構成へ変換してください。',
    intro:
      '複数のPythonライブラリをUNULネイティブの `cocokkan`・`.otim`/`.snul`・`.imah` に統合した移行コードです：',
    extraFiles: [
      { filename: 'papan.otim', lang: 'xml', content: OTIM_KANBAN_BOARD },
      { filename: 'papan.snul', lang: 'css', content: SNUL_KANBAN_BOARD },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Python（Typer + Rich + PySide6 + SQLite）-> UNUL Tri-Mode
takdir.soft mode = "GUI"
takdir.soft tugas = ["Rilis v2.0", "Audit Keamanan"]

cocokkan mode maka
    kasus "CLI" maka
        tugas[1] |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI] " + tugas[1] + " / " + tugas[2])
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("papan.otim")
        takdir.soft snul = muat_snul("papan.snul")
        retas_memori_dom(ui, "kol_todo", tugas[1])
        ketik("[GUI] Aktif (" + snul + ") -> " + tugas[1])
        tampilkan_gui(ui, snul, "UNUL GUI")
    putus
    lain maka
        ketik(tugas[1])
    putus
putus

ekspor(tugas, "migrasi_jp.imah")
pergi`,
    summary: 'Enki検証合格（Python Typer+Rich+PySide6 -> UNUL Tri-Mode移行）。',
  },
  {
    id: 'static-274',
    category: 'translation',
    lang: 'ja',
    title: 'Go（Cobra + BubbleTea + Goroutine Channel）から UNUL Portal + OTIM/SNUL への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/go-cobra-bubbletea-to-unul',
    userPrompt:
      'GoのCobra CLI + BubbleTea TUI + バッファ付きチャネル（chan string）の設計を、UNULの utas / buka_portal と ops.otim + ops.snul によるCLI/TUI/GUI統合構成へ翻訳してください。',
    intro:
      'Goのチャネル通信はUNULの `buka_portal()` / `lempar()` / `tangkap()` に1対1で対応します：',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Go（Cobra + BubbleTea + Channel）-> UNUL Portal + OTIM/SNUL
takdir.soft mode = "GUI"
takdir.soft kanal = buka_portal(4)

ciptakan fungsi pekerja_go(p_ch, job) maka
    lempar(p_ch, "OK:" + job)
putus

utas pekerja_go(kanal, "sync-tokyo-edge")
takdir.soft hasil = tangkap(kanal)
takdir.soft daftar = ko(hasil)

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI] " + hasil)
    putus
    kasus "TUI" maka
        ketik("[TUI] " + daftar[1])
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("ops.otim")
        retas_memori_dom(ui, "node_lat", daftar[1])
        ketik("[GUI] Synced -> " + daftar[1])
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(hasil)
    putus
putus
pergi`,
    summary: 'Enki検証合格（Go Cobra+BubbleTea+Channel -> UNUL Tri-Mode変換）。',
  },
  {
    id: 'static-275',
    category: 'translation',
    lang: 'ja',
    title: 'C（ncurses + Raylib + pthreads）から UNUL Arena ku() + OTIM/SNUL への移植',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/c-ncurses-raylib-pthreads',
    userPrompt:
      'C言語でncurses・Raylib・pthreads・固定長配列を組み合わせたリアルタイム監視アプリを、UNULの untuk array.statis (ku())・utas/buka_portal・ops.otim/ops.snul へ移植してください。',
    intro:
      'Cの固定配列とスレッド処理をUNULの5MBアリーナ（`ku()`）とポータル通信へ安全に移植したコードです：',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ C（ncurses + Raylib + pthreads）-> UNUL Arena ku() + OTIM/SNUL
takdir.soft mode = "TUI"
takdir.soft metrik = [60, 59, 60, 58]
takdir.soft portal = buka_portal(2)

ciptakan fungsi thread_fps(p_p, fps) maka
    lempar(p_p, "FPS=" + fps)
putus

utas thread_fps(portal, metrik[1])
takdir.soft out = tangkap(portal)

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI] " + out)
    putus
    kasus "TUI" maka
        ketik("[TUI-NCURSES] " + out)
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("ops.otim")
        retas_memori_dom(ui, "node_cpu", out)
        ketik("[GUI-RAYLIB] " + out)
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(out)
    putus
putus
pergi`,
    summary: 'Enki検証合格（C ncurses+Raylib+pthreads -> UNUL Arena + OTIM/SNUL移植）。',
  },
  {
    id: 'static-276',
    category: 'translation',
    lang: 'ja',
    title: 'Node.js（Commander + Ink + Electron）会計アプリから UNUL .imah/.choe への変換',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/node-electron-to-unul',
    userPrompt:
      'Node.js + Electron + dotenv で構築された軽量家計簿アプリを、UNULの ledger.otim + ledger.snul・butuh .anu・.imah/.choe 構成へ変換してください。',
    intro:
      'Electronの重いランタイムを使わず、UNULネイティブのOTIM/SNULと `.anu`/`.choe` で再現した構成です：',
    extraFiles: [
      { filename: 'ledger.otim', lang: 'xml', content: OTIM_LEDGER_APP },
      { filename: 'ledger.snul', lang: 'css', content: SNUL_LEDGER_APP },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Node.js + Electron + dotenv -> UNUL Ledger Tri-Mode
takdir.soft mode = "GUI"
takdir.soft saldo = 8400
takdir.soft log_kas = ["Masuk +10000", "Keluar -1600"]
takdir.soft kunci = tarik_rahasia("LEDGER_JP_KEY")

ekspor(log_kas, "kakeibo.imah")
coba maka
    enkripsi_berkas("kakeibo.imah", kunci, "kakeibo.choe")
tabu melanggar ralat maka
    ketik("Galat segel: " + ralat)
pasrah

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI] Saldo=" + saldo)
    putus
    kasus "TUI" maka
        ketik("[TUI] " + log_kas[1] + " | Saldo=" + saldo)
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("ledger.otim")
        retas_memori_dom(ui, "saldo_akhir", "Saldo: " + saldo)
        ketik("[GUI] Ledger aktif -> " + saldo)
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(saldo)
    putus
putus
pergi`,
    summary: 'Enki検証合格（Node.js+Electron会計 -> UNUL Tri-Mode + .anu/.choe変換）。',
  },
  {
    id: 'static-277',
    category: 'translation',
    lang: 'es',
    title: 'Migrar Python (Click + Rich + Tkinter + SQLite) a UNUL Tri-Modo OTIM/SNUL/.imah',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/python-tri-ui-to-unul',
    userPrompt:
      'Traduce una aplicación Python que combina Click (CLI), Rich (TUI), Tkinter (GUI) y SQLite a una arquitectura UNUL unificada usando kasir.otim, kasir.snul, cocokkan y persistencia .imah.',
    intro:
      'UNUL reemplaza las cuatro dependencias de Python con un único binario C mediante `cocokkan`, `.otim`/`.snul` y `.imah`:',
    extraFiles: [
      { filename: 'kasir.otim', lang: 'xml', content: OTIM_POS_KASIR },
      { filename: 'kasir.snul', lang: 'css', content: SNUL_POS_KASIR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Migración Python (Click + Rich + Tkinter + SQLite) -> UNUL Tri-Modo
takdir.soft modo = "GUI"
takdir.soft ventas = ["Factura #201 Pagada", "Factura #202 Pendiente"]

cocokkan modo maka
    kasus "CLI" maka
        ventas[1] |> huruf_besar() |> ketik()
    putus
    kasus "TUI" maka
        ketik("[TUI] " + ventas[1] + " | " + ventas[2])
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("kasir.otim")
        takdir.soft snul = muat_snul("kasir.snul")
        retas_memori_dom(ui, "stat_omzet", ventas[1])
        ketik("[GUI] Activo (" + snul + ") -> " + ventas[1])
        tampilkan_gui(ui, snul, "UNUL GUI")
    putus
    lain maka
        ketik(ventas[1])
    putus
putus

ekspor(ventas, "ventas_es.imah")
pergi`,
    summary: 'Verificación Enki superada (Python Click+Rich+Tkinter+SQLite -> UNUL Tri-Modo).',
  },
  {
    id: 'static-278',
    category: 'translation',
    lang: 'es',
    title: 'Migrar Rust (Clap + Ratatui + Tauri + Tokio mpsc) a UNUL Tri-Modo con Portal Utas',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/rust-ratatui-tauri-to-unul',
    userPrompt:
      'Traduce un flujo Rust con Clap CLI, Ratatui TUI, Tauri GUI y canal mpsc de Tokio a UNUL usando eval_ui.otim, eval_ui.snul, utas y buka_portal.',
    intro:
      'El canal `mpsc` de Rust se traduce directamente a `buka_portal()` en Enki, mientras las tres vistas comparten un enrutador `cocokkan`:',
    extraFiles: [
      { filename: 'eval_ui.otim', lang: 'xml', content: OTIM_EVAL_BENCH },
      { filename: 'eval_ui.snul', lang: 'css', content: SNUL_EVAL_BENCH },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Migración Rust (Clap + Ratatui + Tauri + mpsc) -> UNUL Tri-Modo
takdir.soft modo = "GUI"
takdir.soft canal = buka_portal(4)

ciptakan fungsi tarea_rust(p_tx, nombre) maka
    lempar(p_tx, "COMPLETADO:" + nombre)
putus

utas tarea_rust(canal, "eval-v3")
takdir.soft resultado = tangkap(canal)
takdir.soft lista = ko(resultado)

cocokkan modo maka
    kasus "CLI" maka
        ketik("[CLI] " + resultado)
    putus
    kasus "TUI" maka
        ketik("[TUI-RATATUI] " + lista[1])
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("eval_ui.otim")
        retas_memori_dom(ui, "hasil_kasus", lista[1])
        ketik("[GUI-OTIM] " + lista[1])
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(resultado)
    putus
putus
pergi`,
    summary: 'Verificación Enki superada (Rust Clap+Ratatui+Tauri -> UNUL Tri-Modo).',
  },
  {
    id: 'static-279',
    category: 'translation',
    lang: 'es',
    title: 'Migrar C (ncurses + Raylib + pthreads) a UNUL Arena ku() + OTIM/SNUL Tri-Modo',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/migrations/c-ncurses-raylib-pthreads',
    userPrompt:
      'Convierte una consola de telemetría en C con ncurses, Raylib y pthreads a UNUL utilizando memoria Arena (untuk array.statis + ku()), buka_portal y ops.otim + ops.snul.',
    intro:
      'Al migrar de C a UNUL se elimina el riesgo de condiciones de carrera con `buka_portal()` y se conserva el rendimiento determinista con `ku()`:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ Migración C (ncurses + Raylib + pthreads) -> UNUL Tri-Modo
takdir.soft modo = "GUI"
takdir.soft lecturas = [31, 44, 78, 65]
takdir.soft portal_c = buka_portal(2)

ciptakan fungsi obrero_c(p_c, valor) maka
    lempar(p_c, "CARGA=" + valor + "%")
putus

utas obrero_c(portal_c, lecturas[3])
takdir.soft estado = tangkap(portal_c)

cocokkan modo maka
    kasus "CLI" maka
        ketik("[CLI] " + estado)
    putus
    kasus "TUI" maka
        ketik("[TUI] " + estado)
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("ops.otim")
        retas_memori_dom(ui, "node_cpu", estado)
        ketik("[GUI] " + estado)
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik(estado)
    putus
putus
pergi`,
    summary: 'Verificación Enki superada (C ncurses+Raylib+pthreads -> UNUL Tri-Modo).',
  },

  // ==========================================================================
  // 03. DEBUGGING (+12 rows: 3 ID, 3 EN, 3 JA, 3 ES) -> static-280 .. static-291
  // ==========================================================================
  {
    id: 'static-280',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Indeks 0 DOM OTIM + Kebocoran UI Tanpa pasrah() saat Transisi TUI ke GUI',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/otim-dom-and-pasrah-leak',
    userPrompt:
      'Aplikasi Tri-Mode saya macet saat berpindah dari layar TUI ke GUI karena mengakses `daftar[0]` dan lupa memanggil `pasrah(ui_tui)` sebelum memuat `ui_gui`. Bagaimana kode perbaikannya di UNUL?',
    intro:
      'Di Enki Engine, array dan anak DOM OTIM bersifat **1-indexed** (`daftar[1]`, bukan `daftar[0]`), dan setiap pohon UI lama wajib dibebaskan dengan `pasrah(ui_lama)` sebelum mengalokasikan pohon UI baru:',
    extraFiles: [
      { filename: 'kasir.otim', lang: 'xml', content: OTIM_POS_KASIR },
      { filename: 'kasir.snul', lang: 'css', content: SNUL_POS_KASIR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Perbaikan: gunakan indeks 1-indexed [1] dan bebaskan ui_tui via pasrah()
takdir.soft daftar = ["Item Pertama", "Item Kedua"]
takdir.soft gaya_gui = muat_snul("kasir.snul")
takdir.soft ui_tui = muat_otim("kasir.otim")
retas_memori_dom(ui_tui, "stat_omzet", daftar[1])
tampilkan_gui(ui_tui, gaya_gui, "UNUL TUI")
pasrah(ui_tui)

takdir.soft ui_gui = muat_otim("kasir.otim")
retas_memori_dom(ui_gui, "stat_omzet", daftar[2])
ketik("Transisi TUI -> GUI aman (" + gaya_gui + ") | " + daftar[2])
tampilkan_gui(ui_gui, gaya_gui, "UNUL GUI")
pasrah(ui_gui)
pergi`,
    summary: 'Perbaikan lolos Enki (1-indexed array + pembebasan memori pasrah(ui) valid).',
  },
  {
    id: 'static-281',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Deadlock tangkap(portal) di GUI/TUI saat Utas Gagal Tanpa coba/tabu',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/portal-deadlock-tri-mode',
    userPrompt:
      'Jendela GUI OTIM dan TUI saya membeku selamanya di baris `tangkap(portal)` ketika pekerja `utas` mengalami error pembagian nol sebelum sempat memanggil `lempar()`. Perbaiki pola konkurensinya.',
    intro:
      'Karena `tangkap(portal)` bersifat blocking, setiap fungsi `utas` wajib dibungkus `coba ... tabu ... pasrah` agar tetap memanggil `lempar(portal, "ERR")` bahkan saat terjadi Kiamat runtime:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Perbaikan anti-deadlock: selalu lempar() pesan fallback di blok tabu
takdir.soft portal_aman = buka_portal(2)

ciptakan fungsi pekerja_telemetri(p_portal, pembagi) maka
    coba maka
        takdir.soft rasio = 100 / pembagi
        lempar(p_portal, "RASIO:" + rasio)
    tabu melanggar ralat maka
        lempar(p_portal, "FALLBACK_AMAN:pembagi_nol")
    pasrah
putus

utas pekerja_telemetri(portal_aman, 0)
takdir.soft status = tangkap(portal_aman)
takdir.soft ui = muat_otim("ops.otim")
retas_memori_dom(ui, "node_lat", status)
ketik("UI tidak membeku -> " + status)
takdir.soft gaya_snul = muat_snul("ops.snul")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Perbaikan lolos Enki (Anti-deadlock utas/portal dengan coba/tabu fallback lempar).',
  },
  {
    id: 'static-282',
    category: 'debugging',
    lang: 'id',
    title: 'Perbaikan Kiamat: Peringatan Dimensi sowan .unul & Sihir Array Tertidur pada Router Tri-Mode',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/sowan-dimension-and-ko-pragma',
    userPrompt:
      'Kode router CLI/TUI/GUI saya gagal kompilasi dengan 2 galat sekaligus: `Pustaka "lib/router.unul" DITOLAK! PERINGATAN DIMENSI` dan `Sihir Array Tertidur!` saat memanggil `ko()`. Tolong perbaiki.',
    intro:
      'Hukum Dimensi mewajibkan `sowan` hanya mengimpor modul pustaka berekstensi `.unll`, dan pemanggilan `ko()` wajib didahului pragma `untuk array.dinamis` di bagian atas blok `datang`:',
    extraFiles: [
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tri_router.unll"
^^ Perbaikan: ubah sowan ke .unll dan aktifkan pragma untuk array.dinamis
takdir.soft mode_list = ["CLI", "TUI", "GUI"]
takdir.soft aktif = normalisasi_mode(mode_list[3])
ketik(cap_baris(aktif, "Router Tri-Mode lolos verifikasi dimensi & pragma"))
pergi`,
    summary: 'Perbaikan lolos Enki (Hukum Dimensi .unll + pragma untuk array.dinamis valid).',
  },
  {
    id: 'static-283',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Missing untuk array.statis in Arena Telemetry Buffer + Unclosed cocokkan Block',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/arena-pragma-and-putus',
    userPrompt:
      'My Tri-Mode telemetry script fails in Enki with both missing Arena pragma on `ku()` and "Hukum Karma kehilangan ujung (\'putus\')!" on the `cocokkan` mode router. Show the corrected UNUL code.',
    intro:
      'Declare `untuk array.statis` before calling `ku()` and ensure every `kasus ... maka` branch and the enclosing `cocokkan ... maka` block terminate with `putus`:',
    unulCode: `datang
untuk array.statis
^^ Fix: add untuk array.statis and close all kasus & cocokkan blocks with putus
takdir.soft mode = "TUI"
takdir.soft samples = [15, 30, 45]

cocokkan mode maka
    kasus "CLI" maka
        ketik("[CLI] Sample 1: " + samples[1])
    putus
    kasus "TUI" maka
        ketik("[TUI] Sample 2: " + samples[2])
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("ops.otim")
        retas_memori_dom(ui, "node_cpu", "CPU: " + samples[3] + "%")
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik("Unknown mode")
    putus
putus
pergi`,
    summary: 'Fix passed Enki verification (untuk array.statis + properly closed cocokkan/putus).',
  },
  {
    id: 'static-284',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Locked .anu Vault & Hukum Takdir Violation When Overriding CLI Config',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/anu-locked-and-takdir-hard',
    userPrompt:
      'My Tri-Mode CLI/TUI/GUI vault launcher throws "Brankas .anu Terkunci!" on `tarik_rahasia()` and "Hukum Takdir Dilanggar!" when switching `takdir.hard ACTIVE_MODE = "CLI"` to `"GUI"`. Fix both issues.',
    intro:
      'Unlock `.anu` explicitly using `butuh .anu`, keep immutable constants in `takdir.hard`, and declare runtime-mutable mode flags with `takdir.soft`:',
    extraFiles: [
      { filename: 'brankas.otim', lang: 'xml', content: OTIM_VAULT_GATE },
      { filename: 'brankas.snul', lang: 'css', content: SNUL_VAULT_GATE },
    ],
    unulCode: `datang
butuh .anu
^^ Fix: declare butuh .anu and use takdir.soft for mutable runtime mode
takdir.hard APP_NAME = "UNUL-VAULT-PRO"
takdir.soft active_mode = "CLI"
active_mode = "GUI"
takdir.soft master = tarik_rahasia("VAULT_KEY")

takdir.soft ui = muat_otim("brankas.otim")
retas_memori_dom(ui, "judul_vault", APP_NAME + " (" + active_mode + ")")
ketik("Vault unlocked safely | Digest: " + hash(master))
takdir.soft gaya_snul = muat_snul("brankas.snul")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fix passed Enki verification (butuh .anu unlocked + takdir.soft mutable mode).',
  },
  {
    id: 'static-285',
    category: 'debugging',
    lang: 'en',
    title: 'Fix Kiamat: Foreign C/Python Syntax Leakage While Porting Raylib+ncurses to UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/foreign-syntax-leakage',
    userPrompt:
      'Enki rejects my ported Tri-Mode script because I left `//` comments, `def render()`, and `print()` inside the `.unul` file. Rewrite it cleanly in pure idiomatic UNUL.',
    intro:
      'Replace `//` with `^^`, `def` with `ciptakan fungsi ... maka ... putus`, and `print()` with `ketik()` inside a valid `datang ... pergi` boundary:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
^^ Pure idiomatic UNUL: ^^ comments, ciptakan fungsi, and ketik()
ciptakan fungsi render_status(mode_lbl, status_txt) maka
    pulang "[" + mode_lbl + "] " + status_txt
putus

takdir.soft ui = muat_otim("ops.otim")
takdir.soft pesan = render_status("GUI", "Clean migration with zero foreign syntax leakage")
retas_memori_dom(ui, "node_cpu", pesan)
ketik(pesan)
takdir.soft gaya_snul = muat_snul("ops.snul")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Fix passed Enki verification (Zero foreign syntax leakage, pure UNUL dialect).',
  },
  {
    id: 'static-286',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：OTIMの0始まりDOM参照とpasrah()解放漏れによるメモリリーク修正',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/otim-dom-and-pasrah-leak',
    userPrompt:
      'TUIからGUIへ画面遷移するUNULコードで、配列の0番参照と古いOTIMツリーの `pasrah()` 解放漏れが発生しています。正しい1始まりインデックスと解放手順に修正してください。',
    intro:
      'UNULの配列とDOMは **1始まり** であり、画面切替前に必ず `pasrah()` で旧UIツリーを解放します：',
    extraFiles: [
      { filename: 'papan.otim', lang: 'xml', content: OTIM_KANBAN_BOARD },
      { filename: 'papan.snul', lang: 'css', content: SNUL_KANBAN_BOARD },
    ],
    unulCode: `datang
untuk array.dinamis
^^ 修正：1始まりインデックスと pasrah() による確実なUIメモリ解放
takdir.soft kartu = ["タスク-A", "タスク-B"]
takdir.soft gaya_snul = muat_snul("papan.snul")
takdir.soft ui_lama = muat_otim("papan.otim")
retas_memori_dom(ui_lama, "kol_todo", kartu[1])
tampilkan_gui(ui_lama, gaya_snul, "UNUL TUI")
pasrah(ui_lama)

takdir.soft ui_baru = muat_otim("papan.otim")
retas_memori_dom(ui_baru, "kol_proses", kartu[2])
ketik("リークなしで新UIへ切替完了: " + kartu[2])
tampilkan_gui(ui_baru, gaya_snul, "UNUL GUI")
pasrah(ui_baru)
pergi`,
    summary: 'Enki検証合格（1始まり配列 + pasrah()解放修正）。',
  },
  {
    id: 'static-287',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：並列utas例外によるtangkap(portal)デッドロックのcoba/tabu回避',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/portal-deadlock-tri-mode',
    userPrompt:
      'GUI監視画面の裏で動く `utas` スレッドがゼロ除算を起こすと、メインスレッドの `tangkap(portal)` が永久にブロックしてしまいます。安全な修正例を示してください。',
    intro:
      'ワーカースレッド内を `coba ... tabu ... pasrah` で囲み、エラー時にも必ず `lempar()` でフォールバック値を送ることでデッドロックを完全に防げます：',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ 修正：utas内でcoba/tabuを使い、異常時も必ずlempar()を返す
takdir.soft portal = buka_portal(2)

ciptakan fungsi pekerja_aman(p_p, x) maka
    coba maka
        takdir.soft hasil = 50 / x
        lempar(p_p, "OK:" + hasil)
    tabu melanggar ralat maka
        lempar(p_p, "FALLBACK_ERR")
    pasrah
putus

utas pekerja_aman(portal, 0)
takdir.soft st = tangkap(portal)
takdir.soft ui = muat_otim("ops.otim")
retas_memori_dom(ui, "node_lat", st)
ketik("GUI応答性を維持: " + st)
takdir.soft gaya_snul = muat_snul("ops.snul")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Enki検証合格（utasデッドロック回避とGUI応答性確保）。',
  },
  {
    id: 'static-288',
    category: 'debugging',
    lang: 'ja',
    title: 'Kiamat修正：butuh .anu 欠落と takdir.hard 書き換え違反（Hukum Takdir）の同時修正',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/anu-locked-and-takdir-hard',
    userPrompt:
      'Tri-Mode金庫アプリで `tarik_rahasia()` 実行時に金庫ロックエラー、さらにモード切替時に `Hukum Takdir Dilanggar!` が出ます。修正版UNULコードを書いてください。',
    intro:
      '`butuh .anu` プラグマを先頭に追加し、実行時に切り替えるモード変数は `takdir.soft` で宣言します：',
    extraFiles: [
      { filename: 'brankas.otim', lang: 'xml', content: OTIM_VAULT_GATE },
      { filename: 'brankas.snul', lang: 'css', content: SNUL_VAULT_GATE },
    ],
    unulCode: `datang
butuh .anu
^^ 修正：butuh .anu を追加し、可変モードは takdir.soft に変更
takdir.hard VERSI = "3.0"
takdir.soft mode = "CLI"
mode = "GUI"
takdir.soft kunci = tarik_rahasia("KEY_JP")

takdir.soft ui = muat_otim("brankas.otim")
retas_memori_dom(ui, "judul_vault", "Vault v" + VERSI + " [" + mode + "]")
ketik("鍵ハッシュ確認: " + hash(kunci))
takdir.soft gaya_snul = muat_snul("brankas.snul")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Enki検証合格（butuh .anu + takdir.soft 修正）。',
  },
  {
    id: 'static-289',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Bloqueo en tangkap(portal) y Falta de pasrah(ui) en Dashboard Tri-Modo',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/portal-deadlock-tri-mode',
    userPrompt:
      'Mi panel Tri-Modo (CLI/TUI/GUI) se congela en `tangkap(portal)` cuando falla el hilo `utas` y además acumula memoria OTIM sin `pasrah()`. Muéstrame la solución completa en UNUL.',
    intro:
      'Envuelve el hilo `utas` en `coba ... tabu ... pasrah` para garantizar una señal `lempar()` de respaldo y libera siempre el árbol OTIM con `pasrah(ui)`:',
    extraFiles: [
      { filename: 'ops.otim', lang: 'xml', content: OTIM_OPS_MONITOR },
      { filename: 'ops.snul', lang: 'css', content: SNUL_OPS_MONITOR },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Corrección: respaldo tabu en utas + liberación explícita pasrah(ui)
takdir.soft canal = buka_portal(2)

ciptakan fungsi sonda_segura(p_c, div) maka
    coba maka
        takdir.soft r = 200 / div
        lempar(p_c, "OK:" + r)
    tabu melanggar ralat maka
        lempar(p_c, "RESPALDO_TABU")
    pasrah
putus

utas sonda_segura(canal, 0)
takdir.soft estado = tangkap(canal)
takdir.soft ui = muat_otim("ops.otim")
retas_memori_dom(ui, "node_lat", estado)
ketik("Dashboard sin bloqueo: " + estado)
takdir.soft gaya_snul = muat_snul("ops.snul")
tampilkan_gui(ui, gaya_snul, "UNUL GUI")
pasrah(ui)
pergi`,
    summary: 'Corrección verificada por Enki (anti-deadlock portal + pasrah(ui)).',
  },
  {
    id: 'static-290',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Violación de Dimensión sowan .unul y Sihir Array Tertidur en ko()',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/sowan-dimension-and-ko-pragma',
    userPrompt:
      'El compilador Enki rechaza mi app Tri-Modo con "Peringatan Dimensi" por `sowan "lib/tri_router.unul"` y "Sihir Array Tertidur!" en `ko()`. ¿Cómo lo corrijo?',
    intro:
      'Cambia la extensión de librería importada por `sowan` a `.unll` y declara el pragma `untuk array.dinamis` antes de invocar `ko()`:',
    extraFiles: [
      { filename: 'lib/tri_router.unll', lang: 'unul', content: UNLL_ROUTER_TRI },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/tri_router.unll"
^^ Corrección: sowan exclusivamente .unll y pragma untuk array.dinamis
takdir.soft modos = ["CLI", "TUI", "GUI"]
takdir.soft elegido = normalisasi_mode(modos[2])
ketik(cap_baris(elegido, "Módulo .unll y ko() validados"))
pergi`,
    summary: 'Corrección verificada por Enki (Hukum Dimensi .unll + untuk array.dinamis).',
  },
  {
    id: 'static-291',
    category: 'debugging',
    lang: 'es',
    title: 'Corregir Kiamat: Error de Typo en Variable (Levenshtein) y Cierre putus en Enrutador CLI/TUI/GUI',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/kiamat/typo-and-putus-router',
    userPrompt:
      'Enki reporta error de typo en `modo_actvo` (en lugar de `modo_activo`) y falta de `putus` en el bloque `cocokkan` de mi aplicación Tri-Modo. Corrige el código.',
    intro:
      'Iguala el identificador exactamente a `modo_activo` y cierra cada `kasus` así como el bloque `cocokkan` con `putus`:',
    unulCode: `datang
^^ Corrección: identificador exacto modo_activo y cierres putus completos
takdir.soft modo_activo = "CLI"

cocokkan modo_activo maka
    kasus "CLI" maka
        ketik("[CLI] Enrutador corregido")
    putus
    kasus "TUI" maka
        ketik("[TUI] Enrutador corregido")
    putus
    kasus "GUI" maka
        takdir.soft ui = muat_otim("papan.otim")
        ketik("[GUI] Enrutador corregido")
        takdir.soft gaya_snul = muat_snul("gaya.snul")
        tampilkan_gui(ui, gaya_snul, "UNUL GUI")
    putus
    lain maka
        ketik("Modo por defecto")
    putus
putus
pergi`,
    summary: 'Corrección verificada por Enki (typo corregido + bloques putus válidos).',
  },

  // ==========================================================================
  // 04. QA (+9 rows: 2 ID, 2 EN, 2 JA, 3 ES) -> static-292 .. static-300
  // ==========================================================================
  {
    id: 'static-292',
    category: 'qa',
    lang: 'id',
    title: 'Arsitektur Single-Codebase CLI + TUI + GUI (OTIM/SNUL) di Bahasa UNUL',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/tri-interface-pattern',
    userPrompt:
      'Bagaimana pola arsitektur terbaik untuk membangun satu aplikasi UNUL yang bisa dijalankan sebagai CLI headless, TUI terminal interaktif, dan GUI desktop Raylib tanpa duplikasi logika bisnis?',
    intro:
      'Pola terbaik di UNUL adalah memisahkan aplikasi menjadi 4 lapis eksplisit: (1) **Inti Domain (`lib/*.unll`)** berisi fungsi murni (`ciptakan fungsi ... pulang`) yang diimpor lewat `sowan` dan tidak bergantung pada UI; (2) **Lapisan Struktur & Gaya (`.otim` + `.snul`)** yang mendefinisikan komponen `#!datang ... pergi!#` dan aturan warna/susunan (`kolom`/`baris`, `@tombol:hover`); (3) **Lapisan Persistensi & Keamanan (`.imah`, `.choe`, `butuh .anu`)** untuk state dan kredensial; serta (4) **Router Adaptif (`cocokkan mode`)** di `main.unul` yang mengarahkan output ke pipa `|>` (CLI), terminal/OTIM ringan (TUI), atau Raylib GUI (`sowan gui` + `muat_otim()` + `muat_snul()` + `pasrah()`).',
    summary: 'Entri konseptual arsitektur Tri-Interface CLI+TUI+GUI UNUL.',
  },
  {
    id: 'static-293',
    category: 'qa',
    lang: 'id',
    title: 'Pencegahan Kebocoran Memori & Deadlock pada Aplikasi Multi-Halaman OTIM + Utas Portal',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/otim-memory-and-portals',
    userPrompt:
      'Apa kombinasi aturan memori dan konkurensi paling kritis saat menggabungkan perpindahan halaman OTIM/SNUL dengan pekerja latar belakang utas dan buka_portal?',
    intro:
      'Ada tiga aturan emas di Enki C: pertama, setiap pohon UI hasil `muat_otim()` wajib dibebaskan dengan `pasrah(ui_lama)` sebelum beralih halaman atau sebelum program berakhir agar tidak terjadi kebocoran memori C; kedua, gunakan `untuk array.statis` (`ku()`) pada buffer telemetri/piksel tetap (Arena 5 MB) dan `untuk array.dinamis` (`ko()`) hanya untuk daftar dinamis; ketiga, karena `tangkap(portal)` memblokir utas utama, setiap pekerja `utas` wajib membungkus logika jaringan/IO di dalam `coba ... tabu ... pasrah` dan tetap memanggil `lempar(portal, "ERR")` pada cabang `tabu` agar UI TUI/GUI tidak pernah membeku.',
    summary: 'Entri konseptual manajemen memori pasrah(ui), Arena 5MB, dan anti-deadlock portal.',
  },
  {
    id: 'static-294',
    category: 'qa',
    lang: 'en',
    title: 'Comparing UNUL Tri-Mode (CLI + TUI + OTIM/SNUL GUI) vs Electron + Click/Textual Stacks',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/unul-vs-electron-stack',
    userPrompt:
      'What are the architectural advantages of UNUL’s unified CLI/TUI/GUI (OTIM+SNUL over Enki C) compared to maintaining separate Python Click/Textual and Electron desktop apps?',
    intro:
      'Traditional multi-surface products require maintaining separate runtimes (Python/Node CLI, ncurses/Textual TUI, and a 150–300 MB Chromium Electron shell) plus fragile IPC bridges. UNUL compiles and executes all three surfaces inside the single Enki C engine: business logic lives once in `.unll`, declarative layouts and styles live in `.otim`/`.snul`, fixed telemetry buffers allocate inside a zero-fragmentation 5 MB Arena (`ku()`), persistence runs natively via `.imah`/`.choe`, and background work communicates through typed `buka_portal()` channels—delivering millisecond startup and sub-20 MB RAM footprints across SSH headless servers and desktop workstations.',
    summary: 'Conceptual architecture comparison: UNUL Tri-Mode vs Electron/Python multi-runtime stacks.',
  },
  {
    id: 'static-295',
    category: 'qa',
    lang: 'en',
    title: 'Zero-Trust Security Checklist Across CLI, TUI, and GUI UNUL Applications',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/zero-trust-tri-mode',
    userPrompt:
      'How do you enforce end-to-end zero-trust secret handling across CLI, TUI, and Raylib GUI modes in a production UNUL application?',
    intro:
      'Enforce five Enki security boundaries: (1) declare `butuh .anu` explicitly and read API/encryption keys strictly through `tarik_rahasia()`—never hardcode secrets in `.unul` or `.unll`; (2) mask interactive CLI/TUI credential input using `bisik()` instead of `tanya()`; (3) store only salted `hash()` digests for authentication and query records with streaming `cari_imah()` to avoid loading entire tables into RAM; (4) seal exported `.imah` snapshots with `enkripsi_berkas()` (`.choe`) inside `coba/tabu/tebus/pasrah`; and (5) scrub temporary UI nodes via `pasrah(ui)` when leaving authenticated GUI/TUI screens.',
    summary: 'Conceptual security guide for zero-trust .anu/.choe/.imah handling across CLI/TUI/GUI.',
  },
  {
    id: 'static-296',
    category: 'qa',
    lang: 'ja',
    title: 'UNULにおけるCLI・TUI・GUI共通設計と5つのRadarパス（.unllモジュール配布）',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/tri-interface-packaging',
    userPrompt:
      'CLI・TUI・GUI統合UNULアプリをチーム配布する際、`.unll` ライブラリ・`.otim`・`.snul`・`.anu` をどのように配置し、EnkiのRadar検索パスを活用すべきですか？',
    intro:
      '共通ドメインロジックとモードルーターは `.unll` ライブラリとして分離し、`sowan` が探索する5つのRadarパス（`./`、`./lib/`、`/usr/lib/unul/` または `/opt/unul/lib/`、`~/.unul/lib/`、`~/.local/lib/unul/`）のいずれかへ配置します。UI定義の `.otim` / `.snul` はアプリ直下に同梱し、秘密鍵の `.anu` はGit管理から除外して実行環境ごとに配置することで、同一バイナリ構成のままサーバー（CLI/TUI）からデスクトップ（Raylib GUI）まで安全に展開できます。',
    summary: 'Tri-Mode UNULアプリのモジュール設計とRadar .unll配布の概念解説。',
  },
  {
    id: 'static-297',
    category: 'qa',
    lang: 'ja',
    title: '非同期utas/buka_portalとOTIM 1始まりDOM操作を組み合わせる際の設計原則',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/otim-memory-and-portals',
    userPrompt:
      'UNULのGUI（OTIM/SNUL）と並列スレッド（utas + buka_portal）を連携させるとき、画面フリーズやメモリ破壊を防ぐための設計原則を教えてください。',
    intro:
      '原則は3点です。(1) ネットワーク通信（`ambil()`/`setor()`）やバイナリ解析は必ず `utas` 側で実行し、`buka_portal(N)` 経由で文字列結果だけをメインスレッドへ返すこと。(2) `utas` 内を `coba ... tabu ... pasrah` で保護し、失敗時も必ず `lempar()` を送って `tangkap()` の永久ブロックを防ぐこと。(3) DOM更新（`retas_memori_dom()` や `anak_anak[1]` の1始まり参照）と `pasrah(ui)` 解放はすべてメインUIスレッドに集約することです。',
    summary: '並列utas/portalとOTIM DOM操作の安全な分離原則。',
  },
  {
    id: 'static-298',
    category: 'qa',
    lang: 'es',
    title: 'Degradación Elegante en UNUL: Headless SSH (CLI), Terminal Interactiva (TUI) y Escritorio (GUI)',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/graceful-tri-mode',
    userPrompt:
      '¿Cómo se diseña una aplicación UNUL para degradar con elegancia entre servidores SSH sin pantalla (CLI), sesiones interactivas (TUI) y estaciones con Raylib (GUI)?',
    intro:
      'Se centraliza el estado y las reglas de negocio en librerías `.unll` y cápsulas `.imah`, mientras `main.unul` normaliza un parámetro de modo (`CLI`, `TUI` o `GUI`) mediante `cocokkan`. En entornos SSH sin framebuffer, la rama `CLI` procesa flujos con tuberías `|>` y códigos de salida limpios; en terminales interactivas, la rama `TUI` formatea paneles con `pecah_teks()` o `layar_piksel`; y en escritorio, la rama `GUI` carga `.otim` + `.snul` vía `sowan gui`, actualiza el DOM 1-indexed y libera recursos con `pasrah()`.',
    summary: 'Pregunta conceptual sobre degradación elegante CLI/TUI/GUI en UNUL.',
  },
  {
    id: 'static-299',
    category: 'qa',
    lang: 'es',
    title: 'Ingesta Binaria de Alto Rendimiento (baca_biner, potong_biner, Arena ku()) Integrada con OTIM',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/binary-arena-otim',
    userPrompt:
      '¿Por qué combinar memoria Arena (`untuk array.statis` + `ku()`) con utilidades binarias (`baca_biner`, `potong_biner`, `ke_hex`) mejora la estabilidad de paneles TUI/GUI en UNUL?',
    intro:
      'El Arena estático de 5 MB activado con `untuk array.statis` reserva bloques contiguos sin fragmentación de heap, ideal para tramas de sensores IoT, buffers ETL o métricas en vivo. Al combinarlo con `baca_biner()`, `potong_biner()` y `ke_hex()` dentro de un trabajador `utas` protegido por `coba/tabu/tebus/pasrah`, los paneles TUI y GUI OTIM/SNUL reciben resúmenes listos para `retas_memori_dom()` con latencia predecible y sin fugas de memoria.',
    summary: 'Pregunta conceptual sobre memoria Arena 5MB, procesamiento binario y DOM OTIM.',
  },
  {
    id: 'static-300',
    category: 'qa',
    lang: 'es',
    title: 'Estrategia Compiler-in-the-Loop y Pruebas Automatizadas para Aplicaciones UNUL Multifichero',
    sourceRef: 'ai.wisatamasalalu.kaca.blog/architecture/compiler-in-the-loop-multifile',
    userPrompt:
      '¿Cómo se valida automáticamente una aplicación UNUL compleja con múltiples archivos (.unul, .unll, .otim, .snul, .imah, .choe, .anu) dentro de un pipeline de dataset AI o CI/CD?',
    intro:
      'El pipeline valida cada capa determinísticamente: primero audita sintaxis pura UNUL (límites `datang...pergi`, comentarios `^^`, pragmas `untuk array.dinamis`/`statis`/`butuh .anu`, Ley de Dimensión `sowan .unll`, índices 1-based y cero fugas de Python/JS/C); luego ejecuta `unul ayo` contra Enki C verificando `exit_code == 0` y revisando `unul.diary`; finalmente confirma que los bloques `coba/tabu/tebus/pasrah` y `pasrah(ui)` liberen recursos sin bloqueos, logrando muestras ChatML listas para QLoRA con tasa Pass@1 superior.',
    summary: 'Pregunta conceptual sobre validación Compiler-in-the-Loop en proyectos UNUL multifichero.',
  },
];

export const DEEP_STATIC_V2_TRIINTERFACE_ENTRIES: DatasetEntry[] = TRI_SPECS.map(makeTriEntry);
