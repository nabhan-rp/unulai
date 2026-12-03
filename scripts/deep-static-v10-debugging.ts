import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V10_LANGS, V10_TIER_LABELS, type V10Lang, type V10Tier } from './deep-static-v10-codegen';

interface V10DebugArchetype {
  key: string;
  tier: V10Tier;
  title: Record<V10Lang, string>;
  brokenUnul: string;
  diagnosis: Record<V10Lang, string>;
  fixedUnul: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

// 40 rows exact: 10 archetypes (3 Semi, 3 Complex, 2 Higher, 2 Ultra) x 4 langs (FR, DE, ZH, KO)
// Tiers: 12 Semi, 12 Complex, 8 Higher, 8 Ultra (sum = 40)
// Langs: 10 FR, 10 DE, 10 ZH, 10 KO (sum = 40)
const V10_DEBUG_ARCHETYPES: V10DebugArchetype[] = [
  // --- SEMI-COMPLEX (3 x 4 = 12 rows) ---
  {
    key: 'v10_dbg_s1_missing_dinamis_pragma',
    tier: 'semi',
    title: {
      fr: 'Correction du Kiamat Sihir Array Tertidur (Pragma untuk array.dinamis Oublié)',
      de: 'Behebung von Kiamat Sihir Array Tertidur (Fehlendes Pragma untuk array.dinamis)',
      zh: '修复缺少 untuk array.dinamis 声明触发的 Sihir Array Tertidur Kiamat',
      ko: 'untuk array.dinamis 프라그마 누락으로 발생한 Sihir Array Tertidur Kiamat 수정',
    },
    brokenUnul: `datang
takdir.soft antrean = ["JOB-1", "JOB-2"]
tambah_array(antrean, "JOB-3")
ketik("Total: " + panjang(antrean))
pergi`,
    diagnosis: {
      fr: 'L appel à `ko()` sans déclarer `untuk array.dinamis` en tête de `datang` déclenche un Kiamat *Sihir Array Tertidur*. Ajoutez le pragma avant toute allocation dynamique.',
      de: 'Ohne das Pragma `untuk array.dinamis` nach `datang` blockiert Enki jeden `ko()`-Aufruf mit *Sihir Array Tertidur*. Füge das Pragma direkt am Anfang hinzu.',
      zh: '未在 `datang` 后声明 `untuk array.dinamis` 即调用 `ko()` 会直接触发 *Sihir Array Tertidur* Kiamat，必须在动态数组前补全该 pragma。',
      ko: '`datang` 직후 `untuk array.dinamis`를 선언하지 않고 `ko()`를 호출하면 *Sihir Array Tertidur* 오류가 발생합니다. 프라그마를 추가하세요.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.soft antrean = ["JOB-1", "JOB-2"]
tambah_array(antrean, "JOB-3")
ketik("Total: " + panjang(antrean))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/dbg-semi-pragma',
  },
  {
    key: 'v10_dbg_s2_sowan_unul_extension',
    tier: 'semi',
    title: {
      fr: 'Correction du Kiamat Peringatan Dimensi : sowan sur .unul au Lieu de .unll',
      de: 'Behebung von Peringatan Dimensi: sowan auf .unul statt .unll-Bibliothek',
      zh: '修复 sowan 误导入 .unul 脚本导致的 Peringatan Dimensi 维度错误',
      ko: '.unll 대신 .unul 파일을 sowan으로 불러온 Peringatan Dimensi 오류 수정',
    },
    brokenUnul: `datang
sowan "lib/helper.unul"
ketik(hitung_total(100, 20))
pergi`,
    diagnosis: {
      fr: 'La loi dimensionnelle d Enki interdit `sowan` sur un script `.unul` : seul un module bibliothèque `.unll` est autorisé. Renommez l import vers `"lib/helper.unll"`.',
      de: 'Enkis Dimensionsgesetz erlaubt `sowan` ausschließlich für `.unll`-Bibliotheken, niemals für `.unul`-Einstiegsskripte. Korrigiere den Pfad auf `"lib/helper.unll"`.',
      zh: 'Enki 维度法则严格限定 `sowan` 只能加载 `.unll` 库文件而禁止 `.unul` 入口脚本，需将导入目标更正为 `"lib/helper.unll"`。',
      ko: 'Enki 차원 법칙상 `sowan`은 `.unll` 라이브러리 전용이며 `.unul` 파일은 거부됩니다. 경로를 `"lib/helper.unll"`로 수정하세요.',
    },
    extraFiles: [
      {
        filename: 'lib/helper.unll',
        lang: 'unul',
        content: `^^ lib/helper.unll
ciptakan fungsi hitung_total(a, b) maka
    pulang a + b
putus`,
      },
    ],
    fixedUnul: `datang
sowan "lib/helper.unll"
ketik("Modul lib/helper.unll berhasil dimuat: " + hitung_total(100, 20))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/dbg-semi-sowan',
  },
  {
    key: 'v10_dbg_s3_missing_siklus_keyword',
    tier: 'semi',
    title: {
      fr: 'Correction d une Boucle selama sans Mot-Clé siklus dans une Fonction UNUL',
      de: 'Behebung einer während-Schleife ohne Schlüsselwort siklus in einer UNUL-Funktion',
      zh: '修复函数内部遗漏 siklus 关键字导致 putus 提前闭合作用域的语法错误',
      ko: '함수 내부에서 siklus 키워드 누락으로 putus 블록이 깨지는 문법 오류 수정',
    },
    brokenUnul: `datang
untuk array.dinamis
ciptakan fungsi jumlah_arr(xs) maka
    takdir.soft acc = 0
    takdir.soft i = 1
    selama i <= panjang(xs) maka
        acc = acc + xs[i]
        i = i + 1
    putus
    pulang acc
putus
ketik(jumlah_arr([5, 10, 15]))
pergi`,
    diagnosis: {
      fr: 'En UNUL canonique, la boucle conditionnelle s écrit **`siklus selama <cond> maka ... putus`**. Omettre `siklus` désynchronise la pile de blocs `putus` dans le parseur.',
      de: 'Die kanonische While-Schleife in UNUL lautet **`siklus selama <cond> maka ... putus`**. Fehlt `siklus`, schließt das innere `putus` vorzeitig die Funktion.',
      zh: 'UNUL 标准条件循环语法为 **`siklus selama <条件> maka ... putus`**。漏写 `siklus` 会导致内层 `putus` 提前闭合外层函数块。',
      ko: 'UNUL의 표준 조건 반복문은 **`siklus selama <조건> maka ... putus`**입니다. `siklus`를 생략하면 내부 `putus`가 함수 블록을 조기 종료시킵니다.',
    },
    fixedUnul: `datang
untuk array.dinamis
ciptakan fungsi jumlah_arr(xs) maka
    takdir.soft acc = 0
    takdir.soft i = 1
    siklus selama i <= panjang(xs) maka
        acc = acc + xs[i]
        i = i + 1
    putus
    pulang acc
putus
ketik(jumlah_arr([5, 10, 15]))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/dbg-semi-siklus',
  },

  // --- COMPLEX (3 x 4 = 12 rows) ---
  {
    key: 'v10_dbg_c1_mutating_takdir_hard',
    tier: 'complex',
    title: {
      fr: 'Correction de Violation Hukum Takdir sur Mutation d un Compteur takdir.hard',
      de: 'Behebung einer Hukum-Takdir-Verletzung bei Mutation von takdir.hard',
      zh: '修复尝试修改 takdir.hard 不可变常量导致的 Hukum Takdir 运行时错误',
      ko: 'takdir.hard 불변 상수 재할당으로 발생한 Hukum Takdir 오류 수정',
    },
    brokenUnul: `datang
takdir.hard percobaan = 0
siklus selama percobaan < 3 maka
    percobaan = percobaan + 1
    ketik("Uji #" + percobaan)
putus
pergi`,
    diagnosis: {
      fr: '`takdir.hard` déclare une constante immuable ; modifier `percobaan` dans la boucle viole *Hukum Takdir*. Utilisez `takdir.soft` pour le compteur et `takdir.hard` pour la borne `BATAS`.',
      de: '`takdir.hard` erzeugt eine unveränderliche Konstante; das Hochzählen verletzt *Hukum Takdir*. Nutze `takdir.soft` für Zähler und `takdir.hard` für die Obergrenze.',
      zh: '`takdir.hard` 声明的是只读常量，循环内递增会触发 *Hukum Takdir*。应将上限设为 `takdir.hard BATAS = 3`，计数器改用 `takdir.soft`。',
      ko: '`takdir.hard`는 불변 상수이므로 루프에서 증감하면 *Hukum Takdir* 위반이 발생합니다. 카운터는 `takdir.soft`, 상한선은 `takdir.hard`로 분리하세요.',
    },
    fixedUnul: `datang
takdir.hard BATAS = 3
takdir.soft percobaan = 0
siklus selama percobaan < BATAS maka
    percobaan = percobaan + 1
    ketik("Uji #" + percobaan)
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/dbg-complex-takdir-hard',
  },
  {
    key: 'v10_dbg_c2_missing_butuh_anu',
    tier: 'complex',
    title: {
      fr: 'Correction du Coffre .anu Verrouillé (Pragma butuh .anu Manquant & Chiffrement Non Protégé)',
      de: 'Behebung eines gesperrten .anu-Tresors (Fehlendes Pragma butuh .anu)',
      zh: '修复缺少 butuh .anu 声明及未加 coba/tabu 保护的加密保险库失败',
      ko: 'butuh .anu 프라그마 누락으로 잠긴 .anu 금고 오류 수정',
    },
    brokenUnul: `datang
takdir.hard KUNCI = "VaultKey#2026"
takdir.soft hasil = enkripsi("token_rahasia", KUNCI)
tulis("rahasia.anu", hasil)
ketik("Tersimpan")
pergi`,
    diagnosis: {
      fr: 'Écrire ou manipuler un coffre `.anu` exige le pragma explicite **`butuh .anu`** en tête de fichier, ainsi qu un bloc `coba/tabu/pasrah` autour de l écriture disque.',
      de: 'Der Zugriff auf `.anu`-Tresore erfordert zwingend das Pragma **`butuh .anu`** am Anfang sowie `coba/tabu/pasrah` um den Schreibzugriff.',
      zh: '读写 `.anu` 保险库文件必须在程序开头显式声明 **`butuh .anu`**，并用 `coba/tabu/pasrah` 保护磁盘写入。',
      ko: '`.anu` 금고 접근 시 파일 상단에 **`butuh .anu`** 프라그마를 선언하고 파일 쓰기를 `coba/tabu/pasrah`로 감싸야 합니다.',
    },
    fixedUnul: `datang
butuh .anu
takdir.hard KUNCI = "VaultKey#2026"
coba maka
    takdir.soft hasil = enkripsi("token_rahasia", KUNCI)
    tulis("rahasia.anu", hasil)
    ketik("Brankas .anu berhasil diperbarui.")
tabu melanggar ralat maka
    ketik("Gagal menulis ke brankas .anu.")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/dbg-complex-anu-pragma',
  },
  {
    key: 'v10_dbg_c3_division_enlil_unshielded',
    tier: 'complex',
    title: {
      fr: 'Correction du Kiamat Hukum Enlil (Division par Zéro Non Protégée dans un Calcul de SLA)',
      de: 'Behebung von Hukum Enlil (Ungeschützte Division durch Null in SLA-Berechnung)',
      zh: '修复 SLA 可用率计算中未防护除零触发的 Hukum Enlil Kiamat',
      ko: 'SLA 가용률 계산에서 보호되지 않은 0 나누기(Hukum Enlil) 오류 수정',
    },
    brokenUnul: `datang
ciptakan fungsi hitung_sla(sukses, total) maka
    pulang bulatkan((sukses * 100) / total)
putus
ketik("SLA: " + hitung_sla(0, 0) + "%")
pergi`,
    diagnosis: {
      fr: 'Diviser par `total == 0` déclenche immédiatement le Kiamat *Hukum Enlil*. Ajoutez une clause de garde `jika total <= 0 maka pulang 100 putus` et protégez l appel par `coba/tabu/pasrah`.',
      de: 'Division durch `total == 0` löst sofort *Hukum Enlil* aus. Füge einen Guard `jika total <= 0` sowie eine `coba/tabu/pasrah`-Hülle hinzu.',
      zh: '当 `total == 0` 时直接相除会立即触发 *Hukum Enlil* Kiamat。应先用 `jika total <= 0` 拦截并配合 `coba/tabu/pasrah` 双重防护。',
      ko: '`total == 0`으로 나누면 즉시 *Hukum Enlil* Kiamat이 발생합니다. `jika total <= 0` 가드와 `coba/tabu/pasrah` 보호를 추가하세요.',
    },
    fixedUnul: `datang
ciptakan fungsi hitung_sla(sukses, total) maka
    jika total <= 0 maka pulang 100 putus
    coba maka
        pulang bulatkan((sukses * 100) / total)
    tabu melanggar ralat maka
        pulang 0
    pasrah
putus
ketik("SLA: " + hitung_sla(0, 0) + "% | Aktif: " + hitung_sla(99, 100) + "%")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/dbg-complex-enlil',
  },

  // --- HIGHER COMPLEX (2 x 4 = 8 rows) ---
  {
    key: 'v10_dbg_h1_bug15_coba_outside_callee',
    tier: 'higher',
    title: {
      fr: 'Correction de Kiamat Non Capturé dans une Fonction Appelée (Contournement BUG-ENKI-15)',
      de: 'Behebung nicht abgefangener Funktions-Kiamat (Workaround für BUG-ENKI-15)',
      zh: '修复被调函数内异常逃逸未捕获的问题（规避 BUG-ENKI-15）',
      ko: '호출된 함수 내부 Kiamat 미포착 결함 수정 (BUG-ENKI-15 우회)',
    },
    brokenUnul: `datang
ciptakan fungsi ambil_konfig(url) maka
    pulang ambil(url)
putus

coba maka
    ketik(ambil_konfig("https://offline.local/cfg"))
tabu melanggar ralat maka
    ketik("Fallback lokal")
pasrah
pergi`,
    diagnosis: {
      fr: 'À cause de **BUG-ENKI-15**, `pemicu_kiamat_presisi()` ne remonte pas la chaîne `ram->induk` : un `coba/tabu` placé uniquement chez l appelant laisse le Kiamat tuer le processus. Déplacez `coba/tabu/pasrah` directement à l intérieur de `ambil_konfig()`.',
      de: 'Wegen **BUG-ENKI-15** durchläuft Enki beim Kiamat nicht `ram->induk` zum Aufrufer. Verlege `coba/tabu/pasrah` direkt in den Körper von `ambil_konfig()`, damit der Fallback zuverlässig greift.',
      zh: '由于 Enki C 存在 **BUG-ENKI-15**，异常不会沿 `ram->induk` 向调用方栈帧传播。必须将 `coba/tabu/pasrah` 直接移入 `ambil_konfig()` 函数体内部。',
      ko: '**BUG-ENKI-15**로 인해 Enki C는 예외를 `ram->induk` 호출자로 전파하지 못합니다. `coba/tabu/pasrah`를 `ambil_konfig()` 함수 내부로 이동해야 폴백이 확실히 동작합니다.',
    },
    fixedUnul: `datang
ciptakan fungsi ambil_konfig(url) maka
    coba maka
        pulang ambil(url)
    tabu melanggar ralat maka
        pulang "FALLBACK_KONFIG_LOKAL"
    pasrah
putus

ketik("Konfig: " + ambil_konfig("https://offline.local/cfg"))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-15',
  },
  {
    key: 'v10_dbg_h2_bug10_untrusted_imah_load',
    tier: 'higher',
    title: {
      fr: 'Correction de Faille RCE sur impor() d un Fichier .imah Non Fiable (BUG-ENKI-10)',
      de: 'Behebung einer RCE-Schwachstelle bei ungeprüftem .imah-impor() (BUG-ENKI-10)',
      zh: '修复直接 impor() 外部不可信 .imah 文件导致的命令执行风险（BUG-ENKI-10）',
      ko: '신뢰할 수 없는 외부 .imah 직접 impor() 시 발생하는 RCE 취약점 수정 (BUG-ENKI-10)',
    },
    brokenUnul: `datang
takdir.soft data_luar = impor("upload_pengguna.imah")
ketik("Data dimuat: " + data_luar)
pergi`,
    diagnosis: {
      fr: 'Sous Enki C (**BUG-ENKI-10**), `impor()` évalue directement le texte du fichier `.imah`, permettant l injection de `eksekusi()`. Inspectez d abord le contenu brut via `baca()` et bloquez toute commande dangereuse avec `cocok()`.',
      de: 'In Enki C (**BUG-ENKI-10**) wertet `impor()` den Dateiinhalt direkt aus — ein präpariertes `.imah` kann `eksekusi()` einschleusen. Prüfe zuerst den Rohtext mit `baca()` und `cocok()`.',
      zh: 'Enki C 的 **BUG-ENKI-10** 会直接求值 `.imah` 文本内容，恶意文件可注入 `eksekusi()`。调用 `impor()` 前必须先用 `baca()` 读取源码并通过 `cocok()` 拦截危险原语。',
      ko: 'Enki C의 **BUG-ENKI-10** 때문에 `impor()`는 `.imah` 내용을 직접 실행합니다. 먼저 `baca()`와 `cocok()`으로 `eksekusi` 등 위험 명령을 차단한 뒤에만 로드하세요.',
    },
    fixedUnul: `datang
ciptakan fungsi impor_tersaring(jalur) maka
    jika panjang(cari(jalur)) == 0 maka pulang "KOSONG" putus
    takdir.soft mentah = baca(jalur)
    jika cocok(mentah, "(eksekusi|hapus_berkas|evaluasi|kirim)") == 1 maka
        ketik("[BLOKIR KEAMANAN] Berkas .imah mencurigakan!")
        pulang "DITOLAK"
    putus
    coba maka
        pulang impor(jalur)
    tabu melanggar ralat maka
        pulang "GALAT_MUAT"
    pasrah
putus

ketik("Hasil aman: " + impor_tersaring("upload_pengguna.imah"))
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-10',
  },

  // --- ULTRA COMPLEX (2 x 4 = 8 rows) ---
  {
    key: 'v10_dbg_u1_bug13_17_portal_scope_race',
    tier: 'ultra',
    title: {
      fr: 'Correction Combinée de Course sur Portal Mutable & Collision de Portée (BUG-ENKI-13 + 17)',
      de: 'Kombinierte Behebung von Portal-Handle-Race und Scope-Leak (BUG-ENKI-13 + 17)',
      zh: '联合修复可变 Portal 通道句柄竞态与嵌套函数作用域串扰（BUG-ENKI-13 + 17）',
      ko: '가변 포털 핸들 경합과 중첩 함수 스코프 누수 복합 결함 수정 (BUG-ENKI-13 + 17)',
    },
    brokenUnul: `datang
untuk array.dinamis
takdir.soft bus = buka_portal(4)
ciptakan fungsi pekerja() maka
    takdir.soft i = 1
    siklus selama i <= 2 maka
        ketik(tangkap(bus))
        i = i + 1
    putus
putus
utas pekerja()
takdir.soft i = 1
siklus selama i <= 2 maka
    lempar(bus, "P-" + i)
    i = i + 1
putus
pergi`,
    diagnosis: {
      fr: 'Trois défauts critiques se cumulent : (1) `bus` déclaré en `takdir.soft` est vulnérable à la réassignation concurrente (**BUG-ENKI-13**), (2) le compteur `i` partagé entre `pekerja()` et le flux principal risque une fuite de portée (**BUG-ENKI-17**), et (3) le worker manque d isolation `coba/tabu` (**BUG-ENKI-15**). Verrouillez `PORTAL_BUS` en `takdir.hard`, isolez les noms `idx_w`/`idx_m`, et encapsulez le worker dans `coba/tabu/pasrah`.',
      de: 'Drei kritische Risiken treffen zusammen: (1) veränderbares `takdir.soft bus` (**BUG-ENKI-13**), (2) kollidierender Schleifenzähler `i` zwischen Worker und Hauptthread (**BUG-ENKI-17**) und (3) fehlendes Worker-`coba/tabu` (**BUG-ENKI-15**). Fix: `takdir.hard PORTAL_BUS`, eindeutige Zähler `idx_w`/`idx_m` und lokales `coba/tabu/pasrah`.',
      zh: '此处同时踩中三项引擎隐患：(1) `bus` 使用可变 `takdir.soft` 易受并发覆写（**BUG-ENKI-13**）；(2) 工作线程与主流程共用循环变量名 `i` 易触发作用域污染（**BUG-ENKI-17**）；(3) 线程函数缺少本地 `coba/tabu` 保护（**BUG-ENKI-15**）。修复方案：锁定 `takdir.hard PORTAL_BUS`、区分 `idx_w`/`idx_m` 并加装 `coba/tabu/pasrah`。',
      ko: '세 가지 치명적 결함이 겹쳐 있습니다: (1) 가변 `takdir.soft bus`(**BUG-ENKI-13**), (2) 워커와 메인의 변수명 `i` 충돌(**BUG-ENKI-17**), (3) 워커 내부 `coba/tabu` 부재(**BUG-ENKI-15**). `takdir.hard PORTAL_BUS`, 고유 변수명 `idx_w`/`idx_m`, 내부 `coba/tabu/pasrah`로 수정하세요.',
    },
    fixedUnul: `datang
untuk array.dinamis
takdir.hard PORTAL_BUS = buka_portal(4)

ciptakan fungsi pekerja() maka
    coba maka
        takdir.soft idx_w = 1
        siklus selama idx_w <= 2 maka
            ketik("[TERIMA] " + tangkap(PORTAL_BUS))
            idx_w = idx_w + 1
        putus
    tabu melanggar ralat maka
        ketik("[WORKER-AMAN] Kiamat terisolasi.")
    pasrah
putus

utas pekerja()
takdir.soft idx_m = 1
siklus selama idx_m <= 2 maka
    lempar(PORTAL_BUS, "P-" + idx_m)
    idx_m = idx_m + 1
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-13',
  },
  {
    key: 'v10_dbg_u2_bug01_bukan_and_0index_ring',
    tier: 'ultra',
    title: {
      fr: 'Correction Combinée de Négation bukan (BUG-ENKI-01) et Débordement 0-Indexed sur ku()',
      de: 'Kombinierte Behebung von bukan-Negation (BUG-ENKI-01) und 0-Index-Zugriff auf ku()',
      zh: '联合修复 bukan 逻辑取反缺陷（BUG-ENKI-01）与 ku() 静态数组 0 索引越界',
      ko: 'bukan 부정 결함(BUG-ENKI-01)과 ku() 0-인덱스 접근 오류 복합 수정',
    },
    brokenUnul: `datang
untuk array.statis
takdir.soft slot = [10, 20, 30]
takdir.soft aktif = 0
jika bukan aktif maka
    ketik("Slot awal: " + slot[0])
putus
pergi`,
    diagnosis: {
      fr: 'Deux bugs subtils : (1) Sur Enki C non patché (**BUG-ENKI-01**), `bukan` peut être évalué silencieusement à faux — remplacez par une comparaison explicite `aktif == 0`. (2) `ku()` est **1-indexed** : le premier élément est `slot[1]`, jamais `slot[0]`.',
      de: 'Zwei tiefgreifende Fehler: (1) Auf ungepatchtem Enki C (**BUG-ENKI-01**) scheitert unäres `bukan` still — ersetze es durch explizites `aktif == 0`. (2) `ku()` ist **1-indiziert**, daher `slot[1]` statt `slot[0]`.',
      zh: '包含两个底层缺陷：(1) 未打补丁的 Enki C 受 **BUG-ENKI-01** 影响会导致 `bukan` 静默返回假，应改写为显式比较 `aktif == 0`；(2) `ku()` 静态数组为 **1-indexed**，首元素必须是 `slot[1]`。',
      ko: '두 가지 복합 버그가 있습니다: (1) 미패치 Enki C의 **BUG-ENKI-01**로 `bukan`이 조용히 거짓으로 평가되므로 명시적 `aktif == 0` 비교를 사용해야 하며, (2) `ku()`는 **1-인덱스**이므로 `slot[1]`을 참조해야 합니다.',
    },
    fixedUnul: `datang
untuk array.statis
takdir.soft slot = [10, 20, 30]
takdir.soft aktif = 0
jika aktif == 0 maka
    ketik("Slot awal (1-indexed): " + slot[1])
putus
pergi`,
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-01',
  },
];

const V10_DBG_STR_MAP: Record<string, Record<V10Lang, string>> = {
  'Modul lib/helper.unll berhasil dimuat: ': {
    fr: 'Module lib/helper.unll charge avec succes: ',
    de: 'Modul lib/helper.unll erfolgreich geladen: ',
    zh: '模块 lib/helper.unll 加载成功: ',
    ko: '모듈 lib/helper.unll 로드 완료: ',
  },
  'Uji #': {
    fr: 'Test #',
    de: 'Pruefung #',
    zh: '测试 #',
    ko: '테스트 #',
  },
  'Brankas .anu berhasil diperbarui.': {
    fr: 'Coffre .anu mis a jour avec succes.',
    de: '.anu-Tresor erfolgreich aktualisiert.',
    zh: '.anu 保险库已成功更新。',
    ko: '.anu 금고가 성공적으로 업데이트되었습니다.',
  },
  'Gagal menulis ke brankas .anu.': {
    fr: 'Echec d ecriture dans le coffre .anu.',
    de: 'Schreiben in den .anu-Tresor fehlgeschlagen.',
    zh: '写入 .anu 保险库失败。',
    ko: '.anu 금고 쓰기에 실패했습니다.',
  },
  ' | Aktif: ': {
    fr: ' | Actif: ',
    de: ' | Aktiv: ',
    zh: ' | 活跃: ',
    ko: ' | 활성: ',
  },
  'Konfig: ': {
    fr: 'Config: ',
    de: 'Konfig: ',
    zh: '配置: ',
    ko: '설정: ',
  },
  '[BLOKIR KEAMANAN] Berkas .imah mencurigakan!': {
    fr: '[BLOCAGE SECURITE] Fichier .imah suspect!',
    de: '[SICHERHEITSSPERRE] Verdaechtige .imah-Datei!',
    zh: '[安全拦截] 检测到可疑 .imah 文件！',
    ko: '[보안 차단] 의심스러운 .imah 파일이 감지되었습니다!',
  },
  'Hasil aman: ': {
    fr: 'Resultat securise: ',
    de: 'Sicheres Ergebnis: ',
    zh: '安全结果: ',
    ko: '안전 결과: ',
  },
  '[TERIMA] ': {
    fr: '[RECU] ',
    de: '[EMPFANGEN] ',
    zh: '[已接收] ',
    ko: '[수신] ',
  },
  '[WORKER-AMAN] Kiamat terisolasi.': {
    fr: '[WORKER-SUR] Erreur isolee.',
    de: '[WORKER-SICHER] Fehler isoliert.',
    zh: '[安全线程] 异常已隔离。',
    ko: '[안전 워커] 오류가 격리되었습니다.',
  },
  'Slot awal (1-indexed): ': {
    fr: 'Premier slot (1-indexed): ',
    de: 'Erster Slot (1-indiziert): ',
    zh: '首个槽位 (1-indexed): ',
    ko: '첫 슬롯 (1-인덱스): ',
  },
};

function localizeV10Debug(code: string, lang: V10Lang): string {
  let out = code;
  for (const [src, map] of Object.entries(V10_DBG_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V10_DEBUGGING_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V10_DEBUG_ARCHETYPES) {
    for (const lang of V10_LANGS) {
      const id = `static-v10-dbg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      const tierLabel = V10_TIER_LABELS[arch.tier][lang];
      const promptMap: Record<V10Lang, string> = {
        fr: `Diagnostique le bug de niveau ${tierLabel} dans ce code UNUL, explique sa cause racine dans Enki C et fournis le correctif validé :\n\n\`\`\`unul\n${arch.brokenUnul.trim()}\n\`\`\``,
        de: `Diagnostiziere den ${tierLabel}-Fehler in diesem UNUL-Code, erkläre die Ursache in Enki C und liefere die korrigierte Version:\n\n\`\`\`unul\n${arch.brokenUnul.trim()}\n\`\`\``,
        zh: `请诊断以下${tierLabel} UNUL 代码中的错误，分析其在 Enki C 中的根因并给出通过校验的修复版：\n\n\`\`\`unul\n${arch.brokenUnul.trim()}\n\`\`\``,
        ko: `다음 ${tierLabel} 수준 UNUL 코드의 버그를 진단하고 Enki C 근본 원인과 검증된 수정 코드를 제시해 주세요:\n\n\`\`\`unul\n${arch.brokenUnul.trim()}\n\`\`\``,
      };
      out.push(
        makeV5Entry({
          id,
          category: 'debugging',
          lang,
          title: `[V10 · ${tierLabel}] ${arch.title[lang]}`,
          userPrompt: promptMap[lang],
          intro: arch.diagnosis[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV10Debug(arch.fixedUnul.trim(), lang),
          sourceRef: arch.sourceRef,
          summary: `V10 Multilingual (${tierLabel}) Debugging Enki C [${lang.toUpperCase()}].`,
        })
      );
    }
  }
  return out;
})();
