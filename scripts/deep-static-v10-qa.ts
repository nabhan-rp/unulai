import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V10_LANGS, V10_TIER_LABELS, type V10Lang, type V10Tier } from './deep-static-v10-codegen';

interface V10QaArchetype {
  key: string;
  tier: V10Tier;
  langs?: V10Lang[];
  title: Partial<Record<V10Lang, string>>;
  question: Partial<Record<V10Lang, string>>;
  answer: Partial<Record<V10Lang, string>>;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

// 30 rows exact:
// - 6 full 4-lang archetypes (1 Semi, 1 Complex, 2 Higher, 2 Ultra) = 24 rows (6 FR, 6 DE, 6 ZH, 6 KO)
// - 3 bilingual pairs = 6 rows:
//     * 1 Semi [zh, ko] (+2) -> Semi total = 6
//     * 1 Complex [fr, de] (+2) -> Complex total = 6
//     * 1 Ultra [zh, ko] (+2) -> Ultra total = 10
// Higher total = 8
// Lang totals: 7 FR, 7 DE, 8 ZH, 8 KO (sum = 30)
const V10_QA_ARCHETYPES: V10QaArchetype[] = [
  // --- SEMI-COMPLEX (4 + 2 = 6 rows) ---
  {
    key: 'v10_qa_s1_pragma_arena_memory',
    tier: 'semi',
    title: {
      fr: 'Arbitrage entre Pragma untuk array.statis (Arena 5 Mo) et untuk array.dinamis',
      de: 'Architekturwahl: Pragma untuk array.statis (5-MB-Arena) vs. untuk array.dinamis',
      zh: '静态内存池 untuk array.statis（5MB Arena）与动态数组 untuk array.dinamis 的权衡',
      ko: '정적 아레나 untuk array.statis(5MB)와 동적 배열 untuk array.dinamis 선택 전략',
    },
    question: {
      fr: 'Quand combiner `untuk array.statis` (`ku()`) et `untuk array.dinamis` (`ko()`) dans un service UNUL semi-complexe, et que se passe-t-il si un pragma manque ?',
      de: 'Wann sollte man `untuk array.statis` (`ku()`) mit `untuk array.dinamis` (`ko()`) in einem UNUL-Dienst kombinieren, und was passiert bei fehlendem Pragma?',
      zh: '在半复杂 UNUL 服务中何时应同时启用 `untuk array.statis`（`ku()`）与 `untuk array.dinamis`（`ko()`）？缺少声明会触发什么错误？',
      ko: '세미 복잡 UNUL 서비스에서 `untuk array.statis`(`ku()`)와 `untuk array.dinamis`(`ko()`)를 언제 함께 써야 하며, 프라그마 누락 시 어떤 오류가 발생하나요?',
    },
    answer: {
      fr: 'Enki active les sous-systèmes mémoire uniquement à la demande : sans pragma explicite en tête de `datang`, l appel à `ko()` ou `ku()` déclenche immédiatement un Kiamat *Sihir Array Tertidur*. Utilisez `ku()` pour les tampons circulaires ou tables de constantes de taille fixe (allocation dans l arène statique 5 Mo) et `ko()` pour les collections à taille variable (résultats filtrés, files d événements). Les deux pragmas peuvent coexister proprement dans un même fichier.',
      de: 'Enki aktiviert Array-Subsysteme strikt per Opt-in: Fehlt das Pragma nach `datang`, löst `ko()` oder `ku()` sofort den Kiamat *Sihir Array Tertidur* aus. Verwende `ku()` für Ringpuffer und fixe Lookup-Tabellen in der 5-MB-Arena und `ko()` für dynamisch wachsende Listen. Beide Pragmas lassen sich problemlos gemeinsam deklarieren.',
      zh: 'Enki 引擎按需启用数组内存子系统：若在 `datang` 顶部漏写对应 pragma，调用 `ko()` 或 `ku()` 会立即触发 *Sihir Array Tertidur* Kiamat 错误。固定长度的环形缓冲区或常量查表应使用 `ku()`（位于 5MB 静态 Arena），而动态增删队列或过滤结果则使用 `ko()`；两者可在同一脚本顶部同时声明。',
      ko: 'Enki 엔진은 명시적 프라그마가 없으면 `ko()`/`ku()` 호출 즉시 *Sihir Array Tertidur* Kiamat 오류를 발생시킵니다. 고정 크기 링 버퍼·조회 테이블에는 `ku()`(5MB 정적 아레나), 가변 큐·필터링 결과에는 `ko()`를 사용하며 두 프라그마는 한 파일에 함께 선언할 수 있습니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/qa-semi-pragma-arena',
  },
  {
    key: 'v10_qa_s2_unll_module_boundaries',
    tier: 'semi',
    langs: ['zh', 'ko'],
    title: {
      zh: '设计可复用 .unll 业务库的边界规范与无副作用原则',
      ko: '재사용 가능한 .unll 라이브러리 모듈 경계 설계와 무부작용 원칙',
    },
    question: {
      zh: '拆分半复杂 UNUL 工程为多个 `.unll` 模块时，为什么严禁包含 `datang...pergi` 或顶层交互调用？',
      ko: '세미 복잡 UNUL 프로젝트를 여러 `.unll` 모듈로 분리할 때 `datang...pergi`나 최상위 대화형 호출을 금지하는 이유는 무엇인가요?',
    },
    answer: {
      zh: '`sowan "lib/modul.unll"` 会将库文件内容直接注入主脚本执行上下文。若 `.unll` 中出现 `datang` 或 `pergi`，会破坏主程序的生命周期边界并导致解析器提前中止；若包含顶层 `tanya()` 等副作用，则会在加载阶段阻塞自动化测试。最佳实践是 `.unll` 仅保留纯函数 `ciptakan fungsi ... putus` 与只读常量。',
      ko: '`sowan "lib/modul.unll"`은 라이브러리 코드를 호출자 실행 컨텍스트에 직접 주입합니다. `.unll` 내부에 `datang`/`pergi`가 있으면 프로그램 경계가 충돌하고, 최상위 `tanya()` 같은 부작용이 있으면 자동화 테스트가 중단됩니다. `.unll`에는 순수 함수(`ciptakan fungsi ... putus`)와 읽기 전용 상수만 두어야 합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/qa-semi-unll-boundaries',
  },

  // --- COMPLEX (4 + 2 = 6 rows) ---
  {
    key: 'v10_qa_c1_choe_vs_anu_security',
    tier: 'complex',
    title: {
      fr: 'Modèle de Menace : Séparation des Responsabilités entre .imah, .choe et butuh .anu',
      de: 'Bedrohungsmodell: Aufgabentrennung zwischen .imah, .choe und butuh .anu',
      zh: '安全威胁建模：.imah、.choe 与 butuh .anu 三层存储边界划分',
      ko: '위협 모델링: .imah, .choe, butuh .anu 3계층 보안 저장소 경계 설계',
    },
    question: {
      fr: 'Dans une application UNUL complexe manipulant des données utilisateur et des clés API, comment répartir les données entre `.imah`, `.choe` et `butuh .anu` ?',
      de: 'Wie trennt man in einer komplexen UNUL-Anwendung Fachdaten, verschlüsselte Exporte und API-Schlüssel sauber zwischen `.imah`, `.choe` und `butuh .anu`?',
      zh: '在同时处理业务记录与 API 密钥的复杂 UNUL 应用中，如何合理划分 `.imah`、`.choe` 和 `butuh .anu` 的职责边界？',
      ko: '사용자 데이터와 API 키를 함께 다루는 복잡한 UNUL 앱에서 `.imah`, `.choe`, `butuh .anu`의 역할을 어떻게 분리해야 하나요?',
    },
    answer: {
      fr: 'Appliquez une séparation en 3 couches : (1) **`.imah`** stocke l état applicatif structuré non secret (catalogues, files hors-ligne, hash salés) après filtrage anti-BUG-ENKI-10 pour les fichiers externes. (2) **`.choe`** (`enkripsi_berkas()`) scelle les exports ou journaux d audit portables destinés au disque ou au transfert. (3) **`butuh .anu`** isole les secrets maîtres et jetons API immuables qui ne doivent jamais être sérialisés en clair dans un fichier `.imah`.',
      de: 'Nutze ein 3-Schichten-Modell: (1) **`.imah`** hält strukturierte, nicht-geheime Anwendungsdaten (Kataloge, Offline-Queues, gesalzene Hashes) — bei externen Dateien stets nach BUG-ENKI-10-Vorprüfung. (2) **`.choe`** (`enkripsi_berkas()`) versiegelt transportable Backups und Audit-Logs. (3) **`butuh .anu`** schützt unveränderliche Master-Secrets und API-Keys, die niemals im Klartext in `.imah` landen dürfen.',
      zh: '推荐采用三层安全架构：(1) **`.imah`** 存放结构化业务状态、离线队列与加盐摘要（外部来源必须先做防 BUG-ENKI-10 文本扫描）；(2) **`.choe`**（`enkripsi_berkas()`）用于落盘或传输的加密备份与审计日志；(3) **`butuh .anu`** 专用于隔离主密钥与 API 凭据，绝不以明文写入 `.imah`。',
      ko: '3계층 분리 전략을 적용하세요: (1) **`.imah`**는 비기밀 구조화 데이터·오프라인 큐·솔트 해시를 저장하며(외부 파일은 BUG-ENKI-10 사전 검사 필수), (2) **`.choe`**(`enkripsi_berkas()`)는 백업과 감사 로그를 암호화 봉인하고, (3) **`butuh .anu`**는 절대 `.imah`에 평문으로 저장하면 안 되는 마스터 시크릿과 API 키를 격리합니다.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/qa-complex-security-layers',
  },
  {
    key: 'v10_qa_c2_cari_imah_memory_scaling',
    tier: 'complex',
    langs: ['fr', 'de'],
    title: {
      fr: 'Optimisation Mémoire : cari_imah() vs impor() sur des Archives Volumineuses',
      de: 'Speicheroptimierung: cari_imah() vs. impor() bei großen .imah-Archiven',
    },
    question: {
      fr: 'Pourquoi `impor()` finit-il par saturer la RAM Enki sur un gros journal `.imah`, et comment architecturer un index sélectif avec `cari_imah()` ?',
      de: 'Warum belastet `impor()` bei großen `.imah`-Dateien den Enki-RAM stark, und wie entwirft man selektive Abfragen mit `cari_imah()`?',
    },
    answer: {
      fr: '`impor()` désérialise l intégralité de la structure `.imah` en RAM Enki d un seul bloc, ce qui convient aux configurations (< 500 entrées) mais pénalise les archives de plusieurs milliers de lignes. Pour les lookups par identifiant (authentification, factures), partitionnez les clés par préfixe et interrogez uniquement l enregistrement ciblé via `cari_imah(db, cle)` afin de garder l empreinte mémoire constante.',
      de: '`impor()` lädt die gesamte `.imah`-Struktur auf einmal in den Enki-RAM. Bei tausenden Einträgen steigt der Speicherverbrauch linear. Für gezielte Lookups (Login-Hashes, Einzelrechnungen) nutze `cari_imah(db, schluessel)` und partitioniere sehr große Archive nach Zeitraum oder Präfix, um konstanten RAM-Verbrauch zu halten.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/qa-complex-cari-imah-scale',
  },

  // --- HIGHER COMPLEX (4 + 4 = 8 rows) ---
  {
    key: 'v10_qa_h1_concurrency_portal_isolation',
    tier: 'higher',
    title: {
      fr: 'Conception Concurrente Sûre avec utas, buka_portal() et Contournement BUG-ENKI-13/15',
      de: 'Sicheres Nebenläufigkeitsdesign mit utas, buka_portal() und BUG-ENKI-13/15-Schutz',
      zh: 'utas 与 buka_portal() 高并发设计及 BUG-ENKI-13/15 故障隔离模式',
      ko: 'utas·buka_portal() 고동시성 설계 및 BUG-ENKI-13/15 장애 격리 패턴',
    },
    question: {
      fr: 'Quelles règles architecturales rendent un pipeline multi-threads `utas` + `buka_portal()` fiable sur Enki C malgré BUG-ENKI-13 et BUG-ENKI-15 ?',
      de: 'Welche Architekturregeln machen eine `utas` + `buka_portal()`-Pipeline auf Enki C trotz BUG-ENKI-13 und BUG-ENKI-15 produktionssicher?',
      zh: '在 Enki C 尚未完全修复 BUG-ENKI-13 与 BUG-ENKI-15 的情况下，如何保证 `utas` + `buka_portal()` 多线程流水线稳定运行？',
      ko: 'Enki C의 BUG-ENKI-13과 BUG-ENKI-15 환경에서도 `utas` + `buka_portal()` 멀티스레드 파이프라인을 안정적으로 운영하는 설계 원칙은 무엇인가요?',
    },
    answer: {
      fr: 'Appliquez trois invariants stricts : (1) Déclarez chaque handle de canal avec **`takdir.hard PORTAL = buka_portal(N)`** pour empêcher toute réassignation accidentelle pendant que les threads lisent le descripteur (BUG-ENKI-13). (2) Placez **`coba maka ... tabu melanggar ralat maka ... tebus maka ... pasrah`** directement dans le corps de chaque fonction worker `utas` car les Kiamat ne remontent pas au cadre parent (BUG-ENKI-15). (3) Préfixez les variables locales par worker (`idx_p`, `idx_k`) pour éviter toute fuite de portée (BUG-ENKI-17).',
      de: 'Halte drei Invarianten ein: (1) Sperre jedes Portal-Handle mit **`takdir.hard PORTAL = buka_portal(N)`** gegen Überschreiben zur Laufzeit (BUG-ENKI-13). (2) Umschließe den gesamten Körper jeder `utas`-Worker-Funktion mit **`coba maka ... tabu melanggar ralat maka ... pasrah`**, da Kiamat nicht über `ram->induk` propagieren (BUG-ENKI-15). (3) Vergib eindeutige Lokalnamen pro Worker gegen Scope-Kollisionen (BUG-ENKI-17).',
      zh: '必须遵守三条工程不变量：(1) 使用 **`takdir.hard PORTAL = buka_portal(N)`** 锁定通道句柄，防止并发期间被覆写（规避 BUG-ENKI-13）；(2) 在每个 `utas` 工作函数内部直接放置 **`coba maka ... tabu melanggar ralat maka ... tebus maka ... pasrah`**，避免异常无法跨栈帧传播（规避 BUG-ENKI-15）；(3) 为不同工作线程的局部变量加独立后缀（如 `seq_p`、`seq_k`），防止作用域泄漏（规避 BUG-ENKI-17）。',
      ko: '세 가지 불변 규칙을 지키세요: (1) 모든 포털 핸들을 **`takdir.hard PORTAL = buka_portal(N)`**으로 잠가 런타임 덮어쓰기를 방지(BUG-ENKI-13), (2) 예외가 상위 프레임으로 전파되지 않으므로 각 `utas` 워커 함수 내부에 **`coba maka ... tabu melanggar ralat maka ... pasrah`**를 직접 배치(BUG-ENKI-15), (3) 스코프 충돌(BUG-ENKI-17)을 피하도록 워커별 고유 지역 변수명을 사용하세요.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-15',
  },
  {
    key: 'v10_qa_h2_trimode_architecture_contract',
    tier: 'higher',
    title: {
      fr: 'Contrat d Architecture Tri-Mode : Partager un Noyau .unll entre CLI, TUI et OTIM/SNUL',
      de: 'Tri-Mode-Architekturvertrag: Ein gemeinsamer .unll-Kern für CLI, TUI und OTIM/SNUL',
      zh: '三模架构契约：在 CLI、TUI 与 OTIM/SNUL 间复用单一 .unll 领域核心',
      ko: '트라이모드 아키텍처 계약: CLI, TUI, OTIM/SNUL 간 단일 .unll 도메인 코어 공유',
    },
    question: {
      fr: 'Comment structurer une application UNUL complexe pour que la même logique métier fonctionne sans duplication en mode CLI, TUI terminal et GUI OTIM/SNUL ?',
      de: 'Wie strukturiert man eine komplexe UNUL-Anwendung so, dass dieselbe Geschäftslogik ohne Duplikation in CLI, TUI und OTIM/SNUL-GUI läuft?',
      zh: '如何组织高复杂度 UNUL 工程，使同一套业务逻辑无需重复编写即可同时驱动 CLI、终端 TUI 和 OTIM/SNUL 图形界面？',
      ko: '복잡한 UNUL 앱에서 비즈니스 로직 중복 없이 CLI, 터미널 TUI, OTIM/SNUL GUI를 동시에 지원하는 구조는 어떻게 설계하나요?',
    },
    answer: {
      fr: 'Isolez le domaine pur (calculs, validations, transitions d état, formatage) dans `lib/*.unll` sans aucun appel `ketik()`, `layar_kursor()` ni mutation DOM. Créez ensuite trois adaptateurs fins dans `main.unul` : `render_cli()` (flux texte), `render_tui()` (`layar_bersih()`/`layar_kursor()`), et `render_gui()` (mise à jour des IDs déclarés dans `.otim` et stylés dans `.snul`).',
      de: 'Lagere alle reine Domänenlogik (Berechnungen, Validierung, Zustandsregeln) frei von `ketik()`/`layar_kursor()` in `lib/*.unll` aus. Implementiere darüber drei schlanke Adapter in `main.unul`: `render_cli()`, `render_tui()` und `render_gui()` für die IDs aus `.otim` und `.snul`.',
      zh: '将所有纯领域逻辑（计算、规则校验、状态机）抽离到不含 `ketik()` 或 `layar_kursor()` 的 `lib/*.unll` 中；在 `main.unul` 内仅编写三个薄视图适配器：`render_cli()`、`render_tui()` 和面向 `.otim`/`.snul` 节点 ID 的 `render_gui()`，实现单一事实来源。',
      ko: '계산·검증·상태 규칙 등 순수 도메인 로직을 `ketik()`/`layar_kursor()`가 없는 `lib/*.unll`로 분리하고, `main.unul`에는 `render_cli()`, `render_tui()`, `.otim`/`.snul` ID 기반 `render_gui()` 세 개의 얇은 어댑터만 배치하세요.',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v10/qa-higher-trimode-core',
  },

  // --- ULTRA COMPLEX (4 + 4 + 2 = 10 rows) ---
  {
    key: 'v10_qa_u1_enki_c_sanitizer_hardening',
    tier: 'ultra',
    title: {
      fr: 'Stratégie de Durcissement C d Enki : ASan/UBSan, Refcounting Atomique et Patchs BUG-ENKI-09/14',
      de: 'Enki-C-Härtungsstrategie: ASan/UBSan, atomares Refcounting und Patches für BUG-ENKI-09/14',
      zh: 'Enki C 引擎底层加固：ASan/UBSan 检测、原子引用计数与 BUG-ENKI-09/14 修复方案',
      ko: 'Enki C 엔진 하드닝 전략: ASan/UBSan 검증, 원자적 참조 카운팅 및 BUG-ENKI-09/14 패치',
    },
    question: {
      fr: 'Comment diagnostiquer et corriger durablement les failles mémoire/concurrence d Enki C (UAF `sowan` BUG-ENKI-09 et race condition de refcount BUG-ENKI-14) avant la migration LLVM ?',
      de: 'Wie diagnostiziert und behebt man Speicher- und Nebenläufigkeitsfehler in Enki C (sowan-UAF BUG-ENKI-09 und Refcount-Race BUG-ENKI-14) vor der LLVM-Migration?',
      zh: '在向 LLVM 迁移前，如何系统性检测并根治 Enki C 引擎的内存与并发漏洞（如 sowan UAF BUG-ENKI-09 与引用计数竞态 BUG-ENKI-14）？',
      ko: 'LLVM 마이그레이션 전 Enki C의 메모리·동시성 결함(sowan UAF BUG-ENKI-09 및 참조 카운트 경합 BUG-ENKI-14)을 근본적으로 진단하고 수정하는 방법은 무엇인가요?',
    },
    answer: {
      fr: 'Compilez l oracle Enki C avec `-fsanitize=address,undefined -fno-omit-frame-pointer -g` (et `-fsanitize=thread` pour les tests `utas`). Pour **BUG-ENKI-09**, dupliquez les jetons/chaînes du module `.unll` dans l arène persistante avant de libérer le buffer source. Pour **BUG-ENKI-14**, remplacez les incréments/décréments non atomiques du compteur de références par `_Atomic int` avec `atomic_fetch_add_explicit(..., memory_order_relaxed)` et `memory_order_acq_rel` à la libération.',
      de: 'Kompiliere Enki C im CI mit `-fsanitize=address,undefined -fno-omit-frame-pointer -g` sowie TSan für `utas`-Suites. Behebe **BUG-ENKI-09**, indem `.unll`-Token-Strings vor dem `free()` des Quellpuffers tief in die langlebige Arena kopiert werden. Behebe **BUG-ENKI-14** durch Umstellung des Refcounts auf `_Atomic int` mit `atomic_fetch_add`/`atomic_fetch_sub` (`memory_order_acq_rel` beim Release).',
      zh: '在 CI 中使用 `-fsanitize=address,undefined -fno-omit-frame-pointer -g` 编译 Enki C（对 `utas` 测试套件额外启用 TSan）。针对 **BUG-ENKI-09**，在释放 `.unll` 源码缓冲区前将 AST 字符串深拷贝至持久化 Arena；针对 **BUG-ENKI-14**，将共享对象引用计数改为 C11 `_Atomic int`，释放路径采用 `memory_order_acq_rel` 保证跨线程可见性。',
      ko: 'CI에서 `-fsanitize=address,undefined -fno-omit-frame-pointer -g`와 `utas`용 TSan으로 Enki C를 빌드하세요. **BUG-ENKI-09**는 `.unll` 소스 버퍼 해제 전 토큰 문자열을 영구 아레나에 깊은 복사해 해결하고, **BUG-ENKI-14**는 참조 카운터를 C11 `_Atomic int`와 `memory_order_acq_rel` 원자 연산으로 교체해 데이터 경합을 제거합니다.',
    },
    extraFiles: [
      {
        filename: 'patch_refcount_atomic.c',
        lang: 'c',
        content: `#include <stdatomic.h>
typedef struct { _Atomic int refcount; char *data; } EnkiObj;
void enki_retain(EnkiObj *o) { atomic_fetch_add_explicit(&o->refcount, 1, memory_order_relaxed); }
int enki_release(EnkiObj *o) { return atomic_fetch_sub_explicit(&o->refcount, 1, memory_order_acq_rel) == 1; }`,
      },
    ],
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#bug-enki-14',
  },
  {
    key: 'v10_qa_u2_llvm_hir_abi_design',
    tier: 'ultra',
    title: {
      fr: 'Architecture du Compilateur UNUL-LLVM : ABI NaN-Boxing vs Tagged Union et Runtime libunul_rt',
      de: 'UNUL-LLVM-Compilerarchitektur: Tagged-Union-ABI vs. NaN-Boxing und libunul_rt',
      zh: 'UNUL-LLVM 编译器后端设计：Tagged Union ABI、NaN-Boxing 与 libunul_rt 运行时边界',
      ko: 'UNUL-LLVM 컴파일러 아키텍처: Tagged Union ABI vs NaN-Boxing 및 libunul_rt 런타임 경계',
    },
    question: {
      fr: 'Comment concevoir l ABI des valeurs dynamiques UNUL (`UnulVal`) et les appels externes `libunul_rt` lors de l abaissement vers LLVM IR ?',
      de: 'Wie entwirft man die `UnulVal`-ABI für dynamische UNUL-Werte und FFI-Aufrufe in `libunul_rt` beim LLVM-IR-Lowering?',
      zh: '将 UNUL 降级为 LLVM IR 时，动态值 `UnulVal` 的 ABI 布局与外部运行时 `libunul_rt` 应如何设计以兼顾性能与安全？',
      ko: 'UNUL을 LLVM IR로 로어링할 때 동적 값 `UnulVal`의 ABI와 `libunul_rt` 외부 런타임 호출 경계를 어떻게 설계해야 하나요?',
    },
    answer: {
      fr: 'Commencez par un **`%UnulVal = type { i8, i64 }`** (Tagged Union 16 octets : tag de type + payload entier/double/pointeur) afin de garder le codegen lisible, déboguable et 100 % compatible avec l ABI C de `libunul_rt` (`@unul_rt_ketik`, `@unul_rt_imah_impor`, `@unul_rt_portal_send`). Les chemins chauds typés statiquement (boucles `siklus selama` sur entiers) sont abaissés directement en `i64` non boxés avant `LLVMVerifyModule()`, offrant des gains 10×–40× sur l interpréteur C.',
      de: 'Starte mit einer klaren 16-Byte-Tagged-Union **`%UnulVal = type { i8, i64 }`** (Typ-Tag + Wert/Zeiger) für maximale C-ABI-Kompatibilität zu `libunul_rt` (`@unul_rt_ketik`, `@unul_rt_imah_impor`). Statisch ableitbare Hot-Loops (`siklus selama` über Ganzzahlen) werden direkt als unboxed `i64` gesenkt und per `LLVMVerifyModule()` geprüft — das liefert 10×–40× Durchsatz gegenüber dem C-Interpreter.',
      zh: '首期推荐采用 16 字节对齐的 **`%UnulVal = type { i8, i64 }`**（类型标签 + 标量/指针负载），与 C ABI 的 `libunul_rt`（`@unul_rt_ketik`、`@unul_rt_imah_impor` 等）零摩擦互操作；同时对可静态推导的热点整数循环（`siklus selama`）直接降级为未装箱 `i64` SSA 指令并通过 `LLVMVerifyModule()` 门禁，性能较 C 解释器可提升 10–40 倍。',
      ko: '초기 단계에서는 C ABI 기반 `libunul_rt`(`@unul_rt_ketik`, `@unul_rt_imah_impor`)와 완벽히 호환되는 16바이트 **`%UnulVal = type { i8, i64 }`** 태그드 유니온을 사용하고, 정적 타입 추론이 가능한 정수 핫 루프(`siklus selama`)만 언박싱 `i64` SSA로 직접 낮춘 뒤 `LLVMVerifyModule()`로 검증하면 안정성과 10~40배 성능 향상을 동시에 얻을 수 있습니다.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/ai-docs/engine-c-ke-llvm',
  },
  {
    key: 'v10_qa_u3_differential_fuzzing_corpus',
    tier: 'ultra',
    langs: ['zh', 'ko'],
    title: {
      zh: '基于 2,000 条多语种语料的 Enki C 与 UNUL-LLVM 差分模糊测试流水线',
      ko: '2,000행 다국어 코퍼스 기반 Enki C vs UNUL-LLVM 차등 퍼징 검증 파이프라인',
    },
    question: {
      zh: '如何利用 UNUL AI 的 2,000 条多语种验证语料构建自动化差分测试门禁，防止 Enki C 与 LLVM 后端语义漂移？',
      ko: 'UNUL AI의 2,000행 다국어 검증 코퍼스를 활용해 Enki C와 UNUL-LLVM 백엔드 간 의미 불일치를 막는 자동화 차등 테스트 게이트를 어떻게 구축하나요?',
    },
    answer: {
      zh: '将 2,000 条语料中所有可执行 UNUL 代码块提取为黄金测试集：(1) 首先在开启 ASan/UBSan 的已修复 Enki C 上运行并记录标准 `stdout`、`exit_code` 与 `.imah` 副作用摘要；(2) 再用 UNUL-LLVM（ORC JIT 与 `-O2` AOT 两种模式）执行同一用例并做逐字节比对；(3) 任何差异或非法 SSA IR 均由 `LLVMVerifyModule()` 与 CI 门禁阻断合并，从而确保语言语义零回归。',
      ko: '2,000행 코퍼스의 모든 실행 가능 UNUL 블록을 골든 오라클로 추출합니다: (1) ASan/UBSan이 켜진 패치된 Enki C에서 실행해 `stdout`·`exit_code`·`.imah` 해시를 기준값으로 기록하고, (2) UNUL-LLVM(ORC JIT 및 `-O2` AOT) 실행 결과와 바이트 단위로 비교하며, (3) `LLVMVerifyModule()` 실패나 출력 불일치 시 CI 병합을 차단해 의미론적 회귀를 원천 방지합니다.',
    },
    sourceRef: 'ai.wisatamasalalu.kaca.blog/engine#roadmap-llvm',
  },
];

export const DEEP_STATIC_V10_QA_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V10_QA_ARCHETYPES) {
    const langs = arch.langs ?? V10_LANGS;
    for (const lang of langs) {
      const id = `static-v10-qa-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      const tierLabel = V10_TIER_LABELS[arch.tier][lang];
      out.push(
        makeV5Entry({
          id,
          category: 'qa',
          lang,
          title: `[V10 · ${tierLabel}] ${arch.title[lang] ?? ''}`,
          userPrompt: arch.question[lang] ?? '',
          intro: arch.answer[lang] ?? '',
          extraFiles: arch.extraFiles,
          sourceRef: arch.sourceRef,
          summary: `V10 Multilingual (${tierLabel}) Q&A Arsitektur [${lang.toUpperCase()}].`,
        })
      );
    }
  }
  return out;
})();
