import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';

export type V10Lang = 'fr' | 'de' | 'zh' | 'ko';
export type V10Tier = 'semi' | 'complex' | 'higher' | 'ultra';

export const V10_TIER_LABELS: Record<V10Tier, Record<V10Lang, string>> = {
  semi: {
    fr: 'Semi-Complexe',
    de: 'Semi-Komplex',
    zh: '半复杂',
    ko: '세미 복잡',
  },
  complex: {
    fr: 'Complexe',
    de: 'Komplex',
    zh: '复杂',
    ko: '복잡',
  },
  higher: {
    fr: 'Complexité Élevée',
    de: 'Hochkomplex',
    zh: '高复杂度',
    ko: '고급 복잡',
  },
  ultra: {
    fr: 'Ultra-Complexe',
    de: 'Ultra-Komplex',
    zh: '极高复杂度',
    ko: '초고급 복잡',
  },
};

export const V10_LANGS: V10Lang[] = ['fr', 'de', 'zh', 'ko'];

interface V10CodeGenArchetype {
  key: string;
  tier: V10Tier;
  title: Record<V10Lang, string>;
  prompt: Record<V10Lang, string>;
  intro: Record<V10Lang, string>;
  sourceRef: string;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

// 20 unique high-complexity archetypes (5 Semi + 5 Complex + 5 Higher + 5 Ultra) x 4 langs (FR, DE, ZH, KO) = 80 rows
const V10_CODEGEN_ARCHETYPES: V10CodeGenArchetype[] = [
  // ============================================================================
  // TIER 1: SEMI-COMPLEX (5 archetypes x 4 langs = 20 rows)
  // ============================================================================
  {
    key: 'v10_cg_s1_log_pipeline_unll',
    tier: 'semi',
    title: {
      fr: 'Pipeline de Normalisation de Logs CSV avec Module .unll et Opérateur |>',
      de: 'CSV-Log-Normalisierungspipeline mit .unll-Bibliothek und |>-Operator',
      zh: '使用 .unll 模块与 |> 管道的 CSV 日志规范化流水线',
      ko: '.unll 모듈과 |> 파이프 연산자를 활용한 CSV 로그 정규화 파이프라인',
    },
    prompt: {
      fr: 'Écris un programme UNUL semi-complexe qui importe une bibliothèque .unll dédiée, nettoie des lignes CSV avec le pipe |> et agrège les codes HTTP 2xx/4xx/5xx sous coba/tabu.',
      de: 'Schreibe ein semi-komplexes UNUL-Programm mit eigener .unll-Bibliothek, das CSV-Logzeilen per |>-Pipe bereinigt und HTTP-Statusklassen unter coba/tabu auswertet.',
      zh: '请编写一个半复杂 UNUL 程序，通过 sowan 加载 .unll 模块，使用 |> 管道清洗 CSV 日志行并在 coba/tabu 保护下统计 HTTP 状态码。',
      ko: '.unll 라이브러리를 sowan으로 불러오고 |> 파이프로 CSV 로그를 정제한 뒤 coba/tabu 보호 아래 HTTP 상태 코드를 집계하는 세미 복잡 UNUL 프로그램을 작성해 주세요.',
    },
    intro: {
      fr: 'Ce pipeline sépare les fonctions pures dans `lib/log_norm.unll` et protège la conversion `ke_angka()` par `coba maka ... tabu melanggar ralat maka ... pasrah`.',
      de: 'Die Pipeline lagert reine Hilfsfunktionen in `lib/log_norm.unll` aus und sichert `ke_angka()` mit `coba/tabu/pasrah` ab.',
      zh: '该流水线将纯函数抽离至 `lib/log_norm.unll`，并通过 `coba/tabu/pasrah` 防止异常数字导致运行时崩溃。',
      ko: '순수 함수를 `lib/log_norm.unll`로 분리하고 `coba/tabu/pasrah`로 숫자 변환 오류를 안전하게 격리합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/semi-log-pipeline',
    extraFiles: [
      {
        filename: 'lib/log_norm.unll',
        lang: 'unul',
        content: `^^ lib/log_norm.unll — Nettoyage et classification de statuts HTTP
ciptakan fungsi kelas_http(kode) maka
    jika kode >= 500 maka
        pulang "5xx"
    lain jika kode >= 400 maka
        pulang "4xx"
    lain maka
        pulang "2xx"
    putus
putus

ciptakan fungsi bersihkan_jalur(teks) maka
    pulang teks |> huruf_kecil() |> ganti_teks(" ", "")
putus`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/log_norm.unll"
^^ Pipeline CSV multi-etapes avec .unll + |> + coba/tabu

takdir.soft baris = ["GET,/API/Users,200", "POST,/API/Auth,401", "GET,/API/Pay,503"]
takdir.soft c2 = 0
takdir.soft c4 = 0
takdir.soft c5 = 0
takdir.soft i = 1

siklus selama i <= panjang(baris) maka
    coba maka
        takdir.soft kol = pecah_teks(baris[i], ",")
        takdir.soft jalur = bersihkan_jalur(kol[2])
        takdir.soft kelas = kelas_http(ke_angka(kol[3]))
        jika kelas == "5xx" maka
            c5 = c5 + 1
        lain jika kelas == "4xx" maka
            c4 = c4 + 1
        lain maka
            c2 = c2 + 1
        putus
        ketik("[" + kelas + "] " + kol[1] + " " + jalur)
    tabu melanggar ralat maka
        ketik("[ABAIKAN] Baris rusak #" + i)
    pasrah
    i = i + 1
putus

ketik("Ringkas -> 2xx:" + c2 + " 4xx:" + c4 + " 5xx:" + c5)
pergi`,
  },
  {
    key: 'v10_cg_s2_inventory_imah_crud',
    tier: 'semi',
    title: {
      fr: 'Gestionnaire d Inventaire CLI Persistant sur .imah avec Seuil d Alerte',
      de: 'Persistenter CLI-Bestandsmanager auf .imah mit Mindestbestandswarnung',
      zh: '基于 .imah 持久化的带低库存告警的 CLI 库存管理器',
      ko: '저재고 경고 기능을 갖춘 .imah 영구 저장 CLI 재고 관리자',
    },
    prompt: {
      fr: 'Crée un gestionnaire de stock UNUL semi-complexe qui exporte les articles dans `stok_gudang.imah`, recharge via `impor()` et signale les articles sous le seuil `takdir.hard`.',
      de: 'Erstelle einen semi-komplexen UNUL-Bestandsmanager mit `ekspor`/`impor` nach `stok_gudang.imah` und Schwellenwertprüfung per `takdir.hard`.',
      zh: '请用 UNUL 编写一个半复杂库存工具，将数据导出至 `stok_gudang.imah`，再用 `impor()` 载入并标记低于 `takdir.hard` 阈值的商品。',
      ko: '`stok_gudang.imah`에 재고를 저장하고 `impor()`로 다시 불러와 `takdir.hard` 임계값 미만 품목을 경고하는 세미 복잡 UNUL CLI를 작성해 주세요.',
    },
    intro: {
      fr: 'Combine `untuk array.dinamis`, constantes `takdir.hard` et persistance `.imah` sécurisée par `cari()` + `coba/tabu`.',
      de: 'Kombiniert `untuk array.dinamis`, unveränderliche `takdir.hard`-Schwellenwerte und `.imah`-Persistenz mit `cari()`.',
      zh: '结合 `untuk array.dinamis`、`takdir.hard` 常量阈值以及带 `cari()` 检查的 `.imah` 持久化流程。',
      ko: '`untuk array.dinamis`, 불변 `takdir.hard` 임계값, `cari()` 기반 `.imah` 영구 저장 패턴을 결합했습니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/semi-inventory-imah',
    unulCode: `datang
untuk array.dinamis
^^ Gestionnaire d inventaire .imah avec controle de seuil

takdir.hard AMBANG_MIN = 10
takdir.hard BERKAS_DB = "stok_gudang.imah"

takdir.soft nama = ["Router-X", "Switch-24", "Kabel-Cat6", "SFP-10G"]
takdir.soft jumlah = [6, 18, 4, 25]
ekspor(jumlah, BERKAS_DB)

ciptakan fungsi cek_restok(daftar_nama, daftar_qty) maka
    takdir.soft i = 1
    takdir.soft peringatan = 0
    siklus selama i <= panjang(daftar_nama) maka
        jika daftar_qty[i] < AMBANG_MIN maka
            ketik("[RESTOK] " + daftar_nama[i] + " sisa=" + daftar_qty[i])
            peringatan = peringatan + 1
        lain maka
            ketik("[AMAN] " + daftar_nama[i] + " sisa=" + daftar_qty[i])
        putus
        i = i + 1
    putus
    pulang peringatan
putus

jika panjang(cari(BERKAS_DB)) > 0 maka
    coba maka
        takdir.soft muatan = impor(BERKAS_DB)
        takdir.soft total_warn = cek_restok(nama, muatan)
        ketik("Total item perlu restok: " + total_warn)
    tabu melanggar ralat maka
        ketik("Gagal memuat database .imah.")
    pasrah
putus
pergi`,
  },
  {
    key: 'v10_cg_s3_tui_metrics_table',
    tier: 'semi',
    title: {
      fr: 'Tableau TUI 80 Colonnes à Largeur Fixe avec Barres de Charge CPU/RAM',
      de: '80-Spalten-TUI-Metriktabelle mit dynamischen CPU/RAM-Auslastungsbalken',
      zh: '固定宽度 80 列终端 TUI 监控表格与 CPU/RAM 负载进度条',
      ko: 'CPU/RAM 부하 막대를 포함한 80컬럼 고정폭 TUI 메트릭 테이블',
    },
    prompt: {
      fr: 'Développe un composant TUI UNUL semi-complexe qui aligne des colonnes à largeur fixe et trace des barres de charge `[######----]` avec `layar_kursor()`.',
      de: 'Entwickle eine semi-komplexe UNUL-TUI-Komponente mit linksbündigem Padding, Lastbalken `[######----]` und `layar_kursor()`.',
      zh: '编写一个半复杂 UNUL TUI 表格组件，实现固定宽度列对齐、负载进度条绘制及 `layar_kursor()` 定位输出。',
      ko: '고정폭 패딩 정렬, `[######----]` 부하 막대, `layar_kursor()` 위치 제어를 갖춘 세미 복잡 UNUL TUI 테이블 컴포넌트를 작성해 주세요.',
    },
    intro: {
      fr: 'Utilise deux fonctions réutilisables `pad_kanan()` et `batang_beban()` avec coordonnées 1-based sur `layar_kursor(1, y)`.',
      de: 'Nutzt zwei wiederverwendbare Helfer `pad_kanan()` und `batang_beban()` mit 1-basierten Koordinaten in `layar_kursor(1, y)`.',
      zh: '通过可复用的 `pad_kanan()` 与 `batang_beban()` 辅助函数配合 1-based 的 `layar_kursor(1, y)` 实现无错位渲染。',
      ko: '재사용 가능한 `pad_kanan()`과 `batang_beban()` 헬퍼 및 1-기반 `layar_kursor(1, y)` 좌표로 깔끔한 TUI를 구성합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/semi-tui-metrics',
    unulCode: `datang
untuk array.dinamis
^^ Tableau TUI aligne avec barres de charge 10 segments

ciptakan fungsi pad_kanan(teks, lebar) maka
    takdir.soft s = "" + teks
    siklus selama panjang(s) < lebar maka
        s = s + " "
    putus
    pulang s
putus

ciptakan fungsi batang_beban(persen) maka
    takdir.soft isi = bulatkan(persen / 10)
    takdir.soft b = ""
    takdir.soft k = 1
    siklus selama k <= 10 maka
        jika k <= isi maka
            b = b + "#"
        lain maka
            b = b + "-"
        putus
        k = k + 1
    putus
    pulang "[" + b + "] " + persen + "%"
putus

takdir.soft node = ["api-01", "worker-02", "db-03"]
takdir.soft cpu = [32, 78, 54]
layar_bersih()
layar_kursor(1, 1)
ketik("+------------+----------------------+")
layar_kursor(1, 2)
ketik("| NODE       | CPU LOAD             |")
layar_kursor(1, 3)
ketik("+------------+----------------------+")

takdir.soft i = 1
siklus selama i <= panjang(node) maka
    layar_kursor(1, 3 + i)
    ketik("| " + pad_kanan(node[i], 10) + " | " + pad_kanan(batang_beban(cpu[i]), 20) + " |")
    i = i + 1
putus
pergi`,
  },
  {
    key: 'v10_cg_s4_regex_config_parser',
    tier: 'semi',
    title: {
      fr: 'Parseur de Fichier INI/ENV avec Validation Regex cocok() et Valeurs par Défaut',
      de: 'INI/ENV-Konfigurationsparser mit Regex-Validierung cocok() und Defaults',
      zh: '带 cocok() 正则校验与安全默认值的 INI/ENV 配置解析器',
      ko: 'cocok() 정규식 검증과 기본값 폴백을 갖춘 INI/ENV 설정 파서',
    },
    prompt: {
      fr: 'Écris un parseur UNUL semi-complexe qui lit des paires `CLE=VALEUR`, ignore les commentaires `#`, valide le port via `cocok()` et applique une valeur de repli.',
      de: 'Schreibe einen semi-komplexen UNUL-Parser für `KEY=VALUE`-Zeilen, der `#`-Kommentare ignoriert und Ports per `cocok()` validiert.',
      zh: '编写一个半复杂 UNUL 配置解析器，跳过 `#` 注释行，用 `cocok()` 验证端口格式并提供安全回退值。',
      ko: '`#` 주석을 건너뛰고 `KEY=VALUE`를 파싱하며 `cocok()`으로 포트 형식을 검증하는 세미 복잡 UNUL 설정 파서를 만들어 주세요.',
    },
    intro: {
      fr: 'Montre comment filtrer les lignes malformées avant `pecah_teks()` et valider les numériques via `cocok(val, "^[0-9]+$")`.',
      de: 'Zeigt die Vorprüfung mit `cocok()` vor `pecah_teks()` und strikter numerischer Portvalidierung.',
      zh: '展示在调用 `pecah_teks()` 前先用 `cocok()` 过滤注释及非法配置，确保端口解析零异常。',
      ko: '`pecah_teks()` 호출 전 `cocok()`으로 주석과 잘못된 형식을 걸러내어 안전한 설정 파싱을 보장합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/semi-config-parser',
    unulCode: `datang
untuk array.dinamis
^^ Parseur KEY=VALUE avec filtrage regex cocok()

takdir.hard PORT_DEFAULT = 3000
takdir.soft baris = ["# konfigurasi layanan", "HOST=127.0.0.1", "PORT=8080", "MODE=produksi"]
takdir.soft host = "localhost"
takdir.soft port = PORT_DEFAULT

takdir.soft i = 1
siklus selama i <= panjang(baris) maka
    takdir.soft b = baris[i]
    jika cocok(b, "^#") == 0  dan  cocok(b, "=") == 1 maka
        takdir.soft kv = pecah_teks(b, "=")
        jika kv[1] == "HOST" maka
            host = kv[2]
        lain jika kv[1] == "PORT"  dan  cocok(kv[2], "^[0-9]+$") == 1 maka
            port = ke_angka(kv[2])
        putus
    putus
    i = i + 1
putus

ketik("Layanan aktif di " + host + ":" + port)
pergi`,
  },
  {
    key: 'v10_cg_s5_result_validator_matrix',
    tier: 'semi',
    title: {
      fr: 'Validateur de Factures Multi-Règles avec Objet Résultat Structuré 1-Indexed',
      de: 'Mehrstufiger Rechnungsvalidator mit strukturiertem 1-indiziertem Result-Objekt',
      zh: '采用 1-Indexed 结构化 Result 对象的多规则发票校验器',
      ko: '1-인덱스 구조화 Result 객체를 활용한 다중 규칙 송장 검증기',
    },
    prompt: {
      fr: 'Implémente un validateur de factures UNUL semi-complexe retournant `ko(ok, valeur, message)` avec clauses de garde et calcul de TVA.',
      de: 'Implementiere einen semi-komplexen UNUL-Rechnungsvalidator mit Guard Clauses, `ko(ok, wert, meldung)`-Result-Muster und Steuerberechnung.',
      zh: '用 UNUL 实现半复杂发票校验器，使用早返回守卫子句返回 `ko(ok, 值, 消息)` 结构并计算含税总额。',
      ko: '가드 절과 `ko(ok, 값, 메시지)` 결과 객체 패턴으로 세금 포함 금액을 계산하는 세미 복잡 UNUL 송장 검증기를 작성해 주세요.',
    },
    intro: {
      fr: 'Le contrat `ko(1, total, "OK")` / `ko(0, 0, raison)` élimine les valeurs sentinelles ambiguës comme `-1`.',
      de: 'Das Muster `ko(1, summe, "OK")` / `ko(0, 0, grund)` ersetzt mehrdeutige Rückgabewerte wie `-1`.',
      zh: '`ko(1, 总额, "OK")` / `ko(0, 0, 原因)` 返回约定避免了 `-1` 等魔术数字带来的歧义。',
      ko: '`ko(1, 합계, "OK")` / `ko(0, 0, 사유)` 계약을 통해 모호한 `-1` 반환값을 제거합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/semi-result-invoice',
    unulCode: `datang
untuk array.dinamis
^^ Validateur de factures avec Result Array 1-indexed

takdir.hard PPN = 11

ciptakan fungsi hitung_faktur(kode, nominal) maka
    jika cocok(kode, "^INV-[0-9][0-9][0-9][0-9]$") == 0 maka
        pulang [0, 0, "Format kode faktur tidak valid"]
    putus
    jika nominal <= 0 maka
        pulang [0, 0, "Nominal wajib lebih besar dari nol"]
    putus
    takdir.soft total = nominal + bulatkan((nominal * PPN) / 100)
    pulang [1, total, "OK"]
putus

takdir.soft uji_kode = ["INV-2041", "BAD-99"]
takdir.soft uji_nom = [250000, 100000]
takdir.soft i = 1
siklus selama i <= panjang(uji_kode) maka
    takdir.soft res = hitung_faktur(uji_kode[i], uji_nom[i])
    jika res[1] == 1 maka
        ketik("[SAH] " + uji_kode[i] + " => Rp" + res[2])
    lain maka
        ketik("[TOLAK] " + uji_kode[i] + " => " + res[3])
    putus
    i = i + 1
putus
pergi`,
  },

  // ============================================================================
  // TIER 2: COMPLEX (5 archetypes x 4 langs = 20 rows)
  // ============================================================================
  {
    key: 'v10_cg_c1_http_retry_offline_queue',
    tier: 'complex',
    title: {
      fr: 'Client HTTP Résilient avec Retry Borné, Backoff jeda() et File Hors-Ligne .imah',
      de: 'Ausfallsicherer HTTP-Client mit Retry, jeda()-Backoff und .imah-Offline-Warteschlange',
      zh: '支持有限重试、jeda() 退避与 .imah 离线队列的高可用 HTTP 客户端',
      ko: '제한 재시도, jeda() 백오프, .imah 오프라인 큐를 갖춘 고가용성 HTTP 클라이언트',
    },
    prompt: {
      fr: 'Construis un client HTTP complexe en UNUL qui envoie un événement via `kirim()` avec 3 tentatives, `jeda("1s")`, et persiste les échecs dans `antrean_gagal.imah`.',
      de: 'Entwickle einen komplexen UNUL-HTTP-Client mit 3 Versuchen per `kirim()`, `jeda("1s")` und Fallback-Warteschlange in `antrean_gagal.imah`.',
      zh: '请构建一个复杂 UNUL HTTP 客户端：使用 `kirim()` 执行最多 3 次带 `jeda("1s")` 退避的重试，并在全部失败后落盘到 `antrean_gagal.imah`。',
      ko: '`kirim()`으로 3회 재시도와 `jeda("1s")` 백오프를 수행하고 실패 시 `antrean_gagal.imah`에 저장하는 복잡한 UNUL HTTP 클라이언트를 구현해 주세요.',
    },
    intro: {
      fr: 'Place `coba/tabu/pasrah` à l intérieur de `kirim_dengan_retry()` pour respecter la sécurité BUG-ENKI-15 tout en garantissant zéro perte de données.',
      de: 'Platziert `coba/tabu/pasrah` direkt innerhalb von `kirim_dengan_retry()` (BUG-ENKI-15-sicher) und verhindert Datenverlust bei Netzausfall.',
      zh: '将 `coba/tabu/pasrah` 置于函数内部以规避 BUG-ENKI-15，并保证断网场景下事件零丢失。',
      ko: 'BUG-ENKI-15에 안전하도록 함수 내부에 `coba/tabu/pasrah`를 배치해 네트워크 장애 시에도 이벤트를 보존합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/complex-http-offline-queue',
    unulCode: `datang
untuk array.dinamis
^^ Client HTTP avec retry borne et file de reprise .imah

takdir.hard MAX_COBA = 3
takdir.hard FILE_ANTREAN = "antrean_gagal.imah"
takdir.soft antrean = []

ciptakan fungsi kirim_dengan_retry(url, muatan) maka
    takdir.soft ke = 1
    takdir.soft sukses = 0
    siklus selama ke <= MAX_COBA  dan  sukses == 0 maka
        coba maka
            takdir.soft balasan = setor(url, muatan)
            ketik("[OK #" + ke + "] " + balasan)
            sukses = 1
        tabu melanggar ralat maka
            ketik("[ULANG #" + ke + "] Koneksi gagal, jeda 1 detik...")
        pasrah
        ke = ke + 1
    putus
    pulang sukses
putus

takdir.soft payload = "event=deploy_v2&node=eu-west"
takdir.soft hasil = kirim_dengan_retry("https://api.contoh.local/webhook", payload)
jika hasil == 0 maka
    tambah_array(antrean, payload)
    ekspor(antrean, FILE_ANTREAN)
    ketik("[OFFLINE] Disimpan ke " + FILE_ANTREAN)
putus
pergi`,
  },
  {
    key: 'v10_cg_c2_salted_auth_choe_session',
    tier: 'complex',
    title: {
      fr: 'Service d Authentification Locale Salted hash() + Jeton Chiffré .choe',
      de: 'Lokaler Auth-Dienst mit Salted hash(), bisik() und .choe-Sitzungstoken',
      zh: '结合加盐 hash()、bisik() 与 .choe 加密会话令牌的本地认证服务',
      ko: '솔트 hash(), bisik(), .choe 암호화 세션 토큰을 결합한 로컬 인증 서비스',
    },
    prompt: {
      fr: 'Crée un module d authentification complexe en UNUL combinant `bisik()`, `hash()` salé, recherche sélective `cari_imah()` et scellement de session `.choe`.',
      de: 'Erstelle ein komplexes UNUL-Auth-System mit `bisik()`, gesalzenem `hash()`, `cari_imah()`-Lookup und `.choe`-Verschlüsselung des Sitzungstokens.',
      zh: '请用 UNUL 编写一个复杂本地认证模块，结合 `bisik()` 静默输入、加盐 `hash()`、`cari_imah()` 查询与 `.choe` 会话文件加密。',
      ko: '`bisik()`, 솔트 `hash()`, `cari_imah()` 조회, `.choe` 세션 파일 봉인을 결합한 복잡한 UNUL 인증 모듈을 작성해 주세요.',
    },
    intro: {
      fr: 'Ne stocke jamais de mot de passe en clair et chiffre la session active sur disque via `enkripsi_berkas()` (`.choe`).',
      de: 'Speichert niemals Klartext-Passwörter und versiegelt die aktive Sitzung als `.choe`-Datei via `enkripsi_berkas()`.',
      zh: '全程不保存明文口令，并通过 `enkripsi_berkas()` 将有效会话密封为 `.choe` 密文。',
      ko: '평문 비밀번호를 저장하지 않으며 활성 세션을 `enkripsi_berkas()`로 `.choe` 파일에 암호화합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/complex-auth-choe',
    unulCode: `datang
^^ Authentification locale salted hash + jeton .choe

takdir.hard SALT_APP = "UNUL_SEC_2026"
takdir.hard DB_AKUN = "akun_lokal.imah"
takdir.hard KUNCI_SESI = "KunciSesiRahasia!"

ekspor({ "operator": hash("SandiKuat#99" + SALT_APP) }, DB_AKUN)

ciptakan fungsi autentikasi(pengguna, sandi_masuk) maka
    takdir.soft tersimpan = tarik_imah(DB_AKUN, pengguna)
    jika hash(sandi_masuk + SALT_APP) == tersimpan maka
        takdir.soft token = enkripsi("user=" + pengguna + "&role=ops", KUNCI_SESI)
        tulis("sesi_aktif.txt", token)
        enkripsi_berkas("sesi_aktif.txt", KUNCI_SESI, "sesi_aktif.choe")
        pulang 1
    putus
    pulang 0
putus

takdir.soft sandi = bisik("Masukkan sandi operator: ")
jika autentikasi("operator", sandi) == 1 maka
    ketik("[AKSES DIBERIKAN] Sesi tersegel di sesi_aktif.txt.choe")
lain maka
    ketik("[AKSES DITOLAK] Kredensial tidak cocok.")
putus
pergi`,
  },
  {
    key: 'v10_cg_c3_otim_snul_kanban_board',
    tier: 'complex',
    title: {
      fr: 'Tableau Kanban 3 Colonnes OTIM + SNUL avec Déplacement de Cartes Sécurisé',
      de: '3-Spalten-Kanban-Board in OTIM + SNUL mit bereichssicherer Kartenbewegung',
      zh: '带越界保护卡片流转的 OTIM + SNUL 三列看板组件',
      ko: '경계 안전 카드 이동 기능을 갖춘 OTIM + SNUL 3열 칸반 보드',
    },
    prompt: {
      fr: 'Développe un contrôleur Kanban complexe en UNUL avec fichiers `kanban.otim` et `kanban.snul`, rendant 3 colonnes de hauteurs inégales sans dépassement d indice.',
      de: 'Entwickle einen komplexen UNUL-Kanban-Controller samt `kanban.otim` und `kanban.snul`, der 3 ungleich hohe Spalten indexsicher rendert.',
      zh: '请用 UNUL 编写带 `kanban.otim` 与 `kanban.snul` 的复杂三列看板控制器，在列高度不等时安全渲染且支持卡片流转。',
      ko: '열 높이가 다른 3개 칼럼을 인덱스 오류 없이 렌더링하는 `kanban.otim`/`kanban.snul` 기반 복잡한 UNUL 칸반 컨트롤러를 작성해 주세요.',
    },
    intro: {
      fr: 'Calcule la hauteur maximale des 3 tableaux `ko()` et garde chaque accès 1-indexed par `r <= panjang(kolom)`.',
      de: 'Berechnet die maximale Spaltenhöhe der drei `ko()`-Arrays und schützt jeden 1-indizierten Zugriff über `r <= panjang(kolom)`.',
      zh: '先计算三个 `ko()` 列的最大行数，再通过 `r <= panjang(kolom)` 守卫所有 1-indexed 访问。',
      ko: '세 `ko()` 배열의 최대 행 수를 계산하고 모든 1-인덱스 접근을 `r <= panjang(kolom)`으로 보호합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/complex-kanban-otim',
    extraFiles: [
      {
        filename: 'kanban.otim',
        lang: 'xml',
        content: `#!datang
<wadah id="kanban_akar" arah="kolom">
    <judul id="kanban_judul">PAPAN KANBAN UNUL</judul>
    <wadah id="kanban_kolom" arah="baris">
        <wadah_dinamis id="kol_todo"></wadah_dinamis>
        <wadah_dinamis id="kol_doing"></wadah_dinamis>
        <wadah_dinamis id="kol_done"></wadah_dinamis>
    </wadah>
</wadah>
pergi!#`,
      },
      {
        filename: 'kanban.snul',
        lang: 'css',
        content: `@kanban_akar { latar: #0F172AFF; susunan: kolom; jarak: 12; ruang_dalam: 16; }
@kanban_judul { warna: #34D399FF; ukuran_huruf: 20; }
@kanban_kolom { susunan: baris; jarak: 16; }`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
^^ Controleur Kanban 3 colonnes index-safe

takdir.soft todo = ["Audit Enki", "Skema v2.5"]
takdir.soft doing = ["Build Chunk"]
takdir.soft done = ["Tes Unit", "Lint OK", "ZIP Sync"]

ciptakan fungsi pad14(t) maka
    takdir.soft s = "" + t
    siklus selama panjang(s) < 14 maka
        s = s + " "
    putus
    pulang s
putus

ciptakan fungsi cetak_kanban() maka
    takdir.soft maks_r = panjang(todo)
    jika panjang(doing) > maks_r maka maks_r = panjang(doing) putus
    jika panjang(done) > maks_r maka maks_r = panjang(done) putus
    ketik("| TODO           | DOING          | DONE           |")
    takdir.soft r = 1
    siklus selama r <= maks_r maka
        takdir.soft c1 = jika r <= panjang(todo) maka todo[r] lain "-"
        takdir.soft c2 = jika r <= panjang(doing) maka doing[r] lain "-"
        takdir.soft c3 = jika r <= panjang(done) maka done[r] lain "-"
        ketik("| " + pad14(c1) + " | " + pad14(c2) + " | " + pad14(c3) + " |")
        r = r + 1
    putus
putus

cetak_kanban()
pergi`,
  },
  {
    key: 'v10_cg_c4_state_machine_workflow',
    tier: 'complex',
    title: {
      fr: 'Machine à États Finis de Commandes E-Commerce avec Journal d Audit .imah',
      de: 'Endlicher Zustandsautomat für Bestell-Workflows mit .imah-Audit-Log',
      zh: '带 .imah 审计日志的电商订单有限状态机工作流',
      ko: '.imah 감사 로그를 갖춘 이커머스 주문 유한 상태 머신',
    },
    prompt: {
      fr: 'Construis une machine à états UNUL complexe validant les transitions (`BARU -> DIBAYAR -> DIKIRIM -> SELESAI`) et journalisant chaque transition dans `audit_order.imah`.',
      de: 'Baue einen komplexen UNUL-Zustandsautomaten für Übergänge (`BARU -> DIBAYAR -> DIKIRIM -> SELESAI`) mit Audit-Export nach `audit_order.imah`.',
      zh: '用 UNUL 构建复杂订单状态机，校验合法状态流转并将所有通过/拒绝的变更记录导出到 `audit_order.imah`。',
      ko: '합법적 상태 전이(`BARU -> DIBAYAR -> DIKIRIM -> SELESAI`)를 검증하고 이력을 `audit_order.imah`에 기록하는 복잡한 UNUL 상태 머신을 작성해 주세요.',
    },
    intro: {
      fr: 'Centralise toutes les transitions autorisées dans `boleh_transisi()` afin d empêcher les sauts d états illégaux.',
      de: 'Bündelt alle erlaubten Übergänge in `boleh_transisi()` und blockiert ungültige Zustandssprünge deterministisch.',
      zh: '将合法流转集中在 `boleh_transisi()` 谓词函数中，彻底杜绝非法跨状态跳转。',
      ko: '허용된 전이 규칙을 `boleh_transisi()`에 집중시켜 불법 상태 건너뛰기를 차단합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/complex-state-machine',
    unulCode: `datang
untuk array.dinamis
^^ Machine a etats finis avec journal d audit .imah

takdir.soft status_kini = "BARU"
takdir.soft riwayat = []

ciptakan fungsi boleh_transisi(dari, ke) maka
    jika dari == "BARU"  dan  ke == "DIBAYAR" maka pulang 1 putus
    jika dari == "DIBAYAR"  dan  ke == "DIKIRIM" maka pulang 1 putus
    jika dari == "DIKIRIM"  dan  ke == "SELESAI" maka pulang 1 putus
    jika dari == "BARU"  dan  ke == "BATAL" maka pulang 1 putus
    pulang 0
putus

ciptakan fungsi pindah_status(status_kini_arg, target) maka
    jika boleh_transisi(status_kini_arg, target) == 1 maka
        ketik("[TRANSISI OK] " + target)
        pulang target
    putus
    ketik("[TOLAK] Tidak sah: " + status_kini_arg + " -> " + target)
    pulang status_kini_arg
putus

takdir.soft rencana = ["DIKIRIM", "DIBAYAR", "DIKIRIM"]
takdir.soft idx_r = 1
siklus selama idx_r <= panjang(rencana) maka
    takdir.soft sebelum = status_kini
    status_kini = pindah_status(status_kini, rencana[idx_r])
    jika status_kini != sebelum maka
        tambah_array(riwayat, sebelum + "->" + status_kini + ":OK")
    lain maka
        tambah_array(riwayat, sebelum + "->" + rencana[idx_r] + ":TOLAK")
    putus
    idx_r = idx_r + 1
putus
ekspor(riwayat, "audit_order.imah")
ketik("Status akhir: " + status_kini + " | Log: " + panjang(riwayat))
pergi`,
  },
  {
    key: 'v10_cg_c5_ascii_stream_cipher',
    tier: 'complex',
    title: {
      fr: 'Chiffrement de Flux XOR/Décalage ASCII en Mémoire avec Vérification d Intégrité',
      de: 'In-Memory-ASCII-Stromchiffre mit ke_ascii()/dari_ascii() und Hash-Prüfsumme',
      zh: '基于 ke_ascii()/dari_ascii() 与哈希校验的内存 ASCII 流密码器',
      ko: 'ke_ascii()/dari_ascii()와 해시 무결성 검증을 갖춘 인메모리 ASCII 스트림 암호기',
    },
    prompt: {
      fr: 'Écris un encodeur/décodeur ASCII complexe en UNUL utilisant `ke_ascii()`, `dari_ascii()`, une clé cyclique 1-indexed et un sceau `hash()` vérifiable.',
      de: 'Schreibe einen komplexen UNUL-ASCII-Encoder/Decoder mit `ke_ascii()`, `dari_ascii()`, 1-indiziertem Schlüsselzyklus und `hash()`-Integritätsprüfung.',
      zh: '用 UNUL 编写复杂内存 ASCII 编解码器，结合 `ke_ascii()`、`dari_ascii()`、1-indexed 循环偏移密钥与 `hash()` 完整性校验。',
      ko: '`ke_ascii()`, `dari_ascii()`, 1-인덱스 순환 키와 `hash()` 무결성 검증을 결합한 복잡한 UNUL 인메모리 ASCII 암호기를 작성해 주세요.',
    },
    intro: {
      fr: 'Démontre la manipulation de codes ASCII imprimables (32–126) avec arithmétique modulo sûre et validation par `hash()`.',
      de: 'Zeigt sichere Modulo-Arithmetik im druckbaren ASCII-Bereich (32–126) kombiniert mit `hash()`-Integritätssiegel.',
      zh: '演示在可打印 ASCII 区间（32–126）内的安全模运算偏移及 `hash()` 完整性校验。',
      ko: '출력 가능한 ASCII 범위(32–126) 내 안전한 모듈러 연산과 `hash()` 무결성 검증을 결합했습니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/complex-ascii-cipher',
    unulCode: `datang
untuk array.dinamis
^^ Chiffrement par decalage ASCII imprimable + verification hash()

takdir.soft kunci = [3, 7, 5, 11]
takdir.soft pesan = ["U", "N", "U", "L", "-", "2", "0", "2", "6"]

ciptakan fungsi geser_ascii(huruf_arr, arah) maka
    takdir.soft hasil = []
    takdir.soft i = 1
    siklus selama i <= panjang(huruf_arr) maka
        takdir.soft idx_k = ((i - 1) % panjang(kunci)) + 1
        takdir.soft kode = ke_ascii(huruf_arr[i]) - 32
        takdir.soft baru = ((kode + (arah * kunci[idx_k]) + 95) % 95) + 32
        tambah_array(hasil, dari_ascii(baru))
        i = i + 1
    putus
    pulang hasil
putus

takdir.soft sandi = geser_ascii(pesan, 1)
takdir.soft pulih = geser_ascii(sandi, -1)
takdir.soft cek = jika hash("" + pesan) == hash("" + pulih) maka "COCOK" lain "RUSAK"
ketik("Tersandi: " + sandi)
ketik("Pulih: " + pulih + " | Integritas: " + cek)
pergi`,
  },

  // ============================================================================
  // TIER 3: HIGHER COMPLEX (5 archetypes x 4 langs = 20 rows)
  // ============================================================================
  {
    key: 'v10_cg_h1_anu_hashchain_ledger',
    tier: 'higher',
    title: {
      fr: 'Registre Financier Immuable à Chaîne de Hachage avec Coffre butuh .anu et .choe',
      de: 'Manipulationssicheres Hash-Chain-Finanzbuch mit butuh .anu-Tresor und .choe',
      zh: '结合 butuh .anu 保险库与 .choe 封存的防篡改哈希链账本',
      ko: 'butuh .anu 금고와 .choe 봉인을 결합한 위변조 방지 해시 체인 원장',
    },
    prompt: {
      fr: 'Conçois un registre financier UNUL de complexité élevée qui chaîne chaque bloc par `hash(prev + data + secret)`, protège le secret via `butuh .anu` et scelle l export `.choe`.',
      de: 'Entwirf ein hochkomplexes UNUL-Finanzbuch mit Hash-Kette `hash(prev + data + secret)`, `butuh .anu`-Tresor und `.choe`-Archivierung.',
      zh: '请设计一个高复杂度 UNUL 防篡改账本：用 `hash(prev + data + secret)` 链接每笔记录，用 `butuh .anu` 管理主密钥并导出 `.choe` 密文。',
      ko: '`hash(prev + data + secret)` 해시 체인, `butuh .anu` 비밀 키, `.choe` 암호화 백업을 결합한 고급 복잡 UNUL 원장을 작성해 주세요.',
    },
    intro: {
      fr: 'Déclare explicitement `butuh .anu` et `untuk array.dinamis`, vérifie l intégrité de bout en bout avant scellement `.choe`.',
      de: 'Deklariert explizit `butuh .anu` sowie `untuk array.dinamis` und validiert die gesamte Kette vor dem `.choe`-Export.',
      zh: '显式声明 `butuh .anu` 与 `untuk array.dinamis`，在 `.choe` 封存前完整重算并校验整条哈希链。',
      ko: '`butuh .anu`와 `untuk array.dinamis`를 명시하고 `.choe` 봉인 전 전체 해시 체인의 무결성을 검증합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/higher-hashchain-anu',
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Registre a chaine de hachage avec coffre .anu et export .choe

takdir.hard KUNCI_ANU = "VAULT_LEDGER_KEY_2026"
takdir.soft tx = ["SETOR:500000", "BAYAR:120000", "SETOR:300000"]
takdir.soft rantai = []

ciptakan fungsi bangun_rantai(daftar_tx) maka
    takdir.soft hasil_r = []
    takdir.soft prev = "GENESIS"
    takdir.soft idx_b = 1
    siklus selama idx_b <= panjang(daftar_tx) maka
        takdir.soft segel = hash(prev + "|" + daftar_tx[idx_b] + "|" + KUNCI_ANU)
        tambah_array(hasil_r, segel)
        prev = segel
        idx_b = idx_b + 1
    putus
    pulang hasil_r
putus

ciptakan fungsi verifikasi_rantai(daftar_tx, daftar_hash) maka
    takdir.soft ulang = bangun_rantai(daftar_tx)
    takdir.soft idx_v = 1
    siklus selama idx_v <= panjang(daftar_hash) maka
        jika ulang[idx_v] != daftar_hash[idx_v] maka
            pulang 0
        putus
        idx_v = idx_v + 1
    putus
    pulang 1
putus

rantai = bangun_rantai(tx)
jika verifikasi_rantai(tx, rantai) == 1 maka
    coba maka
        ekspor(rantai, "buku_kas.imah")
        tulis("ringkas_kas.txt", "Blok=" + panjang(rantai) + "|Tip=" + rantai[panjang(rantai)])
        enkripsi_berkas("ringkas_kas.txt", KUNCI_ANU, "ringkas_kas.choe")
        ketik("[TERVERIFIKASI] Rantai " + panjang(rantai) + " blok tersegel .choe")
    tabu melanggar ralat maka
        ketik("[GALAT] Penyegelan arsip gagal.")
    pasrah
putus
pergi`,
  },
  {
    key: 'v10_cg_h2_portal_utas_pipeline',
    tier: 'higher',
    title: {
      fr: 'Pipeline Producteur-Consommateur Multi-Threads utas + buka_portal() Sécurisé BUG-ENKI-13',
      de: 'Multi-Thread-Producer-Consumer-Pipeline mit utas + buka_portal() (BUG-ENKI-13-sicher)',
      zh: '规避 BUG-ENKI-13/15 的 utas + buka_portal() 多线程生产者-消费者管道',
      ko: 'BUG-ENKI-13/15에 안전한 utas + buka_portal() 멀티스레드 생산자-소비자 파이프라인',
    },
    prompt: {
      fr: 'Écris un pipeline concurrent UNUL de complexité élevée utilisant `buka_portal(8)` verrouillé en `takdir.hard`, deux workers `utas` et un bouclier `coba/tabu` interne par worker.',
      de: 'Schreibe eine hochkomplexe nebenläufige UNUL-Pipeline mit `takdir.hard`-geschütztem `buka_portal(8)`, zwei `utas`-Workern und lokalem `coba/tabu` pro Worker.',
      zh: '编写一个高复杂度 UNUL 并发流水线：将 `buka_portal(8)` 句柄锁定为 `takdir.hard`，启动两个 `utas` 工作线程并在各自函数体内嵌套 `coba/tabu`。',
      ko: '`takdir.hard`로 잠근 `buka_portal(8)`과 2개의 `utas` 워커, 워커별 내부 `coba/tabu` 격리를 적용한 고급 복잡 UNUL 동시성 파이프라인을 구현해 주세요.',
    },
    intro: {
      fr: 'Protège contre deux défauts critiques d Enki C : `takdir.hard` empêche la réassignation du portal (BUG-ENKI-13) et `coba/tabu` local isole les fautes (BUG-ENKI-15).',
      de: 'Schützt gegen zwei Enki-C-Fehler: `takdir.hard` schützt das Portal-Handle (BUG-ENKI-13) und lokales `coba/tabu` fängt Worker-Fehler ab (BUG-ENKI-15).',
      zh: '同时防御两项 Enki C 引擎缺陷：`takdir.hard` 防止通道句柄被覆盖（BUG-ENKI-13），局部 `coba/tabu` 防止线程异常逃逸（BUG-ENKI-15）。',
      ko: '`takdir.hard`로 포털 핸들을 보호(BUG-ENKI-13)하고 워커 내부 `coba/tabu`로 예외 전파 결함(BUG-ENKI-15)을 차단합니다.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-13',
    unulCode: `datang
untuk array.dinamis
^^ Producteur-Consommateur utas + buka_portal durci contre BUG-ENKI-13 & BUG-ENKI-15

takdir.hard PORTAL_TUGAS = buka_portal(8)
takdir.hard JUMLAH_PAKET = 4

ciptakan fungsi produsen_paket() maka
    coba maka
        takdir.soft seq_p = 1
        siklus selama seq_p <= JUMLAH_PAKET maka
            lempar(PORTAL_TUGAS, "JOB-" + seq_p)
            ketik("[PROD] Kirim JOB-" + seq_p)
            seq_p = seq_p + 1
        putus
    tabu melanggar ralat maka
        ketik("[PROD-GALAT] Pengiriman terhenti aman.")
    pasrah
putus

ciptakan fungsi konsumen_paket() maka
    coba maka
        takdir.soft seq_k = 1
        siklus selama seq_k <= JUMLAH_PAKET maka
            takdir.soft item = tangkap(PORTAL_TUGAS)
            ketik("[KONS] Proses " + item)
            seq_k = seq_k + 1
        putus
    tabu melanggar ralat maka
        ketik("[KONS-GALAT] Penerimaan terhenti aman.")
    pasrah
putus

utas produsen_paket()
utas konsumen_paket()
ketik("Sinkronisasi portal selesai.")
pergi`,
  },
  {
    key: 'v10_cg_h3_trimode_cli_tui_otim',
    tier: 'higher',
    title: {
      fr: 'Application Tri-Mode (CLI + TUI + OTIM/SNUL) de Monitoring de Nœuds Serveurs',
      de: 'Tri-Mode-Server-Monitoring-App (CLI + TUI + OTIM/SNUL) mit Modul .unll',
      zh: '集 CLI + TUI + OTIM/SNUL 与 .unll 模块于一体的三模节点监控系统',
      ko: '.unll 모듈을 포함한 CLI + TUI + OTIM/SNUL 트라이모드 서버 모니터링 앱',
    },
    prompt: {
      fr: 'Crée une application Tri-Mode UNUL de complexité élevée comprenant `lib/skor_node.unll`, `monitor.otim`, `monitor.snul` et un contrôleur `main.unul` basculant entre CLI, TUI et GUI.',
      de: 'Erstelle eine hochkomplexe Tri-Mode-UNUL-Anwendung mit `lib/skor_node.unll`, `monitor.otim`, `monitor.snul` und zentralem Modus-Dispatcher in `main.unul`.',
      zh: '请构建一个高复杂度三模 UNUL 节点监控应用，包含 `lib/skor_node.unll`、`monitor.otim`、`monitor.snul` 以及可切换 CLI/TUI/GUI 模式的 `main.unul`。',
      ko: '`lib/skor_node.unll`, `monitor.otim`, `monitor.snul`과 CLI/TUI/GUI 모드를 전환하는 `main.unul`로 구성된 고급 복잡 트라이모드 UNUL 모니터링 앱을 작성해 주세요.',
    },
    intro: {
      fr: 'Sépare la logique de scoring dans `.unll`, le DOM déclaratif dans `.otim`, le thème RGBA dans `.snul` et l orchestration dans `main.unul`.',
      de: 'Trennt Scoring-Logik (`.unll`), deklaratives Layout (`.otim`), RGBA-Theme (`.snul`) und Modus-Routing (`main.unul`).',
      zh: '将健康评分逻辑、声明式界面、RGBA 样式与主控制器清晰分层，一套核心代码服务三种终端形态。',
      ko: '점수 계산(`.unll`), 선언형 레이아웃(`.otim`), RGBA 테마(`.snul`), 모드 오케스트레이션(`main.unul`)을 깔끔히 분리했습니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/higher-trimode-monitor',
    extraFiles: [
      {
        filename: 'lib/skor_node.unll',
        lang: 'unul',
        content: `^^ lib/skor_node.unll — Calcul de sante d un noeud serveur
ciptakan fungsi status_sehat(cpu, latensi) maka
    jika cpu >= 85 atau latensi >= 400 maka
        pulang "KRITIS"
    lain jika cpu >= 65 atau latensi >= 200 maka
        pulang "WASPADA"
    lain maka
        pulang "SEHAT"
    putus
putus`,
      },
      {
        filename: 'monitor.otim',
        lang: 'xml',
        content: `#!datang
<wadah id="mon_akar" arah="kolom">
    <judul id="mon_judul">UNUL CLUSTER MONITOR — TRI-MODE</judul>
    <wadah_dinamis id="mon_daftar"></wadah_dinamis>
</wadah>
pergi!#`,
      },
      {
        filename: 'monitor.snul',
        lang: 'css',
        content: `@mon_akar { latar: #0B1220FF; susunan: kolom; jarak: 12; ruang_dalam: 16; tui_bingkai: ganda; }
@mon_judul { warna: #38BDF8FF; ukuran_huruf: 18; }`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/skor_node.unll"
^^ Controleur Tri-Mode (CLI / TUI / GUI OTIM+SNUL)

takdir.soft mode = "tui"
takdir.soft nama = ["eu-edge-1", "ap-core-2", "us-db-3"]
takdir.soft cpu = [42, 74, 91]
takdir.soft lat = [60, 230, 480]

ciptakan fungsi render_mode(m) maka
    jika m == "tui" maka
        layar_bersih()
        layar_kursor(1, 1)
        ketik("=== MONITOR TUI CLUSTER ===")
    lain jika m == "gui" maka
        ketik("[OTIM/SNUL] Memuat monitor.otim + monitor.snul")
    lain maka
        ketik("[CLI] Laporan ringkas klaster:")
    putus
    takdir.soft idx_n = 1
    siklus selama idx_n <= panjang(nama) maka
        takdir.soft st = status_sehat(cpu[idx_n], lat[idx_n])
        ketik(nama[idx_n] + " | CPU=" + cpu[idx_n] + "% | LAT=" + lat[idx_n] + "ms => " + st)
        idx_n = idx_n + 1
    putus
putus

render_mode(mode)
pergi`,
  },
  {
    key: 'v10_cg_h4_enki_blob_capsule',
    tier: 'higher',
    title: {
      fr: 'Capsule Binaire Base64 ENKI_BLOB avec Sceau SHA/Hash et Restauration Vérifiée',
      de: 'Base64-ENKI_BLOB-Binärkapsel mit Hash-Prüfsiegel und verifizierter Wiederherstellung',
      zh: '带哈希校验封签与完整性还原的 Base64 ENKI_BLOB 二进制胶囊',
      ko: '해시 무결성 검증과 복원을 지원하는 Base64 ENKI_BLOB 바이너리 캡슐',
    },
    prompt: {
      fr: 'Écris un packager binaire UNUL de complexité élevée qui lit un fichier avec `baca_biner()`, encapsule les métadonnées dans `.imah` et vérifie le `hash()` avant `tulis_biner()`.',
      de: 'Schreibe einen hochkomplexen UNUL-Binär-Packager mit `baca_biner()`, `.imah`-Metadatenkapsel und `hash()`-Prüfung vor `tulis_biner()`.',
      zh: '编写高复杂度 UNUL 二进制封装工具：调用 `baca_biner()` 读取二进制负载并封装为 `.imah` 胶囊，在 `tulis_biner()` 恢复前校验 `hash()`。',
      ko: '`baca_biner()`로 바이너리를 읽어 `.imah` 캡슐로 저장하고 `tulis_biner()` 복원 전 `hash()`를 검증하는 고급 복잡 UNUL 패키저를 작성해 주세요.',
    },
    intro: {
      fr: 'Empêche toute corruption silencieuse de binaire en validant l empreinte `hash()` du payload Base64 avant restauration.',
      de: 'Verhindert stille Datenkorruption durch strikte `hash()`-Prüfung des Base64-Payloads vor dem Zurückschreiben.',
      zh: '在恢复写入磁盘前严格比对 Base64 负载的 `hash()` 摘要，杜绝静默损坏。',
      ko: '디스크 복원 전 Base64 페이로드의 `hash()` 다이제스트를 검증해 조용한 손상을 차단합니다.',
    },
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul',
    unulCode: `datang
untuk array.dinamis
^^ Capsule binaire ENKI_BLOB avec verification d integrite hash()

takdir.hard BERKAS_ASAL = "aset_sampel.bin"
takdir.hard KAPSUL_IMAH = "aset_kapsul.imah"
takdir.hard BERKAS_PULIH = "aset_pulih.bin"

tulis(BERKAS_ASAL, "ENKI_BLOB_HEADER_V10_DATA")

coba maka
    takdir.soft mentah = baca(BERKAS_ASAL)
    takdir.soft b64 = ke_base64(mentah)
    takdir.soft sidik = hash(b64)
    ekspor(["ENKI_BLOB_V10", sidik, b64], KAPSUL_IMAH)
    takdir.soft muat = impor(KAPSUL_IMAH)
    jika hash(muat[3]) == muat[2] maka
        tulis(BERKAS_PULIH, dari_base64(muat[3]))
        ketik("[PULIH OK] Tag=" + muat[1] + " | Sidik cocok.")
    lain maka
        ketik("[KORUP] Sidik jari biner tidak cocok!")
    putus
tabu melanggar ralat maka
    ketik("[GALAT] Operasi kapsul biner gagal.")
pasrah
pergi`,
  },
  {
    key: 'v10_cg_h5_dsl_expression_evaluator',
    tier: 'higher',
    title: {
      fr: 'Mini-Moteur de Règles Métier DSL avec Liste Blanche de Jetons avant evaluasi()',
      de: 'Geschäftsregel-DSL-Engine mit Token-Whitelist vor evaluasi()',
      zh: '在调用 evaluasi() 前执行词法白名单校验的业务规则 DSL 引擎',
      ko: 'evaluasi() 실행 전 토큰 화이트리스트를 검증하는 비즈니스 규칙 DSL 엔진',
    },
    prompt: {
      fr: 'Développe un évaluateur de règles tarifaires UNUL de complexité élevée qui filtre les expressions via `cocok()` (liste blanche stricte anti-injection) avant d appeler `evaluasi()`.',
      de: 'Entwickle eine hochkomplexe UNUL-Preisregel-DSL, die Ausdrücke per strenger `cocok()`-Whitelist gegen Code-Injection prüft, bevor `evaluasi()` läuft.',
      zh: '请用 UNUL 构建高复杂度业务规则 DSL 引擎，在调用 `evaluasi()` 之前通过严格 `cocok()` 白名单拦截任意命令注入。',
      ko: '`evaluasi()` 호출 전 엄격한 `cocok()` 화이트리스트로 코드 인젝션을 차단하는 고급 복잡 UNUL 규칙 DSL 엔진을 작성해 주세요.',
    },
    intro: {
      fr: 'Rejette tout mot-clé système (`eksekusi`, `hapus_berkas`, `kirim`) et n autorise que l arithmétique pure dans la sandbox DSL.',
      de: 'Blockiert Systemfunktionen (`eksekusi`, `hapus_berkas`, `kirim`) und lässt ausschließlich reine Arithmetik zu.',
      zh: '显式拒绝系统调用关键字，仅允许纯数字与算术运算符进入 `evaluasi()` 求值沙箱。',
      ko: '시스템 함수 키워드를 차단하고 순수 산술 표현식만 `evaluasi()` 샌드박스에 허용합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/higher-dsl-sandbox',
    unulCode: `datang
untuk array.dinamis
^^ Moteur DSL de regles metier avec liste blanche anti-injection

ciptakan fungsi ekspresi_aman(rumus) maka
    jika cocok(rumus, "(eksekusi|hapus_berkas|kirim|baca|tulis|sowan)") == 1 maka
        pulang 0
    putus
    jika cocok(rumus, "^[0-9+*/() -]+$") == 0 maka
        pulang 0
    putus
    pulang 1
putus

ciptakan fungsi jalankan_aturan(nama_aturan, rumus) maka
    jika ekspresi_aman(rumus) == 0 maka
        ketik("[BLOKIR] Aturan " + nama_aturan + " ditolak oleh sandbox.")
        pulang 0
    putus
    coba maka
        takdir.soft nilai = evaluasi(rumus)
        ketik("[HASIL] " + nama_aturan + " = " + nilai)
        pulang nilai
    tabu melanggar ralat maka
        ketik("[GALAT] Evaluasi gagal pada " + nama_aturan)
        pulang 0
    pasrah
putus

jalankan_aturan("diskon_vip", "(500000 - 75000) * 11 / 100")
jalankan_aturan("injeksi_jahat", "eksekusi(\\\"id\\\")")
pergi`,
  },

  // ============================================================================
  // TIER 4: ULTRA COMPLEX (5 archetypes x 4 langs = 20 rows)
  // ============================================================================
  {
    key: 'v10_cg_u1_hardened_broker_scheduler',
    tier: 'ultra',
    title: {
      fr: 'Broker de Tâches Multi-Workers Durci (Portal + .anu + .imah + Anti-BUG-ENKI-10/13/15/17)',
      de: 'Gehärteter Multi-Worker-Job-Broker (Portal + .anu + .imah + Schutz gegen BUG-ENKI-10/13/15/17)',
      zh: '融合 Portal、.anu、.imah 且全面规避 BUG-ENKI-10/13/15/17 的加固多工作线程任务代理',
      ko: 'Portal, .anu, .imah 및 BUG-ENKI-10/13/15/17 방어가 통합된 초고급 멀티워커 잡 브로커',
    },
    prompt: {
      fr: 'Conçois un broker de tâches UNUL ultra-complexe combinant `butuh .anu`, `buka_portal(16)` en `takdir.hard`, filtrage `.imah` anti-BUG-ENKI-10, variables locales uniques anti-BUG-ENKI-17 et `coba/tabu` interne par worker.',
      de: 'Entwirf einen ultra-komplexen UNUL-Job-Broker mit `butuh .anu`, `takdir.hard`-Portal, `.imah`-Screening (BUG-ENKI-10), kollisionsfreien Lokalvariablen (BUG-ENKI-17) und lokalem Worker-`coba/tabu`.',
      zh: '请设计一个极高复杂度 UNUL 任务代理：结合 `butuh .anu`、`takdir.hard` 通道、`.imah` 预检（防 BUG-ENKI-10）、无冲突局部变量命名（防 BUG-ENKI-17）及工作线程内 `coba/tabu` 隔离。',
      ko: '`butuh .anu`, `takdir.hard` 포털, `.imah` 사전 검사(BUG-ENKI-10), 충돌 방지 지역 변수(BUG-ENKI-17), 워커 내부 `coba/tabu`를 통합한 초고급 복잡 UNUL 잡 브로커를 작성해 주세요.',
    },
    intro: {
      fr: 'Architecture de production qui combine quatre contre-mesures Enki C dans un broker concurrent complet avec journalisation scellée.',
      de: 'Produktionsarchitektur, die vier Enki-C-Schutzmaßnahmen in einem nebenläufigen Broker mit versiegeltem Audit-Trail vereint.',
      zh: '面向生产环境的极高复杂度并发架构，在同一套代理引擎中叠加四重 Enki C 缺陷防御与审计密封。',
      ko: '네 가지 Enki C 엔진 결함 방어책과 봉인 감사 로그를 단일 동시성 브로커 아키텍처에 통합했습니다.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-17',
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ Broker de taches ultra-complexe durci contre BUG-ENKI-10, 13, 15 et 17

takdir.hard PORTAL_BUS = buka_portal(16)
takdir.hard SECRET_SIG = "BROKER_HMAC_V10"
takdir.hard ARSIP_JOB = "broker_jobs.imah"

ciptakan fungsi saring_imah_aman(berkas_s) maka
    jika panjang(cari(berkas_s)) == 0 maka pulang 0 putus
    takdir.soft mentah_s = baca(berkas_s)
    jika cocok(mentah_s, "(eksekusi|hapus_berkas|evaluasi)") == 1 maka
        pulang 0
    putus
    pulang 1
putus

ciptakan fungsi pekerja_broker(id_pekerja) maka
    coba maka
        takdir.soft putaran_w = 1
        siklus selama putaran_w <= 2 maka
            takdir.soft tiket_w = tangkap(PORTAL_BUS)
            takdir.soft bukti_w = hash(id_pekerja + ":" + tiket_w + ":" + SECRET_SIG)
            ketik("[W-" + id_pekerja + "] Selesai " + tiket_w + " | sig=" + bukti_w)
            putaran_w = putaran_w + 1
        putus
    tabu melanggar ralat maka
        ketik("[W-" + id_pekerja + "] Terisolasi aman oleh Hukum Tabu.")
    tebus maka
        ketik("[W-" + id_pekerja + "] Cleanup worker tuntas.")
    pasrah
putus

ekspor(["SYNC-DB", "ROTASI-KUNCI", "INDEX-LOG", "AUDIT-HASH"], ARSIP_JOB)
jika saring_imah_aman(ARSIP_JOB) == 1 maka
    takdir.soft daftar_j = impor(ARSIP_JOB)
    takdir.soft idx_main = 1
    siklus selama idx_main <= panjang(daftar_j) maka
        lempar(PORTAL_BUS, daftar_j[idx_main])
        idx_main = idx_main + 1
    putus
    utas pekerja_broker("A")
    utas pekerja_broker("B")
    ketik("[BROKER] Seluruh 4 tugas diproses aman.")
lain maka
    ketik("[BLOKIR] Berkas .imah tidak lolos skrining keamanan.")
putus
pergi`,
  },
  {
    key: 'v10_cg_u2_circuit_breaker_sync',
    tier: 'ultra',
    title: {
      fr: 'Synchroniseur REST Multi-Endpoints avec Circuit Breaker (CLOSED/OPEN/HALF_OPEN) et .imah',
      de: 'Multi-Endpoint-REST-Synchronizer mit Circuit Breaker (CLOSED/OPEN/HALF_OPEN) und .imah',
      zh: '带三态熔断器（CLOSED/OPEN/HALF_OPEN）与 .imah 死信队列的多端点 REST 同步器',
      ko: '3상태 서킷 브레이커(CLOSED/OPEN/HALF_OPEN)와 .imah 데드레터 큐를 갖춘 멀티 엔드포인트 REST 동기화기',
    },
    prompt: {
      fr: 'Implémente un synchroniseur REST UNUL ultra-complexe gérant un circuit breaker à 3 états (`CLOSED`, `OPEN`, `HALF_OPEN`), `setor()`/`ambil()` et une file morte `.imah`.',
      de: 'Implementiere einen ultra-komplexen UNUL-REST-Synchronizer mit 3-stufigem Circuit Breaker (`CLOSED`, `OPEN`, `HALF_OPEN`), `setor()`/`ambil()` und `.imah`-Dead-Letter-Queue.',
      zh: '请用 UNUL 实现极高复杂度多端点 REST 同步器：具备三态熔断器、`setor()`/`ambil()` 调用以及 `.imah` 死信队列持久化。',
      ko: '3상태 서킷 브레이커(`CLOSED`/`OPEN`/`HALF_OPEN`), `setor()`/`ambil()` 호출, `.imah` 데드레터 큐를 포함한 초고급 복잡 UNUL REST 동기화기를 구현해 주세요.',
    },
    intro: {
      fr: 'Ouvre le circuit après 2 pannes consécutives pour éviter l effet avalanche, puis redirige les payloads restants vers la file morte `.imah`.',
      de: 'Öffnet den Stromkreis nach 2 aufeinanderfolgenden Ausfällen und leitet verbleibende Payloads in die `.imah`-Dead-Letter-Queue um.',
      zh: '连续失败 2 次自动触发熔断以防雪崩，并将剩余请求安全转储至 `.imah` 死信队列以便后续补偿。',
      ko: '연속 2회 실패 시 서킷을 열어 연쇄 장애를 막고 남은 페이로드를 `.imah` 데드레터 큐에 보관합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/ultra-circuit-breaker',
    unulCode: `datang
untuk array.dinamis
^^ Synchroniseur REST avec Circuit Breaker 3 etats et Dead-Letter .imah

takdir.hard AMBANG_GAGAL = 2
takdir.soft status_cb = "CLOSED"
takdir.soft gagal_urut = 0
takdir.soft dead_letter = []

ciptakan fungsi kirim_terlindungi(endpoint_c, beban_c) maka
    jika status_cb == "OPEN" maka
        tambah_array(dead_letter, endpoint_c + "|" + beban_c)
        ketik("[CB-OPEN] Dialihkan ke dead-letter: " + endpoint_c)
        pulang 0
    putus
    coba maka
        takdir.soft resp_c = setor(endpoint_c, beban_c)
        gagal_urut = 0
        status_cb = "CLOSED"
        ketik("[SYNC OK] " + endpoint_c + " -> " + resp_c)
        pulang 1
    tabu melanggar ralat maka
        gagal_urut = gagal_urut + 1
        tambah_array(dead_letter, endpoint_c + "|" + beban_c)
        jika gagal_urut >= AMBANG_GAGAL maka
            status_cb = "OPEN"
            ketik("[CB-TRIP] Sirkuit dibuka setelah " + gagal_urut + " gagal.")
        lain maka
            status_cb = "HALF_OPEN"
            ketik("[CB-HALF] Percobaan ulang terbatas aktif.")
        putus
        pulang 0
    pasrah
putus

takdir.soft target = ["https://n1.local/sync", "https://n2.local/sync", "https://n3.local/sync"]
takdir.soft i_cb = 1
siklus selama i_cb <= panjang(target) maka
    kirim_terlindungi(target[i_cb], "batch=" + i_cb)
    i_cb = i_cb + 1
putus

jika panjang(dead_letter) > 0 maka
    ekspor(dead_letter, "dead_letter_sync.imah")
    ketik("[DLQ] Tersimpan " + panjang(dead_letter) + " paket untuk replay.")
putus
pergi`,
  },
  {
    key: 'v10_cg_u3_static_arena_ringbuffer',
    tier: 'ultra',
    title: {
      fr: 'Tampon Circulaire Statique ku() 1-Indexed + Snapshot Compressé et Relecture de Télémétrie',
      de: 'Statischer 1-indizierter Ringpuffer mit ku() (5-MB-Arena) und Telemetrie-Replay',
      zh: '基于 ku() 静态内存池的 1-Indexed 环形缓冲区与遥测回放引擎',
      ko: 'ku() 정적 메모리 풀 기반 1-인덱스 링 버퍼 및 텔레메트리 리플레이 엔진',
    },
    prompt: {
      fr: 'Crée un moteur de télémétrie UNUL ultra-complexe combinant un tampon circulaire fixe `ku()` (`untuk array.statis`), une fenêtre glissante d anomalies et un snapshot `.imah`.',
      de: 'Erstelle eine ultra-komplexe UNUL-Telemetrie-Engine mit festem Ringpuffer `ku()` (`untuk array.statis`), Anomalie-Gleitfenster und `.imah`-Snapshot.',
      zh: '请用 UNUL 构建极高复杂度遥测引擎：同时使用 `ku()` 静态环形缓冲区（`untuk array.statis`）、滑动窗口异常检测与 `.imah` 快照持久化。',
      ko: '`ku()` 정적 링 버퍼(`untuk array.statis`), 슬라이딩 윈도우 이상 탐지, `.imah` 스냅샷을 결합한 초고급 복잡 UNUL 텔레메트리 엔진을 구현해 주세요.',
    },
    intro: {
      fr: 'Montre comment cohabiter `untuk array.statis` (`ku`) et `untuk array.dinamis` (`ko`) dans un même programme haute précision.',
      de: 'Demonstriert das Zusammenspiel von `untuk array.statis` (`ku`) und `untuk array.dinamis` (`ko`) in einer deterministischen Telemetrie-Pipeline.',
      zh: '展示在同一个高性能程序中同时规范使用 `untuk array.statis`（固定环形槽位）与 `untuk array.dinamis`（动态告警列表）。',
      ko: '단일 고성능 프로그램에서 `untuk array.statis`(고정 링 버퍼)와 `untuk array.dinamis`(동적 경보 목록)를 함께 운용합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/ultra-ring-buffer',
    unulCode: `datang
untuk array.statis
untuk array.dinamis
^^ Tampon circulaire statique ku() 1-indexed + detection d anomalies

takdir.hard KAPASITAS = 5
takdir.hard AMBANG_SPIKE = 80
takdir.soft ring = [0, 0, 0, 0, 0]
takdir.soft kepala = 1
takdir.soft anomali = []

takdir.soft aliran = [45, 52, 88, 61, 94, 49, 85]
takdir.soft idx_a = 1

siklus selama idx_a <= panjang(aliran) maka
    takdir.soft nilai_a = aliran[idx_a]
    ring[kepala] = nilai_a
    jika nilai_a >= AMBANG_SPIKE maka
        tambah_array(anomali, "t=" + idx_a + ":val=" + nilai_a)
    putus
    kepala = (kepala % KAPASITAS) + 1
    idx_a = idx_a + 1
putus

takdir.soft jumlah_r = 0
takdir.soft idx_r = 1
siklus selama idx_r <= KAPASITAS maka
    jumlah_r = jumlah_r + ring[idx_r]
    idx_r = idx_r + 1
putus

takdir.soft rata = bulatkan(jumlah_r / KAPASITAS)
ekspor(anomali, "anomali_sensor.imah")
ketik("Rata jendela terakhir=" + rata + " | Anomali=" + panjang(anomali))
pergi`,
  },
  {
    key: 'v10_cg_u4_compiler_ir_blueprint',
    tier: 'ultra',
    title: {
      fr: 'Pipeline de Vérification Différentielle UNUL + Patch C Enki & Abaissement LLVM IR',
      de: 'UNUL-Differenzialtest-Harness mit Enki-C-Patch und LLVM-IR-Lowering-Referenz',
      zh: '集 UNUL 黄金用例、Enki C 修复补丁与 LLVM IR 降级对照于一体的差分测试套件',
      ko: 'UNUL 골든 오라클, Enki C 패치, LLVM IR 로어링을 통합한 차등 검증 스위트',
    },
    prompt: {
      fr: 'Produis un artefact UNUL ultra-complexe incluant un programme UNUL de référence (arithmétique + boucle `siklus selama`), son patch C anti-BUG-ENKI-01 (`bukan`) et son abaissement LLVM IR vérifiable.',
      de: 'Erstelle ein ultra-komplexes UNUL-Verifikationspaket mit Golden-Oracle-UNUL-Code, Enki-C-Patch gegen BUG-ENKI-01 (`bukan`) und zugehörigem LLVM-IR-Lowering.',
      zh: '请生成极高复杂度 UNUL 编译器差分验证套件：包含黄金参考 UNUL 程序、修复 BUG-ENKI-01 的 C 补丁以及等价的 LLVM IR 降级代码。',
      ko: '골든 오라클 UNUL 코드, BUG-ENKI-01 수정 C 패치, 동등한 LLVM IR 로어링 코드를 포함한 초고급 복잡 UNUL 컴파일러 검증 패키지를 작성해 주세요.',
    },
    intro: {
      fr: 'Aligne la sémantique UNUL source, la correction C dans `enki_parser.c` et l IR SSA LLVM afin de garantir une sortie identique octet par octet.',
      de: 'Synchronisiert UNUL-Quellsemantik, C-Korrektur in `enki_parser.c` und SSA-LLVM-IR für byte-identische Ausführung.',
      zh: '将 UNUL 源语义、`enki_parser.c` 修复与 SSA 形式 LLVM IR 三方对齐，作为 AOT/JIT 迁移的差分基准。',
      ko: 'UNUL 소스 의미론, `enki_parser.c` 패치, SSA LLVM IR을 일치시켜 바이트 단위 동일 출력을 보장합니다.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
    extraFiles: [
      {
        filename: 'patch_bug01_bukan.c',
        lang: 'c',
        content: `/* Patch Enki C: evaluasi negasi unary 'bukan' pada enki_parser.c */
if (tok.jenis == TOK_BUKAN) {
    int sub = evaluasi_kondisi(parser);
    return (sub == 0) ? 1 : 0;
}`,
      },
      {
        filename: 'oracle_sum.ll',
        lang: 'llvm',
        content: `; UNUL-LLVM IR lowering untuk jumlah_genap(n)
define i64 @unul_jumlah_genap(i64 %n) {
entry:
  br label %loop
loop:
  %i = phi i64 [ 1, %entry ], [ %i.next, %step ]
  %acc = phi i64 [ 0, %entry ], [ %acc.next, %step ]
  %cond = icmp sle i64 %i, %n
  br i1 %cond, label %body, label %done
body:
  %rem = srem i64 %i, 2
  %is_even = icmp eq i64 %rem, 0
  %add = add nsw i64 %acc, %i
  %acc.next = select i1 %is_even, i64 %add, i64 %acc
  br label %step
step:
  %i.next = add nsw i64 %i, 1
  br label %loop
done:
  ret i64 %acc
}`,
      },
    ],
    unulCode: `datang
^^ Golden Oracle UNUL untuk Differential Testing Enki C vs UNUL-LLVM

ciptakan fungsi jumlah_genap(batas_n) maka
    takdir.soft acc_g = 0
    takdir.soft idx_g = 1
    siklus selama idx_g <= batas_n maka
        jika (idx_g % 2) == 0 maka
            acc_g = acc_g + idx_g
        putus
        idx_g = idx_g + 1
    putus
    pulang acc_g
putus

takdir.soft hasil_oracle = jumlah_genap(20)
ketik("ORACLE_SUM_20=" + hasil_oracle)
pergi`,
  },
  {
    key: 'v10_cg_u5_zero_trust_vault_tui',
    tier: 'ultra',
    title: {
      fr: 'Gestionnaire de Secrets Zero-Trust Tri-Mode (.anu + .choe + .unll + OTIM/SNUL + Audit)',
      de: 'Zero-Trust-Secret-Manager im Tri-Mode (.anu + .choe + .unll + OTIM/SNUL + Audit)',
      zh: '融合 .anu、.choe、.unll 与 OTIM/SNUL 的三模零信任密钥管理系统',
      ko: '.anu, .choe, .unll, OTIM/SNUL 및 감사 체인이 결합된 초고급 제로트러스트 시크릿 매니저',
    },
    prompt: {
      fr: 'Construis un gestionnaire de secrets UNUL ultra-complexe multi-fichiers (`lib/kripto_kebijakan.unll`, `brankas.otim`, `brankas.snul`, `main.unul`) avec `butuh .anu`, rotation de clé et journal `.choe`.',
      de: 'Baue einen ultra-komplexen Multi-File-Secret-Manager in UNUL (`lib/kripto_kebijakan.unll`, `brankas.otim`, `brankas.snul`, `main.unul`) mit `butuh .anu`, Schlüsselrotation und `.choe`-Auditlog.',
      zh: '请构建极高复杂度多文件 UNUL 零信任密钥管理器（含 `.unll` 策略库、`.otim`/`.snul` 界面与 `main.unul`），支持 `butuh .anu`、密钥轮换与 `.choe` 审计。',
      ko: '`lib/kripto_kebijakan.unll`, `brankas.otim`, `brankas.snul`, `main.unul`로 구성되고 `butuh .anu`, 키 순환, `.choe` 감사를 지원하는 초고급 복잡 UNUL 시크릿 매니저를 작성해 주세요.',
    },
    intro: {
      fr: 'Vérifie la robustesse des secrets dans `.unll`, chiffre chaque entrée avec clé de rotation et journalise l opération dans un fichier `.choe`.',
      de: 'Prüft Passwortstärke in `.unll`, verschlüsselt Einträge per Rotationsschlüssel und protokolliert Audits als `.choe`.',
      zh: '通过 `.unll` 执行强口令策略检查，对凭据实施轮换加密并将审计记录密封为 `.choe`。',
      ko: '`.unll` 정책으로 시크릿 강도를 검사하고 순환 키로 암호화한 뒤 감사 로그를 `.choe`로 봉인합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/ultra-zerotrust-vault',
    extraFiles: [
      {
        filename: 'lib/kripto_kebijakan.unll',
        lang: 'unul',
        content: `^^ lib/kripto_kebijakan.unll — Politique de robustesse des secrets
ciptakan fungsi rahasia_kuat(sandi_k) maka
    jika panjang(sandi_k) < 12 maka pulang 0 putus
    jika cocok(sandi_k, "[0-9]") == 0 maka pulang 0 putus
    jika cocok(sandi_k, "[A-Z]") == 0 maka pulang 0 putus
    pulang 1
putus`,
      },
      {
        filename: 'brankas.otim',
        lang: 'xml',
        content: `#!datang
<wadah id="vault_akar" arah="kolom">
    <judul id="vault_judul">BRANKAS ZERO-TRUST .ANU / .CHOE</judul>
    <teks id="vault_status">STATUS: TERKUNCI</teks>
    <wadah_dinamis id="vault_entri"></wadah_dinamis>
</wadah>
pergi!#`,
      },
      {
        filename: 'brankas.snul',
        lang: 'css',
        content: `@vault_akar { latar: #090D16FF; susunan: kolom; jarak: 12; ruang_dalam: 18; tui_bingkai: ganda; }
@vault_judul { warna: #10B981FF; ukuran_huruf: 20; }
@vault_status { warna: #F59E0BFF; ukuran_huruf: 14; }`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu
sowan "lib/kripto_kebijakan.unll"
^^ Gestionnaire Zero-Trust .anu + .choe + rotation de cle

takdir.hard MASTER_V1 = "MasterVault#2026A"
takdir.hard MASTER_V2 = "MasterVault#2026B"
takdir.soft nama_kunci = ["STRIPE_LIVE", "DB_PROD_PASS"]
takdir.soft nilai_awal = ["SkLive99887766A", "PgProdPass2026Z"]
takdir.soft tersimpan = []

takdir.soft idx_z = 1
siklus selama idx_z <= panjang(nama_kunci) maka
    jika rahasia_kuat(nilai_awal[idx_z]) == 1 maka
        takdir.soft c1 = enkripsi(nilai_awal[idx_z], MASTER_V1)
        takdir.soft polos = dekripsi(c1, MASTER_V1)
        takdir.soft c2 = enkripsi(polos, MASTER_V2)
        tambah_array(tersimpan, nama_kunci[idx_z] + "=" + c2)
        ketik("[ROTASI OK] " + nama_kunci[idx_z])
    lain maka
        ketik("[TOLAK KEBIJAKAN] " + nama_kunci[idx_z])
    putus
    idx_z = idx_z + 1
putus

coba maka
    ekspor(tersimpan, "brankas_v2.imah")
    tulis("audit_rotasi.txt", "Rotasi=" + panjang(tersimpan) + "|Sig=" + hash("" + tersimpan))
    enkripsi_berkas("audit_rotasi.txt", MASTER_V2, "audit_rotasi.choe")
    ketik("[TERSEGEL] " + panjang(tersimpan) + " rahasia aktif & diaudit (.choe).")
tabu melanggar ralat maka
    ketik("[GALAT] Penyegelan brankas gagal.")
pasrah
pergi`,
  },
];

const V10_CODEGEN_STR_MAP: Record<string, Record<V10Lang, string>> = {
  '[ABAIKAN] Baris rusak #': {
    fr: '[IGNORER] Ligne corrompue #',
    de: '[IGNORIEREN] Fehlerhafte Zeile #',
    zh: '[忽略] 损坏行 #',
    ko: '[무시] 손상된 행 #',
  },
  'Ringkas -> 2xx:': {
    fr: 'Resume -> 2xx:',
    de: 'Uebersicht -> 2xx:',
    zh: '汇总 -> 2xx:',
    ko: '요약 -> 2xx:',
  },
  '[RESTOK] ': {
    fr: '[REAPPRO] ',
    de: '[NACHBESTELLEN] ',
    zh: '[补货] ',
    ko: '[재입고] ',
  },
  ' sisa=': {
    fr: ' reste=',
    de: ' bestand=',
    zh: ' 剩余=',
    ko: ' 잔여=',
  },
  '[AMAN] ': {
    fr: '[OK] ',
    de: '[SICHER] ',
    zh: '[正常] ',
    ko: '[정상] ',
  },
  'Total item perlu restok: ': {
    fr: 'Total articles a reapprovisionner: ',
    de: 'Artikel unter Mindestbestand: ',
    zh: '需补货商品总数: ',
    ko: '재입고 필요 품목 수: ',
  },
  'Gagal memuat database .imah.': {
    fr: 'Echec du chargement de la base .imah.',
    de: 'Laden der .imah-Datenbank fehlgeschlagen.',
    zh: '加载 .imah 数据库失败。',
    ko: '.imah 데이터베이스 로드에 실패했습니다.',
  },
  'Layanan aktif di ': {
    fr: 'Service actif sur ',
    de: 'Dienst aktiv auf ',
    zh: '服务已监听于 ',
    ko: '서비스 활성 주소: ',
  },
  'Format kode faktur tidak valid': {
    fr: 'Format de code facture invalide',
    de: 'Ungueltiges Rechnungsnummernformat',
    zh: '发票编号格式无效',
    ko: '송장 코드 형식이 올바르지 않습니다',
  },
  'Nominal wajib lebih besar dari nol': {
    fr: 'Le montant doit etre superieur a zero',
    de: 'Betrag muss groesser als null sein',
    zh: '金额必须大于零',
    ko: '금액은 0보다 커야 합니다',
  },
  '[SAH] ': {
    fr: '[VALIDE] ',
    de: '[GUELTIG] ',
    zh: '[有效] ',
    ko: '[유효] ',
  },
  '[TOLAK] ': {
    fr: '[REFUSE] ',
    de: '[ABGELEHNT] ',
    zh: '[拒绝] ',
    ko: '[거부] ',
  },
  '[ULANG #': {
    fr: '[ESSAI #',
    de: '[VERSUCH #',
    zh: '[重试 #',
    ko: '[재시도 #',
  },
  '] Koneksi gagal, jeda 1 detik...': {
    fr: '] Echec de connexion, pause de 1 seconde...',
    de: '] Verbindung fehlgeschlagen, warte 1 Sekunde...',
    zh: '] 连接失败，等待 1 秒...',
    ko: '] 연결 실패, 1초 대기 중...',
  },
  '[OFFLINE] Disimpan ke ': {
    fr: '[HORS-LIGNE] Enregistre dans ',
    de: '[OFFLINE] Gespeichert in ',
    zh: '[离线] 已保存至 ',
    ko: '[오프라인] 저장 완료: ',
  },
  'Masukkan sandi operator: ': {
    fr: 'Saisissez le mot de passe operateur: ',
    de: 'Operator-Passwort eingeben: ',
    zh: '请输入操作员口令: ',
    ko: '운영자 비밀번호 입력: ',
  },
  '[AKSES DIBERIKAN] Sesi tersegel di sesi_aktif.txt.choe': {
    fr: '[ACCES ACCORDE] Session scellee dans sesi_aktif.choe',
    de: '[ZUGRIFF GEWAEHRT] Sitzung versiegelt in sesi_aktif.choe',
    zh: '[允许访问] 会话已密封至 sesi_aktif.choe',
    ko: '[접근 허용] 세션이 sesi_aktif.choe에 봉인되었습니다',
  },
  '[AKSES DITOLAK] Kredensial tidak cocok.': {
    fr: '[ACCES REFUSE] Identifiants invalides.',
    de: '[ZUGRIFF VERWEIGERT] Zugangsdaten stimmen nicht ueberein.',
    zh: '[拒绝访问] 凭据不匹配。',
    ko: '[접근 거부] 자격 증명이 일치하지 않습니다.',
  },
  '[TRANSISI OK] ': {
    fr: '[TRANSITION OK] ',
    de: '[UEBERGANG OK] ',
    zh: '[状态切换成功] ',
    ko: '[상태 전이 성공] ',
  },
  'Tidak sah: ': {
    fr: 'Interdit: ',
    de: 'Unzulaessig: ',
    zh: '非法流转: ',
    ko: '허용되지 않음: ',
  },
  'Status akhir: ': {
    fr: 'Statut final: ',
    de: 'Endstatus: ',
    zh: '最终状态: ',
    ko: '최종 상태: ',
  },
  'Tersandi: ': {
    fr: 'Chiffre: ',
    de: 'Verschluesselt: ',
    zh: '密文: ',
    ko: '암호문: ',
  },
  'Pulih: ': {
    fr: 'Restaure: ',
    de: 'Wiederhergestellt: ',
    zh: '还原: ',
    ko: '복원: ',
  },
  ' | Integritas: ': {
    fr: ' | Integrite: ',
    de: ' | Integritaet: ',
    zh: ' | 完整性: ',
    ko: ' | 무결성: ',
  },
  '[TERVERIFIKASI] Rantai ': {
    fr: '[VERIFIE] Chaine de ',
    de: '[VERIFIZIERT] Kette aus ',
    zh: '[已验证] 哈希链共 ',
    ko: '[검증 완료] 해시 체인 ',
  },
  ' blok tersegel .choe': {
    fr: ' blocs scellee en .choe',
    de: ' Bloecken in .choe versiegelt',
    zh: ' 个区块已密封为 .choe',
    ko: '개 블록 .choe 봉인 완료',
  },
  '[GALAT] Penyegelan arsip gagal.': {
    fr: '[ERREUR] Echec du scellement de l archive.',
    de: '[FEHLER] Archivversiegelung fehlgeschlagen.',
    zh: '[错误] 归档密封失败。',
    ko: '[오류] 아카이브 봉인에 실패했습니다.',
  },
  '[PROD] Kirim JOB-': {
    fr: '[PROD] Envoi JOB-',
    de: '[PROD] Sende JOB-',
    zh: '[生产] 发送 JOB-',
    ko: '[생산] 전송 JOB-',
  },
  '[PROD-GALAT] Pengiriman terhenti aman.': {
    fr: '[PROD-ERREUR] Envoi arrete en securite.',
    de: '[PROD-FEHLER] Versand sicher gestoppt.',
    zh: '[生产错误] 发送已安全中止。',
    ko: '[생산 오류] 전송이 안전하게 중단되었습니다.',
  },
  '[KONS] Proses ': {
    fr: '[CONS] Traitement ',
    de: '[KONS] Verarbeite ',
    zh: '[消费] 处理 ',
    ko: '[소비] 처리 ',
  },
  '[KONS-GALAT] Penerimaan terhenti aman.': {
    fr: '[CONS-ERREUR] Reception arretee en securite.',
    de: '[KONS-FEHLER] Empfang sicher gestoppt.',
    zh: '[消费错误] 接收已安全中止。',
    ko: '[소비 오류] 수신이 안전하게 중단되었습니다.',
  },
  'Sinkronisasi portal selesai.': {
    fr: 'Synchronisation du portal terminee.',
    de: 'Portal-Synchronisation abgeschlossen.',
    zh: 'Portal 同步完成。',
    ko: '포털 동기화가 완료되었습니다.',
  },
  '[OTIM/SNUL] Memuat monitor.otim + monitor.snul': {
    fr: '[OTIM/SNUL] Chargement de monitor.otim + monitor.snul',
    de: '[OTIM/SNUL] Lade monitor.otim + monitor.snul',
    zh: '[OTIM/SNUL] 正在加载 monitor.otim + monitor.snul',
    ko: '[OTIM/SNUL] monitor.otim + monitor.snul 로드 중',
  },
  '[CLI] Laporan ringkas klaster:': {
    fr: '[CLI] Rapport synthetique du cluster:',
    de: '[CLI] Cluster-Kurzbericht:',
    zh: '[CLI] 集群简要报告:',
    ko: '[CLI] 클러스터 요약 보고서:',
  },
  '[PULIH OK] Tag=': {
    fr: '[RESTAURE OK] Tag=',
    de: '[WIEDERHERGESTELLT] Tag=',
    zh: '[还原成功] 标签=',
    ko: '[복원 완료] 태그=',
  },
  ' | Sidik cocok.': {
    fr: ' | Empreinte valide.',
    de: ' | Pruefsumme stimmt.',
    zh: ' | 摘要匹配。',
    ko: ' | 다이제스트 일치.',
  },
  '[KORUP] Sidik jari biner tidak cocok!': {
    fr: '[CORROMPU] Empreinte binaire invalide!',
    de: '[BESCHAEDIGT] Binaer-Pruefsumme stimmt nicht ueberein!',
    zh: '[损坏] 二进制指纹校验不匹配！',
    ko: '[손상] 바이너리 지문이 일치하지 않습니다!',
  },
  '[GALAT] Operasi kapsul biner gagal.': {
    fr: '[ERREUR] Echec de l operation sur la capsule binaire.',
    de: '[FEHLER] Binaerkapsel-Operation fehlgeschlagen.',
    zh: '[错误] 二进制胶囊操作失败。',
    ko: '[오류] 바이너리 캡슐 작업에 실패했습니다.',
  },
  '[BLOKIR] Aturan ': {
    fr: '[BLOQUE] Regle ',
    de: '[BLOCKIERT] Regel ',
    zh: '[拦截] 规则 ',
    ko: '[차단] 규칙 ',
  },
  ' ditolak oleh sandbox.': {
    fr: ' rejetee par la sandbox.',
    de: ' von der Sandbox abgelehnt.',
    zh: ' 已被沙箱拒绝。',
    ko: ' 이(가) 샌드박스에서 거부되었습니다.',
  },
  '[HASIL] ': {
    fr: '[RESULTAT] ',
    de: '[ERGEBNIS] ',
    zh: '[结果] ',
    ko: '[결과] ',
  },
  '[GALAT] Evaluasi gagal pada ': {
    fr: '[ERREUR] Echec de l evaluation sur ',
    de: '[FEHLER] Auswertung fehlgeschlagen fuer ',
    zh: '[错误] 规则求值失败: ',
    ko: '[오류] 규칙 평가 실패: ',
  },
  '] Selesai ': {
    fr: '] Termine ',
    de: '] Erledigt ',
    zh: '] 完成 ',
    ko: '] 완료 ',
  },
  '] Terisolasi aman oleh Hukum Tabu.': {
    fr: '] Isole en securite par Hukum Tabu.',
    de: '] Sicher durch Hukum Tabu isoliert.',
    zh: '] 已被 Hukum Tabu 安全隔离。',
    ko: '] Hukum Tabu로 안전하게 격리되었습니다.',
  },
  '] Cleanup worker tuntas.': {
    fr: '] Nettoyage worker termine.',
    de: '] Worker-Bereinigung abgeschlossen.',
    zh: '] 工作线程清理完成。',
    ko: '] 워커 정리가 완료되었습니다.',
  },
  '[BROKER] Seluruh 4 tugas diproses aman.': {
    fr: '[BROKER] Les 4 taches ont ete traitees en securite.',
    de: '[BROKER] Alle 4 Aufgaben sicher verarbeitet.',
    zh: '[代理] 全部 4 项任务已安全处理。',
    ko: '[브로커] 4개 작업이 모두 안전하게 처리되었습니다.',
  },
  '[BLOKIR] Berkas .imah tidak lolos skrining keamanan.': {
    fr: '[BLOQUE] Le fichier .imah a echoue au controle securite.',
    de: '[BLOCKIERT] .imah-Datei hat Sicherheitspruefung nicht bestanden.',
    zh: '[拦截] .imah 文件未通过安全筛查。',
    ko: '[차단] .imah 파일이 보안 검사를 통과하지 못했습니다.',
  },
  '[CB-OPEN] Dialihkan ke dead-letter: ': {
    fr: '[CB-OPEN] Redirige vers dead-letter: ',
    de: '[CB-OPEN] In Dead-Letter umgeleitet: ',
    zh: '[CB-OPEN] 已转入死信队列: ',
    ko: '[CB-OPEN] 데드레터 큐로 우회: ',
  },
  '[CB-TRIP] Sirkuit dibuka setelah ': {
    fr: '[CB-TRIP] Circuit ouvert apres ',
    de: '[CB-TRIP] Stromkreis geoeffnet nach ',
    zh: '[CB-TRIP] 熔断器触发，累计失败次数: ',
    ko: '[CB-TRIP] 서킷 오픈, 누적 실패 횟수: ',
  },
  ' gagal.': {
    fr: ' echecs.',
    de: ' Fehlschlaegen.',
    zh: ' 次。',
    ko: '회.',
  },
  '[CB-HALF] Percobaan ulang terbatas aktif.': {
    fr: '[CB-HALF] Reessai limite actif.',
    de: '[CB-HALF] Begrenzter Neuversuch aktiv.',
    zh: '[CB-HALF] 已启用受限半开探测。',
    ko: '[CB-HALF] 제한 재시도 모드가 활성화되었습니다.',
  },
  '[DLQ] Tersimpan ': {
    fr: '[DLQ] Enregistre ',
    de: '[DLQ] Gespeichert: ',
    zh: '[DLQ] 已保存 ',
    ko: '[DLQ] 저장됨: ',
  },
  ' paket untuk replay.': {
    fr: ' paquets pour relecture.',
    de: ' Pakete fuer Replay.',
    zh: ' 个待重放数据包。',
    ko: '개 리플레이 패킷.',
  },
  'Rata jendela terakhir=': {
    fr: 'Moyenne derniere fenetre=',
    de: 'Durchschnitt letztes Fenster=',
    zh: '最近窗口均值=',
    ko: '최근 윈도우 평균=',
  },
  ' | Anomali=': {
    fr: ' | Anomalies=',
    de: ' | Anomalien=',
    zh: ' | 异常数=',
    ko: ' | 이상치=',
  },
  '[ROTASI OK] ': {
    fr: '[ROTATION OK] ',
    de: '[ROTATION OK] ',
    zh: '[轮换成功] ',
    ko: '[키 순환 완료] ',
  },
  '[TOLAK KEBIJAKAN] ': {
    fr: '[POLITIQUE REFUSEE] ',
    de: '[RICHTLINIE ABGELEHNT] ',
    zh: '[策略拒绝] ',
    ko: '[정책 거부] ',
  },
  '[TERSEGEL] ': {
    fr: '[SCELLE] ',
    de: '[VERSIEGELT] ',
    zh: '[已密封] ',
    ko: '[봉인 완료] ',
  },
  ' rahasia aktif & diaudit (.choe).': {
    fr: ' secrets actifs et audites (.choe).',
    de: ' aktive Geheimnisse geprueft (.choe).',
    zh: ' 项有效密钥已审计并密封 (.choe)。',
    ko: '개 활성 시크릿 감사 및 봉인 완료 (.choe).',
  },
  '[GALAT] Penyegelan brankas gagal.': {
    fr: '[ERREUR] Echec du scellement du coffre.',
    de: '[FEHLER] Tresorversiegelung fehlgeschlagen.',
    zh: '[错误] 保险库密封失败。',
    ko: '[오류] 금고 봉인에 실패했습니다.',
  },
};

function localizeV10CodeGen(code: string, lang: V10Lang): string {
  let out = code;
  for (const [src, map] of Object.entries(V10_CODEGEN_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V10_CODEGEN_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V10_CODEGEN_ARCHETYPES) {
    for (const lang of V10_LANGS) {
      const id = `static-v10-cg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      const tierLabel = V10_TIER_LABELS[arch.tier][lang];
      out.push(
        makeV5Entry({
          id,
          category: 'code_gen',
          lang,
          title: `[V10 · ${tierLabel}] ${arch.title[lang]}`,
          userPrompt: arch.prompt[lang],
          intro: arch.intro[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV10CodeGen(arch.unulCode.trim(), lang),
          sourceRef: arch.sourceRef,
          summary: `V10 Multilingual (${tierLabel}) CodeGen Enki C [${lang.toUpperCase()}].`,
        })
      );
    }
  }
  return out;
})();
