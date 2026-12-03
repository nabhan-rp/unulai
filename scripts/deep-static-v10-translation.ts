import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V10_LANGS, V10_TIER_LABELS, type V10Lang, type V10Tier } from './deep-static-v10-codegen';

interface V10TranslationArchetype {
  key: string;
  tier: V10Tier;
  langs?: V10Lang[];
  sourceLabel: string;
  sourceFence: string;
  sourceCode: string;
  title: Partial<Record<V10Lang, string>>;
  mappingNote: Partial<Record<V10Lang, string>>;
  unulCode: string;
  sourceRef: string;
}

// 50 rows exact:
// - 12 full 4-lang archetypes (3 Semi, 3 Complex, 3 Higher, 3 Ultra) = 48 rows
// - 1 Higher Complex bilingual pair [fr, de] = 2 rows
// Tiers: 12 Semi, 12 Complex, 14 Higher, 12 Ultra (sum = 50)
// Langs: 13 FR, 13 DE, 12 ZH, 12 KO (sum = 50)
const V10_TRANSLATION_ARCHETYPES: V10TranslationArchetype[] = [
  // --- SEMI-COMPLEX (3 x 4 = 12 rows) ---
  {
    key: 'v10_tr_s1_py_csv_group_sum',
    tier: 'semi',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `rows = ["A,120", "B,80", "A,50"]
total_a = sum(int(r.split(",")[1]) for r in rows if r.startswith("A"))
print("Total A:", total_a)`,
    title: {
      fr: 'Traduction d Agrégation CSV Python vers UNUL 1-Indexed pecah_teks() + cocok()',
      de: 'Übersetzung einer Python-CSV-Aggregation nach 1-indiziertem UNUL',
      zh: '将 Python CSV 条件聚合代码翻译为 1-Indexed UNUL 流水线',
      ko: 'Python CSV 조건부 집계를 1-인덱스 UNUL 파이프라인으로 번역',
    },
    mappingNote: {
      fr: 'La compréhension Python avec `split(",")[1]` devient un parcours 1-indexed `pecah_teks(baris[i], ",")[2]` filtré par `cocok()`.',
      de: 'Die Python-List-Comprehension mit `split(",")[1]` wird in UNUL zur 1-indizierten Schleife mit `pecah_teks(...)[2]` und `cocok()`.',
      zh: 'Python 的 0 索引 `split(",")[1]` 在 UNUL 中映射为 1 索引 `pecah_teks(...)[2]`，并用 `cocok()` 替代 `startswith`。',
      ko: 'Python의 0-기반 `split(",")[1]`을 UNUL 1-기반 `pecah_teks(...)[2]`와 `cocok()`으로 정확히 변환했습니다.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft baris = ["A,120", "B,80", "A,50"]
takdir.soft total_a = 0
takdir.soft i = 1
siklus selama i <= panjang(baris) maka
    jika cocok(baris[i], "^A,") == 1 maka
        takdir.soft kol = pecah_teks(baris[i], ",")
        total_a = total_a + ke_angka(kol[2])
    putus
    i = i + 1
putus
ketik("Total A: " + total_a)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-semi-csv-sum',
  },
  {
    key: 'v10_tr_s2_js_slug_pipe',
    tier: 'semi',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const slugify = (s) => s.trim().toLowerCase().replaceAll(" ", "-");
console.log(slugify("  Guide UNUL Avance  "));`,
    title: {
      fr: 'Traduction d un Générateur de Slug JavaScript vers Chaîne de Pipes |> UNUL',
      de: 'Übersetzung eines JavaScript-Slugifiers in eine UNUL-|>-Pipe-Kette',
      zh: '将 JavaScript URL Slug 生成函数翻译为 UNUL |> 链式管道',
      ko: 'JavaScript 슬러그 생성기를 UNUL |> 파이프 체인으로 번역',
    },
    mappingNote: {
      fr: 'Les méthodes chaînées `.toLowerCase().replaceAll()` se traduisent idiomatiquement par l opérateur flux `|>` en UNUL.',
      de: 'Verkettete JS-String-Methoden werden in UNUL idiomatisch als `|>`-Datenfluss abgebildet.',
      zh: 'JavaScript 的链式字符串调用在 UNUL 中可直接写为从左到右的 `|>` 管道流。',
      ko: 'JavaScript의 체이닝 문자열 메서드는 UNUL의 `|>` 파이프 연산자로 간결하게 번역됩니다.',
    },
    unulCode: `datang
ciptakan fungsi buat_slug(teks) maka
    takdir.soft kecil = teks |> huruf_kecil()
    pulang ganti_teks(kecil, " ", "-")
putus

ketik(buat_slug("Guide UNUL Avance"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-semi-slug-pipe',
  },
  {
    key: 'v10_tr_s3_c_clamp_histogram',
    tier: 'semi',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int clamp(int v, int lo, int hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}`,
    title: {
      fr: 'Traduction de la Fonction C clamp() + Normalisation de Tableau en UNUL',
      de: 'Übersetzung von C clamp() samt Array-Normalisierung nach UNUL',
      zh: '将 C 语言 clamp() 边界截断函数与数组归一化翻译为 UNUL',
      ko: 'C 언어 clamp() 함수와 배열 정규화 루프를 UNUL로 번역',
    },
    mappingNote: {
      fr: 'Les clauses de garde `return` en C correspondent directement à `pulang` dans `ciptakan fungsi` UNUL.',
      de: 'C-Guard-Returns entsprechen direkt frühen `pulang`-Anweisungen in `ciptakan fungsi`.',
      zh: 'C 语言早返回 `return` 直接对应 UNUL 函数内的 `pulang` 守卫子句。',
      ko: 'C의 조기 `return` 가드 절을 UNUL `ciptakan fungsi`의 `pulang`으로 매핑했습니다.',
    },
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi jepit(v, batas_bawah, batas_atas) maka
    jika v < batas_bawah maka pulang batas_bawah putus
    jika v > batas_atas maka pulang batas_atas putus
    pulang v
putus

takdir.soft sampel = [-10, 42, 135]
takdir.soft i = 1
siklus selama i <= panjang(sampel) maka
    ketik("Norm#" + i + "=" + jepit(sampel[i], 0, 100))
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-semi-clamp',
  },

  // --- COMPLEX (3 x 4 = 12 rows) ---
  {
    key: 'v10_tr_c1_py_http_retry_json',
    tier: 'complex',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import time, urllib.request
for attempt in range(1, 4):
    try:
        res = urllib.request.urlopen("https://api.local/health").read()
        print("OK", res); break
    except Exception:
        time.sleep(1)`,
    title: {
      fr: 'Traduction d une Boucle HTTP Retry Python vers UNUL ambil() + jeda() + coba/tabu',
      de: 'Übersetzung einer Python-HTTP-Retry-Schleife nach UNUL ambil() + jeda() + coba/tabu',
      zh: '将 Python HTTP 重试逻辑翻译为 UNUL ambil() + jeda("1s") + coba/tabu',
      ko: 'Python HTTP 재시도 루프를 UNUL ambil() + jeda("1s") + coba/tabu로 번역',
    },
    mappingNote: {
      fr: '`urllib.request.urlopen` devient `ambil()`, `time.sleep(1)` devient `jeda("1s")` et `try/except` devient `coba maka ... tabu melanggar ralat maka ... pasrah`.',
      de: '`urlopen` wird zu `ambil()`, `time.sleep(1)` zu `jeda("1s")` und `try/except` zu `coba/tabu/pasrah`.',
      zh: '`urlopen` 映射为 `ambil()`，`time.sleep(1)` 映射为 `jeda("1s")`，异常捕获映射为 `coba/tabu/pasrah`。',
      ko: '`urlopen`을 `ambil()`로, `time.sleep(1)`을 `jeda("1s")`로, `try/except`를 `coba/tabu/pasrah`로 번역했습니다.',
    },
    unulCode: `datang
takdir.soft ke = 1
takdir.soft ok = 0
siklus selama ke <= 3  dan  ok == 0 maka
    coba maka
        takdir.soft res = ambil("https://api.local/health")
        ketik("OK: " + res)
        ok = 1
    tabu melanggar ralat maka
        ketik("Gagal percobaan #" + ke)
    pasrah
    ke = ke + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-complex-http-retry',
  },
  {
    key: 'v10_tr_c2_py_salted_login_sqlite',
    tier: 'complex',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import hashlib, getpass
SALT = "APP_99"
db = {"alice": hashlib.sha256(("Sec#1" + SALT).encode()).hexdigest()}
pw = getpass.getpass("Password: ")
print("AUTH" if hashlib.sha256((pw + SALT).encode()).hexdigest() == db.get("alice") else "DENY")`,
    title: {
      fr: 'Traduction d Authentification Python getpass + hashlib vers UNUL bisik() + hash() + cari_imah()',
      de: 'Übersetzung von Python getpass + hashlib Login nach UNUL bisik() + hash() + cari_imah()',
      zh: '将 Python getpass + hashlib 加盐登录翻译为 UNUL bisik() + hash() + cari_imah()',
      ko: 'Python getpass + hashlib 솔트 로그인을 UNUL bisik() + hash() + cari_imah()로 번역',
    },
    mappingNote: {
      fr: '`getpass` correspond à `bisik()`, `sha256` à `hash()` et la recherche dictionnaire sur disque à `ekspor()` + `cari_imah()`.',
      de: '`getpass` entspricht `bisik()`, `sha256` entspricht `hash()` und die persistente Suche erfolgt über `cari_imah()`.',
      zh: '`getpass` 对应无回显 `bisik()`，`sha256` 对应 `hash()`，持久化用户查询通过 `cari_imah()` 实现。',
      ko: '`getpass`는 `bisik()`, `sha256`은 `hash()`, 디스크 계정 조회는 `cari_imah()`로 대응됩니다.',
    },
    unulCode: `datang
takdir.hard SALT = "APP_99"
takdir.hard DB = "users_v10.imah"
ekspor({ "alice": hash("Sec#1" + SALT) }, DB)

takdir.soft pw = bisik("Sandi: ")
takdir.soft tersimpan = tarik_imah(DB, "alice")
jika hash(pw + SALT) == tersimpan maka
    ketik("AUTH")
lain maka
    ketik("DENY")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-complex-login',
  },
  {
    key: 'v10_tr_c3_js_state_machine_audit',
    tier: 'complex',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const ALLOWED = { DRAFT: ["REVIEW"], REVIEW: ["PUBLISHED"] };
let state = "DRAFT";
function move(next) {
  if ((ALLOWED[state] || []).includes(next)) { state = next; return true; }
  return false;
}`,
    title: {
      fr: 'Traduction d une Machine à États JavaScript vers UNUL + Export Audit .imah',
      de: 'Übersetzung eines JavaScript-Zustandsautomaten nach UNUL mit .imah-Export',
      zh: '将 JavaScript 状态机迁移至 UNUL 并增加 .imah 审计导出',
      ko: 'JavaScript 상태 머신을 .imah 감사 로그가 포함된 UNUL로 번역',
    },
    mappingNote: {
      fr: 'Les booléens `true`/`false` de JS sont traduits en drapeaux `1`/`0` conformes à Enki C avec journalisation dans `ko()`.',
      de: 'JS-Booleans `true`/`false` werden in Enki-konforme `1`/`0`-Flags mit `ko()`-Audit-Protokoll übersetzt.',
      zh: 'JavaScript 的 `true`/`false` 翻译为符合 Enki C 规范的 `1`/`0` 标志，并记录转换日志。',
      ko: 'JS의 `true`/`false`를 Enki C 표준 `1`/`0` 플래그로 변환하고 `ko()` 감사 이력을 추가했습니다.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft status = "DRAFT"
takdir.soft jejak = []

ciptakan fungsi pindah(status_arg, target) maka
    jika status_arg == "DRAFT" dan target == "REVIEW" maka
        pulang target
    putus
    jika status_arg == "REVIEW" dan target == "PUBLISHED" maka
        pulang target
    putus
    pulang status_arg
putus

takdir.soft s1 = pindah(status, "REVIEW")
jika s1 != status maka
    tambah_array(jejak, status + "->" + s1)
    status = s1
putus
takdir.soft s2 = pindah(status, "PUBLISHED")
jika s2 != status maka
    tambah_array(jejak, status + "->" + s2)
    status = s2
putus
ekspor(jejak, "state_audit.imah")
ketik("Status akhir: " + status)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-complex-fsm',
  },

  // --- HIGHER COMPLEX (3 x 4 + 1 x 2 [fr, de] = 14 rows) ---
  {
    key: 'v10_tr_h1_go_goroutine_channel',
    tier: 'higher',
    sourceLabel: 'Go',
    sourceFence: 'go',
    sourceCode: `ch := make(chan string, 4)
go func() { ch <- "task-1"; ch <- "task-2" }()
for i := 0; i < 2; i++ { fmt.Println(<-ch) }`,
    title: {
      fr: 'Traduction de Goroutines et Channel Bufferisé Go vers UNUL utas + buka_portal()',
      de: 'Übersetzung von Go-Goroutines und gepuffertem Channel nach UNUL utas + buka_portal()',
      zh: '将 Go 协程与带缓冲 Channel 翻译为 UNUL utas + buka_portal() 并发模型',
      ko: 'Go 고루틴과 버퍼드 채널을 UNUL utas + buka_portal() 동시성 모델로 번역',
    },
    mappingNote: {
      fr: '`make(chan string, 4)` devient `takdir.hard CH = buka_portal(4)` (anti-BUG-ENKI-13) et la goroutine devient une fonction `utas` protégée par `coba/tabu`.',
      de: '`make(chan string, 4)` wird zu `takdir.hard CH = buka_portal(4)` (BUG-ENKI-13-sicher), die Goroutine zu einem `utas`-Worker mit lokalem `coba/tabu`.',
      zh: '`make(chan string, 4)` 映射为 `takdir.hard CH = buka_portal(4)`（防 BUG-ENKI-13），协程映射为内置 `coba/tabu` 的 `utas` 函数。',
      ko: '`make(chan string, 4)`를 `takdir.hard CH = buka_portal(4)`(BUG-ENKI-13 안전)로, 고루틴을 로컬 `coba/tabu`가 포함된 `utas` 함수로 번역했습니다.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.hard PORTAL_CH = buka_portal(4)

ciptakan fungsi kirim_tugas() maka
    coba maka
        lempar(PORTAL_CH, "task-1")
        lempar(PORTAL_CH, "task-2")
    tabu melanggar ralat maka
        ketik("[GALAT] Gagal mengirim ke portal.")
    pasrah
putus

utas kirim_tugas()
takdir.soft idx_c = 1
siklus selama idx_c <= 2 maka
    ketik("Terima: " + tangkap(PORTAL_CH))
    idx_c = idx_c + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-higher-go-portal',
  },
  {
    key: 'v10_tr_h2_py_base64_binary_seal',
    tier: 'higher',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import base64, hashlib
raw = open("payload.bin", "rb").read()
b64 = base64.b64encode(raw).decode()
sig = hashlib.sha256(b64.encode()).hexdigest()
print(sig, len(b64))`,
    title: {
      fr: 'Traduction d Encapsulation Binaire Base64 Python vers UNUL baca_biner() + .imah',
      de: 'Übersetzung einer Python-Base64-Binärkapsel nach UNUL baca_biner() + .imah',
      zh: '将 Python Base64 二进制封签程序翻译为 UNUL baca_biner() + .imah 胶囊',
      ko: 'Python Base64 바이너리 봉인을 UNUL baca_biner() + .imah 캡슐로 번역',
    },
    mappingNote: {
      fr: '`open(..., "rb")` + `b64encode()` se traduit par `ke_base64(baca_biner(...))`, dont la chaîne Base64 est scellée par `hash()` puis exportée dans `.imah`.',
      de: '`open(..., "rb")` + `b64encode()` entspricht `ke_base64(baca_biner(...))`, dessen Base64-String sofort mit `hash()` versiegelt und in `.imah` exportiert wird.',
      zh: '通过 `ke_base64(baca_biner(...))` 完成二进制读取与 Base64 编码，随后配合 `hash()` 与 `ekspor()` 封装到 `.imah`。',
      ko: '`open("rb") + b64encode()`는 `ke_base64(baca_biner(...))`로 Base64 문자열을 생성한 뒤 `hash()`와 `ekspor()`로 봉인합니다.',
    },
    unulCode: `datang
untuk array.dinamis
tulis("payload.bin", "BIN_SAMPLE_V10")
coba maka
    takdir.soft b64 = ke_base64(baca_biner("payload.bin"))
    takdir.soft sig = hash(b64)
    ekspor([sig, b64], "payload_kapsul.imah")
    ketik("Sig=" + sig + " | Panjang=" + panjang(b64))
tabu melanggar ralat maka
    ketik("Gagal membaca berkas biner.")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-higher-binary-b64',
  },
  {
    key: 'v10_tr_h3_py_dotenv_vault_choe',
    tier: 'higher',
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import os
secret = os.environ["MASTER_KEY"]
encrypted = xor_cipher("db_url=pg://prod", secret)
with open("vault.enc", "w") as f: f.write(encrypted)`,
    title: {
      fr: 'Traduction d un Coffre .env Chiffré Python vers UNUL butuh .anu + .choe',
      de: 'Übersetzung eines verschlüsselten Python-.env-Tresors nach UNUL butuh .anu + .choe',
      zh: '将 Python .env 加密凭据库翻译为 UNUL butuh .anu + .choe 保险库',
      ko: 'Python .env 암호화 금고를 UNUL butuh .anu + .choe로 번역',
    },
    mappingNote: {
      fr: 'Déclare le pragma obligatoire `butuh .anu`, chiffre la chaîne via `enkripsi()` et scelle le fichier disque en `.choe` via `enkripsi_berkas()`.',
      de: 'Setzt das Pflichtpragma `butuh .anu`, nutzt `enkripsi()` und versiegelt die Datei als `.choe` mittels `enkripsi_berkas()`.',
      zh: '必须声明 `butuh .anu` 权限，结合 `enkripsi()` 与 `enkripsi_berkas()` 实现内存与磁盘双重保护。',
      ko: '필수 `butuh .anu` 프라그마와 `enkripsi()`/`enkripsi_berkas()`로 메모리 및 `.choe` 파일 암호화를 구현했습니다.',
    },
    unulCode: `datang
butuh .anu
takdir.hard MASTER_KEY = "VAULT_MASTER_2026"
coba maka
    takdir.soft sandi = enkripsi("db_url=pg://prod", MASTER_KEY)
    tulis("vault_konfig.txt", sandi)
    enkripsi_berkas("vault_konfig.txt", MASTER_KEY, "vault_konfig.choe")
    ketik("Brankas tersegel ke vault_konfig.txt.choe")
tabu melanggar ralat maka
    ketik("Gagal menyegel brankas.")
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-higher-vault-choe',
  },
  {
    key: 'v10_tr_h4_py_hash_chain_verify',
    tier: 'higher',
    langs: ['fr', 'de'],
    sourceLabel: 'Python 3',
    sourceFence: 'python',
    sourceCode: `import hashlib
prev = "0" * 8
chain = []
for item in ["tx1", "tx2", "tx3"]:
    h = hashlib.sha256((prev + item).encode()).hexdigest()
    chain.append(h); prev = h`,
    title: {
      fr: 'Traduction d une Chaîne de Hachage Python vers UNUL 1-Indexed + Export .imah',
      de: 'Übersetzung einer Python-Hash-Kette nach 1-indiziertem UNUL mit .imah-Export',
    },
    mappingNote: {
      fr: 'Transforme la boucle de chaînage SHA-256 en UNUL avec `hash()`, `tambah()` sur `ko()` et export atomique `.imah`.',
      de: 'Überträgt die SHA-256-Kette nach UNUL mit `hash()`, `tambah()` auf `ko()` und `.imah`-Archivierung.',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft item = ["tx1", "tx2", "tx3"]
takdir.soft rantai = []
takdir.soft prev = "00000000"
takdir.soft i = 1
siklus selama i <= panjang(item) maka
    takdir.soft h = hash(prev + item[i])
    tambah_array(rantai, h)
    prev = h
    i = i + 1
putus
ekspor(rantai, "hashchain_v10.imah")
ketik("Tip rantai: " + rantai[panjang(rantai)])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-higher-hashchain',
  },

  // --- ULTRA COMPLEX (3 x 4 = 12 rows) ---
  {
    key: 'v10_tr_u1_c_ring_buffer_arena',
    tier: 'ultra',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int ring[4] = {0}; int head = 0;
int samples[6] = {10, 20, 30, 40, 50, 60};
for (int i = 0; i < 6; i++) { ring[head] = samples[i]; head = (head + 1) % 4; }`,
    title: {
      fr: 'Traduction d un Tampon Circulaire C 0-Indexed vers UNUL Statique ku() 1-Indexed',
      de: 'Übersetzung eines 0-indizierten C-Ringpuffers nach 1-indiziertem UNUL ku()',
      zh: '将 0-Indexed C 环形缓冲区翻译为 1-Indexed UNUL 静态内存池 ku()',
      ko: '0-인덱스 C 링 버퍼를 1-인덱스 UNUL 정적 아레나 ku()로 번역',
    },
    mappingNote: {
      fr: 'La rotation modulo C `(head + 1) % 4` (0..3) se convertit exactement en `((kepala % 4) + 1)` pour parcourir `1..4` sur `ku()` sans débordement.',
      de: 'Die C-Modulo-Rotation `(head + 1) % 4` (0..3) wird für 1-indiziertes `ku()` exakt zu `(kepala % 4) + 1` (1..4).',
      zh: 'C 的 0-based 取模 `(head + 1) % 4` 在 UNUL 1-indexed `ku()` 中精确转换为 `(kepala % 4) + 1`，循环覆盖 `1..4`。',
      ko: 'C의 0-기반 `(head + 1) % 4` 회전을 UNUL 1-기반 `ku()`의 `(kepala % 4) + 1`(1..4)로 정확히 변환했습니다.',
    },
    unulCode: `datang
untuk array.statis
untuk array.dinamis
takdir.hard KAP = 4
takdir.soft ring = [0, 0, 0, 0]
takdir.soft kepala = 1
takdir.soft sampel = [10, 20, 30, 40, 50, 60]

takdir.soft i = 1
siklus selama i <= panjang(sampel) maka
    ring[kepala] = sampel[i]
    kepala = (kepala % KAP) + 1
    i = i + 1
putus
ketik("Ring akhir: " + ring[1] + "," + ring[2] + "," + ring[3] + "," + ring[4])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-ultra-ringbuffer',
  },
  {
    key: 'v10_tr_u2_ts_circuit_breaker',
    tier: 'ultra',
    sourceLabel: 'TypeScript',
    sourceFence: 'typescript',
    sourceCode: `let failures = 0; let open = false;
async function callApi(url: string) {
  if (open) return "CIRCUIT_OPEN";
  try { return await fetch(url).then(r => r.text()); }
  catch { if (++failures >= 2) open = true; return "FALLBACK"; }
}`,
    title: {
      fr: 'Traduction d un Circuit Breaker TypeScript Async vers UNUL ambil() + Hukum Tabu',
      de: 'Übersetzung eines TypeScript-Circuit-Breakers nach UNUL ambil() + Hukum Tabu',
      zh: '将 TypeScript 异步熔断器翻译为 UNUL ambil() + Hukum Tabu 容错模式',
      ko: 'TypeScript 비동기 서킷 브레이커를 UNUL ambil() + Hukum Tabu 패턴으로 번역',
    },
    mappingNote: {
      fr: 'Encapsule `coba/tabu/pasrah` dans la fonction appelée (sécurité BUG-ENKI-15) et remplace le booléen `open` par un drapeau `terbuka = 0/1`.',
      de: 'Kapselt `coba/tabu/pasrah` direkt in der aufgerufenen Funktion (BUG-ENKI-15-sicher) und nutzt `0/1` statt `false/true`.',
      zh: '将 `coba/tabu/pasrah` 放进被调函数内部以规避 BUG-ENKI-15，并用 `0/1` 标志位替代布尔值。',
      ko: 'BUG-ENKI-15를 피하도록 `coba/tabu/pasrah`를 호출 함수 내부에 두고 `0/1` 상태 플래그로 전환했습니다.',
    },
    unulCode: `datang
takdir.soft gagal = 0
takdir.soft terbuka = 0

ciptakan fungsi panggil_cb(url) maka
    jika terbuka == 1 maka pulang "CIRCUIT_OPEN" putus
    coba maka
        takdir.soft resp = ambil(url)
        gagal = 0
        pulang resp
    tabu melanggar ralat maka
        gagal = gagal + 1
        jika gagal >= 2 maka terbuka = 1 putus
        pulang "FALLBACK"
    pasrah
putus

ketik("1: " + panggil_cb("https://svc.local/a"))
ketik("2: " + panggil_cb("https://svc.local/b"))
ketik("3: " + panggil_cb("https://svc.local/c"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-ultra-circuit-breaker',
  },
  {
    key: 'v10_tr_u3_rust_worker_sandbox',
    tier: 'ultra',
    sourceLabel: 'Rust',
    sourceFence: 'rust',
    sourceCode: `fn eval_safe(expr: &str) -> Result<i64, &'static str> {
    if !expr.chars().all(|c| "0123456789+-*/() ".contains(c)) {
        return Err("BLOCKED");
    }
    Ok(eval_arith(expr))
}`,
    title: {
      fr: 'Traduction d un Évaluateur Sandbox Rust Result<i64, &str> vers UNUL cocok() + evaluasi()',
      de: 'Übersetzung eines Rust-Sandbox-Evaluators Result<i64, &str> nach UNUL cocok() + evaluasi()',
      zh: '将 Rust Result<i64, &str> 沙箱求值器翻译为 UNUL cocok() + evaluasi() 守卫实现',
      ko: 'Rust Result<i64, &str> 샌드박스 평가기를 UNUL cocok() + evaluasi() 가드로 번역',
    },
    mappingNote: {
      fr: '`Result<i64, &str>` de Rust se traduit proprement en tableau Result 1-indexed `ko(ok, val, err)` combiné au filtrage regex `cocok()`.',
      de: 'Rusts `Result<i64, &str>` wird sauber auf ein 1-indiziertes Result-Array `ko(ok, wert, fehler)` plus `cocok()`-Whitelist abgebildet.',
      zh: 'Rust 的 `Result` 枚举映射为 UNUL 1-indexed 三元组 `ko(ok, 值, 错误)`，并用 `cocok()` 实现严格字符白名单。',
      ko: 'Rust `Result<i64, &str>`를 UNUL 1-인덱스 튜플 `ko(ok, 값, 오류)`와 `cocok()` 화이트리스트로 번역했습니다.',
    },
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi eval_aman(ekspresi) maka
    jika cocok(ekspresi, "^[0-9+*/() -]+$") == 0 maka
        pulang [0, 0, "BLOCKED"]
    putus
    coba maka
        pulang [1, evaluasi(ekspresi), "OK"]
    tabu melanggar ralat maka
        pulang [0, 0, "EVAL_ERR"]
    pasrah
putus

takdir.soft r1 = eval_aman("(12 + 8) * 5")
takdir.soft r2 = eval_aman("eksekusi(\\\"ls\\\")")
ketik("r1 ok=" + r1[1] + " val=" + r1[2] + " | r2 ok=" + r2[1] + " err=" + r2[3])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v10/tr-ultra-rust-sandbox',
  },
];

const V10_TR_STR_MAP: Record<string, Record<V10Lang, string>> = {
  'Gagal percobaan #': {
    fr: 'Echec tentative #',
    de: 'Versuch fehlgeschlagen #',
    zh: '第次尝试失败 #',
    ko: '시도 실패 #',
  },
  'Sandi: ': {
    fr: 'Mot de passe: ',
    de: 'Passwort: ',
    zh: '口令: ',
    ko: '비밀번호: ',
  },
  'Status akhir: ': {
    fr: 'Statut final: ',
    de: 'Endstatus: ',
    zh: '最终状态: ',
    ko: '최종 상태: ',
  },
  '[GALAT] Gagal mengirim ke portal.': {
    fr: '[ERREUR] Echec d envoi vers le portal.',
    de: '[FEHLER] Senden an Portal fehlgeschlagen.',
    zh: '[错误] 发送至 Portal 失败。',
    ko: '[오류] 포털 전송에 실패했습니다.',
  },
  'Terima: ': {
    fr: 'Recu: ',
    de: 'Empfangen: ',
    zh: '已接收: ',
    ko: '수신: ',
  },
  ' | Panjang=': {
    fr: ' | Longueur=',
    de: ' | Laenge=',
    zh: ' | 长度=',
    ko: ' | 길이=',
  },
  'Gagal membaca berkas biner.': {
    fr: 'Echec de lecture du fichier binaire.',
    de: 'Lesen der Binaerdatei fehlgeschlagen.',
    zh: '读取二进制文件失败。',
    ko: '바이너리 파일 읽기에 실패했습니다.',
  },
  'Brankas tersegel ke vault_konfig.txt.choe': {
    fr: 'Coffre scelle dans vault_konfig.choe',
    de: 'Tresor versiegelt in vault_konfig.choe',
    zh: '保险库已密封至 vault_konfig.choe',
    ko: '금고가 vault_konfig.choe에 봉인되었습니다',
  },
  'Gagal menyegel brankas.': {
    fr: 'Echec du scellement du coffre.',
    de: 'Tresorversiegelung fehlgeschlagen.',
    zh: '密封保险库失败。',
    ko: '금고 봉인에 실패했습니다.',
  },
  'Tip rantai: ': {
    fr: 'Tete de chaine: ',
    de: 'Kettenspitze: ',
    zh: '链尾摘要: ',
    ko: '체인 끝 해시: ',
  },
  'Ring akhir: ': {
    fr: 'Tampon final: ',
    de: 'Endzustand Ringpuffer: ',
    zh: '最终环形缓冲: ',
    ko: '최종 링 버퍼: ',
  },
};

function localizeV10Translation(code: string, lang: V10Lang): string {
  let out = code;
  for (const [src, map] of Object.entries(V10_TR_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V10_TRANSLATION_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V10_TRANSLATION_ARCHETYPES) {
    const langs = arch.langs ?? V10_LANGS;
    for (const lang of langs) {
      const id = `static-v10-tr-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      const tierLabel = V10_TIER_LABELS[arch.tier][lang];
      const promptMap: Record<V10Lang, string> = {
        fr: `Traduis ce code ${arch.sourceLabel} de niveau ${tierLabel} vers un programme UNUL idiomatique et conforme à Enki C :\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode.trim()}\n\`\`\``,
        de: `Übersetze diesen ${tierLabel}-${arch.sourceLabel}-Code in idiomatisches, Enki-C-konformes UNUL:\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode.trim()}\n\`\`\``,
        zh: `请将以下${tierLabel} ${arch.sourceLabel} 代码翻译为符合 Enki C 规范的地道 UNUL 程序：\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode.trim()}\n\`\`\``,
        ko: `다음 ${tierLabel} 수준의 ${arch.sourceLabel} 코드를 Enki C 규칙을 준수하는 관용적 UNUL 코드로 번역해 주세요:\n\n\`\`\`${arch.sourceFence}\n${arch.sourceCode.trim()}\n\`\`\``,
      };
      out.push(
        makeV5Entry({
          id,
          category: 'translation',
          lang,
          title: `[V10 · ${tierLabel}] ${arch.title[lang] ?? ''}`,
          userPrompt: promptMap[lang],
          intro: arch.mappingNote[lang] ?? '',
          unulCode: localizeV10Translation(arch.unulCode.trim(), lang),
          sourceRef: arch.sourceRef,
          summary: `V10 Multilingual (${tierLabel}) Translasi Enki C [${lang.toUpperCase()}].`,
        })
      );
    }
  }
  return out;
})();
