export type V7Pillar =
  | 'tui_canvas_sim'
  | 'blob_stego_crypto'
  | 'os_devops_rest'
  | 'metaprog_dsl_pipe'
  | 'enki_bugs_llvm';

export interface V7DomainBlueprint {
  key: string;
  pillar: V7Pillar;
  pillarLabelId: string;
  pillarLabelEn: string;
  pillarLabelJa: string;
  pillarLabelEs: string;
  nameId: string;
  nameEn: string;
  nameJa: string;
  nameEs: string;
  unllFile: string;
  otimFile: string;
  snulFile: string;
  dbFile: string;
  choeFile: string;
  envKey: string;
  featuredApis: string[];
  unllCode: string;
  otimCode: string;
  snulCode: string;
  coreCode: string;
  fullAppCode: string;
}

export const V7_BLUEPRINTS: V7DomainBlueprint[] = [
  // ==========================================================================
  // PILLAR 1: MINI-GAME TUI KANVAS, SIMULASI ACAK & AUDIO/VISUAL (4 Domains)
  // ==========================================================================
  {
    key: 'roguelike_gua',
    pillar: 'tui_canvas_sim',
    pillarLabelId: 'Mini-Game TUI Kanvas & Prosedural',
    pillarLabelEn: 'TUI Canvas Mini-Game & Procedural Gen',
    pillarLabelJa: 'TUIキャンバスミニゲーム・手続き生成',
    pillarLabelEs: 'Minijuego TUI de Lienzo y Generación Procedural',
    nameId: 'Roguelike Dungeon Crawler Gua Enki',
    nameEn: 'Gua Enki Procedural Roguelike Dungeon Crawler',
    nameJa: '手続き生成ローグライク「グア・エンキ」',
    nameEs: 'Roguelike Procedural de Mazmorras Gua Enki',
    unllFile: 'lib/gua_enki.unll',
    otimFile: 'gua_enki.otim',
    snulFile: 'gua_enki.snul',
    dbFile: 'gua_enki.imah',
    choeFile: 'simpan_gua.choe',
    envKey: 'SEGEL_SKOR_GUA',
    featuredApis: [
      'layar_alternatif_buka',
      'layar_kursor',
      'layar_cetak',
      'layar_piksel',
      'layar_baca_tombol',
      'acak',
      'henti',
      'terus',
      'ambil_array',
      'tambah_array',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/gua_enki.unll — Mesin kerusakan & generator ruangan Gua Enki
ciptakan fungsi hitung_serangan(daya_dasar, acak_kritis) maka
    jika acak_kritis >= 9 maka
        pulang bulatkan(daya_dasar * 1.75)
    putus
    pulang daya_dasar
putus

ciptakan fungsi status_pahlawan(nyawa_hp) maka
    jika nyawa_hp <= 0 maka
        pulang "GUGUR"
    lain jika nyawa_hp <= 25 maka
        pulang "KRITIS"
    lain maka
        pulang "SIAGA"
    putus
putus`,
    otimCode: `#!datang
<wadah id="gua_akar" arah="kolom">
    <judul id="gua_judul">GUA ENKI — ROGUELIKE TUI KANVAS & MINIMAP RAYLIB</judul>
    <wadah id="gua_hud" arah="baris">
        <teks id="gua_hp">HP: 100/100</teks>
        <teks id="gua_lantai">LANTAI: 1 | EMAS: 0</teks>
    </wadah>
    <wadah_dinamis id="peta_gua"></wadah_dinamis>
    <wadah id="gua_aksi" arah="baris">
        <tombol id="btn_langkah">GERAK KANAN</tombol>
        <tombol id="btn_simpan_gua">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@gua_akar { latar: #090D16FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@gua_judul { warna: #F59E0BFF; ukuran_huruf: 20; }
@gua_hud { latar: #141B2DFF; susunan: baris; jarak: 16; ruang_dalam: 10; }
@peta_gua { latar: #0F172AFF; ruang_dalam: 12; }
@btn_simpan_gua { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/gua_enki.unll"

takdir.soft inventaris = ["Obor", "Pedang Perunggu"]
tambah_array(inventaris, "Ramuan Hijau")
takdir.soft senjata = ambil_array(inventaris, 2)
takdir.soft nyawa = 85
takdir.soft emas = 0
takdir.soft px = 6
takdir.soft py = 4

layar_alternatif_buka()
layar_bersih()
effort 4 kali maka
    takdir.soft dadu = acak(1, 10)
    jika dadu == 1 maka
        terus
    putus
    takdir.soft lukai = hitung_serangan(14, dadu)
    emas = emas + 25
    layar_kursor(px, py)
    layar_cetak("@")
    layar_piksel(px + 2, py, "penuh", "#F59E0B")
    takdir.soft tombol = layar_baca_tombol()
    jika tombol == "ESC" maka
        henti
    putus
    px = px + 1
putus
layar_alternatif_tutup()

takdir.soft kondisi = status_pahlawan(nyawa)
tanam_imah("gua_enki.imah", "pahlawan.senjata", senjata)
tanam_imah("gua_enki.imah", "pahlawan.emas", emas)
takdir.soft arsip_emas = tarik_imah("gua_enki.imah", "pahlawan.emas")
ketik("[GUA-ENKI] Status=" + kondisi + " | Senjata=" + senjata + " | Emas=" + arsip_emas)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/gua_enki.unll"

takdir.hard SEGEL = tarik_rahasia("SEGEL_SKOR_GUA")
takdir.soft peta_baris = [1, 0, 0, 2, 1]
takdir.soft inventaris = ["Obor", "Belati Enki"]
tambah_array(inventaris, "Relik Kuno")
takdir.soft nyawa = 72
takdir.soft lantai = 3
takdir.soft dadu = acak(1, 10)
takdir.soft serangan = hitung_serangan(18, dadu)
takdir.soft kondisi = status_pahlawan(nyawa)
takdir.soft item_aktif = ambil_array(inventaris, 3)

layar_alternatif_buka()
layar_bersih()
layar_kursor(4, 2)
layar_cetak("=== GUA ENKI LANTAI " + lantai + " ===")
layar_kursor(8, 5)
layar_cetak("@")
layar_piksel(12, 5, "penuh", "#F59E0B")
takdir.soft tombol = layar_baca_tombol()
layar_alternatif_tutup()

coba
    tanam_imah("gua_enki.imah", "sesi.lantai", lantai)
    tanam_imah("gua_enki.imah", "sesi.item", item_aktif)
    ekspor({ "lantai": lantai, "hp": nyawa, "serangan": serangan, "status": kondisi }, "gua_enki.imah")
    enkripsi_berkas("gua_enki.imah", SEGEL, "simpan_gua.choe")
tabu
    ketik("[TABU] Penyegelan progres Gua Enki tertahan.")
tebus
    ketik("[TEBUS] Kanvas terminal & pegangan berkas ditutup rapi.")
pasrah

takdir.soft ui = muat_otim("gua_enki.otim")
takdir.soft gaya = muat_snul("gua_enki.snul")
retas_memori_dom(ui, "gua_hp", "HP: " + nyawa + " (" + kondisi + ")")
retas_memori_dom(ui, "gua_lantai", "LANTAI " + lantai + " | ITEM: " + item_aktif)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Gua Enki Roguelike")
ketik("[CLI-GUA] Tombol=" + tombol + " | Serangan=" + serangan + " | Peta=" + peta_baris)
pergi`,
  },
  {
    key: 'conway_bioma',
    pillar: 'tui_canvas_sim',
    pillarLabelId: 'Simulasi Automata Seluler TUI',
    pillarLabelEn: 'TUI Cellular Automaton Simulation',
    pillarLabelJa: 'TUIセル・オートマトンシミュレーション',
    pillarLabelEs: 'Simulación TUI de Autómata Celular',
    nameId: 'Automata Seluler Bioma Conway TUI',
    nameEn: 'Conway Biome TUI Cellular Automaton',
    nameJa: 'コンウェイ生態系TUIセル・オートマトン',
    nameEs: 'Autómata Celular Bioma de Conway en TUI',
    unllFile: 'lib/bioma_conway.unll',
    otimFile: 'bioma_conway.otim',
    snulFile: 'bioma_conway.snul',
    dbFile: 'bioma_conway.imah',
    choeFile: 'snapshot_bioma.choe',
    envKey: 'KUNCI_BIOMA_SIM',
    featuredApis: [
      'layar_alternatif_buka',
      'layar_kursor',
      'layar_cetak',
      'layar_piksel',
      'layar_baca_tombol',
      'acak',
      'bulatkan',
      'ambil_array',
      'tambah_array',
      'terus',
      'henti',
    ],
    unllCode: `^^ lib/bioma_conway.unll — Aturan kelahiran & kelangsungan sel Conway (B3/S23)
ciptakan fungsi generasi_sel(hidup_sekarang, jumlah_tetangga) maka
    jika hidup_sekarang == 1 maka
        jika jumlah_tetangga == 2 atau jumlah_tetangga == 3 maka
            pulang 1
        putus
        pulang 0
    putus
    jika jumlah_tetangga == 3 maka
        pulang 1
    putus
    pulang 0
putus`,
    otimCode: `#!datang
<wadah id="bio_akar" arah="kolom">
    <judul id="bio_judul">BIOMA CONWAY — AUTOMATA SELULER TUI & RAYLIB</judul>
    <wadah id="bio_hud" arah="baris">
        <teks id="bio_gen">GENERASI: 0</teks>
        <teks id="bio_pop">POPULASI AKTIF: 0</teks>
    </wadah>
    <wadah_dinamis id="kisi_bioma"></wadah_dinamis>
    <wadah id="bio_aksi" arah="baris">
        <tombol id="btn_step">LANGKAH +1</tombol>
        <tombol id="btn_bekukan">BEKUKAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@bio_akar { latar: #06120EFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@bio_judul { warna: #34D399FF; ukuran_huruf: 20; }
@bio_hud { latar: #0C241CFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@kisi_bioma { latar: #091B15FF; ruang_dalam: 12; }
@btn_bekukan { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/bioma_conway.unll"

takdir.soft koloni = [1, 0, 1, 1, 0]
tambah_array(koloni, 1)
takdir.soft populasi = 0
takdir.soft gen = 1

layar_alternatif_buka()
layar_bersih()
siklus selama gen <= 5 maka
    takdir.soft tetangga = acak(1, 4)
    takdir.soft sel_awal = ambil_array(koloni, 1)
    takdir.soft sel_baru = generasi_sel(sel_awal, tetangga)
    jika sel_baru == 0 maka
        gen = gen + 1
        terus
    putus
    populasi = populasi + 1
    layar_kursor(gen * 3, 4)
    layar_cetak("#")
    layar_piksel(gen * 3, 5, "penuh", "#34D399")
    jeda(60)
    gen = gen + 1
putus
layar_alternatif_tutup()

takdir.soft rasio = bulatkan((populasi * 100) / 5)
tanam_imah("bioma_conway.imah", "simulasi.populasi", populasi)
ketik("[CONWAY] Populasi=" + populasi + " | Rasio=" + rasio + "%")
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/bioma_conway.unll"

takdir.hard KUNCI_SIM = tarik_rahasia("KUNCI_BIOMA_SIM")
takdir.soft pola_glider = [0, 1, 0, 0, 0, 1, 1, 1, 1]
takdir.soft riwayat = ["Gen-1", "Gen-2"]
tambah_array(riwayat, "Gen-3")
takdir.soft tetangga = acak(2, 4)
takdir.soft sel_berikut = generasi_sel(1, tetangga)
takdir.soft kepadatan = bulatkan((sel_berikut + 4) * 18.5)
takdir.soft label_gen = ambil_array(riwayat, 3)

layar_alternatif_buka()
layar_bersih()
layar_kursor(3, 2)
layar_cetak("AUTOMATA CONWAY :: " + label_gen)
layar_piksel(6, 4, "penuh", "#34D399")
takdir.soft tekan = layar_baca_tombol()
layar_alternatif_tutup()

coba
    tanam_imah("bioma_conway.imah", "glider.generasi", label_gen)
    ekspor({ "gen": label_gen, "sel": sel_berikut, "kepadatan": kepadatan }, "bioma_conway.imah")
    enkripsi_berkas("bioma_conway.imah", KUNCI_SIM, "snapshot_bioma.choe")
tabu
    ketik("[TABU] Gagal membekukan snapshot bioma.")
tebus
    ketik("[TEBUS] Siklus Conway selesai bersih.")
pasrah

takdir.soft ui = muat_otim("bioma_conway.otim")
takdir.soft gaya = muat_snul("bioma_conway.snul")
retas_memori_dom(ui, "bio_gen", "GENERASI: " + label_gen)
retas_memori_dom(ui, "bio_pop", "KEPADATAN: " + kepadatan + "%")
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Automata Seluler Conway")
ketik("[CLI-CONWAY] Glider=" + pola_glider + " | Tombol=" + tekan)
pergi`,
  },
  {
    key: 'sequencer_chiptune',
    pillar: 'tui_canvas_sim',
    pillarLabelId: 'Sequencer Audio & Visualizer TUI',
    pillarLabelEn: 'TUI Chiptune Sequencer & Visualizer',
    pillarLabelJa: 'TUIチップチューンシーケンサー＆ビジュアライザー',
    pillarLabelEs: 'Secuenciador Chiptune y Visualizador TUI',
    nameId: 'Sequencer Chiptune 16-Step TUI & Visualizer',
    nameEn: '16-Step Chiptune TUI Sequencer & Visualizer',
    nameJa: '16ステップ・チップチューンTUIシーケンサー',
    nameEs: 'Secuenciador Chiptune de 16 Pasos en TUI',
    unllFile: 'lib/sequencer_step.unll',
    otimFile: 'sequencer.otim',
    snulFile: 'sequencer.snul',
    dbFile: 'sequencer.imah',
    choeFile: 'rekaman_pola.choe',
    envKey: 'KUNCI_STUDIO_CHIP',
    featuredApis: [
      'ambil_array',
      'bulatkan',
      'jeda',
      'layar_alternatif_buka',
      'layar_kursor',
      'layar_cetak',
      'layar_piksel',
      'layar_baca_tombol',
      'acak',
      'ke_hex',
      'waktu',
    ],
    unllCode: `^^ lib/sequencer_step.unll — Kalkulator interval BPM 16-step & velositas nada
ciptakan fungsi interval_step_ms(bpm) maka
    jika bpm <= 0 maka
        pulang 125
    putus
    pulang bulatkan(15000 / bpm)
putus

ciptakan fungsi nama_nada_step(kode) maka
    cocokkan kode maka
        kasus 1 maka
            pulang "C4-KICK"
        putus
        kasus 2 maka
            pulang "E4-SNARE"
        putus
        lain maka
            pulang "G4-HIHAT"
        putus
    putus
putus`,
    otimCode: `#!datang
<wadah id="seq_akar" arah="kolom">
    <judul id="seq_judul">SEQUENCER CHIPTUNE 16-STEP — TUI & RAYLIB MIXER</judul>
    <wadah id="seq_hud" arah="baris">
        <teks id="seq_bpm">TEMPO: 128 BPM</teks>
        <teks id="seq_step">STEP AKTIF: 01/16</teks>
    </wadah>
    <wadah_dinamis id="jalur_step"></wadah_dinamis>
    <wadah id="seq_aksi" arah="baris">
        <tombol id="btn_putar">PUTAR POLA</tombol>
        <tombol id="btn_ekspor_seq">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@seq_akar { latar: #12091CFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@seq_judul { warna: #E879F9FF; ukuran_huruf: 20; }
@seq_hud { latar: #221133FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@jalur_step { latar: #190C26FF; ruang_dalam: 12; }
@btn_ekspor_seq { latar: #C026D3FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/sequencer_step.unll"

takdir.soft pola_ketukan = [1, 0, 3, 0, 2, 0, 3, 1]
takdir.soft bpm = 128
takdir.soft jeda_ms = interval_step_ms(bpm)
takdir.soft stempel = waktu()

layar_alternatif_buka()
layar_bersih()
takdir.soft langkah = 1
effort 4 kali maka
    takdir.soft kode = acak(1, 3)
    takdir.soft nada = nama_nada_step(kode)
    layar_kursor(langkah * 5, 3)
    layar_cetak(nada)
    layar_piksel(langkah * 5, 5, "penuh", "#E879F9")
    jeda(50)
    langkah = langkah + 1
putus
layar_alternatif_tutup()

tanam_imah("sequencer.imah", "pola.bpm", bpm)
tanam_imah("sequencer.imah", "pola.stempel", stempel)
ketik("[SEQ] BPM=" + bpm + " | StepMs=" + jeda_ms + " | HexBPM=" + ke_hex(bpm) + " | Pola=" + pola_ketukan)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/sequencer_step.unll"

takdir.hard KUNCI_STUDIO = tarik_rahasia("KUNCI_STUDIO_CHIP")
takdir.soft pola_arena = [1, 3, 2, 3, 1, 2, 3, 1]
takdir.soft trek = ["Bassline", "Lead-8bit"]
tambah_array(trek, "Percussion")
takdir.soft bpm = 140
takdir.soft step_ms = interval_step_ms(bpm)
takdir.soft nada_utama = nama_nada_step(2)
takdir.soft trek_aktif = ambil_array(trek, 2)

layar_alternatif_buka()
layar_bersih()
layar_kursor(2, 2)
layar_cetak("CHIPTUNE 16-STEP :: " + bpm + " BPM (" + step_ms + "ms)")
layar_piksel(10, 4, "penuh", "#E879F9")
takdir.soft kontrol = layar_baca_tombol()
layar_alternatif_tutup()

coba
    tanam_imah("sequencer.imah", "proyek.trek", trek_aktif)
    ekspor({ "bpm": bpm, "step_ms": step_ms, "nada": nada_utama, "epoch": waktu() }, "sequencer.imah")
    enkripsi_berkas("sequencer.imah", KUNCI_STUDIO, "rekaman_pola.choe")
tabu
    ketik("[TABU] Penyimpanan proyek sequencer gagal.")
tebus
    ketik("[TEBUS] Kanal audio TUI dibebaskan.")
pasrah

takdir.soft ui = muat_otim("sequencer.otim")
takdir.soft gaya = muat_snul("sequencer.snul")
retas_memori_dom(ui, "seq_bpm", "TEMPO: " + bpm + " BPM (" + step_ms + "ms)")
retas_memori_dom(ui, "seq_step", "TREK: " + trek_aktif + " | " + nada_utama)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Chiptune 16-Step Sequencer")
ketik("[CLI-SEQ] Arena=" + pola_arena + " | Kontrol=" + kontrol)
pergi`,
  },
  {
    key: 'menara_gelombang',
    pillar: 'tui_canvas_sim',
    pillarLabelId: 'Simulasi Pertahanan Menara & Boid',
    pillarLabelEn: 'Tower Defense & Boid Swarm Simulation',
    pillarLabelJa: 'タワーディフェンス・ボイド群シミュレーション',
    pillarLabelEs: 'Simulación de Defensa de Torres y Enjambre Boid',
    nameId: 'Simulasi Pertahanan Menara & Boid Enki',
    nameEn: 'Enki Tower Defense & Boid Swarm Engine',
    nameJa: 'エンキ・タワーディフェンス＆ボイド群エンジン',
    nameEs: 'Motor de Defensa de Torres y Enjambre Boid',
    unllFile: 'lib/menara_boid.unll',
    otimFile: 'menara_boid.otim',
    snulFile: 'menara_boid.snul',
    dbFile: 'menara_boid.imah',
    choeFile: 'papan_menara.choe',
    envKey: 'KUNCI_MENARA_TD',
    featuredApis: [
      'layar_alternatif_buka',
      'layar_kursor',
      'layar_cetak',
      'layar_piksel',
      'layar_baca_tombol',
      'acak',
      'bulatkan',
      'ambil_array',
      'tambah_array',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/menara_boid.unll — Penghitung vektor kawanan boid & kerusakan menara
ciptakan fungsi skor_gelombang(musuh_tumbang, sisa_benteng) maka
    pulang bulatkan((musuh_tumbang * 35) + (sisa_benteng * 12.5))
putus

ciptakan fungsi status_benteng(nyawa_benteng) maka
    jika nyawa_benteng <= 0 maka
        pulang "RUNTUH"
    lain jika nyawa_benteng < 40 maka
        pulang "TERANCAM"
    lain maka
        pulang "KOKOH"
    putus
putus`,
    otimCode: `#!datang
<wadah id="td_akar" arah="kolom">
    <judul id="td_judul">PERTAHANAN MENARA & BOID — TUI KANVAS + RAYLIB</judul>
    <wadah id="td_hud" arah="baris">
        <teks id="td_gelombang">GELOMBANG: 1 | BENTENG: 100%</teks>
        <teks id="td_skor">SKOR: 0</teks>
    </wadah>
    <wadah_dinamis id="medan_menara"></wadah_dinamis>
    <wadah id="td_aksi" arah="baris">
        <tombol id="btn_bangun">BANGUN MENARA</tombol>
        <tombol id="btn_simpan_td">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@td_akar { latar: #0B1221FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@td_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@td_hud { latar: #14223BFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@medan_menara { latar: #0F1A2EFF; ruang_dalam: 12; }
@btn_simpan_td { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/menara_boid.unll"

takdir.soft menara = ["Busur-01", "Meriam-02"]
tambah_array(menara, "Tesla-03")
takdir.soft aktif = ambil_array(menara, 3)
takdir.soft benteng = 76
takdir.soft tumbang = 0

layar_alternatif_buka()
layar_bersih()
effort 5 kali maka
    takdir.soft bx = acak(4, 24)
    takdir.soft by = acak(2, 8)
    layar_kursor(bx, by)
    layar_cetak(">")
    layar_piksel(bx, by + 1, "penuh", "#38BDF8")
    tumbang = tumbang + 2
putus
layar_alternatif_tutup()

takdir.soft skor = skor_gelombang(tumbang, benteng)
takdir.soft status = status_benteng(benteng)
tanam_imah("menara_boid.imah", "papan.skor_tertinggi", skor)
ketik("[MENARA] Aktif=" + aktif + " | Status=" + status + " | Skor=" + skor)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/menara_boid.unll"

takdir.hard KUNCI_TD = tarik_rahasia("KUNCI_MENARA_TD")
takdir.soft koordinat_jalur = [2, 6, 10, 14, 18]
takdir.soft menara = ["Panah-Utara", "Artileri-Timur"]
tambah_array(menara, "Menara-Kilat")
takdir.soft benteng = 82
takdir.soft musuh = 14
takdir.soft skor = skor_gelombang(musuh, benteng)
takdir.soft status = status_benteng(benteng)
takdir.soft andalan = ambil_array(menara, 3)

layar_alternatif_buka()
layar_bersih()
layar_kursor(4, 2)
layar_cetak("MENARA BOID :: " + andalan + " | SKOR " + skor)
layar_piksel(14, 4, "penuh", "#38BDF8")
takdir.soft tombol = layar_baca_tombol()
layar_alternatif_tutup()

coba
    tanam_imah("menara_boid.imah", "rekord.menara", andalan)
    ekspor({ "skor": skor, "benteng": benteng, "status": status }, "menara_boid.imah")
    enkripsi_berkas("menara_boid.imah", KUNCI_TD, "papan_menara.choe")
tabu
    ketik("[TABU] Penyimpanan papan skor menara gagal.")
tebus
    ketik("[TEBUS] Arena simulasi boid dibersihkan.")
pasrah

takdir.soft ui = muat_otim("menara_boid.otim")
takdir.soft gaya = muat_snul("menara_boid.snul")
retas_memori_dom(ui, "td_gelombang", "BENTENG: " + benteng + "% (" + status + ")")
retas_memori_dom(ui, "td_skor", "SKOR: " + skor + " | " + andalan)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Pertahanan Menara & Boid")
ketik("[CLI-TD] Jalur=" + koordinat_jalur + " | Tombol=" + tombol)
pergi`,
  },

  // ==========================================================================
  // PILLAR 2: STEGANOGRAFI ENKI_BLOB, CIPHER ASCII & KRIPTO RAM (4 Domains)
  // ==========================================================================
  {
    key: 'stego_polyglot',
    pillar: 'blob_stego_crypto',
    pillarLabelId: 'Steganografi ENKI_BLOB & Polyglot',
    pillarLabelEn: 'ENKI_BLOB Binary Steganography & Polyglot',
    pillarLabelJa: 'ENKI_BLOBバイナリステガノグラフィ',
    pillarLabelEs: 'Esteganografía Binaria ENKI_BLOB y Políglota',
    nameId: 'Mesin Steganografi PNG/BMP Polyglot ENKI_BLOB',
    nameEn: 'ENKI_BLOB PNG/BMP Polyglot Steganography Engine',
    nameJa: 'ENKI_BLOB PNG/BMPポリグロット・ステガノグラフィ機',
    nameEs: 'Motor Esteganográfico Políglota PNG/BMP con ENKI_BLOB',
    unllFile: 'lib/stego_blob.unll',
    otimFile: 'stego_blob.otim',
    snulFile: 'stego_blob.snul',
    dbFile: 'stego_blob.imah',
    choeFile: 'manifest_stego.choe',
    envKey: 'KUNCI_STEGO_BLOB',
    featuredApis: [
      'baca_biner',
      'tulis_biner',
      'panjang_biner',
      'potong_biner',
      'gabung_biner',
      'ke_base64',
      'dari_base64',
      'hash',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/stego_blob.unll — Validasi kapasitas pembawa gambar & offset ekstraksi
ciptakan fungsi cek_kapasitas_stego(ukuran_carrier, ukuran_muatan) maka
    jika ukuran_carrier < 64 maka
        pulang "CARRIER-TERLALU-KECIL"
    putus
    jika ukuran_muatan > ukuran_carrier maka
        pulang "MUATAN-MELEBIHI-BATAS"
    putus
    pulang "LAYAK-SISIP"
putus`,
    otimCode: `#!datang
<wadah id="stg_akar" arah="kolom">
    <judul id="stg_judul">STEGANOGRAFI ENKI_BLOB — SISIP & EKSTRAK POLYGLOT</judul>
    <wadah id="stg_hud" arah="baris">
        <teks id="stg_offset">OFFSET CARRIER: 0 BYTE</teks>
        <teks id="stg_hash">INTEGRITAS: SIAGA</teks>
    </wadah>
    <wadah_dinamis id="log_blob"></wadah_dinamis>
    <wadah id="stg_aksi" arah="baris">
        <tombol id="btn_sisip">GABUNG BLOB</tombol>
        <tombol id="btn_ekstrak">POTONG & PULIHKAN</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@stg_akar { latar: #0C0F1AFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@stg_judul { warna: #818CF8FF; ukuran_huruf: 20; }
@stg_hud { latar: #171D33FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@log_blob { latar: #111526FF; ruang_dalam: 12; }
@btn_ekstrak { latar: #4F46E5FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
sowan "lib/stego_blob.unll"

takdir.soft gambar = baca_biner("sampul.png")
takdir.soft muatan_b64 = ke_base64("Pesan rahasia dimensi Enki")
takdir.soft muatan_blob = dari_base64(muatan_b64)
takdir.soft ukuran_awal = panjang_biner(gambar)
takdir.soft ukuran_pesan = panjang_biner(muatan_blob)
takdir.soft kelayakan = cek_kapasitas_stego(4096, 128)

takdir.soft polyglot = gabung_biner(gambar, muatan_blob)
tulis_biner("keluaran_stego.png", polyglot)
takdir.soft pulih = potong_biner(polyglot, 64, 128)
takdir.soft sidik = hash(muatan_b64)

tanam_imah("stego_blob.imah", "terakhir.kelayakan", kelayakan)
tanam_imah("stego_blob.imah", "terakhir.sidik", sidik)
takdir.soft cek_db = tarik_imah("stego_blob.imah", "terakhir.sidik")
ketik("[STEGO] Status=" + kelayakan + " | Carrier=" + ukuran_awal + " | Muatan=" + ukuran_pesan + " | Pulih=" + pulih + " | Hash=" + cek_db)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/stego_blob.unll"

takdir.hard KUNCI_STG = tarik_rahasia("KUNCI_STEGO_BLOB")
takdir.soft carrier = baca_biner("aset_sampul.png")
takdir.soft pesan_sandi = enkripsi("KOORDINAT-ARKIPELAGO-09", KUNCI_STG)
takdir.soft b64 = ke_base64(pesan_sandi)
takdir.soft blob_pesan = dari_base64(b64)
takdir.soft gabungan = gabung_biner(carrier, blob_pesan)
takdir.soft total_byte = panjang_biner(gabungan)
takdir.soft potongan = potong_biner(gabungan, 32, 64)
takdir.soft kelayakan = cek_kapasitas_stego(2048, 64)

coba
    tulis_biner("polyglot_tersegel.png", gabungan)
    tanam_imah("stego_blob.imah", "polyglot.kelayakan", kelayakan)
    ekspor({ "kelayakan": kelayakan, "b64": b64, "sidik": hash(b64) }, "stego_blob.imah")
    enkripsi_berkas("stego_blob.imah", KUNCI_STG, "manifest_stego.choe")
tabu
    ketik("[TABU] Operasi biner steganografi gagal.")
tebus
    ketik("[TEBUS] Buffer ENKI_BLOB dibersihkan dari RAM.")
pasrah

takdir.soft ui = muat_otim("stego_blob.otim")
takdir.soft gaya = muat_snul("stego_blob.snul")
retas_memori_dom(ui, "stg_offset", "KELAYAKAN: " + kelayakan)
retas_memori_dom(ui, "stg_hash", "TOTAL BLOB: " + total_byte)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Steganografi Polyglot ENKI_BLOB")
ketik("[CLI-STEGO] Potongan=" + potongan + " | Dekrip=" + dekripsi(pesan_sandi, KUNCI_STG))
pergi`,
  },
  {
    key: 'cipher_ascii_udang',
    pillar: 'blob_stego_crypto',
    pillarLabelId: 'Cipher ASCII, Udang & Konversi Radix',
    pillarLabelEn: 'ASCII-Udang Cipher & Multi-Radix Codec',
    pillarLabelJa: 'ASCII・ウダン暗号＆多基数コーデック',
    pillarLabelEs: 'Cifrado ASCII-Udang y Códec Multirádix',
    nameId: 'Mesin Cipher ASCII-Udang & Checksum Multi-Radix',
    nameEn: 'ASCII-Udang Cipher & Multi-Radix Protocol Checksum',
    nameJa: 'ASCII-ウダン暗号・多基数チェックサム変換器',
    nameEs: 'Cifrador ASCII-Udang y Checksum Multirádix',
    unllFile: 'lib/cipher_ascii.unll',
    otimFile: 'cipher_ascii.otim',
    snulFile: 'cipher_ascii.snul',
    dbFile: 'cipher_ascii.imah',
    choeFile: 'kunci_cipher.choe',
    envKey: 'GARAM_CIPHER_ASCII',
    featuredApis: [
      'ke_ascii',
      'dari_ascii',
      'udang',
      'ke_hex',
      'ke_oktal',
      'ke_biner',
      'huruf_kecil',
      'huruf_besar',
      '|>',
      'enkripsi',
      'dekripsi',
    ],
    unllCode: `^^ lib/cipher_ascii.unll — Pergeseran karakter ASCII & validasi kode cetak
ciptakan fungsi geser_ascii_aman(kode_char, geser) maka
    takdir.soft baru = kode_char + geser
    jika baru > 122 maka
        pulang baru - 26
    putus
    pulang baru
putus`,
    otimCode: `#!datang
<wadah id="cph_akar" arah="kolom">
    <judul id="cph_judul">CIPHER ASCII-UDANG & MULTI-RADIX ENKI</judul>
    <wadah id="cph_hud" arah="baris">
        <teks id="cph_radix">HEX / OKTAL / BINER</teks>
        <teks id="cph_hasil">HASIL SANDI: SIAGA</teks>
    </wadah>
    <wadah_dinamis id="tabel_radix"></wadah_dinamis>
    <wadah id="cph_aksi" arah="baris">
        <tombol id="btn_sandi">JALANKAN CIPHER</tombol>
        <tombol id="btn_arsip_cph">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@cph_akar { latar: #14100BFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@cph_judul { warna: #FB923CFF; ukuran_huruf: 20; }
@cph_hud { latar: #261C12FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@tabel_radix { latar: #1C150EFF; ruang_dalam: 12; }
@btn_arsip_cph { latar: #EA580CFF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
sowan "lib/cipher_ascii.unll"

takdir.soft teks_asli = "ENKI-PROTOKOL"
takdir.soft normal = teks_asli |> huruf_kecil() |> udang()
takdir.soft kode_awal = ke_ascii("e")
takdir.soft kode_geser = geser_ascii_aman(kode_awal, 3)
takdir.soft huruf_baru = dari_ascii(kode_geser)
takdir.soft heks = ke_hex(kode_geser)
takdir.soft oktal = ke_oktal(kode_geser)
takdir.soft biner = ke_biner(kode_geser)

tanam_imah("cipher_ascii.imah", "radix.hex", heks)
tanam_imah("cipher_ascii.imah", "radix.oktal", oktal)
tanam_imah("cipher_ascii.imah", "radix.biner", biner)
ketik("[CIPHER] Udang=" + normal + " | Char=" + huruf_baru + " | Hex=" + heks + " | Oct=" + oktal + " | Bin=" + biner)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/cipher_ascii.unll"

takdir.hard GARAM = tarik_rahasia("GARAM_CIPHER_ASCII")
takdir.soft masukan = "Sandi_Dimensi"
takdir.soft balik = masukan |> huruf_kecil() |> udang()
takdir.soft kode = ke_ascii("s")
takdir.soft geser = geser_ascii_aman(kode, 5)
takdir.soft simbol = dari_ascii(geser)
takdir.soft sandi_ram = enkripsi(balik, GARAM)
takdir.soft pulih_ram = dekripsi(sandi_ram, GARAM)
takdir.soft jejak_hex = ke_hex(geser)
takdir.soft jejak_oktal = ke_oktal(geser)
takdir.soft jejak_bin = ke_biner(geser)

coba
    tanam_imah("cipher_ascii.imah", "terakhir.simbol", simbol)
    ekspor({ "balik": balik, "hex": jejak_hex, "oktal": jejak_oktal, "biner": jejak_bin }, "cipher_ascii.imah")
    enkripsi_berkas("cipher_ascii.imah", GARAM, "kunci_cipher.choe")
tabu
    ketik("[TABU] Penyimpanan tabel cipher gagal.")
tebus
    ketik("[TEBUS] Kunci sesi ASCII-Udang dihapus.")
pasrah

takdir.soft ui = muat_otim("cipher_ascii.otim")
takdir.soft gaya = muat_snul("cipher_ascii.snul")
retas_memori_dom(ui, "cph_radix", jejak_hex + " | " + jejak_oktal + " | " + jejak_bin)
retas_memori_dom(ui, "cph_hasil", "UDANG: " + balik + " -> " + simbol)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Cipher ASCII-Udang Multi-Radix")
ketik("[CLI-CIPHER] PulihRAM=" + pulih_ram)
pergi`,
  },
  {
    key: 'token_ephemeral_ram',
    pillar: 'blob_stego_crypto',
    pillarLabelId: 'Brankas Token Kripto RAM & TTL',
    pillarLabelEn: 'Zero-Disk RAM Crypto Token & TTL Vault',
    pillarLabelJa: 'ゼロディスクRAM暗号トークン＆TTL金庫',
    pillarLabelEs: 'Bóveda de Tokens Criptográficos en RAM con TTL',
    nameId: 'Brankas Token Sesi Ephemeral Zero-Disk (RAM + TTL)',
    nameEn: 'Zero-Disk Ephemeral Session Token Vault (RAM + TTL)',
    nameJa: 'ゼロディスク一時セッショントークン金庫（RAM+TTL）',
    nameEs: 'Bóveda de Tokens Efímeros sin Disco (RAM + TTL)',
    unllFile: 'lib/token_ttl.unll',
    otimFile: 'token_ttl.otim',
    snulFile: 'token_ttl.snul',
    dbFile: 'token_ttl.imah',
    choeFile: 'audit_token.choe',
    envKey: 'KUNCI_SESI_RAM',
    featuredApis: [
      'enkripsi',
      'dekripsi',
      'waktu',
      'bisik',
      'hash',
      'tarik_rahasia',
      'tanam_imah',
      'tarik_imah',
      'ke_base64',
      'dari_base64',
    ],
    unllCode: `^^ lib/token_ttl.unll — Verifikasi masa berlaku token berbasis UNIX timestamp
ciptakan fungsi cek_kadaluarsa_token(waktu_buat, ttl_detik, waktu_kini) maka
    takdir.soft batas = waktu_buat + ttl_detik
    jika waktu_kini > batas maka
        pulang "KADALUARSA"
    putus
    pulang "VALID-AKTIF"
putus`,
    otimCode: `#!datang
<wadah id="tok_akar" arah="kolom">
    <judul id="tok_judul">TOKEN SESI EPHEMERAL — KRIPTO RAM & TTL EPOCH</judul>
    <wadah id="tok_hud" arah="baris">
        <teks id="tok_status">STATUS TOKEN: BELUM DIVERIFIKASI</teks>
        <teks id="tok_ttl">TTL: 900 DETIK</teks>
    </wadah>
    <wadah_dinamis id="daftar_sesi"></wadah_dinamis>
    <wadah id="tok_aksi" arah="baris">
        <tombol id="btn_terbit">TERBITKAN TOKEN</tombol>
        <tombol id="btn_audit_tok">SIMPAN AUDIT .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@tok_akar { latar: #08151BFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@tok_judul { warna: #22D3EEFF; ukuran_huruf: 20; }
@tok_hud { latar: #102630FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@daftar_sesi { latar: #0B1D26FF; ruang_dalam: 12; }
@btn_audit_tok { latar: #0891B2FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
butuh .anu
sowan "lib/token_ttl.unll"

takdir.hard KUNCI_RAM = tarik_rahasia("KUNCI_SESI_RAM")
takdir.soft pin = bisik("Masukkan PIN operator: ")
takdir.soft dibuat = waktu()
takdir.soft muatan = "uid=arsitek|pin_hash=" + hash(pin, KUNCI_RAM) + "|iat=" + dibuat
takdir.soft token_sandi = enkripsi(muatan, KUNCI_RAM)
takdir.soft token_b64 = ke_base64(token_sandi)
takdir.soft buka_b64 = dari_base64(token_b64)
takdir.soft pulih = dekripsi(buka_b64, KUNCI_RAM)
takdir.soft status = cek_kadaluarsa_token(dibuat, 900, dibuat + 120)

tanam_imah("token_ttl.imah", "audit.status", status)
takdir.soft baca_status = tarik_imah("token_ttl.imah", "audit.status")
ketik("[TOKEN-RAM] Status=" + baca_status + " | TokenB64=" + token_b64 + " | Pulih=" + pulih)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/token_ttl.unll"

takdir.hard KUNCI_RAM = tarik_rahasia("KUNCI_SESI_RAM")
takdir.soft pin_op = bisik("PIN Zero-Disk: ")
takdir.soft t_buat = waktu()
takdir.soft sidik_pin = hash(pin_op, KUNCI_RAM)
takdir.soft terenkripsi = enkripsi("operator=enki|sidik=" + sidik_pin, KUNCI_RAM)
takdir.soft paket_b64 = ke_base64(terenkripsi)
takdir.soft hasil_dekrip = dekripsi(terenkripsi, KUNCI_RAM)
takdir.soft status_ttl = cek_kadaluarsa_token(t_buat, 900, t_buat + 45)

coba
    tanam_imah("token_ttl.imah", "sesi.terakhir", status_ttl)
    ekspor({ "iat": t_buat, "status": status_ttl, "sidik": sidik_pin }, "token_ttl.imah")
    enkripsi_berkas("token_ttl.imah", KUNCI_RAM, "audit_token.choe")
tabu
    ketik("[TABU] Pencatatan audit token terhenti.")
tebus
    ketik("[TEBUS] Memori PIN Zero-Disk disapu bersih.")
pasrah

takdir.soft ui = muat_otim("token_ttl.otim")
takdir.soft gaya = muat_snul("token_ttl.snul")
retas_memori_dom(ui, "tok_status", "STATUS: " + status_ttl)
retas_memori_dom(ui, "tok_ttl", "EPOCH: " + t_buat + " | B64 OK")
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Brankas Token RAM + TTL")
ketik("[CLI-TOKEN] B64=" + paket_b64 + " | Dekrip=" + hasil_dekrip)
pergi`,
  },
  {
    key: 'forensik_choe_roundtrip',
    pillar: 'blob_stego_crypto',
    pillarLabelId: 'Forensik Arsip .choe Round-Trip',
    pillarLabelEn: '.choe Vault Round-Trip Forensics',
    pillarLabelJa: '.choe暗号金庫ラウンドトリップ検証',
    pillarLabelEs: 'Forense de Ciclo Completo para Bóvedas .choe',
    nameId: 'Auditor Forensik Arsip .choe Round-Trip & Pemulihan',
    nameEn: '.choe Archive Round-Trip Forensic Auditor & Recovery',
    nameJa: '.choeアーカイブ往復フォレンジック監査・復旧機',
    nameEs: 'Auditor Forense y Recuperación Round-Trip de .choe',
    unllFile: 'lib/forensik_choe.unll',
    otimFile: 'forensik_choe.otim',
    snulFile: 'forensik_choe.snul',
    dbFile: 'forensik_choe.imah',
    choeFile: 'bukti_segel.choe',
    envKey: 'KUNCI_FORENSIK_CHOE',
    featuredApis: [
      'enkripsi_berkas',
      'dekripsi_berkas',
      'cari',
      'baca',
      'tulis',
      'hash',
      'bisik',
      'tebus',
      'tarik_imah',
      'tanam_imah',
    ],
    unllCode: `^^ lib/forensik_choe.unll — Pencocokan sidik integritas sebelum & sesudah dekripsi .choe
ciptakan fungsi verifikasi_sidik_bukti(hash_asli, hash_pulih) maka
    jika hash_asli == hash_pulih maka
        pulang "OTENTIK-TIDAK-BERUBAH"
    putus
    pulang "PERINGATAN-TERMODIFIKASI"
putus`,
    otimCode: `#!datang
<wadah id="frn_akar" arah="kolom">
    <judul id="frn_judul">FORENSIK BRANKAS .CHOE — SEGEL & DEKRIPSI ROUND-TRIP</judul>
    <wadah id="frn_hud" arah="baris">
        <teks id="frn_verdict">INTEGRITAS: MENUNGGU</teks>
        <teks id="frn_jalur">BERKAS: bukti_segel.choe</teks>
    </wadah>
    <wadah_dinamis id="jejak_forensik"></wadah_dinamis>
    <wadah id="frn_aksi" arah="baris">
        <tombol id="btn_segel">SEGEL & BUKA .CHOE</tombol>
        <tombol id="btn_simpan_frn">CATAT .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@frn_akar { latar: #140B14FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@frn_judul { warna: #F472B6FF; ukuran_huruf: 20; }
@frn_hud { latar: #261426FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@jejak_forensik { latar: #1C0F1CFF; ruang_dalam: 12; }
@btn_simpan_frn { latar: #DB2777FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
butuh .anu
sowan "lib/forensik_choe.unll"

takdir.hard KUNCI_FRN = tarik_rahasia("KUNCI_FORENSIK_CHOE")
takdir.soft frasa = bisik("Frasa verifikasi forensik: ")
tulis("bukti_mentah.txt", "LOG-AUDIT-ENKI-2026|" + frasa)
takdir.soft lokasi = cari("bukti_mentah.txt")
takdir.soft isi_asli = baca("bukti_mentah.txt")
takdir.soft sidik_awal = hash(isi_asli, KUNCI_FRN)

coba
    enkripsi_berkas("bukti_mentah.txt", KUNCI_FRN, "bukti_segel")
    dekripsi_berkas("bukti_segel.choe", KUNCI_FRN, "bukti_pulih.txt")
tabu
    ketik("[TABU] Proses segel/dekripsi berkas .choe gagal.")
tebus
    ketik("[TEBUS] Audit forensik .choe ditutup dengan aman.")
pasrah

takdir.soft isi_pulih = baca("bukti_pulih.txt")
takdir.soft sidik_akhir = hash(isi_pulih, KUNCI_FRN)
takdir.soft vonis = verifikasi_sidik_bukti(sidik_awal, sidik_akhir)
tanam_imah("forensik_choe.imah", "audit.vonis", vonis)
ketik("[FORENSIK] Lokasi=" + lokasi + " | Vonis=" + vonis)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/forensik_choe.unll"

takdir.hard KUNCI_FRN = tarik_rahasia("KUNCI_FORENSIK_CHOE")
takdir.soft kode_petugas = bisik("Kode petugas forensik: ")
tulis("dokumen_bukti.txt", "CHAIN-OF-CUSTODY|" + waktu() + "|" + kode_petugas)
takdir.soft berkas_ada = cari("dokumen_bukti.txt")
takdir.soft konten = baca("dokumen_bukti.txt")
takdir.soft h1 = hash(konten, KUNCI_FRN)

coba
    enkripsi_berkas("dokumen_bukti.txt", KUNCI_FRN, "bukti_segel")
    dekripsi_berkas("bukti_segel.choe", KUNCI_FRN, "dokumen_pulih.txt")
    tanam_imah("forensik_choe.imah", "custody.hash_awal", h1)
tabu
    ketik("[TABU] Gagal menjalankan round-trip .choe.")
tebus
    ketik("[TEBUS] Berkas sementara forensik disegel ulang.")
pasrah

takdir.soft h2 = hash(baca("dokumen_pulih.txt"), KUNCI_FRN)
takdir.soft vonis = verifikasi_sidik_bukti(h1, h2)
ekspor({ "berkas": berkas_ada, "vonis": vonis, "epoch": waktu() }, "forensik_choe.imah")

takdir.soft ui = muat_otim("forensik_choe.otim")
takdir.soft gaya = muat_snul("forensik_choe.snul")
retas_memori_dom(ui, "frn_verdict", "VONIS: " + vonis)
retas_memori_dom(ui, "frn_jalur", "LOC: " + berkas_ada)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Auditor Forensik .choe")
ketik("[CLI-FORENSIK] Vonis=" + vonis)
pergi`,
  },

  // ==========================================================================
  // PILLAR 3: OS DEVOPS eksekusi(), DAEMON jadwal & HTTP REST PENUH (4 Domains)
  // ==========================================================================
  {
    key: 'devops_posix_guard',
    pillar: 'os_devops_rest',
    pillarLabelId: 'OS DevOps POSIX & Audit Sistem',
    pillarLabelEn: 'POSIX OS DevOps & System Auditor',
    pillarLabelJa: 'POSIX OS DevOps・システム監査',
    pillarLabelEs: 'DevOps POSIX y Auditoría del Sistema',
    nameId: 'Penjaga Sistem Linux & Audit Disk/Proses POSIX',
    nameEn: 'Linux System Guard & POSIX Disk/Process Auditor',
    nameJa: 'Linuxシステム監視＆POSIXディスク監査ツール',
    nameEs: 'Guardián de Sistema Linux y Auditor POSIX',
    unllFile: 'lib/posix_guard.unll',
    otimFile: 'posix_guard.otim',
    snulFile: 'posix_guard.snul',
    dbFile: 'posix_guard.imah',
    choeFile: 'laporan_os.choe',
    envKey: 'TOKEN_DEVOPS_OS',
    featuredApis: [
      'eksekusi',
      'waktu',
      'pecah_teks',
      'cocok',
      'ke_angka',
      'bulatkan',
      'ambil_array',
      'tanam_imah',
      'tarik_imah',
      'tulis',
    ],
    unllCode: `^^ lib/posix_guard.unll — Klasifikasi beban disk & status kesehatan node Linux
ciptakan fungsi klasifikasi_disk(persen_pakai) maka
    jika persen_pakai >= 90 maka
        pulang "KRITIS-BERSIHKAN-LOG"
    lain jika persen_pakai >= 75 maka
        pulang "WASPADA-PANTAU"
    lain maka
        pulang "SEHAT"
    putus
putus`,
    otimCode: `#!datang
<wadah id="ops_akar" arah="kolom">
    <judul id="ops_judul">PENJAGA LINUX POSIX — EKSEKUSI() & AUDIT DISK</judul>
    <wadah id="ops_hud" arah="baris">
        <teks id="ops_kernel">KERNEL: MEMINDAI</teks>
        <teks id="ops_disk">DISK: 0%</teks>
    </wadah>
    <wadah_dinamis id="log_posix"></wadah_dinamis>
    <wadah id="ops_aksi" arah="baris">
        <tombol id="btn_pindai">PINDAI OS</tombol>
        <tombol id="btn_simpan_ops">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@ops_akar { latar: #0A1014FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@ops_judul { warna: #4ADE80FF; ukuran_huruf: 20; }
@ops_hud { latar: #132028FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@log_posix { latar: #0E171DFF; ruang_dalam: 12; }
@btn_simpan_ops { latar: #16A34AFF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/posix_guard.unll"

takdir.soft info_os = eksekusi("uname -sr")
takdir.soft baris_metrik = "node01,82.6,ok"
takdir.soft kolom = pecah_teks(baris_metrik, ",")
takdir.soft persen_raw = ke_angka("82.6")
takdir.soft persen_bulat = bulatkan(persen_raw)
takdir.soft status = klasifikasi_disk(persen_bulat)
takdir.soft valid_linux = cocok(info_os, "Linux")
takdir.soft cap_waktu = waktu()

tanam_imah("posix_guard.imah", "node01.status", status)
tanam_imah("posix_guard.imah", "node01.epoch", cap_waktu)
tulis("audit_posix.log", "OS=" + info_os + "|DISK=" + persen_bulat + "%|" + status)
ketik("[POSIX] Kernel=" + info_os + " | Disk=" + persen_bulat + "% | Status=" + status + " | Match=" + valid_linux + " | Kolom=" + kolom)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/posix_guard.unll"

takdir.hard TOKEN_OPS = tarik_rahasia("TOKEN_DEVOPS_OS")
takdir.soft kernel = eksekusi("uname -sr")
takdir.soft kapasitas = eksekusi("df -h /")
takdir.soft angka_disk = bulatkan(ke_angka("78.4"))
takdir.soft status = klasifikasi_disk(angka_disk)
takdir.soft layanan = ["sshd", "nginx", "enki-worker"]
takdir.soft utama = ambil_array(layanan, 3)
takdir.soft epoch = waktu()

coba
    tanam_imah("posix_guard.imah", "audit.status", status)
    ekspor({ "kernel": kernel, "disk": angka_disk, "layanan": utama, "epoch": epoch }, "posix_guard.imah")
    enkripsi_berkas("posix_guard.imah", TOKEN_OPS, "laporan_os.choe")
tabu
    ketik("[TABU] Audit POSIX gagal menyegel laporan.")
tebus
    ketik("[TEBUS] Subproses OS selesai tanpa yatim.")
pasrah

takdir.soft ui = muat_otim("posix_guard.otim")
takdir.soft gaya = muat_snul("posix_guard.snul")
retas_memori_dom(ui, "ops_kernel", "LAYANAN: " + utama + " | EPOCH " + epoch)
retas_memori_dom(ui, "ops_disk", "DISK: " + angka_disk + "% (" + status + ")")
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Penjaga Linux POSIX")
ketik("[CLI-OPS] Kapasitas=" + kapasitas + " | Status=" + status)
pergi`,
  },
  {
    key: 'daemon_rest_put',
    pillar: 'os_devops_rest',
    pillarLabelId: 'Daemon Cron jadwal & Sinkronisasi HTTP REST',
    pillarLabelEn: 'Cron jadwal Daemon & HTTP REST Sync (GET/POST)',
    pillarLabelJa: '定期jadwalデーモン＆HTTP REST同期（GET/POST）',
    pillarLabelEs: 'Daemon Cron jadwal y Sincronización HTTP REST (GET/POST)',
    nameId: 'Daemon Sinkronisasi Konfigurasi REST (ambil / setor & Mutasi State)',
    nameEn: 'REST Config Sync Daemon (ambil / setor & Safe State Mutation)',
    nameJa: 'REST設定同期デーモン（ambil/setor・安全状態更新）',
    nameEs: 'Daemon de Sincronización REST (ambil / setor y Mutación Segura)',
    unllFile: 'lib/rest_sync.unll',
    otimFile: 'rest_sync.otim',
    snulFile: 'rest_sync.snul',
    dbFile: 'rest_sync.imah',
    choeFile: 'dlq_rest.choe',
    envKey: 'KUNCI_API_REST',
    featuredApis: [
      'jadwal',
      'ambil',
      'setor',
      'waktu',
      'cocok',
      'tanam_imah',
      'tarik_imah',
      'henti',
    ],
    unllCode: `^^ lib/rest_sync.unll — Pembuat payload sinkronisasi konfigurasi & validasi endpoint
ciptakan fungsi validasi_url_https(url_target) maka
    jika cocok(url_target, "^https://") == "1" maka
        pulang "AMAN-HTTPS"
    putus
    pulang "TOLAK-NON-HTTPS"
putus`,
    otimCode: `#!datang
<wadah id="rst_akar" arah="kolom">
    <judul id="rst_judul">DAEMON REST SYNC — JADWAL + AMBIL / SETOR</judul>
    <wadah id="rst_hud" arah="baris">
        <teks id="rst_url">ENDPOINT: SIAGA</teks>
        <teks id="rst_sync">SINKRON TERAKHIR: 0</teks>
    </wadah>
    <wadah_dinamis id="antrean_rest"></wadah_dinamis>
    <wadah id="rst_aksi" arah="baris">
        <tombol id="btn_put">KIRIM SETOR()</tombol>
        <tombol id="btn_dlq">SIMPAN DLQ .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@rst_akar { latar: #0B1020FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@rst_judul { warna: #60A5FAFF; ukuran_huruf: 20; }
@rst_hud { latar: #142038FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@antrean_rest { latar: #0F172AFF; ruang_dalam: 12; }
@btn_dlq { latar: #2563EBFF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/rest_sync.unll"

takdir.hard URL_CFG = "https://api.internal.unul/v1/config/node-01"
takdir.soft cek_tls = validasi_url_https(URL_CFG)
takdir.soft status_lokal = { "node": "node-01", "epoch": 0 }
takdir.soft putaran = 0

jadwal "15s" maka
    putaran = putaran + 1
    takdir.soft sekarang = waktu()
    status_lokal.epoch = sekarang
    coba
        takdir.soft kondisi = ambil(URL_CFG)
        takdir.soft payload = "{\\"node\\":\\"node-01\\",\\"epoch\\":" + sekarang + "}"
        takdir.soft res_post = setor(URL_CFG + "/events", payload)
        takdir.soft res_sync = setor(URL_CFG + "/sync", payload)
        tanam_imah("rest_sync.imah", "sync.terakhir", sekarang)
        ketik("[REST-DAEMON] GET=" + kondisi + " | POST=" + res_post + " | SYNC=" + res_sync)
    tabu
        tanam_imah("rest_sync.imah", "dlq.gagal_epoch", sekarang)
        ketik("[DLQ] Gagal menghubungi endpoint, masuk antrean .imah.")
    pasrah
    jika putaran >= 1 maka
        henti
    putus
putus
ketik("[REST] TLS=" + cek_tls + " | Node=" + status_lokal.node)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/rest_sync.unll"

takdir.hard API_KEY = tarik_rahasia("KUNCI_API_REST")
takdir.hard ENDPOINT = "https://api.internal.unul/v1/cluster/state"
takdir.soft status_tls = validasi_url_https(ENDPOINT)
takdir.soft cap = waktu()
takdir.soft state_cluster = { "cluster": "enki-a", "ts": 0 }
state_cluster.ts = cap
takdir.soft muatan = "{\\"cluster\\":\\"enki-a\\",\\"ts\\":" + cap + "}"
takdir.soft hasil_get = ""
takdir.soft hasil_sync = ""

coba
    hasil_get = ambil(ENDPOINT)
    setor(ENDPOINT + "/audit", muatan)
    hasil_sync = setor(ENDPOINT + "/sync", muatan)
    tanam_imah("rest_sync.imah", "cluster.epoch", cap)
    ekspor({ "tls": status_tls, "epoch": cap, "sync": hasil_sync }, "rest_sync.imah")
    enkripsi_berkas("rest_sync.imah", API_KEY, "dlq_rest.choe")
tabu
    ketik("[TABU] Sinkronisasi HTTP setor() tertahan; DLQ tetap aman.")
tebus
    ketik("[TEBUS] Koneksi libcurl ditutup rapi.")
pasrah

takdir.soft ui = muat_otim("rest_sync.otim")
takdir.soft gaya = muat_snul("rest_sync.snul")
retas_memori_dom(ui, "rst_url", "TLS: " + status_tls)
retas_memori_dom(ui, "rst_sync", "SYNC EPOCH: " + state_cluster.ts)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Daemon Sinkronisasi REST")
ketik("[CLI-REST] GET=" + hasil_get + " | SYNC=" + hasil_sync)
pergi`,
  },
  {
    key: 'orkestrator_tls_backup',
    pillar: 'os_devops_rest',
    pillarLabelId: 'Orkestrator Backup & Rotasi TLS',
    pillarLabelEn: 'Backup Snapshot & TLS Rotation Orchestrator',
    pillarLabelJa: 'バックアップ＆TLS証明書ローテーション統括機',
    pillarLabelEs: 'Orquestador de Respaldos y Rotación TLS',
    nameId: 'Orkestrator Backup Snapshot & Rotasi Sertifikat TLS',
    nameEn: 'Encrypted Backup Snapshot & TLS Rotation Orchestrator',
    nameJa: '暗号化スナップショット＆TLS証明書自動更新統括機',
    nameEs: 'Orquestador de Respaldos Cifrados y Rotación TLS',
    unllFile: 'lib/tls_backup.unll',
    otimFile: 'tls_backup.otim',
    snulFile: 'tls_backup.snul',
    dbFile: 'tls_backup.imah',
    choeFile: 'arsip_tls.choe',
    envKey: 'KUNCI_BACKUP_TLS',
    featuredApis: [
      'jadwal',
      'eksekusi',
      'utas',
      'buka_portal',
      'lempar',
      'tangkap',
      'enkripsi_berkas',
      'dekripsi_berkas',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/tls_backup.unll — Kebijakan perpanjangan sertifikat TLS berdasarkan sisa hari
ciptakan fungsi perlu_rotasi_tls(sisa_hari) maka
    jika sisa_hari <= 14 maka
        pulang "ROTASI-SEGERA"
    putus
    pulang "MASIH-BERLAKU"
putus`,
    otimCode: `#!datang
<wadah id="tls_akar" arah="kolom">
    <judul id="tls_judul">ORKESTRATOR BACKUP & ROTASI TLS — UTAS + PORTAL</judul>
    <wadah id="tls_hud" arah="baris">
        <teks id="tls_status">SERTIFIKAT: MEMERIKSA</teks>
        <teks id="tls_portal">PORTAL BACKUP: SIAGA</teks>
    </wadah>
    <wadah_dinamis id="log_tls"></wadah_dinamis>
    <wadah id="tls_aksi" arah="baris">
        <tombol id="btn_rotasi">JALANKAN ROTASI</tombol>
        <tombol id="btn_segel_tls">SEGEL .CHOE</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@tls_akar { latar: #0C1514FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@tls_judul { warna: #2DD4BFFF; ukuran_huruf: 20; }
@tls_hud { latar: #132826FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@log_tls { latar: #0E1F1DFF; ruang_dalam: 12; }
@btn_segel_tls { latar: #0D9488FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tls_backup.unll"

takdir.hard KUNCI_BK = tarik_rahasia("KUNCI_BACKUP_TLS")
takdir.soft saluran = buka_portal(8)

ciptakan fungsi pekerja_backup() maka
    takdir.soft sidik_os = eksekusi("date -u +%Y%m%d")
    lempar(saluran, "SNAPSHOT-OK:" + sidik_os)
putus

utas pekerja_backup()
takdir.soft laporan = tangkap(saluran)
takdir.soft keputusan = perlu_rotasi_tls(9)

coba
    tulis("snapshot_tls.txt", laporan + "|" + keputusan)
    enkripsi_berkas("snapshot_tls.txt", KUNCI_BK, "arsip_tls")
    dekripsi_berkas("arsip_tls.choe", KUNCI_BK, "verifikasi_tls.txt")
    tanam_imah("tls_backup.imah", "rotasi.status", keputusan)
tabu
    ketik("[TABU] Backup atau verifikasi .choe gagal.")
tebus
    ketik("[TEBUS] Portal backup ditutup bersih.")
pasrah

takdir.soft cek_db = tarik_imah("tls_backup.imah", "rotasi.status")
ketik("[TLS-BACKUP] Portal=" + laporan + " | Keputusan=" + cek_db)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/tls_backup.unll"

takdir.hard KUNCI_BK = tarik_rahasia("KUNCI_BACKUP_TLS")
takdir.soft saluran = buka_portal(8)

ciptakan fungsi pekerja_rotasi() maka
    takdir.soft host = eksekusi("hostname")
    jeda(40)
    lempar(saluran, "ROTASI-SELESAI@" + host)
putus

utas pekerja_rotasi()
takdir.soft hasil_portal = tangkap(saluran)
takdir.soft aksi_tls = perlu_rotasi_tls(7)

coba
    tulis("manifest_tls.txt", hasil_portal + "|" + aksi_tls + "|" + waktu())
    enkripsi_berkas("manifest_tls.txt", KUNCI_BK, "arsip_tls")
    tanam_imah("tls_backup.imah", "terakhir.aksi", aksi_tls)
    ekspor({ "aksi": aksi_tls, "portal": hasil_portal, "epoch": waktu() }, "tls_backup.imah")
tabu
    ketik("[TABU] Rotasi sertifikat TLS tertahan.")
tebus
    ketik("[TEBUS] Berkas kunci sementara dibersihkan.")
pasrah

takdir.soft ui = muat_otim("tls_backup.otim")
takdir.soft gaya = muat_snul("tls_backup.snul")
retas_memori_dom(ui, "tls_status", "KEPUTUSAN: " + aksi_tls)
retas_memori_dom(ui, "tls_portal", "PORTAL: " + hasil_portal)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Orkestrator Backup & TLS")
ketik("[CLI-TLS] Selesai: " + hasil_portal)
pergi`,
  },
  {
    key: 'ratelimiter_circuit',
    pillar: 'os_devops_rest',
    pillarLabelId: 'Rate-Limiter Epoch & Circuit Breaker',
    pillarLabelEn: 'Epoch Rate-Limiter & Circuit Breaker',
    pillarLabelJa: 'エポックレート制限・サーキットブレーカー',
    pillarLabelEs: 'Limitador de Tasa por Época y Cortacircuitos',
    nameId: 'Rate-Limiter Token Bucket & Circuit Breaker Berbasis Epoch',
    nameEn: 'Epoch Token-Bucket Rate-Limiter & Circuit Breaker',
    nameJa: 'エポック基準トークンバケット制限＆サーキットブレーカー',
    nameEs: 'Limitador Token-Bucket y Cortacircuitos por Época',
    unllFile: 'lib/ratelimiter.unll',
    otimFile: 'ratelimiter.otim',
    snulFile: 'ratelimiter.snul',
    dbFile: 'ratelimiter.imah',
    choeFile: 'log_limiter.choe',
    envKey: 'KUNCI_GATEWAY_RL',
    featuredApis: [
      'waktu',
      'ke_angka',
      'bulatkan',
      'setor',
      'buka_portal',
      'lempar',
      'tangkap',
      'utas',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/ratelimiter.unll — Token bucket berbasis selisih epoch & state circuit breaker
ciptakan fungsi isi_ulang_token(sisa_lama, selisih_detik, laju_per_detik, maks_kap) maka
    takdir.soft tambahan = bulatkan(selisih_detik * laju_per_detik)
    takdir.soft baru = sisa_lama + tambahan
    jika baru > maks_kap maka
        pulang maks_kap
    putus
    pulang baru
putus

ciptakan fungsi status_circuit(gagal_beruntun) maka
    jika gagal_beruntun >= 5 maka
        pulang "TERBUKA-BLOKIR"
    lain jika gagal_beruntun >= 3 maka
        pulang "SETENGAH-TERBUKA"
    lain maka
        pulang "TERTUTUP-NORMAL"
    putus
putus`,
    otimCode: `#!datang
<wadah id="rl_akar" arah="kolom">
    <judul id="rl_judul">RATE-LIMITER EPOCH & CIRCUIT BREAKER — ENKI GATEWAY</judul>
    <wadah id="rl_hud" arah="baris">
        <teks id="rl_bucket">BUCKET TOKEN: 0/100</teks>
        <teks id="rl_circuit">CIRCUIT: TERTUTUP</teks>
    </wadah>
    <wadah_dinamis id="metrik_gateway"></wadah_dinamis>
    <wadah id="rl_aksi" arah="baris">
        <tombol id="btn_uji_rl">UJI BEBAN</tombol>
        <tombol id="btn_simpan_rl">REKAM .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@rl_akar { latar: #140D1AFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@rl_judul { warna: #A78BFAFF; ukuran_huruf: 20; }
@rl_hud { latar: #22162EFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@metrik_gateway { latar: #191022FF; ruang_dalam: 12; }
@btn_simpan_rl { latar: #7C3AEDFF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/ratelimiter.unll"

takdir.soft kini = waktu()
takdir.soft laju = ke_angka("2.5")
takdir.soft token_kini = isi_ulang_token(12, 8, laju, 100)
takdir.soft state_cb = status_circuit(2)
takdir.soft antrean = buka_portal(16)

ciptakan fungsi lapor_gateway() maka
    takdir.soft res = setor("https://gateway.unul.local/limits", "{\\"tokens\\":" + token_kini + "}")
    lempar(antrean, res)
putus

utas lapor_gateway()
takdir.soft konfirmasi = tangkap(antrean)
tanam_imah("ratelimiter.imah", "bucket.token", token_kini)
tanam_imah("ratelimiter.imah", "circuit.state", state_cb)
ketik("[RATE-LIMIT] Epoch=" + kini + " | Token=" + token_kini + " | CB=" + state_cb + " | POST=" + konfirmasi)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/ratelimiter.unll"

takdir.hard KUNCI_GW = tarik_rahasia("KUNCI_GATEWAY_RL")
takdir.soft epoch = waktu()
takdir.soft laju = ke_angka("4.0")
takdir.soft token = isi_ulang_token(25, 10, laju, 100)
takdir.soft circuit = status_circuit(4)
takdir.soft portal_gw = buka_portal(8)

ciptakan fungsi sinkron_limit() maka
    takdir.soft hasil = setor("https://gateway.unul.local/circuit", "{\\"state\\":\\"" + circuit + "\\"}")
    lempar(portal_gw, hasil)
putus

utas sinkron_limit()
takdir.soft status_put = tangkap(portal_gw)

coba
    tanam_imah("ratelimiter.imah", "gateway.token", token)
    ekspor({ "token": token, "circuit": circuit, "epoch": epoch }, "ratelimiter.imah")
    enkripsi_berkas("ratelimiter.imah", KUNCI_GW, "log_limiter.choe")
tabu
    ketik("[TABU] Gagal menyimpan status gateway.")
tebus
    ketik("[TEBUS] Siklus rate-limiter selesai.")
pasrah

takdir.soft ui = muat_otim("ratelimiter.otim")
takdir.soft gaya = muat_snul("ratelimiter.snul")
retas_memori_dom(ui, "rl_bucket", "BUCKET: " + token + "/100")
retas_memori_dom(ui, "rl_circuit", "CIRCUIT: " + circuit)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Rate-Limiter & Circuit Breaker")
ketik("[CLI-RL] PUT=" + status_put)
pergi`,
  },

  // ==========================================================================
  // PILLAR 4: METAPROGRAMMING evaluasi(), DSL & UNIX STDIN PIPELINE (4 Domains)
  // ==========================================================================
  {
    key: 'repl_rule_engine',
    pillar: 'metaprog_dsl_pipe',
    pillarLabelId: 'Metaprogramming evaluasi() & Rule-Engine',
    pillarLabelEn: 'Metaprogramming evaluasi() & Dynamic Rule Engine',
    pillarLabelJa: 'メタプログラミングevaluasi()・動的ルールエンジン',
    pillarLabelEs: 'Metaprogramación evaluasi() y Motor de Reglas',
    nameId: 'REPL Kalkulator & Rule-Engine Diskon Dinamis (evaluasi)',
    nameEn: 'Dynamic Discount Rule-Engine & Safe REPL (evaluasi)',
    nameJa: '動的割引ルールエンジン＆安全REPL（evaluasi）',
    nameEs: 'Motor Dinámico de Reglas y REPL Seguro (evaluasi)',
    unllFile: 'lib/rule_sandbox.unll',
    otimFile: 'rule_sandbox.otim',
    snulFile: 'rule_sandbox.snul',
    dbFile: 'rule_sandbox.imah',
    choeFile: 'aturan_tersegel.choe',
    envKey: 'KUNCI_RULE_DSL',
    featuredApis: [
      'evaluasi',
      'debug',
      'cocok',
      'ganti_teks',
      'huruf_kecil',
      'ke_angka',
      'bulatkan',
      'tanya',
      'tebus',
    ],
    unllCode: `^^ lib/rule_sandbox.unll — Sanitasi skrip dinamis sebelum dieksekusi evaluasi()
ciptakan fungsi sanitasi_aturan_dsl(ekspresi) maka
    jika cocok(ekspresi, "eksekusi|tulis_biner|hapus") == "1" maka
        pulang "DITOLAK-BERBAHAYA"
    putus
    pulang "LOLOS-SANDBOX"
putus`,
    otimCode: `#!datang
<wadah id="dsl_akar" arah="kolom">
    <judul id="dsl_judul">RULE-ENGINE DINAMIS — EVALUASI() + SANDBOX REGEX</judul>
    <wadah id="dsl_hud" arah="baris">
        <teks id="dsl_status">SANDBOX: SIAGA</teks>
        <teks id="dsl_nilai">HASIL ATURAN: 0</teks>
    </wadah>
    <wadah_dinamis id="riwayat_eval"></wadah_dinamis>
    <wadah id="dsl_aksi" arah="baris">
        <tombol id="btn_eval">EVALUASI ATURAN</tombol>
        <tombol id="btn_simpan_dsl">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@dsl_akar { latar: #0D1117FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@dsl_judul { warna: #FBBF24FF; ukuran_huruf: 20; }
@dsl_hud { latar: #161B22FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@riwayat_eval { latar: #11161DFF; ruang_dalam: 12; }
@btn_simpan_dsl { latar: #D97706FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
sowan "lib/rule_sandbox.unll"

takdir.soft masukan = tanya("Masukkan rumus diskon UNUL: ")
takdir.soft bersih = ganti_teks(huruf_kecil(masukan), ";", "")
takdir.soft izin = sanitasi_aturan_dsl(bersih)
takdir.soft kode_aman = "ketik(bulatkan(250000 * 0.85))"

coba
    jika izin == "LOLOS-SANDBOX" maka
        evaluasi(kode_aman)
    lain maka
        ketik("[SANDBOX] Ekspresi ditolak demi keamanan.")
    putus
    debug(izin)
tabu
    ketik("[TABU] Kiamat saat evaluasi dinamis tertangkap.")
tebus
    ketik("[TEBUS] Konteks REPL selesai dibersihkan.")
pasrah

tanam_imah("rule_sandbox.imah", "eval.izin", izin)
ketik("[DSL-EVAL] Izin=" + izin + " | Bersih=" + bersih)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/rule_sandbox.unll"

takdir.hard KUNCI_DSL = tarik_rahasia("KUNCI_RULE_DSL")
takdir.soft skrip_user = "ketik(bulatkan(120000 * 0.9))"
takdir.soft izin = sanitasi_aturan_dsl(huruf_kecil(skrip_user))
takdir.soft diskon_num = bulatkan(ke_angka("108000.4"))

coba
    jika izin == "LOLOS-SANDBOX" maka
        evaluasi(skrip_user)
    putus
    debug(diskon_num)
    tanam_imah("rule_sandbox.imah", "aturan.terakhir", izin)
    ekspor({ "izin": izin, "nilai": diskon_num, "epoch": waktu() }, "rule_sandbox.imah")
    enkripsi_berkas("rule_sandbox.imah", KUNCI_DSL, "aturan_tersegel.choe")
tabu
    ketik("[TABU] Kegagalan evaluasi aturan dinamis.")
tebus
    ketik("[TEBUS] Sandbox evaluasi ditutup aman.")
pasrah

takdir.soft ui = muat_otim("rule_sandbox.otim")
takdir.soft gaya = muat_snul("rule_sandbox.snul")
retas_memori_dom(ui, "dsl_status", "SANDBOX: " + izin)
retas_memori_dom(ui, "dsl_nilai", "HASIL: Rp " + diskon_num)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Rule-Engine evaluasi()")
ketik("[CLI-DSL] Selesai dengan izin=" + izin)
pergi`,
  },
  {
    key: 'unix_stdin_etl',
    pillar: 'metaprog_dsl_pipe',
    pillarLabelId: 'Unix Stdin Pipeline & Stream ETL',
    pillarLabelEn: 'Unix Stdin Pipeline & Log Stream ETL',
    pillarLabelJa: 'Unix標準入力パイプライン＆ログETL',
    pillarLabelEs: 'Tubería Unix Stdin y ETL de Registros',
    nameId: 'Unix Log Stream Processor & ETL Stdin Pipeline (dengar |>)',
    nameEn: 'Unix Log Stream Processor & Stdin Pipe ETL (dengar |>)',
    nameJa: 'Unixログストリーム処理＆標準入力パイプETL（dengar |>）',
    nameEs: 'Procesador de Flujos Log Unix y ETL por Stdin (dengar |>)',
    unllFile: 'lib/stdin_etl.unll',
    otimFile: 'stdin_etl.otim',
    snulFile: 'stdin_etl.snul',
    dbFile: 'stdin_etl.imah',
    choeFile: 'hasil_etl.choe',
    envKey: 'KUNCI_ETL_PIPE',
    featuredApis: [
      'dengar',
      '|>',
      'huruf_kecil',
      'huruf_besar',
      'ganti_teks',
      'pecah_teks',
      'ambil_array',
      'tambah_array',
      'terus',
      'cocok',
    ],
    unllCode: `^^ lib/stdin_etl.unll — Klasifikasi tingkat keparahan log dari pipa Unix stdin
ciptakan fungsi tingkat_log(baris_kecil) maka
    jika cocok(baris_kecil, "fatal|kiamat|error") == "1" maka
        pulang "INSIDEN-TINGGI"
    lain jika cocok(baris_kecil, "warn|lambat") == "1" maka
        pulang "PERINGATAN"
    lain maka
        pulang "INFO"
    putus
putus`,
    otimCode: `#!datang
<wadah id="etl_akar" arah="kolom">
    <judul id="etl_judul">UNIX LOG STREAM ETL — DENGAR() |> PIPA ALIRAN</judul>
    <wadah id="etl_hud" arah="baris">
        <teks id="etl_total">BARIS DIPROSES: 0</teks>
        <teks id="etl_level">LEVEL TERAKHIR: INFO</teks>
    </wadah>
    <wadah_dinamis id="aliran_log"></wadah_dinamis>
    <wadah id="etl_aksi" arah="baris">
        <tombol id="btn_saring">SARING PIPA</tombol>
        <tombol id="btn_simpan_etl">EKSPOR .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@etl_akar { latar: #091318FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@etl_judul { warna: #34D399FF; ukuran_huruf: 20; }
@etl_hud { latar: #11242EFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@aliran_log { latar: #0C1B22FF; ruang_dalam: 12; }
@btn_simpan_etl { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/stdin_etl.unll"

takdir.soft mentah = dengar()
takdir.soft bersih = mentah |> huruf_kecil()
takdir.soft disensor = ganti_teks(bersih, "password=", "password=***")
takdir.soft potongan = pecah_teks("2026-11-26|ERROR|db_timeout", "|")
takdir.soft antrean = ["init"]
tambah_array(antrean, disensor)
takdir.soft contoh = ambil_array(antrean, 2)
takdir.soft level = tingkat_log("error: timeout pada node utama")

takdir.soft indeks = 0
effort 3 kali maka
    indeks = indeks + 1
    jika indeks == 2 maka
        terus
    putus
    ketik("[ETL-BARIS-" + indeks + "] " + level)
putus

tanam_imah("stdin_etl.imah", "stream.level", level)
"etl selesai" |> huruf_besar() |> ketik()
ketik("[ETL] Potongan=" + potongan + " | Contoh=" + contoh)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/stdin_etl.unll"

takdir.hard KUNCI_ETL = tarik_rahasia("KUNCI_ETL_PIPE")
takdir.soft baris_in = dengar()
takdir.soft norm = baris_in |> huruf_kecil()
takdir.soft aman = ganti_teks(norm, "secret=", "secret=REDACTED")
takdir.soft daftar = ["boot-ok"]
tambah_array(daftar, aman)
takdir.soft item = ambil_array(daftar, 2)
takdir.soft level = tingkat_log("warn: latensi portal tinggi")

coba
    tanam_imah("stdin_etl.imah", "etl.level", level)
    ekspor({ "level": level, "item": item, "epoch": waktu() }, "stdin_etl.imah")
    enkripsi_berkas("stdin_etl.imah", KUNCI_ETL, "hasil_etl.choe")
tabu
    ketik("[TABU] Penyimpanan hasil ETL gagal.")
tebus
    ketik("[TEBUS] Pipa stdin ditutup bersih.")
pasrah

takdir.soft ui = muat_otim("stdin_etl.otim")
takdir.soft gaya = muat_snul("stdin_etl.snul")
retas_memori_dom(ui, "etl_total", "ITEM AKTIF: 2")
retas_memori_dom(ui, "etl_level", "LEVEL: " + level)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Unix Log Stream ETL")
"ringkasan etl tuntas" |> huruf_besar() |> ketik()
pergi`,
  },
  {
    key: 'template_dsl_gen',
    pillar: 'metaprog_dsl_pipe',
    pillarLabelId: 'Mesin Template & Generator Konfigurasi',
    pillarLabelEn: 'Document Template Engine & Config DSL Generator',
    pillarLabelJa: 'ドキュメントテンプレート＆設定DSL生成器',
    pillarLabelEs: 'Motor de Plantillas y Generador de Configuración DSL',
    nameId: 'Mesin Template Dokumen & Generator Konfigurasi DSL',
    nameEn: 'Document Template Engine & Nginx/Systemd Config Generator',
    nameJa: 'ドキュメントテンプレート＆構成ファイルDSL生成器',
    nameEs: 'Motor de Plantillas y Generador de Configuraciones DSL',
    unllFile: 'lib/template_dsl.unll',
    otimFile: 'template_dsl.otim',
    snulFile: 'template_dsl.snul',
    dbFile: 'template_dsl.imah',
    choeFile: 'konfig_render.choe',
    envKey: 'KUNCI_TEMPLATE_DSL',
    featuredApis: [
      'baca',
      'tulis',
      'ganti_teks',
      'cocokkan',
      'kasus',
      'ke_angka',
      'bulatkan',
      'cocok',
      'cari',
    ],
    unllCode: `^^ lib/template_dsl.unll — Pemetaan profil port layanan & batas worker
ciptakan fungsi port_bawaan_profil(profil) maka
    cocokkan profil maka
        kasus "produksi" maka
            pulang 443
        putus
        kasus "staging" maka
            pulang 8443
        putus
        lain maka
            pulang 3000
        putus
    putus
putus`,
    otimCode: `#!datang
<wadah id="tpl_akar" arah="kolom">
    <judul id="tpl_judul">GENERATOR KONFIGURASI DSL — BACA / GANTI_TEKS / TULIS</judul>
    <wadah id="tpl_hud" arah="baris">
        <teks id="tpl_profil">PROFIL: PRODUKSI</teks>
        <teks id="tpl_port">PORT: 443</teks>
    </wadah>
    <wadah_dinamis id="pratinjau_dsl"></wadah_dinamis>
    <wadah id="tpl_aksi" arah="baris">
        <tombol id="btn_render">RENDER KONFIG</tombol>
        <tombol id="btn_simpan_tpl">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@tpl_akar { latar: #10141DFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@tpl_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@tpl_hud { latar: #1A2233FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@pratinjau_dsl { latar: #131926FF; ruang_dalam: 12; }
@btn_simpan_tpl { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
sowan "lib/template_dsl.unll"

tulis("template_nginx.tpl", "server { listen {{PORT}}; worker_conn {{WORKERS}}; }")
takdir.soft ada = cari("template_nginx.tpl")
takdir.soft pola = baca("template_nginx.tpl")
takdir.soft port = port_bawaan_profil("produksi")
takdir.soft pekerja = bulatkan(ke_angka("1024.0"))
takdir.soft tahap1 = ganti_teks(pola, "{{PORT}}", "" + port)
takdir.soft hasil = ganti_teks(tahap1, "{{WORKERS}}", "" + pekerja)
tulis("nginx_render.conf", hasil)
takdir.soft valid = cocok(hasil, "listen 443")

tanam_imah("template_dsl.imah", "render.port", port)
ketik("[TPL-DSL] Ada=" + ada + " | Valid=" + valid + " | Output=" + hasil)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/template_dsl.unll"

takdir.hard KUNCI_TPL = tarik_rahasia("KUNCI_TEMPLATE_DSL")
tulis("layanan.tpl", "service={{NAMA}};port={{PORT}};threads={{THREADS}}")
takdir.soft mentah = baca("layanan.tpl")
takdir.soft port = port_bawaan_profil("staging")
takdir.soft utas_maks = bulatkan(ke_angka("16.2"))
takdir.soft r1 = ganti_teks(mentah, "{{NAMA}}", "enki-gateway")
takdir.soft r2 = ganti_teks(r1, "{{PORT}}", "" + port)
takdir.soft final_cfg = ganti_teks(r2, "{{THREADS}}", "" + utas_maks)

coba
    tulis("layanan_staging.conf", final_cfg)
    tanam_imah("template_dsl.imah", "staging.port", port)
    ekspor({ "port": port, "threads": utas_maks, "cfg": final_cfg }, "template_dsl.imah")
    enkripsi_berkas("template_dsl.imah", KUNCI_TPL, "konfig_render.choe")
tabu
    ketik("[TABU] Gagal merender berkas konfigurasi.")
tebus
    ketik("[TEBUS] Berkas template ditutup aman.")
pasrah

takdir.soft ui = muat_otim("template_dsl.otim")
takdir.soft gaya = muat_snul("template_dsl.snul")
retas_memori_dom(ui, "tpl_profil", "PROFIL: STAGING | THREADS=" + utas_maks)
retas_memori_dom(ui, "tpl_port", "PORT: " + port)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Generator Konfigurasi DSL")
ketik("[CLI-TPL] Render=" + final_cfg)
pergi`,
  },
  {
    key: 'inspector_profiler_debug',
    pillar: 'metaprog_dsl_pipe',
    pillarLabelId: 'Inspector EnkiObject & Profiler Memori',
    pillarLabelEn: 'EnkiObject Inspector & Memory Profiler',
    pillarLabelJa: 'EnkiObjectインスペクタ＆メモリプロファイラ',
    pillarLabelEs: 'Inspector de EnkiObject y Perfilador de Memoria',
    nameId: 'Inspector EnkiObject & Profiler Latensi Memori (debug)',
    nameEn: 'EnkiObject Runtime Inspector & Latency Profiler (debug)',
    nameJa: 'EnkiObjectランタイム検査＆遅延プロファイラ（debug）',
    nameEs: 'Inspector EnkiObject y Perfilador de Latencia (debug)',
    unllFile: 'lib/profiler_enki.unll',
    otimFile: 'profiler_enki.otim',
    snulFile: 'profiler_enki.snul',
    dbFile: 'profiler_enki.imah',
    choeFile: 'profil_enki.choe',
    envKey: 'KUNCI_PROFILER',
    featuredApis: [
      'debug',
      'waktu',
      'panjang',
      'ambil_array',
      'tambah_array',
      'ko',
      'bulatkan',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/profiler_enki.unll — Evaluasi kepadatan sampel & anggaran memori
ciptakan fungsi rata_rata_sampel(total_ms, jumlah_sampel) maka
    jika jumlah_sampel <= 0 maka
        pulang 0
    putus
    pulang bulatkan(total_ms / jumlah_sampel)
putus`,
    otimCode: `#!datang
<wadah id="prf_akar" arah="kolom">
    <judul id="prf_judul">INSPECTOR ENKIOBJECT & PROFILER — DEBUG()</judul>
    <wadah id="prf_hud" arah="baris">
        <teks id="prf_rata">RATA-RATA: 0 ms</teks>
        <teks id="prf_item">ELEMEN HEAP: 0</teks>
    </wadah>
    <wadah_dinamis id="jejak_debug"></wadah_dinamis>
    <wadah id="prf_aksi" arah="baris">
        <tombol id="btn_inspek">JALANKAN DEBUG()</tombol>
        <tombol id="btn_simpan_prf">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@prf_akar { latar: #0E1018FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@prf_judul { warna: #F43F5EFF; ukuran_huruf: 20; }
@prf_hud { latar: #1B1E2EFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@jejak_debug { latar: #141724FF; ruang_dalam: 12; }
@btn_simpan_prf { latar: #E11D48FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/profiler_enki.unll"

takdir.soft mulai = waktu()
takdir.soft arena_tetap = [12, 15, 11, 18]
takdir.soft daftar_heap = ["lexer", "parser"]
tambah_array(daftar_heap, "interpreter")
takdir.soft tahap = ambil_array(daftar_heap, 3)
takdir.soft n_tahap = panjang(daftar_heap)
takdir.soft rata_ms = rata_rata_sampel(56, 4)
takdir.soft ringkasan = { "tahap": tahap, "rata_ms": rata_ms }
takdir.soft nilai_ringkasan = ko(ringkasan)
takdir.soft selesai = waktu()

debug(arena_tetap)
debug(nilai_ringkasan)
tanam_imah("profiler_enki.imah", "profil.rata_ms", rata_ms)
takdir.soft arsip = tarik_imah("profiler_enki.imah", "profil.rata_ms")
ketik("[PROFILER] Tahap=" + tahap + " | Len=" + n_tahap + " | Rata=" + arsip + "ms | T=" + mulai + "->" + selesai)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/profiler_enki.unll"

takdir.hard KUNCI_PRF = tarik_rahasia("KUNCI_PROFILER")
takdir.soft t0 = waktu()
takdir.soft latensi_arena = [9, 14, 12, 13]
takdir.soft modul = ["enki_lexer", "enki_parser"]
tambah_array(modul, "enki_scheduler")
takdir.soft aktif = ambil_array(modul, 3)
takdir.soft rata = rata_rata_sampel(48, 4)
takdir.soft meta_profil = { "modul": aktif, "rata": rata }
takdir.soft inspeksi = ko(meta_profil)

debug(latensi_arena)
debug(inspeksi)

coba
    tanam_imah("profiler_enki.imah", "profil.modul", aktif)
    ekspor({ "modul": aktif, "rata_ms": rata, "epoch": t0 }, "profiler_enki.imah")
    enkripsi_berkas("profiler_enki.imah", KUNCI_PRF, "profil_enki.choe")
tabu
    ketik("[TABU] Penyimpanan laporan profiler tertahan.")
tebus
    ketik("[TEBUS] Sesi inspeksi debug() selesai.")
pasrah

takdir.soft ui = muat_otim("profiler_enki.otim")
takdir.soft gaya = muat_snul("profiler_enki.snul")
retas_memori_dom(ui, "prf_rata", "RATA-RATA: " + rata + " ms")
retas_memori_dom(ui, "prf_item", "MODUL: " + aktif)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Inspector & Profiler Enki")
ketik("[CLI-PRF] Selesai pada epoch=" + t0)
pergi`,
  },

  // ==========================================================================
  // PILLAR 5: WORKAROUND 8 BUG ENKI C & KODE SIAP MIGRASI LLVM IR (4 Domains)
  // ==========================================================================
  {
    key: 'guard_usleep_bug07',
    pillar: 'enki_bugs_llvm',
    pillarLabelId: 'Workaround BUG-ENKI-07 (usleep > 71m)',
    pillarLabelEn: 'BUG-ENKI-07 Workaround (usleep > 71m Overflow)',
    pillarLabelJa: 'BUG-ENKI-07回避策（usleep 71分オーバーフロー）',
    pillarLabelEs: 'Solución Alternativa BUG-ENKI-07 (Desborde usleep)',
    nameId: 'Penjadwal Jangka Panjang Anti-Overflow usleep (BUG-ENKI-07)',
    nameEn: 'Long-Horizon Scheduler Avoiding 32-bit usleep Overflow (BUG-ENKI-07)',
    nameJa: '32bit usleepオーバーフロー回避長時間スケジューラ（BUG-ENKI-07）',
    nameEs: 'Planificador de Largo Plazo Anti-Desborde usleep (BUG-ENKI-07)',
    unllFile: 'lib/jeda_aman.unll',
    otimFile: 'jeda_aman.otim',
    snulFile: 'jeda_aman.snul',
    dbFile: 'jeda_aman.imah',
    choeFile: 'jadwal_aman.choe',
    envKey: 'KUNCI_JEDA_AMAN',
    featuredApis: [
      'jeda',
      'waktu',
      'jadwal',
      'siklus selama',
      'henti',
      'bulatkan',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/jeda_aman.unll — Memecah tidur panjang menjadi potongan <= 30s agar aman dari BUG-ENKI-07
ciptakan fungsi jumlah_potongan_30s(total_detik) maka
    jika total_detik <= 0 maka
        pulang 1
    putus
    pulang bulatkan(total_detik / 30)
putus`,
    otimCode: `#!datang
<wadah id="b07_akar" arah="kolom">
    <judul id="b07_judul">PENJADWAL ANTI-OVERFLOW USLEEP — GUARD BUG-ENKI-07</judul>
    <wadah id="b07_hud" arah="baris">
        <teks id="b07_target">TARGET TIDUR: 7200 DETIK</teks>
        <teks id="b07_mode">MODE: CHUNK 30s + EPOCH</teks>
    </wadah>
    <wadah_dinamis id="log_jeda"></wadah_dinamis>
    <wadah id="b07_aksi" arah="baris">
        <tombol id="btn_mulai_jeda">UJI CHUNK AMAN</tombol>
        <tombol id="btn_simpan_b07">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@b07_akar { latar: #0C1322FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@b07_judul { warna: #38BDF8FF; ukuran_huruf: 20; }
@b07_hud { latar: #15223AFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@log_jeda { latar: #101A2DFF; ruang_dalam: 12; }
@btn_simpan_b07 { latar: #0284C7FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
sowan "lib/jeda_aman.unll"

^^ BUG-ENKI-07: hindari jeda("2h") / > 4294 detik karena usleep(uint32_t) meluap di 71.5 menit!
takdir.soft target_detik = 7200
takdir.soft potongan = jumlah_potongan_30s(target_detik)
takdir.soft t_mulai = waktu()
takdir.soft langkah = 0

siklus selama langkah < 3 maka
    jeda(20)
    langkah = langkah + 1
    jika langkah >= 3 maka
        henti
    putus
putus

tanam_imah("jeda_aman.imah", "guard.potongan", potongan)
takdir.soft arsip = tarik_imah("jeda_aman.imah", "guard.potongan")
ketik("[BUG-07-SAFE] Target=" + target_detik + "s -> " + arsip + " potongan 30s | Mulai=" + t_mulai)
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/jeda_aman.unll"

takdir.hard KUNCI_B07 = tarik_rahasia("KUNCI_JEDA_AMAN")
takdir.soft target = 5400
takdir.soft total_chunk = jumlah_potongan_30s(target)
takdir.soft epoch_awal = waktu()

jadwal "10s" maka
    jeda(15)
    henti
putus

coba
    tanam_imah("jeda_aman.imah", "bug07.chunks", total_chunk)
    ekspor({ "target_s": target, "chunks_30s": total_chunk, "epoch": epoch_awal }, "jeda_aman.imah")
    enkripsi_berkas("jeda_aman.imah", KUNCI_B07, "jadwal_aman.choe")
tabu
    ketik("[TABU] Penyimpanan jadwal anti-overflow gagal.")
tebus
    ketik("[TEBUS] Timer deterministik siap migrasi LLVM nanosleep.")
pasrah

takdir.soft ui = muat_otim("jeda_aman.otim")
takdir.soft gaya = muat_snul("jeda_aman.snul")
retas_memori_dom(ui, "b07_target", "TARGET: " + target + "s (" + total_chunk + " chunk)")
retas_memori_dom(ui, "b07_mode", "AMAN BUG-ENKI-07 | EPOCH " + epoch_awal)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Guard BUG-ENKI-07 usleep")
ketik("[CLI-B07] TotalChunk=" + total_chunk)
pergi`,
  },
  {
    key: 'guard_arena_stack_bug0204',
    pillar: 'enki_bugs_llvm',
    pillarLabelId: 'Guard Arena 5 MB & Stack 4 KB (BUG-02/04)',
    pillarLabelEn: '5 MB Arena & 4 KB Stack Guard (BUG-ENKI-02/04)',
    pillarLabelJa: '5MBアリーナ＆4KBスタック保護（BUG-ENKI-02/04）',
    pillarLabelEs: 'Guardia de Arena 5 MB y Pila 4 KB (BUG-ENKI-02/04)',
    nameId: 'Streaming Chunk < 4 KB & Guard Arena 5 MB (BUG-ENKI-02/04)',
    nameEn: 'Sub-4KB Streaming & 5 MB Static Arena Guard (BUG-ENKI-02/04)',
    nameJa: '4KB未満ストリーミング＆5MB静的アリーナ保護（BUG-ENKI-02/04）',
    nameEs: 'Streaming < 4 KB y Guardia de Arena 5 MB (BUG-ENKI-02/04)',
    unllFile: 'lib/arena_guard.unll',
    otimFile: 'arena_guard.otim',
    snulFile: 'arena_guard.snul',
    dbFile: 'arena_guard.imah',
    choeFile: 'arena_audit.choe',
    envKey: 'KUNCI_ARENA_GUARD',
    featuredApis: [
      'baca_biner',
      'potong_biner',
      'panjang_biner',
      'debug',
      'ambil_array',
      'tambah_array',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/arena_guard.unll — Penjaga batas literal < 4096 byte & kapasitas Arena 5 MB
ciptakan fungsi pilih_alokasi_aman(ukuran_byte) maka
    jika ukuran_byte > 3800 maka
        pulang "GUNAKAN-STREAM-BINER-POTONG"
    lain jika ukuran_byte > 512 maka
        pulang "GUNAKAN-HEAP-DINAMIS"
    lain maka
        pulang "AMAN-ARENA-STATIS"
    putus
putus`,
    otimCode: `#!datang
<wadah id="arn_akar" arah="kolom">
    <judul id="arn_judul">GUARD ARENA 5 MB & STACK 4 KB — BUG-ENKI-02/04</judul>
    <wadah id="arn_hud" arah="baris">
        <teks id="arn_mode">STRATEGI: SIAGA</teks>
        <teks id="arn_byte">UKURAN CHUNK: 0 BYTE</teks>
    </wadah>
    <wadah_dinamis id="peta_memori"></wadah_dinamis>
    <wadah id="arn_aksi" arah="baris">
        <tombol id="btn_audit_mem">AUDIT ARENA</tombol>
        <tombol id="btn_simpan_arn">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@arn_akar { latar: #140D12FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: kotak; }
@arn_judul { warna: #FB7185FF; ukuran_huruf: 20; }
@arn_hud { latar: #261622FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@peta_memori { latar: #1C1019FF; ruang_dalam: 12; }
@btn_simpan_arn { latar: #E11D48FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
untuk array.dinamis
sowan "lib/arena_guard.unll"

^^ BUG-ENKI-02: hindari string literal > 4096 byte; muat data besar via baca_biner + potong_biner!
takdir.soft berkas = baca_biner("korpus_besar.bin")
takdir.soft total = panjang_biner(berkas)
takdir.soft potongan_aman = potong_biner(berkas, 0, 2048)
takdir.soft strategi = pilih_alokasi_aman(4200)
takdir.soft ringkas_arena = [64, 128, 256]
takdir.soft daftar_chunk = ["chunk-001"]
tambah_array(daftar_chunk, "chunk-002")

debug(ringkas_arena)
tanam_imah("arena_guard.imah", "memori.strategi", strategi)
ketik("[ARENA-GUARD] Strategi=" + strategi + " | Total=" + total + " | Chunk1=" + ambil_array(daftar_chunk, 1) + " | Slice=" + potongan_aman)
pergi`,
    fullAppCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/arena_guard.unll"

takdir.hard KUNCI_ARN = tarik_rahasia("KUNCI_ARENA_GUARD")
takdir.soft blob = baca_biner("payload_besar.bin")
takdir.soft ukuran = panjang_biner(blob)
takdir.soft blok_2kb = potong_biner(blob, 0, 2048)
takdir.soft strategi = pilih_alokasi_aman(4500)
takdir.soft tabel_ku = [10, 20, 30, 40]
takdir.soft antrean_ko = ["segmen-A"]
tambah_array(antrean_ko, "segmen-B")
debug(tabel_ku)

coba
    tanam_imah("arena_guard.imah", "audit.strategi", strategi)
    ekspor({ "strategi": strategi, "segmen": ambil_array(antrean_ko, 2) }, "arena_guard.imah")
    enkripsi_berkas("arena_guard.imah", KUNCI_ARN, "arena_audit.choe")
tabu
    ketik("[TABU] Audit arena memori gagal disimpan.")
tebus
    ketik("[TEBUS] Batas stack 4 KB & Arena 5 MB terjaga.")
pasrah

takdir.soft ui = muat_otim("arena_guard.otim")
takdir.soft gaya = muat_snul("arena_guard.snul")
retas_memori_dom(ui, "arn_mode", "STRATEGI: " + strategi)
retas_memori_dom(ui, "arn_byte", "SLICE <= 2048B | TOTAL=" + ukuran)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Guard Arena 5 MB & Stack 4 KB")
ketik("[CLI-ARENA] Blok=" + blok_2kb)
pergi`,
  },
  {
    key: 'guard_isolasi_mutasi',
    pillar: 'enki_bugs_llvm',
    pillarLabelId: 'Isolasi Mutasi & Zero-Leakage (BUG-01/03/05)',
    pillarLabelEn: 'Mutation Isolation & Zero-Leakage (BUG-ENKI-01/03/05)',
    pillarLabelJa: 'ミューテーション隔離＆リーク防止（BUG-ENKI-01/03/05）',
    pillarLabelEs: 'Aislamiento de Mutación y Cero Fugas (BUG-ENKI-01/03/05)',
    nameId: 'Isolasi Mutasi Objek & Pembersihan Sumber Daya (BUG-01/03/05)',
    nameEn: 'Object Mutation Isolation & Strict Resource Cleanup (BUG-01/03/05)',
    nameJa: 'オブジェクト変異隔離＆厳格リソース解放（BUG-01/03/05）',
    nameEs: 'Aislamiento de Mutación y Limpieza Estricta (BUG-01/03/05)',
    unllFile: 'lib/isolasi_aman.unll',
    otimFile: 'isolasi_aman.otim',
    snulFile: 'isolasi_aman.snul',
    dbFile: 'isolasi_aman.imah',
    choeFile: 'snapshot_aman.choe',
    envKey: 'KUNCI_ISOLASI_ENKI',
    featuredApis: [
      'tanam_imah',
      'tarik_imah',
      'cocok',
      'tebus',
      'hash',
      'enkripsi',
      'dekripsi',
      'waktu',
    ],
    unllCode: `^^ lib/isolasi_aman.unll — Validasi ketat kunci & verifikasi non-aliasing
ciptakan fungsi validasi_kunci_aman(kunci_teks) maka
    jika cocok(kunci_teks, "^[a-z0-9_\\.]+$") == "1" maka
        pulang "KUNCI-SAH"
    putus
    pulang "KUNCI-DITOLAK"
putus`,
    otimCode: `#!datang
<wadah id="iso_akar" arah="kolom">
    <judul id="iso_judul">ISOLASI MUTASI & CLEANUP TEBUS — BUG-ENKI-01/03/05</judul>
    <wadah id="iso_hud" arah="baris">
        <teks id="iso_kunci">VALIDASI KUNCI: SIAGA</teks>
        <teks id="iso_salin">SALINAN TERISOLASI: OK</teks>
    </wadah>
    <wadah_dinamis id="jejak_isolasi"></wadah_dinamis>
    <wadah id="iso_aksi" arah="baris">
        <tombol id="btn_uji_iso">UJI ISOLASI</tombol>
        <tombol id="btn_simpan_iso">SEGEL .CHOE</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@iso_akar { latar: #0B1418FF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@iso_judul { warna: #2DD4BFFF; ukuran_huruf: 20; }
@iso_hud { latar: #13252CFF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@jejak_isolasi { latar: #0E1C22FF; ruang_dalam: 12; }
@btn_simpan_iso { latar: #0D9488FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
butuh .anu
sowan "lib/isolasi_aman.unll"

takdir.hard KUNCI_ISO = tarik_rahasia("KUNCI_ISOLASI_ENKI")
takdir.soft kunci_db = "profil.salinan_v1"
takdir.soft sah = validasi_kunci_aman(kunci_db)
takdir.soft asli = enkripsi("saldo=500000", KUNCI_ISO)

coba
    tanam_imah("isolasi_aman.imah", kunci_db, asli)
    takdir.soft salinan_baru = tarik_imah("isolasi_aman.imah", kunci_db)
    takdir.soft terbaca = dekripsi(salinan_baru, KUNCI_ISO)
    ketik("[ISOLASI] Sah=" + sah + " | Terbaca=" + terbaca + " | Hash=" + hash(terbaca))
tabu
    ketik("[TABU] Pelanggaran isolasi memori tertahan.")
tebus
    ketik("[TEBUS] Seluruh sumber daya sementara dibebaskan tanpa bocor.")
pasrah
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/isolasi_aman.unll"

takdir.hard KUNCI_ISO = tarik_rahasia("KUNCI_ISOLASI_ENKI")
takdir.soft kunci_jalur = "dompet.snapshot_v2"
takdir.soft status_kunci = validasi_kunci_aman(kunci_jalur)
takdir.soft sandi = enkripsi("status=terisolasi|ts=" + waktu(), KUNCI_ISO)
takdir.soft hasil_salin = ""

coba
    tanam_imah("isolasi_aman.imah", kunci_jalur, sandi)
    hasil_salin = dekripsi(tarik_imah("isolasi_aman.imah", kunci_jalur), KUNCI_ISO)
    ekspor({ "kunci": status_kunci, "sidik": hash(hasil_salin) }, "isolasi_aman.imah")
    enkripsi_berkas("isolasi_aman.imah", KUNCI_ISO, "snapshot_aman.choe")
tabu
    ketik("[TABU] Gagal menyalin objek secara terisolasi.")
tebus
    ketik("[TEBUS] Pembersihan deterministik selesai (siap ARC/LLVM).")
pasrah

takdir.soft ui = muat_otim("isolasi_aman.otim")
takdir.soft gaya = muat_snul("isolasi_aman.snul")
retas_memori_dom(ui, "iso_kunci", "KUNCI: " + status_kunci)
retas_memori_dom(ui, "iso_salin", "DEKRIP: " + hasil_salin)
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Isolasi Mutasi & Cleanup")
ketik("[CLI-ISO] Selesai: " + hasil_salin)
pergi`,
  },
  {
    key: 'golden_oracle_llvm',
    pillar: 'enki_bugs_llvm',
    pillarLabelId: 'Golden Oracle Enki C vs LLVM IR',
    pillarLabelEn: 'Enki C vs LLVM IR Differential Golden Oracle',
    pillarLabelJa: 'Enki C対LLVM IR差分ゴールデンオラクル',
    pillarLabelEs: 'Oráculo Dorado Diferencial Enki C vs LLVM IR',
    nameId: 'Differential Test Harness & Golden Oracle Enki C vs LLVM IR',
    nameEn: 'Enki C vs LLVM IR Differential Golden Test Oracle',
    nameJa: 'Enki C対LLVM IR差分ゴールデンテスト・オラクル',
    nameEs: 'Arnés de Pruebas Diferenciales Enki C vs LLVM IR',
    unllFile: 'lib/golden_oracle.unll',
    otimFile: 'golden_oracle.otim',
    snulFile: 'golden_oracle.snul',
    dbFile: 'golden_oracle.imah',
    choeFile: 'oracle_llvm.choe',
    envKey: 'KUNCI_ORACLE_LLVM',
    featuredApis: [
      'eksekusi',
      'hash',
      'waktu',
      'ke_angka',
      'bulatkan',
      'baca',
      'tulis',
      'tanam_imah',
      'tarik_imah',
    ],
    unllCode: `^^ lib/golden_oracle.unll — Pembanding keluaran deterministik Enki C vs LLVM IR
ciptakan fungsi bandingkan_oracle(sidik_enki_c, sidik_llvm) maka
    jika sidik_enki_c == sidik_llvm maka
        pulang "IDENTIK-ZERO-REGRESI"
    putus
    pulang "DEVIA-PERLU-AUDIT"
putus`,
    otimCode: `#!datang
<wadah id="orc_akar" arah="kolom">
    <judul id="orc_judul">GOLDEN ORACLE — DIFFERENTIAL TEST ENKI C VS LLVM IR</judul>
    <wadah id="orc_hud" arah="baris">
        <teks id="orc_verdict">PARITAS: MEMERIKSA</teks>
        <teks id="orc_speed">SPEEDUP LLVM: 0x</teks>
    </wadah>
    <wadah_dinamis id="hasil_oracle"></wadah_dinamis>
    <wadah id="orc_aksi" arah="baris">
        <tombol id="btn_uji_llvm">JALANKAN DIFFERENTIAL</tombol>
        <tombol id="btn_simpan_orc">SIMPAN .IMAH</tombol>
    </wadah>
</wadah>
pergi!#`,
    snulCode: `@orc_akar { latar: #08121BFF; susunan: kolom; jarak: 10; ruang_dalam: 14; tui_bingkai: ganda; }
@orc_judul { warna: #10B981FF; ukuran_huruf: 20; }
@orc_hud { latar: #102435FF; susunan: baris; jarak: 14; ruang_dalam: 10; }
@hasil_oracle { latar: #0B1926FF; ruang_dalam: 12; }
@btn_simpan_orc { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
    coreCode: `datang
sowan "lib/golden_oracle.unll"

takdir.soft out_c = eksekusi("unul tes_kasus_01.unul")
takdir.soft out_llvm = eksekusi("unul-llvm --jit tes_kasus_01.unul")
takdir.soft sidik_c = hash(out_c)
takdir.soft sidik_l = hash(out_llvm)
takdir.soft paritas = bandingkan_oracle(sidik_c, sidik_l)
takdir.soft percepatan = bulatkan(ke_angka("14.8"))

tulis("oracle_report.txt", "PARITAS=" + paritas + "|SPEEDUP=" + percepatan + "x|EPOCH=" + waktu())
tanam_imah("golden_oracle.imah", "kasus01.paritas", paritas)
takdir.soft cek = tarik_imah("golden_oracle.imah", "kasus01.paritas")
ketik("[ORACLE-LLVM] Paritas=" + cek + " | Speedup=" + percepatan + "x")
pergi`,
    fullAppCode: `datang
butuh .anu
sowan "lib/golden_oracle.unll"

takdir.hard KUNCI_ORC = tarik_rahasia("KUNCI_ORACLE_LLVM")
takdir.soft t0 = waktu()
takdir.soft jalankan_c = eksekusi("unul benchmark_fib.unul")
takdir.soft jalankan_llvm = eksekusi("unul-llvm --aot benchmark_fib.unul")
takdir.soft h_c = hash(jalankan_c)
takdir.soft h_l = hash(jalankan_llvm)
takdir.soft vonis = bandingkan_oracle(h_c, h_l)
takdir.soft speedup = bulatkan(ke_angka("18.4"))

coba
    tulis("golden_oracle_log.txt", vonis + "|" + speedup + "x|" + t0)
    tanam_imah("golden_oracle.imah", "benchmark.vonis", vonis)
    ekspor({ "vonis": vonis, "speedup_x": speedup, "epoch": t0 }, "golden_oracle.imah")
    enkripsi_berkas("golden_oracle.imah", KUNCI_ORC, "oracle_llvm.choe")
tabu
    ketik("[TABU] Pengujian diferensial gagal menulis arsip.")
tebus
    ketik("[TEBUS] Harness differential Enki C vs LLVM selesai.")
pasrah

takdir.soft ui = muat_otim("golden_oracle.otim")
takdir.soft gaya = muat_snul("golden_oracle.snul")
retas_memori_dom(ui, "orc_verdict", "PARITAS: " + vonis)
retas_memori_dom(ui, "orc_speed", "SPEEDUP AOT: " + speedup + "x")
tampilkan_tui(ui, gaya)
tampilkan_gui(ui, gaya, "Golden Oracle Enki C vs LLVM")
ketik("[CLI-ORACLE] Vonis=" + vonis + " | Speedup=" + speedup + "x")
pergi`,
  },
];
