import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import {
  V11_ALL_LANGS,
  V11_BADGE,
  V11_NEW_LANGS,
  type V11AllLang,
  type V11NewLang,
} from './deep-static-v11-codegen';

interface V11QaAllArchetype {
  key: string;
  title: Record<V11AllLang, string>;
  prompt: Record<V11AllLang, string>;
  answer: Record<V11AllLang, string>;
  sourceRef: string;
}

interface V11QaNewArchetype {
  key: string;
  title: Record<V11NewLang, string>;
  prompt: Record<V11NewLang, string>;
  answer: Record<V11NewLang, string>;
  sourceRef: string;
}

// ============================================================================
// PART A: 3 ALL-12-LANGUAGE QA ARCHETYPES (3 x 12 = 36 rows)
// ============================================================================
const V11_QA_ALL_ARCHETYPES: V11QaAllArchetype[] = [
  {
    key: 'v11_qa_all_01_arena_vs_dynamic_bug19',
    title: {
      id: 'Perbedaan Arena Statis 5 MB vs Mode array.dinamis & Mitigasi BUG-ENKI-19',
      en: 'Static 5 MB Arena vs array.dinamis Mode & Mitigating BUG-ENKI-19',
      ja: '5 MB 静的アリーナと array.dinamis の違いおよび BUG-ENKI-19 対策',
      es: 'Arena Estática de 5 MB vs array.dinamis y Mitigación de BUG-ENKI-19',
      fr: 'Arène Statique 5 Mo vs array.dinamis et Contournement de BUG-ENKI-19',
      de: 'Statische 5-MB-Arena vs. array.dinamis und Schutz vor BUG-ENKI-19',
      zh: '5 MB 静态内存池与 array.dinamis 模式区别及 BUG-ENKI-19 规避',
      ko: '5 MB 정적 아레나 vs array.dinamis 모드 및 BUG-ENKI-19 회피 전략',
      ar: 'الفرق بين الساحة الساكنة 5 ميجابايت ووضع array.dinamis وتفادي BUG-ENKI-19',
      jv: 'Bedane Arena Statis 5 MB karo array.dinamis lan Cara Ngindhari BUG-ENKI-19',
      su: 'Bédana Aréna Statis 5 MB jeung array.dinamis sarta Cara Ngahindarkeun BUG-ENKI-19',
      hi: '5 MB स्टैटिक एरीना बनाम array.dinamis मोड और BUG-ENKI-19 से बचाव',
    },
    prompt: {
      id: 'Jelaskan perbedaan manajemen memori `untuk array.statis` (Arena 5 MB) dan `untuk array.dinamis` (heap malloc) di Enki C, serta mengapa `ku()` crash saat mode dinamis aktif.',
      en: 'Explain how `untuk array.statis` (5 MB arena) differs from `untuk array.dinamis` (heap malloc) in Enki C, and why `ku()` crashes when dynamic mode is active.',
      ja: 'Enki C の `untuk array.statis`（5 MB アリーナ）と `untuk array.dinamis`（ヒープ）の違いと、動的モードで `ku()` がクラッシュする理由を説明してください。',
      es: 'Explica la diferencia entre `untuk array.statis` (arena de 5 MB) y `untuk array.dinamis` (heap) en Enki C, y por qué falla `ku()` en modo dinámico.',
      fr: 'Explique la différence entre `untuk array.statis` (arène 5 Mo) et `untuk array.dinamis` (tas malloc) dans Enki C, et pourquoi `ku()` plante en mode dynamique.',
      de: 'Erkläre den Unterschied zwischen `untuk array.statis` (5-MB-Arena) und `untuk array.dinamis` (Heap) in Enki C sowie den Grund für den `ku()`-Absturz.',
      zh: '请解释 Enki C 中 `untuk array.statis`（5 MB 静态池）与 `untuk array.dinamis`（堆分配）的差异，以及动态模式下 `ku()` 崩溃的原因。',
      ko: 'Enki C에서 `untuk array.statis`(5 MB 아레나)와 `untuk array.dinamis`(힙 malloc)의 차이와 동적 모드에서 `ku()`가 크래시하는 이유를 설명하세요.',
      ar: 'اشرح الفرق بين `untuk array.statis` (ساحة 5 ميجابايت) و `untuk array.dinamis` (ذاكرة الكومة) في Enki C، ولماذا تنهار `ku()` في الوضع الديناميكي.',
      jv: 'Jlentrehna bedane memori `untuk array.statis` (Arena 5 MB) lan `untuk array.dinamis` (heap) ing Enki C, sarta kena apa `ku()` crash ing mode dinamis.',
      su: 'Jelaskeun bédana mémori `untuk array.statis` (Aréna 5 MB) jeung `untuk array.dinamis` (heap) dina Enki C, sarta kunaon `ku()` crash dina modeu dinamis.',
      hi: 'Enki C में `untuk array.statis` (5 MB एरीना) और `untuk array.dinamis` (हीप malloc) के बीच अंतर बताएँ और डायनामिक मोड में `ku()` क्यों क्रैश होता है समझाएँ।',
    },
    answer: {
      id: 'Enki C menyediakan dua alokator array: **Arena Statis 5 MB** (`untuk array.statis`, alokasi bump-pointer super cepat tanpa `free()` per objek) dan **Heap Dinamis** (`untuk array.dinamis`, memakai `malloc`/`realloc`/`free` untuk array yang tumbuh via `tambah_array()`). Pada `src/core_c/enki_interpreter.c:1886` (`BUG-ENKI-19`), fungsi `ku()` keliru meng-hardcode `ambil_kunci_objek(target, 0)` (mode statis), padahal saat `untuk array.dinamis` aktif sistem memanggil `free()` pada hasil array tersebut sehingga terjadi `SIGABRT: free(): invalid pointer`. Solusi aman: panggil `ku()` hanya dalam mode `untuk array.statis`, dan gunakan `ko()` atau iterasi eksplisit saat `untuk array.dinamis` aktif.',
      en: 'Enki C offers two array allocators: a **5 MB Static Arena** (`untuk array.statis`, fast bump-pointer allocation without per-element `free()`) and **Dynamic Heap** (`untuk array.dinamis`, `malloc`/`realloc`/`free` for growable `tambah_array()` lists). Under `BUG-ENKI-19` (`src/core_c/enki_interpreter.c:1886`), `ku()` hardcodes `mode=0` (static arena), causing dynamic cleanup to pass an arena pointer to `free()` (`SIGABRT`). Mitigation: use `ku()` strictly under `untuk array.statis` only.',
      ja: 'Enki C には高速な **5 MB 静的アリーナ**（`untuk array.statis`）と可変長向けの **動的ヒープ**（`untuk array.dinamis`）があります。`BUG-ENKI-19`（`enki_interpreter.c:1886`）では `ku()` が静的モード `0` を固定指定するため、動的モード時の解放処理で `free(): invalid pointer`（`SIGABRT`）が起きます。`ku()` を使う場合は `untuk array.statis` のみを有効にしてください。',
      es: 'Enki C ofrece dos asignadores: **Arena Estática de 5 MB** (`untuk array.statis`, asignación lineal rápida sin `free()`) y **Heap Dinámico** (`untuk array.dinamis`, `malloc`/`realloc` para `tambah_array()`). Por `BUG-ENKI-19` (`enki_interpreter.c:1886`), `ku()` fija `mode=0` (estático), haciendo que la limpieza dinámica invoque `free()` sobre un puntero de arena (`SIGABRT`). Mitigación: usa `ku()` únicamente con `untuk array.statis`.',
      fr: 'Enki C propose deux allocateurs : **l’Arène Statique 5 Mo** (`untuk array.statis`, allocation rapide sans `free()`) et le **Tas Dynamique** (`untuk array.dinamis`, `malloc`/`realloc` pour `tambah_array()`). À cause de `BUG-ENKI-19` (`enki_interpreter.c:1886`), `ku()` force `mode=0` (statique), provoquant `SIGABRT` lors du `free()` dynamique. Contournement : n’appelez `ku()` qu’en mode `untuk array.statis`.',
      de: 'Enki C besitzt zwei Allokatoren: die **statische 5-MB-Arena** (`untuk array.statis`) und den **dynamischen Heap** (`untuk array.dinamis` für `tambah_array()`). Durch `BUG-ENKI-19` (`enki_interpreter.c:1886`) erzwingt `ku()` `mode=0` (Arena), sodass das dynamische `free()` mit `SIGABRT` abbricht. Lösung: `ku()` ausschließlich mit `untuk array.statis` einsetzen.',
      zh: 'Enki C 提供两种数组分配器：**5 MB 静态池**（`untuk array.statis`，无逐项释放开销）与**动态堆**（`untuk array.dinamis`，支持 `tambah_array()` 动态扩容）。在 `BUG-ENKI-19`（`enki_interpreter.c:1886`）中，`ku()` 硬编码了静态模式 `0`，导致动态清理对静态池地址调用 `free()` 触发 `SIGABRT`。规避方法：仅在 `untuk array.statis` 模式下使用 `ku()`。',
      ko: 'Enki C는 **5 MB 정적 아레나**(`untuk array.statis`)와 **동적 힙**(`untuk array.dinamis`, `tambah_array()` 지원) 두 가지 할당기를 제공합니다. `BUG-ENKI-19`(`enki_interpreter.c:1886`)로 `ku()`가 정적 모드 `0`을 고정해 동적 모드 해제 시 `SIGABRT`가 발생합니다. `ku()`는 반드시 `untuk array.statis` 단독 모드에서만 호출하세요.',
      ar: 'يوفر Enki C مخصّصَين للمصفوفات: **الساحة الساكنة 5 ميجابايت** (`untuk array.statis` السريعة دون تحرير فردي) و**الكومة الديناميكية** (`untuk array.dinamis` لدعم `tambah_array()`). بسبب `BUG-ENKI-19` في `enki_interpreter.c:1886`، تفرض `ku()` الوضع الساكن `0` مما يجعل `free()` الديناميكي ينهار بـ `SIGABRT`. الحل: استدعِ `ku()` فقط مع `untuk array.statis`.',
      jv: 'Enki C duwe rong alokator array: **Arena Statis 5 MB** (`untuk array.statis`, cepet tanpa `free()` saben item) lan **Heap Dinamis** (`untuk array.dinamis` kanggo `tambah_array()`). Amarga `BUG-ENKI-19` ing `enki_interpreter.c:1886`, `ku()` ngunci mode statis `0`, mula yen mode dinamis urip bakal `SIGABRT`. Cara amane: gunakna `ku()` mung nganggo `untuk array.statis`.',
      su: 'Enki C boga dua alokator array: **Aréna Statis 5 MB** (`untuk array.statis`, gancang tanpa `free()` per objék) jeung **Heap Dinamis** (`untuk array.dinamis` pikeun `tambah_array()`). Kusabab `BUG-ENKI-19` dina `enki_interpreter.c:1886`, `ku()` ngonci modeu statis `0`, jadi mun modeu dinamis aktip bakal `SIGABRT`. Solusina: paké `ku()` ngan dina `untuk array.statis`.',
      hi: 'Enki C दो सरणी एलोकेटर देता है: **5 MB स्टैटिक एरीना** (`untuk array.statis`) और **डायनामिक हीप** (`untuk array.dinamis`, जो `tambah_array()` का समर्थन करता है)। `BUG-ENKI-19` (`enki_interpreter.c:1886`) में `ku()` स्टैटिक मोड `0` को हार्डकोड करता है, जिससे डायनामिक `free()` पर `SIGABRT` होता है। सुरक्षित उपाय: `ku()` को केवल `untuk array.statis` के साथ उपयोग करें।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-arena-bug19',
  },
  {
    key: 'v11_qa_all_02_parser_rules_v11',
    title: {
      id: 'Ringkasan Aturan Emas Parser Enki C (lain jika, kecuali, cocokkan, & BUG-ENKI-22/23/24)',
      en: 'Golden Rules of the Enki C Parser (lain jika, kecuali, cocokkan, & BUG-ENKI-22/23/24)',
      ja: 'Enki C パーサーの鉄則（lain jika・kecuali・cocokkan・BUG-ENKI-22/23/24）',
      es: 'Reglas de Oro del Parser Enki C (lain jika, kecuali, cocokkan y BUG-ENKI-22/23/24)',
      fr: 'Règles d’Or du Parseur Enki C (lain jika, kecuali, cocokkan et BUG-ENKI-22/23/24)',
      de: 'Goldene Regeln des Enki-C-Parsers (lain jika, kecuali, cocokkan & BUG-ENKI-22/23/24)',
      zh: 'Enki C 解析器核心语法准则（lain jika、kecuali、cocokkan 与 BUG-ENKI-22/23/24）',
      ko: 'Enki C 파서 핵심 규칙 (lain jika, kecuali, cocokkan 및 BUG-ENKI-22/23/24)',
      ar: 'القواعد الذهبية لمحلل Enki C (lain jika و kecuali و cocokkan وتفادي BUG-ENKI-22/23/24)',
      jv: 'Aturan Emas Parser Enki C (lain jika, kecuali, cocokkan, lan BUG-ENKI-22/23/24)',
      su: 'Aturan Emas Parser Enki C (lain jika, kecuali, cocokkan, jeung BUG-ENKI-22/23/24)',
      hi: 'Enki C पार्सर के सुनहरे नियम (lain jika, kecuali, cocokkan और BUG-ENKI-22/23/24)',
    },
    prompt: {
      id: 'Apa saja aturan sintaks terpenting di `enki_parser.c` agar kode UNUL bebas halusinasi dan tidak terkena BUG-ENKI-22, 23, dan 24?',
      en: 'What are the most critical `enki_parser.c` syntax rules to prevent hallucinations and avoid BUG-ENKI-22, 23, and 24 in real UNUL code?',
      ja: 'ハルシネーションや BUG-ENKI-22/23/24 を防ぐために守るべき `enki_parser.c` の最重要ルールは何ですか？',
      es: '¿Cuáles son las reglas críticas de `enki_parser.c` para evitar alucinaciones y esquivar BUG-ENKI-22, 23 y 24?',
      fr: 'Quelles sont les règles essentielles de `enki_parser.c` pour éviter les hallucinations et contourner BUG-ENKI-22, 23 et 24 ?',
      de: 'Welche zentralen Regeln gelten in `enki_parser.c`, um Halluzinationen sowie BUG-ENKI-22, 23 und 24 zu vermeiden?',
      zh: '在 `enki_parser.c` 中，有哪些关键语法规则可以防止代码幻觉并规避 BUG-ENKI-22、23、24？',
      ko: '실제 UNUL 코드에서 환각과 BUG-ENKI-22/23/24를 피하기 위한 `enki_parser.c` 핵심 규칙은 무엇인가요?',
      ar: 'ما هي أهم قواعد `enki_parser.c` لتفادي الهلوسة وتجنب الأخطاء BUG-ENKI-22 و 23 و 24 في شيفرة UNUL؟',
      jv: 'Apa wae aturan sintaks paling penting ing `enki_parser.c` supaya kode UNUL bebas halusinasi lan ora kena BUG-ENKI-22, 23, lan 24?',
      su: 'Naon waé aturan sintaks pangpentingna dina `enki_parser.c` sangkan kodeu UNUL bébas halusinasi tur teu kakeunaan BUG-ENKI-22, 23, jeung 24?',
      hi: 'वास्तविक UNUL कोड में भ्रम और BUG-ENKI-22, 23, 24 से बचने के लिए `enki_parser.c` के सबसे महत्वपूर्ण नियम क्या हैं?',
    },
    answer: {
      id: 'Lima aturan emas `enki_parser.c`: (1) Cabang `else if` adalah `lain jika <kondisi> maka`, sedangkan `kecuali` adalah blok `unless` mandiri. (2) Di dalam `cocokkan`, setiap cabang `kasus` maupun `lain maka` wajib ditutup `putus` sendiri, ditambah satu `putus` penutup luar. (3) Hindari `fn().prop` / `fn()[i]` (`BUG-ENKI-22`): tampung dulu hasil fungsi ke variabel `takdir.soft`. (4) Jangan bungkus perbandingan dalam tanda kurung seperti `jika (a == 1)` (`BUG-ENKI-23`): tulis datar `jika a == 1 dan b == 2 maka`. (5) Hindari `{nama}` mentah di dalam string literal (`BUG-ENKI-24`) jika `nama` bukan variabel aktif, termasuk kuantifier regex `{N}`.',
      en: 'Five golden rules of `enki_parser.c`: (1) Use `lain jika` for `else if`; `kecuali` is a standalone `unless` block. (2) Inside `cocokkan`, every `kasus` and `lain maka` needs its own `putus`, plus an outer `putus`. (3) Avoid `fn().prop` / `fn()[i]` (`BUG-ENKI-22`) by binding function results to a variable first. (4) Never parenthesize comparisons like `jika (a == 1)` (`BUG-ENKI-23`); write flat `jika a == 1 dan b == 2 maka`. (5) Avoid unescaped `{name}` or regex `{N}` inside string literals (`BUG-ENKI-24`).',
      ja: '`enki_parser.c` の5つの鉄則：(1) `else if` は `lain jika`、`kecuali` は独立 `unless`。(2) `cocokkan` 内の各 `kasus` と `lain maka` に `putus` を付け、外側にも `putus` を置く。(3) `BUG-ENKI-22` 回避のため `fn().prop` ではなく一旦変数へ代入する。(4) `BUG-ENKI-23` 回避のため `jika (a == 1)` の括弧を外す。(5) `BUG-ENKI-24` 回避のため文字列内の未定義 `{name}` や正規表現 `{N}` を避ける。',
      es: 'Cinco reglas de oro de `enki_parser.c`: (1) `lain jika` es `else if`; `kecuali` es un bloque `unless` independiente. (2) En `cocokkan`, cada `kasus` y `lain maka` cierra con `putus` más el `putus` externo. (3) Evita `fn().prop` (`BUG-ENKI-22`) guardando el retorno en una variable. (4) No pongas paréntesis en comparaciones (`BUG-ENKI-23`). (5) Evita `{var}` o `{N}` en literales de texto (`BUG-ENKI-24`).',
      fr: 'Cinq règles d’or de `enki_parser.c` : (1) `lain jika` pour `else if`, `kecuali` pour un bloc `unless` autonome. (2) Chaque `kasus` et `lain maka` dans `cocokkan` exige son `putus` plus le `putus` externe. (3) Évitez `fn().prop` (`BUG-ENKI-22`) en passant par une variable. (4) Évitez `jika (a == 1)` (`BUG-ENKI-23`). (5) Évitez `{nom}` et `{N}` dans les chaînes (`BUG-ENKI-24`).',
      de: 'Fünf goldene Regeln in `enki_parser.c`: (1) `lain jika` für `else if`, `kecuali` als eigenständiges `unless`. (2) Jedes `kasus` und `lain maka` in `cocokkan` benötigt ein eigenes `putus` plus äußeres `putus`. (3) Kein `fn().prop` (`BUG-ENKI-22`), erst in Variable speichern. (4) Keine geklammerten Vergleiche (`BUG-ENKI-23`). (5) Keine `{name}`/`{N}`-Klammern in Strings (`BUG-ENKI-24`).',
      zh: '`enki_parser.c` 五大准则：(1) `else if` 写 `lain jika`，`kecuali` 是独立 `unless` 块；(2) `cocokkan` 中每个 `kasus` 和 `lain maka` 均需 `putus`，外层再补 `putus`；(3) 避免 `fn().prop`（`BUG-ENKI-22`），先赋给变量；(4) 不写带括号的 `jika (a == 1)`（`BUG-ENKI-23`）；(5) 字符串中避免未定义 `{var}` 或正则 `{N}`（`BUG-ENKI-24`）。',
      ko: '`enki_parser.c` 5대 핵심 규칙: (1) `else if`는 `lain jika`, `kecuali`는 독립 `unless` 블록입니다. (2) `cocokkan`의 각 `kasus`와 `lain maka` 및 바깥 블록 모두 `putus`가 필요합니다. (3) `fn().prop`(`BUG-ENKI-22`) 대신 변수에 먼저 저장합니다. (4) 괄호 비교식(`BUG-ENKI-23`)을 피합니다. (5) 문자열 내 `{var}`/`{N}`(`BUG-ENKI-24`)을 피합니다.',
      ar: 'خمس قواعد ذهبية في `enki_parser.c`: (1) استخدم `lain jika` لـ `else if`، بينما `kecuali` هي كتلة `unless` مستقلة. (2) في `cocokkan` أغلِق كل `kasus` و `lain maka` بـ `putus` إضافةً إلى `putus` خارجي. (3) تجنّب `fn().prop` (`BUG-ENKI-22`) واحفظ الناتج بمتغير أولًا. (4) لا تضع أقواسًا حول المقارنات (`BUG-ENKI-23`). (5) تجنب `{var}` و `{N}` داخل السلاسل النصية (`BUG-ENKI-24`).',
      jv: 'Lima aturan emas `enki_parser.c`: (1) `else if` nganggo `lain jika`, dene `kecuali` kuwi blok mandiri `unless`. (2) Ing `cocokkan`, saben `kasus` lan `lain maka` ditutup `putus` ditambah `putus` njaba. (3) Aja nulis `fn().prop` (`BUG-ENKI-22`), simpen menyang variabel dhisik. (4) Aja ngurung bandhingan kaya `jika (a == 1)` (`BUG-ENKI-23`). (5) Hindari `{var}` utawa `{N}` ing string (`BUG-ENKI-24`).',
      su: 'Lima aturan emas `enki_parser.c`: (1) `else if` maké `lain jika`, sedengkeun `kecuali` téh blok mandiri `unless`. (2) Dina `cocokkan`, unggal `kasus` jeung `lain maka` ditutup `putus` ditambah `putus` luar. (3) Ulah nulis `fn().prop` (`BUG-ENKI-22`), simpen heula kana variabel. (4) Ulah ngurung babandingan kawas `jika (a == 1)` (`BUG-ENKI-23`). (5) Hindarkeun `{var}` atawa `{N}` dina string (`BUG-ENKI-24`).',
      hi: '`enki_parser.c` के पाँच नियम: (1) `else if` के लिए `lain jika` लिखें, `kecuali` स्वतंत्र `unless` है। (2) `cocokkan` में हर `kasus` और `lain maka` का अपना `putus` व बाहरी `putus` होता है। (3) `fn().prop` (`BUG-ENKI-22`) के बजाय पहले वेरिएबल में सहेजें। (4) `jika (a == 1)` (`BUG-ENKI-23`) में कोष्ठक न लगाएँ। (5) स्ट्रिंग में `{var}` या `{N}` (`BUG-ENKI-24`) से बचें।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-parser-golden-rules',
  },
  {
    key: 'v11_qa_all_03_llvm_roadmap_security',
    title: {
      id: 'Mengapa Migrasi Enki C ke LLVM IR Menyelesaikan Bug Memori & Keamanan',
      en: 'How Migrating Enki C to LLVM IR Eliminates Memory & Security Bugs',
      ja: 'Enki C から LLVM IR への移行がメモリ・セキュリティ欠陥を解消する理由',
      es: 'Cómo la Migración de Enki C a LLVM IR Elimina Fallos de Memoria y Seguridad',
      fr: 'Pourquoi la Migration d’Enki C vers LLVM IR Élimine les Bogues Mémoire et Sécurité',
      de: 'Warum die Migration von Enki C zu LLVM IR Speicher- und Sicherheitsfehler löst',
      zh: '为什么从 Enki C 迁移到 LLVM IR 能根治内存与安全漏洞',
      ko: 'Enki C에서 LLVM IR로의 전환이 메모리 및 보안 버그를 해결하는 이유',
      ar: 'كيف يقضي الانتقال من Enki C إلى LLVM IR على ثغرات الذاكرة والأمان',
      jv: 'Kena Apa Migrasi Enki C menyang LLVM IR Ngrampungake Bug Memori lan Keamanan',
      su: 'Kunaon Migrasi Enki C kana LLVM IR Ngabéréskeun Bug Mémori jeung Kaamanan',
      hi: 'Enki C से LLVM IR माइग्रेशन मेमोरी और सुरक्षा बग्स को कैसे समाप्त करता है',
    },
    prompt: {
      id: 'Jelaskan secara ringkas bagaimana tahapan migrasi Enki C ke LLVM AOT/JIT (Golden Oracle -> SSA IR -> libunul_rt) memperbaiki kelas bug memori dan parser yang ditemukan saat pentest.',
      en: 'Briefly explain how the phased Enki C to LLVM AOT/JIT migration (Golden Oracle -> SSA IR -> libunul_rt) resolves the memory and parser bugs uncovered during pentesting.',
      ja: 'Enki C から LLVM AOT/JIT への段階的移行（Golden Oracle → SSA IR → libunul_rt）が、ペンテストで見つかったメモリ・パーサー欠陥をどう解消するか簡潔に説明してください。',
      es: 'Explica brevemente cómo la migración por fases de Enki C a LLVM AOT/JIT (Golden Oracle -> SSA IR -> libunul_rt) resuelve los fallos de memoria y parser.',
      fr: 'Explique brièvement comment la migration par étapes d’Enki C vers LLVM AOT/JIT (Golden Oracle -> SSA IR -> libunul_rt) corrige les bogues mémoire et parseur.',
      de: 'Erkläre kurz, wie die schrittweise Migration von Enki C zu LLVM AOT/JIT (Golden Oracle -> SSA IR -> libunul_rt) die entdeckten Speicher- und Parser-Bugs behebt.',
      zh: '请简要说明 Enki C 向 LLVM AOT/JIT 的分阶段迁移（Golden Oracle -> SSA IR -> libunul_rt）如何解决渗透测试发现的内存与解析缺陷。',
      ko: 'Enki C에서 LLVM AOT/JIT로의 단계적 마이그레이션(Golden Oracle -> SSA IR -> libunul_rt)이 펜테스트에서 발견된 메모리 및 파서 버그를 어떻게 해결하는지 설명하세요.',
      ar: 'اشرح باختصار كيف تعالج الهجرة المرحلية من Enki C إلى LLVM AOT/JIT أخطاء الذاكرة والمحلل المكتشفة في الاختبارات.',
      jv: 'Jlentrehna ringkes kepiye tahapan migrasi Enki C menyang LLVM AOT/JIT (Golden Oracle -> SSA IR -> libunul_rt) ngrampungake bug memori lan parser.',
      su: 'Jelaskeun singget kumaha tahapan migrasi Enki C kana LLVM AOT/JIT (Golden Oracle -> SSA IR -> libunul_rt) ngabéréskeun bug mémori jeung parser.',
      hi: 'संक्षेप में बताएँ कि Enki C से LLVM AOT/JIT का चरणबद्ध माइग्रेशन (Golden Oracle -> SSA IR -> libunul_rt) पेनटेस्ट में मिले मेमोरी और पार्सर बग्स को कैसे हल करता है।',
    },
    answer: {
      id: 'Migrasi berjalan dalam 4 tahap: **Tahap 1 (Golden Oracle)** mengunci 2.000+ kasus uji `.unul` dengan ASan/UBSan agar perilaku tidak mundur; **Tahap 2 (AST Typed + Parser Pratt)** mengganti parser ad-hoc sehingga `BUG-ENKI-22` (postfix) dan `BUG-ENKI-23` (perbandingan berkurung) hilang permanen; **Tahap 3 (LLVM SSA IR + Verifier)** memastikan setiap `EnkiValue` bertipe jelas dan lolos `LLVMVerifyModule`; **Tahap 4 (`libunul_rt`)** menyatukan alokator ber-alignment 16-byte dengan `pthread_mutex_t` terpisah dari arena statis (`BUG-ENKI-19/20`) dan parser `.imah` literal murni tanpa `eval` (`BUG-ENKI-10/21`).',
      en: 'Migration proceeds in 4 phases: **Phase 1 (Golden Oracle)** locks 2,000+ `.unul` test cases under ASan/UBSan; **Phase 2 (Pratt Parser + Typed AST)** eliminates ad-hoc parser glitches (`BUG-ENKI-22/23`); **Phase 3 (LLVM SSA IR)** validates all IR via `LLVMVerifyModule`; **Phase 4 (`libunul_rt`)** unifies 16-byte aligned ownership, separates mutexes from the static arena (`BUG-ENKI-19/20`), and replaces `.imah` eval parsing with a pure literal parser (`BUG-ENKI-10/21`).',
      ja: '移行は4段階です：**第1段階**で ASan/UBSan 下のゴールデンテストを固定、**第2段階**の Pratt パーサー＋型付き AST で `BUG-ENKI-22/23` を根絶、**第3段階**で `LLVMVerifyModule` 検証付き SSA IR を生成、**第4段階**の `libunul_rt` で 16バイト整列メモリアロケータと純粋リテラル `.imah` パーサーを導入し `BUG-ENKI-10/19/20/21` を解消します。',
      es: 'La migración consta de 4 fases: **Fase 1 (Golden Oracle)** fija 2.000+ pruebas bajo ASan/UBSan; **Fase 2 (Parser Pratt + AST)** elimina `BUG-ENKI-22/23`; **Fase 3 (LLVM SSA IR)** valida tipos con `LLVMVerifyModule`; **Fase 4 (`libunul_rt`)** unifica asignación alineada a 16 bytes y un parser literal puro para `.imah` (`BUG-ENKI-10/19/20/21`).',
      fr: 'La migration suit 4 étapes : **Phase 1 (Golden Oracle)** fige 2 000+ tests sous ASan/UBSan ; **Phase 2 (Parseur Pratt + AST)** supprime `BUG-ENKI-22/23` ; **Phase 3 (LLVM SSA IR)** vérifie l’IR via `LLVMVerifyModule` ; **Phase 4 (`libunul_rt`)** unifie l’alignement 16 octets et un parseur `.imah` purement littéral (`BUG-ENKI-10/19/20/21`).',
      de: 'Die Migration erfolgt in 4 Phasen: **Phase 1 (Golden Oracle)** sichert 2.000+ Tests unter ASan/UBSan; **Phase 2 (Pratt-Parser + AST)** beseitigt `BUG-ENKI-22/23`; **Phase 3 (LLVM SSA IR)** prüft alles via `LLVMVerifyModule`; **Phase 4 (`libunul_rt`)** führt 16-Byte-Alignment und einen sicheren Literal-`.imah`-Parser ein (`BUG-ENKI-10/19/20/21`).',
      zh: '迁移分四阶段：**阶段1（黄金预言机）** 在 ASan/UBSan 下锁定 2000+ 测试；**阶段2（Pratt 解析器 + 类型化 AST）** 彻底消除 `BUG-ENKI-22/23`；**阶段3（LLVM SSA IR）** 通过 `LLVMVerifyModule` 静态校验；**阶段4（`libunul_rt`）** 统一 16 字节对齐所有权与纯字面量 `.imah` 解析器，根治 `BUG-ENKI-10/19/20/21`。',
      ko: '마이그레이션은 4단계입니다: **1단계(골든 오라클)**로 ASan/UBSan 테스트를 고정하고, **2단계(Pratt 파서 + AST)**로 `BUG-ENKI-22/23`을 제거하며, **3단계(LLVM SSA IR)**로 `LLVMVerifyModule` 검증을 거친 뒤, **4단계(`libunul_rt`)**에서 16바이트 정렬 할당기와 순수 리터럴 `.imah` 파서로 `BUG-ENKI-10/19/20/21`을 해결합니다.',
      ar: 'تسير الهجرة في 4 مراحل: **المرحلة 1 (المرجع الذهبي)** تثبّت اختبارات ASan/UBSan؛ **المرحلة 2 (محلل Pratt و AST)** تقضي على `BUG-ENKI-22/23`؛ **المرحلة 3 (LLVM SSA IR)** تتحقق عبر `LLVMVerifyModule`؛ **المرحلة 4 (`libunul_rt`)** توحّد محاذاة 16 بايت ومحلل `.imah` حرفيًا آمنًا (`BUG-ENKI-10/19/20/21`).',
      jv: 'Migrasi mlaku 4 tahap: **Tahap 1 (Golden Oracle)** ngunci uji ASan/UBSan; **Tahap 2 (Parser Pratt + AST)** ngilangake `BUG-ENKI-22/23`; **Tahap 3 (LLVM SSA IR)** mriksa IR nganggo `LLVMVerifyModule`; **Tahap 4 (`libunul_rt`)** nggunakake alokator sejajar 16-byte lan parser `.imah` literal murni (`BUG-ENKI-10/19/20/21`).',
      su: 'Migrasi lumangsung 4 tahap: **Tahap 1 (Golden Oracle)** ngonci uji ASan/UBSan; **Tahap 2 (Parser Pratt + AST)** ngaleungitkeun `BUG-ENKI-22/23`; **Tahap 3 (LLVM SSA IR)** mariksa IR maké `LLVMVerifyModule`; **Tahap 4 (`libunul_rt`)** maké alokator sajajar 16-byte jeung parser `.imah` literal murni (`BUG-ENKI-10/19/20/21`).',
      hi: 'माइग्रेशन 4 चरणों में होता है: **चरण 1 (गोल्डन ऑरेकल)** ASan/UBSan में 2000+ टेस्ट लॉक करता है; **चरण 2 (Pratt पार्सर + AST)** `BUG-ENKI-22/23` हटाता है; **चरण 3 (LLVM SSA IR)** `LLVMVerifyModule` से जांचता है; **चरण 4 (`libunul_rt`)** 16-बाइट संरेखण और सुरक्षित लिटरल `.imah` पार्सर से `BUG-ENKI-10/19/20/21` हल करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-llvm-roadmap',
  },
];

// ============================================================================
// PART B: 6 DEDICATED 4-NEW-LANGUAGE QA ARCHETYPES (6 x 4 = 24 rows)
// ============================================================================
const V11_QA_NEW_ARCHETYPES: V11QaNewArchetype[] = [
  {
    key: 'v11_qa_new_01_file_extensions',
    title: {
      ar: 'الفرق بين امتدادات .unul و .unll و .imah و .choe و .anu',
      jv: 'Bedane Ekstensi Berkas .unul, .unll, .imah, .choe, lan .anu',
      su: 'Bédana Éksténsi Berkas .unul, .unll, .imah, .choe, jeung .anu',
      hi: '.unul, .unll, .imah, .choe और .anu फ़ाइल एक्सटेंशन में अंतर',
    },
    prompt: {
      ar: 'ما وظيفة كل امتداد ملف في منظومة UNUL: `.unul` و `.unll` و `.imah` و `.choe` و `.anu`؟',
      jv: 'Apa pigunane saben ekstensi berkas ing ekosistem UNUL: `.unul`, `.unll`, `.imah`, `.choe`, lan `.anu`?',
      su: 'Naon kagunaan unggal éksténsi berkas dina ékosistem UNUL: `.unul`, `.unll`, `.imah`, `.choe`, jeung `.anu`?',
      hi: 'UNUL इकोसिस्टम में `.unul`, `.unll`, `.imah`, `.choe` और `.anu` फ़ाइल एक्सटेंशन की क्या भूमिका है?',
    },
    answer: {
      ar: 'في UNUL لكل امتداد دور محدد: **`.unul`** هو البرنامج الرئيسي الذي يبدأ بـ `datang` وينتهي بـ `pergi`؛ **`.unll`** مكتبة دوال نقية تُستورد عبر `sowan`؛ **`.imah`** قاعدة بيانات مهيكلة تُحفظ بـ `ekspor(obj, "file.imah")`؛ **`.choe`** نسخة مشفّرة من الملفات عبر `enkripsi_berkas()`؛ و **`.anu`** خزينة الأسرار غير القابلة للتعديل التي تُفتح عبر `butuh .anu` و `tarik_rahasia()`.',
      jv: 'Ing UNUL saben ekstensi duwe fungsi cetha: **`.unul`** program utama nganggo `datang...pergi`; **`.unll`** pustaka fungsi murni sing diimpor nganggo `sowan`; **`.imah`** basis data terstruktur nganggo `ekspor(obj, "berkas.imah")`; **`.choe`** berkas segel enkripsi nganggo `enkripsi_berkas()`; lan **`.anu`** brankas rahasia imutabel nganggo `butuh .anu` + `tarik_rahasia()`.',
      su: 'Dina UNUL unggal éksténsi boga peran jelas: **`.unul`** program utama maké `datang...pergi`; **`.unll`** pustaka fungsi murni nu diimpor ku `sowan`; **`.imah`** basis data terstruktur maké `ekspor(obj, "berkas.imah")`; **`.choe`** berkas ségel énkripsi maké `enkripsi_berkas()`; jeung **`.anu`** brankas rahasia teu bisa dirobah maké `butuh .anu` + `tarik_rahasia()`.',
      hi: 'UNUL में हर एक्सटेंशन की स्पष्ट भूमिका है: **`.unul`** मुख्य प्रोग्राम (`datang...pergi`); **`.unll`** `sowan` से आयात होने वाली लाइब्रेरी; **`.imah`** `ekspor(obj, "file.imah")` से सहेजा गया डेटाबेस; **`.choe`** `enkripsi_berkas()` द्वारा एन्क्रिप्टेड फ़ाइल; और **`.anu`** `butuh .anu` + `tarik_rahasia()` से खुलने वाला अपरिवर्तनीय सीक्रेट वॉल्ट।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-new-extensions',
  },
  {
    key: 'v11_qa_new_02_takdir_hard_soft',
    title: {
      ar: 'الفرق بين takdir.hard و takdir.soft في لغة UNUL',
      jv: 'Bedane takdir.hard lan takdir.soft ing Basa UNUL',
      su: 'Bédana takdir.hard jeung takdir.soft dina Basa UNUL',
      hi: 'UNUL में takdir.hard और takdir.soft के बीच अंतर',
    },
    prompt: {
      ar: 'متى نستخدم `takdir.hard` ومتى نستخدم `takdir.soft` في UNUL، وماذا يحدث عند محاولة تعديل `takdir.hard`؟',
      jv: 'Kapan nganggo `takdir.hard` lan kapan `takdir.soft` ing UNUL, lan apa sing kedadeyan yen `takdir.hard` diowahi?',
      su: 'Iraha maké `takdir.hard` jeung iraha `takdir.soft` dina UNUL, sarta naon nu kajadian mun `takdir.hard` dirobah?',
      hi: 'UNUL में `takdir.hard` और `takdir.soft` कब उपयोग करें, और `takdir.hard` बदलने पर क्या होता है?',
    },
    answer: {
      ar: 'تُستخدم `takdir.hard` للثوابت غير القابلة للتغيير (مثل مفاتيح API أو الحدود العليا)، وتُستخدم `takdir.soft` للمتغيرات القابلة لإعادة التعيين مثل العدّادات. محاولة تعديل `takdir.hard` تثير خطأ `Hukum Takdir Dilanggar` وتوقف التنفيذ لحماية سلامة الثابت.',
      jv: '`takdir.hard` kanggo konstanta sing ora kena owah (kaya kunci rahasia utawa batas maksimal), dene `takdir.soft` kanggo variabel sing isine owah (kaya counter). Yen `takdir.hard` dipeksa owah, Enki langsung ngandhegake program kanthi `Hukum Takdir Dilanggar`.',
      su: '`takdir.hard` dipaké pikeun konstanta anu teu meunang robah (kawas konci rahasia atawa wates maksimal), sedengkeun `takdir.soft` pikeun variabel anu robah (kawas counter). Mun `takdir.hard` dirobah, Enki langsung ngeureunkeun program ku `Hukum Takdir Dilanggar`.',
      hi: '`takdir.hard` अपरिवर्तनीय स्थिरांकों (जैसे API कुंजी या सीमा) के लिए है और `takdir.soft` बदलने वाले वेरिएबल्स के लिए। `takdir.hard` बदलने पर Enki `Hukum Takdir Dilanggar` त्रुटि के साथ निष्पादन रोक देता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-new-takdir',
  },
  {
    key: 'v11_qa_new_03_hukum_tabu',
    title: {
      ar: 'آلية معالجة الأخطاء بكتلة Hukum Tabu (coba/tabu/tebus/pasrah)',
      jv: 'Cara Kerja Hukum Tabu (coba/tabu/tebus/pasrah) kanggo Nangani Galat',
      su: 'Cara Gawé Hukum Tabu (coba/tabu/tebus/pasrah) pikeun Nanganan Galat',
      hi: 'त्रुटि प्रबंधन के लिए Hukum Tabu (coba/tabu/tebus/pasrah) की कार्यप्रणाली',
    },
    prompt: {
      ar: 'كيف تعمل بنية `coba maka ... tabu melanggar e maka ... pasrah` في UNUL لحماية عمليات الشبكة والملفات؟',
      jv: 'Kepiye cara kerjane blok `coba maka ... tabu melanggar e maka ... pasrah` ing UNUL kanggo nglindhungi operasi jaringan lan berkas?',
      su: 'Kumaha cara gawéna blok `coba maka ... tabu melanggar e maka ... pasrah` dina UNUL pikeun ngajaga operasi jaringan jeung berkas?',
      hi: 'UNUL में नेटवर्क और फ़ाइल ऑपरेशन सुरक्षित रखने के लिए `coba maka ... tabu melanggar e maka ... pasrah` कैसे काम करता है?',
    },
    answer: {
      ar: 'ينفّذ محرك Enki الشيفرة الحساسة داخل `coba maka`، فإذا حدث خطأ تشغيل (مثل انقطاع `setor()` أو قسمة على صفر) يقفز فورًا إلى `tabu melanggar e maka` مع تمرير نص الخطأ في المتغير `e`، ثم يغلق الكتلة بكلمة `pasrah` دون انهيار البرنامج بالكامل.',
      jv: 'Mesin Enki nglakokake kode berisiko ing jero `coba maka`. Yen ana error (kayata `setor()` gagal utawa bagi nol), eksekusi langsung mlumpat menyang `tabu melanggar e maka` karo pesen galat ing `e`, banjur ditutup `pasrah` tanpa mateni program.',
      su: 'Mesin Enki ngajalankeun kodeu bérisiko di jero `coba maka`. Mun aya galat (kawas `setor()` gagal atawa bagi nol), éksekusi langsung luncat ka `tabu melanggar e maka` mawa pesen galat dina `e`, tuluy ditutup ku `pasrah` tanpa maéhan program.',
      hi: 'Enki जोखिम भरा कोड `coba maka` में चलाता है; रनटाइम त्रुटि (`setor()` विफलता या शून्य विभाजन) होने पर नियंत्रण `tabu melanggar e maka` में जाता है जहाँ त्रुटि संदेश `e` में मिलता है, और अंत में `pasrah` से ब्लॉक बंद होता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-new-tabu',
  },
  {
    key: 'v11_qa_new_04_pipe_operator',
    title: {
      ar: 'فائدة عامل الأنبوب |> في كتابة تحويلات نصية واضحة في UNUL',
      jv: 'Pigunane Operator Pipa |> kanggo Aliran Transformasi Data ing UNUL',
      su: 'Mangpaat Operator Pipa |> pikeun Aliran Transformasi Data dina UNUL',
      hi: 'UNUL में स्वच्छ डेटा रूपांतरण के लिए |> पाइप ऑपरेटर का महत्व',
    },
    prompt: {
      ar: 'كيف يعمل عامل الأنبوب `|>` في UNUL عند ربط دوال مثل `huruf_besar()` و `ganti_teks()` و `ketik()`؟',
      jv: 'Kepiye cara kerjane operator pipa `|>` ing UNUL nalika nggandhengake `huruf_besar()`, `ganti_teks()`, lan `ketik()`?',
      su: 'Kumaha cara gawéna operator pipa `|>` dina UNUL nalika ngagandéngkeun `huruf_besar()`, `ganti_teks()`, jeung `ketik()`?',
      hi: 'UNUL में `huruf_besar()`, `ganti_teks()`, और `ketik()` को जोड़ने पर `|>` पाइप ऑपरेटर कैसे काम करता है?',
    },
    answer: {
      ar: 'يمرّر العامل `|>` ناتج التعبير الأيسر كأول معامل للدالة على اليمين. مثال: `teks |> huruf_besar() |> ketik()` يكافئ `ketik(huruf_besar(teks))` لكنه أسهل للقراءة من اليسار إلى اليمين دون تداخل أقواس.',
      jv: 'Operator `|>` ngoper asil saka sisih kiwa dadi argumen pisanan fungsi ing sisih tengen. Contone `teks |> huruf_besar() |> ketik()` padha karo `ketik(huruf_besar(teks))` nanging luwih gampang diwaca tanpa tumpukan kurung.',
      su: 'Operator `|>` ngoper hasil ti belah kénca jadi argumén kahiji fungsi di belah katuhu. Contona `teks |> huruf_besar() |> ketik()` sarua jeung `ketik(huruf_besar(teks))` tapi leuwih gampang dibaca tanpa tumpukan kurung.',
      hi: '`|>` ऑपरेटर बाईं ओर के परिणाम को दाईं ओर के फ़ंक्शन के पहले आर्गुमेंट में भेजता है। जैसे `teks |> huruf_besar() |> ketik()`, जो `ketik(huruf_besar(teks))` से अधिक पठनीय है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-new-pipe',
  },
  {
    key: 'v11_qa_new_05_imah_empty_bug21',
    title: {
      ar: 'لماذا يجب تجنّب القيم الفارغة عند حفظ ملفات .imah (BUG-ENKI-21)',
      jv: 'Kena Apa Kudu Ngindhari Nilai Kosong nalika Nyimpen .imah (BUG-ENKI-21)',
      su: 'Kunaon Kudu Ngahindarkeun Nilai Kosong nalika Nyimpen .imah (BUG-ENKI-21)',
      hi: '.imah फ़ाइल सहेजते समय रिक्त मान (BUG-ENKI-21) से क्यों बचना चाहिए',
    },
    prompt: {
      ar: 'لماذا قد يؤدي تصدير قيمة فارغة `ENKI_KOSONG` إلى إتلاف ملف `.imah` في Enki C، وما البديل الآمن؟',
      jv: 'Kena apa ngekspor nilai kosong `ENKI_KOSONG` bisa ngrusak berkas `.imah` ing Enki C, lan apa solusi amane?',
      su: 'Kunaon ngékspor nilai kosong `ENKI_KOSONG` bisa ngaruksak berkas `.imah` dina Enki C, sarta naon solusi amanna?',
      hi: 'Enki C में `ENKI_KOSONG` मान निर्यात करने से `.imah` फ़ाइल क्यों खराब हो सकती है और सुरक्षित विकल्प क्या है?',
    },
    answer: {
      ar: 'في `sihir_semayamkan_imah()` (`BUG-ENKI-21`)، لا يملك النوع `ENKI_KOSONG` فرع طباعة، فيكتب الملف سطرًا ناقصًا مثل `kunci = ` يفشل عند إعادة `impor()`. البديل الآمن: استبدل القيم الفارغة بنص واضح مثل `"TIDAK_ADA"` أو الرقم `0` قبل استدعاء `ekspor()`.',
      jv: 'Ing `sihir_semayamkan_imah()` (`BUG-ENKI-21`), tipe `ENKI_KOSONG` ora ditulis dadi literal, saengga berkas `.imah` dadi rusak (`kunci = `) lan gagal nalika di-`impor()`. Solusi amane: ganti nilai kosong nganggo `"TIDAK_ADA"` utawa `0` sadurunge `ekspor()`.',
      su: 'Dina `sihir_semayamkan_imah()` (`BUG-ENKI-21`), tipeu `ENKI_KOSONG` teu ditulis jadi literal, sahingga berkas `.imah` ruksak (`kunci = `) jeung gagal pas di-`impor()`. Solusi amanna: ganti nilai kosong ku `"TIDAK_ADA"` atawa `0` saméméh `ekspor()`.',
      hi: '`sihir_semayamkan_imah()` (`BUG-ENKI-21`) में `ENKI_KOSONG` का आउटपुट केस छूटा होने से फ़ाइल में अधूरी पंक्ति लिख जाती है जो `impor()` पर फेल होती है। सुरक्षित तरीका: `ekspor()` से पहले `"TIDAK_ADA"` या `0` सहेजें।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-new-bug21',
  },
  {
    key: 'v11_qa_new_06_utas_vs_portal_bug20',
    title: {
      ar: 'أفضل ممارسات التزامن باستخدام utas و jeda() وتفادي BUG-ENKI-20',
      jv: 'Praktek Paling Apik Konkurensi utas lan jeda() sarta Ngindhari BUG-ENKI-20',
      su: 'Praktek Pangalusna Konkurénsi utas jeung jeda() sarta Ngahindarkeun BUG-ENKI-20',
      hi: 'utas और jeda() संगामिति की सर्वोत्तम प्रथाएँ और BUG-ENKI-20 से बचाव',
    },
    prompt: {
      ar: 'ما الصيغة الصحيحة لتشغيل خيط خلفي بـ `utas` في Enki C، وما الاحتياط اللازم مع `buka_portal()` (BUG-ENKI-20)؟',
      jv: 'Apa sintaks resmi kanggo nglakokake utas latar ing Enki C, lan apa sing kudu diwaspadai saka `buka_portal()` (BUG-ENKI-20)?',
      su: 'Naon sintaks resmi pikeun ngajalankeun utas latar dina Enki C, sarta naon nu kudu diwaspadaan tina `buka_portal()` (BUG-ENKI-20)?',
      hi: 'Enki C में `utas` से बैकग्राउंड थ्रेड चलाने का सही सिंटैक्स क्या है और `buka_portal()` (BUG-ENKI-20) में क्या सावधानी रखनी चाहिए?',
    },
    answer: {
      ar: 'لتشغيل خيط خلفي استخدم استدعاء دالة مباشر `utas nama_fungsi()` (وليس `utas maka`) مع تأخير بالثواني الصحيحة `jeda(1)`. أما `buka_portal()` فيجب تفعيل `untuk array.dinamis` معها لتفادي `BUG-ENKI-20` (انعدام محاذاة `pthread_mutex_t` في الساحة الساكنة مما يسبب `futex EINVAL`).',
      jv: 'Kanggo nglakokake utas latar, tulis celukan fungsi `utas jeneng_fungsi()` (dudu `utas maka`) lan gunakna `jeda(1)` detik wutuh. Dene kanggo `buka_portal()`, wajib ngaktifake `untuk array.dinamis` supaya ora kena `BUG-ENKI-20` (`pthread_mutex_t` ora sejajar ing Arena Statis).',
      su: 'Pikeun ngajalankeun utas latar, tulis panggero fungsi `utas ngaran_fungsi()` (lain `utas maka`) jeung paké `jeda(1)` detik gembleng. Sedengkeun pikeun `buka_portal()`, wajib ngaktipkeun `untuk array.dinamis` sangkan teu kakeunaan `BUG-ENKI-20` (`pthread_mutex_t` teu sajajar dina Aréna Statis).',
      hi: 'बैकग्राउंड थ्रेड के लिए `utas fn_name()` (न कि `utas maka`) और पूर्णांक सेकंड `jeda(1)` उपयोग करें। `buka_portal()` का उपयोग करते समय `BUG-ENKI-20` (`pthread_mutex_t` एलाइनमेंट क्रैश) से बचने के लिए `untuk array.dinamis` सक्षम रखें।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/qa-new-utas-bug20',
  },
];

export const DEEP_STATIC_V11_QA_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;

  // Part A: 3 archetypes x 12 languages = 36 rows
  for (const arch of V11_QA_ALL_ARCHETYPES) {
    for (const lang of V11_ALL_LANGS) {
      const id = `static-v11-qa-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'qa',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: arch.prompt[lang],
          intro: arch.answer[lang],
          summary: `V11 12-language Enki C architectural Q&A (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  // Part B: 6 archetypes x 4 new languages = 24 rows
  for (const arch of V11_QA_NEW_ARCHETYPES) {
    for (const lang of V11_NEW_LANGS) {
      const id = `static-v11-qa-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'qa',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: arch.prompt[lang],
          intro: arch.answer[lang],
          summary: `V11 4-new-language Enki C architectural Q&A (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  return out;
})();
