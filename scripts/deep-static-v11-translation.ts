import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import {
  V11_ALL_LANGS,
  V11_BADGE,
  V11_NEW_LANGS,
  type V11AllLang,
  type V11NewLang,
} from './deep-static-v11-codegen';

interface V11TransAllArchetype {
  key: string;
  sourceLabel: string;
  sourceFence: string;
  sourceCode: string;
  title: Record<V11AllLang, string>;
  mappingNote: Record<V11AllLang, string>;
  unulCode: string;
  sourceRef: string;
}

interface V11TransNewArchetype {
  key: string;
  sourceLabel: string;
  sourceFence: string;
  sourceCode: string;
  title: Record<V11NewLang, string>;
  mappingNote: Record<V11NewLang, string>;
  unulCode: string;
  sourceRef: string;
}

function makeTransPrompt(lang: V11AllLang, sourceLabel: string, fence: string, code: string): string {
  const block = `\`\`\`${fence}\n${code.trim()}\n\`\`\``;
  const lead: Record<V11AllLang, string> = {
    id: `Terjemahkan kode ${sourceLabel} berikut ke bahasa UNUL yang idiomatis dan lolos verifikasi Enki C:`,
    en: `Translate the following ${sourceLabel} code into idiomatic, Enki-C-verified UNUL:`,
    ja: `次の ${sourceLabel} コードを Enki C 準拠の自然な UNUL コードへ変換してください:`,
    es: `Traduce el siguiente código ${sourceLabel} a UNUL idiomático y verificado por Enki C:`,
    fr: `Traduis le code ${sourceLabel} suivant en UNUL idiomatique vérifié par Enki C :`,
    de: `Übersetze den folgenden ${sourceLabel}-Code in idiomatisches, Enki-C-verifiziertes UNUL:`,
    zh: `请将以下 ${sourceLabel} 代码翻译为符合 Enki C 规范的地道 UNUL 代码：`,
    ko: `다음 ${sourceLabel} 코드를 Enki C 검증을 통과하는 관용적 UNUL 코드로 변환하세요:`,
    ar: `ترجم شيفرة ${sourceLabel} التالية إلى لغة UNUL سليمة ومتوافقة مع محرك Enki C:`,
    jv: `Terjemahna kode ${sourceLabel} ing ngisor iki menyang basa UNUL sing bener lan lolos Enki C:`,
    su: `Tarjamahkeun kodeu ${sourceLabel} di handap ieu kana basa UNUL anu sah tur lolos Enki C:`,
    hi: `निम्नलिखित ${sourceLabel} कोड को Enki C सत्यापित शुद्ध UNUL कोड में अनुवादित करें:`,
  };
  return `${lead[lang]}\n\n${block}`;
}

// ============================================================================
// PART A: 5 ALL-12-LANGUAGE TRANSLATION ARCHETYPES (5 x 12 = 60 rows)
// ============================================================================
const V11_TRANS_ALL_ARCHETYPES: V11TransAllArchetype[] = [
  {
    key: 'v11_tr_all_01_python_csv_filter',
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `rows = ["teh,15000", "kopi,28000", "susu,12000"]
premium = [r.split(",")[0].upper() for r in rows if int(r.split(",")[1]) >= 15000]
print(len(premium), premium[0])`,
    title: {
      id: 'Translasi List Comprehension Python ke Loop 1-Indexed & Pipa UNUL',
      en: 'Translate Python List Comprehension to 1-Indexed UNUL Loop & Pipe',
      ja: 'Python リスト内包表記から 1始まり UNUL ループ＆パイプへの変換',
      es: 'Traducir List Comprehension de Python a Bucle 1-Indexed UNUL',
      fr: 'Traduire une Compréhension Python en Boucle UNUL Indexée à 1',
      de: 'Python-List-Comprehension in 1-basiertes UNUL mit Pipe übersetzen',
      zh: '将 Python 列表推导式翻译为 1 索引 UNUL 循环与管道',
      ko: 'Python 리스트 컴프리헨션을 1-인덱스 UNUL 루프와 파이프로 변환',
      ar: 'ترجمة Python List Comprehension إلى حلقة UNUL بفهرسة 1 وأنبوب |>',
      jv: 'Translasi List Comprehension Python menyang Loop Indeks-1 UNUL',
      su: 'Tarjamahkeun List Comprehension Python kana Loop Indéks-1 UNUL',
      hi: 'Python लिस्ट कॉम्प्रिहेंशन का 1-इंडेक्स UNUL लूप और पाइप में अनुवाद',
    },
    mappingNote: {
      id: '`r.split(",")[0]` dipetakan ke 1-indexed `bagian[1]`, `int()` ke `ke_angka()`, dan `append` ke `tambah_array()` dengan `untuk array.dinamis`.',
      en: 'Maps `split()[0]` to 1-indexed `bagian[1]`, `int()` to `ke_angka()`, and `append` to `tambah_array()` under `untuk array.dinamis`.',
      ja: '`split()[0]` を1始まり `bagian[1]`、`int()` を `ke_angka()`、追加を `tambah_array()` に変換します。',
      es: 'Mapea `split()[0]` a `bagian[1]` (índice 1), `int()` a `ke_angka()` y agrega con `tambah_array()`.',
      fr: 'Associe `split()[0]` à `bagian[1]` (index 1), `int()` à `ke_angka()` et l’ajout à `tambah_array()`.',
      de: 'Bildet `split()[0]` auf `bagian[1]` (1-basiert), `int()` auf `ke_angka()` und `append` auf `tambah_array()` ab.',
      zh: '将 `split()[0]` 映射为 1 索引 `bagian[1]`，`int()` 转为 `ke_angka()`，并用 `tambah_array()` 追加元素。',
      ko: '`split()[0]`을 1-인덱스 `bagian[1]`로, `int()`를 `ke_angka()`로, 추가를 `tambah_array()`로 매핑합니다.',
      ar: 'يحوّل `split()[0]` إلى الفهرس 1 `bagian[1]` و `int()` إلى `ke_angka()` مع `tambah_array()`.',
      jv: '`split()[0]` diowahi dadi indeks-1 `bagian[1]`, `int()` dadi `ke_angka()`, lan ditambah nganggo `tambah_array()`.',
      su: '`split()[0]` dirobah jadi indéks-1 `bagian[1]`, `int()` jadi `ke_angka()`, tuluy ditambahkeun maké `tambah_array()`.',
      hi: '`split()[0]` को 1-इंडेक्स `bagian[1]`, `int()` को `ke_angka()` और जोड़ने को `tambah_array()` में बदलता है।',
    },
    unulCode: `datang
untuk array.dinamis

takdir.soft baris = ["teh,15000", "kopi,28000", "susu,12000"]
takdir.soft premium = []
takdir.soft i = 1

siklus selama i <= panjang(baris) maka
    takdir.soft bagian = pecah_teks(baris[i], ",")
    jika ke_angka(bagian[2]) >= 15000 maka
        takdir.soft nama = bagian[1] |> huruf_besar()
        tambah_array(premium, nama)
    putus
    i = i + 1
putus

ketik(panjang(premium) + " " + premium[1])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-py-listcomp',
  },
  {
    key: 'v11_tr_all_02_c_switch_status',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `const char* describe_code(int code) {
    switch (code) {
        case 200: return "OK";
        case 404: return "NOT_FOUND";
        case 500: return "SERVER_ERR";
        default:  return "UNKNOWN";
    }
}`,
    title: {
      id: 'Translasi C switch/case ke UNUL cocokkan/kasus/lain maka',
      en: 'Translate C switch/case to UNUL cocokkan/kasus/lain maka',
      ja: 'C言語 switch/case から UNUL cocokkan/kasus/lain maka への変換',
      es: 'Traducir switch/case de C a UNUL cocokkan/kasus/lain maka',
      fr: 'Traduire C switch/case vers UNUL cocokkan/kasus/lain maka',
      de: 'C-switch/case in UNUL cocokkan/kasus/lain maka übersetzen',
      zh: '将 C 语言 switch/case 翻译为 UNUL cocokkan/kasus/lain maka',
      ko: 'C switch/case를 UNUL cocokkan/kasus/lain maka로 변환',
      ar: 'ترجمة C switch/case إلى UNUL cocokkan/kasus/lain maka',
      jv: 'Translasi C switch/case menyang UNUL cocokkan/kasus/lain maka',
      su: 'Tarjamahkeun C switch/case kana UNUL cocokkan/kasus/lain maka',
      hi: 'C switch/case का UNUL cocokkan/kasus/lain maka में अनुवाद',
    },
    mappingNote: {
      id: 'Setiap `case` dan `default` C dipetakan ke `kasus ... maka ... putus` dan `lain maka ... putus`, ditambah satu `putus` penutup blok `cocokkan`.',
      en: 'Maps each C `case`/`default` to `kasus ... maka ... putus` and `lain maka ... putus`, plus an outer `putus` for `cocokkan`.',
      ja: '各 `case`/`default` を `kasus`/`lain maka`＋`putus` に変換し、外側の `cocokkan` も `putus` で閉じます。',
      es: 'Cada `case`/`default` pasa a `kasus`/`lain maka` con su `putus`, seguido del `putus` de cierre de `cocokkan`.',
      fr: 'Chaque `case`/`default` devient `kasus`/`lain maka` terminé par `putus`, plus le `putus` final de `cocokkan`.',
      de: 'Jeder `case`/`default`-Zweig wird zu `kasus`/`lain maka ... putus`, gefolgt vom äußeren `putus`.',
      zh: '每个 `case`/`default` 映射为带 `putus` 的 `kasus`/`lain maka`，外层再闭合一个 `putus`。',
      ko: '각 `case`/`default`를 `putus`가 포함된 `kasus`/`lain maka`로 변환하고 외부 `cocokkan`도 `putus`로 닫습니다.',
      ar: 'تتحول كل حالة `case`/`default` إلى `kasus`/`lain maka` مع `putus` خاص بها وإغلاق خارجي بـ `putus`.',
      jv: 'Saben `case`/`default` C dadi `kasus`/`lain maka ... putus`, banjur blok `cocokkan` ditutup `putus` maneh.',
      su: 'Unggal `case`/`default` C jadi `kasus`/`lain maka ... putus`, tuluy blok `cocokkan` ditutup `putus` deui.',
      hi: 'प्रत्येक C `case`/`default` को `kasus`/`lain maka ... putus` और बाहरी `putus` में अनुवादित किया गया है।',
    },
    unulCode: `datang
ciptakan fungsi jelaskan_kode(kode) maka
    takdir.soft teks = "UNKNOWN"
    cocokkan kode maka
        kasus 200 maka
            teks = "OK"
        putus
        kasus 404 maka
            teks = "NOT_FOUND"
        putus
        kasus 500 maka
            teks = "SERVER_ERR"
        putus
        lain maka
            teks = "UNKNOWN"
        putus
    putus
    pulang teks
putus

ketik(jelaskan_kode(200))
ketik(jelaskan_kode(404))
ketik(jelaskan_kode(503))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-c-switch',
  },
  {
    key: 'v11_tr_all_03_rust_clamp_result',
    sourceLabel: 'Rust',
    sourceFence: 'rust',
    sourceCode: `fn clamp_percent(v: i32) -> i32 {
    if v < 0 { 0 } else if v > 100 { 100 } else { v }
}
fn main() {
    println!("{} {} {}", clamp_percent(-5), clamp_percent(42), clamp_percent(140));
}`,
    title: {
      id: 'Translasi Fungsi clamp Rust ke UNUL dengan jika/lain jika/lain maka',
      en: 'Translate Rust clamp Function to UNUL jika/lain jika/lain maka',
      ja: 'Rust clamp 関数から UNUL jika/lain jika/lain maka への変換',
      es: 'Traducir Función clamp de Rust a UNUL jika/lain jika/lain maka',
      fr: 'Traduire la Fonction Rust clamp en UNUL jika/lain jika/lain maka',
      de: 'Rust-clamp-Funktion in UNUL jika/lain jika/lain maka übersetzen',
      zh: '将 Rust clamp 函数翻译为 UNUL jika/lain jika/lain maka',
      ko: 'Rust clamp 함수를 UNUL jika/lain jika/lain maka로 변환',
      ar: 'ترجمة دالة clamp في Rust إلى UNUL باستخدام jika/lain jika/lain maka',
      jv: 'Translasi Fungsi clamp Rust menyang UNUL jika/lain jika/lain maka',
      su: 'Tarjamahkeun Fungsi clamp Rust kana UNUL jika/lain jika/lain maka',
      hi: 'Rust clamp फ़ंक्शन का UNUL jika/lain jika/lain maka में अनुवाद',
    },
    mappingNote: {
      id: 'Ekspresi `if / else if / else` Rust diterjemahkan ke `jika ... maka / lain jika ... maka / lain maka` dengan `pulang` eksplisit.',
      en: 'Translates Rust `if / else if / else` into explicit `pulang` statements inside `jika / lain jika / lain maka`.',
      ja: 'Rust の `if / else if / else` 式を明示的な `pulang` を持つ `jika / lain jika / lain maka` に変換します。',
      es: 'Convierte `if / else if / else` de Rust en `jika / lain jika / lain maka` con retornos `pulang` explícitos.',
      fr: 'Traduit `if / else if / else` de Rust en `jika / lain jika / lain maka` avec `pulang` explicite.',
      de: 'Übersetzt Rusts `if / else if / else` in `jika / lain jika / lain maka` mit explizitem `pulang`.',
      zh: '将 Rust 的 `if / else if / else` 表达式转为显式 `pulang` 的 `jika / lain jika / lain maka`。',
      ko: 'Rust의 `if / else if / else` 표현식을 명시적 `pulang`이 있는 `jika / lain jika / lain maka`로 변환합니다.',
      ar: 'يحوّل `if / else if / else` في Rust إلى `jika / lain jika / lain maka` مع إرجاع صريح بـ `pulang`.',
      jv: '`if / else if / else` Rust diowahi dadi `jika / lain jika / lain maka` kanthi `pulang` cetha.',
      su: '`if / else if / else` Rust dirobah jadi `jika / lain jika / lain maka` kalawan `pulang` écés.',
      hi: 'Rust के `if / else if / else` को स्पष्ट `pulang` के साथ `jika / lain jika / lain maka` में बदलता है।',
    },
    unulCode: `datang
ciptakan fungsi jepit_persen(v) maka
    jika v < 0 maka
        pulang 0
    lain jika v > 100 maka
        pulang 100
    lain maka
        pulang v
    putus
putus

ketik(jepit_persen(-5) + " " + jepit_persen(42) + " " + jepit_persen(140))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-rust-clamp',
  },
  {
    key: 'v11_tr_all_04_ts_retry_http',
    sourceLabel: 'TypeScript',
    sourceFence: 'ts',
    sourceCode: `async function postMetric(payload: string): Promise<number> {
  try {
    await fetch("https://metrics.unul.local/v1", { method: "POST", body: payload });
    return 1;
  } catch (err) {
    console.error("failed", err);
    return 0;
  }
}`,
    title: {
      id: 'Translasi TypeScript fetch POST + try/catch ke UNUL setor() & coba/tabu',
      en: 'Translate TypeScript fetch POST + try/catch to UNUL setor() & coba/tabu',
      ja: 'TypeScript fetch POST + try/catch から UNUL setor() & coba/tabu への変換',
      es: 'Traducir TypeScript fetch POST + try/catch a UNUL setor() y coba/tabu',
      fr: 'Traduire TypeScript fetch POST + try/catch vers UNUL setor() & coba/tabu',
      de: 'TypeScript fetch POST + try/catch in UNUL setor() & coba/tabu übersetzen',
      zh: '将 TypeScript fetch POST + try/catch 翻译为 UNUL setor() 与 coba/tabu',
      ko: 'TypeScript fetch POST + try/catch를 UNUL setor()와 coba/tabu로 변환',
      ar: 'ترجمة TypeScript fetch POST + try/catch إلى UNUL setor() و coba/tabu',
      jv: 'Translasi TypeScript fetch POST + try/catch menyang UNUL setor() & coba/tabu',
      su: 'Tarjamahkeun TypeScript fetch POST + try/catch kana UNUL setor() & coba/tabu',
      hi: 'TypeScript fetch POST + try/catch का UNUL setor() और coba/tabu में अनुवाद',
    },
    mappingNote: {
      id: '`fetch(..., { method: "POST" })` dipetakan ke `setor(url, body)` dan `try/catch` ke `coba maka ... tabu melanggar e maka ... pasrah`.',
      en: 'Maps `fetch` POST to `setor(url, body)` and `try/catch` to `coba maka ... tabu melanggar e maka ... pasrah`.',
      ja: '`fetch` POST を `setor(url, body)`、`try/catch` を `coba maka ... tabu melanggar e maka ... pasrah` に変換します。',
      es: 'Mapea `fetch` POST a `setor(url, body)` y `try/catch` a `coba maka ... tabu melanggar e maka ... pasrah`.',
      fr: 'Traduit `fetch` POST en `setor(url, body)` et `try/catch` en `coba maka ... tabu melanggar e maka ... pasrah`.',
      de: 'Bildet `fetch` POST auf `setor(url, body)` und `try/catch` auf `coba/tabu/pasrah` ab.',
      zh: '将 `fetch` POST 转为 `setor(url, body)`，并将 `try/catch` 转为 `coba maka ... tabu melanggar e maka ... pasrah`。',
      ko: '`fetch` POST를 `setor(url, body)`로, `try/catch`를 `coba maka ... tabu melanggar e maka ... pasrah`로 매핑합니다.',
      ar: 'يحوّل `fetch` POST إلى `setor(url, body)` و `try/catch` إلى `coba maka ... tabu melanggar e maka ... pasrah`.',
      jv: '`fetch` POST diowahi dadi `setor(url, body)` lan `try/catch` dadi `coba maka ... tabu melanggar e maka ... pasrah`.',
      su: '`fetch` POST dirobah jadi `setor(url, body)` jeung `try/catch` jadi `coba maka ... tabu melanggar e maka ... pasrah`.',
      hi: '`fetch` POST को `setor(url, body)` और `try/catch` को `coba maka ... tabu melanggar e maka ... pasrah` में बदलता है।',
    },
    unulCode: `datang
ciptakan fungsi kirim_metrik(muatan) maka
    coba maka
        takdir.soft res = setor("https://metrics.unul.local/v1", muatan)
        ketik("[OK] " + res)
        pulang 1
    tabu melanggar e maka
        ketik("[GAGAL] " + e)
        pulang 0
    pasrah
putus

takdir.soft status = kirim_metrik("cpu=42&mem=61")
ketik("Kode hasil: " + status)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-ts-fetch-setor',
  },
  {
    key: 'v11_tr_all_05_go_env_json_save',
    sourceLabel: 'Go',
    sourceFence: 'go',
    sourceCode: `token := os.Getenv("SERVICE_SECRET")
state := map[string]interface{}{"service": "billing", "ok": 1}
saveJSON("billing.json", state)
fmt.Println("saved with key len:", len(token))`,
    title: {
      id: 'Translasi Go os.Getenv + JSON Save ke UNUL butuh .anu & ekspor() .imah',
      en: 'Translate Go os.Getenv + JSON Save to UNUL butuh .anu & .imah ekspor()',
      ja: 'Go os.Getenv + JSON 保存から UNUL butuh .anu & .imah ekspor() への変換',
      es: 'Traducir Go os.Getenv + JSON a UNUL butuh .anu y ekspor() .imah',
      fr: 'Traduire Go os.Getenv + JSON en UNUL butuh .anu et ekspor() .imah',
      de: 'Go os.Getenv + JSON-Export in UNUL butuh .anu & ekspor() .imah übersetzen',
      zh: '将 Go os.Getenv + JSON 保存翻译为 UNUL butuh .anu 与 .imah ekspor()',
      ko: 'Go os.Getenv + JSON 저장을 UNUL butuh .anu와 .imah ekspor()로 변환',
      ar: 'ترجمة Go os.Getenv وحفظ JSON إلى UNUL butuh .anu و ekspor() .imah',
      jv: 'Translasi Go os.Getenv + JSON Save menyang UNUL butuh .anu & ekspor() .imah',
      su: 'Tarjamahkeun Go os.Getenv + JSON Save kana UNUL butuh .anu & ekspor() .imah',
      hi: 'Go os.Getenv + JSON सेव का UNUL butuh .anu और .imah ekspor() में अनुवाद',
    },
    mappingNote: {
      id: '`os.Getenv()` dipetakan ke `butuh .anu` + `tarik_rahasia()`, dan `saveJSON(file, obj)` ke urutan argumen resmi UNUL `ekspor(obj, "billing.imah")`.',
      en: 'Maps `os.Getenv()` to `butuh .anu` + `tarik_rahasia()`, and swaps argument order to official UNUL `ekspor(obj, "billing.imah")`.',
      ja: '`os.Getenv()` を `butuh .anu` + `tarik_rahasia()` へ、JSON 保存を公式引数順の `ekspor(obj, "billing.imah")` へ変換します。',
      es: 'Mapea `os.Getenv()` a `butuh .anu` + `tarik_rahasia()`, y usa el orden oficial `ekspor(obj, "billing.imah")`.',
      fr: 'Traduit `os.Getenv()` en `butuh .anu` + `tarik_rahasia()` et respecte l’ordre officiel `ekspor(obj, "billing.imah")`.',
      de: 'Bildet `os.Getenv()` auf `butuh .anu` + `tarik_rahasia()` ab und nutzt die korrekte Reihenfolge `ekspor(obj, "billing.imah")`.',
      zh: '将 `os.Getenv()` 映射为 `butuh .anu` + `tarik_rahasia()`，并按官方参数顺序调用 `ekspor(obj, "billing.imah")`。',
      ko: '`os.Getenv()`를 `butuh .anu` + `tarik_rahasia()`로 매핑하고 공식 인자 순서 `ekspor(obj, "billing.imah")`를 따릅니다.',
      ar: 'يحوّل `os.Getenv()` إلى `butuh .anu` + `tarik_rahasia()` مع الترتيب الرسمي `ekspor(obj, "billing.imah")`.',
      jv: '`os.Getenv()` dadi `butuh .anu` + `tarik_rahasia()`, lan urutan argumen resmi UNUL yaiku `ekspor(obj, "billing.imah")`.',
      su: '`os.Getenv()` jadi `butuh .anu` + `tarik_rahasia()`, sarta urutan argumén resmi UNUL nyaéta `ekspor(obj, "billing.imah")`.',
      hi: '`os.Getenv()` को `butuh .anu` + `tarik_rahasia()` में और सहेजने को आधिकारिक `ekspor(obj, "billing.imah")` क्रम में बदलता है।',
    },
    unulCode: `datang
butuh .anu

takdir.hard TOKEN = tarik_rahasia("SERVICE_SECRET")
takdir.soft status_layanan = { "layanan": "billing", "ok": 1 }
ekspor(status_layanan, "billing.imah")
ketik("Tersimpan dengan panjang token: " + panjang(TOKEN))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-go-env-imah',
  },
];

// ============================================================================
// PART B: 10 DEDICATED 4-NEW-LANGUAGE TRANSLATION ARCHETYPES (10 x 4 = 40 rows)
// ============================================================================
const V11_TRANS_NEW_ARCHETYPES: V11TransNewArchetype[] = [
  {
    key: 'v11_tr_new_01_py_dict_update',
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `cfg = {"host": "localhost", "port": 3000}
cfg["port"] = 8080
print(cfg["host"], cfg["port"])`,
    title: {
      ar: 'ترجمة تحديث قاموس Python إلى إعادة بناء كائن UNUL مباشرة',
      jv: 'Translasi Update Dictionary Python menyang Pembaruan Properti Objek Langsung UNUL',
      su: 'Tarjamahkeun Update Dictionary Python kana Pembaruan Properti Objék Langsung UNUL',
      hi: 'Python डिक्शनरी अपडेट का UNUL प्रत्यक्ष ऑब्जेक्ट प्रॉपर्टी अपडेट में अनुवाद',
    },
    mappingNote: {
      ar: 'بسبب BUG-ENKI-26 (تجاهل `ubah()` تحديث ذاكرة `anak_anak`) يُعاد بناء الكائن صراحةً عبر `cfg = { "host": cfg.host, "port": 8080 }` لضمان ظهور القيمة الجديدة.',
      jv: 'Amarga BUG-ENKI-26 (`ubah()` ora nganyari cache `anak_anak`), objek dibangun ulang nganggo `cfg = { "host": cfg.host, "port": 8080 }`.',
      su: 'Kusabab BUG-ENKI-26 (`ubah()` teu ngamutahirkeun cache `anak_anak`), objék diwangun deui maké `cfg = { "host": cfg.host, "port": 8080 }`.',
      hi: 'BUG-ENKI-26 के कारण `ubah()` कैश अपडेट नहीं करता, इसलिए `cfg = { "host": cfg.host, "port": 8080 }` से ऑब्जेक्ट को सुरक्षित रूप से पुनः बनाया जाता है।',
    },
    unulCode: `datang
untuk array.dinamis
takdir.soft cfg = { "host": "localhost", "port": 3000 }
^^ Workaround BUG-ENKI-26: bangun ulang objek agar Mini-RAM anak_anak tersinkronisasi
cfg = { "host": cfg.host, "port": 8080 }
ketik(cfg.host + " " + cfg.port)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-py-dict',
  },
  {
    key: 'v11_tr_new_02_js_logical_and_or',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const age = 22;
const verified = true;
if (age >= 18 && verified) {
  console.log("ALLOWED");
} else {
  console.log("DENIED");
}`,
    title: {
      ar: 'ترجمة && و true في JavaScript إلى dan و 1 في UNUL',
      jv: 'Translasi && lan true JavaScript menyang dan lan 1 UNUL',
      su: 'Tarjamahkeun && jeung true JavaScript kana dan jeung 1 UNUL',
      hi: 'JavaScript && और true का UNUL dan और 1 में अनुवाद',
    },
    mappingNote: {
      ar: 'تُستبدل `true` بـ `1` و `&&` بكلمة `dan` بدون أقواس محيطة بالشرط.',
      jv: '`true` diganti `1` lan `&&` diganti `dan` tanpa kurung ing kondisi `jika`.',
      su: '`true` diganti ku `1` jeung `&&` diganti ku `dan` tanpa kurung dina kaayaan `jika`.',
      hi: '`true` को `1` और `&&` को `dan` में बिना कोष्ठक के बदला जाता है।',
    },
    unulCode: `datang
takdir.hard UMUR = 22
takdir.hard TERVERIFIKASI = 1
jika UMUR >= 18 dan TERVERIFIKASI == 1 maka
    ketik("ALLOWED")
lain maka
    ketik("DENIED")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-js-and',
  },
  {
    key: 'v11_tr_new_03_c_for_sum',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `int sum = 0;
for (int i = 1; i <= 10; i++) {
    sum += i * i;
}
printf("Sum=%d\\n", sum);`,
    title: {
      ar: 'ترجمة حلقة for في لغة C إلى siklus selama في UNUL',
      jv: 'Translasi Loop for C menyang siklus selama ing UNUL',
      su: 'Tarjamahkeun Loop for C kana siklus selama dina UNUL',
      hi: 'C for लूप का UNUL siklus selama लूप में अनुवाद',
    },
    mappingNote: {
      ar: 'تُترجم حلقة `for` إلى عدّاد `takdir.soft` مع `siklus selama ... maka ... putus`.',
      jv: 'Loop `for` C diterjemahake dadi `siklus selama ... maka ... putus` ing UNUL.',
      su: 'Loop `for` C ditarjamahkeun jadi `siklus selama ... maka ... putus` dina UNUL.',
      hi: 'C `for` लूप को UNUL में `siklus selama ... maka ... putus` से दर्शाया जाता है।',
    },
    unulCode: `datang
takdir.soft jumlah = 0
takdir.soft i = 1
siklus selama i <= 10 maka
    jumlah = jumlah + (i * i)
    i = i + 1
putus
ketik("Sum=" + jumlah)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-c-for',
  },
  {
    key: 'v11_tr_new_04_py_regex_match',
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `import re
code = "INV-2026"
print(1 if re.match(r"^INV-[0-9]+$", code) else 0)`,
    title: {
      ar: 'ترجمة re.match في Python إلى cocok() في UNUL',
      jv: 'Translasi re.match Python menyang cocok() UNUL',
      su: 'Tarjamahkeun re.match Python kana cocok() UNUL',
      hi: 'Python re.match का UNUL cocok() में अनुवाद',
    },
    mappingNote: {
      ar: 'دالة `cocok(teks, pola)` المدمجة تعيد `1` عند المطابقة و `0` عند عدمها.',
      jv: 'Fungsi bawaan `cocok(teks, pola)` mbalekake `1` yen cocog lan `0` yen ora.',
      su: 'Fungsi bawaan `cocok(teks, pola)` mulangkeun `1` mun cocok jeung `0` mun henteu.',
      hi: 'अंतर्निहित `cocok(teks, pola)` मिलान होने पर `1` और न होने पर `0` लौटाता है।',
    },
    unulCode: `datang
takdir.soft kode = "INV-2026"
ketik(cocok(kode, "^INV-[0-9]+$"))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-py-regex',
  },
  {
    key: 'v11_tr_new_05_go_goroutine_sleep',
    sourceLabel: 'Go',
    sourceFence: 'go',
    sourceCode: `func worker() {
    fmt.Println("background ping")
}
func main() {
    go worker()
    time.Sleep(1 * time.Second)
}`,
    title: {
      ar: 'ترجمة Go goroutine و time.Sleep إلى utas و jeda() في UNUL',
      jv: 'Translasi Go goroutine lan time.Sleep menyang utas & jeda() UNUL',
      su: 'Tarjamahkeun Go goroutine jeung time.Sleep kana utas & jeda() UNUL',
      hi: 'Go goroutine और time.Sleep का UNUL utas और jeda() में अनुवाद',
    },
    mappingNote: {
      ar: '`go worker()` تقابل `utas pekerja()` و `time.Sleep(1s)` تقابل `jeda(1)`.',
      jv: '`go worker()` dadi `utas pekerja()` lan `time.Sleep(1s)` dadi `jeda(1)`.',
      su: '`go worker()` jadi `utas pekerja()` jeung `time.Sleep(1s)` jadi `jeda(1)`.',
      hi: '`go worker()` को `utas pekerja()` और `time.Sleep` को `jeda(1)` में बदला गया है।',
    },
    unulCode: `datang
ciptakan fungsi pekerja() maka
    ketik("background ping")
putus

utas pekerja()
jeda(1)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-go-utas',
  },
  {
    key: 'v11_tr_new_06_bash_curl_get',
    sourceLabel: 'Bash',
    sourceFence: 'bash',
    sourceCode: `resp=$(curl -s https://status.unul.local/health || echo "OFFLINE")
echo "Health: $resp"`,
    title: {
      ar: 'ترجمة Bash curl GET إلى UNUL ambil() المحمي بـ coba/tabu',
      jv: 'Translasi Bash curl GET menyang UNUL ambil() karo coba/tabu',
      su: 'Tarjamahkeun Bash curl GET kana UNUL ambil() maké coba/tabu',
      hi: 'Bash curl GET का coba/tabu सुरक्षित UNUL ambil() में अनुवाद',
    },
    mappingNote: {
      ar: 'يُستخدم `ambil(url)` لجلب HTTP GET مع احتياطي `OFFLINE` داخل `tabu`.',
      jv: 'Nganggo `ambil(url)` kanggo HTTP GET lan fallback `OFFLINE` ing blok `tabu`.',
      su: 'Maké `ambil(url)` pikeun HTTP GET jeung fallback `OFFLINE` dina blok `tabu`.',
      hi: 'HTTP GET के लिए `ambil(url)` और विफलता पर `tabu` में `OFFLINE` फ़ॉलबैक का उपयोग होता है।',
    },
    unulCode: `datang
takdir.soft resp = "OFFLINE"
coba maka
    resp = ambil("https://status.unul.local/health")
tabu melanggar e maka
    resp = "OFFLINE"
pasrah
ketik("Health: " + resp)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-bash-curl',
  },
  {
    key: 'v11_tr_new_07_js_string_replace',
    sourceLabel: 'JavaScript',
    sourceFence: 'javascript',
    sourceCode: `const slug = "Belajar UNUL Cepat".toLowerCase().replaceAll(" ", "-");
console.log(slug);`,
    title: {
      ar: 'ترجمة سلسلة نصية JavaScript إلى أنبوب UNUL |>',
      jv: 'Translasi Rantai String JavaScript menyang Pipa UNUL |>',
      su: 'Tarjamahkeun Ranté String JavaScript kana Pipa UNUL |>',
      hi: 'JavaScript स्ट्रिंग चेनिंग का UNUL |> पाइप में अनुवाद',
    },
    mappingNote: {
      ar: '`toLowerCase()` تقابل `huruf_kecil()` و `replaceAll()` تقابل `ganti_teks()` عبر الأنبوب `|>`.',
      jv: '`toLowerCase()` dadi `huruf_kecil()` lan `replaceAll()` dadi `ganti_teks()` lewat pipa `|>`.',
      su: '`toLowerCase()` jadi `huruf_kecil()` jeung `replaceAll()` jadi `ganti_teks()` liwat pipa `|>`.',
      hi: '`toLowerCase()` को `huruf_kecil()` और `replaceAll()` को `|>` पाइप से `ganti_teks()` में बदला गया है।',
    },
    unulCode: `datang
takdir.soft judul = "Belajar UNUL Cepat"
takdir.soft slug = judul |> huruf_kecil() |> ganti_teks(" ", "-")
ketik(slug)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-js-slug',
  },
  {
    key: 'v11_tr_new_08_py_sha_hash',
    sourceLabel: 'Python',
    sourceFence: 'python',
    sourceCode: `import hashlib
digest = hashlib.sha256(b"enki-payload").hexdigest()
print("Digest:", digest)`,
    title: {
      ar: 'ترجمة hashlib Python إلى UNUL hash()',
      jv: 'Translasi hashlib Python menyang UNUL hash()',
      su: 'Tarjamahkeun hashlib Python kana UNUL hash()',
      hi: 'Python hashlib का UNUL hash() में अनुवाद',
    },
    mappingNote: {
      ar: 'دالة `hash()` المدمجة في Enki C تولّد البصمة مباشرة دون مكتبات خارجية.',
      jv: 'Fungsi `hash()` bawaan Enki C langsung ngasilake sidik tanpa pustaka tambahan.',
      su: 'Fungsi `hash()` bawaan Enki C langsung ngahasilkeun sidik tanpa pustaka tambahan.',
      hi: 'Enki C का `hash()` बिना बाहरी मॉड्यूल के सीधे डाइजेस्ट बनाता है।',
    },
    unulCode: `datang
takdir.soft sidik = hash("enki-payload")
ketik("Digest: " + sidik)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-py-hash',
  },
  {
    key: 'v11_tr_new_09_ruby_unless',
    sourceLabel: 'Ruby',
    sourceFence: 'ruby',
    sourceCode: `locked = false
unless locked
  puts "Unlocked: proceeding"
end`,
    title: {
      ar: 'ترجمة Ruby unless إلى كتلة kecuali المستقلة في UNUL',
      jv: 'Translasi Ruby unless menyang Blok kecuali UNUL',
      su: 'Tarjamahkeun Ruby unless kana Blok kecuali UNUL',
      hi: 'Ruby unless का UNUL kecuali ब्लॉक में अनुवाद',
    },
    mappingNote: {
      ar: 'كتلة `unless` في Ruby تطابق تمامًا `kecuali kondisi maka ... putus` في Enki C.',
      jv: 'Blok `unless` ing Ruby cocog banget karo `kecuali kondisi maka ... putus` ing Enki C.',
      su: 'Blok `unless` dina Ruby cocog pisan jeung `kecuali kondisi maka ... putus` dina Enki C.',
      hi: 'Ruby का `unless` सीधे Enki C के `kecuali kondisi maka ... putus` से मेल खाता है।',
    },
    unulCode: `datang
takdir.soft terkunci = 0
kecuali terkunci == 1 maka
    ketik("Unlocked: proceeding")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-ruby-unless',
  },
  {
    key: 'v11_tr_new_10_c_round_avg',
    sourceLabel: 'C',
    sourceFence: 'c',
    sourceCode: `double avg = (82.0 + 91.0 + 76.0) / 3.0;
printf("Rounded=%ld\\n", lround(avg));`,
    title: {
      ar: 'ترجمة التقريب الرياضي C lround إلى UNUL bulatkan()',
      jv: 'Translasi Pembulatan C lround menyang UNUL bulatkan()',
      su: 'Tarjamahkeun Pambuleudan C lround kana UNUL bulatkan()',
      hi: 'C lround पूर्णांकन का UNUL bulatkan() में अनुवाद',
    },
    mappingNote: {
      ar: 'تستبدل `lround()` بالدالة المدمجة `bulatkan()` في Enki C.',
      jv: '`lround()` diganti nganggo fungsi bawaan `bulatkan()` ing Enki C.',
      su: '`lround()` diganti maké fungsi bawaan `bulatkan()` dina Enki C.',
      hi: '`lround()` को Enki C के बिल्ट-इन `bulatkan()` में बदला जाता है।',
    },
    unulCode: `datang
takdir.soft rata = (82 + 91 + 76) / 3
ketik("Rounded=" + bulatkan(rata))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/tr-new-c-round',
  },
];

const V11_TR_STR_MAP: Record<string, Record<Exclude<V11AllLang, 'id'>, string>> = {
  '[GAGAL] ': {
    en: '[FAILED] ',
    ja: '[失敗] ',
    es: '[FALLO] ',
    fr: '[ECHEC] ',
    de: '[FEHLER] ',
    zh: '[失败] ',
    ko: '[실패] ',
    ar: '[فشل] ',
    jv: '[WURUNG] ',
    su: '[TEU HASIL] ',
    hi: '[विफल] ',
  },
  'Kode hasil: ': {
    en: 'Result code: ',
    ja: '結果コード: ',
    es: 'Codigo resultado: ',
    fr: 'Code resultat: ',
    de: 'Ergebniscode: ',
    zh: '返回状态码: ',
    ko: '결과 코드: ',
    ar: 'رمز النتيجة: ',
    jv: 'Kode asil: ',
    su: 'Kodeu hasil: ',
    hi: 'परिणाम कोड: ',
  },
  'Tersimpan dengan panjang token: ': {
    en: 'Saved with token length: ',
    ja: 'トークン長で保存完了: ',
    es: 'Guardado con longitud de token: ',
    fr: 'Enregistre avec longueur de jeton: ',
    de: 'Gespeichert mit Token-Laenge: ',
    zh: '已保存，令牌长度: ',
    ko: '저장 완료, 토큰 길이: ',
    ar: 'تم الحفظ بطول الرمز: ',
    jv: 'Kasimpen kanthi dawane token: ',
    su: 'Disimpen kalawan panjang token: ',
    hi: 'टोकन लंबाई के साथ सहेजा गया: ',
  },
};

function localizeV11Translation(code: string, lang: V11AllLang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [src, map] of Object.entries(V11_TR_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V11_TRANSLATION_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;

  // Part A: 5 archetypes x 12 languages = 60 rows
  for (const arch of V11_TRANS_ALL_ARCHETYPES) {
    for (const lang of V11_ALL_LANGS) {
      const id = `static-v11-tr-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'translation',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: makeTransPrompt(lang, arch.sourceLabel, arch.sourceFence, arch.sourceCode),
          intro: arch.mappingNote[lang],
          unulCode: localizeV11Translation(arch.unulCode, lang),
          summary: `V11 12-language Enki C verified translation (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  // Part B: 10 archetypes x 4 new languages = 40 rows
  for (const arch of V11_TRANS_NEW_ARCHETYPES) {
    for (const lang of V11_NEW_LANGS) {
      const id = `static-v11-tr-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'translation',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: makeTransPrompt(lang, arch.sourceLabel, arch.sourceFence, arch.sourceCode),
          intro: arch.mappingNote[lang],
          unulCode: localizeV11Translation(arch.unulCode, lang),
          summary: `V11 4-new-language Enki C verified translation (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  return out;
})();
