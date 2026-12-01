import type { DatasetEntry } from './ai-pipeline';

/**
 * Ekspansi 60 entri kurasi ChatML UNUL multibahasa (ID, EN, JA, ES)
 * berfokus pada Database .imah, Kripto .choe, dan Brankas .anu lanjutan
 * berdasarkan repositori resmi github.com/wisatamasalalu/unul.
 *
 * Distribusi tepat 40% / 25% / 20% / 15%:
 * - 24 Generasi Kode (6 ID, 6 EN, 6 JA, 6 ES)
 * - 15 Translasi C/Python (4 ID, 4 EN, 4 JA, 3 ES)
 * - 12 Perbaikan Kiamat (3 ID, 3 EN, 3 JA, 3 ES)
 * - 9 Konsep & Arsitektur (2 ID, 2 EN, 2 JA, 3 ES)
 */
export const VAULT_CRYPTO_IMAH_DATASET_ENTRIES: DatasetEntry[] = [
  // =========================================================================
  // 01. GENERASI KODE (+24 baris: 6 ID, 6 EN, 6 JA, 6 ES)
  // =========================================================================

  // --- Bahasa Indonesia (6 baris: seed-61 .. seed-66) ---
  {
    id: 'seed-61',
    category: 'code_gen',
    title: 'Database .imah Bersarang 5 Tingkat, Kloning & Inspeksi Kunci ku()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul',
    userPrompt:
      'Buatkan program UNUL yang mengekspor objek konfigurasi klaster bersarang ke berkas .imah, mengimpornya kembali sebagai kloning, membaca elemen array indeks ke-2, dan memeriksa daftar kuncinya memakai ku().',
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ Objek bersarang 5 tingkat ala stress_imah.unul
takdir.soft klaster = {
    "wilayah": "Asia-Tenggara",
    "node": ["enki-01", "enki-02", "enki-03"],
    "penyimpanan": {
        "mesin": "imah-v2",
        "partisi": {
            "utama": "arsip_utama.imah",
            "replikasi": ["zone-a", "zone-b"]
        }
    }
}
ekspor(klaster, "klaster_backup.imah")
takdir.soft kloning = impor("klaster_backup.imah")
ketik("Node ke-2 (1-indexed): " + kloning.node[2])
ketik("Replikasi ke-1: " + kloning.penyimpanan.partisi.replikasi[1])
takdir.soft kunci_partisi = ku(kloning.penyimpanan.partisi)
ketik("Daftar kunci partisi: " + kunci_partisi)
pergi`,
    assistantResponse: `Gunakan kedua pragma \`untuk array.dinamis\` dan \`untuk array.statis\` agar serialisasi objek bersarang \`.imah\` sekaligus inspeksi kunci \`ku()\` berjalan aman di Enki Engine:

\`\`\`unul
datang
untuk array.dinamis
untuk array.statis
^^ Objek bersarang 5 tingkat ala stress_imah.unul
takdir.soft klaster = {
    "wilayah": "Asia-Tenggara",
    "node": ["enki-01", "enki-02", "enki-03"],
    "penyimpanan": {
        "mesin": "imah-v2",
        "partisi": {
            "utama": "arsip_utama.imah",
            "replikasi": ["zone-a", "zone-b"]
        }
    }
}
ekspor(klaster, "klaster_backup.imah")
takdir.soft kloning = impor("klaster_backup.imah")
ketik("Node ke-2 (1-indexed): " + kloning.node[2])
ketik("Replikasi ke-1: " + kloning.penyimpanan.partisi.replikasi[1])
takdir.soft kunci_partisi = ku(kloning.penyimpanan.partisi)
ketik("Daftar kunci partisi: " + kunci_partisi)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (nested .imah + ku() statis).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-62',
    category: 'code_gen',
    title: 'Transmutasi Media Biner ke Kapsul .imah via Base64 & Restorasi',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      'Tulis skrip UNUL untuk membaca berkas gambar biner, mengonversinya ke Base64 agar bisa disimpan dalam kapsul .imah, lalu memulihkannya kembali menjadi berkas biner baru.',
    unulCode: `datang
untuk array.dinamis
^^ Pola resmi ritual_imah_biner.unul untuk menyimpan media biner di .imah
takdir.soft foto_asli = baca_biner("logo.png")
ketik("Ukuran biner sumber: " + panjang(foto_asli) + " byte")
takdir.soft payload_b64 = ke_base64(foto_asli)
takdir.soft kapsul_aset = {
    "nama_file": "logo_utama",
    "tipe": "image/png",
    "data_base64": payload_b64
}
ekspor(kapsul_aset, "aset_media.imah")
takdir.soft aset_pulih = impor("aset_media.imah")
takdir.soft biner_pulih = dari_base64(aset_pulih.data_base64)
tulis_biner("logo_restorasi.png", biner_pulih)
ketik("Restorasi aset biner dari .imah selesai.")
pergi`,
    assistantResponse: `Karena berkas \`.imah\` menyimpan struktur teks terstruktur, data biner mentah perlu ditransmutasi lewat \`ke_base64()\` sebelum \`ekspor()\`, lalu dikembalikan dengan \`dari_base64()\` dan \`tulis_biner()\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Pola resmi ritual_imah_biner.unul untuk menyimpan media biner di .imah
takdir.soft foto_asli = baca_biner("logo.png")
ketik("Ukuran biner sumber: " + panjang(foto_asli) + " byte")
takdir.soft payload_b64 = ke_base64(foto_asli)
takdir.soft kapsul_aset = {
    "nama_file": "logo_utama",
    "tipe": "image/png",
    "data_base64": payload_b64
}
ekspor(kapsul_aset, "aset_media.imah")
takdir.soft aset_pulih = impor("aset_media.imah")
takdir.soft biner_pulih = dari_base64(aset_pulih.data_base64)
tulis_biner("logo_restorasi.png", biner_pulih)
ketik("Restorasi aset biner dari .imah selesai.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (baca_biner -> ke_base64 -> .imah -> dari_base64).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-63',
    category: 'code_gen',
    title: 'Penyegelan & Pemulihan Bolak-Balik Kripto .choe dengan bisik()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Buatkan program UNUL yang meminta kunci rahasia secara tersembunyi via bisik(), mengenkripsi berkas CSV menjadi kapsul .choe otomatis, lalu menguji dekripsinya kembali ke berkas CSV pulih.',
    unulCode: `datang
^^ Penyegelan & pemulihan simetris .choe ala tes_kripto.unul
takdir.soft kunci_user = bisik("Masukkan Kunci Rahasia: ")
ketik("Menyegel transaksi.csv menjadi kapsul .choe...")
^^ Target tanpa ekstensi otomatis diberi akhiran .choe oleh Enki
enkripsi_berkas("transaksi.csv", kunci_user, "transaksi_segel")
ketik("Berkas transaksi_segel.choe berhasil disegel.")

^^ Fase pemulihan XOR bolak-balik memakai kunci identik
enkripsi_berkas("transaksi_segel.choe", kunci_user, "transaksi_pulih.csv")
ketik("Berkas transaksi_pulih.csv berhasil dibangkitkan kembali.")
pergi`,
    assistantResponse: `Fungsi \`bisik()\` menyembunyikan ketikan sandi di terminal, sedangkan \`enkripsi_berkas()\` menyegel ke \`.choe\` secara otomatis bila target tidak memiliki ekstensi dan dapat dipanggil ulang secara simetris untuk pemulihan:

\`\`\`unul
datang
^^ Penyegelan & pemulihan simetris .choe ala tes_kripto.unul
takdir.soft kunci_user = bisik("Masukkan Kunci Rahasia: ")
ketik("Menyegel transaksi.csv menjadi kapsul .choe...")
^^ Target tanpa ekstensi otomatis diberi akhiran .choe oleh Enki
enkripsi_berkas("transaksi.csv", kunci_user, "transaksi_segel")
ketik("Berkas transaksi_segel.choe berhasil disegel.")

^^ Fase pemulihan XOR bolak-balik memakai kunci identik
enkripsi_berkas("transaksi_segel.choe", kunci_user, "transaksi_pulih.csv")
ketik("Berkas transaksi_pulih.csv berhasil dibangkitkan kembali.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (bisik + enkripsi_berkas .choe bolak-balik).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-64',
    category: 'code_gen',
    title: 'Autentikasi Login Hemat RAM: butuh .anu, bisik(), hash() & cari_imah()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Buat sistem login CLI UNUL yang menarik GARAM_SANDI dari brankas .anu, menerima sandi lewat bisik(), mencocokkan hash salted, dan mencari akun langsung di disk memakai cari_imah() tanpa memuat seluruh database ke RAM.',
    unulCode: `datang
butuh .anu
^^ Menggabungkan brankas .anu + hash salted + pencarian disk cari_imah()
takdir.soft garam_vault = tarik_rahasia("GARAM_SANDI")
takdir.soft nama_pengguna = tanya("Username: ")
takdir.soft sandi_masuk = bisik("Password: ")
takdir.soft sidik_input = hash(sandi_masuk + garam_vault)

takdir.soft catatan = cari_imah("penduduk.imah", "username", nama_pengguna)
jika catatan != kosong maka
    jika catatan.password == sidik_input maka
        ketik("AKSES DITERIMA: Selamat datang, " + catatan.username)
    lain maka
        ketik("AKSES DITOLAK: Hash sandi tidak cocok.")
    putus
lain maka
    ketik("AKSES DITOLAK: Akun tidak ditemukan di penduduk.imah.")
putus
pergi`,
    assistantResponse: `Pola produksi aman ini menjaga garam sandi tetap berada di brankas \`.anu\` (tidak di-hardcode) sekaligus memanfaatkan \`cari_imah()\` agar pencarian pengguna tetap hemat RAM:

\`\`\`unul
datang
butuh .anu
^^ Menggabungkan brankas .anu + hash salted + pencarian disk cari_imah()
takdir.soft garam_vault = tarik_rahasia("GARAM_SANDI")
takdir.soft nama_pengguna = tanya("Username: ")
takdir.soft sandi_masuk = bisik("Password: ")
takdir.soft sidik_input = hash(sandi_masuk + garam_vault)

takdir.soft catatan = cari_imah("penduduk.imah", "username", nama_pengguna)
jika catatan != kosong maka
    jika catatan.password == sidik_input maka
        ketik("AKSES DITERIMA: Selamat datang, " + catatan.username)
    lain maka
        ketik("AKSES DITOLAK: Hash sandi tidak cocok.")
    putus
lain maka
    ketik("AKSES DITOLAK: Akun tidak ditemukan di penduduk.imah.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (butuh .anu + bisik + hash + cari_imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-65',
    category: 'code_gen',
    title: 'Inisialisasi Database .imah Aman dengan cari() dan Perisai coba/tabu/tebus',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-db-staticui.unul',
    userPrompt:
      'Tulis kode bootstrap state di UNUL yang memeriksa keberadaan berkas sesi.imah menggunakan cari(), memuatnya di dalam perisai coba/tabu/tebus/pasrah, dan menyiapkan nilai default bila berkas rusak atau belum ada.',
    unulCode: `datang
untuk array.dinamis
^^ Bootstrap aman berkas .imah ala example/monster-cli/main-db-staticui.unul
takdir.soft sesi_level = 1
takdir.soft sesi_skor = 0
takdir.soft cek_db = cari("sesi.imah")

jika panjang(cek_db) > 0 maka
    coba maka
        takdir.soft db = impor("sesi.imah")
        sesi_level = db.level
        sesi_skor = db.skor
        ketik("Sesi lama berhasil dimuat dari sesi.imah.")
    tabu melanggar e maka
        ketik("Berkas sesi.imah rusak, kembali ke nilai awal aman.")
    tebus maka
        ketik("Tebus: Pemeriksaan integritas sesi selesai.")
    pasrah
lain maka
    takdir.soft awal = {"level": sesi_level, "skor": sesi_skor}
    ekspor(awal, "sesi.imah")
    ketik("Berkas sesi.imah baru diciptakan.")
putus
ketik("Status aktif -> Level: " + sesi_level + " | Skor: " + sesi_skor)
pergi`,
    assistantResponse: `Menggabungkan \`cari()\` dengan blok \`coba ... tabu ... tebus ... pasrah\` memastikan aplikasi tetap berjalan meski berkas \`.imah\` belum tercipta atau korup:

\`\`\`unul
datang
untuk array.dinamis
^^ Bootstrap aman berkas .imah ala example/monster-cli/main-db-staticui.unul
takdir.soft sesi_level = 1
takdir.soft sesi_skor = 0
takdir.soft cek_db = cari("sesi.imah")

jika panjang(cek_db) > 0 maka
    coba maka
        takdir.soft db = impor("sesi.imah")
        sesi_level = db.level
        sesi_skor = db.skor
        ketik("Sesi lama berhasil dimuat dari sesi.imah.")
    tabu melanggar e maka
        ketik("Berkas sesi.imah rusak, kembali ke nilai awal aman.")
    tebus maka
        ketik("Tebus: Pemeriksaan integritas sesi selesai.")
    pasrah
lain maka
    takdir.soft awal = {"level": sesi_level, "skor": sesi_skor}
    ekspor(awal, "sesi.imah")
    ketik("Berkas sesi.imah baru diciptakan.")
putus
ketik("Status aktif -> Level: " + sesi_level + " | Skor: " + sesi_skor)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (cari + impor + coba/tabu/tebus/pasrah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-66',
    category: 'code_gen',
    title: 'Pipeline Backup Terenkripsi: Ekspor .imah lalu Segel ke .choe via .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Buatkan skrip UNUL yang mengekspor snapshot inventaris ke berkas inventaris.imah, lalu langsung menyegel berkas .imah tersebut menjadi arsip terenkripsi .choe menggunakan KUNCI_MUTLAK dari brankas .anu.',
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Snapshot .imah terenkripsi .choe dengan kunci brankas .anu
takdir.soft kunci_arsip = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft inventaris = {
    "gudang": "Bandung-01",
    "item": ["Sensor-A", "Router-B", "Baterai-C"],
    "total_unit": 340
}
ekspor(inventaris, "inventaris.imah")
ketik("Snapshot inventaris.imah selesai dibuat.")

enkripsi_berkas("inventaris.imah", kunci_arsip, "inventaris_tersegel")
ketik("Arsip inventaris_tersegel.choe siap disimpan ke media cadangan.")
pergi`,
    assistantResponse: `Anda dapat merangkai \`ekspor()\` ke format \`.imah\` dan langsung menyegelnya memakai \`enkripsi_berkas()\` dengan kunci dari \`butuh .anu\`:

\`\`\`unul
datang
untuk array.dinamis
butuh .anu
^^ Snapshot .imah terenkripsi .choe dengan kunci brankas .anu
takdir.soft kunci_arsip = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft inventaris = {
    "gudang": "Bandung-01",
    "item": ["Sensor-A", "Router-B", "Baterai-C"],
    "total_unit": 340
}
ekspor(inventaris, "inventaris.imah")
ketik("Snapshot inventaris.imah selesai dibuat.")

enkripsi_berkas("inventaris.imah", kunci_arsip, "inventaris_tersegel")
ketik("Arsip inventaris_tersegel.choe siap disimpan ke media cadangan.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (butuh .anu + ekspor .imah + enkripsi_berkas .choe).',
    createdAt: '2026-11-25',
  },

  // --- English (6 baris: seed-67 .. seed-72) ---
  {
    id: 'seed-67',
    category: 'code_gen',
    title: '[EN] Deeply Nested .imah Document Serialization & 1-Indexed Traversal',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul',
    userPrompt:
      'Write an UNUL program that exports a deeply nested telemetry profile into a .imah file, imports it back, prints the 3rd array element using UNUL 1-based indexing, and lists nested object keys with ku().',
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ Deep nested .imah serialization modeled after tests/c/stress/stress_imah.unul
takdir.soft telemetry = {
    "cluster": "enki-prod",
    "regions": ["jakarta", "tokyo", "madrid"],
    "storage": {
        "engine": "imah",
        "shards": {
            "primary": "shard_01.imah",
            "mirrors": ["mirror-a", "mirror-b"]
        }
    }
}
ekspor(telemetry, "telemetry_snapshot.imah")
takdir.soft restored = impor("telemetry_snapshot.imah")
ketik("3rd region (1-indexed): " + restored.regions[3])
ketik("Primary shard: " + restored.storage.shards.primary)
takdir.soft shard_keys = ku(restored.storage.shards)
ketik("Shard keys: " + shard_keys)
pergi`,
    assistantResponse: `In UNUL (Enki Engine C), deep object graphs serialize directly with \`ekspor()\` and \`impor()\`. Remember that arrays are strictly **1-indexed** and \`ku()\` requires the \`untuk array.statis\` pragma:

\`\`\`unul
datang
untuk array.dinamis
untuk array.statis
^^ Deep nested .imah serialization modeled after tests/c/stress/stress_imah.unul
takdir.soft telemetry = {
    "cluster": "enki-prod",
    "regions": ["jakarta", "tokyo", "madrid"],
    "storage": {
        "engine": "imah",
        "shards": {
            "primary": "shard_01.imah",
            "mirrors": ["mirror-a", "mirror-b"]
        }
    }
}
ekspor(telemetry, "telemetry_snapshot.imah")
takdir.soft restored = impor("telemetry_snapshot.imah")
ketik("3rd region (1-indexed): " + restored.regions[3])
ketik("Primary shard: " + restored.storage.shards.primary)
takdir.soft shard_keys = ku(restored.storage.shards)
ketik("Shard keys: " + shard_keys)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (nested .imah + 1-indexed access + ku()).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-68',
    category: 'code_gen',
    title: '[EN] Binary Asset Storage inside .imah via Base64 Transmutation',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      'Create an UNUL script that reads a binary badge image, encodes it with ke_base64(), stores it inside a .imah capsule, and restores it back to disk using dari_base64() and tulis_biner().',
    unulCode: `datang
untuk array.dinamis
^^ Binary-to-Base64 capsule pipeline from ritual_imah_biner.unul
takdir.soft raw_bytes = baca_biner("badge.png")
ketik("Loaded binary size: " + panjang(raw_bytes) + " bytes")
takdir.soft encoded = ke_base64(raw_bytes)
takdir.soft capsule = {
    "asset_name": "developer_badge",
    "mime": "image/png",
    "data_base64": encoded
}
ekspor(capsule, "badge_vault.imah")
takdir.soft thawed = impor("badge_vault.imah")
takdir.soft decoded_bytes = dari_base64(thawed.data_base64)
tulis_biner("badge_restored.png", decoded_bytes)
ketik("Restored badge_restored.png from .imah capsule.")
pergi`,
    assistantResponse: `To embed binary files inside text-structured \`.imah\` capsules, convert raw bytes with \`ke_base64()\` before \`ekspor()\` and reverse with \`dari_base64()\` + \`tulis_biner()\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Binary-to-Base64 capsule pipeline from ritual_imah_biner.unul
takdir.soft raw_bytes = baca_biner("badge.png")
ketik("Loaded binary size: " + panjang(raw_bytes) + " bytes")
takdir.soft encoded = ke_base64(raw_bytes)
takdir.soft capsule = {
    "asset_name": "developer_badge",
    "mime": "image/png",
    "data_base64": encoded
}
ekspor(capsule, "badge_vault.imah")
takdir.soft thawed = impor("badge_vault.imah")
takdir.soft decoded_bytes = dari_base64(thawed.data_base64)
tulis_biner("badge_restored.png", decoded_bytes)
ketik("Restored badge_restored.png from .imah capsule.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (baca_biner + Base64 + .imah roundtrip).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-69',
    category: 'code_gen',
    title: '[EN] Reversible .choe File Encryption & Decryption with bisik()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Write an UNUL CLI utility that asks for a passphrase silently with bisik(), seals an audit CSV into a .choe archive, and verifies symmetric decryption back to CSV.',
    unulCode: `datang
^^ Symmetric .choe seal and restore based on tests/c/tes_kripto.unul
takdir.soft secret_key = bisik("Enter Vault Passphrase: ")
ketik("Sealing audit_log.csv into audit_sealed.choe...")
enkripsi_berkas("audit_log.csv", secret_key, "audit_sealed")
ketik("Encrypted capsule audit_sealed.choe created.")

ketik("Verifying symmetric decryption...")
enkripsi_berkas("audit_sealed.choe", secret_key, "audit_restored.csv")
ketik("Decrypted output written to audit_restored.csv.")
pergi`,
    assistantResponse: `UNUL's \`bisik()\` masks terminal passphrase input while \`enkripsi_berkas()\` automatically appends \`.choe\` when the output filename has no extension and decrypts symmetrically when called again with the same key:

\`\`\`unul
datang
^^ Symmetric .choe seal and restore based on tests/c/tes_kripto.unul
takdir.soft secret_key = bisik("Enter Vault Passphrase: ")
ketik("Sealing audit_log.csv into audit_sealed.choe...")
enkripsi_berkas("audit_log.csv", secret_key, "audit_sealed")
ketik("Encrypted capsule audit_sealed.choe created.")

ketik("Verifying symmetric decryption...")
enkripsi_berkas("audit_sealed.choe", secret_key, "audit_restored.csv")
ketik("Decrypted output written to audit_restored.csv.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (bisik + symmetric .choe encryption).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-70',
    category: 'code_gen',
    title: '[EN] Zero-RAM-Bloat Credential Lookup with cari_imah() & .anu Salt',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Build an UNUL login verifier that loads a secret salt from .anu using butuh .anu, hashes the user password from bisik(), and queries accounts.imah on disk with cari_imah().',
    unulCode: `datang
butuh .anu
^^ Disk-streaming credential check without loading full .imah into RAM
takdir.soft vault_salt = tarik_rahasia("GARAM_SANDI")
takdir.soft user_name = tanya("Username: ")
takdir.soft user_pass = bisik("Password: ")
takdir.soft computed_hash = hash(user_pass + vault_salt)

takdir.soft record = cari_imah("accounts.imah", "username", user_name)
jika record != kosong maka
    jika record.password == computed_hash maka
        ketik("ACCESS GRANTED for " + record.username)
    lain maka
        ketik("ACCESS DENIED: password hash mismatch.")
    putus
lain maka
    ketik("ACCESS DENIED: user not found in accounts.imah.")
putus
pergi`,
    assistantResponse: `Use \`butuh .anu\` to keep the salt out of source code and \`cari_imah()\` to query the database record directly from disk:

\`\`\`unul
datang
butuh .anu
^^ Disk-streaming credential check without loading full .imah into RAM
takdir.soft vault_salt = tarik_rahasia("GARAM_SANDI")
takdir.soft user_name = tanya("Username: ")
takdir.soft user_pass = bisik("Password: ")
takdir.soft computed_hash = hash(user_pass + vault_salt)

takdir.soft record = cari_imah("accounts.imah", "username", user_name)
jika record != kosong maka
    jika record.password == computed_hash maka
        ketik("ACCESS GRANTED for " + record.username)
    lain maka
        ketik("ACCESS DENIED: password hash mismatch.")
    putus
lain maka
    ketik("ACCESS DENIED: user not found in accounts.imah.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (butuh .anu + cari_imah + hash).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-71',
    category: 'code_gen',
    title: '[EN] Safe .imah Auto-Bootstrap with cari() Existence Check & Hukum Tabu',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-db-staticui.unul',
    userPrompt:
      'Write an UNUL startup routine that checks if state.imah exists via cari(), safely loads it inside coba/tabu/tebus/pasrah, and falls back to default counters if missing or corrupted.',
    unulCode: `datang
untuk array.dinamis
^^ Safe .imah bootstrap with Hukum Tabu recovery
takdir.soft retries = 0
takdir.soft active_workers = 4
takdir.soft found = cari("state.imah")

jika panjang(found) > 0 maka
    coba maka
        takdir.soft saved = impor("state.imah")
        retries = saved.retries
        active_workers = saved.active_workers
        ketik("Recovered persisted state from state.imah.")
    tabu melanggar err maka
        ketik("Corrupted state.imah detected; reverting to safe defaults.")
    tebus maka
        ketik("Startup storage audit finished.")
    pasrah
lain maka
    takdir.soft init_state = {"retries": retries, "active_workers": active_workers}
    ekspor(init_state, "state.imah")
    ketik("Initialized fresh state.imah file.")
putus
ketik("Active workers: " + active_workers + " | Retries: " + retries)
pergi`,
    assistantResponse: `Wrapping \`impor()\` inside \`coba ... tabu ... tebus ... pasrah\` after checking \`cari()\` protects your UNUL CLI against missing or malformed \`.imah\` files:

\`\`\`unul
datang
untuk array.dinamis
^^ Safe .imah bootstrap with Hukum Tabu recovery
takdir.soft retries = 0
takdir.soft active_workers = 4
takdir.soft found = cari("state.imah")

jika panjang(found) > 0 maka
    coba maka
        takdir.soft saved = impor("state.imah")
        retries = saved.retries
        active_workers = saved.active_workers
        ketik("Recovered persisted state from state.imah.")
    tabu melanggar err maka
        ketik("Corrupted state.imah detected; reverting to safe defaults.")
    tebus maka
        ketik("Startup storage audit finished.")
    pasrah
lain maka
    takdir.soft init_state = {"retries": retries, "active_workers": active_workers}
    ekspor(init_state, "state.imah")
    ketik("Initialized fresh state.imah file.")
putus
ketik("Active workers: " + active_workers + " | Retries: " + retries)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (cari + coba/tabu/tebus/pasrah + .imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-72',
    category: 'code_gen',
    title: '[EN] Loading .anu Vault Environment Secrets with butuh .anu & tarik_rahasia()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Show how to load system identity and API token secrets from a .anu vault file in UNUL using both direct global vault bindings and tarik_rahasia(), without hardcoding any credentials.',
    unulCode: `datang
butuh .anu
^^ Enki C isolates .anu keys under internal _ANU_ prefix; fetch via tarik_rahasia()
ketik("Initializing secure runtime from .anu vault...")
takdir.hard NAMA_SISTEM = tarik_rahasia("NAMA_SISTEM")
ketik("System Profile: " + NAMA_SISTEM)
takdir.soft token_api = tarik_rahasia("TOKEN_API")
jika panjang(token_api) > 0 maka
    ketik("API token loaded safely into runtime memory.")
lain maka
    ketik("Warning: TOKEN_API is empty inside .anu file.")
putus
pergi`,
    assistantResponse: `Declaring \`butuh .anu\` right after \`datang\` unlocks the local \`.anu\` secret vault. Because Enki Engine C isolates vault keys internally under an \`_ANU_\` prefix (preventing accidental bare-variable collisions), fetch each secret via \`tarik_rahasia()\`—and bind read-only system profiles to an immutable \`takdir.hard\` global constant when needed:

\`\`\`unul
datang
butuh .anu
^^ Enki C isolates .anu keys under internal _ANU_ prefix; fetch via tarik_rahasia()
ketik("Initializing secure runtime from .anu vault...")
takdir.hard NAMA_SISTEM = tarik_rahasia("NAMA_SISTEM")
ketik("System Profile: " + NAMA_SISTEM)
takdir.soft token_api = tarik_rahasia("TOKEN_API")
jika panjang(token_api) > 0 maka
    ketik("API token loaded safely into runtime memory.")
lain maka
    ketik("Warning: TOKEN_API is empty inside .anu file.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (butuh .anu + takdir.hard binding + tarik_rahasia).',
    createdAt: '2026-11-25',
  },

  // --- 日本語 / Japanese (6 baris: seed-73 .. seed-78) ---
  {
    id: 'seed-73',
    category: 'code_gen',
    title: '[JA] ネスト構造の .imah データベース保存・復元と1始まり配列アクセス',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul',
    userPrompt:
      'UNUL言語で、多階層のオブジェクトを .imah ファイルへ ekspor() で保存し、impor() で復元した後、1始まりの配列要素と ku() によるキー一覧を表示するコードを書いてください。',
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ 多階層 .imah データベースの保存と復元 (stress_imah.unul 準拠)
takdir.soft sistem_tokyo = {
    "kode_wilayah": "JP-EAST-1",
    "server": ["enki-jp-1", "enki-jp-2", "enki-jp-3"],
    "arsip": {
        "format": "imah",
        "cadangan": {
            "utama": "tokyo_utama.imah",
            "salinan": ["osaka", "sapporo"]
        }
    }
}
ekspor(sistem_tokyo, "tokyo_snapshot.imah")
takdir.soft pulih = impor("tokyo_snapshot.imah")
^^ UNUL の配列は 1 始まりインデックス
ketik("2番目のサーバー: " + pulih.server[2])
ketik("1番目の複製先: " + pulih.arsip.cadangan.salinan[1])
takdir.soft daftar_kunci = ku(pulih.arsip.cadangan)
ketik("バックアップキー一覧: " + daftar_kunci)
pergi`,
    assistantResponse: `UNUL の構文はインドネシア語キーワード（\`datang...pergi\`, \`takdir.soft\`, \`ekspor\`, \`impor\`）で記述します。配列は **1始まり** であり、\`ku()\` を使うには \`untuk array.statis\` プラグマが必要です。

\`\`\`unul
datang
untuk array.dinamis
untuk array.statis
^^ 多階層 .imah データベースの保存と復元 (stress_imah.unul 準拠)
takdir.soft sistem_tokyo = {
    "kode_wilayah": "JP-EAST-1",
    "server": ["enki-jp-1", "enki-jp-2", "enki-jp-3"],
    "arsip": {
        "format": "imah",
        "cadangan": {
            "utama": "tokyo_utama.imah",
            "salinan": ["osaka", "sapporo"]
        }
    }
}
ekspor(sistem_tokyo, "tokyo_snapshot.imah")
takdir.soft pulih = impor("tokyo_snapshot.imah")
^^ UNUL の配列は 1 始まりインデックス
ketik("2番目のサーバー: " + pulih.server[2])
ketik("1番目の複製先: " + pulih.arsip.cadangan.salinan[1])
takdir.soft daftar_kunci = ku(pulih.arsip.cadangan)
ketik("バックアップキー一覧: " + daftar_kunci)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（多階層 .imah・1始まり配列・ku()）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-74',
    category: 'code_gen',
    title: '[JA] バイナリ画像をBase64変換して .imah カプセルへ格納・復元',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      'UNULでバイナリ画像ファイルを baca_biner() で読み込み、ke_base64() でエンコードして .imah データベースへ保存し、再度バイナリファイルとして書き戻すプログラムを作成してください。',
    unulCode: `datang
untuk array.dinamis
^^ バイナリデータのBase64変換と .imah 格納 (ritual_imah_biner.unul 準拠)
takdir.soft gambar_mentah = baca_biner("ikon.png")
ketik("元のサイズ: " + panjang(gambar_mentah) + " バイト")
takdir.soft teks_b64 = ke_base64(gambar_mentah)
takdir.soft paket_media = {
    "nama": "ikon_aplikasi",
    "tipe": "image/png",
    "isi_base64": teks_b64
}
ekspor(paket_media, "media_jp.imah")
takdir.soft muat_ulang = impor("media_jp.imah")
takdir.soft hasil_biner = dari_base64(muat_ulang.isi_base64)
tulis_biner("ikon_pulih.png", hasil_biner)
ketik("ikon_pulih.png の復元が完了しました。")
pergi`,
    assistantResponse: `バイナリ資産を \`.imah\` に安全に格納するには、\`baca_biner()\` → \`ke_base64()\` → \`ekspor()\` の順で保存し、復元時は \`impor()\` → \`dari_base64()\` → \`tulis_biner()\` を実行します。

\`\`\`unul
datang
untuk array.dinamis
^^ バイナリデータのBase64変換と .imah 格納 (ritual_imah_biner.unul 準拠)
takdir.soft gambar_mentah = baca_biner("ikon.png")
ketik("元のサイズ: " + panjang(gambar_mentah) + " バイト")
takdir.soft teks_b64 = ke_base64(gambar_mentah)
takdir.soft paket_media = {
    "nama": "ikon_aplikasi",
    "tipe": "image/png",
    "isi_base64": teks_b64
}
ekspor(paket_media, "media_jp.imah")
takdir.soft muat_ulang = impor("media_jp.imah")
takdir.soft hasil_biner = dari_base64(muat_ulang.isi_base64)
tulis_biner("ikon_pulih.png", hasil_biner)
ketik("ikon_pulih.png の復元が完了しました。")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（バイナリBase64変換＋.imah往復）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-75',
    category: 'code_gen',
    title: '[JA] bisik() 秘密入力と enkripsi_berkas() による .choe 暗号化・復号',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'UNULの bisik() でパスワードを非表示入力し、CSVファイルを .choe 形式へ暗号化して、同じ鍵で元のCSVへ復号検証するスクリプトを書いてください。',
    unulCode: `datang
^^ .choe 対称暗号化と復号の標準パターン (tes_kripto.unul 準拠)
takdir.soft kunci_rahasia = bisik("暗号化キー: ")
ketik("catatan.csv を .choe 形式に暗号化しています...")
enkripsi_berkas("catatan.csv", kunci_rahasia, "catatan_rahasia")
ketik("catatan_rahasia.choe を作成しました。")

ketik("catatan_pulih.csv へ復号しています...")
enkripsi_berkas("catatan_rahasia.choe", kunci_rahasia, "catatan_pulih.csv")
ketik("復号が正常に完了しました。")
pergi`,
    assistantResponse: `\`bisik()\` は端末へのエコーを隠してパスフレーズを受け取り、\`enkripsi_berkas()\` は拡張子無しの出力先に自動で \`.choe\` を付与します。同じ鍵で再実行すると元ファイルを復元できます。

\`\`\`unul
datang
^^ .choe 対称暗号化と復号の標準パターン (tes_kripto.unul 準拠)
takdir.soft kunci_rahasia = bisik("暗号化キー: ")
ketik("catatan.csv を .choe 形式に暗号化しています...")
enkripsi_berkas("catatan.csv", kunci_rahasia, "catatan_rahasia")
ketik("catatan_rahasia.choe を作成しました。")

ketik("catatan_pulih.csv へ復号しています...")
enkripsi_berkas("catatan_rahasia.choe", kunci_rahasia, "catatan_pulih.csv")
ketik("復号が正常に完了しました。")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（bisik＋.choe暗号化・復号）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-76',
    category: 'code_gen',
    title: '[JA] butuh .anu 秘密鍵と cari_imah() を使った省メモリログイン認証',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'UNULで butuh .anu からソルトを取得し、bisik() と hash() でパスワード照合を行い、cari_imah() でディスク上のユーザーDBを直接検索するログイン処理を実装してください。',
    unulCode: `datang
butuh .anu
^^ .anu 金庫のソルトと cari_imah() による省メモリ認証
takdir.soft garam = tarik_rahasia("GARAM_SANDI")
takdir.soft akun = tanya("ユーザーID: ")
takdir.soft sandi = bisik("パスワード: ")
takdir.soft hash_uji = hash(sandi + garam)

takdir.soft hasil = cari_imah("anggota.imah", "username", akun)
jika hasil != kosong maka
    jika hasil.password == hash_uji maka
        ketik("ログイン成功: " + hasil.username)
    lain maka
        ketik("ログイン拒否: パスワードが一致しません。")
    putus
lain maka
    ketik("ログイン拒否: ユーザーが見つかりません。")
putus
pergi`,
    assistantResponse: `\`butuh .anu\` によりソルトをソースコードから分離し、\`cari_imah()\` を使うことで巨大な \`.imah\` 全体をRAMに読み込まずに対象ユーザーのみを照合できます。

\`\`\`unul
datang
butuh .anu
^^ .anu 金庫のソルトと cari_imah() による省メモリ認証
takdir.soft garam = tarik_rahasia("GARAM_SANDI")
takdir.soft akun = tanya("ユーザーID: ")
takdir.soft sandi = bisik("パスワード: ")
takdir.soft hash_uji = hash(sandi + garam)

takdir.soft hasil = cari_imah("anggota.imah", "username", akun)
jika hasil != kosong maka
    jika hasil.password == hash_uji maka
        ketik("ログイン成功: " + hasil.username)
    lain maka
        ketik("ログイン拒否: パスワードが一致しません。")
    putus
lain maka
    ketik("ログイン拒否: ユーザーが見つかりません。")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（butuh .anu＋cari_imah認証）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-77',
    category: 'code_gen',
    title: '[JA] cari() と Hukum Tabu (coba/tabu/tebus/pasrah) で安全な .imah 初期化',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-db-staticui.unul',
    userPrompt:
      'UNULで config.imah の存在を cari() で確認し、存在すれば coba/tabu/tebus/pasrah の中で安全に impor() し、無い場合は初期データを ekspor() する起動処理を書いてください。',
    unulCode: `datang
untuk array.dinamis
^^ 安全な .imah 初期化と Hukum Tabu 例外保護
takdir.soft tema = "gelap"
takdir.soft batas_log = 100
takdir.soft cek = cari("config.imah")

jika panjang(cek) > 0 maka
    coba maka
        takdir.soft cfg = impor("config.imah")
        tema = cfg.tema
        batas_log = cfg.batas_log
        ketik("config.imah から設定を読み込みました。")
    tabu melanggar ralat maka
        ketik("config.imah が破損しているため既定値を使用します。")
    tebus maka
        ketik("設定の読み込み処理が完了しました。")
    pasrah
lain maka
    takdir.soft baku = {"tema": tema, "batas_log": batas_log}
    ekspor(baku, "config.imah")
    ketik("新しい config.imah を作成しました。")
putus
ketik("有効なテーマ: " + tema + " | ログ上限: " + batas_log)
pergi`,
    assistantResponse: `\`cari()\` で存在確認したうえで \`coba ... tabu ... tebus ... pasrah\` で \`impor()\` を囲むことで、破損した \`.imah\` ファイルによる Kiamat 停止を確実に防げます。

\`\`\`unul
datang
untuk array.dinamis
^^ 安全な .imah 初期化と Hukum Tabu 例外保護
takdir.soft tema = "gelap"
takdir.soft batas_log = 100
takdir.soft cek = cari("config.imah")

jika panjang(cek) > 0 maka
    coba maka
        takdir.soft cfg = impor("config.imah")
        tema = cfg.tema
        batas_log = cfg.batas_log
        ketik("config.imah から設定を読み込みました。")
    tabu melanggar ralat maka
        ketik("config.imah が破損しているため既定値を使用します。")
    tebus maka
        ketik("設定の読み込み処理が完了しました。")
    pasrah
lain maka
    takdir.soft baku = {"tema": tema, "batas_log": batas_log}
    ekspor(baku, "config.imah")
    ketik("新しい config.imah を作成しました。")
putus
ketik("有効なテーマ: " + tema + " | ログ上限: " + batas_log)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（cari＋coba/tabu/tebus/pasrah＋.imah）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-78',
    category: 'code_gen',
    title: '[JA] .imah バックアップ出力と .choe 暗号化を連続実行するアーカイブ処理',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'UNULで butuh .anu から取得したマスター鍵を使い、.imah バックアップを作成した直後に .choe へ暗号化する安全なバックアップスクリプトを書いてください。',
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ .imah スナップショット生成から .choe 暗号化までの自動連携
takdir.soft kunci_utama = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
takdir.soft laporan = {
    "sistem": nama_sistem,
    "modul": ["db-imah", "kripto-choe", "brankas-anu"],
    "status": "siap"
}
ekspor(laporan, "laporan_harian.imah")
enkripsi_berkas("laporan_harian.imah", kunci_utama, "laporan_harian_segel")
ketik("暗号化バックアップ laporan_harian_segel.choe を作成しました。")
pergi`,
    assistantResponse: `\`butuh .anu\` と \`tarik_rahasia()\` で秘密鍵とシステム名を安全に読み込み、\`ekspor()\` の出力をそのまま \`enkripsi_berkas()\` へ渡すことで暗号化済みバックアップを生成できます。

\`\`\`unul
datang
untuk array.dinamis
butuh .anu
^^ .imah スナップショット生成から .choe 暗号化までの自動連携
takdir.soft kunci_utama = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
takdir.soft laporan = {
    "sistem": nama_sistem,
    "modul": ["db-imah", "kripto-choe", "brankas-anu"],
    "status": "siap"
}
ekspor(laporan, "laporan_harian.imah")
enkripsi_berkas("laporan_harian.imah", kunci_utama, "laporan_harian_segel")
ketik("暗号化バックアップ laporan_harian_segel.choe を作成しました。")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（butuh .anu＋.imah＋.choe連携）。',
    createdAt: '2026-11-25',
  },

  // --- Español / Spanish (6 baris: seed-79 .. seed-84) ---
  {
    id: 'seed-79',
    category: 'code_gen',
    title: '[ES] Serialización .imah Multinivel y Lectura con Índices Base 1',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul',
    userPrompt:
      'Escribe un programa en UNUL que exporte una estructura de configuración anidada a un archivo .imah, la importe de vuelta, lea el segundo elemento de un arreglo (base 1) y obtenga sus claves con ku().',
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ Serialización multinivel en .imah inspirada en stress_imah.unul
takdir.soft red_sur = {
    "region": "LATAM-ES",
    "nodos": ["enki-mad", "enki-mex", "enki-bue"],
    "almacen": {
        "motor": "imah",
        "particion": {
            "principal": "datos_sur.imah",
            "replicas": ["norte", "sur"]
        }
    }
}
ekspor(red_sur, "red_sur_backup.imah")
takdir.soft copia = impor("red_sur_backup.imah")
^^ Los arreglos en UNUL usan índice base 1
ketik("Nodo 2: " + copia.nodos[2])
ketik("Replica 1: " + copia.almacen.particion.replicas[1])
takdir.soft claves = ku(copia.almacen.particion)
ketik("Claves de particion: " + claves)
pergi`,
    assistantResponse: `Aunque las instrucciones estén en español, el código UNUL conserva siempre las palabras clave oficiales de Enki Engine (\`datang...pergi\`, \`ekspor\`, \`impor\`, \`ku\`) con arreglos **indexados desde 1**:

\`\`\`unul
datang
untuk array.dinamis
untuk array.statis
^^ Serialización multinivel en .imah inspirada en stress_imah.unul
takdir.soft red_sur = {
    "region": "LATAM-ES",
    "nodos": ["enki-mad", "enki-mex", "enki-bue"],
    "almacen": {
        "motor": "imah",
        "particion": {
            "principal": "datos_sur.imah",
            "replicas": ["norte", "sur"]
        }
    }
}
ekspor(red_sur, "red_sur_backup.imah")
takdir.soft copia = impor("red_sur_backup.imah")
^^ Los arreglos en UNUL usan índice base 1
ketik("Nodo 2: " + copia.nodos[2])
ketik("Replica 1: " + copia.almacen.particion.replicas[1])
takdir.soft claves = ku(copia.almacen.particion)
ketik("Claves de particion: " + claves)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (.imah anidado + índice base 1 + ku()).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-80',
    category: 'code_gen',
    title: '[ES] Transmutación Binaria a Base64 dentro de Cápsula .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      'Crea un script en UNUL que lea un archivo binario de firma digital, lo convierta a Base64 para guardarlo en un archivo .imah y luego lo restaure de nuevo como archivo binario.',
    unulCode: `datang
untuk array.dinamis
^^ Almacenamiento de activos binarios en .imah vía Base64
takdir.soft firma_bin = baca_biner("sello.bin")
ketik("Tamano binario: " + panjang(firma_bin) + " bytes")
takdir.soft texto_b64 = ke_base64(firma_bin)
takdir.soft capsula = {
    "nombre": "sello_oficial",
    "formato": "application/octet-stream",
    "datos_b64": texto_b64
}
ekspor(capsula, "sello_respaldo.imah")
takdir.soft recuperado = impor("sello_respaldo.imah")
takdir.soft bytes_finales = dari_base64(recuperado.datos_b64)
tulis_biner("sello_restaurado.bin", bytes_finales)
ketik("Archivo sello_restaurado.bin reconstruido con exito.")
pergi`,
    assistantResponse: `El flujo oficial \`baca_biner()\` → \`ke_base64()\` → \`ekspor()\` permite encapsular binarios dentro de \`.imah\` y reconstruirlos intactos con \`dari_base64()\` y \`tulis_biner()\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Almacenamiento de activos binarios en .imah vía Base64
takdir.soft firma_bin = baca_biner("sello.bin")
ketik("Tamano binario: " + panjang(firma_bin) + " bytes")
takdir.soft texto_b64 = ke_base64(firma_bin)
takdir.soft capsula = {
    "nombre": "sello_oficial",
    "formato": "application/octet-stream",
    "datos_b64": texto_b64
}
ekspor(capsula, "sello_respaldo.imah")
takdir.soft recuperado = impor("sello_respaldo.imah")
takdir.soft bytes_finales = dari_base64(recuperado.datos_b64)
tulis_biner("sello_restaurado.bin", bytes_finales)
ketik("Archivo sello_restaurado.bin reconstruido con exito.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (baca_biner + Base64 + .imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-81',
    category: 'code_gen',
    title: '[ES] Sellado y Descifrado Simétrico .choe con bisik() y enkripsi_berkas()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Escribe una utilidad CLI en UNUL que pida una clave sin eco usando bisik(), cifre un archivo CSV al formato .choe y luego compruebe el descifrado simétrico al CSV restaurado.',
    unulCode: `datang
^^ Cifrado y descifrado simétrico .choe según tests/c/tes_kripto.unul
takdir.soft clave_secreta = bisik("Ingrese clave secreta: ")
ketik("Sellando clientes.csv en formato .choe...")
enkripsi_berkas("clientes.csv", clave_secreta, "clientes_sellado")
ketik("Archivo clientes_sellado.choe creado correctamente.")

ketik("Ejecutando descifrado simetrico de comprobacion...")
enkripsi_berkas("clientes_sellado.choe", clave_secreta, "clientes_recuperado.csv")
ketik("Archivo clientes_recuperado.csv restaurado.")
pergi`,
    assistantResponse: `\`bisik()\` oculta la clave en la terminal y \`enkripsi_berkas()\` agrega la extensión \`.choe\` automáticamente si el destino no tiene extensión, permitiendo revertir el sellado con la misma clave:

\`\`\`unul
datang
^^ Cifrado y descifrado simétrico .choe según tests/c/tes_kripto.unul
takdir.soft clave_secreta = bisik("Ingrese clave secreta: ")
ketik("Sellando clientes.csv en formato .choe...")
enkripsi_berkas("clientes.csv", clave_secreta, "clientes_sellado")
ketik("Archivo clientes_sellado.choe creado correctamente.")

ketik("Ejecutando descifrado simetrico de comprobacion...")
enkripsi_berkas("clientes_sellado.choe", clave_secreta, "clientes_recuperado.csv")
ketik("Archivo clientes_recuperado.csv restaurado.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (bisik + enkripsi_berkas .choe).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-82',
    category: 'code_gen',
    title: '[ES] Autenticación con Sal en .anu, hash() y Búsqueda cari_imah()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Crea un sistema de inicio de sesión en UNUL que obtenga la sal desde la bóveda .anu mediante butuh .anu, aplique hash() a la contraseña leída con bisik() y busque el registro con cari_imah().',
    unulCode: `datang
butuh .anu
^^ Autenticación eficiente en memoria usando .anu + cari_imah()
takdir.soft sal_boveda = tarik_rahasia("GARAM_SANDI")
takdir.soft usuario = tanya("Usuario: ")
takdir.soft clave = bisik("Contrasena: ")
takdir.soft hash_calculado = hash(clave + sal_boveda)

takdir.soft registro = cari_imah("usuarios.imah", "username", usuario)
jika registro != kosong maka
    jika registro.password == hash_calculado maka
        ketik("ACCESO CONCEDIDO: " + registro.username)
    lain maka
        ketik("ACCESO DENEGADO: hash incorrecto.")
    putus
lain maka
    ketik("ACCESO DENEGADO: usuario inexistente en usuarios.imah.")
putus
pergi`,
    assistantResponse: `Al combinar \`butuh .anu\`, \`bisik()\`, \`hash()\` y \`cari_imah()\`, las credenciales permanecen seguras y la búsqueda se ejecuta directamente en disco sin saturar la RAM:

\`\`\`unul
datang
butuh .anu
^^ Autenticación eficiente en memoria usando .anu + cari_imah()
takdir.soft sal_boveda = tarik_rahasia("GARAM_SANDI")
takdir.soft usuario = tanya("Usuario: ")
takdir.soft clave = bisik("Contrasena: ")
takdir.soft hash_calculado = hash(clave + sal_boveda)

takdir.soft registro = cari_imah("usuarios.imah", "username", usuario)
jika registro != kosong maka
    jika registro.password == hash_calculado maka
        ketik("ACCESO CONCEDIDO: " + registro.username)
    lain maka
        ketik("ACCESO DENEGADO: hash incorrecto.")
    putus
lain maka
    ketik("ACCESO DENEGADO: usuario inexistente en usuarios.imah.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (butuh .anu + hash + cari_imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-83',
    category: 'code_gen',
    title: '[ES] Arranque Seguro de Base .imah con cari() y Escudo coba/tabu/tebus/pasrah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-db-staticui.unul',
    userPrompt:
      'Escribe una rutina de arranque en UNUL que verifique con cari() si existe perfil.imah, lo cargue dentro de un escudo coba/tabu/tebus/pasrah y cree un archivo inicial si todavía no existe.',
    unulCode: `datang
untuk array.dinamis
^^ Arranque resiliente de base local .imah con Hukum Tabu
takdir.soft puntos = 0
takdir.soft rango = "Novato"
takdir.soft existe = cari("perfil.imah")

jika panjang(existe) > 0 maka
    coba maka
        takdir.soft datos = impor("perfil.imah")
        puntos = datos.puntos
        rango = datos.rango
        ketik("Perfil cargado desde perfil.imah.")
    tabu melanggar fallo maka
        ketik("Archivo perfil.imah danado; usando estado seguro.")
    tebus maka
        ketik("Revision de almacenamiento completada.")
    pasrah
lain maka
    takdir.soft inicial = {"puntos": puntos, "rango": rango}
    ekspor(inicial, "perfil.imah")
    ketik("Archivo perfil.imah creado por primera vez.")
putus
ketik("Rango actual: " + rango + " | Puntos: " + puntos)
pergi`,
    assistantResponse: `La combinación de \`cari()\` con \`coba ... tabu ... tebus ... pasrah\` evita fallos Kiamat si \`perfil.imah\` está ausente o corrupto:

\`\`\`unul
datang
untuk array.dinamis
^^ Arranque resiliente de base local .imah con Hukum Tabu
takdir.soft puntos = 0
takdir.soft rango = "Novato"
takdir.soft existe = cari("perfil.imah")

jika panjang(existe) > 0 maka
    coba maka
        takdir.soft datos = impor("perfil.imah")
        puntos = datos.puntos
        rango = datos.rango
        ketik("Perfil cargado desde perfil.imah.")
    tabu melanggar fallo maka
        ketik("Archivo perfil.imah danado; usando estado seguro.")
    tebus maka
        ketik("Revision de almacenamiento completada.")
    pasrah
lain maka
    takdir.soft inicial = {"puntos": puntos, "rango": rango}
    ekspor(inicial, "perfil.imah")
    ketik("Archivo perfil.imah creado por primera vez.")
putus
ketik("Rango actual: " + rango + " | Puntos: " + puntos)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (cari + impor + coba/tabu/tebus/pasrah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-84',
    category: 'code_gen',
    title: '[ES] Bóveda .anu con butuh .anu y Rotación de Respaldo Cifrado .choe',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Genera un script en UNUL que lea la clave maestra desde la bóveda .anu con butuh .anu, exporte un inventario a respaldo.imah y lo selle inmediatamente en formato .choe.',
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Bóveda .anu + exportación .imah + sellado .choe
takdir.soft llave_maestra = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft nombre_sistema = tarik_rahasia("NAMA_SISTEM")
takdir.soft catalogo = {
    "sistema": nombre_sistema,
    "servicios": ["auth", "vault", "backup"],
    "version": 2
}
ekspor(catalogo, "respaldo.imah")
enkripsi_berkas("respaldo.imah", llave_maestra, "respaldo_seguro")
ketik("Respaldo cifrado respaldo_seguro.choe listo.")
pergi`,
    assistantResponse: `Al declarar \`butuh .anu\` en la cabecera, Enki desbloquea la bóveda para leer secretos mediante \`tarik_rahasia()\` y cifrar el archivo \`.imah\` recién exportado en un contenedor \`.choe\`:

\`\`\`unul
datang
untuk array.dinamis
butuh .anu
^^ Bóveda .anu + exportación .imah + sellado .choe
takdir.soft llave_maestra = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft nombre_sistema = tarik_rahasia("NAMA_SISTEM")
takdir.soft catalogo = {
    "sistema": nombre_sistema,
    "servicios": ["auth", "vault", "backup"],
    "version": 2
}
ekspor(catalogo, "respaldo.imah")
enkripsi_berkas("respaldo.imah", llave_maestra, "respaldo_seguro")
ketik("Respaldo cifrado respaldo_seguro.choe listo.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (butuh .anu + .imah + .choe).',
    createdAt: '2026-11-25',
  },

  // =========================================================================
  // 02. TRANSLASI C/PYTHON (+15 baris: 4 ID, 4 EN, 4 JA, 3 ES)
  // =========================================================================

  // --- Bahasa Indonesia (4 baris: seed-85 .. seed-88) ---
  {
    id: 'seed-85',
    category: 'translation',
    title: 'Translasi Python json.dump/json.load ke Database .imah (ekspor/impor)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    userPrompt:
      'Terjemahkan kode Python berikut ke UNUL menggunakan database .imah:\n\nimport json\ndata = {"nama": "Nara", "peran": ["admin", "audit"]}\nwith open("profil.json", "w") as f: json.dump(data, f)\nwith open("profil.json") as f: loaded = json.load(f)\nprint(loaded["peran"][0])',
    unulCode: `datang
untuk array.dinamis
^^ Translasi json.dump/json.load Python ke ekspor/impor .imah
takdir.soft data = {
    "nama": "Nara",
    "peran": ["admin", "audit"]
}
ekspor(data, "profil.imah")
takdir.soft muatan = impor("profil.imah")
^^ Indeks 0 di Python berubah menjadi indeks 1 di UNUL
ketik(muatan.peran[1])
pergi`,
    assistantResponse: `Di UNUL, \`json.dump\` dan \`json.load\` digantikan oleh \`ekspor()\` dan \`impor()\` berformat \`.imah\`, serta indeks array \`[0]\` di Python wajib bergeser menjadi \`[1]\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Translasi json.dump/json.load Python ke ekspor/impor .imah
takdir.soft data = {
    "nama": "Nara",
    "peran": ["admin", "audit"]
}
ekspor(data, "profil.imah")
takdir.soft muatan = impor("profil.imah")
^^ Indeks 0 di Python berubah menjadi indeks 1 di UNUL
ketik(muatan.peran[1])
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (translasi Python json -> .imah 1-indexed).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-86',
    category: 'translation',
    title: 'Translasi Python python-dotenv & os.getenv ke Brankas butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Terjemahkan kode Python berikut ke UNUL dengan brankas .anu:\n\nfrom dotenv import load_dotenv\nimport os\nload_dotenv()\nprint("Sistem:", os.getenv("NAMA_SISTEM"))\ntoken = os.getenv("TOKEN_API")\nprint("Token siap:", len(token))',
    unulCode: `datang
butuh .anu
^^ Translasi load_dotenv() + os.getenv() ke butuh .anu & tarik_rahasia()
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
ketik("Sistem: " + nama_sistem)
takdir.soft token = tarik_rahasia("TOKEN_API")
ketik("Token siap: " + panjang(token))
pergi`,
    assistantResponse: `Pragma \`butuh .anu\` menggantikan \`load_dotenv()\`, sedangkan setiap nilai variabel lingkungan dari berkas \`.anu\` diambil secara aman lewat \`tarik_rahasia()\`:

\`\`\`unul
datang
butuh .anu
^^ Translasi load_dotenv() + os.getenv() ke butuh .anu & tarik_rahasia()
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
ketik("Sistem: " + nama_sistem)
takdir.soft token = tarik_rahasia("TOKEN_API")
ketik("Token siap: " + panjang(token))
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (translasi dotenv -> butuh .anu).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-87',
    category: 'translation',
    title: 'Translasi Python getpass + hashlib.sha256 ke bisik(), hash() & cari_imah()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Terjemahkan skrip login Python (getpass + hashlib.sha256 + pencarian user) ke bahasa UNUL memakai bisik(), hash(), butuh .anu, dan cari_imah().',
    unulCode: `datang
butuh .anu
^^ Translasi getpass + hashlib.sha256 ke bisik() + hash() + cari_imah()
takdir.soft garam = tarik_rahasia("GARAM_SANDI")
takdir.soft user = tanya("Username: ")
takdir.soft sandi = bisik("Password: ")
takdir.soft digest = hash(sandi + garam)
takdir.soft baris = cari_imah("penduduk.imah", "username", user)

jika baris != kosong maka
    jika baris.password == digest maka
        ketik("Autentikasi sukses untuk " + baris.username)
    lain maka
        ketik("Autentikasi gagal: sandi salah.")
    putus
lain maka
    ketik("Pengguna tidak ditemukan.")
putus
pergi`,
    assistantResponse: `Berikut padanan idiomatisnya di UNUL menggunakan \`bisik()\` (pengganti \`getpass\`), \`hash()\` (pengganti \`hashlib\`), dan \`cari_imah()\`:

\`\`\`unul
datang
butuh .anu
^^ Translasi getpass + hashlib.sha256 ke bisik() + hash() + cari_imah()
takdir.soft garam = tarik_rahasia("GARAM_SANDI")
takdir.soft user = tanya("Username: ")
takdir.soft sandi = bisik("Password: ")
takdir.soft digest = hash(sandi + garam)
takdir.soft baris = cari_imah("penduduk.imah", "username", user)

jika baris != kosong maka
    jika baris.password == digest maka
        ketik("Autentikasi sukses untuk " + baris.username)
    lain maka
        ketik("Autentikasi gagal: sandi salah.")
    putus
lain maka
    ketik("Pengguna tidak ditemukan.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (translasi getpass/hashlib -> bisik/hash/cari_imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-88',
    category: 'translation',
    title: 'Translasi Python base64.b64encode + open("rb") ke baca_biner() & .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      'Terjemahkan kode Python berikut ke UNUL:\n\nimport base64, json\nraw = open("dokumen.pdf", "rb").read()\nenc = base64.b64encode(raw).decode()\njson.dump({"nama": "dokumen", "isi": enc}, open("arsip.json", "w"))',
    unulCode: `datang
untuk array.dinamis
^^ Translasi baca biner + base64 Python ke kapsul .imah UNUL
takdir.soft mentah = baca_biner("dokumen.pdf")
takdir.soft tersandi = ke_base64(mentah)
takdir.soft arsip = {
    "nama": "dokumen",
    "isi": tersandi
}
ekspor(arsip, "arsip.imah")
ketik("Dokumen biner berhasil dikemas ke arsip.imah.")
pergi`,
    assistantResponse: `UNUL menyediakan fungsi bawaan \`baca_biner()\`, \`ke_base64()\`, dan \`ekspor()\` tanpa perlu impor modul eksternal:

\`\`\`unul
datang
untuk array.dinamis
^^ Translasi baca biner + base64 Python ke kapsul .imah UNUL
takdir.soft mentah = baca_biner("dokumen.pdf")
takdir.soft tersandi = ke_base64(mentah)
takdir.soft arsip = {
    "nama": "dokumen",
    "isi": tersandi
}
ekspor(arsip, "arsip.imah")
ketik("Dokumen biner berhasil dikemas ke arsip.imah.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (translasi Python base64 -> .imah).',
    createdAt: '2026-11-25',
  },

  // --- English (4 baris: seed-89 .. seed-92) ---
  {
    id: 'seed-89',
    category: 'translation',
    title: '[EN] Translate Python XOR File Encryptor to UNUL .choe enkripsi_berkas()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Translate a Python script that reads a key with getpass and XOR-encrypts/decrypts "payroll.csv" into idiomatic UNUL using bisik() and enkripsi_berkas() (.choe).',
    unulCode: `datang
^^ Translation of Python XOR file cipher to UNUL .choe
takdir.soft passphrase = bisik("Passphrase: ")
enkripsi_berkas("payroll.csv", passphrase, "payroll_vault")
ketik("Encrypted into payroll_vault.choe")
enkripsi_berkas("payroll_vault.choe", passphrase, "payroll_check.csv")
ketik("Decrypted into payroll_check.csv")
pergi`,
    assistantResponse: `Instead of manually looping over bytes in Python, Enki C exposes native reversible XOR file sealing directly via \`enkripsi_berkas()\`:

\`\`\`unul
datang
^^ Translation of Python XOR file cipher to UNUL .choe
takdir.soft passphrase = bisik("Passphrase: ")
enkripsi_berkas("payroll.csv", passphrase, "payroll_vault")
ketik("Encrypted into payroll_vault.choe")
enkripsi_berkas("payroll_vault.choe", passphrase, "payroll_check.csv")
ketik("Decrypted into payroll_check.csv")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (Python XOR -> UNUL .choe).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-90',
    category: 'translation',
    title: '[EN] Translate C fopen/fread Binary Backup to UNUL .imah Base64 Capsule',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      'Convert a C binary backup snippet (fopen/fread/fwrite) into an UNUL program that packs "firmware.bin" as Base64 inside "firmware.imah" and restores "firmware_copy.bin".',
    unulCode: `datang
untuk array.dinamis
^^ Translation of C fopen/fread/fwrite backup to UNUL .imah + Base64
takdir.soft fw_bytes = baca_biner("firmware.bin")
takdir.soft fw_b64 = ke_base64(fw_bytes)
takdir.soft paket = {
    "berkas": "firmware.bin",
    "ukuran": panjang(fw_bytes),
    "payload": fw_b64
}
ekspor(paket, "firmware.imah")
takdir.soft muat = impor("firmware.imah")
takdir.soft pulih = dari_base64(muat.payload)
tulis_biner("firmware_copy.bin", pulih)
ketik("Firmware capsule verified: " + muat.berkas)
pergi`,
    assistantResponse: `Here is the idiomatic UNUL equivalent replacing manual C file handles and buffer allocation with \`baca_biner()\`, \`ke_base64()\`, \`ekspor()\`, \`impor()\`, \`dari_base64()\`, and \`tulis_biner()\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Translation of C fopen/fread/fwrite backup to UNUL .imah + Base64
takdir.soft fw_bytes = baca_biner("firmware.bin")
takdir.soft fw_b64 = ke_base64(fw_bytes)
takdir.soft paket = {
    "berkas": "firmware.bin",
    "ukuran": panjang(fw_bytes),
    "payload": fw_b64
}
ekspor(paket, "firmware.imah")
takdir.soft muat = impor("firmware.imah")
takdir.soft pulih = dari_base64(muat.payload)
tulis_biner("firmware_copy.bin", pulih)
ketik("Firmware capsule verified: " + muat.berkas)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (C binary backup -> UNUL .imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-91',
    category: 'translation',
    title: '[EN] Translate Python SQLite/JSON User Search to UNUL cari_imah()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Translate a Python function that searches a user record by email in a JSON database into UNUL using cari_imah() with null/kosong handling.',
    unulCode: `datang
^^ Translating Python JSON lookup into streaming disk lookup cari_imah()
takdir.soft target_email = tanya("Search email: ")
takdir.soft profil = cari_imah("direktori.imah", "email", target_email)
jika profil != kosong maka
    ketik("Found user: " + profil.nama)
lain maka
    ketik("No matching record in direktori.imah.")
putus
pergi`,
    assistantResponse: `In UNUL, \`cari_imah(file, field, value)\` queries records directly on disk and returns \`kosong\` when no record matches:

\`\`\`unul
datang
^^ Translating Python JSON lookup into streaming disk lookup cari_imah()
takdir.soft target_email = tanya("Search email: ")
takdir.soft profil = cari_imah("direktori.imah", "email", target_email)
jika profil != kosong maka
    ketik("Found user: " + profil.nama)
lain maka
    ketik("No matching record in direktori.imah.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (Python JSON lookup -> cari_imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-92',
    category: 'translation',
    title: '[EN] Translate Node.js/Python .env Vault Config to UNUL butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Translate a Node.js dotenv snippet (`require("dotenv").config(); const key = process.env.KUNCI_ARSIP;`) into UNUL using butuh .anu and tarik_rahasia().',
    unulCode: `datang
butuh .anu
^^ Translating Node.js dotenv/process.env to UNUL .anu vault
takdir.soft kunci_arsip = tarik_rahasia("KUNCI_ARSIP")
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
jika panjang(kunci_arsip) > 0 maka
    ketik("Vault key KUNCI_ARSIP ready for " + nama_sistem)
lain maka
    ketik("Missing KUNCI_ARSIP in .anu vault.")
putus
pergi`,
    assistantResponse: `Replace \`dotenv\` and \`process.env\` with the top-level \`butuh .anu\` pragma and \`tarik_rahasia()\`:

\`\`\`unul
datang
butuh .anu
^^ Translating Node.js dotenv/process.env to UNUL .anu vault
takdir.soft kunci_arsip = tarik_rahasia("KUNCI_ARSIP")
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
jika panjang(kunci_arsip) > 0 maka
    ketik("Vault key KUNCI_ARSIP ready for " + nama_sistem)
lain maka
    ketik("Missing KUNCI_ARSIP in .anu vault.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (Node dotenv -> butuh .anu).',
    createdAt: '2026-11-25',
  },

  // --- 日本語 / Japanese (4 baris: seed-93 .. seed-96) ---
  {
    id: 'seed-93',
    category: 'translation',
    title: '[JA] Python json.dump/load から UNUL の .imah ekspor/impor への変換',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    userPrompt:
      'Python の json.dump と json.load を使って辞書とリストを保存・復元し先頭要素を表示するコードを、UNUL の .imah (ekspor/impor) に変換してください。',
    unulCode: `datang
untuk array.dinamis
^^ Python json.dump/load から UNUL .imah への変換
takdir.soft profil = {
    "nama": "Kenji",
    "keahlian": ["Enki", "Imah", "Choe"]
}
ekspor(profil, "kenji.imah")
takdir.soft hasil = impor("kenji.imah")
^^ Python の [0] は UNUL では [1]
ketik("先頭のスキル: " + hasil.keahlian[1])
pergi`,
    assistantResponse: `Python の \`json.dump\` / \`json.load\` は UNUL の \`ekspor()\` / \`impor()\` に対応します。配列の先頭インデックスが **0ではなく1** になる点に注意してください。

\`\`\`unul
datang
untuk array.dinamis
^^ Python json.dump/load から UNUL .imah への変換
takdir.soft profil = {
    "nama": "Kenji",
    "keahlian": ["Enki", "Imah", "Choe"]
}
ekspor(profil, "kenji.imah")
takdir.soft hasil = impor("kenji.imah")
^^ Python の [0] は UNUL では [1]
ketik("先頭のスキル: " + hasil.keahlian[1])
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（Python json -> .imah変換）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-94',
    category: 'translation',
    title: '[JA] Python python-dotenv から UNUL の butuh .anu 秘密金庫への変換',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Python の load_dotenv() と os.getenv("TOKEN_API") を、UNUL の butuh .anu と tarik_rahasia() に書き換えてください。',
    unulCode: `datang
butuh .anu
^^ python-dotenv から UNUL の butuh .anu への変換
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
takdir.soft token = tarik_rahasia("TOKEN_API")
ketik("稼働システム: " + nama_sistem)
ketik("トークン長: " + panjang(token))
pergi`,
    assistantResponse: `UNUL では \`butuh .anu\` を先頭に宣言するだけで \`.anu\` 金庫が読み込まれ、\`tarik_rahasia()\` で各秘密値を安全に取得できます。

\`\`\`unul
datang
butuh .anu
^^ python-dotenv から UNUL の butuh .anu への変換
takdir.soft nama_sistem = tarik_rahasia("NAMA_SISTEM")
takdir.soft token = tarik_rahasia("TOKEN_API")
ketik("稼働システム: " + nama_sistem)
ketik("トークン長: " + panjang(token))
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（dotenv -> butuh .anu変換）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-95',
    category: 'translation',
    title: '[JA] Python getpass + hashlib 認証から UNUL の bisik() + hash() + cari_imah() への変換',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Python の getpass と hashlib.sha256 によるソルト付きログイン検証を、UNUL の bisik()・hash()・cari_imah() に翻訳してください。',
    unulCode: `datang
butuh .anu
^^ getpass + hashlib から UNUL 認証フローへの変換
takdir.soft garam = tarik_rahasia("GARAM_SANDI")
takdir.soft nama = tanya("ユーザー名: ")
takdir.soft sandi = bisik("パスワード: ")
takdir.soft sidik = hash(sandi + garam)
takdir.soft data_user = cari_imah("penduduk.imah", "username", nama)

jika data_user != kosong maka
    jika data_user.password == sidik maka
        ketik("アクセス許可: " + data_user.username)
    lain maka
        ketik("パスワードが一致しません。")
    putus
lain maka
    ketik("ユーザーが見つかりません。")
putus
pergi`,
    assistantResponse: `\`getpass\` は \`bisik()\`、\`hashlib\` は \`hash()\`、DB検索は \`cari_imah()\` に置き換えられます。

\`\`\`unul
datang
butuh .anu
^^ getpass + hashlib から UNUL 認証フローへの変換
takdir.soft garam = tarik_rahasia("GARAM_SANDI")
takdir.soft nama = tanya("ユーザー名: ")
takdir.soft sandi = bisik("パスワード: ")
takdir.soft sidik = hash(sandi + garam)
takdir.soft data_user = cari_imah("penduduk.imah", "username", nama)

jika data_user != kosong maka
    jika data_user.password == sidik maka
        ketik("アクセス許可: " + data_user.username)
    lain maka
        ketik("パスワードが一致しません。")
    putus
lain maka
    ketik("ユーザーが見つかりません。")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（getpass/hashlib -> bisik/hash/cari_imah）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-96',
    category: 'translation',
    title: '[JA] C 言語の XOR ファイル暗号化から UNUL の .choe enkripsi_berkas() への変換',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'C言語でループ処理してファイルをXOR暗号化・復号する処理を、UNUL の enkripsi_berkas() (.choe) を使った簡潔なコードへ変換してください。',
    unulCode: `datang
^^ C の手動 XOR ループを UNUL 標準の enkripsi_berkas() へ変換
takdir.soft kunci = bisik("暗号化キーを入力: ")
enkripsi_berkas("data_sensor.csv", kunci, "data_sensor_segel")
ketik("data_sensor_segel.choe として暗号化しました。")
enkripsi_berkas("data_sensor_segel.choe", kunci, "data_sensor_pulih.csv")
ketik("data_sensor_pulih.csv として復号しました。")
pergi`,
    assistantResponse: `Enki C には対称 XOR 暗号化関数 \`enkripsi_berkas()\` が組み込まれているため、C のファイルポインタや手動バイトループを書かずに \`.choe\` の暗号化と復号を行えます。

\`\`\`unul
datang
^^ C の手動 XOR ループを UNUL 標準の enkripsi_berkas() へ変換
takdir.soft kunci = bisik("暗号化キーを入力: ")
enkripsi_berkas("data_sensor.csv", kunci, "data_sensor_segel")
ketik("data_sensor_segel.choe として暗号化しました。")
enkripsi_berkas("data_sensor_segel.choe", kunci, "data_sensor_pulih.csv")
ketik("data_sensor_pulih.csv として復号しました。")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（C XOR -> UNUL .choe変換）。',
    createdAt: '2026-11-25',
  },

  // --- Español / Spanish (3 baris: seed-97 .. seed-99) ---
  {
    id: 'seed-97',
    category: 'translation',
    title: '[ES] Traducir Python json + os.path.exists a UNUL cari() + impor() .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-db-staticui.unul',
    userPrompt:
      'Traduce a UNUL un script en Python que comprueba `os.path.exists("ajustes.json")`, carga el archivo JSON si existe o guarda un objeto por defecto si no existe.',
    unulCode: `datang
untuk array.dinamis
^^ Traducción de os.path.exists + json.load/dump a cari() + .imah
takdir.soft idioma = "es"
takdir.soft encontrado = cari("ajustes.imah")

jika panjang(encontrado) > 0 maka
    coba maka
        takdir.soft cfg = impor("ajustes.imah")
        idioma = cfg.idioma
    tabu melanggar e maka
        ketik("No se pudo leer ajustes.imah, usando valor base.")
    pasrah
lain maka
    takdir.soft defecto = {"idioma": idioma}
    ekspor(defecto, "ajustes.imah")
putus
ketik("Idioma activo: " + idioma)
pergi`,
    assistantResponse: `En UNUL, \`os.path.exists\` se traduce con \`cari()\` junto a \`panjang() > 0\`, y la lectura/escritura JSON pasa a \`impor()\` / \`ekspor()\` en formato \`.imah\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Traducción de os.path.exists + json.load/dump a cari() + .imah
takdir.soft idioma = "es"
takdir.soft encontrado = cari("ajustes.imah")

jika panjang(encontrado) > 0 maka
    coba maka
        takdir.soft cfg = impor("ajustes.imah")
        idioma = cfg.idioma
    tabu melanggar e maka
        ketik("No se pudo leer ajustes.imah, usando valor base.")
    pasrah
lain maka
    takdir.soft defecto = {"idioma": idioma}
    ekspor(defecto, "ajustes.imah")
putus
ketik("Idioma activo: " + idioma)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (Python os.path.exists/json -> .imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-98',
    category: 'translation',
    title: '[ES] Traducir Python dotenv + getpass a UNUL butuh .anu y bisik()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Convierte un flujo de Python que usa `load_dotenv()`, `os.getenv("GARAM_SANDI")` y `getpass("Clave: ")` a sintaxis oficial de UNUL.',
    unulCode: `datang
butuh .anu
^^ Traducción de dotenv + getpass a butuh .anu + bisik()
takdir.soft sal = tarik_rahasia("GARAM_SANDI")
takdir.soft nombre_sistema = tarik_rahasia("NAMA_SISTEM")
takdir.soft clave_usuario = bisik("Clave: ")
takdir.soft firma = hash(clave_usuario + sal)
ketik("Firma generada para " + nombre_sistema + ": " + firma)
pergi`,
    assistantResponse: `Usa \`butuh .anu\` junto con \`tarik_rahasia()\` para cargar variables secretas y \`bisik()\` para leer contraseñas ocultas en consola:

\`\`\`unul
datang
butuh .anu
^^ Traducción de dotenv + getpass a butuh .anu + bisik()
takdir.soft sal = tarik_rahasia("GARAM_SANDI")
takdir.soft nombre_sistema = tarik_rahasia("NAMA_SISTEM")
takdir.soft clave_usuario = bisik("Clave: ")
takdir.soft firma = hash(clave_usuario + sal)
ketik("Firma generada para " + nombre_sistema + ": " + firma)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (Python dotenv/getpass -> .anu/bisik).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-99',
    category: 'translation',
    title: '[ES] Traducir Cifrado XOR de Archivos en Python a UNUL .choe enkripsi_berkas()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Traduce a UNUL un script Python que cifra "reporte.csv" con clave XOR y luego lo descifra a "reporte_ok.csv", usando el formato nativo .choe.',
    unulCode: `datang
^^ Traducción de cifrador XOR de archivos a .choe en UNUL
takdir.soft llave = bisik("Clave maestra: ")
enkripsi_berkas("reporte.csv", llave, "reporte_cifrado")
ketik("Generado reporte_cifrado.choe")
enkripsi_berkas("reporte_cifrado.choe", llave, "reporte_ok.csv")
ketik("Verificado reporte_ok.csv")
pergi`,
    assistantResponse: `En UNUL basta con invocar \`enkripsi_berkas()\` dos veces de forma simétrica (primero hacia un nombre sin extensión para producir \`.choe\`, y después hacia el archivo destino restaurado):

\`\`\`unul
datang
^^ Traducción de cifrador XOR de archivos a .choe en UNUL
takdir.soft llave = bisik("Clave maestra: ")
enkripsi_berkas("reporte.csv", llave, "reporte_cifrado")
ketik("Generado reporte_cifrado.choe")
enkripsi_berkas("reporte_cifrado.choe", llave, "reporte_ok.csv")
ketik("Verificado reporte_ok.csv")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (Python XOR -> UNUL .choe).',
    createdAt: '2026-11-25',
  },

  // =========================================================================
  // 03. PERBAIKAN KIAMAT (+12 baris: 3 ID, 3 EN, 3 JA, 3 ES)
  // =========================================================================

  // --- Bahasa Indonesia (3 baris: seed-100 .. seed-102) ---
  {
    id: 'seed-100',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Brankas .anu Terkunci karena Lupa Pragma butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Program UNUL saya gagal dengan galat "Brankas .anu Terkunci!" saat memanggil tarik_rahasia("TOKEN_API"):\n\ndatang\ntakdir.soft tok = tarik_rahasia("TOKEN_API")\nketik(tok)\npergi\n\nBagaimana cara memperbaikinya?',
    unulCode: `datang
butuh .anu
^^ Wajib deklarasikan pragma 'butuh .anu' sebelum mengakses brankas rahasia
takdir.soft tok = tarik_rahasia("TOKEN_API")
ketik("Token berhasil dimuat dari brankas .anu: " + tok)
pergi`,
    assistantResponse: `Enki Engine menolak akses ke berkas \`.anu\` secara default demi prinsip isolasi rahasia. Tambahkan pragma \`butuh .anu\` tepat setelah \`datang\`:

\`\`\`unul
datang
butuh .anu
^^ Wajib deklarasikan pragma 'butuh .anu' sebelum mengakses brankas rahasia
takdir.soft tok = tarik_rahasia("TOKEN_API")
ketik("Token berhasil dimuat dari brankas .anu: " + tok)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (perbaikan pragma butuh .anu).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-101',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Hukum Takdir Dilanggar saat Menimpa Rahasia .anu / takdir.hard',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/rahasia-non-anu.unul',
    userPrompt:
      'Mengapa kode berikut memicu "Hukum Takdir Dilanggar!" saat mencoba mengganti kunci cadangan?\n\ndatang\nbutuh .anu\ntakdir.hard KUNCI_LOKAL = tarik_rahasia("KUNCI_MUTLAK")\nKUNCI_LOKAL = "BARU"\nketik(KUNCI_LOKAL)\npergi',
    unulCode: `datang
butuh .anu
^^ Rahasia .anu dan takdir.hard bersifat abadi; salin ke takdir.soft jika butuh fallback sementara
takdir.hard KUNCI_UTAMA = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft kunci_aktif = KUNCI_UTAMA
jika panjang(kunci_aktif) == 0 maka
    kunci_aktif = "KUNCI_DARURAT_DEV"
putus
ketik("Kunci aktif siap dipakai tanpa melanggar Hukum Takdir.")
pergi`,
    assistantResponse: `Variabel dari brankas \`.anu\` maupun \`takdir.hard\` bersifat mutlak (immutable). Jangan pernah menimpanya; salin ke variabel \`takdir.soft\` jika perlu nilai fallback:

\`\`\`unul
datang
butuh .anu
^^ Rahasia .anu dan takdir.hard bersifat abadi; salin ke takdir.soft jika butuh fallback sementara
takdir.hard KUNCI_UTAMA = tarik_rahasia("KUNCI_MUTLAK")
takdir.soft kunci_aktif = KUNCI_UTAMA
jika panjang(kunci_aktif) == 0 maka
    kunci_aktif = "KUNCI_DARURAT_DEV"
putus
ketik("Kunci aktif siap dipakai tanpa melanggar Hukum Takdir.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (perbaikan Hukum Takdir Dilanggar pada kunci .anu).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-102',
    category: 'debugging',
    title: 'Perbaikan Kiamat: impor() .imah Tanpa Perisai Tabu & Bug Indeks 0',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    userPrompt:
      'Kode berikut sering Kiamat saat berkas data.imah hilang dan selalu salah mengambil elemen pertama dengan indeks [0]:\n\ndatang\ntakdir.soft d = impor("data.imah")\nketik(d.items[0])\npergi\n\nPerbaiki agar aman di Enki.',
    unulCode: `datang
untuk array.dinamis
^^ Tambahkan pragma array dinamis, perisai coba/tabu/pasrah, dan ubah [0] ke [1]
takdir.soft cek = cari("data.imah")
jika panjang(cek) > 0 maka
    coba maka
        takdir.soft d = impor("data.imah")
        ^^ Array UNUL selalu 1-indexed
        ketik("Elemen pertama: " + d.items[1])
    tabu melanggar e maka
        ketik("Gagal memuat data.imah; berkas rusak atau tidak terbaca.")
    pasrah
lain maka
    ketik("Berkas data.imah belum ada di direktori kerja.")
putus
pergi`,
    assistantResponse: `Ada tiga perbaikan utama: (1) aktifkan \`untuk array.dinamis\`, (2) lindungi \`impor("data.imah")\` dengan \`cari()\` dan blok \`coba ... tabu ... pasrah\`, serta (3) ganti \`d.items[0]\` menjadi \`d.items[1]\` karena array UNUL berbasis 1:

\`\`\`unul
datang
untuk array.dinamis
^^ Tambahkan pragma array dinamis, perisai coba/tabu/pasrah, dan ubah [0] ke [1]
takdir.soft cek = cari("data.imah")
jika panjang(cek) > 0 maka
    coba maka
        takdir.soft d = impor("data.imah")
        ^^ Array UNUL selalu 1-indexed
        ketik("Elemen pertama: " + d.items[1])
    tabu melanggar e maka
        ketik("Gagal memuat data.imah; berkas rusak atau tidak terbaca.")
    pasrah
lain maka
    ketik("Berkas data.imah belum ada di direktori kerja.")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (perbaikan impor .imah + 1-indexed).',
    createdAt: '2026-11-25',
  },

  // --- English (3 baris: seed-103 .. seed-105) ---
  {
    id: 'seed-103',
    category: 'debugging',
    title: '[EN] Fix Locked .anu Vault Error (Missing butuh .anu Pragma)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'My UNUL encryption script crashes with "Brankas .anu Terkunci!" when calling tarik_rahasia("KUNCI_ARSIP"). Here is the failing code:\n\ndatang\ntakdir.soft key = tarik_rahasia("KUNCI_ARSIP")\nenkripsi_berkas("dump.imah", key, "dump_sealed")\npergi\n\nHow do I fix it?',
    unulCode: `datang
butuh .anu
^^ Pragma 'butuh .anu' unlocks read-only access to the .anu secret vault
takdir.soft key = tarik_rahasia("KUNCI_ARSIP")
enkripsi_berkas("dump.imah", key, "dump_sealed")
ketik("Sealed dump_sealed.choe using .anu vault key.")
pergi`,
    assistantResponse: `Enki keeps the \`.anu\` vault locked unless explicitly opted in at the top of the script. Add \`butuh .anu\` right beneath \`datang\`:

\`\`\`unul
datang
butuh .anu
^^ Pragma 'butuh .anu' unlocks read-only access to the .anu secret vault
takdir.soft key = tarik_rahasia("KUNCI_ARSIP")
enkripsi_berkas("dump.imah", key, "dump_sealed")
ketik("Sealed dump_sealed.choe using .anu vault key.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (fixed missing butuh .anu pragma).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-104',
    category: 'debugging',
    title: '[EN] Fix Immutability Violation When Mutating .anu Secret / takdir.hard',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/rahasia-non-anu.unul',
    userPrompt:
      'Why does Enki throw "Hukum Takdir Dilanggar!" when my script attempts to override a constant salt loaded for hashing?\n\ndatang\ntakdir.hard GARAM = "SALT_2026"\nGARAM = "NEW_SALT"\nketik(hash("abc" + GARAM))\npergi',
    unulCode: `datang
^^ Keep immutable constants untouched; use takdir.soft for rotatable runtime salt
takdir.hard GARAM_DEFAULT = "SALT_2026"
takdir.soft garam_aktif = GARAM_DEFAULT
garam_aktif = "ROTATED_SALT_2026"
ketik("Salted hash: " + hash("abc" + garam_aktif))
pergi`,
    assistantResponse: `\`takdir.hard\` (and all \`.anu\` vault bindings) are strictly immutable in Enki C. Preserve the constant with \`takdir.hard\` and assign any mutable runtime override to a \`takdir.soft\` variable:

\`\`\`unul
datang
^^ Keep immutable constants untouched; use takdir.soft for rotatable runtime salt
takdir.hard GARAM_DEFAULT = "SALT_2026"
takdir.soft garam_aktif = GARAM_DEFAULT
garam_aktif = "ROTATED_SALT_2026"
ketik("Salted hash: " + hash("abc" + garam_aktif))
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (fixed takdir.hard immutability Kiamat).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-105',
    category: 'debugging',
    title: '[EN] Fix Missing untuk array.statis Before Inspecting .imah Keys with ku()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul',
    userPrompt:
      'This UNUL script fails with "Sihir Array Tertidur!" when calling ku() on an imported .imah object:\n\ndatang\nuntuk array.dinamis\ntakdir.soft db = impor("arsip.imah")\ntakdir.soft keys = ku(db)\nketik(keys)\npergi\n\nPlease fix it.',
    unulCode: `datang
untuk array.dinamis
untuk array.statis
^^ ku() requires the static 5 MB arena pragma ('untuk array.statis')
takdir.soft db = impor("arsip.imah")
takdir.soft keys = ku(db)
ketik("Keys in arsip.imah: " + keys)
pergi`,
    assistantResponse: `Even if \`untuk array.dinamis\` is already present for \`.imah\` objects, calling \`ku()\` explicitly requires \`untuk array.statis\` to activate Enki's 5 MB static arena:

\`\`\`unul
datang
untuk array.dinamis
untuk array.statis
^^ ku() requires the static 5 MB arena pragma ('untuk array.statis')
takdir.soft db = impor("arsip.imah")
takdir.soft keys = ku(db)
ketik("Keys in arsip.imah: " + keys)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed Enki verification (added untuk array.statis for ku()).',
    createdAt: '2026-11-25',
  },

  // --- 日本語 / Japanese (3 baris: seed-106 .. seed-108) ---
  {
    id: 'seed-106',
    category: 'debugging',
    title: '[JA] butuh .anu プラグマ欠落による .anu 金庫ロックエラーの修正',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'UNULで tarik_rahasia("KUNCI_MUTLAK") を呼ぶと "Brankas .anu Terkunci!" という Kiamat エラーが発生します。修正コードを示してください。',
    unulCode: `datang
butuh .anu
^^ .anu 金庫を使う場合は先頭に butuh .anu が必須
takdir.soft kunci = tarik_rahasia("KUNCI_MUTLAK")
ketik(".anu 金庫から秘密鍵を正常に取得しました。")
pergi`,
    assistantResponse: `\`.anu\` 金庫はデフォルトでロックされているため、\`datang\` の直後に \`butuh .anu\` を宣言する必要があります。

\`\`\`unul
datang
butuh .anu
^^ .anu 金庫を使う場合は先頭に butuh .anu が必須
takdir.soft kunci = tarik_rahasia("KUNCI_MUTLAK")
ketik(".anu 金庫から秘密鍵を正常に取得しました。")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（butuh .anu欠落エラー修正）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-107',
    category: 'debugging',
    title: '[JA] .imah 復元後の0始まり配列参照バグと coba/tabu/pasrah 未保護の修正',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    userPrompt:
      '次のUNULコードはファイル不在時に異常終了し、さらに配列の先頭取得で [0] を使って誤動作します。安全に修正してください。\n\ndatang\ntakdir.soft db = impor("simpan.imah")\nketik(db.daftar[0])\npergi',
    unulCode: `datang
untuk array.dinamis
^^ cari() + coba/tabu/pasrah で保護し、配列参照を 1 始まり [1] へ修正
takdir.soft ada = cari("simpan.imah")
jika panjang(ada) > 0 maka
    coba maka
        takdir.soft db = impor("simpan.imah")
        ketik("先頭アイテム: " + db.daftar[1])
    tabu melanggar err maka
        ketik("simpan.imah の読み込みに失敗しました。")
    pasrah
lain maka
    ketik("simpan.imah が見つかりません。")
putus
pergi`,
    assistantResponse: `\`untuk array.dinamis\` の追加、\`cari()\` と \`coba ... tabu ... pasrah\` による例外保護、そして配列インデックス \`[0]\` → \`[1]\` の3点を修正します。

\`\`\`unul
datang
untuk array.dinamis
^^ cari() + coba/tabu/pasrah で保護し、配列参照を 1 始まり [1] へ修正
takdir.soft ada = cari("simpan.imah")
jika panjang(ada) > 0 maka
    coba maka
        takdir.soft db = impor("simpan.imah")
        ketik("先頭アイテム: " + db.daftar[1])
    tabu melanggar err maka
        ketik("simpan.imah の読み込みに失敗しました。")
    pasrah
lain maka
    ketik("simpan.imah が見つかりません。")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（.imah例外保護＋1始まり配列修正）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-108',
    category: 'debugging',
    title: '[JA] .choe 復号時の拡張子漏れと平文入力 tanya() のセキュリティ修正',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'UNULの暗号化スクリプトで tanya() を使ってパスワードが画面に丸見えになり、復号時に .choe 拡張子を付け忘れてファイルが見つかりません。修正版を書いてください。',
    unulCode: `datang
^^ パスワード入力は bisik() を使用し、復号時は .choe 拡張子を明示
takdir.soft kunci = bisik("秘密鍵を入力: ")
enkripsi_berkas("dokumen.csv", kunci, "dokumen_segel")
^^ 出力先が拡張子なしのため Enki が自動で dokumen_segel.choe を生成
coba maka
    enkripsi_berkas("dokumen_segel.choe", kunci, "dokumen_pulih.csv")
    ketik("ドキュメントを安全に復号しました。")
tabu melanggar ralat maka
    ketik(".choe ファイルの復号に失敗しました。")
pasrah
pergi`,
    assistantResponse: `秘密鍵入力を \`tanya()\` から非表示入力の \`bisik()\` へ変更し、復号元のファイル名に自動付与された \`.choe\` 拡張子（\`dokumen_segel.choe\`）を明示して \`coba/tabu/pasrah\` で保護します。

\`\`\`unul
datang
^^ パスワード入力は bisik() を使用し、復号時は .choe 拡張子を明示
takdir.soft kunci = bisik("秘密鍵を入力: ")
enkripsi_berkas("dokumen.csv", kunci, "dokumen_segel")
^^ 出力先が拡張子なしのため Enki が自動で dokumen_segel.choe を生成
coba maka
    enkripsi_berkas("dokumen_segel.choe", kunci, "dokumen_pulih.csv")
    ketik("ドキュメントを安全に復号しました。")
tabu melanggar ralat maka
    ketik(".choe ファイルの復号に失敗しました。")
pasrah
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Enki検証合格（bisik＋.choe拡張子修正）。',
    createdAt: '2026-11-25',
  },

  // --- Español / Spanish (3 baris: seed-109 .. seed-111) ---
  {
    id: 'seed-109',
    category: 'debugging',
    title: '[ES] Corregir Error de Bóveda .anu Bloqueada por Falta de butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Mi script UNUL falla con "Brankas .anu Terkunci!" al ejecutar `tarik_rahasia("GARAM_SANDI")`. ¿Cómo debo corregirlo?',
    unulCode: `datang
butuh .anu
^^ Declarar butuh .anu habilita el acceso seguro a la bóveda .anu
takdir.soft sal = tarik_rahasia("GARAM_SANDI")
ketik("Sal cargada correctamente desde .anu.")
pergi`,
    assistantResponse: `Enki bloquea la bóveda \`.anu\` por defecto. Añade la directiva \`butuh .anu\` inmediatamente después de \`datang\`:

\`\`\`unul
datang
butuh .anu
^^ Declarar butuh .anu habilita el acceso seguro a la bóveda .anu
takdir.soft sal = tarik_rahasia("GARAM_SANDI")
ketik("Sal cargada correctamente desde .anu.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (corrección de pragma butuh .anu).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-110',
    category: 'debugging',
    title: '[ES] Corregir Violación de Hukum Takdir al Sobrescribir Secreto .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/rahasia-non-anu.unul',
    userPrompt:
      'Al intentar reasignar una constante `takdir.hard` cargada desde `.anu`, Enki lanza "Hukum Takdir Dilanggar!". Muestra la forma correcta de manejar un valor de respaldo editable.',
    unulCode: `datang
butuh .anu
^^ Nunca reasignes takdir.hard; copia a takdir.soft si necesitas sobrescribir
takdir.hard TOKEN_FIJO = tarik_rahasia("TOKEN_API")
takdir.soft token_trabajo = TOKEN_FIJO
jika panjang(token_trabajo) == 0 maka
    token_trabajo = "TOKEN_PRUEBA_LOCAL"
putus
ketik("Token de trabajo listo sin violar Hukum Takdir.")
pergi`,
    assistantResponse: `Las constantes \`takdir.hard\` y las claves de \`.anu\` son estrictamente inmutables. Copia su valor en una variable \`takdir.soft\` cuando necesites aplicar un respaldo mutable:

\`\`\`unul
datang
butuh .anu
^^ Nunca reasignes takdir.hard; copia a takdir.soft si necesitas sobrescribir
takdir.hard TOKEN_FIJO = tarik_rahasia("TOKEN_API")
takdir.soft token_trabajo = TOKEN_FIJO
jika panjang(token_trabajo) == 0 maka
    token_trabajo = "TOKEN_PRUEBA_LOCAL"
putus
ketik("Token de trabajo listo sin violar Hukum Takdir.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (corrección de Hukum Takdir Dilanggar).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-111',
    category: 'debugging',
    title: '[ES] Corregir Kiamat por Falta de untuk array.dinamis al Usar ko() con .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    userPrompt:
      'El siguiente código falla con "Sihir Array Tertidur!" al preparar un lote para exportarlo a .imah:\n\ndatang\ntakdir.soft lote = ko("a", "b", "c")\nekspor(lote, "lote.imah")\npergi\n\nArréglalo correctamente.',
    unulCode: `datang
untuk array.dinamis
^^ Activa memoria dinámica y usa literal de arreglo [...] en lugar de ko() variádico
takdir.soft lote = ["a", "b", "c"]
ekspor(lote, "lote.imah")
takdir.soft copia = impor("lote.imah")
ketik("Lote exportado y restaurado: " + copia)
pergi`,
    assistantResponse: `Hay dos correcciones clave en Enki Engine C: (1) añadir el pragma \`untuk array.dinamis\` en el encabezado para habilitar el asignador dinámico, y (2) declarar el lote con el literal de arreglo \`["a", "b", "c"]\` en lugar de \`ko("a", "b", "c")\`, ya que \`ko(obj)\` inspecciona los valores de un objeto o arreglo existente en vez de construir arreglos a partir de múltiples argumentos:

\`\`\`unul
datang
untuk array.dinamis
^^ Activa memoria dinámica y usa literal de arreglo [...] en lugar de ko() variádico
takdir.soft lote = ["a", "b", "c"]
ekspor(lote, "lote.imah")
takdir.soft copia = impor("lote.imah")
ketik("Lote exportado y restaurado: " + copia)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Verificación Enki superada (pragma untuk array.dinamis + literal de arreglo [...]).',
    createdAt: '2026-11-25',
  },

  // =========================================================================
  // 04. KONSEP & ARSITEKTUR (+9 baris: 2 ID, 2 EN, 2 JA, 3 ES)
  // =========================================================================

  // --- Bahasa Indonesia (2 baris: seed-112 .. seed-113) ---
  {
    id: 'seed-112',
    category: 'qa',
    title: 'Arsitektur Database .imah vs JSON & Pencarian Streaming cari_imah()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Apa perbedaan arsitektur antara impor() penuh pada berkas .imah dengan pencarian cari_imah(), dan kapan masing-masing sebaiknya dipilih di Enki Engine?',
    assistantResponse:
      'Di Enki Engine C, `impor("file.imah")` mencairkan seluruh struktur objek bersarang (termasuk array 1-indexed hingga 5+ tingkat seperti pada `stress_imah.unul`) ke RAM sekaligus—ideal untuk berkas konfigurasi kecil, state aplikasi CLI/TUI, atau snapshot objek utuh yang akan diinspeksi dengan `ku()`. Sebaliknya, `cari_imah("penduduk.imah", "username", nilai)` memindai berkas langsung di tingkat mesin C secara streaming tanpa memuat seluruh database ke RAM dan mengembalikan `kosong` bila tidak ditemukan—sangat tepat untuk autentikasi login, direktori besar, atau perangkat dengan memori terbatas.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Konsep Q&A berbasis implementasi Enki C (.imah & cari_imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-113',
    category: 'qa',
    title: 'Mekanisme Enkripsi Simetris .choe & Proteksi Imutabilitas Brankas .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Bagaimana cara kerja ekstensi otomatis .choe pada enkripsi_berkas() dan mengapa variabel yang dimuat oleh butuh .anu tidak boleh diubah di tengah program?',
    assistantResponse:
      'Pada `enkripsi_berkas(sumber, kunci, target)`, bila parameter `target` tidak mengandung ekstensi (misalnya `"list_rahasia"`), Enki otomatis menambahkan akhiran `.choe` (`list_rahasia.choe`). Karena memakai penyegelan XOR simetris, memanggil ulang `enkripsi_berkas("list_rahasia.choe", kunci, "list_pulih.csv")` dengan kunci identik akan memulihkan isi aslinya. Sementara itu, berkas `.anu` hanya terbuka bila skrip menyertakan pragma `butuh .anu`, dan seluruh rahasia di dalamnya diikat sebagai nilai abadi (`takdir.hard`) untuk mencegah mutasi tidak sengaja atau injeksi kunci (pelanggaran langsung memicu `Hukum Takdir Dilanggar!`).',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Konsep Q&A berbasis tests/c/tes_kripto.unul & tests/rahasia-non-anu.unul.',
    createdAt: '2026-11-25',
  },

  // --- English (2 baris: seed-114 .. seed-115) ---
  {
    id: 'seed-114',
    category: 'qa',
    title: '[EN] How cari_imah() Avoids RAM Bloat Compared to Full impor() in Enki C',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'In UNUL (Enki Engine C), how does cari_imah() differ from impor() regarding memory usage, and how should binary media be stored inside .imah files?',
    assistantResponse:
      '`impor("file.imah")` materializes the entire `.imah` object graph in heap memory, which is ideal for nested application state or config trees. By contrast, `cari_imah("file.imah", "field", value)` delegates record matching directly to the C runtime so large user tables can be queried without loading the entire file into RAM (returning `kosong` if absent). When storing binary assets like PNGs or firmware inside `.imah`, UNUL uses a Base64 transmutation pipeline (`baca_biner()` -> `ke_base64()` -> `ekspor()`, then `impor()` -> `dari_base64()` -> `tulis_biner()`) as demonstrated in `tests/c/ritual_imah_biner.unul`.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Conceptual Q&A grounded in .imah streaming lookup & binary Base64 docs.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-115',
    category: 'qa',
    title: '[EN] Security Architecture of .anu Vault Immutability & Reversible .choe Sealing',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Explain how UNUL secures runtime secrets across .anu vault files, bisik() input, and .choe encrypted archives.',
    assistantResponse:
      'UNUL enforces a three-layer secret discipline: (1) configuration secrets live outside source code in `.anu` (`KEY = VALUE`, comments with `^^`) and remain unreachable unless `butuh .anu` is declared—once loaded, they are immutable like `takdir.hard` so runtime tampering triggers `Hukum Takdir Dilanggar!`; (2) interactive passphrases are read with `bisik()` instead of `tanya()` to suppress terminal echo; and (3) sensitive exports (CSV or `.imah` snapshots) are sealed via `enkripsi_berkas()`, which auto-appends `.choe` when no extension is specified and supports symmetric recovery with the exact same key.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Conceptual Q&A grounded in .anu vault & .choe cryptography rules.',
    createdAt: '2026-11-25',
  },

  // --- 日本語 / Japanese (2 baris: seed-116 .. seed-117) ---
  {
    id: 'seed-116',
    category: 'qa',
    title: '[JA] UNUL の .imah データベース設計と cari_imah() による省メモリ検索の仕組み',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul',
    userPrompt:
      'UNUL の .imah データベースで、impor() と cari_imah() はどのように使い分けるべきですか？またバイナリデータを格納する公式パターンも教えてください。',
    assistantResponse:
      'UNUL（Enki Engine C）では、設定ファイルや多階層のアプリ状態（`stress_imah.unul` のような5階層ネスト構造）を丸ごと扱う場合に `impor()` を使用します（復元後の配列も **1始まり** です）。一方、ユーザー認証など件数の多いレコードから1件だけを検索する場合は、ファイル全体をRAMに展開せずCエンジン側で直接検索して未検出時に `kosong` を返す `cari_imah()` を使うのが最適です。画像などのバイナリを `.imah` に保存したい場合は、`baca_biner()` → `ke_base64()` → `ekspor()` で保存し、`impor()` → `dari_base64()` → `tulis_biner()` で復元します。',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Enki公式仕様に基づく概念解説（.imah / cari_imah / Base64）。',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-117',
    category: 'qa',
    title: '[JA] .anu 秘密金庫の不変性保証と .choe 暗号化ファイルの自動拡張子ルール',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'UNUL の butuh .anu による秘密変数管理と、enkripsi_berkas() が生成する .choe ファイルの仕組みを解説してください。',
    assistantResponse:
      '`.anu` ファイルは `KEY = VALUE` 形式（コメントは `^^`）で API トークンやソルトを管理する秘密金庫です。スクリプト先頭に `butuh .anu` を明示しないとアクセスが拒否され、読み込まれた秘密値は `takdir.hard` と同様に不変保護されるため、書き換えを試みると `Hukum Takdir Dilanggar!` で停止します。また `enkripsi_berkas(元ファイル, 鍵, 出力名)` は出力名に拡張子がない場合自動で `.choe` を付与し、同じ鍵で再実行することで元のファイルへ対称復号できます（鍵入力には画面非表示の `bisik()` を併用します）。',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Enki公式仕様に基づく概念解説（.anu金庫・.choe暗号化）。',
    createdAt: '2026-11-25',
  },

  // --- Español / Spanish (3 baris: seed-118 .. seed-120) ---
  {
    id: 'seed-118',
    category: 'qa',
    title: '[ES] Arquitectura de Cápsulas .imah y Transmutación Binaria con Base64',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    userPrompt:
      '¿Cómo funciona la persistencia de objetos anidados y archivos binarios en las cápsulas .imah de UNUL (Enki Engine)?',
    assistantResponse:
      'Las cápsulas `.imah` permiten congelar en disco estructuras anidadas de varios niveles con `ekspor(objeto, "archivo.imah")` y restaurarlas en RAM con `impor()`, conservando siempre el **índice base 1** en los arreglos y permitiendo inspeccionar claves con `ku()` (requiere `untuk array.statis`). Para guardar archivos binarios como imágenes o firmware dentro de `.imah`, el patrón oficial (`ritual_imah_biner.unul`) convierte primero los bytes con `baca_biner()` y `ke_base64()` antes de `ekspor()`, y luego los reconstruye mediante `impor()`, `dari_base64()` y `tulis_biner()`.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Pregunta conceptual basada en .imah y ritual_imah_biner.unul.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-119',
    category: 'qa',
    title: '[ES] Cómo Funciona el Sellado Reversible .choe con enkripsi_berkas() y bisik()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      '¿Por qué UNUL usa bisik() junto a enkripsi_berkas() y cómo opera la extensión automática .choe al cifrar y descifrar archivos?',
    assistantResponse:
      'En UNUL, `bisik("Prompt")` captura contraseñas sin mostrarlas en pantalla, evitando fugas visuales que ocurrirían con `tanya()`. Al invocar `enkripsi_berkas(origen, clave, destino)`, si `destino` no incluye extensión, el motor Enki añade `.choe` automáticamente (por ejemplo, `"respaldo"` produce `respaldo.choe`). Gracias al cifrado simétrico XOR en flujo, volver a llamar `enkripsi_berkas("respaldo.choe", clave, "respaldo_recuperado.csv")` con la misma clave descifra y recupera el archivo original.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Pregunta conceptual basada en tests/c/tes_kripto.unul.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-120',
    category: 'qa',
    title: '[ES] Reglas de Seguridad de la Bóveda .anu: butuh .anu, takdir.hard y Hukum Takdir',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/rahasia-non-anu.unul',
    userPrompt:
      '¿Qué protecciones aplica el compilador Enki a las variables de la bóveda .anu y qué diferencia hay entre cari_imah() e impor() al autenticar usuarios?',
    assistantResponse:
      'La bóveda `.anu` permanece inaccesible hasta que el programa declara explícitamente `butuh .anu` tras `datang`; si falta la directiva, `tarik_rahasia()` lanza `Brankas .anu Terkunci!`. Una vez cargados, los secretos de `.anu` quedan protegidos como constantes inmutables (`takdir.hard`), por lo que cualquier intento de sobrescribirlos dispara `Hukum Takdir Dilanggar!`. En flujos de autenticación, combinar la sal de `.anu` con `hash()` y `cari_imah()` permite verificar credenciales buscando directamente en disco sin cargar toda la base `.imah` en RAM como haría `impor()`.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Pregunta conceptual basada en .anu vault y cari_imah().',
    createdAt: '2026-11-25',
  },
];
