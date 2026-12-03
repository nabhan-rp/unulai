import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import {
  V11_ALL_LANGS,
  V11_BADGE,
  V11_NEW_LANGS,
  type V11AllLang,
  type V11NewLang,
} from './deep-static-v11-codegen';

interface V11DebugAllArchetype {
  key: string;
  tag: string;
  title: Record<V11AllLang, string>;
  brokenCode: string;
  diagnosis: Record<V11AllLang, string>;
  fixedCode: string;
  sourceRef: string;
}

interface V11DebugNewArchetype {
  key: string;
  tag: string;
  title: Record<V11NewLang, string>;
  brokenCode: string;
  diagnosis: Record<V11NewLang, string>;
  fixedCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
  sourceRef: string;
}

function makeDebugPrompt(lang: V11AllLang, tag: string, brokenCode: string): string {
  const block = `\`\`\`unul\n${brokenCode.trim()}\n\`\`\``;
  const lead: Record<V11AllLang, string> = {
    id: `Temukan penyebab Kiamat / bug Enki C (${tag}) pada kode UNUL berikut dan berikan perbaikannya yang lolos Enki C:`,
    en: `Diagnose the Enki C Kiamat / runtime bug (${tag}) in this UNUL snippet and provide the verified fix:`,
    ja: `次の UNUL コードで発生する Enki C の Kiamat／バグ（${tag}）を診断し、修正版を示してください:`,
    es: `Diagnostica el error Kiamat / fallo de Enki C (${tag}) en este fragmento UNUL y proporciona la corrección verificada:`,
    fr: `Diagnostique l’erreur Kiamat / bogue Enki C (${tag}) dans cet extrait UNUL et fournis le correctif vérifié :`,
    de: `Analysiere den Enki-C-Kiamat / Laufzeitfehler (${tag}) in diesem UNUL-Code und liefere die verifizierte Korrektur:`,
    zh: `请诊断以下 UNUL 代码触发的 Enki C Kiamat / 运行时缺陷（${tag}），并给出通过验证的修复版本：`,
    ko: `다음 UNUL 코드의 Enki C Kiamat / 런타임 버그(${tag})를 진단하고 검증된 수정 코드를 작성하세요:`,
    ar: `شخّص سبب خطأ Kiamat أو عطل محرك Enki C (${tag}) في شيفرة UNUL التالية وقدّم الإصلاح الموثّق:`,
    jv: 'Golekana sebab Kiamat / bug Enki C (' + tag + ') ing kode UNUL ngisor iki lan wenehana dandanan sing lolos Enki C:',
    su: 'Panggihan sabab Kiamat / bug Enki C (' + tag + ') dina kodeu UNUL di handap ieu sarta bikeun oméanana anu lolos Enki C:',
    hi: `इस UNUL कोड में Enki C Kiamat / रनटाइम बग (${tag}) का कारण पहचानें और सत्यापित सुधार प्रदान करें:`,
  };
  return `${lead[lang]}\n\n${block}`;
}

// ============================================================================
// PART A: 4 ALL-12-LANGUAGE DEBUGGING ARCHETYPES (4 x 12 = 48 rows)
// ============================================================================
const V11_DEBUG_ALL_ARCHETYPES: V11DebugAllArchetype[] = [
  {
    key: 'v11_dbg_all_01_bug19_ku_static',
    tag: 'BUG-ENKI-19',
    title: {
      id: 'Perbaikan Crash SIGABRT ku() pada Mode array.dinamis (BUG-ENKI-19)',
      en: 'Fixing ku() SIGABRT Bad-Free Crash Under array.dinamis (BUG-ENKI-19)',
      ja: 'array.dinamis 下での ku() SIGABRT クラッシュ修正（BUG-ENKI-19）',
      es: 'Corrección de Crash SIGABRT en ku() con array.dinamis (BUG-ENKI-19)',
      fr: 'Correction du Crash SIGABRT de ku() sous array.dinamis (BUG-ENKI-19)',
      de: 'Behebung des ku()-SIGABRT-Absturzes unter array.dinamis (BUG-ENKI-19)',
      zh: '修复 array.dinamis 模式下 ku() 触发 SIGABRT 崩溃（BUG-ENKI-19）',
      ko: 'array.dinamis 모드에서 ku() SIGABRT 크래시 수정 (BUG-ENKI-19)',
      ar: 'إصلاح انهيار SIGABRT في دالة ku() تحت وضع array.dinamis (BUG-ENKI-19)',
      jv: 'Ndandani Crash SIGABRT ku() ing Mode array.dinamis (BUG-ENKI-19)',
      su: 'Ngoméan Crash SIGABRT ku() dina Modeu array.dinamis (BUG-ENKI-19)',
      hi: 'array.dinamis मोड में ku() SIGABRT क्रैश का समाधान (BUG-ENKI-19)',
    },
    brokenCode: `datang
untuk array.statis
untuk array.dinamis
takdir.soft data = { "a": 1, "b": 2 }
ketik(ku(data))
pergi`,
    diagnosis: {
      id: 'Pada `enki_interpreter.c:1886`, `ku()` selalu mengalokasikan hasil di Arena Statis (`mode=0`). Jika `untuk array.dinamis` aktif, destructor mencoba memanggil `free()` pada pointer arena statis sehingga memicu `SIGABRT`. Hapus `untuk array.dinamis` atau baca kunci di skrip statis terpisah.',
      en: 'In `enki_interpreter.c:1886`, `ku()` hardcodes static-arena allocation (`mode=0`). When `untuk array.dinamis` is enabled, cleanup calls `free()` on a static-arena pointer (`SIGABRT`). Keep `untuk array.statis` only when calling `ku()`.',
      ja: '`enki_interpreter.c:1886` の `ku()` は静的アリーナ（`mode=0`）固定のため、`untuk array.dinamis` 併用時に `free()` で `SIGABRT` が発生します。`untuk array.statis` のみにして回避します。',
      es: 'En `enki_interpreter.c:1886`, `ku()` reserva en la arena estática (`mode=0`). Al activar `untuk array.dinamis`, `free()` falla con `SIGABRT`. Usa solo `untuk array.statis` al llamar `ku()`.',
      fr: 'Dans `enki_interpreter.c:1886`, `ku()` alloue en arène statique (`mode=0`). Avec `untuk array.dinamis`, `free()` déclenche `SIGABRT`. N’activez que `untuk array.statis` avec `ku()`.',
      de: 'In `enki_interpreter.c:1886` allokiert `ku()` fest in der statischen Arena (`mode=0`). Mit `untuk array.dinamis` löst `free()` `SIGABRT` aus. Nutzen Sie nur `untuk array.statis`.',
      zh: '`enki_interpreter.c:1886` 中 `ku()` 写死了静态池（`mode=0`），若开启 `untuk array.dinamis` 会导致非法 `free()` 引发 `SIGABRT`。仅保留 `untuk array.statis` 即可避免崩溃。',
      ko: '`enki_interpreter.c:1886`의 `ku()`는 정적 아레나(`mode=0`)에 고정 할당하므로 `untuk array.dinamis`와 함께 쓰면 `SIGABRT`가 발생합니다. `untuk array.statis`만 유지하세요.',
      ar: 'في `enki_interpreter.c:1886` تحجز `ku()` دائمًا في الساحة الساكنة (`mode=0`)، ومع تفعيل `untuk array.dinamis` يسبب `free()` انهيار `SIGABRT`. أبقِ `untuk array.statis` فقط.',
      jv: 'Ing `enki_interpreter.c:1886`, `ku()` tansah ngalokasi ing Arena Statis (`mode=0`). Yen `untuk array.dinamis` urip, `free()` bakal `SIGABRT`. Cukup nganggo `untuk array.statis` wae.',
      su: 'Dina `enki_interpreter.c:1886`, `ku()` salawasna ngalokasikeun dina Aréna Statis (`mode=0`). Mun `untuk array.dinamis` aktip, `free()` bakal `SIGABRT`. Cukup maké `untuk array.statis` hungkul.',
      hi: '`enki_interpreter.c:1886` में `ku()` स्टैटिक एरीना (`mode=0`) उपयोग करता है; `untuk array.dinamis` के साथ `free()` करने पर `SIGABRT` होता है। केवल `untuk array.statis` रखें।',
    },
    fixedCode: `datang
untuk array.statis
takdir.soft data = { "a": 1, "b": 2 }
takdir.soft daftar_kunci = ku(data)
ketik("Kunci objek:")
ketik(daftar_kunci)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-bug19-ku',
  },
  {
    key: 'v11_dbg_all_02_bug22_postfix_chain',
    tag: 'BUG-ENKI-22',
    title: {
      id: 'Perbaikan Crash Akses Postfix fn().prop & fn()[1] (BUG-ENKI-22)',
      en: 'Fixing Postfix Chaining Crash on fn().prop & fn()[1] (BUG-ENKI-22)',
      ja: '関数呼び出し直後の fn().prop / fn()[1] 構文エラー修正（BUG-ENKI-22）',
      es: 'Corrección de Fallo en Encadenado Postfijo fn().prop y fn()[1] (BUG-ENKI-22)',
      fr: 'Correction du Crash d’Accès Postfixe fn().prop et fn()[1] (BUG-ENKI-22)',
      de: 'Behebung des Postfix-Fehlers bei fn().prop und fn()[1] (BUG-ENKI-22)',
      zh: '修复函数调用后直接链式访问 fn().prop 与 fn()[1]（BUG-ENKI-22）',
      ko: '함수 호출 직후 fn().prop 및 fn()[1] 접근 오류 수정 (BUG-ENKI-22)',
      ar: 'إصلاح خطأ السلسلة اللاحقة fn().prop و fn()[1] في المحلل (BUG-ENKI-22)',
      jv: 'Ndandani Crash Akses Postfix fn().prop lan fn()[1] (BUG-ENKI-22)',
      su: 'Ngoméan Crash Aksés Postfix fn().prop jeung fn()[1] (BUG-ENKI-22)',
      hi: 'फ़ंक्शन कॉल के बाद fn().prop और fn()[1] क्रैश का सुधार (BUG-ENKI-22)',
    },
    brokenCode: `datang
ciptakan fungsi buat_user() maka
    pulang { "nama": "Raka", "peran": "admin" }
putus
ketik(buat_user().nama)
pergi`,
    diagnosis: {
      id: 'Pada `enki_parser.c:292-360` (`BUG-ENKI-22`), loop postfix `.properti`/`[indeks]` terjebak di cabang `else` setelah `TOKEN_KURUNG_B`, sehingga `buat_user().nama` langsung crash. Simpan hasil fungsi ke variabel `takdir.soft` lebih dulu sebelum mengakses `.nama`.',
      en: 'In `enki_parser.c:292-360` (`BUG-ENKI-22`), postfix `.prop`/`[i]` parsing is skipped after a function call. Bind the return value to a `takdir.soft` variable first, then read `.nama`.',
      ja: '`enki_parser.c:292-360`（`BUG-ENKI-22`）により関数呼び出し直後の `.nama` 解析が失敗します。一度 `takdir.soft` 変数に受けてからアクセスしてください。',
      es: 'Por `BUG-ENKI-22` (`enki_parser.c:292-360`), encadenar `.nama` tras llamar a una función provoca fallo del parser. Guarda primero el retorno en una variable `takdir.soft`.',
      fr: 'À cause de `BUG-ENKI-22` (`enki_parser.c:292-360`), `.nama` juste après un appel de fonction échoue. Stockez d’abord le résultat dans une variable `takdir.soft`.',
      de: 'Wegen `BUG-ENKI-22` (`enki_parser.c:292-360`) scheitert `.nama` direkt nach einem Funktionsaufruf. Speichern Sie den Rückgabewert zuerst in einer `takdir.soft`-Variable.',
      zh: '受 `BUG-ENKI-22`（`enki_parser.c:292-360`）影响，函数调用后不能直接接 `.nama`。先用 `takdir.soft` 变量接收返回值再访问字段。',
      ko: '`BUG-ENKI-22`(`enki_parser.c:292-360`)로 인해 함수 호출 직후 `.nama` 접근이 실패합니다. 반환값을 먼저 `takdir.soft` 변수에 저장한 뒤 접근하세요.',
      ar: 'بسبب `BUG-ENKI-22` في `enki_parser.c:292-360` يفشل الوصول المباشر `.nama` بعد استدعاء الدالة. احفظ النتيجة أولاً في متغير `takdir.soft`.',
      jv: 'Amarga `BUG-ENKI-22` ing `enki_parser.c:292-360`, nulis `.nama` langsung sakwise fungsi bakal crash. Simpen dhisik asile menyang variabel `takdir.soft`.',
      su: 'Kusabab `BUG-ENKI-22` dina `enki_parser.c:292-360`, nulis `.nama` langsung sanggeus fungsi bakal crash. Simpen heula hasilna kana variabel `takdir.soft`.',
      hi: '`enki_parser.c:292-360` (`BUG-ENKI-22`) के कारण फ़ंक्शन कॉल के तुरंत बाद `.nama` विफल होता है। पहले परिणाम को `takdir.soft` वेरिएबल में सहेजें।',
    },
    fixedCode: `datang
ciptakan fungsi buat_user() maka
    pulang { "nama": "Raka", "peran": "admin" }
putus
takdir.soft u = buat_user()
ketik(u.nama + " (" + u.peran + ")")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-bug22-postfix',
  },
  {
    key: 'v11_dbg_all_03_bug23_paren_compare',
    tag: 'BUG-ENKI-23',
    title: {
      id: 'Perbaikan Kiamat Parser Perbandingan di Dalam Kurung jika (a == b) (BUG-ENKI-23)',
      en: 'Fixing Parser Kiamat on Parenthesized Comparison jika (a == b) (BUG-ENKI-23)',
      ja: '括弧付き比較 jika (a == b) のパーサー Kiamat 修正（BUG-ENKI-23）',
      es: 'Corrección de Kiamat de Parser en Comparaciones con Paréntesis (BUG-ENKI-23)',
      fr: 'Correction du Kiamat sur Comparaison Parenthésée jika (a == b) (BUG-ENKI-23)',
      de: 'Behebung des Parser-Fehlers bei geklammerten Vergleichen (BUG-ENKI-23)',
      zh: '修复括号内比较表达式 jika (a == b) 导致的语法崩溃（BUG-ENKI-23）',
      ko: '괄호 비교식 jika (a == b) 파서 Kiamat 수정 (BUG-ENKI-23)',
      ar: 'إصلاح خطأ المحلل في المقارنات داخل الأقواس jika (a == b) (BUG-ENKI-23)',
      jv: 'Ndandani Kiamat Parser Bandhingan ing Jero Kurung jika (a == b) (BUG-ENKI-23)',
      su: 'Ngoméan Kiamat Parser Babandingan dina Jero Kurung jika (a == b) (BUG-ENKI-23)',
      hi: 'कोष्ठक तुलना jika (a == b) पर पार्सर Kiamat का सुधार (BUG-ENKI-23)',
    },
    brokenCode: `datang
takdir.soft a = 10
takdir.soft b = 20
jika (a == 10) dan (b == 20) maka
    ketik("Cocok")
putus
pergi`,
    diagnosis: {
      id: 'Di `enki_parser.c:267-274` (`BUG-ENKI-23`), `parse_ekspresi()` di dalam kurung `(...)` tidak mendukung operator pembanding `==`, `!=`, `<`, `>`. Tulis kondisi `jika` secara datar tanpa tanda kurung di sekeliling perbandingan.',
      en: 'In `enki_parser.c:267-274` (`BUG-ENKI-23`), parenthesized `parse_ekspresi()` rejects comparison operators (`==`, `<`, `>`). Flatten the `jika` condition without parentheses around comparisons.',
      ja: '`enki_parser.c:267-274`（`BUG-ENKI-23`）では括弧内の `parse_ekspresi()` が比較演算子を受け付けません。括弧を外してフラットな `jika a == 10 dan b == 20 maka` に修正します。',
      es: 'En `enki_parser.c:267-274` (`BUG-ENKI-23`), los paréntesis rechazan operadores de comparación. Escribe la condición `jika` plana sin paréntesis alrededor de `==`.',
      fr: 'Dans `enki_parser.c:267-274` (`BUG-ENKI-23`), `parse_ekspresi()` entre parenthèses rejette `==`. Écrivez la condition `jika` à plat sans parenthèses.',
      de: 'In `enki_parser.c:267-274` (`BUG-ENKI-23`) lehnt geklammertes `parse_ekspresi()` Vergleichsoperatoren ab. Schreiben Sie die `jika`-Bedingung flach ohne Klammern.',
      zh: '`enki_parser.c:267-274`（`BUG-ENKI-23`）中括号表达式不支持比较运算符。去掉括号，直接写为 `jika a == 10 dan b == 20 maka`。',
      ko: '`enki_parser.c:267-274`(`BUG-ENKI-23`)에서 괄호 안 비교 연산자가 거부됩니다. 괄호를 제거해 `jika a == 10 dan b == 20 maka`로 작성하세요.',
      ar: 'في `enki_parser.c:267-274` (`BUG-ENKI-23`) يرفض المحلل عوامل المقارنة داخل الأقواس. اكتب الشرط بشكل مسطح دون أقواس حول `==`.',
      jv: 'Ing `enki_parser.c:267-274` (`BUG-ENKI-23`), operator bandhingan ora kena dibungkus kurung `(...)`. Tulis langsung `jika a == 10 dan b == 20 maka`.',
      su: 'Dina `enki_parser.c:267-274` (`BUG-ENKI-23`), operator babandingan teu meunang dikurung `(...)`. Tulis langsung `jika a == 10 dan b == 20 maka`.',
      hi: '`enki_parser.c:267-274` (`BUG-ENKI-23`) में कोष्ठक के भीतर तुलना ऑपरेटर अस्वीकार होते हैं। बिना कोष्ठक `jika a == 10 dan b == 20 maka` लिखें।',
    },
    fixedCode: `datang
takdir.soft a = 10
takdir.soft b = 20
jika a == 10 dan b == 20 maka
    ketik("Cocok")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-bug23-paren',
  },
  {
    key: 'v11_dbg_all_04_bug24_brace_interp',
    tag: 'BUG-ENKI-24',
    title: {
      id: 'Perbaikan Kiamat Sisipan Teks {user} pada Template String (BUG-ENKI-24)',
      en: 'Fixing Fatal {user} String Interpolation Crash in Template Replacement (BUG-ENKI-24)',
      ja: 'テンプレート文字列の {user} 補間クラッシュ修正（BUG-ENKI-24）',
      es: 'Corrección de Fallo por Interpolación {user} en Plantillas (BUG-ENKI-24)',
      fr: 'Correction du Crash d’Interpolation {user} dans une Chaîne (BUG-ENKI-24)',
      de: 'Behebung des {user}-String-Interpolationsabsturzes (BUG-ENKI-24)',
      zh: '修复模板字符串中 {user} 触发强制插值崩溃（BUG-ENKI-24）',
      ko: '템플릿 문자열의 {user} 강제 보간 크래시 수정 (BUG-ENKI-24)',
      ar: 'إصلاح انهيار الإدراج النصي التلقائي لـ {user} في القوالب (BUG-ENKI-24)',
      jv: 'Ndandani Kiamat Sisipan Teks {user} ing Template String (BUG-ENKI-24)',
      su: 'Ngoméan Kiamat Sisipan Téks {user} dina Template String (BUG-ENKI-24)',
      hi: 'टेम्पलेट स्ट्रिंग में {user} इंटरपोलेशन क्रैश का समाधान (BUG-ENKI-24)',
    },
    brokenCode: `datang
takdir.soft tpl = "Halo {user}, selamat datang"
takdir.soft hasil = ganti_teks(tpl, "{user}", "Ayu")
ketik(hasil)
pergi`,
    diagnosis: {
      id: 'Di `enki_interpreter.c:840-917` (`BUG-ENKI-24`), setiap literal string berisi `{nama}` langsung dievaluasi sebagai variabel Enki tanpa escape. Karena variabel `user` belum dideklarasikan, program langsung Kiamat. Gunakan placeholder aman seperti `[USER]` atau `{{...}}` tanpa kurung kurawal tunggal.',
      en: 'In `enki_interpreter.c:840-917` (`BUG-ENKI-24`), any `{name}` inside a string literal is eagerly evaluated as a variable. Because `user` is undefined, it aborts. Use bracket placeholders like `[USER]` with `ganti_teks()`.',
      ja: '`enki_interpreter.c:840-917`（`BUG-ENKI-24`）は文字列内の `{user}` を即座に変数評価するため未定義エラーで停止します。`[USER]` のような安全なプレースホルダへ置換します。',
      es: 'En `enki_interpreter.c:840-917` (`BUG-ENKI-24`), `{user}` se evalúa como variable y aborta si no existe. Usa marcadores seguros como `[USER]` con `ganti_teks()`.',
      fr: 'Dans `enki_interpreter.c:840-917` (`BUG-ENKI-24`), `{user}` est évalué comme variable non définie et provoque un Kiamat. Remplacez-le par `[USER]`.',
      de: 'In `enki_interpreter.c:840-917` (`BUG-ENKI-24`) wird `{user}` sofort als Variable ausgewertet und stürzt ab. Verwenden Sie sichere Platzhalter wie `[USER]`.',
      zh: '`enki_interpreter.c:840-917`（`BUG-ENKI-24`）会强制求值字符串中的 `{user}` 导致未定义变量崩溃。改用 `[USER]` 占位符即可安全替换。',
      ko: '`enki_interpreter.c:840-917`(`BUG-ENKI-24`)은 문자열 내 `{user}`를 즉시 변수로 평가해 크래시를 유발합니다. `[USER]` 플레이스홀더로 변경하세요.',
      ar: 'في `enki_interpreter.c:840-917` (`BUG-ENKI-24`) يتم تقييم `{user}` كمتغير فوريًا مما يسبب خطأً قاتلاً. استخدم رمزًا آمنًا مثل `[USER]`.',
      jv: 'Ing `enki_interpreter.c:840-917` (`BUG-ENKI-24`), `{user}` ing njero string langsung dievaluasi dadi variabel lan Kiamat. Ganti nganggo placeholder `[USER]`.',
      su: 'Dina `enki_interpreter.c:840-917` (`BUG-ENKI-24`), `{user}` dina string langsung diévaluasi jadi variabel tur Kiamat. Ganti ku placeholder `[USER]`.',
      hi: '`enki_interpreter.c:840-917` (`BUG-ENKI-24`) में स्ट्रिंग के भीतर `{user}` को तुरंत वेरिएबल मान लिया जाता है। सुरक्षित `[USER]` प्लेसहोल्डर उपयोग करें।',
    },
    fixedCode: `datang
takdir.soft tpl = "Halo [USER], selamat datang"
takdir.soft hasil = ganti_teks(tpl, "[USER]", "Ayu")
ketik(hasil)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-bug24-interp',
  },
];

// ============================================================================
// PART B: 8 DEDICATED 4-NEW-LANGUAGE DEBUGGING ARCHETYPES (8 x 4 = 32 rows)
// ============================================================================
const V11_DEBUG_NEW_ARCHETYPES: V11DebugNewArchetype[] = [
  {
    key: 'v11_dbg_new_01_reversed_ekspor',
    tag: 'IMAH-ORDER-01',
    title: {
      ar: 'إصلاح ترتيب معاملات ekspor() المعكوسة عند حفظ .imah',
      jv: 'Ndandani Urutan Argumen ekspor() sing Kewalik kanggo .imah',
      su: 'Ngoméan Urutan Argumén ekspor() anu Tibalik pikeun .imah',
      hi: '.imah सेव करते समय उलटे ekspor() आर्गुमेंट क्रम का सुधार',
    },
    brokenCode: `datang
takdir.soft data = { "status": "OK" }
ekspor("status.imah", data)
pergi`,
    diagnosis: {
      ar: 'الصيغة الرسمية في Enki C هي `ekspor(objek, "nama_file.imah")` أي الكائن أولاً ثم اسم الملف ثانيًا.',
      jv: 'Urutan resmi Enki C yaiku `ekspor(objek, "jeneng.imah")`, objek dhisik banjur jeneng berkas.',
      su: 'Urutan resmi Enki C nyaéta `ekspor(objék, "ngaran.imah")`, objék heula tuluy ngaran berkas.',
      hi: 'Enki C में सही क्रम `ekspor(obj, "file.imah")` है — पहले ऑब्जेक्ट, फिर फ़ाइल नाम।',
    },
    fixedCode: `datang
takdir.soft data = { "status": "OK" }
ekspor(data, "status.imah")
ketik("Berhasil ekspor status.imah")
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-ekspor',
  },
  {
    key: 'v11_dbg_new_02_kecuali_vs_lain_jika',
    tag: 'PARSER-ELIF-02',
    title: {
      ar: 'إصلاح استخدام kecuali بدلًا من lain jika في تفرّع else-if',
      jv: 'Ndandani Salah Gunakake kecuali kanggo else-if (Kudune lain jika)',
      su: 'Ngoméan Salah Maké kecuali pikeun else-if (Kuduna lain jika)',
      hi: 'else-if के लिए kecuali की जगह सही lain jika का सुधार',
    },
    brokenCode: `datang
takdir.soft skor = 76
jika skor >= 90 maka
    ketik("A")
kecuali skor >= 70 maka
    ketik("B")
lain maka
    ketik("C")
putus
pergi`,
    diagnosis: {
      ar: 'كلمة `kecuali` هي كتلة مستقلة (unless)، أما فرع `else if` في Enki C فهو `lain jika <kondisi> maka`.',
      jv: '`kecuali` kuwi blok mandiri (unless), dene `else if` ing Enki C kudune `lain jika <kondisi> maka`.',
      su: '`kecuali` téh blok mandiri (unless), sedengkeun `else if` dina Enki C kuduna `lain jika <kondisi> maka`.',
      hi: '`kecuali` स्वतंत्र unless ब्लॉक है; Enki C में `else if` के लिए `lain jika <kondisi> maka` लिखें।',
    },
    fixedCode: `datang
takdir.soft skor = 76
jika skor >= 90 maka
    ketik("A")
lain jika skor >= 70 maka
    ketik("B")
lain maka
    ketik("C")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-lainjika',
  },
  {
    key: 'v11_dbg_new_03_missing_anu_pragma',
    tag: 'VAULT-ANU-03',
    title: {
      ar: 'إصلاح قفل خزينة .anu بسبب نسيان pragma butuh .anu',
      jv: 'Ndandani Brankas .anu Kekunci amarga Lali Pragma butuh .anu',
      su: 'Ngoméan Brankas .anu Kakonci kusabab Poho Pragma butuh .anu',
      hi: 'butuh .anu प्रैग्मा छूटने पर लॉक्ड .anu वॉल्ट त्रुटि का सुधार',
    },
    brokenCode: `datang
takdir.hard API_KEY = tarik_rahasia("PAY_API_KEY")
ketik(panjang(API_KEY))
pergi`,
    diagnosis: {
      ar: 'استدعاء `tarik_rahasia()` يتطلب التصريح بـ `butuh .anu` مباشرة بعد `datang`.',
      jv: 'Nganggo `tarik_rahasia()` wajib nulis pragma `butuh .anu` ing ngisor `datang`.',
      su: 'Maké `tarik_rahasia()` wajib nulis pragma `butuh .anu` di handapeun `datang`.',
      hi: '`tarik_rahasia()` कॉल करने से पहले `datang` के तुरंत बाद `butuh .anu` प्रैग्मा आवश्यक है।',
    },
    fixedCode: `datang
butuh .anu
takdir.hard API_KEY = tarik_rahasia("PAY_API_KEY")
ketik("Panjang kunci: " + panjang(API_KEY))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-anu',
  },
  {
    key: 'v11_dbg_new_04_sowan_unul_extension',
    tag: 'SOWAN-DIM-04',
    title: {
      ar: 'إصلاح خطأ استيراد ملف .unul عبر sowan (يجب أن يكون .unll)',
      jv: 'Ndandani Kiamat Dimensi sowan .unul (Wajib Ekstensi .unll)',
      su: 'Ngoméan Kiamat Diménsi sowan .unul (Wajib Éksténsi .unll)',
      hi: 'sowan द्वारा .unul आयात त्रुटि का .unll सुधार',
    },
    brokenCode: `datang
sowan "lib/rumus.unul"
ketik("Siap")
pergi`,
    diagnosis: {
      ar: 'الأمر `sowan` في Enki C يقبل مكتبات `.unll` فقط ويرفض ملفات البرامج `.unul`.',
      jv: 'Printah `sowan` ing Enki C mung nrima modul pustaka `.unll`, dudu `.unul`.',
      su: 'Paréntah `sowan` dina Enki C ngan narima modul pustaka `.unll`, lain `.unul`.',
      hi: 'Enki C में `sowan` केवल `.unll` लाइब्रेरी फ़ाइलें स्वीकार करता है, `.unul` नहीं।',
    },
    extraFiles: [
      {
        filename: 'lib/rumus.unll',
        lang: 'unul',
        content: `^^ lib/rumus.unll
ciptakan fungsi kali_dua(x) maka
    pulang x * 2
putus`,
      },
    ],
    fixedCode: `datang
sowan "lib/rumus.unll"
ketik("Modul .unll dimuat aman: " + kali_dua(21))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-sowan',
  },
  {
    key: 'v11_dbg_new_05_http_ubah_to_setor',
    tag: 'NET-SETOR-05',
    title: {
      ar: 'إصلاح استدعاء ubah(url) الخاطئ لإرسال HTTP إلى setor(url, body)',
      jv: 'Ndandani Salah Celuk ubah(url) dadi setor(url, body) kanggo HTTP',
      su: 'Ngoméan Salah Gero ubah(url) jadi setor(url, body) pikeun HTTP',
      hi: 'गलत HTTP ubah(url) कॉल को सही setor(url, body) में सुधारना',
    },
    brokenCode: `datang
takdir.soft res = ubah("https://api.unul.local/ping", "ok=1")
ketik(res)
pergi`,
    diagnosis: {
      ar: 'في Enki C، `ubah()` لتعديل الكائنات فقط، بينما إرسال طلب HTTP يستخدم `setor(url, body)` محميًا بـ `coba/tabu`.',
      jv: 'Ing Enki C, `ubah()` khusus ngowahi objek; kanggo ngirim HTTP gunakna `setor(url, body)` ing jero `coba/tabu`.',
      su: 'Dina Enki C, `ubah()` husus ngarobah objék; pikeun ngirim HTTP paké `setor(url, body)` di jero `coba/tabu`.',
      hi: 'Enki C में `ubah()` केवल ऑब्जेक्ट बदलने के लिए है; HTTP भेजने के लिए `coba/tabu` में `setor(url, body)` उपयोग करें।',
    },
    fixedCode: `datang
coba maka
    takdir.soft res = setor("https://api.unul.local/ping", "ok=1")
    ketik("Balasan: " + res)
tabu melanggar e maka
    ketik("[TABU] Gagal kirim: " + e)
pasrah
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-setor',
  },
  {
    key: 'v11_dbg_new_06_zero_index_array',
    tag: 'IDX-ONE-06',
    title: {
      ar: 'إصلاح خطأ الفهرس الصفري daftar[0] إلى الفهرسة 1 في UNUL',
      jv: 'Ndandani Bug Indeks Nol daftar[0] dadi Indeks-1 daftar[1]',
      su: 'Ngoméan Bug Indéks Nol daftar[0] jadi Indéks-1 daftar[1]',
      hi: 'शून्य-इंडेक्स त्रुटि daftar[0] को 1-इंडेक्स daftar[1] में सुधारना',
    },
    brokenCode: `datang
untuk array.dinamis
takdir.soft kota = ["Bandung", "Solo", "Surabaya"]
ketik(kota[0])
pergi`,
    diagnosis: {
      ar: 'المصفوفات في UNUL تبدأ من الفهرس `1` (`kota[1]` للعنصر الأول)، لذا الفهرس `0` غير صالح.',
      jv: 'Array ing UNUL tansah diwiwiti indeks `1` (`kota[1]`), dudu `0`.',
      su: 'Array dina UNUL salawasna dimimitian ku indéks `1` (`kota[1]`), lain `0`.',
      hi: 'UNUL में सरणी का पहला तत्व इंडेक्स `1` (`kota[1]`) पर होता है, `0` पर नहीं।',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft kota = ["Bandung", "Solo", "Surabaya"]
ketik("Kota pertama: " + kota[1])
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-index1',
  },
  {
    key: 'v11_dbg_new_07_takdir_hard_mutation',
    tag: 'TAKDIR-HARD-07',
    title: {
      ar: 'إصلاح مخالفة Hukum Takdir عند تعديل ثابت takdir.hard',
      jv: 'Ndandani Pelanggaran Hukum Takdir nalika Ngowahi takdir.hard',
      su: 'Ngoméan Palanggaran Hukum Takdir nalika Ngarobah takdir.hard',
      hi: 'takdir.hard स्थिरांक बदलने पर Hukum Takdir त्रुटि का सुधार',
    },
    brokenCode: `datang
takdir.hard JUMLAH = 10
JUMLAH = JUMLAH + 5
ketik(JUMLAH)
pergi`,
    diagnosis: {
      ar: '`takdir.hard` ثابت غير قابل للتعديل. استخدم `takdir.soft` للمتغيرات التي تتغير قيمتها أثناء التشغيل.',
      jv: '`takdir.hard` iku konstanta sing ora kena diowahi. Gunakna `takdir.soft` kanggo nilai sing bisa owah.',
      su: '`takdir.hard` téh konstanta anu teu meunang dirobah. Paké `takdir.soft` pikeun nilai anu bisa robah.',
      hi: '`takdir.hard` अपरिवर्तनीय स्थिरांक है; बदलने वाले मानों के लिए `takdir.soft` उपयोग करें।',
    },
    fixedCode: `datang
takdir.soft jumlah = 10
jumlah = jumlah + 5
ketik("Jumlah baru: " + jumlah)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-takdir',
  },
  {
    key: 'v11_dbg_new_08_cocokkan_double_putus',
    tag: 'COCOKKAN-PUTUS-08',
    title: {
      ar: 'إصلاح نقص إغلاق putus في فرع lain maka داخل cocokkan',
      jv: 'Ndandani Kurang Panutup putus ing Cabang lain maka Jero cocokkan',
      su: 'Ngoméan Kurang Panutup putus dina Cabang lain maka Jero cocokkan',
      hi: 'cocokkan के भीतर lain maka में छूटे putus क्लोजर का सुधार',
    },
    brokenCode: `datang
takdir.soft mode = "cepat"
cocokkan mode maka
    kasus "cepat" maka
        ketik("Turbo")
    putus
    lain maka
        ketik("Normal")
putus
pergi`,
    diagnosis: {
      ar: 'في `enki_parser.c`، فرع `lain maka` داخل `cocokkan` يحتاج إلى `putus` خاص به قبل `putus` الخارجي.',
      jv: 'Ing `enki_parser.c`, cabang `lain maka` jero `cocokkan` kudu ditutup `putus` dhewe sakdurunge `putus` njaba.',
      su: 'Dina `enki_parser.c`, cabang `lain maka` jero `cocokkan` kudu ditutup `putus` sorangan saméméh `putus` luar.',
      hi: '`enki_parser.c` में `cocokkan` के अंदर `lain maka` को बाहरी `putus` से पहले अपना `putus` चाहिए।',
    },
    fixedCode: `datang
takdir.soft mode = "cepat"
cocokkan mode maka
    kasus "cepat" maka
        ketik("Turbo")
    putus
    lain maka
        ketik("Normal")
    putus
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v11/dbg-new-cocokkan',
  },
];

const V11_DBG_NEW_STR_MAP: Record<string, Record<V11NewLang, string>> = {
  'Berhasil ekspor status.imah': {
    ar: 'تم تصدير status.imah بنجاح',
    jv: 'Kasil ekspor status.imah',
    su: 'Suksés ékspor status.imah',
    hi: 'status.imah सफलतापूर्वक निर्यात किया गया',
  },
  'Panjang kunci: ': {
    ar: 'طول المفتاح: ',
    jv: 'Dawane kunci: ',
    su: 'Panjang konci: ',
    hi: 'कुंजी की लंबाई: ',
  },
  'Modul .unll dimuat aman: ': {
    ar: 'تم تحميل وحدة .unll بأمان: ',
    jv: 'Modul .unll dimuat aman: ',
    su: 'Modul .unll dimuat aman: ',
    hi: '.unll मॉड्यूल सुरक्षित लोड हुआ: ',
  },
  'Balasan: ': {
    ar: 'الرد: ',
    jv: 'Wangsulan: ',
    su: 'Waleran: ',
    hi: 'प्रतिक्रिया: ',
  },
  '[TABU] Gagal kirim: ': {
    ar: '[TABU] تعذر الإرسال: ',
    jv: '[TABU] Wurung ngirim: ',
    su: '[TABU] Teu hasil ngirim: ',
    hi: '[TABU] भेजने में विफल: ',
  },
  'Kota pertama: ': {
    ar: 'المدينة الأولى: ',
    jv: 'Kutha kapisan: ',
    su: 'Kota kahiji: ',
    hi: 'पहला शहर: ',
  },
  'Jumlah baru: ': {
    ar: 'القيمة الجديدة: ',
    jv: 'Gunggung anyar: ',
    su: 'Jumlah anyar: ',
    hi: 'नया मान: ',
  },
};

function localizeV11DebugNew(code: string, lang: V11NewLang): string {
  let out = code;
  for (const [src, map] of Object.entries(V11_DBG_NEW_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V11_DEBUGGING_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;

  // Part A: 4 archetypes x 12 languages = 48 rows
  for (const arch of V11_DEBUG_ALL_ARCHETYPES) {
    for (const lang of V11_ALL_LANGS) {
      const id = `static-v11-dbg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'debugging',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: makeDebugPrompt(lang, arch.tag, arch.brokenCode),
          intro: arch.diagnosis[lang],
          unulCode: arch.fixedCode,
          summary: `V11 12-language Enki C verified debugging (${lang.toUpperCase()} · ${arch.tag}).`,
        })
      );
    }
  }

  // Part B: 8 archetypes x 4 new languages = 32 rows
  for (const arch of V11_DEBUG_NEW_ARCHETYPES) {
    for (const lang of V11_NEW_LANGS) {
      const id = `static-v11-dbg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'debugging',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: makeDebugPrompt(lang, arch.tag, arch.brokenCode),
          intro: arch.diagnosis[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV11DebugNew(arch.fixedCode, lang),
          summary: `V11 4-new-language Enki C verified debugging (${lang.toUpperCase()} · ${arch.tag}).`,
        })
      );
    }
  }

  return out;
})();
