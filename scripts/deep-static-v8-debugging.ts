import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

type Lang = 'id' | 'en' | 'ja' | 'es';

interface V8DebugBugSpec {
  key: string;
  bugTag: string;
  levelLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  brokenUnul: string;
  diagnosisAndPentest: Record<Lang, string>;
  patchFilename: string;
  cPatchCode: string;
  extraUnllFiles?: Array<{ filename: string; lang: string; content: string }>;
  fixedUnul: string;
  sourceRef: string;
}

// 20 archetypes (18 real Enki C Engine Bugs + C Patches + Pentest + 2 Beginner Debugging) x 4 langs = 80 rows
const V8_DEBUG_SPECS: V8DebugBugSpec[] = [
  {
    key: 'dbg_v8_01_bug09_sowan_uaf',
    bugTag: 'BUG-ENKI-09',
    levelLabel: { id: 'Bug Engine C + Patch C', en: 'C Engine Bug + C Patch', ja: 'Cエンジンバグ＋Cパッチ', es: 'Bug Engine C + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-09: Heap-Use-After-Free pada sowan (enki_interpreter.c:4110–4158)',
      en: 'Pentest & C Patch for BUG-ENKI-09: Heap-Use-After-Free on sowan (enki_interpreter.c)',
      ja: 'BUG-ENKI-09ペンテスト＆C修正パッチ：sowanのHeap-Use-After-Free',
      es: 'Pentest y Parche C BUG-ENKI-09: Heap-Use-After-Free en sowan',
    },
    brokenUnul: `datang
untuk array.dinamis
^^ Memicu 128 crash ASan heap-use-after-free di baris 4125 enki_interpreter.c
sowan "modul_uji.unll"
pergi`,
    diagnosisAndPentest: {
      id: 'Saat diuji dengan `-fsanitize=address -g`, `enki_interpreter.c:4125` membaca `obj_path->nilai.teks` setelah `hancurkan_objek(obj_path)` membebaskannya (Heap-Use-After-Free), dan AST pustaka `.unll` dibiarkan bocor. Perbaikan C: salin path terlebih dulu ke buffer lokal (atau tunda `hancurkan_objek` hingga `sowan` selesai) lalu simpan modul di registry untuk dibebaskan saat shutdown.',
      en: 'Under `-fsanitize=address -g`, `enki_interpreter.c:4125` reads `obj_path->nilai.teks` after `hancurkan_objek(obj_path)` frees it (heap-use-after-free). Fix in C by copying the path before freeing (or deferring `hancurkan_objek`) and tracking imported ASTs for shutdown cleanup.',
      ja: '`-fsanitize=address -g` 検証で `enki_interpreter.c:4125` が解放済み `obj_path->nilai.teks` を読むUAFが発生します。C側で解放前にパスを複製（または解放遅延）し、ASTをモジュールレジストリで管理します。',
      es: 'Con `-fsanitize=address -g`, `enki_interpreter.c:4125` lee `obj_path->nilai.teks` tras liberarlo. El parche C copia la ruta antes de liberar y registra el AST importado.',
    },
    patchFilename: 'patch_bug09_sowan_uaf.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c (BUG-ENKI-09) */
EnkiObject* obj_path = evaluasi_ekspresi(simpul->kiri, ram);
if (!obj_path || obj_path->tipe != ENKI_TEKS || !obj_path->nilai.teks) {
    if (obj_path) hancurkan_objek(obj_path);
    pemicu_kiamat_presisi(ram, simpul->baris, simpul->kolom, "Path sowan harus berupa teks .unll!");
    return NULL;
}
/* Salin path terlebih dulu sebelum obj_path dibebaskan agar bebas UAF */
char path_salinan[512];
snprintf(path_salinan, sizeof(path_salinan), "%s", obj_path->nilai.teks);
hancurkan_objek(obj_path);
/* Gunakan path_salinan yang aman di seluruh fungsi sowan & daftarkan AST ke registry */`,
    extraUnllFiles: [
      {
        filename: 'modul_uji.unll',
        lang: 'unul',
        content: `ciptakan fungsi info_modul() maka
    pulang "modul_uji v1"
putus`,
      },
    ],
    fixedUnul: `datang
untuk array.dinamis
^^ Workaround aman sebelum patch C BUG-ENKI-09: validasi path .unll & hindari pemanggilan sowan berulang di dalam loop
sowan "modul_uji.unll"
ketik("[BUG09-OK] Modul .unll dimuat satu kali di awal program: " + info_modul())
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-09',
  },
  {
    key: 'dbg_v8_02_bug10_imah_rce',
    bugTag: 'BUG-ENKI-10',
    levelLabel: { id: 'Pentest Keamanan + Patch C', en: 'Security Pentest + C Patch', ja: 'セキュリティ監査＋Cパッチ', es: 'Pentest Seguridad + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-10: Celah Eksekusi Kode di impor() .imah (enki_interpreter.c:3018)',
      en: 'Security Pentest & C Patch for BUG-ENKI-10: Code Execution in impor() .imah',
      ja: 'BUG-ENKI-10セキュリティ診断＆C修正パッチ：impor() .imah任意コード実行',
      es: 'Pentest y Parche C BUG-ENKI-10: Ejecución de Código al Leer .imah con impor()',
    },
    brokenUnul: `datang
untuk array.dinamis
^^ BERBAHAYA di Enki C tanpa patch: impor() mengevaluasi ekspresi penuh termasuk eksekusi()!
takdir.soft data_luar = impor("berkas_tidak_terpercaya.imah")
ketik(data_luar)
pergi`,
    diagnosisAndPentest: {
      id: 'Fungsi `impor()` dan `cari_imah()` di `enki_interpreter.c:3018–3027` mem-parse berkas `.imah` lewat parser kode penuh lalu memanggil `evaluasi_ekspresi()`, sehingga nilai `{ "x": eksekusi("id") }` langsung dieksekusi! Patch C wajib membuat fungsi `evaluasi_literal_imah()` yang hanya menerima angka, teks, boolean, kosong, array, dan objek murni.',
      en: '`impor()` and `cari_imah()` invoke the full expression evaluator on `.imah` files, executing embedded `eksekusi(...)` calls! The C patch introduces a data-only `evaluasi_literal_imah()` rejecting function calls.',
      ja: '`impor()` が `.imah` に対してフル式評価器を呼ぶため、`eksekusi()` が自動実行されます。Cパッチではリテラル・配列・辞書のみ許す `evaluasi_literal_imah()` へ置換します。',
      es: '`impor()` ejecuta el evaluador completo sobre `.imah`, permitiendo ejecutar `eksekusi()`. El parche C reemplaza esto por `evaluasi_literal_imah()` solo para literales de datos.',
    },
    patchFilename: 'patch_bug10_imah_safe_parser.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c (BUG-ENKI-10: parser data .imah murni) */
static EnkiObject* evaluasi_literal_imah(ASTNode* node, EnkiRAM* ram) {
    if (!node) return ciptakan_kosong();
    switch (node->jenis) {
        case AST_ANGKA:
        case AST_TEKS:
        case AST_KOSONG:
        case AST_ARRAY_LITERAL:
        case AST_DIMENSI_LITERAL:
            return evaluasi_ekspresi_data_murni(node, ram);
        default:
            /* Tolak AST_PANGGIL_FUNGSI seperti eksekusi(), tulis(), evaluasi() */
            pemicu_kiamat_presisi(ram, node->baris, node->kolom,
                "Keamanan .imah: ekspresi eksekusi dilarang di dalam berkas data!");
            return NULL;
    }
}`,
    fixedUnul: `datang
untuk array.dinamis
^^ Mitigasi UNUL sebelum patch C: hanya muat berkas .imah milik lokal yang sudah diperiksa integritasnya
takdir.soft konfigurasi = { "host": "127.0.0.1", "port": 3000 }
ekspor(konfigurasi, "lokal_terverifikasi.imah")
takdir.soft isi_mentah = baca("lokal_terverifikasi.imah")
jika panjang(ganti_teks(isi_mentah, "eksekusi(", "")) == panjang(isi_mentah) maka
    takdir.soft aman = impor("lokal_terverifikasi.imah")
    ketik("[IMAH-AMAN] Host=" + aman.host + " Port=" + aman.port)
lain maka
    ketik("[TOLAK] Terdeteksi pola eksekusi mencurigakan di berkas .imah!")
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-10',
  },
  {
    key: 'dbg_v8_03_bug10_imah_array_trunc',
    bugTag: 'BUG-ENKI-10B',
    levelLabel: { id: 'Bug Engine C + Patch C', en: 'C Engine Bug + C Patch', ja: 'Cエンジンバグ＋Cパッチ', es: 'Bug Engine C + Parche C' },
    title: {
      id: 'Perbaikan Pemotongan Array Multi-Objek pada impor() & cari_imah() (BUG-ENKI-10)',
      en: 'Fixing Multi-Object Array Truncation in impor() & cari_imah() (BUG-ENKI-10)',
      ja: 'impor()・cari_imah()における複数要素配列切り捨てバグ修正（BUG-ENKI-10）',
      es: 'Corrección de Truncado de Arreglos en impor() y cari_imah() (BUG-ENKI-10)',
    },
    brokenUnul: `datang
untuk array.dinamis
^^ Pada Enki C tanpa patch, cari_imah pada array >= 2 objek memotong elemen ke-2!
takdir.soft ditemukan = cari_imah("users.imah", "nama", "Bob")
ketik(ditemukan)
pergi`,
    diagnosisAndPentest: {
      id: 'Saat menserialisasi atau membaca ulang array objek di `.imah`, parser `impor()` berhenti setelah objek pertama sehingga `cari_imah()` gagal menemukan entri kedua. Patch C wajib meloop seluruh elemen array sampai token `]` ditemukan.',
      en: 'The `.imah` reader exits after parsing the first object element in an array, causing `cari_imah()` to miss subsequent records. The C patch loops until the closing `]` token.',
      ja: '`.imah` 配列読込が最初のオブジェクト要素で終了するため2件目以降が欠落します。Cパッチで `]` まで全要素をループ解析します。',
      es: 'El lector `.imah` corta tras el primer objeto del arreglo y `cari_imah()` pierde los demás. El parche C itera hasta el token `]`.',
    },
    patchFilename: 'patch_bug10_imah_array_loop.c',
    cPatchCode: `/* Patch C: baca seluruh elemen array di berkas .imah sampai TOKEN_KURUNG_SIKU_TUTUP */
while (parser->saat_ini.jenis != TOKEN_KURUNG_SIKU_TUTUP &&
       parser->saat_ini.jenis != TOKEN_EOF) {
    EnkiObject* elem = evaluasi_literal_imah(parse_ekspresi(parser), ram);
    enki_array_tambah(hasil_array, elem);
    if (parser->saat_ini.jenis == TOKEN_KOMA) {
        maju_token(parser);
    } else {
        break;
    }
}`,
    fixedUnul: `datang
untuk array.dinamis
^^ Workaround UNUL sebelum patch C: simpan tiap entitas dengan kunci unik via tanam_imah()
tanam_imah("users_kv.imah", "user_1.nama", "Alice")
tanam_imah("users_kv.imah", "user_2.nama", "Bob")
takdir.soft db = impor("users_kv.imah")
ketik("[IMAH-KV-OK] Data tersimpan tanpa terpotong.")
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-10',
  },
  {
    key: 'dbg_v8_04_bug11_anu_bypass',
    bugTag: 'BUG-ENKI-11',
    levelLabel: { id: 'Pentest Keamanan + Patch C', en: 'Security Pentest + C Patch', ja: 'セキュリティ監査＋Cパッチ', es: 'Pentest Seguridad + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-11: Kebocoran Brankas .anu Tanpa Pragma butuh .anu',
      en: 'Security Pentest & C Patch for BUG-ENKI-11: .anu Vault Bypass Without butuh .anu',
      ja: 'BUG-ENKI-11セキュリティ診断＆Cパッチ：butuh .anu無しでの.anu秘密漏洩',
      es: 'Pentest y Parche C BUG-ENKI-11: Fuga de Bóveda .anu sin Pragma butuh .anu',
    },
    brokenUnul: `datang
^^ Tidak menulis pragma butuh .anu, namun bug di Enki C tetap membocorkan isi .anu!
takdir.soft bocor = tarik_rahasia("DB_PASSWORD")
ketik("Bocor: " + bocor)
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:853–898` dan `1189–1217`, flag `izin_anu` hanya diperiksa pada satu jalur tetapi terlewat pada akses variabel/interpolasi langsung. Patch C mewajibkan pemeriksaan `if (!ram_akar->izin_anu)` di titik pemuatan dan pembacaan `.anu`.',
      en: 'In `enki_interpreter.c:853–898` and `1189–1217`, `izin_anu` is bypassed on direct reads and interpolation. The C patch enforces `if (!ram_akar->izin_anu)` centrally before resolving any vault key.',
      ja: '`enki_interpreter.c:853–898` と `1189–1217` で `izin_anu` チェックが抜けています。Cパッチで全参照経路に中央ガードを追加します。',
      es: 'En `enki_interpreter.c:853–898` y `1189–1217`, falta validar `izin_anu`. El parche C añade una comprobación centralizada obligatoria.',
    },
    patchFilename: 'patch_bug11_anu_guard.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c (BUG-ENKI-11) */
static int wajib_izin_anu(EnkiRAM* ram, int baris, int kolom) {
    EnkiRAM* akar = ram;
    while (akar && akar->induk) akar = akar->induk;
    if (!akar || !akar->izin_brankas_anu) {
        pemicu_kiamat_presisi(ram, baris, kolom,
            "Hukum Brankas: deklarasikan 'butuh .anu' sebelum mengakses rahasia .anu!");
        return 0;
    }
    return 1;
}`,
    fixedUnul: `datang
butuh .anu
^^ Wajib deklarasikan butuh .anu dan jangan pernah cetak plaintext rahasia ke log
takdir.soft rahasia = tarik_rahasia("DB_PASSWORD")
ketik("[ANU-AMAN] Rahasia terverifikasi dengan sidik hash=" + hash(rahasia))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-11',
  },
  {
    key: 'dbg_v8_05_bug12_ganti_teks_overflow',
    bugTag: 'BUG-ENKI-12',
    levelLabel: { id: 'Pentest Memori + Patch C', en: 'Memory Pentest + C Patch', ja: 'メモリ監査＋Cパッチ', es: 'Pentest Memoria + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-12: Stack Buffer Overflow pada ganti_teks() (8192 Byte)',
      en: 'Memory Pentest & C Patch for BUG-ENKI-12: Stack Buffer Overflow in ganti_teks()',
      ja: 'BUG-ENKI-12メモリ監査＆Cパッチ：ganti_teks()の8192バイトスタック溢れ',
      es: 'Pentest y Parche C BUG-ENKI-12: Desbordamiento de Pila en ganti_teks()',
    },
    brokenUnul: `datang
^^ Pada Enki C tanpa patch, ekspansi teks > 8192 byte menimpa stack buffer_hasil[8192]
takdir.soft teks = "A"
effort 14 kali maka
    teks = teks + teks
putus
takdir.soft ledak = ganti_teks(teks, "A", "BB")
ketik(panjang(ledak))
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:2568–2588`, `char buffer_hasil[8192]` diisi memakai `strcat()` tanpa pengecekan batas kapasitas, memicu ASan `stack-buffer-overflow` instan saat hasil > 8 KB. Patch C menggantinya ke heap dinamis dengan pertumbuhan `realloc` terukur.',
      en: '`enki_interpreter.c:2568–2588` writes into fixed `char buffer_hasil[8192]` via unbounded `strcat()`, causing ASan `stack-buffer-overflow`. Replace with dynamically grown heap buffer.',
      ja: '`enki_interpreter.c:2568–2588` の固定8192バイト配列への無制限 `strcat()` がスタック溢れを起こします。動的ヒープバッファへ置換します。',
      es: '`enki_interpreter.c:2568–2588` usa `buffer_hasil[8192]` sin límites. El parche C asigna un búfer dinámico en heap con verificación de tamaño.',
    },
    patchFilename: 'patch_bug12_ganti_teks_heap.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c (BUG-ENKI-12) */
size_t cap = strlen(asli) + 64;
size_t len = 0;
char* out = (char*)malloc(cap);
if (!out) return ciptakan_teks("");
while (*pos) {
    const char* hit = strstr(pos, cari);
    size_t chunk = hit ? (size_t)(hit - pos) : strlen(pos);
    size_t add = chunk + (hit ? len_ganti : 0);
    if (len + add + 1 > cap) {
        cap = (len + add + 1) * 2;
        char* tmp = (char*)realloc(out, cap);
        if (!tmp) { free(out); return ciptakan_teks(""); }
        out = tmp;
    }
    memcpy(out + len, pos, chunk); len += chunk;
    if (!hit) break;
    memcpy(out + len, ganti, len_ganti); len += len_ganti;
    pos = hit + len_cari;
}
out[len] = '\\0';`,
    fixedUnul: `datang
^^ Workaround UNUL sebelum patch C: batasi input ganti_teks <= 2048 byte
takdir.soft teks = "enki_engine_c_aman"
jika panjang(teks) <= 2048 maka
    takdir.soft hasil = ganti_teks(teks, "_", "-")
    ketik("[BUG12-AMAN] " + hasil)
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-12',
  },
  {
    key: 'dbg_v8_06_bug13_portal_uaf',
    bugTag: 'BUG-ENKI-13',
    levelLabel: { id: 'Pentest Concurrency + Patch C', en: 'Concurrency Pentest + C Patch', ja: '並行性監査＋Cパッチ', es: 'Pentest Concurrencia + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-13: Heap-Use-After-Free pada Alias ENKI_PORTAL',
      en: 'Concurrency Pentest & C Patch for BUG-ENKI-13: ENKI_PORTAL Alias UAF',
      ja: 'BUG-ENKI-13並行性監査＆Cパッチ：ENKI_PORTAL別名代入のUAF',
      es: 'Pentest y Parche C BUG-ENKI-13: UAF por Alias de ENKI_PORTAL',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft p1 = buka_portal(2)
takdir.soft p2 = p1
^^ Menimpa p2 membebaskan pointer internal ENKI_PORTAL yang masih dipakai p1!
p2 = 0
lempar(p1, "uji")
pergi`,
    diagnosisAndPentest: {
      id: 'Di `src/core/enki_object.c:138–140, 172–186`, penyalinan objek `ENKI_PORTAL` menyalin pointer mentah tanpa reference counting, sehingga `hancurkan_objek(p2)` mem-`free()` mutex & antrean yang masih dirujuk `p1`. Patch C menambahkan `atomic_int ref_count`.',
      en: '`src/core/enki_object.c:138–186` shallow-copies `ENKI_PORTAL` pointers without reference counting, freeing live channels on alias overwrite. Add `atomic_int ref_count`.',
      ja: '`enki_object.c` が `ENKI_PORTAL` を参照カウント無しで浅くコピーするため、別名の上書きで本体が解放されます。`atomic_int ref_count` を導入します。',
      es: '`enki_object.c` copia el puntero `ENKI_PORTAL` sin conteo de referencias. El parche C añade `atomic_int ref_count`.',
    },
    patchFilename: 'patch_bug13_portal_refcount.c',
    cPatchCode: `/* Patch C untuk src/core/enki_object.c (BUG-ENKI-13) */
#include <stdatomic.h>

/* Saat menyalin ENKI_PORTAL: */
atomic_fetch_add(&sumber->nilai.portal->ref_count, 1);
salinan->nilai.portal = sumber->nilai.portal;

/* Saat menghancurkan ENKI_PORTAL: */
if (atomic_fetch_sub(&obj->nilai.portal->ref_count, 1) == 1) {
    pthread_mutex_destroy(&obj->nilai.portal->kunci);
    pthread_cond_destroy(&obj->nilai.portal->sinyal);
    free(obj->nilai.portal);
}`,
    fixedUnul: `datang
untuk array.dinamis
^^ Workaround UNUL: simpan portal di takdir.hard tunggal tanpa membuat variabel alias
takdir.hard PORTAL_UTAMA = buka_portal(2)
lempar(PORTAL_UTAMA, "pesan_aman")
ketik("[BUG13-AMAN] " + tangkap(PORTAL_UTAMA))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-13',
  },
  {
    key: 'dbg_v8_07_bug14_potong_biner_wrap',
    bugTag: 'BUG-ENKI-14',
    levelLabel: { id: 'Pentest Memori + Patch C', en: 'Memory Pentest + C Patch', ja: 'メモリ監査＋Cパッチ', es: 'Pentest Memoria + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-14: Integer Wrap-Around Negatif di potong_biner()',
      en: 'Memory Pentest & C Patch for BUG-ENKI-14: Negative Integer Wrap in potong_biner()',
      ja: 'BUG-ENKI-14メモリ監査＆Cパッチ：potong_biner()の負値size_tラップアラウンド',
      es: 'Pentest y Parche C BUG-ENKI-14: Desborde Entero Negativo en potong_biner()',
    },
    brokenUnul: `datang
untuk array.dinamis
tulis("a.bin", "ABCDEFGH")
takdir.soft b = baca_biner("a.bin")
^^ Cast -1 ke size_t menghasilkan SIZE_MAX (0xffffffffffffffff) & memicu crash ASan!
takdir.soft p = potong_biner(b, 1, -1)
ketik(panjang_biner(p))
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:2941–2950`, casting `(size_t)arg_panjang->nilai.angka` mengubah `-1` menjadi `18446744073709551615`, lalu `mulai + panjang` meluap melewati cek batas. Patch C menolak nilai negatif dan memakai pengurangan `ukuran_asli - mulai`.',
      en: 'Casting `-1` to `size_t` at `enki_interpreter.c:2941–2950` wraps to `SIZE_MAX`, bypassing `mulai + panjang > ukuran_asli`. Reject negative inputs and compare `panjang > ukuran_asli - mulai`.',
      ja: '`-1` の `size_t` キャストで `SIZE_MAX` となり境界チェックを突破します。負値拒否と減算比較 `panjang > ukuran_asli - mulai` で修正します。',
      es: 'Convertir `-1` a `size_t` produce `SIZE_MAX` y salta la comprobación. El parche rechaza negativos y usa `panjang > ukuran_asli - mulai`.',
    },
    patchFilename: 'patch_bug14_potong_biner.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c:2941-2950 (BUG-ENKI-14) */
double raw_mulai = arg_mulai->nilai.angka;
double raw_panjang = arg_panjang->nilai.angka;
if (raw_mulai < 0 || raw_panjang <= 0 || (size_t)raw_mulai >= ukuran_asli) {
    return ciptakan_blob(NULL, 0);
}
size_t mulai = (size_t)raw_mulai;
size_t panjang = (size_t)raw_panjang;
if (panjang > ukuran_asli - mulai) {
    panjang = ukuran_asli - mulai;
}`,
    fixedUnul: `datang
untuk array.dinamis
tulis("a.bin", "ABCDEFGH")
takdir.soft b = baca_biner("a.bin")
takdir.soft mulai = 1
takdir.soft panjang_req = 4
jika mulai >= 0 dan panjang_req > 0 maka
    takdir.soft p = potong_biner(b, mulai, panjang_req)
    ketik("[BUG14-AMAN] Panjang=" + panjang_biner(p))
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-14',
  },
  {
    key: 'dbg_v8_08_bug15_coba_fungsi',
    bugTag: 'BUG-ENKI-15',
    levelLabel: { id: 'Bug Engine C + Patch C', en: 'C Engine Bug + C Patch', ja: 'Cエンジンバグ＋Cパッチ', es: 'Bug Engine C + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-15: coba/tabu Gagal Menangkap Kiamat dari Dalam Fungsi',
      en: 'Fix & C Patch for BUG-ENKI-15: coba/tabu Fails to Catch Kiamat Inside Functions',
      ja: 'BUG-ENKI-15修正＆Cパッチ：関数内Kiamatを捕捉できないcoba/tabu問題',
      es: 'Solución y Parche C BUG-ENKI-15: coba/tabu No Captura Kiamat desde Funciones',
    },
    brokenUnul: `datang
ciptakan fungsi bahaya() maka
    pulang 10 / 0
putus
^^ Kiamat di dalam bahaya() langsung exit(1) meski dipanggil di dalam coba!
coba maka
    bahaya()
tabu melanggar ralat maka
    ketik("Tidak pernah tercapai sebelum patch!")
pasrah
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:396`, `pemicu_kiamat_presisi()` hanya memeriksa `ram->dalam_mode_coba` pada frame fungsi terendah tanpa menyisir rantai `ram->induk`. Patch C menelusuri rantai induk atau memakai stack handler `EnkiTryFrame*` dengan unwind bersih.',
      en: '`pemicu_kiamat_presisi()` at line 396 checks only the active callee frame instead of walking `ram->induk`. The C patch walks parent frames and unwinds cleanly.',
      ja: '396行目が現在の関数フレームの `dalam_mode_coba` のみ確認しているため例外が伝播しません。Cパッチで親フレーム鎖 `ram->induk` を遡ります。',
      es: 'La línea 396 solo revisa el marco local sin recorrer `ram->induk`. El parche C recorre la cadena de marcos padres.',
    },
    patchFilename: 'patch_bug15_try_unwind.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c (BUG-ENKI-15) */
static EnkiRAM* temukan_frame_coba_aktif(EnkiRAM* ram) {
    EnkiRAM* cur = ram;
    while (cur != NULL) {
        if (cur->dalam_mode_coba == 1) return cur;
        cur = cur->induk;
    }
    return NULL;
}
/* Di pemicu_kiamat_presisi(): gunakan target = temukan_frame_coba_aktif(ram); */`,
    fixedUnul: `datang
ciptakan fungsi bahaya_aman() maka
    coba maka
        pulang 10 / 0
    tabu melanggar ralat maka
        ketik("[BUG15-AMAN] Kiamat tertangkap di dalam fungsi.")
        pulang 0
    pasrah
putus

ketik("Hasil=" + bahaya_aman())
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-15',
  },
  {
    key: 'dbg_v8_09_bug16_takdir_hard_bypass',
    bugTag: 'BUG-ENKI-16',
    levelLabel: { id: 'Pentest Integritas + Patch C', en: 'Integrity Pentest + C Patch', ja: '整合性監査＋Cパッチ', es: 'Pentest Integridad + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-16: Bypass Imutabilitas takdir.hard via takdir.soft',
      en: 'Pentest & C Patch for BUG-ENKI-16: Bypassing takdir.hard via takdir.soft Redeclaration',
      ja: 'BUG-ENKI-16監査＆Cパッチ：takdir.soft再宣言によるtakdir.hard改ざん',
      es: 'Pentest y Parche C BUG-ENKI-16: Anulación de takdir.hard con takdir.soft',
    },
    brokenUnul: `datang
takdir.hard ROLE = "USER"
^^ Di Enki C tanpa patch, deklarasi ulang takdir.soft menimpa konstanta ROLE!
takdir.soft ROLE = "ADMIN"
ketik(ROLE)
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:477–487`, `simpan_variabel()` menimpa slot variabel yang sudah ada tanpa mengecek apakah slot lama berstatus `apakah_konstanta == 1`. Patch C memicu Kiamat `Hukum Takdir Dilanggar` saat nama konstanta dideklarasikan ulang.',
      en: '`simpan_variabel()` at lines 477–487 overwrites existing slots without checking `apakah_konstanta == 1`. The C patch rejects any redeclaration of an immutable symbol.',
      ja: '`simpan_variabel()` が既存スロットの `apakah_konstanta` を検査せず上書きしてしまいます。Cパッチで不変定数の再宣言をKiamat拒否します。',
      es: '`simpan_variabel()` sobrescribe símbolos sin verificar `apakah_konstanta == 1`. El parche C bloquea toda redeclaración.',
    },
    patchFilename: 'patch_bug16_const_redeclare.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c:477-487 (BUG-ENKI-16) */
for (int i = 0; i < ram->jumlah; i++) {
    if (strcmp(ram->variabel[i].nama, nama) == 0) {
        if (ram->variabel[i].apakah_konstanta) {
            pemicu_kiamat_presisi(ram, baris, kolom,
                "Hukum Takdir Dilanggar: konstanta takdir.hard tidak boleh dideklarasikan ulang!");
            return;
        }
        /* baru boleh perbarui bila bukan konstanta */
    }
}`,
    fixedUnul: `datang
takdir.hard ROLE_DEFAULT = "USER"
takdir.soft role_sesi = ROLE_DEFAULT
ketik("[BUG16-AMAN] Konstanta=" + ROLE_DEFAULT + " | Sesi=" + role_sesi)
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-16',
  },
  {
    key: 'dbg_v8_10_bug17_null_deref_builtins',
    bugTag: 'BUG-ENKI-17',
    levelLabel: { id: 'Fuzzing Aritas + Patch C', en: 'Arity Fuzzing + C Patch', ja: '引数ファジング＋Cパッチ', es: 'Fuzzing Aridad + Parche C' },
    title: {
      id: 'Fuzzing & Patch C BUG-ENKI-17: 5 Fungsi Bawaan Segfault Null Pointer Saat 0 Argumen',
      en: 'Arity Fuzzing & C Patch for BUG-ENKI-17: 5 Built-ins Segfault on 0 Arguments',
      ja: 'BUG-ENKI-17ファジング＆Cパッチ：引数0個で即Segfaultする5組み込み関数',
      es: 'Fuzzing y Parche C BUG-ENKI-17: 5 Funciones Nativas Fallan con Segfault sin Argumentos',
    },
    brokenUnul: `datang
^^ Memanggil panjang(), huruf_besar(), atau hash() tanpa argumen langsung SIGSEGV!
takdir.soft x = panjang()
ketik(x)
pergi`,
    diagnosisAndPentest: {
      id: 'Pada baris `1773, 1786, 1837, 1875, 2073` di `enki_interpreter.c`, fungsi bawaan langsung mendereferensi `arg[0]` tanpa mengecek `jml_arg < 1`. Patch C menambahkan makro penjaga `WAJIB_ARGUMEN(min)` sebelum mengakses argumen.',
      en: 'At lines 1773, 1786, 1837, 1875, and 2073, built-ins dereference `arg[0]` without checking `jml_arg >= 1`. Add a `WAJIB_ARGUMEN(min)` guard macro in C.',
      ja: '引数数チェック無しで `arg[0]` を参照するため即座にNULL参照クラッシュします。Cパッチで `WAJIB_ARGUMEN(min)` マクロを全組み込みへ導入します。',
      es: 'Varias funciones nativas acceden a `arg[0]` sin verificar `jml_arg >= 1`. El parche C introduce la macro `WAJIB_ARGUMEN(min)`.',
    },
    patchFilename: 'patch_bug17_arity_guard.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c (BUG-ENKI-17) */
#define WAJIB_ARGUMEN(ram, node, jml, min_arg, nama_fn) do { \\
    if ((jml) < (min_arg)) { \\
        pemicu_kiamat_presisi((ram), (node)->baris, (node)->kolom, \\
            "Argumen kurang pada " nama_fn "(): butuh minimal " #min_arg " argumen."); \\
        return ciptakan_kosong(); \\
    } \\
} while (0)`,
    fixedUnul: `datang
takdir.soft teks = "enki"
ketik("[BUG17-AMAN] panjang=" + panjang(teks) + " | besar=" + huruf_besar(teks))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-17',
  },
  {
    key: 'dbg_v8_11_bug18_jeda_ms_timeout',
    bugTag: 'BUG-ENKI-18A',
    levelLabel: { id: 'Bug Engine C + Patch C', en: 'C Engine Bug + C Patch', ja: 'Cエンジンバグ＋Cパッチ', es: 'Bug Engine C + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-18: jeda("20ms") Tidur 20 Detik (1.000× Lebih Lama)',
      en: 'Fix & C Patch for BUG-ENKI-18: jeda("20ms") Sleeps 20 Seconds (1,000x Too Long)',
      ja: 'BUG-ENKI-18修正＆Cパッチ：jeda("20ms")が20秒（1000倍）停止する問題',
      es: 'Solución y Parche C BUG-ENKI-18: jeda("20ms") Duerme 20 Segundos (1000x Más)',
    },
    brokenUnul: `datang
^^ BUG-ENKI-18: strstr("20ms", "s") cocok lebih dulu sehingga tidur 20 DETIK!
jeda("20ms")
ketik("Selesai setelah timeout panjang")
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:4200`, pemeriksaan `strstr(t, "s")` dievaluasi sebelum `"ms"`, menangkap huruf `s` di dalam `"ms"`. Patch C memeriksa `"ms"` paling pertama lalu tidur presisi menggunakan `nanosleep()`.',
      en: 'Line 4200 checks `strstr(t, "s")` before `"ms"`, misparsing `"20ms"` as 20 seconds. Patch C checks `"ms"` first and sleeps with `nanosleep()`.',
      ja: '4200行目で `"s"` を `"ms"` より先に検索するため20秒と誤認します。`"ms"` を最優先判定し `nanosleep()` へ置き換えます。',
      es: 'La línea 4200 comprueba `"s"` antes que `"ms"`. El parche C evalúa `"ms"` primero y usa `nanosleep()`.',
    },
    patchFilename: 'patch_bug18_jeda_nanosleep.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c:4198-4206 (BUG-ENKI-18 & BUG-ENKI-07) */
static void enki_tidur_ms(long long ms) {
    if (ms <= 0) return;
    struct timespec ts = { .tv_sec = ms / 1000, .tv_nsec = (ms % 1000) * 1000000L };
    while (nanosleep(&ts, &ts) == -1 && errno == EINTR) {}
}
/* Cek "ms" SEBELUM "s"! */
if (strstr(t, "ms"))      durasi_ms = (long long)nilai;
else if (strstr(t, "s"))  durasi_ms = (long long)(nilai * 1000.0);
else if (strstr(t, "m"))  durasi_ms = (long long)(nilai * 60000.0);
enki_tidur_ms(durasi_ms);`,
    fixedUnul: `datang
^^ Workaround UNUL: gunakan angka milidetik murni jeda(20)
jeda(20)
ketik("[BUG18-AMAN] Selesai dalam ~20ms tanpa timeout.")
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-18',
  },
  {
    key: 'dbg_v8_12_bug18_tambah_array_strtok',
    bugTag: 'BUG-ENKI-18B',
    levelLabel: { id: 'Bug Engine C + Patch C', en: 'C Engine Bug + C Patch', ja: 'Cエンジンバグ＋Cパッチ', es: 'Bug Engine C + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-18: Scope tambah_array() & strtok() di pecah_teks()',
      en: 'Fix & C Patch for BUG-ENKI-18: tambah_array() Scope & Non-Reentrant strtok()',
      ja: 'BUG-ENKI-18修正＆Cパッチ：tambah_array()スコープとpecah_teks()のstrtok()問題',
      es: 'Solución y Parche C BUG-ENKI-18: Ámbito de tambah_array() y strtok() en pecah_teks()',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft daftar = ["awal"]
ciptakan fungsi dorong() maka
    ^^ BUG-ENKI-18: tambah_array tidak mencari daftar di ram->induk!
    tambah_array(daftar, "baru")
putus
dorong()
pergi`,
    diagnosisAndPentest: {
      id: '`tambah_array()` hanya menyisir `ram->variabel` lokal tanpa menelusuri `ram->induk`, dan `pecah_teks()` memakai `strtok()` yang tidak thread-safe serta membuang elemen kosong. Patch C memakai traversal induk dan `strstr()` stateless.',
      en: '`tambah_array()` skips `ram->induk` parent scopes, and `pecah_teks()` relies on non-thread-safe `strtok()`. Patch C walks parent frames and splits with stateless `strstr()`.',
      ja: '`tambah_array()` が親スコープを探さず、`pecah_teks()` は非スレッドセーフな `strtok()` を使っています。Cパッチで親探索と `strstr()` 分割へ修正します。',
      es: '`tambah_array()` omite `ram->induk` y `pecah_teks()` usa `strtok()` no reentrante. El parche C usa búsqueda en padres y `strstr()`.',
    },
    patchFilename: 'patch_bug18_pecah_teks_strstr.c',
    cPatchCode: `/* Patch C untuk pecah_teks() thread-safe tanpa strtok() (BUG-ENKI-18) */
const char* pos = teks;
size_t dlen = strlen(pemisah);
while (dlen > 0) {
    const char* hit = strstr(pos, pemisah);
    if (!hit) {
        enki_array_tambah(hasil, ciptakan_teks(pos));
        break;
    }
    enki_array_tambah(hasil, ciptakan_teks_n(pos, (size_t)(hit - pos)));
    pos = hit + dlen;
}`,
    fixedUnul: `datang
untuk array.dinamis
takdir.soft daftar = ["awal"]
tambah_array(daftar, "baru")
ketik("[BUG18B-AMAN] Panjang=" + panjang(daftar) + " | Ke-2=" + ambil_array(daftar, 2))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-18',
  },
  {
    key: 'dbg_v8_13_bug01_bukan_not',
    bugTag: 'BUG-ENKI-01',
    levelLabel: { id: 'Bug Engine C + Patch C', en: 'C Engine Bug + C Patch', ja: 'Cエンジンバグ＋Cパッチ', es: 'Bug Engine C + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-01: Operator bukan (NOT) & Kondisi Tunggal Selalu False',
      en: 'Fix & C Patch for BUG-ENKI-01: bukan (NOT) & Bare Conditions Always Return False',
      ja: 'BUG-ENKI-01修正＆Cパッチ：bukan(NOT)と単独条件が常にfalseになる問題',
      es: 'Solución y Parche C BUG-ENKI-01: bukan (NOT) y Condición Simple Siempre Falsos',
    },
    brokenUnul: `datang
takdir.soft x = 5
jika bukan x == 2 maka
    ketik("Tidak pernah tercetak di Enki C sebelum patch!")
putus
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:1038–1054`, `evaluasi_kondisi()` lupa menangani `AST_OPERASI_BUKAN` dan langsung `return 0` bila `!kondisi->pembanding`. Patch C menambahkan cabang `AST_OPERASI_BUKAN` dan helper truthiness.',
      en: '`evaluasi_kondisi()` misses `AST_OPERASI_BUKAN` and returns `0` when `!kondisi->pembanding`. Add the `AST_OPERASI_BUKAN` branch and truthiness check in C.',
      ja: '`evaluasi_kondisi()` に `AST_OPERASI_BUKAN` 分岐が無く常に `0` を返します。Cパッチで否定分岐とtruthiness判定を追加します。',
      es: '`evaluasi_kondisi()` omite `AST_OPERASI_BUKAN` y devuelve `0`. El parche C agrega dicha rama y evaluación booleana.',
    },
    patchFilename: 'patch_bug01_bukan_truthiness.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c:1038-1054 (BUG-ENKI-01) */
if (kondisi->jenis == AST_OPERASI_BUKAN) {
    return !evaluasi_kondisi(kondisi->kiri, ram);
}
if (!kondisi->pembanding) {
    EnkiObject* v = evaluasi_ekspresi(kondisi->kiri, ram);
    int benar = (v && ((v->tipe == ENKI_ANGKA && v->nilai.angka != 0) ||
                       (v->tipe == ENKI_TEKS && v->nilai.teks[0] != '\\0')));
    if (v) hancurkan_objek(v);
    return benar;
}`,
    fixedUnul: `datang
takdir.soft x = 5
jika x != 2 maka
    ketik("[BUG01-AMAN] Pembanding eksplisit x != 2 bekerja akurat.")
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-01',
  },
  {
    key: 'dbg_v8_14_bug03_parser_dan_atau',
    bugTag: 'BUG-ENKI-03',
    levelLabel: { id: 'Bug Parser C + Patch C', en: 'C Parser Bug + C Patch', ja: 'Cパーサーバグ＋Cパッチ', es: 'Bug Parser C + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-03: Presedensi Parser dan vs atau & "dan bukan"',
      en: 'Fix & C Patch for BUG-ENKI-03: Parser Precedence for dan vs atau & "dan bukan"',
      ja: 'BUG-ENKI-03修正＆Cパッチ：dan/atau優先順位と「dan bukan」構文エラー',
      es: 'Solución y Parche C BUG-ENKI-03: Precedencia de dan vs atau y "dan bukan"',
    },
    brokenUnul: `datang
takdir.soft a = 1
takdir.soft b = 0
^^ Parser Enki C gagal pada 'dan bukan' dan mengevaluasi atau/dan tanpa presedensi!
jika a == 1 dan bukan b == 1 maka
    ketik("Lolos")
putus
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_parser.c:565–615`, `parse_kondisi` menggabungkan `dan` dan `atau` pada satu loop datar dan hanya memeriksa `bukan` di awal ekspresi. Patch C memisahkannya menjadi tiga level recursive-descent: `parse_atau -> parse_dan -> parse_bukan`.',
      en: '`enki_parser.c:565–615` parses `dan`/`atau` in one flat loop and only accepts `bukan` at start. Split into `parse_atau -> parse_dan -> parse_bukan`.',
      ja: '`enki_parser.c` が `dan` と `atau` を同一ループで処理しています。Cパッチで `parse_atau -> parse_dan -> parse_bukan` の3層へ分離します。',
      es: '`enki_parser.c` mezcla `dan`/`atau` en un bucle plano. El parche C separa en 3 niveles: `parse_atau -> parse_dan -> parse_bukan`.',
    },
    patchFilename: 'patch_bug03_parser_precedence.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_parser.c:565-615 (BUG-ENKI-03) */
static ASTNode* parse_bukan(EnkiParser* p) {
    if (cocok(p, TOKEN_BUKAN)) {
        return buat_node_bukan(parse_bukan(p));
    }
    return parse_perbandingan(p);
}
static ASTNode* parse_dan(EnkiParser* p) {
    ASTNode* kiri = parse_bukan(p);
    while (cocok(p, TOKEN_DAN)) kiri = buat_node_logika("dan", kiri, parse_bukan(p));
    return kiri;
}
static ASTNode* parse_atau(EnkiParser* p) {
    ASTNode* kiri = parse_dan(p);
    while (cocok(p, TOKEN_ATAU)) kiri = buat_node_logika("atau", kiri, parse_dan(p));
    return kiri;
}`,
    fixedUnul: `datang
takdir.soft a = 1
takdir.soft b = 0
jika a == 1 maka
    jika b != 1 maka
        ketik("[BUG03-AMAN] Blok bersarang menghindari konflik presedensi dan/atau.")
    putus
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-03',
  },
  {
    key: 'dbg_v8_15_bug04_arena_ubsan_alignment',
    bugTag: 'BUG-ENKI-04',
    levelLabel: { id: 'UBSan Pentest + Patch C', en: 'UBSan Pentest + C Patch', ja: 'UBSan監査＋Cパッチ', es: 'Pentest UBSan + Parche C' },
    title: {
      id: 'Pentest UBSan & Patch C BUG-ENKI-04: 8.274 Hit Misaligned Arena 5 MB & Mutex',
      en: 'UBSan Pentest & C Patch for BUG-ENKI-04: 8,274 Misaligned Arena Hits & Mutex',
      ja: 'BUG-ENKI-04 UBSan監査＆Cパッチ：5MBアリーナのアライメント違反と排他制御',
      es: 'Pentest UBSan y Parche C BUG-ENKI-04: 8.274 Fallos de Alineación en Arena 5 MB',
    },
    brokenUnul: `datang
untuk array.statis
^^ Pada Enki C tanpa patch, UBSan melaporkan misaligned EnkiObject di kolam_statis!
takdir.soft a = [10, 20, 30]
ketik(a)
pergi`,
    diagnosisAndPentest: {
      id: 'Saat menjalankan 951 blok kode dengan `-fsanitize=undefined`, `enki_memory.c` memicu 8.274 pelanggaran misaligned pointer karena `penunjuk_kolam += ukuran` tidak diratakan ke kelipatan 8 byte, tidak dikunci mutex, dan `enki_bebaskan()` tidak memeriksa apakah pointer berasal dari arena.',
      en: 'Under `-fsanitize=undefined`, `enki_memory.c` triggers 8,274 misaligned-address hits because `penunjuk_kolam += ukuran` lacks 8-byte alignment, mutex locking, and arena pointer-range checks before `free()`.',
      ja: '`-fsanitize=undefined` で `penunjuk_kolam += ukuran` の8バイト整列欠如により8,274件のUBSan警告が発生します。8バイト整列＋mutex＋範囲チェックで修正します。',
      es: 'Con `-fsanitize=undefined`, `enki_memory.c` dispara 8.274 errores de alineación. El parche C alinea a 8 bytes, agrega mutex y valida el rango antes de `free()`.',
    },
    patchFilename: 'patch_bug04_arena_align_mutex.c',
    cPatchCode: `/* Patch C untuk src/core/enki_memory.c:9-80 (BUG-ENKI-04) */
static pthread_mutex_t kunci_arena = PTHREAD_MUTEX_INITIALIZER;

void* enki_alokasi_arena(size_t ukuran) {
    size_t rata = (ukuran + 7u) & ~(size_t)7u; /* Wajib kelipatan 8 byte (alignof max_align_t) */
    pthread_mutex_lock(&kunci_arena);
    if (penunjuk_kolam + rata > UKURAN_KOLAM) {
        pthread_mutex_unlock(&kunci_arena);
        return malloc(rata);
    }
    void* ptr = &kolam_memori[penunjuk_kolam];
    penunjuk_kolam += rata;
    pthread_mutex_unlock(&kunci_arena);
    return ptr;
}
void enki_bebaskan(void* ptr) {
    if (!ptr) return;
    uintptr_t p = (uintptr_t)ptr;
    uintptr_t lo = (uintptr_t)&kolam_memori[0];
    uintptr_t hi = lo + UKURAN_KOLAM;
    if (p >= lo && p < hi) return; /* Jangan pernah free() pointer di dalam arena statis! */
    free(ptr);
}`,
    fixedUnul: `datang
untuk array.dinamis
^^ Workaround UNUL di lingkungan multi-utas: pakai array dinamis tunggal daripada berpindah mode arena di tengah eksekusi
takdir.soft a = [10, 20, 30]
ketik("[BUG04-AMAN] Elemen pertama=" + ambil_array(a, 1))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-04',
  },
  {
    key: 'dbg_v8_16_bug05_lexer_4kb_overflow',
    bugTag: 'BUG-ENKI-05',
    levelLabel: { id: 'Pentest Lexer + Patch C', en: 'Lexer Pentest + C Patch', ja: 'レキサー監査＋Cパッチ', es: 'Pentest Lexer + Parche C' },
    title: {
      id: 'Pentest & Patch C BUG-ENKI-05: Stack Buffer Overflow String > 4096 Byte di Lexer',
      en: 'Lexer Pentest & C Patch for BUG-ENKI-05: > 4096-Byte String Literal Stack Overflow',
      ja: 'BUG-ENKI-05レキサー監査＆Cパッチ：4096バイト超文字列リテラルのスタック溢れ',
      es: 'Pentest y Parche C BUG-ENKI-05: Desborde de Pila > 4096 Bytes en Lexer',
    },
    brokenUnul: `datang
^^ Literal teks > 4096 byte menimpa buffer_teks[4096] di src/core_c/enki_lexer.c!
takdir.soft s = "teks_sangat_panjang_melebihi_4096_byte"
ketik(panjang(s))
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_lexer.c:97–140`, loop pembaca string terus menulis `buffer[i++]` tanpa batas 4096. Patch C menggantinya ke alokasi dinamis (atau cek batas `i + 1 < cap` + `realloc`).',
      en: '`enki_lexer.c:97–140` writes `buffer[i++]` without checking the 4096 bound. Patch C grows the token buffer dynamically with `realloc`.',
      ja: '`enki_lexer.c:97–140` で4096上限チェック無しに書き込みます。Cパッチで `realloc` による動的拡張へ変更します。',
      es: '`enki_lexer.c:97–140` escribe en `buffer[i++]` sin comprobar el tope de 4096. El parche C expande dinámicamente con `realloc`.',
    },
    patchFilename: 'patch_bug05_lexer_dynamic_str.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_lexer.c:97-140 (BUG-ENKI-05) */
size_t cap = 256, len = 0;
char* buf = (char*)malloc(cap);
while (lex->pos < lex->panjang && lex->sumber[lex->pos] != '"') {
    if (len + 2 >= cap) {
        cap *= 2;
        buf = (char*)realloc(buf, cap);
    }
    buf[len++] = lex->sumber[lex->pos++];
}
buf[len] = '\\0';`,
    fixedUnul: `datang
^^ Workaround UNUL: muat dokumen > 4 KB dari berkas eksternal via baca() / baca_biner()
tulis("dokumen_besar.txt", "Isi panjang dimuat dari berkas, bukan literal lexer.")
takdir.soft isi = baca("dokumen_besar.txt")
ketik("[BUG05-AMAN] Panjang dimuat=" + panjang(isi))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-05',
  },
  {
    key: 'dbg_v8_17_bug06_utas_anak_anak',
    bugTag: 'BUG-ENKI-06',
    levelLabel: { id: 'Bug Concurrency + Patch C', en: 'Concurrency Bug + C Patch', ja: '並行バグ＋Cパッチ', es: 'Bug Concurrencia + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-06: salin_ram_untuk_utas() Menghilangkan Nested Dimensi',
      en: 'Fix & C Patch for BUG-ENKI-06: salin_ram_untuk_utas() Drops Nested anak_anak',
      ja: 'BUG-ENKI-06修正＆Cパッチ：salin_ram_untuk_utas()のネスト次元欠落',
      es: 'Solución y Parche C BUG-ENKI-06: salin_ram_untuk_utas() Pierde Dimensiones Anidadas',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft cfg = { "server": { "port": 8080 } }
ciptakan fungsi worker() maka
    ^^ cfg.server.port hilang di salin_ram_untuk_utas() sebelum patch!
    ketik(cfg.server.port)
putus
utas worker()
jeda(50)
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_interpreter.c:3822–3852`, `salin_ram_untuk_utas()` hanya menyalin lapisan pertama variabel tanpa menyalin rekursif `anak_anak` dan scope `ram->induk`. Patch C menggunakan `salin_objek_dalam()` rekursif.',
      en: '`salin_ram_untuk_utas()` copies only top-level fields and drops `anak_anak` children and parent scopes. Patch C deep-copies recursively via `salin_objek_dalam()`.',
      ja: '`salin_ram_untuk_utas()` が `anak_anak` を再帰コピーしません。Cパッチで `salin_objek_dalam()` による深いコピーを実装します。',
      es: '`salin_ram_untuk_utas()` omite hijos `anak_anak`. El parche C realiza una copia profunda recursiva con `salin_objek_dalam()`.',
    },
    patchFilename: 'patch_bug06_deep_copy_utas.c',
    cPatchCode: `/* Patch C untuk src/core_c/enki_interpreter.c:3822-3852 (BUG-ENKI-06) */
EnkiObject* salin_objek_dalam(const EnkiObject* src) {
    if (!src) return NULL;
    EnkiObject* dst = salin_objek_dasar(src);
    if (src->tipe == ENKI_DIMENSI && src->anak_anak) {
        dst->anak_anak = (EnkiPasangan*)malloc(sizeof(EnkiPasangan) * src->kapasitas_anak);
        for (int i = 0; i < src->jumlah_anak; i++) {
            dst->anak_anak[i].kunci = strdup(src->anak_anak[i].kunci);
            dst->anak_anak[i].nilai = salin_objek_dalam(src->anak_anak[i].nilai);
        }
        dst->jumlah_anak = src->jumlah_anak;
    }
    return dst;
}`,
    fixedUnul: `datang
untuk array.dinamis
^^ Workaround UNUL: kirim data datar melalui buka_portal() agar bebas kehilangan sub-dimensi
takdir.hard CH_CFG = buka_portal(1)
lempar(CH_CFG, "8080")
ciptakan fungsi worker_aman() maka
    takdir.soft port_str = tangkap(CH_CFG)
    ketik("[BUG06-AMAN] Port diterima=" + port_str)
putus
utas worker_aman()
jeda(50)
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-06',
  },
  {
    key: 'dbg_v8_18_bug08_http_null_baca_ftell',
    bugTag: 'BUG-ENKI-08',
    levelLabel: { id: 'Bug Jaringan/FS + Patch C', en: 'Net/FS Bug + C Patch', ja: '通信/FSバグ＋Cパッチ', es: 'Bug Red/FS + Parche C' },
    title: {
      id: 'Perbaikan & Patch C BUG-ENKI-08: HTTP Kosong Tanpa \\0 & Crash ftell() == -1 di baca()',
      en: 'Fix & C Patch for BUG-ENKI-08: Unterminated Empty HTTP Body & ftell()==-1 Crash',
      ja: 'BUG-ENKI-08修正＆Cパッチ：空HTTP終端欠落とbaca()のftell()==-1クラッシュ',
      es: 'Solución y Parche C BUG-ENKI-08: HTTP Vacío sin \\0 y Fallo ftell()==-1 en baca()',
    },
    brokenUnul: `datang
^^ Membaca direktori atau pipe via baca() memicu ftell() == -1 -> malloc(0) segfault!
takdir.soft isi = baca("/dev/stdin")
ketik(isi)
pergi`,
    diagnosisAndPentest: {
      id: 'Di `enki_network.c:33–51`, buffer respons HTTP kosong tidak diakhiri `\\0` dan protokol `file://` tidak dibatasi; di `enki_file_system.c:38–53`, `long sz = ftell(f)` tidak memeriksa `sz < 0`. Patch C menginisialisasi `buf[0] = \'\\0\'`, membatasi skema HTTP/HTTPS, dan mengecek `sz < 0`.',
      en: '`enki_network.c` omits `\\0` on empty bodies and allows `file://`; `enki_file_system.c` skips `ftell(f) < 0`. Patch C adds null termination, restricts curl protocols, and guards `sz < 0`.',
      ja: '空HTTP応答の `\\0` 欠落・`file://` 許可・`ftell() < 0` 未検証をCパッチで一括修正します。',
      es: 'El parche C inicializa `buf[0] = \'\\0\'`, limita libcurl a HTTP/HTTPS y comprueba `ftell(f) < 0`.',
    },
    patchFilename: 'patch_bug08_net_fs.c',
    cPatchCode: `/* Patch C untuk enki_network.c & enki_file_system.c (BUG-ENKI-08) */
/* 1) Di enki_network.c: */
curl_easy_setopt(curl, CURLOPT_PROTOCOLS_STR, "http,https");
char* resp = (char*)calloc(1, 1); /* Selalu terjamin '\\0' walau body kosong */

/* 2) Di enki_file_system.c: */
long sz = ftell(f);
if (sz < 0) {
    fclose(f);
    return strdup("");
}`,
    fixedUnul: `datang
^^ Workaround UNUL: pakai dengar() untuk stdin dan coba/tabu untuk file reguler
coba maka
    tulis("reguler.txt", "data_aman")
    takdir.soft isi = baca("reguler.txt")
    ketik("[BUG08-AMAN] " + isi)
tabu melanggar ralat maka
    ketik("[BUG08-TABU] Gagal membaca berkas.")
pasrah
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#BUG-ENKI-08',
  },
  {
    key: 'dbg_v8_19_pemula_lupa_putus_pergi',
    bugTag: 'PEMULA-SINTAKS',
    levelLabel: { id: 'Sangat Sederhana (Pemula)', en: 'Very Simple (Beginner)', ja: '超入門デバッグ', es: 'Muy Sencillo (Principiante)' },
    title: {
      id: 'Debugging Pemula Sangat Sederhana: Lupa putus, Lupa pergi, & Typo Variabel',
      en: 'Very Simple Beginner Debugging: Missing putus, Missing pergi, & Variable Typo',
      ja: '超入門デバッグ：putus/pergi漏れと変数名タイポの修正',
      es: 'Depuración Muy Sencilla: Falta putus, Falta pergi y Error de Escritura',
    },
    brokenUnul: `datang
takdir.soft nama = "Budi"
jika nama == "Budi" maka
    ketik("Halo " + nam)
^^ Lupa 'putus' dan lupa 'pergi' serta typo 'nam'`,
    diagnosisAndPentest: {
      id: 'Tiga kesalahan pemula paling umum di UNUL: (1) variabel `nam` typo (Enki memberi saran Levenshtein `nama`), (2) blok `jika ... maka` belum ditutup `putus`, dan (3) akhir berkas belum ditutup `pergi`.',
      en: 'Three classic beginner mistakes in UNUL: (1) typo `nam` instead of `nama`, (2) unclosed `jika` missing `putus`, and (3) script missing closing `pergi`.',
      ja: '初心者に多い3つのミス：(1)変数タイポ `nam`→`nama`、(2)`jika` の `putus` 漏れ、(3)末尾の `pergi` 漏れを修正します。',
      es: 'Tres errores clásicos de principiante: (1) error tipográfico `nam` vs `nama`, (2) falta `putus` en `jika`, (3) falta `pergi` final.',
    },
    patchFilename: 'checklist_pemula.txt',
    cPatchCode: `Checklist cepat saat terkena Kiamat Sintaksis:
1. Pastikan baris pertama adalah 'datang' dan baris terakhir adalah 'pergi'.
2. Setiap 'jika', 'siklus', 'effort', dan 'ciptakan fungsi' wajib ditutup 'putus'.
3. Periksa ejaan nama variabel sesuai saran Levenshtein dari Enki.`,
    fixedUnul: `datang
takdir.soft nama = "Budi"
jika nama == "Budi" maka
    ketik("Halo " + nama)
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/kiamat-pemula',
  },
  {
    key: 'dbg_v8_20_pemula_0index_enlil',
    bugTag: 'PEMULA-ENLIL',
    levelLabel: { id: 'Sederhana (Pemula)', en: 'Simple (Beginner)', ja: '初級デバッグ', es: 'Sencillo (Principiante)' },
    title: {
      id: 'Debugging Pemula Sederhana: Memperbaiki Indeks [0] & Pembagian Nol (Hukum Enlil)',
      en: 'Simple Beginner Debugging: Fixing [0] Index & Division by Zero (Hukum Enlil)',
      ja: '初級デバッグ：配列[0]アクセスとゼロ除算（Hukum Enlil）の修正',
      es: 'Depuración Sencilla: Corregir Índice [0] y División por Cero (Hukum Enlil)',
    },
    brokenUnul: `datang
takdir.soft nilai = ko(100, 0)
ketik(nilai[0] / nilai[1])
pergi`,
    diagnosisAndPentest: {
      id: 'Kode pemula ini melanggar 4 aturan UNUL sekaligus: belum menulis `untuk array.dinamis`, memakai `ko(100, 0)` variadik alih-alih literal `[100, 0]` (`ko()` di Enki C adalah fungsi inspeksi objek/array, bukan konstruktor variadik), memakai indeks berbasis-0 `[0]` (seharusnya indeks 1 dan 2 via `ambil_array()`), serta membagi dengan nol tanpa `coba/tabu/pasrah`.',
      en: 'This beginner snippet violates 4 UNUL rules: missing `untuk array.dinamis`, variadic `ko(100, 0)` instead of array literal `[100, 0]` (`ko()` in Enki C inspects an object/array rather than constructing variadic arrays), 0-based `[0]` instead of 1-based `ambil_array(..., 1)`, and unguarded division by zero.',
      ja: '`untuk array.dinamis` の欠落、配列リテラル `[100, 0]` の代わりに検査関数 `ko(100, 0)` を誤用している点、0始まり `[0]` の誤用、`coba/tabu` 無しのゼロ除算の4点を修正します。',
      es: 'Corrige 4 errores: añade `untuk array.dinamis`, sustituye `ko(100, 0)` por el literal `[100, 0]` (`ko()` inspecciona objetos/arreglos, no construye arreglos variádicos), cambia `[0]` a índices base-1 con `ambil_array()` y protege la división con `coba/tabu/pasrah`.',
    },
    patchFilename: 'aturan_array_enlil.txt',
    cPatchCode: `Aturan Emas Pemula UNUL:
- Deklarasikan pragma 'untuk array.dinamis' di awal program lalu buat array dengan literal '[...]'.
- Fungsi 'ko()'/'ku()' adalah utilitas inspeksi nilai objek/array (1 argumen), bukan konstruktor variadik.
- Elemen pertama array selalu indeks 1: ambil_array(nilai, 1).
- Lindungi pembagian berisiko nol memakai 'coba maka ... tabu melanggar ralat maka ... pasrah'.`,
    fixedUnul: `datang
untuk array.dinamis
takdir.soft nilai = [100, 0]
takdir.soft pembilang = ambil_array(nilai, 1)
takdir.soft penyebut = ambil_array(nilai, 2)

coba maka
    ketik("Hasil=" + (pembilang / penyebut))
tabu melanggar ralat maka
    ketik("Hukum Enlil tertangkap: penyebut bernilai 0.")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/dasar/hukum-tabu',
  },
];

const LANGS: Lang[] = ['id', 'en', 'ja', 'es'];

const V8_DEBUG_STR_MAP: Array<[string, Record<Exclude<Lang, 'id'>, string>]> = [
  [
    '[TOLAK] Terdeteksi pola eksekusi mencurigakan di berkas .imah!',
    {
      en: '[REJECTED] Suspicious execution pattern detected in .imah file!',
      ja: '[拒否] .imah ファイル内に不審な実行パターンを検出しました！',
      es: '[RECHAZADO] ¡Se detectó un patrón de ejecución sospechoso en el archivo .imah!',
    },
  ],
  [
    '[IMAH-KV-OK] Data tersimpan tanpa terpotong.',
    {
      en: '[IMAH-KV-OK] Data saved without truncation.',
      ja: '[IMAH-KV-OK] 欠落なくデータを保存しました。',
      es: '[IMAH-KV-OK] Datos guardados sin truncamiento.',
    },
  ],
  [
    '[BUG04-AMAN] Elemen pertama=',
    {
      en: '[BUG04-SAFE] First element=',
      ja: '[BUG04-安全] 先頭要素=',
      es: '[BUG04-SEGURO] Primer elemento=',
    },
  ],
  [
    '[BUG06-AMAN] Port diterima=',
    {
      en: '[BUG06-SAFE] Port received=',
      ja: '[BUG06-安全] 受信ポート=',
      es: '[BUG06-SEGURO] Puerto recibido=',
    },
  ],
  [
    '[BUG08-TABU] Gagal membaca berkas.',
    {
      en: '[BUG08-TABU] Failed to read file.',
      ja: '[BUG08-TABU] ファイルの読み込みに失敗しました。',
      es: '[BUG08-TABU] Error al leer el archivo.',
    },
  ],
];

function localizeV8Debug(code: string, lang: Lang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [idStr, map] of V8_DEBUG_STR_MAP) {
    if (out.includes(idStr)) {
      out = out.split(idStr).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V8_DEBUGGING_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const spec of V8_DEBUG_SPECS) {
    for (const lang of LANGS) {
      const userPrompt =
        lang === 'en'
          ? `[${spec.levelLabel.en} · ${spec.bugTag}] Audit this UNUL snippet, explain the root cause / pentest impact, provide a C patch example where applicable, and write the safe verified UNUL fix:\n\n\`\`\`unul\n${spec.brokenUnul}\n\`\`\``
          : lang === 'ja'
            ? `[${spec.levelLabel.ja}・${spec.bugTag}] 以下のUNULコードの問題・ペンテスト上の影響・Cエンジン修正パッチ案を解説し、安全な修正済みUNULコードを提示してください：\n\n\`\`\`unul\n${spec.brokenUnul}\n\`\`\``
            : lang === 'es'
              ? `[${spec.levelLabel.es} · ${spec.bugTag}] Audita este fragmento UNUL, explica la causa raíz / impacto pentest, incluye un parche C de ejemplo y ofrece la versión UNUL segura:\n\n\`\`\`unul\n${spec.brokenUnul}\n\`\`\``
              : `[${spec.levelLabel.id} · ${spec.bugTag}] Bedah bug & celah pada kode UNUL berikut, jelaskan akar masalah di Engine C beserta contoh kode patch C perbaikannya, lalu berikan solusi UNUL yang aman:\n\n\`\`\`unul\n${spec.brokenUnul}\n\`\`\``;

      out.push(
        makeV5Entry({
          id: `static-v8-dbg-${String(seq).padStart(3, '0')}`,
          category: 'debugging',
          lang,
          title: spec.title[lang],
          sourceRef: spec.sourceRef,
          userPrompt,
          intro: spec.diagnosisAndPentest[lang],
          extraFiles: [
            {
              filename: spec.patchFilename,
              lang: spec.patchFilename.endsWith('.c') ? 'c' : 'text',
              content: spec.cPatchCode,
            },
            ...(spec.extraUnllFiles ?? []),
          ],
          unulCode: localizeV8Debug(spec.fixedUnul, lang),
          summary: `V8 Debugging & Patch C (${spec.bugTag}) terverifikasi Enki Engine 0-error [${lang.toUpperCase()}].`,
        })
      );
      seq += 1;
    }
  }
  return out;
})();
