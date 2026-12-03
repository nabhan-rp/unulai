import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { type V11AllLang } from './deep-static-v11-codegen';
import { V12_ALL_LANGS, V12_BADGE, V12_GROUP_A_LANGS } from './deep-static-v12-codegen';

interface V12TransArchetype {
  key: string;
  langs: V11AllLang[];
  sourceLabel: string;
  sourceFence: string;
  sourceCode: string;
  title: Partial<Record<V11AllLang, string>>;
  mappingNote: Partial<Record<V11AllLang, string>>;
  unulCode: string;
  sourceRef: string;
}

function makeV12TransPrompt(lang: V11AllLang, sourceLabel: string, fence: string, code: string): string {
  const block = `\`\`\`${fence}\n${code.trim()}\n\`\`\``;
  const lead: Record<V11AllLang, string> = {
    id: `Terjemahkan kode ${sourceLabel} berikut ke bahasa UNUL idiomatis yang lolos kompilasi dan eksekusi Enki C:`,
    en: `Translate the following ${sourceLabel} snippet into idiomatic UNUL verified on the Enki C engine:`,
    ja: `以下の ${sourceLabel} コードを Enki C 実行検証済みの自然な UNUL コードに翻訳してください:`,
    es: `Traduce el siguiente fragmento de ${sourceLabel} a UNUL idiomático verificado en Enki C:`,
    fr: `Traduis cet extrait ${sourceLabel} en UNUL idiomatique vérifié sur le moteur Enki C :`,
    de: `Übersetze diesen ${sourceLabel}-Code in idiomatisches, auf Enki C verifiziertes UNUL:`,
    zh: `请将以下 ${sourceLabel} 代码翻译为通过 Enki C 引擎验证的地道 UNUL 代码：`,
    ko: `다음 ${sourceLabel} 코드를 Enki C 엔진에서 검증된 관용적 UNUL 코드로 변환하세요:`,
    ar: `ترجم شيفرة ${sourceLabel} التالية إلى لغة UNUL سليمة ومختبرة على محرك Enki C:`,
    jv: `Terjemahna kode ${sourceLabel} ngisor iki menyang basa UNUL sing trep lan lolos mesin Enki C:`,
    su: `Tarjamahkeun kodeu ${sourceLabel} di handap ieu kana basa UNUL anu sah tur lolos mesin Enki C:`,
    hi: `निम्नलिखित ${sourceLabel} कोड को Enki C इंजन पर सत्यापित शुद्ध UNUL कोड में अनुवादित करें:`,
  };
  return `${lead[lang]}\n\n${block}`;
}

// ============================================================================
// 12 ALL-12-LANG ARCHETYPES (144) + 1 GROUP-A ARCHETYPE (6) = 150 ROWS
// Group A (id,en,ja,es,fr,de) = 13 each; Group B (zh,ko,ar,jv,su,hi) = 12 each
// ============================================================================
const V12_TRANS_ARCHETYPES: V12TransArchetype[] = [
  {
    key: 'v12_tr_01_py_dict_merge_agg',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `scores = [72, 88, 95, 64, 91]
passed = [s for s in scores if s >= 75]
print("count:", len(passed), "max:", max(passed))`,
    title: {
      id: 'Translasi Filter & Nilai Maksimum Python ke Loop UNUL 1-Indexed',
      en: 'Translate Python Filter & Max Aggregation to 1-Indexed UNUL',
      ja: 'Python フィルタと最大値集計から 1始まり UNUL への変換',
      es: 'Traducir Filtro y Máximo de Python a UNUL 1-Indexed',
      fr: 'Traduire Filtre et Maximum Python en UNUL Indexé à 1',
      de: 'Python-Filter & Maximum in 1-basiertes UNUL übersetzen',
      zh: '将 Python 过滤与最大值聚合翻译为 1 索引 UNUL',
      ko: 'Python 필터 및 최댓값 집계를 1-인덱스 UNUL로 변환',
      ar: 'ترجمة التصفية والقيمة العظمى من Python إلى UNUL بفهرسة 1',
      jv: 'Translasi Filter lan Nilai Maksimal Python menyang UNUL Indeks-1',
      su: 'Tarjamahkeun Filter jeung Nilai Maksimal Python kana UNUL Indéks-1',
      hi: 'Python फ़िल्टर और अधिकतम मान का 1-इंडेक्स UNUL में अनुवाद',
    },
    mappingNote: {
      id: 'List comprehension dipetakan ke `siklus selama i <= panjang(skor) maka` dengan `tambah_array()` serta pelacak `maks` manual.',
      en: 'Maps the list comprehension and `max()` to a 1-indexed `siklus selama` loop using `tambah_array()` and an explicit `maks` tracker.',
      ja: '内包表記と `max()` を1始まり `siklus selama` ループ・`tambah_array()`・最大値追跡変数へ変換します。',
      es: 'Convierte la comprensión y `max()` a un bucle `siklus selama` 1-indexed con `tambah_array()`.',
      fr: 'Transforme la compréhension et `max()` en boucle `siklus selama` indexée à 1 avec `tambah_array()`.',
      de: 'Überträgt List-Comprehension und `max()` in eine 1-basierte `siklus selama`-Schleife mit `tambah_array()`.',
      zh: '将列表推导式与 `max()` 转换为 1 索引 `siklus selama` 循环及 `tambah_array()`。',
      ko: '리스트 컴프리헨션과 `max()`를 1-인덱스 `siklus selama` 루프와 `tambah_array()`로 변환합니다.',
      ar: 'يحوّل التصفية و `max()` إلى حلقة `siklus selama` بفهرسة 1 مع `tambah_array()`.',
      jv: 'Ngowahi filter lan `max()` dadi loop `siklus selama` indeks-1 nganggo `tambah_array()`.',
      su: 'Ngarobah filter jeung `max()` jadi loop `siklus selama` indéks-1 maké `tambah_array()`.',
      hi: 'लिस्ट कॉम्प्रिहेंशन और `max()` को 1-इंडेक्स `siklus selama` लूप व `tambah_array()` में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft skor = [72, 88, 95, 64, 91]
takdir.soft lulus = []
takdir.soft maks = 0
takdir.soft i = 1

siklus selama i <= panjang(skor) maka
    takdir.soft v = skor[i]
    jika v >= 75 maka
        tambah_array(lulus, v)
        jika v > maks maka
            maks = v
        putus
    putus
    i = i + 1
putus

ketik("count: " + panjang(lulus) + " max: " + maks)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-py-max',
  },
  {
    key: 'v12_tr_02_c_gcd_euclid',
    langs: V12_ALL_LANGS,
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int gcd(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}`,
    title: {
      id: 'Translasi Algoritma FPB Euclid C ke Fungsi Native UNUL',
      en: 'Translate C Euclidean GCD Algorithm to Native UNUL Function',
      ja: 'C 言語ユークリッド互除法（GCD）から UNUL 関数への変換',
      es: 'Traducir Algoritmo MCD de Euclides en C a Función UNUL',
      fr: 'Traduire le PGCD d’Euclide en C vers une Fonction UNUL',
      de: 'C-Euklidischer ggT in eine native UNUL-Funktion übersetzen',
      zh: '将 C 语言欧几里得最大公约数函数翻译为 UNUL',
      ko: 'C 유클리드 최대공약수(GCD) 함수를 UNUL로 변환',
      ar: 'ترجمة خوارزمية القاسم المشترك الأكبر من C إلى دالة UNUL',
      jv: 'Translasi Algoritma FPB Euclid C menyang Fungsi UNUL',
      su: 'Tarjamahkeun Algoritma FPB Euclid C kana Fungsi UNUL',
      hi: 'C यूक्लिडियन GCD एल्गोरिदम का UNUL फ़ंक्शन में अनुवाद',
    },
    mappingNote: {
      id: 'Operator modulo `%` dan loop `while (b != 0)` C dipetakan langsung ke `siklus selama b != 0 maka ... putus` di dalam `ciptakan fungsi fpb(a, b) maka`.',
      en: 'Maps C `%` modulo and `while (b != 0)` cleanly to `siklus selama b != 0 maka ... putus` inside `ciptakan fungsi fpb(a, b) maka`.',
      ja: 'C の `%` と `while (b != 0)` を `ciptakan fungsi fpb(a, b)` 内の `siklus selama` ループへそのまま変換します。',
      es: 'Traduce `%` y `while (b != 0)` de C a `siklus selama b != 0 maka` dentro de `ciptakan fungsi fpb(a, b)`.',
      fr: 'Traduit `%` et `while (b != 0)` en `siklus selama b != 0 maka` dans `ciptakan fungsi fpb(a, b)`.',
      de: 'Überführt `%` und `while (b != 0)` direkt in `siklus selama b != 0 maka` innerhalb von `ciptakan fungsi fpb`.',
      zh: '将 C 的取模 `%` 与 `while` 映射为 `ciptakan fungsi fpb(a, b)` 中的 `siklus selama` 循环。',
      ko: 'C의 `%` 연산자와 `while (b != 0)`을 `ciptakan fungsi fpb(a, b)` 내부의 `siklus selama`로 매핑합니다.',
      ar: 'يحوّل عامل باقي القسمة `%` وحلقة `while` إلى `siklus selama b != 0 maka` داخل `ciptakan fungsi`.',
      jv: 'Operator `%` lan `while` C diowahi langsung dadi `siklus selama b != 0 maka` ing `ciptakan fungsi fpb(a, b)`.',
      su: 'Operator `%` jeung `while` C dipetakeun langsung kana `siklus selama b != 0 maka` dina `ciptakan fungsi fpb(a, b)`.',
      hi: 'C के `%` और `while (b != 0)` को सीधे `ciptakan fungsi fpb(a, b)` में `siklus selama` लूप में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi fpb(a, b) maka
    siklus selama b != 0 maka
        takdir.soft sisa = a % b
        a = b
        b = sisa
    putus
    pulang a
putus

ketik("FPB(48, 18)=" + fpb(48, 18))
ketik("FPB(105, 42)=" + fpb(105, 42))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-c-gcd',
  },
  {
    key: 'v12_tr_03_go_goroutine_channel',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Go',
    sourceFence: 'go',
    sourceCode: `ch := make(chan string, 4)
go func() { ch <- "job-alpha" }()
go func() { ch <- "job-beta" }()
fmt.Println(<-ch, <-ch)`,
    title: {
      id: 'Translasi Goroutine & Buffered Channel Go ke utas & buka_portal UNUL',
      en: 'Translate Go Goroutines & Buffered Channel to UNUL utas & buka_portal',
      ja: 'Go のゴルーチン＆バッファ付きチャネルから UNUL utas・buka_portal への変換',
      es: 'Traducir Goroutines y Canal Go a utas y buka_portal de UNUL',
      fr: 'Traduire Goroutines et Canal Go en utas et buka_portal UNUL',
      de: 'Go-Goroutinen & Channel in UNUL utas und buka_portal übersetzen',
      zh: '将 Go 协程与缓冲通道翻译为 UNUL utas 与 buka_portal',
      ko: 'Go 고루틴과 버퍼 채널을 UNUL utas 및 buka_portal로 변환',
      ar: 'ترجمة Goroutine وقنوات Go إلى utas و buka_portal في UNUL',
      jv: 'Translasi Goroutine lan Channel Go menyang utas lan buka_portal UNUL',
      su: 'Tarjamahkeun Goroutine jeung Channel Go kana utas jeung buka_portal UNUL',
      hi: 'Go गोरूटीन और चैनल का UNUL utas व buka_portal में अनुवाद',
    },
    mappingNote: {
      id: '`make(chan, 4)` menjadi `buka_portal(4)`, `ch <- v` menjadi `lempar()`, `<-ch` menjadi `tangkap()`, dan `go fn()` menjadi fungsi bernama + `utas fn()` di bawah `untuk array.dinamis`.',
      en: 'Maps `make(chan, 4)` to `buka_portal(4)`, send/recv to `lempar()`/`tangkap()`, and `go func()` to named functions invoked via `utas` under `untuk array.dinamis`.',
      ja: '`make(chan, 4)` を `buka_portal(4)`、送受信を `lempar()`/`tangkap()`、無名 goroutine を名前付き関数 + `utas` へ変換します。',
      es: 'Mapea `make(chan, 4)` a `buka_portal(4)` y goroutines anónimas a funciones nombradas con `utas` bajo `untuk array.dinamis`.',
      fr: 'Convertit `make(chan, 4)` en `buka_portal(4)` et les goroutines en fonctions nommées lancées par `utas`.',
      de: 'Bildet `make(chan, 4)` auf `buka_portal(4)` und Goroutinen auf benannte Funktionen mit `utas` ab.',
      zh: '将 `make(chan, 4)` 映射为 `buka_portal(4)`，并用命名函数配合 `utas` 替代匿名协程。',
      ko: '`make(chan, 4)`를 `buka_portal(4)`로, 익명 고루틴을 이름 있는 함수 + `utas`로 변환합니다.',
      ar: 'يحوّل `make(chan, 4)` إلى `buka_portal(4)` ويشغّل الدوال المسماة عبر `utas` تحت `untuk array.dinamis`.',
      jv: '`make(chan, 4)` dadi `buka_portal(4)` lan goroutine dadi fungsi jeneng + `utas` nganggo `untuk array.dinamis`.',
      su: '`make(chan, 4)` jadi `buka_portal(4)` jeung goroutine jadi fungsi ngaranan + `utas` dina `untuk array.dinamis`.',
      hi: '`make(chan, 4)` को `buka_portal(4)` और गोरूटीन को `utas` नामित फ़ंक्शन में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft ch = buka_portal(4)

ciptakan fungsi kirim_a() maka
    lempar(ch, "job-alpha")
putus

ciptakan fungsi kirim_b() maka
    lempar(ch, "job-beta")
putus

utas kirim_a()
utas kirim_b()

takdir.soft m1 = tangkap(ch)
takdir.soft m2 = tangkap(ch)
ketik("Diterima: " + m1 + " | " + m2)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-go-chan',
  },
  {
    key: 'v12_tr_04_rust_match_enum',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Rust',
    sourceFence: 'rust',
    sourceCode: `fn retry_delay(code: i32) -> i32 {
    match code {
        429 => 5000,
        503 => 2000,
        500 => 1000,
        _ => 0,
    }
}`,
    title: {
      id: 'Translasi Rust match Expression ke cocokkan UNUL',
      en: 'Translate Rust match Expression to UNUL cocokkan',
      ja: 'Rust の match 式から UNUL cocokkan ブロックへの変換',
      es: 'Traducir Expresión match de Rust a cocokkan de UNUL',
      fr: 'Traduire l’Expression match Rust en cocokkan UNUL',
      de: 'Rust match-Ausdruck in UNUL cocokkan übersetzen',
      zh: '将 Rust match 模式匹配翻译为 UNUL cocokkan',
      ko: 'Rust match 표현식을 UNUL cocokkan으로 변환',
      ar: 'ترجمة تعبير match في Rust إلى cocokkan في UNUL',
      jv: 'Translasi Ekspresi match Rust menyang cocokkan UNUL',
      su: 'Tarjamahkeun Éksprési match Rust kana cocokkan UNUL',
      hi: 'Rust match एक्सप्रेशन का UNUL cocokkan में अनुवाद',
    },
    mappingNote: {
      id: 'Setiap arm `match` Rust dipetakan ke `kasus <nilai>: ... putus`, wildcard `_` menjadi `lain maka ... putus`, diakhiri `putus` penutup `cocokkan`.',
      en: 'Maps each Rust match arm to `kasus <val>: ... putus`, `_` to `lain maka ... putus`, plus the outer `putus`.',
      ja: 'Rust の各アームを `kasus ... putus`、`_` を `lain maka ... putus` に変換し外側も `putus` で閉じます。',
      es: 'Mapea cada brazo de `match` a `kasus ... putus`, `_` a `lain maka ... putus` más el cierre externo.',
      fr: 'Associe chaque branche à `kasus ... putus`, `_` à `lain maka ... putus` et ajoute le `putus` externe.',
      de: 'Bildet jeden Arm auf `kasus ... putus`, `_` auf `lain maka ... putus` plus äußeres `putus` ab.',
      zh: '将每个分支转为 `kasus ... putus`，默认分支 `_` 转为 `lain maka ... putus`，并补足外层 `putus`。',
      ko: '각 분기를 `kasus ... putus`, `_`를 `lain maka ... putus`로 변환하고 외부 `putus`로 닫습니다.',
      ar: 'يحوّل كل فرع إلى `kasus ... putus` والافتراضي `_` إلى `lain maka ... putus` مع إغلاق خارجي.',
      jv: 'Saben cabang `match` dadi `kasus ... putus` lan `_` dadi `lain maka ... putus` ditambah `putus` njaba.',
      su: 'Unggal cabang `match` jadi `kasus ... putus` jeung `_` jadi `lain maka ... putus` ditambah `putus` luar.',
      hi: 'प्रत्येक `match` शाखा `kasus ... putus` और `_` `lain maka ... putus` में बदल जाती है।',
    },
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi jeda_ulang(kode) maka
    takdir.soft ms = 0
    cocokkan kode maka
        kasus 429 maka
            ms = 5000
        putus
        kasus 503 maka
            ms = 2000
        putus
        kasus 500 maka
            ms = 1000
        putus
        lain maka
            ms = 0
        putus
    putus
    pulang ms
putus

ketik("429->" + jeda_ulang(429) + " 503->" + jeda_ulang(503) + " 200->" + jeda_ulang(200))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-rust-match',
  },
  {
    key: 'v12_tr_05_js_string_slugify',
    langs: V12_ALL_LANGS,
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const slug = raw.trim().toLowerCase().replaceAll(" ", "-");
console.log(slug);`,
    title: {
      id: 'Translasi Method Chaining String JS ke Operator Pipa |> UNUL',
      en: 'Translate JS String Method Chaining to UNUL |> Pipe Operator',
      ja: 'JavaScript 文字列メソッドチェーンから UNUL |> パイプへの変換',
      es: 'Traducir Encadenado de Strings JS al Operador |> de UNUL',
      fr: 'Traduire le Chaînage de Chaînes JS en Opérateur |> UNUL',
      de: 'JS-String-Method-Chaining in den UNUL |>-Operator übersetzen',
      zh: '将 JavaScript 字符串链式调用翻译为 UNUL |> 管道',
      ko: 'JavaScript 문자열 메서드 체이닝을 UNUL |> 파이프로 변환',
      ar: 'ترجمة سلسلة دوال النصوص في JS إلى أنبوب |> في UNUL',
      jv: 'Translasi Chaining Teks JS menyang Pipa |> UNUL',
      su: 'Tarjamahkeun Chaining Téks JS kana Pipa |> UNUL',
      hi: 'JS स्ट्रिंग मेथड चेनिंग का UNUL |> पाइप में अनुवाद',
    },
    mappingNote: {
      id: 'Rantai `.toLowerCase().replaceAll(...)` dipetakan ke pipa `|> huruf_kecil() |> ganti_teks(...)` khas UNUL.',
      en: 'Maps `.toLowerCase().replaceAll(...)` to UNUL native pipeline `|> huruf_kecil() |> ganti_teks(...)`.',
      ja: '`.toLowerCase().replaceAll(...)` を UNUL 固有の `|> huruf_kecil() |> ganti_teks(...)` パイプへ変換します。',
      es: 'Traduce `.toLowerCase().replaceAll(...)` al flujo `|> huruf_kecil() |> ganti_teks(...)`.',
      fr: 'Convertit `.toLowerCase().replaceAll(...)` en pipeline `|> huruf_kecil() |> ganti_teks(...)`.',
      de: 'Übersetzt `.toLowerCase().replaceAll(...)` in die Pipe `|> huruf_kecil() |> ganti_teks(...)`.',
      zh: '将 `.toLowerCase().replaceAll(...)` 映射为 UNUL 原生管道 `|> huruf_kecil() |> ganti_teks(...)`。',
      ko: '`.toLowerCase().replaceAll(...)`를 UNUL 파이프 `|> huruf_kecil() |> ganti_teks(...)`로 변환합니다.',
      ar: 'يحوّل سلسلة الدوال النصية إلى أنبوب `|> huruf_kecil() |> ganti_teks(...)` الأصيل.',
      jv: 'Rantai `.toLowerCase().replaceAll(...)` dadi pipa `|> huruf_kecil() |> ganti_teks(...)`.',
      su: 'Ranté `.toLowerCase().replaceAll(...)` jadi pipa `|> huruf_kecil() |> ganti_teks(...)`.',
      hi: '`.toLowerCase().replaceAll(...)` को सीधे `|> huruf_kecil() |> ganti_teks(...)` में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft mentah = "Panduan Cepat Bahasa UNUL"
takdir.soft slug = mentah |> huruf_kecil() |> ganti_teks(" ", "-")
ketik("Slug: " + slug)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-js-pipe',
  },
  {
    key: 'v12_tr_06_py_try_except_finally',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `try:
    result = 500 / denom
except Exception as e:
    result = -1
finally:
    done = True`,
    title: {
      id: 'Translasi try/except/finally Python ke coba/tabu/tebus/pasrah UNUL',
      en: 'Translate Python try/except/finally to UNUL coba/tabu/tebus/pasrah',
      ja: 'Python の try/except/finally から UNUL coba/tabu/tebus/pasrah への変換',
      es: 'Traducir try/except/finally de Python a coba/tabu/tebus/pasrah UNUL',
      fr: 'Traduire try/except/finally Python en coba/tabu/tebus/pasrah UNUL',
      de: 'Python try/except/finally in UNUL coba/tabu/tebus/pasrah übersetzen',
      zh: '将 Python try/except/finally 翻译为 UNUL coba/tabu/tebus/pasrah',
      ko: 'Python try/except/finally를 UNUL coba/tabu/tebus/pasrah로 변환',
      ar: 'ترجمة try/except/finally من Python إلى coba/tabu/tebus/pasrah في UNUL',
      jv: 'Translasi try/except/finally Python menyang coba/tabu/tebus/pasrah UNUL',
      su: 'Tarjamahkeun try/except/finally Python kana coba/tabu/tebus/pasrah UNUL',
      hi: 'Python try/except/finally का UNUL coba/tabu/tebus/pasrah में अनुवाद',
    },
    mappingNote: {
      id: '`try:` -> `coba maka`, `except as e:` -> `tabu melanggar e maka`, `finally:` -> `tebus`, penutup -> `pasrah`, dan `True` -> `1`.',
      en: 'Maps `try:` to `coba maka`, `except as e:` to `tabu melanggar e maka`, `finally:` to `tebus`, closing with `pasrah`, and `True` to `1`.',
      ja: '`try`→`coba maka`、`except`→`tabu melanggar e maka`、`finally`→`tebus`、終端→`pasrah`、`True`→`1` へ変換します。',
      es: 'Mapea `try`/`except`/`finally` a `coba maka`/`tabu melanggar e maka`/`tebus`/`pasrah` y `True` a `1`.',
      fr: 'Associe `try`/`except`/`finally` à `coba maka`/`tabu melanggar e maka`/`tebus`/`pasrah` et `True` à `1`.',
      de: 'Bildet `try`/`except`/`finally` auf `coba maka`/`tabu melanggar e maka`/`tebus`/`pasrah` und `True` auf `1` ab.',
      zh: '将 `try`/`except`/`finally` 映射为 `coba maka`/`tabu melanggar e maka`/`tebus`/`pasrah`，并将 `True` 转为 `1`。',
      ko: '`try`/`except`/`finally`를 `coba maka`/`tabu melanggar e maka`/`tebus`/`pasrah`로, `True`를 `1`로 변환합니다.',
      ar: 'يحوّل `try/except/finally` إلى `coba/tabu melanggar/tebus/pasrah` و `True` إلى `1`.',
      jv: '`try/except/finally` dadi `coba/tabu melanggar/tebus/pasrah` lan `True` dadi `1`.',
      su: '`try/except/finally` jadi `coba/tabu melanggar/tebus/pasrah` jeung `True` jadi `1`.',
      hi: '`try/except/finally` को `coba/tabu melanggar/tebus/pasrah` और `True` को `1` में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft denom = 0
takdir.soft hasil = 0
takdir.soft selesai = 0

coba maka
    hasil = 500 / denom
tabu melanggar e maka
    hasil = -1
tebus maka
    selesai = 1
pasrah

ketik("Hasil=" + hasil + " Selesai=" + selesai)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-py-try-finally',
  },
  {
    key: 'v12_tr_07_cpp_ternary_clamp',
    langs: V12_ALL_LANGS,
    sourceLabel: 'C++',
    sourceFence: 'cpp',
    sourceCode: `int clamp(int x, int lo, int hi) {
    return (x < lo) ? lo : ((x > hi) ? hi : x);
}`,
    title: {
      id: 'Translasi Clamp Ternary C++ ke Fungsi & Ternari UNUL',
      en: 'Translate C++ Ternary Clamp to UNUL Function & Ternary',
      ja: 'C++ 三項演算子クランプから UNUL 関数・三項式への変換',
      es: 'Traducir Clamp Ternario de C++ a Función y Ternario UNUL',
      fr: 'Traduire le Clamp Ternaire C++ en Fonction et Ternaire UNUL',
      de: 'C++-Ternär-Clamp in UNUL-Funktion & Ternärausdruck übersetzen',
      zh: '将 C++ 三元截断函数 clamp 翻译为 UNUL',
      ko: 'C++ 삼항 연산자 clamp 함수를 UNUL로 변환',
      ar: 'ترجمة دالة clamp الثلاثية من C++ إلى UNUL',
      jv: 'Translasi Clamp Ternary C++ menyang Fungsi UNUL',
      su: 'Tarjamahkeun Clamp Ternary C++ kana Fungsi UNUL',
      hi: 'C++ टर्नरी क्लैम्प फ़ंक्शन का UNUL में अनुवाद',
    },
    mappingNote: {
      id: 'Menghindari kurung perbandingan `(x < lo)` (`BUG-ENKI-23`) dengan `jika x < lo maka` dan ekspresi ternari `jika x > hi maka hi lain x`.',
      en: 'Avoids parenthesized comparisons (`BUG-ENKI-23`) by using `jika x < lo maka` and UNUL ternary `jika x > hi maka hi lain x`.',
      ja: '`BUG-ENKI-23` 回避のため比較括弧を外し、`jika ... maka ... lain ...` で簡潔に表します。',
      es: 'Evita paréntesis de comparación (`BUG-ENKI-23`) usando `jika` y el ternario `jika x > hi maka hi lain x`.',
      fr: 'Évite les parenthèses de comparaison (`BUG-ENKI-23`) via `jika` et le ternaire `jika x > hi maka hi lain x`.',
      de: 'Vermeidet Klammervergleiche (`BUG-ENKI-23`) durch `jika` und `jika x > hi maka hi lain x`.',
      zh: '去掉比较外层括号（规避 `BUG-ENKI-23`），并用 UNUL 条件与三元表达式实现截断。',
      ko: '괄호 비교식(`BUG-ENKI-23`)을 제거하고 UNUL `jika`와 삼항식으로 매핑합니다.',
      ar: 'يتجنب أقواس المقارنة (`BUG-ENKI-23`) باستخدام `jika` والتعبير الثلاثي `jika x > hi maka hi lain x`.',
      jv: 'Ngindhari kurung perbandingan (`BUG-ENKI-23`) nganggo `jika` lan ternari `jika x > hi maka hi lain x`.',
      su: 'Ngahindarkeun kurung babandingan (`BUG-ENKI-23`) maké `jika` jeung térnari `jika x > hi maka hi lain x`.',
      hi: 'कोष्ठक तुलना (`BUG-ENKI-23`) से बचते हुए `jika` और टर्नरी `jika x > hi maka hi lain x` का उपयोग करता है।',
    },
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi jepit(x, bawah, atas) maka
    jika x < bawah maka
        pulang bawah
    putus
    pulang jika x > atas maka atas lain x
putus

ketik("Low=" + jepit(-5, 0, 100) + " Mid=" + jepit(42, 0, 100) + " High=" + jepit(180, 0, 100))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-cpp-clamp',
  },
  {
    key: 'v12_tr_08_node_json_file_rw',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Node.js',
    sourceFence: 'javascript',
    sourceCode: `fs.writeFileSync("state.json", JSON.stringify({ ok: 1, retries: 3 }));
const cfg = JSON.parse(fs.readFileSync("state.json", "utf8"));
console.log(cfg.retries);`,
    title: {
      id: 'Translasi JSON File I/O Node.js ke ekspor() dan impor() .imah UNUL',
      en: 'Translate Node.js JSON File I/O to UNUL .imah ekspor() & impor()',
      ja: 'Node.js JSON ファイル入出力から UNUL .imah ekspor()/impor() への変換',
      es: 'Traducir JSON File I/O de Node.js a ekspor() e impor() .imah UNUL',
      fr: 'Traduire les E/S JSON Node.js en ekspor() et impor() .imah UNUL',
      de: 'Node.js JSON-Datei-I/O in UNUL .imah ekspor() & impor() übersetzen',
      zh: '将 Node.js JSON 文件读写翻译为 UNUL .imah ekspor() 与 impor()',
      ko: 'Node.js JSON 파일 입출력을 UNUL .imah ekspor()/impor()로 변환',
      ar: 'ترجمة قراءة وكتابة ملفات JSON في Node.js إلى ekspor() و impor() في UNUL',
      jv: 'Translasi File JSON Node.js menyang ekspor() lan impor() .imah UNUL',
      su: 'Tarjamahkeun File JSON Node.js kana ekspor() jeung impor() .imah UNUL',
      hi: 'Node.js JSON फ़ाइल I/O का UNUL .imah ekspor() व impor() में अनुवाद',
    },
    mappingNote: {
      id: '`JSON.stringify` + `writeFileSync` menjadi satu panggilan `ekspor(obj, "state_v12.imah")`, dan `readFileSync` + `JSON.parse` menjadi `impor("state_v12.imah")`.',
      en: 'Replaces `JSON.stringify`+`writeFileSync` with `ekspor(obj, "state_v12.imah")` and `readFileSync`+`JSON.parse` with `impor("state_v12.imah")`.',
      ja: '`writeFileSync`+`JSON.stringify` を `ekspor()`、`readFileSync`+`JSON.parse` を `impor()` へ簡潔に置換します。',
      es: 'Reemplaza la pareja JSON+fs por `ekspor(obj, "state_v12.imah")` e `impor("state_v12.imah")`.',
      fr: 'Remplace JSON+fs par `ekspor(obj, "state_v12.imah")` et `impor("state_v12.imah")`.',
      de: 'Ersetzt JSON+fs durch `ekspor(obj, "state_v12.imah")` und `impor("state_v12.imah")`.',
      zh: '用 `ekspor(obj, "state_v12.imah")` 与 `impor("state_v12.imah")` 一步替代 JSON 序列化与文件读写。',
      ko: 'JSON+fs 조합을 `ekspor(obj, "state_v12.imah")`와 `impor("state_v12.imah")`로 간결하게 치환합니다.',
      ar: 'يستبدل JSON+fs بدالتي `ekspor(obj, "state_v12.imah")` و `impor("state_v12.imah")`.',
      jv: 'Ngganti JSON+fs nganggo `ekspor(obj, "state_v12.imah")` lan `impor("state_v12.imah")`.',
      su: 'Ngaganti JSON+fs maké `ekspor(obj, "state_v12.imah")` jeung `impor("state_v12.imah")`.',
      hi: 'JSON+fs के स्थान पर सीधे `ekspor(obj, "state_v12.imah")` और `impor("state_v12.imah")` उपयोग करता है।',
    },
    unulCode: `datang
untuk array.dinamis

ekspor({ "ok": 1, "retries": 3 }, "state_v12.imah")
takdir.soft cfg = impor("state_v12.imah")
ketik("ok=" + cfg.ok + " retries=" + cfg.retries)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-node-imah',
  },
  {
    key: 'v12_tr_09_ruby_unless_guard',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Ruby',
    sourceFence: 'ruby',
    sourceCode: `def check_quota(used, limit)
  unless used < limit
    return "BLOCKED"
  end
  "ALLOWED"
end`,
    title: {
      id: 'Translasi Blok unless Ruby ke Blok kecuali Mandiri UNUL',
      en: 'Translate Ruby unless Guard Block to Standalone UNUL kecuali',
      ja: 'Ruby の unless ガードから UNUL の独立 kecuali ブロックへの変換',
      es: 'Traducir Bloque unless de Ruby a kecuali Independiente en UNUL',
      fr: 'Traduire le Bloc unless Ruby en kecuali Autonome UNUL',
      de: 'Ruby unless-Block in eigenständiges UNUL kecuali übersetzen',
      zh: '将 Ruby unless 守卫块翻译为 UNUL 独立 kecuali 块',
      ko: 'Ruby unless 가드 블록을 UNUL 독립 kecuali 블록으로 변환',
      ar: 'ترجمة كتلة unless في Ruby إلى kecuali المستقلة في UNUL',
      jv: 'Translasi Blok unless Ruby menyang Blok kecuali Mandiri UNUL',
      su: 'Tarjamahkeun Blok unless Ruby kana Blok kecuali Mandiri UNUL',
      hi: 'Ruby unless गार्ड ब्लॉक का स्वतंत्र UNUL kecuali में अनुवाद',
    },
    mappingNote: {
      id: 'Di Enki C (`enki_parser.c`), `kecuali <syarat> maka ... putus` adalah padanan persis `unless ... end` Ruby (bukan `else if`).',
      en: 'In Enki C (`enki_parser.c`), `kecuali <cond> maka ... putus` is the exact equivalent of Ruby `unless ... end` (not `else if`).',
      ja: 'Enki C の `kecuali <条件> maka ... putus` は Ruby の `unless ... end` と完全に対応する独立構文です。',
      es: 'En Enki C, `kecuali <cond> maka ... putus` equivale exactamente a `unless ... end` de Ruby.',
      fr: 'Dans Enki C, `kecuali <cond> maka ... putus` correspond exactement à `unless ... end` en Ruby.',
      de: 'In Enki C entspricht `kecuali <bed> maka ... putus` exakt dem Ruby-`unless ... end`.',
      zh: '在 Enki C 中，`kecuali <条件> maka ... putus` 正好对应 Ruby 的 `unless ... end`。',
      ko: 'Enki C의 `kecuali <조건> maka ... putus`는 Ruby의 `unless ... end`에 정확히 대응합니다.',
      ar: 'في Enki C تطابق `kecuali <شرط> maka ... putus` بنية `unless ... end` في Ruby تمامًا.',
      jv: 'Ing Enki C, `kecuali <syarat> maka ... putus` persis karo `unless ... end` ing Ruby.',
      su: 'Dina Enki C, `kecuali <syarat> maka ... putus` sarua pisan jeung `unless ... end` di Ruby.',
      hi: 'Enki C में `kecuali <शर्त> maka ... putus` ठीक Ruby के `unless ... end` के समतुल्य है।',
    },
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi cek_kuota(pakai, batas) maka
    kecuali pakai < batas maka
        pulang "BLOCKED"
    putus
    pulang "ALLOWED"
putus

ketik("Uji1=" + cek_kuota(3, 5) + " Uji2=" + cek_kuota(5, 5))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-ruby-unless',
  },
  {
    key: 'v12_tr_10_sql_like_filter',
    langs: V12_ALL_LANGS,
    sourceLabel: 'SQL + Python',
    sourceFence: 'python',
    sourceCode: `# SELECT name FROM items WHERE price <= 20000 AND stock > 0
items = [{"name":"buku","price":18000,"stock":4}, {"name":"tas","price":95000,"stock":2}, {"name":"pena","price":5000,"stock":0}]
out = [x["name"] for x in items if x["price"] <= 20000 and x["stock"] > 0]`,
    title: {
      id: 'Translasi Kueri Filter Multi-Syarat ke Array Objek UNUL',
      en: 'Translate Multi-Condition Query Filter to UNUL Object Array Loop',
      ja: '複数条件クエリフィルタから UNUL オブジェクト配列ループへの変換',
      es: 'Traducir Filtro Multicondición a Bucle de Objetos UNUL',
      fr: 'Traduire un Filtre Multicritère en Boucle d’Objets UNUL',
      de: 'Mehrfach-Filterabfrage in UNUL-Objektarray-Schleife übersetzen',
      zh: '将多条件筛选查询翻译为 UNUL 对象数组循环',
      ko: '다중 조건 필터 쿼리를 UNUL 객체 배열 루프로 변환',
      ar: 'ترجمة استعلام تصفية متعدد الشروط إلى حلقة كائنات UNUL',
      jv: 'Translasi Filter Multi-Syarat menyang Array Objek UNUL',
      su: 'Tarjamahkeun Filter Multi-Syarat kana Array Objék UNUL',
      hi: 'बहु-शर्त क्वेरी फ़िल्टर का UNUL ऑब्जेक्ट ऐरे लूप में अनुवाद',
    },
    mappingNote: {
      id: 'Kondisi majemuk `and` diterjemahkan ke `dan` tanpa tanda kurung, dan elemen objek diakses lewat `item.harga` serta `item.stok`.',
      en: 'Translates `and` to flat `dan` without parentheses, binding each record (`takdir.soft item = barang[i]`) to inspect `item.harga` and `item.stok`.',
      ja: '`and` を括弧なしの `dan` に変換し、`item = barang[i]` の各プロパティを参照します。',
      es: 'Traduce `and` a `dan` plano y lee `item.harga` y `item.stok` tras asignar `item = barang[i]`.',
      fr: 'Traduit `and` en `dan` sans parenthèses et accède à `item.harga` et `item.stok`.',
      de: 'Übersetzt `and` in flaches `dan` und liest `item.harga` sowie `item.stok`.',
      zh: '将 `and` 映射为扁平 `dan`，绑定 `item = barang[i]` 后读取属性过滤。',
      ko: '`and`를 평탄한 `dan`으로 매핑하고 `item = barang[i]`의 필드를 검사합니다.',
      ar: 'يحوّل `and` إلى `dan` المسطحة ويفحص خصائص كل عنصر `item = barang[i]`.',
      jv: '`and` dadi `dan` tanpa kurung lan maca `item.harga` karo `item.stok`.',
      su: '`and` jadi `dan` tanpa kurung jeung maca `item.harga` katut `item.stok`.',
      hi: '`and` को `dan` में बदलता है और `item = barang[i]` की प्रॉपर्टी जांचता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft barang = [
    { "nama": "buku", "harga": 18000, "stok": 4 },
    { "nama": "tas", "harga": 95000, "stok": 2 },
    { "nama": "pena", "harga": 5000, "stok": 0 }
]

takdir.soft cocok_list = []
takdir.soft i = 1
siklus selama i <= panjang(barang) maka
    takdir.soft item = barang[i]
    jika item.harga <= 20000 dan item.stok > 0 maka
        tambah_array(cocok_list, item.nama)
    putus
    i = i + 1
putus

ketik("Hasil=" + panjang(cocok_list) + " Pertama=" + cocok_list[1])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-sql-filter',
  },
  {
    key: 'v12_tr_11_bash_shell_pipeline',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Bash',
    sourceFence: 'bash',
    sourceCode: `OUT=$(echo "unul_ready")
echo "STATUS=\${OUT^^}"`,
    title: {
      id: 'Translasi Command Substitution Bash ke eksekusi() & Pipa |> UNUL',
      en: 'Translate Bash Command Substitution to UNUL eksekusi() & |> Pipe',
      ja: 'Bash コマンド置換から UNUL eksekusi()・|> パイプへの変換',
      es: 'Traducir Sustitución de Comandos Bash a eksekusi() y |> UNUL',
      fr: 'Traduire la Substitution de Commande Bash en eksekusi() et |> UNUL',
      de: 'Bash-Command-Substitution in UNUL eksekusi() & |> übersetzen',
      zh: '将 Bash 命令替换翻译为 UNUL eksekusi() 与 |> 管道',
      ko: 'Bash 명령 치환을 UNUL eksekusi() 및 |> 파이프로 변환',
      ar: 'ترجمة استبدال أوامر Bash إلى eksekusi() وأنبوب |> في UNUL',
      jv: 'Translasi Command Substitution Bash menyang eksekusi() lan |> UNUL',
      su: 'Tarjamahkeun Command Substitution Bash kana eksekusi() jeung |> UNUL',
      hi: 'Bash कमांड सब्स्टीट्यूशन का UNUL eksekusi() व |> पाइप में अनुवाद',
    },
    mappingNote: {
      id: '`$(...)` dipetakan ke `eksekusi(...)` dan uppercase `${OUT^^}` dipetakan ke `|> huruf_besar()`.',
      en: 'Maps `$(...)` to `eksekusi(...)` and Bash `${OUT^^}` uppercasing to `|> huruf_besar()`.',
      ja: '`$(...)` を `eksekusi(...)`、大文字変換を `|> huruf_besar()` へ対応付けます。',
      es: 'Mapea `$(...)` a `eksekusi(...)` y `${OUT^^}` a `|> huruf_besar()`.',
      fr: 'Associe `$(...)` à `eksekusi(...)` et `${OUT^^}` à `|> huruf_besar()`.',
      de: 'Bildet `$(...)` auf `eksekusi(...)` und `${OUT^^}` auf `|> huruf_besar()` ab.',
      zh: '将 `$(...)` 转为 `eksekusi(...)`，将大写转换转为 `|> huruf_besar()`。',
      ko: '`$(...)`를 `eksekusi(...)`로, 대문자 변환을 `|> huruf_besar()`로 변환합니다.',
      ar: 'يحوّل `$(...)` إلى `eksekusi(...)` وتحويل الأحرف الكبيرة إلى `|> huruf_besar()`.',
      jv: '`$(...)` dadi `eksekusi(...)` lan huruf gedhe dadi `|> huruf_besar()`.',
      su: '`$(...)` jadi `eksekusi(...)` jeung hurup gedé jadi `|> huruf_besar()`.',
      hi: '`$(...)` को `eksekusi(...)` और अपरकेस को `|> huruf_besar()` में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft mentah = eksekusi("printf unul_ready")
takdir.soft besar = mentah |> huruf_besar()
ketik("STATUS=" + besar)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-bash-exec',
  },
  {
    key: 'v12_tr_12_py_bubble_sort',
    langs: V12_ALL_LANGS,
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `nums = [40, 10, 30, 20]
for i in range(len(nums)):
    for j in range(len(nums) - 1):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
print(nums[0], nums[-1])`,
    title: {
      id: 'Translasi Bubble Sort Python ke Array Mutasi Indeks-1 UNUL',
      en: 'Translate Python Bubble Sort to 1-Indexed UNUL Array Mutation',
      ja: 'Python バブルソートから 1始まり UNUL 配列ソートへの変換',
      es: 'Traducir Ordenamiento Burbuja de Python a UNUL 1-Indexed',
      fr: 'Traduire le Tri à Bulles Python en UNUL Indexé à 1',
      de: 'Python Bubble-Sort in 1-basiertes UNUL übersetzen',
      zh: '将 Python 冒泡排序翻译为 1 索引 UNUL 数组排序',
      ko: 'Python 버블 정렬을 1-인덱스 UNUL 배열 정렬로 변환',
      ar: 'ترجمة فرز الفقاعة من Python إلى مصفوفة UNUL بفهرسة 1',
      jv: 'Translasi Bubble Sort Python menyang Array Indeks-1 UNUL',
      su: 'Tarjamahkeun Bubble Sort Python kana Array Indéks-1 UNUL',
      hi: 'Python बबल सॉर्ट का 1-इंडेक्स UNUL ऐरे में अनुवाद',
    },
    mappingNote: {
      id: 'Pertukaran tuple `a, b = b, a` dipecah memakai variabel sementara `tmp`, dan rentang indeks `0..n-2` digeser ke `1..n-1`.',
      en: 'Expands tuple swap into a temporary `tmp` variable and shifts loop bounds from `0..n-2` to 1-indexed `1..n-1`.',
      ja: 'タプル交換を一時変数 `tmp` へ展開し、範囲を1始まりの `1..n-1` へ調整します。',
      es: 'Descompone el intercambio con `tmp` y ajusta los límites al rango base 1 (`1..n-1`).',
      fr: 'Décompose l’échange via `tmp` et décale les bornes vers l’indexation à 1 (`1..n-1`).',
      de: 'Ersetzt Tuple-Swap durch `tmp` und verschiebt die Indizes auf `1..n-1`.',
      zh: '将元组交换改写为临时变量 `tmp`，并将循环边界调整为 1 索引 `1..n-1`。',
      ko: '튜플 스왑을 임시 변수 `tmp`로 풀고 루프 범위를 1-인덱스 `1..n-1`로 맞춥니다.',
      ar: 'يستبدل التبديل بمتغير مؤقت `tmp` ويضبط حدود الحلقة لتبدأ من 1 (`1..n-1`).',
      jv: 'Tukar nilai nganggo variabel `tmp` lan batas indeks digeser dadi `1..n-1`.',
      su: 'Silih tukeur nilai maké variabel `tmp` jeung wates indéks digésér jadi `1..n-1`.',
      hi: 'टपल स्वैप को `tmp` वेरिएबल से बदलकर लूप सीमा `1..n-1` (1-इंडेक्स) की गई है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft angka = [40, 10, 30, 20]
takdir.soft n = panjang(angka)
takdir.soft i = 1

siklus selama i <= n maka
    takdir.soft j = 1
    siklus selama j < n maka
        jika angka[j] > angka[j + 1] maka
            takdir.soft tmp = angka[j]
            angka[j] = angka[j + 1]
            angka[j + 1] = tmp
        putus
        j = j + 1
    putus
    i = i + 1
putus

ketik("Min=" + angka[1] + " Max=" + angka[n])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-py-bubble',
  },
  // 13th archetype: Group A only (6 languages: id, en, ja, es, fr, de) -> +6 rows => 150 total!
  {
    key: 'v12_tr_13_ts_config_defaults',
    langs: V12_GROUP_A_LANGS,
    sourceLabel: 'TypeScript',
    sourceFence: 'typescript',
    sourceCode: `interface Opts { host?: string; timeout?: number }
function resolveOpts(o: Opts) {
  return { host: o.host ?? "127.0.0.1", timeout: o.timeout ?? 3000 };
}`,
    title: {
      id: 'Translasi Nullish Coalescing TypeScript (??) ke Pemeriksaan kosong UNUL',
      en: 'Translate TypeScript Nullish Coalescing (??) to UNUL kosong Checks',
      ja: 'TypeScript の Null 合体演算子（??）から UNUL kosong 判定への変換',
      es: 'Traducir Coalescencia Nula (??) de TypeScript a Verificación kosong UNUL',
      fr: 'Traduire la Coalescence Nulle TypeScript (??) en Tests kosong UNUL',
      de: 'TypeScript Nullish Coalescing (??) in UNUL kosong-Prüfungen übersetzen',
    },
    mappingNote: {
      id: 'Operator `??` TypeScript dipetakan ke pengecekan eksplisit `jika val == kosong maka ... putus` pada objek konfigurasi UNUL.',
      en: 'Maps TypeScript `??` defaults to explicit `jika val == kosong maka ... putus` checks on UNUL objects.',
      ja: 'TypeScript の `??` を UNUL の明示的な `jika val == kosong maka` 判定へ変換します。',
      es: 'Convierte `??` de TypeScript en comprobaciones explícitas `jika val == kosong maka`.',
      fr: 'Traduit `??` en vérifications explicites `jika val == kosong maka`.',
      de: 'Übersetzt `??` in explizite `jika val == kosong maka`-Prüfungen.',
    },
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi normalisasi_opsi(h, t) maka
    takdir.soft host_final = h
    takdir.soft timeout_final = t
    jika host_final == kosong maka
        host_final = "127.0.0.1"
    putus
    jika timeout_final == kosong maka
        timeout_final = 3000
    putus
    pulang { "host": host_final, "timeout": timeout_final }
putus

takdir.soft cfg = normalisasi_opsi(kosong, 1500)
ketik("host=" + cfg.host + " timeout=" + cfg.timeout)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/tr-ts-nullish',
  },
];

const V12_TR_STR_MAP: Record<string, Record<Exclude<V11AllLang, 'id'>, string>> = {
  'Diterima: ': {
    en: 'Received: ',
    ja: '受信: ',
    es: 'Recibido: ',
    fr: 'Recu: ',
    de: 'Empfangen: ',
    zh: '已接收: ',
    ko: '수신됨: ',
    ar: 'المستلم: ',
    jv: 'Katampa: ',
    su: 'Ditampi: ',
    hi: 'प्राप्त: ',
  },
};

function localizeV12Translation(code: string, lang: V11AllLang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [src, map] of Object.entries(V12_TR_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V12_TRANSLATION_ENTRIES: DatasetEntry[] = (() => {
  const entries: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V12_TRANS_ARCHETYPES) {
    for (const lang of arch.langs) {
      entries.push(
        makeV5Entry({
          id: `static-v12-tr-${String(seq).padStart(3, '0')}`,
          category: 'translation',
          lang,
          title: `[${V12_BADGE[lang]}] ${arch.title[lang]!}`,
          sourceRef: `${arch.sourceRef}/${lang}`,
          userPrompt: makeV12TransPrompt(lang, arch.sourceLabel, arch.sourceFence, arch.sourceCode),
          intro: arch.mappingNote[lang]!,
          unulCode: localizeV12Translation(arch.unulCode, lang),
          summary: `V12 12-Bahasa (${lang.toUpperCase()}) · ${arch.key}`,
        })
      );
      seq += 1;
    }
  }
  return entries;
})();
