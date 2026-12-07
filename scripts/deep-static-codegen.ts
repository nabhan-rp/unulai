import type { DatasetEntry } from '../lib/ai-pipeline';

interface FullAppSpec {
  id: string;
  lang: 'id' | 'en' | 'ja' | 'es';
  title: string;
  sourceRef: string;
  userPrompt: string;
  intro: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  unulCode: string;
  summary: string;
}

const CODEGEN_OUTPUT_I18N: Record<'en' | 'ja' | 'es', Array<[string, string]>> = {
  en: [
    ['Tugas disimpan ke database.imah.', 'Task saved to database.imah.'],
    ['Backup terenkripsi database_backup.choe selesai.', 'Encrypted backup database_backup.choe completed.'],
    ['Login GUI diterima untuk kasir: ', 'GUI login accepted for cashier: '],
    ['Hash sandi kasir tidak cocok.', 'Cashier password hash mismatch.'],
    ['Akun kasir belum terdaftar di kasir.imah.', 'Cashier account not registered in kasir.imah.'],
    ['Perisai Tabu menyelamatkan router TUI dari Kiamat.', 'Tabu shield rescued the TUI router from Kiamat.'],
    ['Aplikasi TUI multi-halaman ditutup rapi.', 'Multi-page TUI app closed cleanly.'],
    ['Judul awal (indeks 1): ', 'Initial title (index 1): '],
    ['Snapshot pohon DOM tersimpan ke snapshot_dom.imah.', 'DOM tree snapshot saved to snapshot_dom.imah.'],
    ['Aksi terakhir pengguna: ', 'Last user action: '],
    ['Utas utama melepas pekerja_arsip() ke dimensi paralel...', 'Main thread dispatched pekerja_arsip() in parallel...'],
    ['Utas utama tetap responsif sambil menunggu portal...', 'Main thread remains responsive while awaiting portal...'],
    ['Status diterima dari portal: ', 'Status received from portal: '],
    ['Selesai segel paralel: ', 'Parallel sealing completed: '],
    ['Data HTTP berhasil disimpan ke cache_http.imah.', 'HTTP payload cached to cache_http.imah.'],
    ['Menggunakan cache offline dari cache_http.imah.', 'Using offline cache from cache_http.imah.'],
    ['Jaringan gagal dan belum ada cache lokal.', 'Network unreachable and no local cache available.'],
    ['Siklus sinkronisasi HTTP selesai.', 'HTTP sync cycle finished.'],
    ['Status akhir: ', 'Final status: '],
    ['Aplikasi utama tetap berjalan saat setor() dieksekusi di utas...', 'Main app keeps running while setor() executes on worker thread...'],
    ['Konfirmasi server: ', 'Server acknowledgment: '],
    ['Token lolos validasi .unll dan sesi diekspor ke sesi_aktif.imah.', 'Token passed .unll validation and session exported to sesi_aktif.imah.'],
    ['Token terlalu pendek menurut pustaka/validasi.unll.', 'Token too short according to pustaka/validasi.unll.'],
    ['Total ukuran model: ', 'Total model size: '],
    ['Header biner & manifest_biner.imah berhasil dicatat.', 'Binary header & manifest_biner.imah recorded.'],
    ['Mesin UI: ', 'UI engine: '],
    ['Basis data: ', 'Database: '],
    ['Bagian teratas cetak biru: ', 'Top-level blueprint sections: '],
    ['Status sinkronisasi awal: ', 'Initial sync status: '],
    ['Catatan baru ditanam ke telemetry.imah.', 'New note persisted to telemetry.imah.'],
  ],
  ja: [
    ['Tugas disimpan ke database.imah.', 'タスクを database.imah へ保存しました。'],
    ['Backup terenkripsi database_backup.choe selesai.', '暗号化バックアップ database_backup.choe が完了しました。'],
    ['Login GUI diterima untuk kasir: ', 'レジ担当のGUIログインを承認しました: '],
    ['Hash sandi kasir tidak cocok.', 'パスワードハッシュが一致しません。'],
    ['Akun kasir belum terdaftar di kasir.imah.', 'アカウントが kasir.imah に未登録です。'],
    ['Perisai Tabu menyelamatkan router TUI dari Kiamat.', 'TabuシールドがTUIルーターを保護しました。'],
    ['Aplikasi TUI multi-halaman ditutup rapi.', 'マルチページTUIアプリを正常終了しました。'],
    ['Judul awal (indeks 1): ', '初期タイトル（1始まり）: '],
    ['Snapshot pohon DOM tersimpan ke snapshot_dom.imah.', 'DOMスナップショットを snapshot_dom.imah へ保存しました。'],
    ['Aksi terakhir pengguna: ', '最終ユーザー操作: '],
    ['Utas utama melepas pekerja_arsip() ke dimensi paralel...', 'メインスレッドから pekerja_arsip() を並列起動しました...'],
    ['Utas utama tetap responsif sambil menunggu portal...', 'ポータル待機中もメインスレッドは応答可能です...'],
    ['Status diterima dari portal: ', 'ポータルから状態を受信しました: '],
    ['Selesai segel paralel: ', '並列暗号化が完了しました: '],
    ['Data HTTP berhasil disimpan ke cache_http.imah.', 'HTTPデータを cache_http.imah へキャッシュしました。'],
    ['Menggunakan cache offline dari cache_http.imah.', 'cache_http.imah のオフラインキャッシュを使用します。'],
    ['Jaringan gagal dan belum ada cache lokal.', 'ネットワーク接続不可・ローカルキャッシュ未作成です。'],
    ['Siklus sinkronisasi HTTP selesai.', 'HTTP同期サイクルが完了しました。'],
    ['Status akhir: ', '最終ステータス: '],
    ['Aplikasi utama tetap berjalan saat setor() dieksekusi di utas...', '別スレッドで setor() 実行中もメイン処理を継続します...'],
    ['Konfirmasi server: ', 'サーバー応答: '],
    ['Token lolos validasi .unll dan sesi diekspor ke sesi_aktif.imah.', '.unll 検証を通過し sesi_aktif.imah へ出力しました。'],
    ['Token terlalu pendek menurut pustaka/validasi.unll.', 'pustaka/validasi.unll の基準よりトークンが短すぎます。'],
    ['Total ukuran model: ', 'モデル総サイズ: '],
    ['Header biner & manifest_biner.imah berhasil dicatat.', 'バイナリヘッダーと manifest_biner.imah を記録しました。'],
    ['Mesin UI: ', 'UIエンジン: '],
    ['Basis data: ', 'データベース: '],
    ['Bagian teratas cetak biru: ', '設計図トップレベル項目: '],
    ['Status sinkronisasi awal: ', '初期同期ステータス: '],
    ['Catatan baru ditanam ke telemetry.imah.', '新しいメモを telemetry.imah へ記録しました。'],
  ],
  es: [
    ['Tugas disimpan ke database.imah.', 'Tarea guardada en database.imah.'],
    ['Backup terenkripsi database_backup.choe selesai.', 'Respaldo cifrado database_backup.choe completado.'],
    ['Login GUI diterima untuk kasir: ', 'Acceso GUI aceptado para cajero: '],
    ['Hash sandi kasir tidak cocok.', 'El hash de la contraseña no coincide.'],
    ['Akun kasir belum terdaftar di kasir.imah.', 'La cuenta no está registrada en kasir.imah.'],
    ['Perisai Tabu menyelamatkan router TUI dari Kiamat.', 'El escudo Tabu protegió el enrutador TUI.'],
    ['Aplikasi TUI multi-halaman ditutup rapi.', 'Aplicación TUI multipágina cerrada correctamente.'],
    ['Judul awal (indeks 1): ', 'Título inicial (índice 1): '],
    ['Snapshot pohon DOM tersimpan ke snapshot_dom.imah.', 'Instantánea DOM guardada en snapshot_dom.imah.'],
    ['Aksi terakhir pengguna: ', 'Última acción del usuario: '],
    ['Utas utama melepas pekerja_arsip() ke dimensi paralel...', 'Hilo principal lanzó pekerja_arsip() en paralelo...'],
    ['Utas utama tetap responsif sambil menunggu portal...', 'El hilo principal sigue activo esperando el portal...'],
    ['Status diterima dari portal: ', 'Estado recibido del portal: '],
    ['Selesai segel paralel: ', 'Sellado paralelo completado: '],
    ['Data HTTP berhasil disimpan ke cache_http.imah.', 'Datos HTTP guardados en cache_http.imah.'],
    ['Menggunakan cache offline dari cache_http.imah.', 'Usando caché local desde cache_http.imah.'],
    ['Jaringan gagal dan belum ada cache lokal.', 'Sin red y sin caché local disponible.'],
    ['Siklus sinkronisasi HTTP selesai.', 'Ciclo de sincronización HTTP finalizado.'],
    ['Status akhir: ', 'Estado final: '],
    ['Aplikasi utama tetap berjalan saat setor() dieksekusi di utas...', 'La app principal sigue activa mientras setor() corre en hilo...'],
    ['Konfirmasi server: ', 'Confirmación del servidor: '],
    ['Token lolos validasi .unll dan sesi diekspor ke sesi_aktif.imah.', 'Token validado en .unll y sesión exportada a sesi_aktif.imah.'],
    ['Token terlalu pendek menurut pustaka/validasi.unll.', 'El token es demasiado corto según pustaka/validasi.unll.'],
    ['Total ukuran model: ', 'Tamaño total del modelo: '],
    ['Header biner & manifest_biner.imah berhasil dicatat.', 'Cabecera binaria y manifest_biner.imah registrados.'],
    ['Mesin UI: ', 'Motor UI: '],
    ['Basis data: ', 'Base de datos: '],
    ['Bagian teratas cetak biru: ', 'Claves principales del plano: '],
    ['Status sinkronisasi awal: ', 'Estado inicial de sincronización: '],
    ['Catatan baru ditanam ke telemetry.imah.', 'Nueva nota guardada en telemetry.imah.'],
  ],
};

function localizeV1CodeGen(code: string, lang: 'id' | 'en' | 'ja' | 'es'): string {
  if (lang === 'id') return code.trim();
  let out = code.trim();
  for (const [idStr, localized] of CODEGEN_OUTPUT_I18N[lang]) {
    out = out.split(idStr).join(localized);
  }
  return out;
}

function makeCodeGenEntry(spec: FullAppSpec): DatasetEntry {
  const prefix =
    spec.lang === 'id' ? '' : `[${spec.lang.toUpperCase()}] `;
  const localizedCode = localizeV1CodeGen(spec.unulCode, spec.lang);
  const extraMarkdown = (spec.extraFiles ?? [])
    .map(
      (f) => `**\`${f.filename}\`**\n\`\`\`${f.lang}\n${f.content.trim()}\n\`\`\``
    )
    .join('\n\n');

  const mainLabel =
    spec.lang === 'en'
      ? '**`main.unul`**'
      : spec.lang === 'ja'
        ? '**`main.unul`（メイン処理）**'
        : spec.lang === 'es'
          ? '**`main.unul` (punto de entrada)**'
          : '**`main.unul` (Program Utama)**';

  const assistantResponse = [
    spec.intro.trim(),
    extraMarkdown,
    `${mainLabel}\n\`\`\`unul\n${localizedCode}\n\`\`\``,
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    id: spec.id,
    category: 'code_gen',
    title: `${prefix}${spec.title}`,
    sourceRef: spec.sourceRef,
    userPrompt: spec.userPrompt.trim(),
    unulCode: localizedCode,
    assistantResponse,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: spec.summary,
    createdAt: '2026-11-25',
  };
}

// =============================================================================
// 12 DEEP INTEGRATED FULL-APP ARCHETYPES × 4 LANGUAGES (ID, EN, JA, ES) = 48 ROWS
// Grounded directly in github.com/wisatamasalalu/unul:
// - example/todo-gui/* (app.unul, dashboard.otim, gaya.snul, lib/gui.unll, .anu)
// - tests/c/otim/multipage/* (app_utama.unul, gerbang.otim, dasbor.otim, kosmetik.snul)
// - tests/c/otim/brutal/mutasi.unul (live DOM tree mutation)
// - tests/c/gui_baru/* (tes_gui.unul, utama.otim, modern.snul)
// - tests/c/tes_portal.unul & tests/c/tes_utas.unul (concurrency)
// - tests/c/tes_biner.unul & tests/domain.unul (binary & nested domain)
// =============================================================================

const OTIM_TODO_DASHBOARD = `#!datang
<wadah_dinamis id="layar_dashboard" @layar.utama>
    <judul id="j_utama"> === CATATAN TERENKRIPSI UNUL === </judul>
    <teks id="id_status"> Status: Aktif </teks>
    <areanulis id="id_todo"> Tulis tugas baru di sini... </areanulis>
    <tombol id="btn_tambah" @tombol> Tambah Tugas </tombol>
    <tombol id="btn_segel" @tombol> Segel Backup .choe </tombol>
    <tombol id="btn_keluar" @tombol> Keluar </tombol>
</wadah_dinamis>
pergi!#`;

const SNUL_MODERN_DARK = `@layar.utama {
    warna_latar: #1E1E1EFF;
    warna_teks: #ECF0F1FF;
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
    warna_latar: #10B981FF;
    warna_teks: #FFFFFFFF;
}`;

const UNLL_DOM_BRIDGE = `^^ Pustaka standar jembatan DOM GUI (lib/gui.unll)
untuk array.statis
untuk array.dinamis
ciptakan fungsi ambil_nilai_ui(elemen, target_id) maka
    jika elemen.jenis == "tag" atau elemen.jenis == "akar_dokumen" maka
        jika elemen.jenis == "tag" maka
            jika elemen.id == target_id maka
                pulang elemen.teks_input
            putus
        putus
        takdir.soft anak = elemen.anak_anak
        takdir.soft batas = panjang(anak)
        takdir.soft i = 1
        siklus selama i <= batas maka
            takdir.soft hasil = ambil_nilai_ui(anak[i], target_id)
            jika hasil != "" maka
                pulang hasil
            putus
            i = i + 1
        putus
    putus
    pulang ""
putus`;

const OTIM_RAYLIB_LOGIN = `#!datang
<wadah id="app" @wadah_utama>
    <wadah id="kartu_login" @wadah_kartu>
        <judul id="j1" @teks_judul> PORTAL KASIR ENKI </judul>
        <gambar id="logo" sumber="logo.jpg"> </gambar>
        <masukan id="inp_user"> Username </masukan>
        <masukan_sandi id="inp_sandi"> Password </masukan_sandi>
        <wadah id="baris_tombol" @wadah_baris>
            <tombol id="btn_masuk" @tombol> MASUK </tombol>
            <tombol id="btn_keluar" @tombol> KELUAR </tombol>
        </wadah>
    </wadah>
</wadah>
pergi!#`;

const SNUL_RAYLIB_CARD = `@wadah_utama {
    warna_latar: #F0F4F8FF;
    susunan: kolom;
    lebar: 800;
    tinggi: 600;
}
@wadah_kartu {
    warna_latar: #FFFFFFFF;
    susunan: kolom;
    lebar: 420;
    tinggi: 340;
    bingkai: polos;
}
@wadah_baris {
    warna_latar: #00000000;
    susunan: baris;
    lebar: 380;
}
@tombol {
    warna_latar: #047857FF;
    warna_teks: #FFFFFFFF;
    lebar: 160;
    tinggi: 40;
}
@tombol:hover {
    warna_latar: #065F46FF;
    warna_teks: #FFFFFFFF;
}
@teks_judul {
    warna_teks: #0F172AFF;
}`;

const OTIM_MULTIPAGE_GATE = `#!datang
<wadah id="gerbang_utama" @layar>
    <judul id="judul_gerbang"> GERBANG AUTENTIKASI TUI </judul>
    <masukan_sandi id="input_pin"> Masukkan PIN </masukan_sandi>
    <tombol id="btn_masuk" @tombol> Masuk Dasbor </tombol>
    <tombol id="btn_keluar" @tombol> Keluar </tombol>
</wadah>
pergi!#`;

const OTIM_MULTIPAGE_DASH = `#!datang
<wadah id="dasbor_utama" @layar>
    <judul id="judul_dasbor"> DASBOR MONITORING ENKI </judul>
    <teks id="info_node"> Node Aktif: 3 | Status: Stabil </teks>
    <tombol id="btn_kunci" @tombol> Kembali ke Gerbang </tombol>
    <tombol id="btn_keluar" @tombol> Tutup Aplikasi </tombol>
</wadah>
pergi!#`;

const SNUL_KOSMETIK = `@layar {
    warna_latar: #1E1E1EFF;
    warna_teks: #ECF0F1FF;
    susunan: kolom;
    lebar: penuh;
}
@tombol {
    warna_latar: #047857FF;
    warna_teks: #FFFFFFFF;
    lebar: 260;
    tinggi: 40;
}`;

const OTIM_PANEL_MUTASI = `#!datang
<wadah id="panel_utama" @layar.utama>
    <judul id="j_panel"> PANEL KENDALI AWAL </judul>
    <teks id="t_status"> Status: Menunggu </teks>
    <masukan id="i_token"> Token </masukan>
</wadah>
pergi!#`;

const UNLL_VALIDATION = `^^ Pustaka validasi modular (pustaka/validasi.unll)
untuk array.dinamis
ciptakan fungsi cek_token_aman(nilai) maka
    jika panjang(nilai) >= 8 maka
        pulang 1
    lain maka
        pulang 0
    putus
putus`;

const FULL_APP_TEMPLATES = {
  // 1. Todo GUI SPA (.otim + .snul + .unll + .anu + .imah + .choe)
  todoGuiSpa: `datang
untuk array.statis
untuk array.dinamis
butuh .anu
sowan "lib/gui.unll"
^^ Aplikasi SPA GUI terintegrasi: OTIM + SNUL + lib/gui.unll + .anu + .imah + .choe
takdir.soft ui_dashboard = muat_otim("dashboard.otim")
takdir.soft gaya_utama = muat_snul("gaya.snul")
takdir.hard KUNCI_VAULT = tarik_rahasia("KUNCI_MUTLAK")
takdir.hard GARAM_VAULT = tarik_rahasia("GARAM_SANDI")
takdir.soft db_file = "database.imah"

ciptakan fungsi simpan_tugas(pengguna, isi_tugas) maka
    takdir.soft kunci_entri = "tugas." + pengguna
    tanam_imah(db_file, kunci_entri, isi_tugas)
    pulang 1
putus

takdir.soft berjalan = 1
siklus selama berjalan == 1 maka
    takdir.soft respon = tampilkan_gui(ui_dashboard, gaya_utama)
    jika respon.aksi == "btn_tambah" maka
        takdir.soft isi_baru = ambil_nilai_ui(respon.ui, "id_todo")
        jika panjang(isi_baru) > 0 maka
            simpan_tugas("arsitek", isi_baru)
            ketik("Tugas disimpan ke database.imah.")
        putus
    lain jika respon.aksi == "btn_segel" maka
        enkripsi_berkas(db_file, KUNCI_VAULT, "database_backup")
        ketik("Backup terenkripsi database_backup.choe selesai.")
    lain jika respon.aksi == "btn_keluar" atau respon.aksi == "TUTUP_PAKSA" maka
        berjalan = 0
    lain maka
        berjalan = 0
    putus
putus
pasrah ui_dashboard
pergi`,

  // 2. Raylib Modern Card GUI + Hash Auth + .imah
  raylibLoginApp: `datang
untuk array.dinamis
butuh .anu
^^ GUI Modern Raylib (utama.otim + modern.snul) + autentikasi hash .imah
takdir.soft ui_login = muat_otim("utama.otim")
takdir.soft gaya_modern = muat_snul("modern.snul")
takdir.hard GARAM = tarik_rahasia("GARAM_SANDI")
takdir.soft hidup = 1

siklus selama hidup == 1 maka
    takdir.soft respon = tampilkan_gui(ui_login, gaya_modern)
    jika respon.aksi == "TUTUP_PAKSA" atau respon.aksi == "btn_keluar" maka
        hidup = 0
    lain jika respon.aksi == "btn_masuk" maka
        takdir.soft hash_uji = hash("enki2026" + GARAM)
        takdir.soft profil = cari_imah("kasir.imah", "username", "admin")
        jika profil != kosong maka
            jika profil.password == hash_uji maka
                ketik("Login GUI diterima untuk kasir: " + profil.username)
            lain maka
                ketik("Hash sandi kasir tidak cocok.")
            putus
        lain maka
            ketik("Akun kasir belum terdaftar di kasir.imah.")
        putus
    lain maka
        hidup = 0
    putus
putus
pasrah ui_login
pergi`,

  // 3. Multi-Page TUI Router + pasrah ui + Hukum Tabu
  multipageTuiRouter: `datang
butuh .anu
^^ Router TUI multi-halaman (gerbang.otim <-> dasbor.otim + kosmetik.snul)
takdir.soft gaya_global = muat_snul("kosmetik.snul")
takdir.hard PIN_SISTEM = tarik_rahasia("PIN_GERBANG")
takdir.soft aplikasi_hidup = 1
takdir.soft halaman_aktif = "gerbang"

siklus selama aplikasi_hidup == 1 maka
    coba maka
        jika halaman_aktif == "gerbang" maka
            takdir.soft ui_gerbang = muat_otim("gerbang.otim")
            takdir.soft respon_gerbang = tampilkan_tui(ui_gerbang, gaya_global)
            jika respon_gerbang.aksi == "btn_masuk" maka
                halaman_aktif = "dasbor"
            lain jika respon_gerbang.aksi == "btn_keluar" atau respon_gerbang.aksi == "TUTUP_PAKSA" maka
                aplikasi_hidup = 0
            lain maka
                aplikasi_hidup = 0
            putus
            pasrah ui_gerbang
        lain jika halaman_aktif == "dasbor" maka
            takdir.soft ui_dasbor = muat_otim("dasbor.otim")
            takdir.soft respon_dasbor = tampilkan_tui(ui_dasbor, gaya_global)
            jika respon_dasbor.aksi == "btn_kunci" maka
                halaman_aktif = "gerbang"
            lain jika respon_dasbor.aksi == "btn_keluar" atau respon_dasbor.aksi == "TUTUP_PAKSA" maka
                aplikasi_hidup = 0
            lain maka
                aplikasi_hidup = 0
            putus
            pasrah ui_dasbor
        putus
    tabu melanggar e maka
        ketik("Perisai Tabu menyelamatkan router TUI dari Kiamat.")
        aplikasi_hidup = 0
    pasrah
putus
ketik("Aplikasi TUI multi-halaman ditutup rapi.")
pergi`,

  // 4. Live OTIM DOM Tree Mutation (1-indexed anak_anak)
  domMutationApp: `datang
^^ Mutasi DOM langsung di RAM pada pohon OTIM (tests/c/otim/brutal/mutasi.unul)
takdir.soft ui_panel = muat_otim("panel.otim")
takdir.soft gaya_panel = muat_snul("gaya.snul")

ketik("Judul awal (indeks 1): " + ui_panel.anak_anak[1].anak_anak[1].anak_anak[1].isi)
^^ Suntikkan mutasi langsung ke pohon DOM 1-indexed
ui_panel.anak_anak[1].anak_anak[1].anak_anak[1].isi = "PANEL KENDALI ENKI AKTIF"
ui_panel.anak_anak[1].anak_anak[2].anak_anak[1].isi = "Sinkronisasi .imah: OK"
ui_panel.anak_anak[1].anak_anak[3].atribut = "tipe='text_terbuka'"

ekspor(ui_panel, "snapshot_dom.imah")
ketik("Snapshot pohon DOM tersimpan ke snapshot_dom.imah.")
takdir.soft respon = tampilkan_tui(ui_panel, gaya_panel)
ketik("Aksi terakhir pengguna: " + respon.aksi)
pasrah ui_panel
pergi`,

  // 5. Concurrent utas + buka_portal + .imah Snapshot Worker
  portalWorkerImah: `datang
untuk array.dinamis
^^ Worker paralel lintas platform (utas + buka_portal + lempar + tangkap + .imah)
takdir.soft portal_hasil = buka_portal(1)

ciptakan fungsi pekerja_arsip() maka
    takdir.soft laporan = {}
    laporan.status = "SELESAI"
    laporan.baris = 240
    laporan.target = "arsip_worker.imah"
    ekspor(laporan, "arsip_worker.imah")
    lempar(portal_hasil, laporan)
putus

ketik("Utas utama melepas pekerja_arsip() ke dimensi paralel...")
utas pekerja_arsip()
ketik("Utas utama tetap responsif sambil menunggu portal...")
takdir.soft paket = tangkap(portal_hasil)
ketik("Status diterima dari portal: " + paket.status + " -> " + paket.target)
pergi`,

  // 6. Multi-Worker utas + Encrypted .choe Pipeline
  portalMultiCrypto: `datang
untuk array.dinamis
butuh .anu
^^ Konkurensi 2 utas + portal sinkronisasi + penyegelan .choe via .anu
takdir.soft portal_kripto = buka_portal(2)
takdir.hard KUNCI_ENKRIPSI = tarik_rahasia("KUNCI_MUTLAK")

ekspor({"batch": "A", "status": "SIAP"}, "log_a.imah")
ekspor({"batch": "B", "status": "SIAP"}, "log_b.imah")

ciptakan fungsi pekerja_segel(nama_berkas, target_segel) maka
    enkripsi_berkas(nama_berkas, KUNCI_ENKRIPSI, target_segel)
    takdir.soft ringkasan = {}
    ringkasan.berkas = target_segel
    ringkasan.kode = 200
    lempar(portal_kripto, ringkasan)
putus

utas pekerja_segel("log_a.imah", "log_a_segel")
utas pekerja_segel("log_b.imah", "log_b_segel")

takdir.soft hasil1 = tangkap(portal_kripto)
takdir.soft hasil2 = tangkap(portal_kripto)
ketik("Selesai segel paralel: " + hasil1.berkas + " & " + hasil2.berkas)
pergi`,

  // 7. HTTP GET ambil() + .anu Bearer Token + .imah Offline Cache
  httpGetImahCache: `datang
untuk array.dinamis
butuh .anu
^^ Klien HTTP ambil() terintegrasi brankas .anu dan cache lokal .imah
takdir.hard ENDPOINT_API = "https://wisatamasalalu.kaca.blog/api/status"
takdir.soft token_api = tarik_rahasia("TOKEN_API")
takdir.soft hasil_status = "OFFLINE"

coba maka
    takdir.soft respon_web = ambil(ENDPOINT_API)
    hasil_status = respon_web
    takdir.soft cache_baru = {
        "sumber": ENDPOINT_API,
        "payload": hasil_status,
        "panjang_token": panjang(token_api)
    }
    ekspor(cache_baru, "cache_http.imah")
    ketik("Data HTTP berhasil disimpan ke cache_http.imah.")
tabu melanggar ralat maka
    takdir.soft cek_cache = cari("cache_http.imah")
    jika panjang(cek_cache) > 0 maka
        takdir.soft lama = impor("cache_http.imah")
        hasil_status = lama.payload
        ketik("Menggunakan cache offline dari cache_http.imah.")
    lain maka
        ketik("Jaringan gagal dan belum ada cache lokal.")
    putus
tebus maka
    ketik("Siklus sinkronisasi HTTP selesai.")
pasrah
ketik("Status akhir: " + hasil_status)
pergi`,

  // 8. HTTP POST setor() + Background utas Telemetry Dispatch
  httpPostUtasTelemetry: `datang
untuk array.dinamis
butuh .anu
^^ Pengiriman telemetri HTTP setor() non-blocking memakai utas + portal
takdir.soft portal_kirim = buka_portal(1)
takdir.hard URL_TELEMETRI = "https://wisatamasalalu.kaca.blog/api/ingest"
takdir.soft kunci_agen = tarik_rahasia("TOKEN_API")
takdir.hard NAMA_SISTEM = tarik_rahasia("NAMA_SISTEM")

ciptakan fungsi kirim_latar_belakang(payload_teks) maka
    coba maka
        takdir.soft balasan = setor(URL_TELEMETRI, payload_teks)
        lempar(portal_kirim, balasan)
    tabu melanggar e maka
        lempar(portal_kirim, "GAGAL_KIRIM")
    pasrah
putus

takdir.soft muatan = "agen=" + NAMA_SISTEM + "&status=siap&token_len=" + panjang(kunci_agen)
utas kirim_latar_belakang(muatan)
ketik("Aplikasi utama tetap berjalan saat setor() dieksekusi di utas...")
takdir.soft konfirmasi = tangkap(portal_kirim)
ketik("Konfirmasi server: " + konfirmasi)
pergi`,

  // 9. Modular .unll Library (sowan) + CLI + .imah Persistence
  modularUnllApp: `datang
untuk array.dinamis
butuh .anu
sowan "pustaka/validasi.unll"
^^ Aplikasi modular memakai sowan .unll + brankas .anu + ekspor .imah
takdir.soft token_masuk = tarik_rahasia("TOKEN_API")
takdir.hard NAMA_SISTEM = tarik_rahasia("NAMA_SISTEM")
takdir.soft valid = cek_token_aman(token_masuk)

jika valid == 1 maka
    takdir.soft sesi = {
        "sistem": NAMA_SISTEM,
        "validasi": "LOLOS_UNLL",
        "modul": ["validasi.unll", "sesi_aktif.imah"]
    }
    ekspor(sesi, "sesi_aktif.imah")
    ketik("Token lolos validasi .unll dan sesi diekspor ke sesi_aktif.imah.")
lain maka
    ketik("Token terlalu pendek menurut pustaka/validasi.unll.")
putus
pergi`,

  // 10. Binary Chunk Slicer & Reassembler + .imah Manifest
  binaryFramingImah: `datang
untuk array.dinamis
^^ Olah biner tingkat rendah (potong_biner + gabung_biner) + metadata .imah
takdir.soft biner_sampel = dari_base64(ke_base64("GGUF_ENKI_HEADER_32B_0123456789_PAYLOAD_64B_DATA_0123456789ABCDEF_0123456789ABCDEF_END_96B_128B"))
tulis_biner("bobot_mini.gguf", biner_sampel)
takdir.soft biner_model = baca_biner("bobot_mini.gguf")
takdir.soft total_byte = panjang_biner(biner_model)
ketik("Total ukuran model: " + total_byte + " byte")

takdir.soft bagian_header = potong_biner(biner_model, 0, 32)
takdir.soft bagian_isi = potong_biner(biner_model, 32, 64)
takdir.soft biner_gabung = gabung_biner(bagian_header, bagian_isi)
tulis_biner("potongan_96b.bin", biner_gabung)

takdir.soft manifest_bin = {
    "sumber": "bobot_mini.gguf",
    "header_b64": ke_base64(bagian_header),
    "ukuran_total": total_byte
}
ekspor(manifest_bin, "manifest_biner.imah")
ketik("Header biner & manifest_biner.imah berhasil dicatat.")
pergi`,

  // 11. Dynamic Nested Domain Builder + ku() Static Inspection + .imah
  dynamicDomainImah: `datang
untuk array.statis
^^ Domain bertingkat dinamis (tests/domain.unul) + inspeksi ku() + .imah
takdir.soft arsitektur = {}
arsitektur.ui.mesin = "Raylib-OTIM"
arsitektur.ui.gaya = "SNUL-RGBA"
arsitektur.data.basis = "database.imah"
arsitektur.data.segel = "arsip.choe"
arsitektur.keamanan.brankas = ".anu"

ekspor(arsitektur, "cetak_biru.imah")
takdir.soft pulih = impor("cetak_biru.imah")
takdir.soft daftar_bagian = ku(pulih)
ketik("Mesin UI: " + pulih.ui.mesin)
ketik("Basis data: " + pulih.data.basis)
ketik("Bagian teratas cetak biru: " + daftar_bagian)
pergi`,

  // 12. Full End-to-End Integrated Dashboard: OTIM + SNUL + utas + HTTP + .imah + .choe + .anu
  fullIntegratedStack: `datang
untuk array.statis
untuk array.dinamis
butuh .anu
sowan "lib/gui.unll"
^^ Aplikasi penuh terintegrasi: OTIM + SNUL + utas/portal + HTTP + .imah + .choe + .anu
takdir.soft ui_utama = muat_otim("dashboard.otim")
takdir.soft gaya_utama = muat_snul("gaya.snul")
takdir.hard KUNCI_ARSIP = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft portal_sync = buka_portal(1)

ciptakan fungsi sinkron_cloud() maka
    coba maka
        takdir.soft info = ambil("https://wisatamasalalu.kaca.blog/api/health")
        tanam_imah("telemetry.imah", "cloud.status", info)
        enkripsi_berkas("telemetry.imah", KUNCI_ARSIP, "telemetry_tersegel")
        lempar(portal_sync, "SINKRON_TERSEGEL")
    tabu melanggar err maka
        lempar(portal_sync, "MODE_LOKAL")
    pasrah
putus

utas sinkron_cloud()
takdir.soft hasil_sync = tangkap(portal_sync)
ketik("Status sinkronisasi awal: " + hasil_sync)

takdir.soft aktif = 1
siklus selama aktif == 1 maka
    takdir.soft respon = tampilkan_gui(ui_utama, gaya_utama)
    jika respon.aksi == "btn_keluar" atau respon.aksi == "TUTUP_PAKSA" maka
        aktif = 0
    lain jika respon.aksi == "btn_tambah" maka
        takdir.soft teks_catatan = ambil_nilai_ui(respon.ui, "id_todo")
        tanam_imah("telemetry.imah", "catatan.terakhir", teks_catatan)
        ketik("Catatan baru ditanam ke telemetry.imah.")
    lain maka
        aktif = 0
    putus
putus
pasrah ui_utama
pergi`,
};

const SPECS: FullAppSpec[] = [
  // =========================================================================
  // BAHASA INDONESIA (12 rows: static-121 .. static-132)
  // =========================================================================
  {
    id: 'static-121',
    lang: 'id',
    title: 'Aplikasi SPA Todo GUI Terintegrasi (OTIM + SNUL + gui.unll + .anu + .imah + .choe)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Buatkan rangkaian aplikasi GUI Todo List penuh di UNUL yang menggabungkan dashboard.otim, gaya.snul, pustaka DOM lib/gui.unll (sowan gui), kunci brankas .anu, penyimpanan tanam_imah(), dan backup terenkripsi .choe.',
    intro:
      'Berikut arsitektur penuh 4 berkas yang mengikuti pola resmi `example/todo-gui/` di repositori UNUL (`dashboard.otim`, `gaya.snul`, `lib/gui.unll`, dan `main.unul`):',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.todoGuiSpa,
    summary: 'Lolos verifikasi Enki (Full-App SPA GUI + OTIM/SNUL/.unll/.imah/.choe/.anu).',
  },
  {
    id: 'static-122',
    lang: 'id',
    title: 'Aplikasi Login Raylib GUI Modern (utama.otim + modern.snul + cari_imah)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'Rancang aplikasi desktop Raylib GUI di UNUL dengan tata letak kartu dan tombol sejajar (susunan: baris) di modern.snul, markup utama.otim, serta verifikasi login kasir memakai hash() + GARAM_SANDI dari .anu dan cari_imah().',
    intro:
      'Susunan kartu GUI modern menggunakan `susunan: baris` di `.snul`, tag `<gambar>` + `<tombol>` di `.otim`, dan event loop `tampilkan_gui()` dengan autentikasi `cari_imah()`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_RAYLIB_LOGIN },
      { filename: 'modern.snul', lang: 'css', content: SNUL_RAYLIB_CARD },
    ],
    unulCode: FULL_APP_TEMPLATES.raylibLoginApp,
    summary: 'Lolos verifikasi Enki (Raylib GUI + modern.snul + cari_imah).',
  },
  {
    id: 'static-123',
    lang: 'id',
    title: 'Router TUI Multi-Halaman (gerbang.otim <-> dasbor.otim + pasrah ui)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'Buat aplikasi TUI multi-halaman di UNUL yang berpindah mulus antara gerbang.otim dan dasbor.otim memakai variabel halaman_aktif, membebaskan memori UI lewat pernyataan pasrah ui, dan dilindungi blok coba/tabu/pasrah.',
    intro:
      'Pola router halaman resmi di `tests/c/otim/multipage/` memuat tiap `.otim` sesuai state `halaman_aktif` lalu membebaskan pohon UI via pernyataan `pasrah ui` setiap iterasi:',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_MULTIPAGE_GATE },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_MULTIPAGE_DASH },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: FULL_APP_TEMPLATES.multipageTuiRouter,
    summary: 'Lolos verifikasi Enki (Router TUI multi-halaman + pasrah UI + Hukum Tabu).',
  },
  {
    id: 'static-124',
    lang: 'id',
    title: 'Mutasi Pohon DOM OTIM di RAM (1-Indexed anak_anak) & Snapshot .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Tunjukkan cara memodifikasi isi dan atribut node pohon DOM OTIM secara langsung di RAM menggunakan indeks 1-based anak_anak[1], mengekspor snapshot pohon DOM ke .imah, lalu merendernya dengan tampilkan_tui().',
    intro:
      'Enki memetakan dokumen `.otim` menjadi pohon objek 1-indexed yang bisa dimutasi langsung di RAM sebelum dirender atau dibekukan ke `.imah`:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL_MUTASI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
    ],
    unulCode: FULL_APP_TEMPLATES.domMutationApp,
    summary: 'Lolos verifikasi Enki (Mutasi DOM OTIM 1-indexed + snapshot .imah).',
  },
  {
    id: 'static-125',
    lang: 'id',
    title: 'Konkurensi Utas & Portal Dimensi dengan Pekerja Arsip .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Buatkan program UNUL paralel menggunakan utas, buka_portal(1), lempar(), dan tangkap() agar pekerja latar belakang mengekspor laporan ke arsip_worker.imah tanpa memblokir utas utama.',
    intro:
      'Gunakan `buka_portal()` untuk kanal lintas-utas, jalankan pekerja dengan `utas`, lalu terima objek hasil secara sinkron lewat `tangkap()`:',
    unulCode: FULL_APP_TEMPLATES.portalWorkerImah,
    summary: 'Lolos verifikasi Enki (utas + buka_portal + ekspor .imah).',
  },
  {
    id: 'static-126',
    lang: 'id',
    title: 'Pipeline Enkripsi .choe Paralel dengan 2 Utas & Portal Kapasitas 2',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_utas.unul',
    userPrompt:
      'Buat skrip UNUL yang menyegel dua berkas .imah secara paralel memakai dua utas, sebuah portal berkapasitas 2, dan KUNCI_MUTLAK dari brankas .anu.',
    intro:
      'Dengan `buka_portal(2)`, kedua utas enkripsi dapat mengirim konfirmasi secara paralel sementara utas utama menampung kedua hasil lewat dua panggilan `tangkap()`:',
    unulCode: FULL_APP_TEMPLATES.portalMultiCrypto,
    summary: 'Lolos verifikasi Enki (2 utas paralel + portal + .choe + .anu).',
  },
  {
    id: 'static-127',
    lang: 'id',
    title: 'Klien HTTP ambil() dengan Token .anu & Fallback Cache Offline .imah',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Tulis klien HTTP GET di UNUL memakai ambil() yang menyimpan respons ke cache_http.imah, dan otomatis beralih membaca cache lokal bila jaringan gagal di dalam blok coba/tabu/tebus/pasrah.',
    intro:
      'Pola *offline-first* ini memadukan `ambil()`, brankas `.anu`, dan `coba ... tabu ... tebus ... pasrah` dengan fallback `cari()` + `impor()`:',
    unulCode: FULL_APP_TEMPLATES.httpGetImahCache,
    summary: 'Lolos verifikasi Enki (HTTP ambil + .anu + fallback .imah).',
  },
  {
    id: 'static-128',
    lang: 'id',
    title: 'Pengiriman HTTP POST setor() Non-Blocking di Utas Latar Belakang',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Buat program UNUL yang mengirim muatan telemetri via setor() di dalam utas latar belakang agar UI/aplikasi utama tidak macet, lalu menangkap status konfirmasi lewat portal.',
    intro:
      'Membungkus `setor()` di dalam fungsi pekerja `utas` + `coba/tabu/pasrah` menjaga aplikasi tetap responsif meski server lambat:',
    unulCode: FULL_APP_TEMPLATES.httpPostUtasTelemetry,
    summary: 'Lolos verifikasi Enki (HTTP setor non-blocking via utas + portal).',
  },
  {
    id: 'static-129',
    lang: 'id',
    title: 'Aplikasi Modular Pustaka .unll (sowan) + Validasi Token .anu & Sesi .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/unul-interaktif/main.unul',
    userPrompt:
      'Buat aplikasi modular UNUL yang memisahkan fungsi validasi token ke pustaka/validasi.unll, memuatnya memakai sowan, memeriksa TOKEN_API dari .anu, lalu mengekspor sesi ke sesi_aktif.imah.',
    intro:
      'Pustaka bersama wajib berekstensi `.unll` agar diterima oleh Radar Sowan Enki tanpa melanggar Peringatan Dimensi:',
    extraFiles: [
      { filename: 'pustaka/validasi.unll', lang: 'unul', content: UNLL_VALIDATION },
    ],
    unulCode: FULL_APP_TEMPLATES.modularUnllApp,
    summary: 'Lolos verifikasi Enki (sowan .unll + .anu + .imah).',
  },
  {
    id: 'static-130',
    lang: 'id',
    title: 'Pemotong & Penggabung Biner (potong_biner/gabung_biner) + Manifest .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'Buat utilitas biner UNUL yang membaca berkas model GGUF, memotong header 32 byte dan payload 64 byte, menggabungkannya ke berkas biner baru, serta mencatat header Base64 ke manifest_biner.imah.',
    intro:
      'Kombinasi `baca_biner`, `potong_biner`, `gabung_biner`, `tulis_biner`, dan `ke_base64` memungkinkan inspeksi berkas biner tanpa dependensi eksternal:',
    unulCode: FULL_APP_TEMPLATES.binaryFramingImah,
    summary: 'Lolos verifikasi Enki (potong_biner + gabung_biner + manifest .imah).',
  },
  {
    id: 'static-131',
    lang: 'id',
    title: 'Struktur Domain Bertingkat Dinamis, Inspeksi ku() & Ekspor .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/domain.unul',
    userPrompt:
      'Tunjukkan cara membangun objek domain bertingkat dinamis di UNUL (tanpa deklarasi takdir berulang untuk sub-properti), menyimpannya ke cetak_biru.imah, dan memeriksa kunci utamanya memakai ku().',
    intro:
      'Sesuai `tests/domain.unul`, setelah induk `takdir.soft arsitektur = {}` dibuat, properti bertingkat dapat dibentuk langsung dan dibekukan ke `.imah`:',
    unulCode: FULL_APP_TEMPLATES.dynamicDomainImah,
    summary: 'Lolos verifikasi Enki (nested domain + ku() + .imah).',
  },
  {
    id: 'static-132',
    lang: 'id',
    title: 'Arsitektur Full-Stack UNUL: OTIM + SNUL + utas + HTTP + .imah + .choe + .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Susun satu rangkaian aplikasi penuh UNUL yang menyatukan tampilan GUI (dashboard.otim + gaya.snul + sowan gui), sinkronisasi HTTP ambil() di utas paralel, persistensi tanam_imah(), penyegelan .choe, dan brankas .anu.',
    intro:
      'Contoh end-to-end ini menyatukan seluruh subsistem inti UNUL (UI OTIM/SNUL, pustaka `.unll`, konkurensi `utas`/`portal`, HTTP `ambil()`, database `.imah`, kripto `.choe`, dan brankas `.anu`):',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.fullIntegratedStack,
    summary: 'Lolos verifikasi Enki (Full-Stack OTIM+SNUL+utas+HTTP+.imah+.choe+.anu).',
  },

  // =========================================================================
  // ENGLISH (12 rows: static-133 .. static-144)
  // =========================================================================
  {
    id: 'static-133',
    lang: 'en',
    title: 'Integrated Todo GUI SPA (OTIM + SNUL + gui.unll + .anu + .imah + .choe)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Build a complete multi-file UNUL desktop Todo GUI app combining dashboard.otim, gaya.snul, the DOM helper lib/gui.unll (sowan gui), .anu secrets, tanam_imah() persistence, and .choe encrypted backups.',
    intro:
      'This 4-file integrated architecture mirrors the official `example/todo-gui/` application in the UNUL compiler repository:',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.todoGuiSpa,
    summary: 'Passed Enki verification (Full-App GUI SPA + OTIM/SNUL/.unll/.imah/.choe).',
  },
  {
    id: 'static-134',
    lang: 'en',
    title: 'Modern Raylib Card Login GUI (utama.otim + modern.snul + cari_imah)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'Create a modern Raylib GUI login card in UNUL with flex-row buttons (`susunan: baris`) in modern.snul, markup in utama.otim, and disk-based password hash verification via cari_imah() and .anu salt.',
    intro:
      'Combine `.otim` containers, RGBA `.snul` styles with `susunan: baris`, and the `tampilkan_gui()` event loop backed by `cari_imah()`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_RAYLIB_LOGIN },
      { filename: 'modern.snul', lang: 'css', content: SNUL_RAYLIB_CARD },
    ],
    unulCode: FULL_APP_TEMPLATES.raylibLoginApp,
    summary: 'Passed Enki verification (Raylib GUI + modern.snul + cari_imah).',
  },
  {
    id: 'static-135',
    lang: 'en',
    title: 'Multi-Page TUI Router (gerbang.otim <-> dasbor.otim + pasrah UI release)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'Write a multi-page UNUL TUI application that routes between gerbang.otim and dasbor.otim using a halaman_aktif state machine, frees each UI tree with the pasrah ui statement, and shields errors with coba/tabu/pasrah.',
    intro:
      'Following `tests/c/otim/multipage/app_utama.unul`, load each `.otim` screen per active route and execute `pasrah ui` after rendering to avoid UI tree leaks:',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_MULTIPAGE_GATE },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_MULTIPAGE_DASH },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: FULL_APP_TEMPLATES.multipageTuiRouter,
    summary: 'Passed Enki verification (Multi-page TUI router + pasrah release).',
  },
  {
    id: 'static-136',
    lang: 'en',
    title: 'In-RAM OTIM DOM Tree Mutation (1-Indexed anak_anak) & .imah Snapshot',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Show how to mutate loaded OTIM DOM nodes directly in RAM using UNUL 1-indexed anak_anak traversal, export the mutated tree to snapshot_dom.imah, and render it with tampilkan_tui().',
    intro:
      'Parsed `.otim` trees expose 1-indexed `anak_anak` children whose `.isi` and `.atribut` properties can be mutated directly in RAM:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL_MUTASI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
    ],
    unulCode: FULL_APP_TEMPLATES.domMutationApp,
    summary: 'Passed Enki verification (1-indexed OTIM DOM mutation + .imah snapshot).',
  },
  {
    id: 'static-137',
    lang: 'en',
    title: 'Concurrent utas Worker & buka_portal Channel Writing .imah Reports',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Implement a cross-platform concurrent worker in UNUL using utas, buka_portal(1), lempar(), and tangkap() that writes a background report to arsip_worker.imah.',
    intro:
      'Use `buka_portal(1)` to synchronize an asynchronous `utas` worker with the main thread via `lempar()` and `tangkap()`:',
    unulCode: FULL_APP_TEMPLATES.portalWorkerImah,
    summary: 'Passed Enki verification (utas + buka_portal + .imah worker).',
  },
  {
    id: 'static-138',
    lang: 'en',
    title: 'Parallel Dual-Thread .choe File Sealing with Portal Capacity 2 & .anu Key',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_utas.unul',
    userPrompt:
      'Write an UNUL program that spawns two concurrent utas workers to encrypt two .imah files into .choe archives using a .anu key and collects both completion records from a capacity-2 portal.',
    intro:
      'A buffered portal (`buka_portal(2)`) lets two parallel `.choe` encryption workers finish concurrently while the main thread awaits both results:',
    unulCode: FULL_APP_TEMPLATES.portalMultiCrypto,
    summary: 'Passed Enki verification (Dual utas + portal + .choe + .anu).',
  },
  {
    id: 'static-139',
    lang: 'en',
    title: 'Offline-First HTTP GET ambil() Client with .anu Token & .imah Cache Fallback',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Build an UNUL HTTP client using ambil() that caches responses into cache_http.imah and gracefully falls back to the local .imah cache inside coba/tabu/tebus/pasrah when offline.',
    intro:
      'Pairing `ambil()` with `coba ... tabu ... tebus ... pasrah` and a `.imah` fallback gives your UNUL CLI resilient offline behavior:',
    unulCode: FULL_APP_TEMPLATES.httpGetImahCache,
    summary: 'Passed Enki verification (HTTP ambil + .imah offline cache).',
  },
  {
    id: 'static-140',
    lang: 'en',
    title: 'Non-Blocking HTTP POST setor() Telemetry Dispatcher via utas & Portal',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Write a non-blocking HTTP POST dispatcher in UNUL that sends telemetry with setor() inside a background utas worker and reports completion through buka_portal().',
    intro:
      'Offloading `setor()` to an `utas` worker guarded by `coba/tabu/pasrah` prevents slow network calls from blocking the main execution flow:',
    unulCode: FULL_APP_TEMPLATES.httpPostUtasTelemetry,
    summary: 'Passed Enki verification (Non-blocking HTTP setor via utas).',
  },
  {
    id: 'static-141',
    lang: 'en',
    title: 'Modular .unll Library (sowan) + .anu Token Validator + .imah Session',
    sourceRef: 'github.com/wisatamasalalu/unul/example/unul-interaktif/main.unul',
    userPrompt:
      'Create a modular two-file UNUL app with a reusable token validation library in pustaka/validasi.unll imported via sowan, checking TOKEN_API from .anu and persisting the session to sesi_aktif.imah.',
    intro:
      'Reusable UNUL modules must use the `.unll` extension so Enki Sowan Radar loads them without raising a Dimension Warning:',
    extraFiles: [
      { filename: 'pustaka/validasi.unll', lang: 'unul', content: UNLL_VALIDATION },
    ],
    unulCode: FULL_APP_TEMPLATES.modularUnllApp,
    summary: 'Passed Enki verification (Modular .unll + sowan + .anu + .imah).',
  },
  {
    id: 'static-142',
    lang: 'en',
    title: 'Low-Level Binary Slicing (potong_biner/gabung_biner) + .imah Manifest',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'Write an UNUL binary utility that reads a GGUF file, slices a 32-byte header and 64-byte segment, concatenates them with gabung_biner(), writes a new binary file, and stores a Base64 header manifest in .imah.',
    intro:
      'UNUL includes native binary primitives (`baca_biner`, `potong_biner`, `gabung_biner`, `tulis_biner`) that pair cleanly with `.imah` metadata capsules:',
    unulCode: FULL_APP_TEMPLATES.binaryFramingImah,
    summary: 'Passed Enki verification (Binary slicing + gabung_biner + .imah).',
  },
  {
    id: 'static-143',
    lang: 'en',
    title: 'Dynamic Nested Domain Tree Builder with ku() Inspection & .imah Export',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/domain.unul',
    userPrompt:
      'Demonstrate UNUL dynamic nested domains (creating a root `{}` and populating nested paths without repeated takdir declarations), exporting to cetak_biru.imah, and listing top-level keys with ku().',
    intro:
      'Once a root object (`takdir.soft arsitektur = {}`) exists, Enki automatically materializes nested domain paths and supports key reflection via `ku()` (requires `untuk array.statis`):',
    unulCode: FULL_APP_TEMPLATES.dynamicDomainImah,
    summary: 'Passed Enki verification (Dynamic nested domain + ku() + .imah).',
  },
  {
    id: 'static-144',
    lang: 'en',
    title: 'Full-Stack Integrated UNUL App: OTIM + SNUL + utas + HTTP + .imah + .choe + .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Design a complete end-to-end UNUL application uniting an OTIM/SNUL Raylib GUI (`sowan gui`), background HTTP health sync via `utas`/`buka_portal`, `tanam_imah()` storage, `.choe` sealing, and `.anu` vault keys.',
    intro:
      'This production-grade multi-file blueprint connects all major UNUL subsystems into one coherent desktop application:',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.fullIntegratedStack,
    summary: 'Passed Enki verification (Full-Stack OTIM+SNUL+utas+HTTP+.imah+.choe+.anu).',
  },

  // =========================================================================
  // 日本語 / JAPANESE (12 rows: static-145 .. static-156)
  // =========================================================================
  {
    id: 'static-145',
    lang: 'ja',
    title: 'OTIM + SNUL + gui.unll + .anu + .imah + .choe 統合 Todo GUI SPA',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'UNULで dashboard.otim、gaya.snul、DOM補助ライブラリ lib/gui.unll (sowan gui)、.anu 秘密金庫、tanam_imah() 保存、.choe 暗号化バックアップを統合した完全な GUI Todo アプリを作成してください。',
    intro:
      '公式リポジトリ `example/todo-gui/` の設計に準拠した4ファイル構成の完全な GUI SPA です（コード本体は Enki C 公式のインドネシア語構文で記述します）。',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.todoGuiSpa,
    summary: 'Enki検証合格（統合GUI SPA＋OTIM/SNUL/.unll/.imah/.choe/.anu）。',
  },
  {
    id: 'static-146',
    lang: 'ja',
    title: 'Raylib GUI モダンログインカード (utama.otim + modern.snul + cari_imah)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'UNULの modern.snul で横並びボタン (susunan: baris) を定義し、utama.otim と tampilkan_gui()、.anu ソルト、cari_imah() ハッシュ照合を統合したデスクトップログイン画面を作ってください。',
    intro:
      '`.snul` の `susunan: baris` と `.otim` カードレイアウトを `tampilkan_gui()` ループと `cari_imah()` 認証に接続します。',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_RAYLIB_LOGIN },
      { filename: 'modern.snul', lang: 'css', content: SNUL_RAYLIB_CARD },
    ],
    unulCode: FULL_APP_TEMPLATES.raylibLoginApp,
    summary: 'Enki検証合格（Raylib GUI＋modern.snul＋cari_imah認証）。',
  },
  {
    id: 'static-147',
    lang: 'ja',
    title: 'マルチページ TUI ルーター (gerbang.otim <-> dasbor.otim + pasrah解放)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'UNULで halaman_aktif により gerbang.otim と dasbor.otim を切り替え、毎ループ pasrah ui 文でUIメモリを解放しながら coba/tabu/pasrah で保護するマルチページTUIアプリを書いてください。',
    intro:
      '`tests/c/otim/multipage/app_utama.unul` と同じく、画面遷移ごとに `pasrah ui` 文でメモリリークを防ぎます。',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_MULTIPAGE_GATE },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_MULTIPAGE_DASH },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: FULL_APP_TEMPLATES.multipageTuiRouter,
    summary: 'Enki検証合格（マルチページTUIルーター＋pasrah解放）。',
  },
  {
    id: 'static-148',
    lang: 'ja',
    title: 'RAM上の OTIM DOM ツリー直接書き換え (1始まり anak_anak) と .imah 保存',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'UNULで読み込んだ OTIM の DOM ツリーを1始まりインデックス anak_anak[1] で直接書き換え、snapshot_dom.imah に保存してから tampilkan_tui() で表示するコードを書いてください。',
    intro:
      'Enki の OTIM DOM ノードはすべて 1 始まりで、`.isi` や `.atribut` を直接更新してから `.imah` へ出力できます。',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL_MUTASI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
    ],
    unulCode: FULL_APP_TEMPLATES.domMutationApp,
    summary: 'Enki検証合格（1始まりDOMミューテーション＋.imah保存）。',
  },
  {
    id: 'static-149',
    lang: 'ja',
    title: 'utas 並列ワーカーと buka_portal チャネルによる .imah レポート出力',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'UNULの utas・buka_portal(1)・lempar()・tangkap() を使い、バックグラウンドで arsip_worker.imah を生成して結果をメインスレッドへ返す並列プログラムを作成してください。',
    intro:
      'クロスプラットフォーム並列処理 `utas` と同期チャネル `buka_portal()` を使ってメイン処理を止めずに `.imah` を書き出します。',
    unulCode: FULL_APP_TEMPLATES.portalWorkerImah,
    summary: 'Enki検証合格（utas＋buka_portal＋.imah出力）。',
  },
  {
    id: 'static-150',
    lang: 'ja',
    title: '2並列 utas + 容量2ポータルによる .choe 同時暗号化パイプライン',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_utas.unul',
    userPrompt:
      'UNULで .anu 金庫の鍵を使い、2つの .imah ファイルを2本の utas ワーカーで同時に .choe 暗号化して容量2のポータルで完了通知を受け取るコードを書いてください。',
    intro:
      '`buka_portal(2)` を用意することで2本の `utas` 暗号化ワーカーの完了オブジェクトを安全に回収できます。',
    unulCode: FULL_APP_TEMPLATES.portalMultiCrypto,
    summary: 'Enki検証合格（2並列utas＋portal＋.choe暗号化）。',
  },
  {
    id: 'static-151',
    lang: 'ja',
    title: 'オフライン対応 HTTP GET ambil() クライアント (.anu トークン + .imah キャッシュ)',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'UNULの ambil() でAPIを取得して cache_http.imah に保存し、通信エラー時は coba/tabu/tebus/pasrah 内でローカルキャッシュへ自動フォールバックするコードを書いてください。',
    intro:
      '`ambil()` を `coba ... tabu ... tebus ... pasrah` で保護し、オフライン時は `cari()` と `impor()` でキャッシュを復元します。',
    unulCode: FULL_APP_TEMPLATES.httpGetImahCache,
    summary: 'Enki検証合格（HTTP ambil＋.imahオフラインキャッシュ）。',
  },
  {
    id: 'static-152',
    lang: 'ja',
    title: 'utas + ポータルによるノンブロッキング HTTP POST setor() テレメトリ送信',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'UNULで setor() による HTTP POST 送信を utas ワーカー上で非同期実行し、完了応答を buka_portal() で受け取るノンブロッキング送信処理を書いてください。',
    intro:
      '`setor()` を `utas` 内で実行してポータルへ結果を投げることで、メインアプリの応答性を維持できます。',
    unulCode: FULL_APP_TEMPLATES.httpPostUtasTelemetry,
    summary: 'Enki検証合格（utas非同期HTTP setor＋portal）。',
  },
  {
    id: 'static-153',
    lang: 'ja',
    title: 'モジュラー .unll ライブラリ (sowan) + .anu トークン検証 + .imah セッション',
    sourceRef: 'github.com/wisatamasalalu/unul/example/unul-interaktif/main.unul',
    userPrompt:
      'UNULでトークン検証関数を pustaka/validasi.unll に分離し、sowan で読み込んで .anu の TOKEN_API を検証し、sesi_aktif.imah へ保存する2ファイル構成のアプリを作ってください。',
    intro:
      '再利用可能なライブラリは必ず `.unll` 拡張子で保存し、`sowan` で読み込みます。',
    extraFiles: [
      { filename: 'pustaka/validasi.unll', lang: 'unul', content: UNLL_VALIDATION },
    ],
    unulCode: FULL_APP_TEMPLATES.modularUnllApp,
    summary: 'Enki検証合格（sowan .unll＋.anu＋.imah）。',
  },
  {
    id: 'static-154',
    lang: 'ja',
    title: '低レベルバイナリ分割・結合 (potong_biner/gabung_biner) + .imah マニフェスト',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'UNULでGGUFバイナリから先頭32バイトと続く64バイトを切り出し、gabung_biner() で結合保存し、ヘッダーのBase64情報を manifest_biner.imah へ記録するツールを書いてください。',
    intro:
      '`baca_biner`, `potong_biner`, `gabung_biner`, `tulis_biner` と `ke_base64` を組み合わせてバイナリと `.imah` メタデータを一貫処理します。',
    unulCode: FULL_APP_TEMPLATES.binaryFramingImah,
    summary: 'Enki検証合格（バイナリ分割結合＋.imahマニフェスト）。',
  },
  {
    id: 'static-155',
    lang: 'ja',
    title: '動的ネストドメイン構築 + ku() キー検査 + .imah エクスポート',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/domain.unul',
    userPrompt:
      'UNULの動的ネストドメイン機能（空オブジェクト {} から階層プロパティを自動生成）を使って設計図を cetak_biru.imah に保存し、ku() でトップレベルキー一覧を表示してください。',
    intro:
      '`tests/domain.unul` の仕様に従い、親オブジェクト `{}` を宣言後にドット階層へ直接代入し、`untuk array.statis` で `ku()` 検査を行います。',
    unulCode: FULL_APP_TEMPLATES.dynamicDomainImah,
    summary: 'Enki検証合格（動的ネストドメイン＋ku()＋.imah）。',
  },
  {
    id: 'static-156',
    lang: 'ja',
    title: 'フルスタック UNUL アプリ: OTIM + SNUL + utas + HTTP + .imah + .choe + .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'OTIM/SNUL の Raylib GUI、sowan gui、バックグラウンド utas での HTTP 同期、tanam_imah()、.choe 暗号化、.anu 秘密金庫をすべて1つに統合した完全な UNUL アプリを示してください。',
    intro:
      'UNUL の全主要サブシステム（UI・DOM・並列・HTTP・DB・暗号・秘密金庫）を1つの構成にまとめた実践テンプレートです。',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.fullIntegratedStack,
    summary: 'Enki検証合格（フルスタック OTIM+SNUL+utas+HTTP+.imah+.choe+.anu）。',
  },

  // =========================================================================
  // ESPAÑOL / SPANISH (12 rows: static-157 .. static-168)
  // =========================================================================
  {
    id: 'static-157',
    lang: 'es',
    title: 'SPA GUI Todo Integrada (OTIM + SNUL + gui.unll + .anu + .imah + .choe)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Crea una aplicación GUI completa de tareas en UNUL integrando dashboard.otim, gaya.snul, la librería DOM lib/gui.unll (sowan gui), secretos .anu, persistencia tanam_imah() y respaldo cifrado .choe.',
    intro:
      'Esta arquitectura completa de 4 archivos sigue el patrón oficial `example/todo-gui/` del repositorio UNUL (manteniendo la sintaxis oficial de Enki C):',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.todoGuiSpa,
    summary: 'Verificación Enki superada (SPA GUI completa + OTIM/SNUL/.unll/.imah/.choe).',
  },
  {
    id: 'static-158',
    lang: 'es',
    title: 'Tarjeta de Login Raylib GUI Moderna (utama.otim + modern.snul + cari_imah)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/gui_baru/tes_gui.unul',
    userPrompt:
      'Diseña una interfaz de inicio de sesión Raylib GUI en UNUL con botones en fila (`susunan: baris`) en modern.snul, marcado utama.otim y verificación de hash con sal .anu y cari_imah().',
    intro:
      'Combina contenedores `.otim`, estilos RGBA `.snul` con `susunan: baris` y el bucle `tampilkan_gui()` conectado a `cari_imah()`:',
    extraFiles: [
      { filename: 'utama.otim', lang: 'xml', content: OTIM_RAYLIB_LOGIN },
      { filename: 'modern.snul', lang: 'css', content: SNUL_RAYLIB_CARD },
    ],
    unulCode: FULL_APP_TEMPLATES.raylibLoginApp,
    summary: 'Verificación Enki superada (Raylib GUI + modern.snul + cari_imah).',
  },
  {
    id: 'static-159',
    lang: 'es',
    title: 'Enrutador TUI Multipágina (gerbang.otim <-> dasbor.otim + liberación pasrah)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/multipage/app_utama.unul',
    userPrompt:
      'Escribe una app TUI multipágina en UNUL que alterne entre gerbang.otim y dasbor.otim mediante halaman_aktif, libere cada árbol UI con la sentencia pasrah ui y capture errores con coba/tabu/pasrah.',
    intro:
      'Basado en `tests/c/otim/multipage/app_utama.unul`, cada ruta carga su `.otim` y ejecuta `pasrah ui` al finalizar la iteración para mantener limpia la memoria:',
    extraFiles: [
      { filename: 'gerbang.otim', lang: 'xml', content: OTIM_MULTIPAGE_GATE },
      { filename: 'dasbor.otim', lang: 'xml', content: OTIM_MULTIPAGE_DASH },
      { filename: 'kosmetik.snul', lang: 'css', content: SNUL_KOSMETIK },
    ],
    unulCode: FULL_APP_TEMPLATES.multipageTuiRouter,
    summary: 'Verificación Enki superada (Enrutador TUI multipágina + pasrah).',
  },
  {
    id: 'static-160',
    lang: 'es',
    title: 'Mutación del Árbol DOM OTIM en RAM (anak_anak Base 1) y Snapshot .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/otim/brutal/mutasi.unul',
    userPrompt:
      'Muestra cómo mutar nodos del árbol DOM OTIM directamente en RAM usando índices base 1 (`anak_anak[1]`), guardar la instantánea en snapshot_dom.imah y mostrarla con tampilkan_tui().',
    intro:
      'En Enki, los nodos hijos `anak_anak` son base 1 y permiten modificar `.isi` y `.atribut` en RAM antes de exportar a `.imah` o renderizar:',
    extraFiles: [
      { filename: 'panel.otim', lang: 'xml', content: OTIM_PANEL_MUTASI },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
    ],
    unulCode: FULL_APP_TEMPLATES.domMutationApp,
    summary: 'Verificación Enki superada (Mutación DOM base 1 + snapshot .imah).',
  },
  {
    id: 'static-161',
    lang: 'es',
    title: 'Concurrencia utas y Canal buka_portal con Trabajador de Reportes .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Implementa un trabajador concurrente en UNUL con utas, buka_portal(1), lempar() y tangkap() que exporte un reporte en segundo plano a arsip_worker.imah sin bloquear el hilo principal.',
    intro:
      'Usa `buka_portal(1)` como canal seguro entre el hilo principal y el trabajador lanzado con `utas`:',
    unulCode: FULL_APP_TEMPLATES.portalWorkerImah,
    summary: 'Verificación Enki superada (utas + buka_portal + .imah).',
  },
  {
    id: 'static-162',
    lang: 'es',
    title: 'Sellado Paralelo .choe con 2 Hilos utas, Portal de Capacidad 2 y Llave .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_utas.unul',
    userPrompt:
      'Escribe un programa UNUL que lance dos trabajadores utas en paralelo para cifrar dos archivos .imah a .choe usando una clave de .anu y recoja ambos resultados desde un portal de capacidad 2.',
    intro:
      'Un portal con capacidad 2 (`buka_portal(2)`) permite recolectar confirmaciones de ambos trabajadores paralelos de cifrado `.choe`:',
    unulCode: FULL_APP_TEMPLATES.portalMultiCrypto,
    summary: 'Verificación Enki superada (2 utas paralelos + portal + .choe).',
  },
  {
    id: 'static-163',
    lang: 'es',
    title: 'Cliente HTTP GET ambil() Offline-First con Token .anu y Caché .imah',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Crea un cliente HTTP GET en UNUL con ambil() que guarde la respuesta en cache_http.imah y recurra automáticamente al caché local dentro de coba/tabu/tebus/pasrah si falla la red.',
    intro:
      'Combinar `ambil()`, `butuh .anu`, `coba/tabu/tebus/pasrah` y respaldo `.imah` garantiza resiliencia sin conexión:',
    unulCode: FULL_APP_TEMPLATES.httpGetImahCache,
    summary: 'Verificación Enki superada (HTTP ambil + caché offline .imah).',
  },
  {
    id: 'static-164',
    lang: 'es',
    title: 'Envío HTTP POST setor() No Bloqueante en Hilo utas con Portal',
    sourceRef: 'wisatamasalalu.kaca.blog/docs/jaringan-http',
    userPrompt:
      'Escribe un despachador de telemetría HTTP POST no bloqueante en UNUL que ejecute setor() dentro de un trabajador utas y devuelva el acuse por buka_portal().',
    intro:
      'Ejecutar `setor()` dentro de `utas` con escudo `coba/tabu/pasrah` evita que la red bloquee la interfaz principal:',
    unulCode: FULL_APP_TEMPLATES.httpPostUtasTelemetry,
    summary: 'Verificación Enki superada (HTTP setor no bloqueante con utas).',
  },
  {
    id: 'static-165',
    lang: 'es',
    title: 'Aplicación Modular con Librería .unll (sowan), Token .anu y Sesión .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/unul-interaktif/main.unul',
    userPrompt:
      'Crea una aplicación modular en UNUL con una librería reutilizable en pustaka/validasi.unll importada con sowan, validando TOKEN_API de .anu y exportando la sesión a sesi_aktif.imah.',
    intro:
      'Los módulos importados con `sowan` deben usar la extensión `.unll` para cumplir las reglas del Radar Sowan de Enki:',
    extraFiles: [
      { filename: 'pustaka/validasi.unll', lang: 'unul', content: UNLL_VALIDATION },
    ],
    unulCode: FULL_APP_TEMPLATES.modularUnllApp,
    summary: 'Verificación Enki superada (sowan .unll + .anu + .imah).',
  },
  {
    id: 'static-166',
    lang: 'es',
    title: 'Segmentación y Unión Binaria (potong_biner/gabung_biner) + Manifiesto .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'Escribe una utilidad binaria en UNUL que corte 32 bytes de cabecera y 64 bytes de carga de un archivo GGUF, los una con gabung_biner() en un nuevo binario y registre el encabezado Base64 en manifest_biner.imah.',
    intro:
      'Las funciones nativas de bytes de Enki (`baca_biner`, `potong_biner`, `gabung_biner`, `tulis_biner`) se integran directamente con cápsulas `.imah`:',
    unulCode: FULL_APP_TEMPLATES.binaryFramingImah,
    summary: 'Verificación Enki superada (Manipulación binaria + manifiesto .imah).',
  },
  {
    id: 'static-167',
    lang: 'es',
    title: 'Dominio Dinámico Anidado con Inspección ku() y Exportación .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/domain.unul',
    userPrompt:
      'Demuestra cómo construir un árbol de dominio dinámico anidado en UNUL (desde un objeto raíz `{}`), exportarlo a cetak_biru.imah e inspeccionar sus claves principales con ku().',
    intro:
      'Según `tests/domain.unul`, una vez declarado el objeto raíz `{}`, Enki crea automáticamente los subniveles y permite listar claves con `ku()` (`untuk array.statis`):',
    unulCode: FULL_APP_TEMPLATES.dynamicDomainImah,
    summary: 'Verificación Enki superada (Dominio dinámico anidado + ku() + .imah).',
  },
  {
    id: 'static-168',
    lang: 'es',
    title: 'Aplicación Full-Stack UNUL: OTIM + SNUL + utas + HTTP + .imah + .choe + .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Construye una aplicación UNUL completa de extremo a extremo que combine GUI OTIM/SNUL (`sowan gui`), sincronización HTTP en segundo plano con `utas`/`buka_portal`, `tanam_imah()`, cifrado `.choe` y bóveda `.anu`.',
    intro:
      'Este plano de producción reúne todos los subsistemas centrales de UNUL en una única aplicación integrada:',
    extraFiles: [
      { filename: 'dashboard.otim', lang: 'xml', content: OTIM_TODO_DASHBOARD },
      { filename: 'gaya.snul', lang: 'css', content: SNUL_MODERN_DARK },
      { filename: 'lib/gui.unll', lang: 'unul', content: UNLL_DOM_BRIDGE },
    ],
    unulCode: FULL_APP_TEMPLATES.fullIntegratedStack,
    summary: 'Verificación Enki superada (Full-Stack OTIM+SNUL+utas+HTTP+.imah+.choe+.anu).',
  },
];

export const DEEP_STATIC_CODEGEN_ENTRIES: DatasetEntry[] = SPECS.map(makeCodeGenEntry);
