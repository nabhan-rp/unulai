import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { type V11AllLang } from './deep-static-v11-codegen';
import { V12_ALL_LANGS, V12_BADGE } from './deep-static-v12-codegen';

interface V12DebugArchetype {
  key: string;
  tag: string;
  title: Record<V11AllLang, string>;
  brokenCode: string;
  diagnosis: Record<V11AllLang, string>;
  fixedCode: string;
  sourceRef: string;
}

function makeV12DebugPrompt(lang: V11AllLang, tag: string, brokenCode: string): string {
  const block = `\`\`\`unul\n${brokenCode.trim()}\n\`\`\``;
  const lead: Record<V11AllLang, string> = {
    id: `Analisis kegagalan Enki C (${tag}) pada skrip UNUL berikut, jelaskan akar masalahnya, dan berikan kode perbaikan yang lolos eksekusi nyata:`,
    en: `Analyze the Enki C failure (${tag}) in this UNUL script, explain the root cause, and provide the verified working fix:`,
    ja: `次の UNUL スクリプトで起こる Enki C エラー（${tag}）の原因を特定し、実機実行に通る修正版を示してください:`,
    es: `Analiza el fallo de Enki C (${tag}) en este script UNUL, explica la causa raíz y escribe la versión corregida:`,
    fr: `Analyse l’échec Enki C (${tag}) dans ce script UNUL, explique la cause racine et fournis le correctif vérifié :`,
    de: `Analysiere den Enki-C-Fehler (${tag}) in diesem UNUL-Skript, erkläre die Ursache und liefere die korrigierte Fassung:`,
    zh: `请分析以下 UNUL 脚本触发的 Enki C 错误（${tag}），说明根因并给出通过实机运行的修复代码：`,
    ko: `다음 UNUL 스크립트의 Enki C 오류(${tag}) 원인을 분석하고 실제 실행을 통과하는 수정 코드를 제시하세요:`,
    ar: `حلّل خطأ محرك Enki C (${tag}) في سكربت UNUL التالي واشرح السبب الجذري ثم قدّم الشيفرة المصحّحة:`,
    jv: `Bedhahen sebab error Enki C (${tag}) ing skrip UNUL ngisor iki lan wenehana kode dandanan sing mlaku bener:`,
    su: `Analisis sabab kasalahan Enki C (${tag}) dina skrip UNUL di handap ieu sarta bikeun kodeu oméanana anu jalan bener:`,
    hi: `इस UNUL स्क्रिप्ट में Enki C विफलता (${tag}) का मूल कारण बताएँ और सत्यापित सुधारित कोड लिखें:`,
  };
  return `${lead[lang]}\n\n${block}`;
}

// ============================================================================
// 10 ALL-12-LANGUAGE DEBUGGING ARCHETYPES (10 x 12 = 120 rows, 10 per language)
// ============================================================================
const V12_DEBUG_ARCHETYPES: V12DebugArchetype[] = [
  {
    key: 'v12_dbg_01_bug01_bukan_operator',
    tag: 'BUG-ENKI-01',
    title: {
      id: 'Perbaikan Kondisi Diam-Diam False pada Operator bukan & Boolean Tunggal (BUG-ENKI-01)',
      en: 'Fixing Silent-False Conditions on bukan Operator & Bare Booleans (BUG-ENKI-01)',
      ja: 'bukan 演算子および単独条件が常に偽になる不具合の回避（BUG-ENKI-01）',
      es: 'Corrección de Condiciones Silenciosamente Falsas con bukan (BUG-ENKI-01)',
      fr: 'Correction des Conditions Silencieusement Fausses sur bukan (BUG-ENKI-01)',
      de: 'Behebung stumm falscher Bedingungen bei bukan & Einzel-Bool (BUG-ENKI-01)',
      zh: '修复 bukan 取反与单布尔条件静默返回假的问题（BUG-ENKI-01）',
      ko: 'bukan 연산자 및 단독 불리언 조건의 침묵 거짓 버그 수정 (BUG-ENKI-01)',
      ar: 'إصلاح فشل الشرط الصامت مع عامل bukan والمنطقي المفرد (BUG-ENKI-01)',
      jv: 'Ndandani Kondisi Meneng-Meneng Salah ing bukan lan Boolean Tunggal (BUG-ENKI-01)',
      su: 'Ngoméan Kondisi Cicingeun Salah dina bukan jeung Boolean Tunggal (BUG-ENKI-01)',
      hi: 'bukan ऑपरेटर और एकल बूलियन के साइलेंट-फ़ॉल्स बग का सुधार (BUG-ENKI-01)',
    },
    brokenCode: `datang
takdir.soft aktif = 1
takdir.soft kode = 200
jika bukan kode == 500 maka
    ketik("Sehat")
putus
jika aktif maka
    ketik("Aktif")
putus
pergi`,
    diagnosis: {
      id: 'Di `enki_interpreter.c:1038–1054`, `evaluasi_kondisi()` tidak menangani `AST_OPERASI_BUKAN` dan langsung mengembalikan `0` saat `!kondisi->pembanding`. Ganti dengan pembanding eksplisit `kode != 500` dan `aktif == 1`.',
      en: 'In `enki_interpreter.c:1038–1054`, `evaluasi_kondisi()` ignores `AST_OPERASI_BUKAN` and returns `0` when no comparator is present. Use explicit comparisons `kode != 500` and `aktif == 1`.',
      ja: '`enki_interpreter.c:1038–1054` は `AST_OPERASI_BUKAN` と比較子なしの単独条件を常に偽にします。`kode != 500` および `aktif == 1` と明記して修正します。',
      es: 'En `enki_interpreter.c:1038–1054`, `evaluasi_kondisi()` ignora `bukan` y condiciones sin comparador. Usa `kode != 500` y `aktif == 1`.',
      fr: 'Dans `enki_interpreter.c:1038–1054`, `evaluasi_kondisi()` ignore `bukan` et les conditions sans opérateur. Écrivez `kode != 500` et `aktif == 1`.',
      de: '`enki_interpreter.c:1038–1054` wertet `bukan` und nackte Variablen stets als 0 aus. Explizite Vergleiche `kode != 500` und `aktif == 1` beheben das Problem.',
      zh: '`enki_interpreter.c:1038–1054` 未处理 `AST_OPERASI_BUKAN` 且缺少比较符时固定返回 0，改为显式 `kode != 500` 与 `aktif == 1`。',
      ko: '`enki_interpreter.c:1038–1054`에서 `bukan`과 비교 연산자 없는 조건은 항상 0을 반환합니다. `kode != 500`, `aktif == 1`로 명시하세요.',
      ar: 'في `enki_interpreter.c:1038–1054` تتجاهل `evaluasi_kondisi()` عامل `bukan` والشرط المفرد. استخدم `kode != 500` و `aktif == 1`.',
      jv: 'Ing `enki_interpreter.c:1038–1054`, `bukan` lan variabel tunggal mesthi ngasilake 0. Ganti nganggo `kode != 500` lan `aktif == 1`.',
      su: 'Dina `enki_interpreter.c:1038–1054`, `bukan` jeung variabel tunggal salawasna mulangkeun 0. Ganti ku `kode != 500` jeung `aktif == 1`.',
      hi: '`enki_interpreter.c:1038–1054` में `bukan` और अकेला वेरिएबल हमेशा 0 देता है; स्पष्ट तुलना `kode != 500` और `aktif == 1` लिखें।',
    },
    fixedCode: `datang
takdir.soft aktif = 1
takdir.soft kode = 200
jika kode != 500 maka
    ketik("Sehat")
putus
jika aktif == 1 maka
    ketik("Aktif")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-bug01',
  },
  {
    key: 'v12_dbg_02_bug02_floor_div',
    tag: 'BUG-ENKI-02',
    title: {
      id: 'Perbaikan Kiamat Sintaksis Operator Pembagian Bulat // (BUG-ENKI-02)',
      en: 'Fixing Syntax Kiamat on Floor Division Operator // (BUG-ENKI-02)',
      ja: '切り捨て除算演算子 // による構文エラーの修正（BUG-ENKI-02）',
      es: 'Corrección de Error Sintáctico en División Entera // (BUG-ENKI-02)',
      fr: 'Correction du Kiamat de Syntaxe sur l’Opérateur // (BUG-ENKI-02)',
      de: 'Behebung des Syntaxfehlers bei Ganzzahldivision // (BUG-ENKI-02)',
      zh: '修复整除运算符 // 导致的词法语法错误（BUG-ENKI-02）',
      ko: '정수 나눗셈 연산자 // 구문 오류 수정 (BUG-ENKI-02)',
      ar: 'إصلاح خطأ الصياغة في معامل القسمة الصحيحة // (BUG-ENKI-02)',
      jv: 'Ndandani Kiamat Sintaksis Operator // (BUG-ENKI-02)',
      su: 'Ngoméan Kiamat Sintaksis Operator // (BUG-ENKI-02)',
      hi: 'फ्लोर डिवीज़न ऑपरेटर // के सिंटैक्स क्रैश का समाधान (BUG-ENKI-02)',
    },
    brokenCode: `datang
takdir.soft total = 29
takdir.soft per_halaman = 10
takdir.soft penuh = total // per_halaman
ketik("Halaman penuh: " + penuh)
pergi`,
    diagnosis: {
      id: 'Lexer `enki_lexer.c` tidak memiliki lookahead `//` sehingga memecahnya menjadi dua token `/` dan memicu Kiamat. Hitung pembagian bulat dengan `(total - (total % per_halaman)) / per_halaman`.',
      en: '`enki_lexer.c` lacks `//` lookahead and emits two `/` tokens. Compute exact integer quotient via `(total - (total % per_halaman)) / per_halaman`.',
      ja: '`enki_lexer.c` は `//` を2つの `/` に分割して構文エラーになります。`(total - (total % per_halaman)) / per_halaman` で整数商を求めます。',
      es: '`enki_lexer.c` divide `//` en dos `/` provocando Kiamat. Calcula el cociente entero con `(total - (total % per_halaman)) / per_halaman`.',
      fr: '`enki_lexer.c` découpe `//` en deux `/`. Utilisez `(total - (total % per_halaman)) / per_halaman` pour la division entière.',
      de: '`enki_lexer.c` zerlegt `//` in zwei `/`. Mit `(total - (total % per_halaman)) / per_halaman` gelingt die Ganzzahldivision sauber.',
      zh: '`enki_lexer.c` 未对 `//` 做前瞻匹配，将其拆成两个 `/` 引发报错；改用 `(total - (total % per_halaman)) / per_halaman` 计算整商。',
      ko: '`enki_lexer.c`가 `//`를 두 개의 `/`로 쪼개 파싱 오류가 납니다. `(total - (total % per_halaman)) / per_halaman`으로 대체하세요.',
      ar: 'يفصل `enki_lexer.c` العامل `//` إلى علامتي `/`. احسب خارج القسمة الصحيح عبر `(total - (total % per_halaman)) / per_halaman`.',
      jv: '`enki_lexer.c` mecah `//` dadi rong `/`. Ganti nganggo `(total - (total % per_halaman)) / per_halaman`.',
      su: '`enki_lexer.c` megatkeun `//` jadi dua `/`. Ganti ku `(total - (total % per_halaman)) / per_halaman`.',
      hi: '`enki_lexer.c` में `//` दो `/` में टूट जाता है; पूर्णांक भागफल के लिए `(total - (total % per_halaman)) / per_halaman` उपयोग करें।',
    },
    fixedCode: `datang
takdir.soft total = 29
takdir.soft per_halaman = 10
takdir.soft penuh = (total - (total % per_halaman)) / per_halaman
ketik("Halaman penuh: " + penuh)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-bug02',
  },
  {
    key: 'v12_dbg_03_bug03_or_and_precedence',
    tag: 'BUG-ENKI-03',
    title: {
      id: 'Perbaikan Presedensi Datar atau/dan di Kondisi Majemuk (BUG-ENKI-03)',
      en: 'Fixing Flat atau/dan Precedence Bug in Compound Conditions (BUG-ENKI-03)',
      ja: '複合条件における atau/dan 優先順位バグの修正（BUG-ENKI-03）',
      es: 'Corrección de Precedencia Plana entre atau y dan (BUG-ENKI-03)',
      fr: 'Correction de Priorité Plate entre atau et dan (BUG-ENKI-03)',
      de: 'Behebung flacher atau/dan-Präzedenz in Bedingungen (BUG-ENKI-03)',
      zh: '修复复合条件中 atau 与 dan 平级求值缺陷（BUG-ENKI-03）',
      ko: '복합 조건에서 atau/dan 평탄 우선순위 오류 수정 (BUG-ENKI-03)',
      ar: 'إصلاح أسبقية atau و dan المسطّحة في الشروط المركبة (BUG-ENKI-03)',
      jv: 'Ndandani Prioritas Datar atau/dan ing Syarat Majemuk (BUG-ENKI-03)',
      su: 'Ngoméan Prioritas Datar atau/dan dina Syarat Majemuk (BUG-ENKI-03)',
      hi: 'यौगिक शर्तों में atau/dan प्राथमिकता त्रुटि का सुधार (BUG-ENKI-03)',
    },
    brokenCode: `datang
takdir.soft admin = 1
takdir.soft aktif = 0
takdir.soft kuota = 0
jika admin == 1 atau aktif == 1 dan kuota > 0 maka
    ketik("IZIN_DIBERIKAN")
lain maka
    ketik("DITOLAK")
putus
pergi`,
    diagnosis: {
      id: 'Pada `enki_parser.c:595–615`, `atau` dan `dan` diparse datar dari kiri ke kanan, sehingga `admin == 1 atau aktif == 1 dan kuota > 0` dievaluasi sebagai `(1 || 0) && 0 = FALSE`. Pecah menjadi cabang `jika admin == 1` lalu `lain jika aktif == 1 dan kuota > 0`.',
      en: '`enki_parser.c:595–615` parses `atau` and `dan` strictly left-to-right, evaluating `(1 || 0) && 0 = FALSE`. Split into `jika admin == 1` followed by `lain jika aktif == 1 dan kuota > 0`.',
      ja: '`enki_parser.c:595–615` は `atau` と `dan` を左結合で評価するため誤判定になります。`jika admin == 1` と `lain jika aktif == 1 dan kuota > 0` に分割します。',
      es: '`enki_parser.c` evalúa `atau` y `dan` de izquierda a derecha sin precedencia. Separa en `jika admin == 1` y `lain jika aktif == 1 dan kuota > 0`.',
      fr: '`enki_parser.c` évalue `atau` et `dan` à priorité égale de gauche à droite. Séparez en `jika admin == 1` puis `lain jika aktif == 1 dan kuota > 0`.',
      de: '`enki_parser.c` wertet `atau` und `dan` ohne Vorrang von links nach rechts aus. Aufteilen in `jika` und `lain jika` löst den Fehler.',
      zh: '`enki_parser.c` 对 `atau` 与 `dan` 从左向右平级求值导致误判；拆分为 `jika admin == 1` 与 `lain jika aktif == 1 dan kuota > 0`。',
      ko: '`enki_parser.c`가 `atau`와 `dan`을 우선순위 없이 좌측 결합하므로 `jika`와 `lain jika`로 분리해 정확한 논리를 보장합니다.',
      ar: 'يقيّم `enki_parser.c` عاملي `atau` و `dan` دون أسبقية من اليسار لليمين؛ افصلهما عبر `jika` و `lain jika`.',
      jv: '`enki_parser.c` ngevaluasi `atau` lan `dan` rata saka kiwa. Pisah dadi `jika admin == 1` lan `lain jika aktif == 1 dan kuota > 0`.',
      su: '`enki_parser.c` ngaévaluasi `atau` jeung `dan` datar ti kénca. Pisahkeun jadi `jika admin == 1` jeung `lain jika aktif == 1 dan kuota > 0`.',
      hi: '`enki_parser.c` में `atau` और `dan` बाएँ से दाएँ समान प्राथमिकता से चलते हैं; इन्हें `jika` और `lain jika` में बाँटें।',
    },
    fixedCode: `datang
takdir.soft admin = 1
takdir.soft aktif = 0
takdir.soft kuota = 0
jika admin == 1 maka
    ketik("IZIN_DIBERIKAN")
lain jika aktif == 1 dan kuota > 0 maka
    ketik("IZIN_DIBERIKAN")
lain maka
    ketik("DITOLAK")
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-bug03',
  },
  {
    key: 'v12_dbg_04_bug10_imah_root_array',
    tag: 'BUG-ENKI-10',
    title: {
      id: 'Perbaikan Pemotongan Array Root .imah di impor() (BUG-ENKI-10)',
      en: 'Fixing Silent Truncation of Root Array .imah Files in impor() (BUG-ENKI-10)',
      ja: 'impor() でルート配列 .imah が切り捨てられる問題の回避（BUG-ENKI-10）',
      es: 'Corrección de Truncamiento de Arreglo Raíz .imah en impor() (BUG-ENKI-10)',
      fr: 'Correction de Troncature des Tableaux Racines .imah dans impor() (BUG-ENKI-10)',
      de: 'Behebung abgeschnittener Root-Arrays in .imah bei impor() (BUG-ENKI-10)',
      zh: '修复 impor() 读取根级数组 .imah 时静默截断的问题（BUG-ENKI-10）',
      ko: 'impor()에서 루트 배열 .imah가 잘리는 문제 해결 (BUG-ENKI-10)',
      ar: 'إصلاح اقتطاع المصفوفات الجذرية في ملفات .imah داخل impor() (BUG-ENKI-10)',
      jv: 'Ndandani Array Root .imah sing Kepotong ing impor() (BUG-ENKI-10)',
      su: 'Ngoméan Array Root .imah anu Kapotong dina impor() (BUG-ENKI-10)',
      hi: 'impor() में रूट ऐरे .imah के कट जाने की समस्या का समाधान (BUG-ENKI-10)',
    },
    brokenCode: `datang
untuk array.dinamis
ekspor([ { "nama": "Alice" }, { "nama": "Bob" } ], "users_bug10.imah")
takdir.soft daftar = impor("users_bug10.imah")
ketik(panjang(daftar))
pergi`,
    diagnosis: {
      id: 'Pada `enki_interpreter.c:3018–3027`, `impor()` mencari `{` lebih dulu daripada `[`, sehingga array objek di root terpotong menjadi objek pertama saja. Bungkus koleksi di dalam objek akar `{ "items": [ ... ] }`.',
      en: '`enki_interpreter.c:3018–3027` searches for `{` before `[`, truncating root object arrays to only the first object. Wrap collections inside a root object `{ "items": [ ... ] }`.',
      ja: '`impor()` が `[` より先に `{` を検索するためルート配列が最初の要素だけに切り捨てられます。`{ "items": [ ... ] }` で包むと全件保持されます。',
      es: '`impor()` busca `{` antes que `[`, perdiendo los demás elementos. Envuelve la lista dentro de `{ "items": [ ... ] }`.',
      fr: '`impor()` cherche `{` avant `[`, tronquant le tableau racine. Encapsulez la liste dans `{ "items": [ ... ] }`.',
      de: '`impor()` sucht `{` vor `[` und schneidet Root-Arrays ab. Ein Wurzelobjekt `{ "items": [ ... ] }` bewahrt alle Einträge.',
      zh: '`impor()` 先查找 `{` 再找 `[`，导致根数组被截断为首对象；外层包裹 `{ "items": [ ... ] }` 即可完整导入。',
      ko: '`impor()`가 `[`보다 `{`를 먼저 찾아 루트 배열이 잘립니다. `{ "items": [ ... ] }` 루트 객체로 감싸 해결합니다.',
      ar: 'يبحث `impor()` عن `{` قبل `[` فيقتطع المصفوفة الجذرية. لف القائمة داخل كائن جذري `{ "items": [ ... ] }`.',
      jv: '`impor()` nggoleki `{` luwih dhisik tinimbang `[`. Bungkus ing objek akar `{ "items": [ ... ] }`.',
      su: '`impor()` néangan `{` leuwih ti heula batan `[`. Bungkus dina objék akar `{ "items": [ ... ] }`.',
      hi: '`impor()` `[` से पहले `{` खोजता है जिससे रूट ऐरे कट जाता है; इसे `{ "items": [ ... ] }` में लपेटें।',
    },
    fixedCode: `datang
untuk array.dinamis
ekspor({ "items": [ { "nama": "Alice" }, { "nama": "Bob" } ] }, "users_ok_v12.imah")
takdir.soft db = impor("users_ok_v12.imah")
takdir.soft daftar = db.items
ketik("Jumlah=" + panjang(daftar) + " Kedua=" + daftar[2].nama)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-bug10',
  },
  {
    key: 'v12_dbg_05_bug20_portal_static_abort',
    tag: 'BUG-ENKI-20',
    title: {
      id: 'Perbaikan SIGABRT Futex Alignment pada buka_portal() Tanpa array.dinamis (BUG-ENKI-20)',
      en: 'Fixing SIGABRT Futex Alignment Crash on buka_portal() Without array.dinamis (BUG-ENKI-20)',
      ja: 'array.dinamis なしでの buka_portal() SIGABRT クラッシュ修正（BUG-ENKI-20）',
      es: 'Corrección de SIGABRT Futex en buka_portal() Sin array.dinamis (BUG-ENKI-20)',
      fr: 'Correction du SIGABRT Futex de buka_portal() Sans array.dinamis (BUG-ENKI-20)',
      de: 'Behebung des SIGABRT-Futex-Fehlers bei buka_portal() ohne array.dinamis (BUG-ENKI-20)',
      zh: '修复未启用 array.dinamis 时 buka_portal() 触发 Futex SIGABRT（BUG-ENKI-20）',
      ko: 'array.dinamis 누락 시 buka_portal() Futex SIGABRT 크래시 수정 (BUG-ENKI-20)',
      ar: 'إصلاح انهيار SIGABRT في buka_portal() عند غياب array.dinamis (BUG-ENKI-20)',
      jv: 'Ndandani SIGABRT Futex buka_portal() Tanpa array.dinamis (BUG-ENKI-20)',
      su: 'Ngoméan SIGABRT Futex buka_portal() Tanpa array.dinamis (BUG-ENKI-20)',
      hi: 'array.dinamis के बिना buka_portal() SIGABRT क्रैश का समाधान (BUG-ENKI-20)',
    },
    brokenCode: `datang
takdir.soft pad = "x"
takdir.soft p = buka_portal(4)
ciptakan fungsi tugas() maka
    lempar(p, "siap")
putus
utas tugas()
ketik(tangkap(p))
pergi`,
    diagnosis: {
      id: 'Tanpa `untuk array.dinamis`, `enki_alokasi()` menaruh `pthread_mutex_t` portal di Arena Statis 5 MB pada alamat ganjil sehingga futex Linux memicu `SIGABRT` (`BUG-ENKI-20`). Tambahkan `untuk array.dinamis` tepat di bawah `datang`.',
      en: 'Without `untuk array.dinamis`, `buka_portal()` allocates `pthread_mutex_t` unaligned inside the static arena, aborting Linux futex (`SIGABRT`, `BUG-ENKI-20`). Add `untuk array.dinamis` right below `datang`.',
      ja: '`untuk array.dinamis` がないとポータルの mutex が非整列アドレスに配置され `SIGABRT` が起きます。`datang` 直下に `untuk array.dinamis` を追加します。',
      es: 'Sin `untuk array.dinamis`, el mutex queda desalineado en la arena estática provocando `SIGABRT`. Añade `untuk array.dinamis` tras `datang`.',
      fr: 'Sans `untuk array.dinamis`, le mutex est mal aligné dans l’arène statique (`SIGABRT`). Ajoutez `untuk array.dinamis` sous `datang`.',
      de: 'Ohne `untuk array.dinamis` liegt der Mutex unausgerichtet in der Arena (`SIGABRT`). `untuk array.dinamis` direkt unter `datang` behebt dies.',
      zh: '未开启 `untuk array.dinamis` 时，`buka_portal()` 的互斥锁落在未对齐静态池中触发 `SIGABRT`；在 `datang` 下添加 `untuk array.dinamis`。',
      ko: '`untuk array.dinamis`가 없으면 mutex가 비정렬 주소에 배치되어 `SIGABRT`가 발생합니다. `datang` 아래에 `untuk array.dinamis`를 추가하세요.',
      ar: 'بدون `untuk array.dinamis` يوضع القفل غير محاذٍ في الساحة الساكنة مسببًا `SIGABRT`. أضف `untuk array.dinamis` أسفل `datang`.',
      jv: 'Tanpa `untuk array.dinamis`, mutex portal ora rata ing arena lan `SIGABRT`. Tambah `untuk array.dinamis` ing ngisor `datang`.',
      su: 'Tanpa `untuk array.dinamis`, mutex portal teu rata alamatna nepi ka `SIGABRT`. Tambahkeun `untuk array.dinamis` handapeun `datang`.',
      hi: '`untuk array.dinamis` के बिना पोर्टल mutex असरेखित होकर `SIGABRT` करता है; `datang` के ठीक नीचे `untuk array.dinamis` जोड़ें।',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft pad = "x"
takdir.soft p = buka_portal(4)
ciptakan fungsi tugas() maka
    lempar(p, "siap")
putus
utas tugas()
ketik(tangkap(p))
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-bug20',
  },
  {
    key: 'v12_dbg_06_bug21_imah_kosong_corruption',
    tag: 'BUG-ENKI-21',
    title: {
      id: 'Perbaikan Korupsi Berkas .imah Saat Menyimpan Nilai kosong (BUG-ENKI-21)',
      en: 'Fixing .imah File Corruption When Writing kosong Values (BUG-ENKI-21)',
      ja: 'kosong 保存による .imah ファイル破損バグの回避（BUG-ENKI-21）',
      es: 'Corrección de Corrupción .imah al Guardar kosong (BUG-ENKI-21)',
      fr: 'Correction de Corruption .imah lors de l’Écriture de kosong (BUG-ENKI-21)',
      de: 'Behebung der .imah-Korruption beim Schreiben von kosong (BUG-ENKI-21)',
      zh: '修复写入 kosong 导致 .imah 数据库损坏的问题（BUG-ENKI-21）',
      ko: 'kosong 값 저장 시 .imah 파일 손상 오류 수정 (BUG-ENKI-21)',
      ar: 'إصلاح تلف ملف .imah عند حفظ قيمة kosong (BUG-ENKI-21)',
      jv: 'Ndandani Berkas .imah Rusak Nalika Nyimpen kosong (BUG-ENKI-21)',
      su: 'Ngoméan Berkas .imah Ruksak Nalika Neundeun kosong (BUG-ENKI-21)',
      hi: 'kosong लिखने पर .imah फ़ाइल करप्शन का समाधान (BUG-ENKI-21)',
    },
    brokenCode: `datang
untuk array.dinamis
tanam_imah("sesi_rusak.imah", "user.token", kosong)
takdir.soft tok = tarik_imah("sesi_rusak.imah", "user.token")
ketik(tok)
pergi`,
    diagnosis: {
      id: '`sihir_semayamkan_imah()` (`enki_interpreter.c:241–284`) lupa menangani `ENKI_KOSONG`, meninggalkan nilai kosong tak berliteral di disk sehingga `tarik_imah()` langsung Kiamat. Ganti nilai `kosong` dengan string sentinel seperti `"NONE"` sebelum menyimpan.',
      en: '`sihir_semayamkan_imah()` (`enki_interpreter.c:241–284`) omits `ENKI_KOSONG`, emitting invalid syntax on disk. Replace `kosong` with an explicit sentinel string like `"NONE"` before calling `tanam_imah()`.',
      ja: '`sihir_semayamkan_imah()` が `ENKI_KOSONG` を出力し忘れるため再読込で構文エラーになります。`"NONE"` などの明示的センチネル文字列へ置換します。',
      es: '`sihir_semayamkan_imah()` omite `ENKI_KOSONG` y corrompe el archivo. Sustituye `kosong` por un centinela explícito como `"NONE"`.',
      fr: '`sihir_semayamkan_imah()` oublie `ENKI_KOSONG` et corrompt le fichier. Utilisez une sentinelle explicite `"NONE"` avant `tanam_imah()`.',
      de: '`sihir_semayamkan_imah()` ignoriert `ENKI_KOSONG` und beschädigt die Datei. Ein expliziter Wert wie `"NONE"` verhindert die Korruption.',
      zh: '`sihir_semayamkan_imah()` 遗漏了 `ENKI_KOSONG` 分支导致写入残缺语法；保存前先将 `kosong` 转为 `"NONE"`。',
      ko: '`sihir_semayamkan_imah()`가 `ENKI_KOSONG`을 누락해 파일이 깨집니다. 저장 전 `"NONE"` 같은 명시적 기본값으로 치환하세요.',
      ar: 'يتجاهل `sihir_semayamkan_imah()` نوع `ENKI_KOSONG` فيفسد الملف؛ استبدله بقيمة صريحة مثل `"NONE"` قبل الحفظ.',
      jv: '`sihir_semayamkan_imah()` lali nulis `ENKI_KOSONG`. Ganti `kosong` dadi `"NONE"` sadurunge `tanam_imah()`.',
      su: '`sihir_semayamkan_imah()` poho nulis `ENKI_KOSONG`. Ganti `kosong` jadi `"NONE"` saméméh `tanam_imah()`.',
      hi: '`sihir_semayamkan_imah()` `ENKI_KOSONG` को छोड़ देता है जिससे फ़ाइल खराब होती है; सहेजने से पहले `"NONE"` रखें।',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft nilai_token = kosong
jika nilai_token == kosong maka
    nilai_token = "NONE"
putus
ekspor({ "user": { "token": nilai_token } }, "sesi_aman_v12.imah")
takdir.soft tok = tarik_imah("sesi_aman_v12.imah", "user.token")
ketik("Token=" + tok)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-bug21',
  },
  {
    key: 'v12_dbg_07_cocokkan_missing_putus',
    tag: 'COCOKKAN-PUTUS',
    title: {
      id: 'Perbaikan Kiamat Parser karena Kurang Penutup putus di Dalam cocokkan',
      en: 'Fixing Parser Kiamat from Missing Inner putus Inside cocokkan',
      ja: 'cocokkan 内の putus 欠落によるパーサーエラーの修正',
      es: 'Corrección de Kiamat por Falta de putus Interno en cocokkan',
      fr: 'Correction du Kiamat par Manque de putus Interne dans cocokkan',
      de: 'Behebung des Parser-Fehlers wegen fehlendem putus in cocokkan',
      zh: '修复 cocokkan 分支缺少内部 putus 引发的解析错误',
      ko: 'cocokkan 내부 putus 누락으로 인한 파서 오류 수정',
      ar: 'إصلاح خطأ المحلل الناتج عن نقص putus داخل cocokkan',
      jv: 'Ndandani Kiamat Parser amarga Kurang putus ing cocokkan',
      su: 'Ngoméan Kiamat Parser alatan Kurang putus dina cocokkan',
      hi: 'cocokkan के भीतर putus छूटने से होने वाले पार्सर क्रैश का सुधार',
    },
    brokenCode: `datang
takdir.soft peran = "editor"
cocokkan peran maka
    kasus "admin" maka
        ketik("Akses Penuh")
    kasus "editor" maka
        ketik("Akses Tulis")
    lain maka
        ketik("Akses Baca")
putus
pergi`,
    diagnosis: {
      id: 'Pada `enki_parser.c`, setiap cabang `kasus <nilai> maka` dan `lain maka` di dalam `cocokkan` wajib diakhiri kata kunci `putus` masing-masing sebelum satu `putus` penutup blok `cocokkan` di bagian luar.',
      en: 'In `enki_parser.c`, every `kasus <val> maka` and `lain maka` branch inside `cocokkan` requires its own closing `putus`, followed by the outer `putus` for `cocokkan`.',
      ja: '`enki_parser.c` では `cocokkan` 内の全 `kasus <値> maka` と `lain maka` に個別の `putus` が必要で、さらに外側の `putus` で閉じます。',
      es: 'Cada rama `kasus <val> maka` y `lain maka` en `cocokkan` exige su propio `putus`, además del `putus` externo.',
      fr: 'Chaque branche `kasus <val> maka` et `lain maka` dans `cocokkan` requiert son propre `putus`, suivi du `putus` externe.',
      de: 'Jeder `kasus <wert> maka`- und `lain maka`-Zweig in `cocokkan` braucht ein eigenes `putus` plus das abschließende `putus`.',
      zh: '`enki_parser.c` 要求 `cocokkan` 中每个 `kasus <值> maka` 和 `lain maka` 各自以 `putus` 结束，外层再配一个 `putus`。',
      ko: '`enki_parser.c`는 `cocokkan`의 각 `kasus <값> maka`와 `lain maka`마다 `putus`를 요구하며 바깥쪽도 `putus`로 닫아야 합니다.',
      ar: 'يتطلب `enki_parser.c` إغلاق كل فرع `kasus <قيمة> maka` و `lain maka` بـ `putus` مستقل إضافة إلى `putus` خارجي.',
      jv: 'Saben cabang `kasus <nilai> maka` lan `lain maka` ing `cocokkan` kudu ditutup `putus` dhewe ditambah `putus` njaba.',
      su: 'Unggal cabang `kasus <nilai> maka` jeung `lain maka` dina `cocokkan` wajib ditutup `putus` masing-masing ditambah `putus` luar.',
      hi: '`enki_parser.c` में `cocokkan` के हर `kasus <मान> maka` और `lain maka` के अंत में अपना `putus` और बाहर एक अतिरिक्त `putus` अनिवार्य है।',
    },
    fixedCode: `datang
takdir.soft peran = "editor"
cocokkan peran maka
    kasus "admin" maka
        ketik("Akses Penuh")
    putus
    kasus "editor" maka
        ketik("Akses Tulis")
    putus
    lain maka
        ketik("Akses Baca")
    putus
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-cocokkan-putus',
  },
  {
    key: 'v12_dbg_08_zero_based_index_trap',
    tag: 'INDEX-1-BASED',
    title: {
      id: 'Perbaikan Kesalahan Indeks 0-Based pada Array UNUL 1-Indexed',
      en: 'Fixing 0-Based Indexing Mistake on 1-Indexed UNUL Arrays',
      ja: '1始まり UNUL 配列での 0-based インデックス誤用の修正',
      es: 'Corrección de Error de Índice Base 0 en Arreglos Base 1 UNUL',
      fr: 'Correction d’Erreur d’Indexation 0 sur Tableaux UNUL Indexés à 1',
      de: 'Behebung von 0-basierter Indizierung bei 1-basierten UNUL-Arrays',
      zh: '修复在 1 索引 UNUL 数组中误用 0 下标的问题',
      ko: '1-인덱스 UNUL 배열의 0-기반 인덱싱 오류 수정',
      ar: 'إصلاح خطأ الفهرسة الصفرية في مصفوفات UNUL التي تبدأ من 1',
      jv: 'Ndandani Salah Indeks 0 ing Array UNUL Indeks-1',
      su: 'Ngoméan Kasalahan Indéks 0 dina Array UNUL Indéks-1',
      hi: '1-इंडेक्स UNUL ऐरे में 0-इंडेक्स त्रुटि का समाधान',
    },
    brokenCode: `datang
untuk array.dinamis
takdir.soft kota = ["Bandung", "Surabaya", "Medan"]
takdir.soft i = 0
siklus selama i < panjang(kota) maka
    ketik(kota[i])
    i = i + 1
putus
pergi`,
    diagnosis: {
      id: 'Array di UNUL dimulai dari indeks `1` sampai `panjang(arr)`. Mengakses `kota[0]` menghasilkan nilai salah/kosong dan melewatkan elemen terakhir. Mulai dari `i = 1` dengan kondisi `siklus selama i <= panjang(kota) maka`.',
      en: 'UNUL arrays are strictly 1-indexed (`1..panjang(arr)`). Reading `kota[0]` fails to fetch the first element and misses the last. Start at `i = 1` with `siklus selama i <= panjang(kota) maka`.',
      ja: 'UNUL 配列は `1` から `panjang(arr)` までの1始まりです。`i = 1` と `siklus selama i <= panjang(kota) maka` へ修正します。',
      es: 'Los arreglos UNUL son base 1 (`1..panjang(arr)`). Inicia en `i = 1` y recorre con `siklus selama i <= panjang(kota) maka`.',
      fr: 'Les tableaux UNUL commencent à l’indice `1`. Initialisez `i = 1` et utilisez `siklus selama i <= panjang(kota) maka`.',
      de: 'UNUL-Arrays sind 1-basiert (`1..panjang(arr)`). Starte bei `i = 1` mit `siklus selama i <= panjang(kota) maka`.',
      zh: 'UNUL 数组严格采用 1 索引（`1..panjang(arr)`），应将循环改为 `i = 1` 且 `siklus selama i <= panjang(kota) maka`。',
      ko: 'UNUL 배열은 1부터 `panjang(arr)`까지 인덱싱합니다. `i = 1`과 `siklus selama i <= panjang(kota) maka`로 수정하세요.',
      ar: 'تبدأ مصفوفات UNUL من الفهرس `1` حتى `panjang(arr)`. ابدأ من `i = 1` بالشرط `siklus selama i <= panjang(kota) maka`.',
      jv: 'Array UNUL diwiwiti saka indeks `1`. Mulai saka `i = 1` nganggo `siklus selama i <= panjang(kota) maka`.',
      su: 'Array UNUL dimimitian ti indéks `1`. Mimitian ti `i = 1` kalawan `siklus selama i <= panjang(kota) maka`.',
      hi: 'UNUL ऐरे 1 से `panjang(arr)` तक होते हैं; `i = 1` और `siklus selama i <= panjang(kota) maka` उपयोग करें।',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft kota = ["Bandung", "Surabaya", "Medan"]
takdir.soft i = 1
siklus selama i <= panjang(kota) maka
    ketik("#" + i + " " + kota[i])
    i = i + 1
putus
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-1indexed',
  },
  {
    key: 'v12_dbg_09_ekspor_arg_order',
    tag: 'EKSPOR-SIGNATURE',
    title: {
      id: 'Perbaikan Urutan Argumen Terbalik pada ekspor(obj, "file.imah")',
      en: 'Fixing Swapped Argument Order in ekspor(obj, "file.imah")',
      ja: 'ekspor(obj, "file.imah") の引数順序誤りの修正',
      es: 'Corrección de Argumentos Invertidos en ekspor(obj, "file.imah")',
      fr: 'Correction de l’Ordre des Arguments de ekspor(obj, "file.imah")',
      de: 'Korrektur vertauschter Argumente bei ekspor(obj, "file.imah")',
      zh: '修复 ekspor(obj, "file.imah") 参数顺序颠倒错误',
      ko: 'ekspor(obj, "file.imah") 인자 순서 오류 수정',
      ar: 'إصلاح ترتيب المعاملات المعكوس في ekspor(obj, "file.imah")',
      jv: 'Ndandani Urutan Argumen Kewalik ing ekspor(obj, "file.imah")',
      su: 'Ngoméan Urutan Argumén Kabalik dina ekspor(obj, "file.imah")',
      hi: 'ekspor(obj, "file.imah") में उलटे आर्ग्युमेंट क्रम का सुधार',
    },
    brokenCode: `datang
untuk array.dinamis
takdir.soft data = { "versi": 12, "status": "ok" }
ekspor("keluaran_v12.imah", data)
pergi`,
    diagnosis: {
      id: 'Berbeda dengan `tulis(nama_file, isi)`, fungsi `ekspor(objek, nama_file)` di `enki_interpreter.c` mewajibkan objek/data sebagai argumen pertama dan jalur `.imah` sebagai argumen kedua.',
      en: 'Unlike `tulis(path, content)`, `ekspor(object, filename)` in `enki_interpreter.c` takes the data object FIRST and the `.imah` filename SECOND.',
      ja: '`tulis(パス, 内容)` と異なり、`ekspor(オブジェクト, ファイル名)` は第1引数がデータ本体、第2引数が `.imah` パスです。',
      es: 'A diferencia de `tulis(archivo, texto)`, `ekspor(objeto, archivo)` recibe primero el objeto y segundo la ruta `.imah`.',
      fr: 'Contrairement à `tulis(fichier, contenu)`, `ekspor(objet, fichier)` prend l’objet en premier et le chemin `.imah` en second.',
      de: 'Anders als `tulis(pfad, inhalt)` erwartet `ekspor(objekt, datei)` zuerst das Objekt und dann den `.imah`-Dateinamen.',
      zh: '与 `tulis(文件, 内容)` 不同，`ekspor(对象, 文件名)` 的第一个参数是数据对象，第二个参数才是 `.imah` 路径。',
      ko: '`tulis(경로, 내용)`과 달리 `ekspor(객체, 파일명)`은 객체를 첫 번째, `.imah` 경로를 두 번째 인자로 받습니다.',
      ar: 'بخلاف `tulis(ملف, نص)`، تتطلب `ekspor(كائن, ملف)` الكائن أولًا واسم ملف `.imah` ثانيًا.',
      jv: 'Beda karo `tulis(file, isi)`, `ekspor(objek, file)` nampa objek dhisik banjur jeneng file `.imah`.',
      su: 'Béda jeung `tulis(file, eusi)`, `ekspor(objék, file)` narima objék heula tuluy ngaran berkas `.imah`.',
      hi: '`tulis(फ़ाइल, सामग्री)` के विपरीत `ekspor(ऑब्जेक्ट, फ़ाइल)` में पहला तर्क ऑब्जेक्ट और दूसरा `.imah` नाम होता है।',
    },
    fixedCode: `datang
untuk array.dinamis
takdir.soft data = { "versi": 12, "status": "ok" }
ekspor(data, "keluaran_v12.imah")
takdir.soft baca_ulang = impor("keluaran_v12.imah")
ketik("Versi=" + baca_ulang.versi + " Status=" + baca_ulang.status)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-ekspor-order',
  },
  {
    key: 'v12_dbg_10_takdir_hard_reassign',
    tag: 'TAKDIR-HARD-CONST',
    title: {
      id: 'Perbaikan Kiamat Pelanggaran Konstanta pada takdir.hard',
      en: 'Fixing Constant Violation Kiamat on takdir.hard Reassignment',
      ja: '定数 takdir.hard への再代入による Kiamat エラーの修正',
      es: 'Corrección de Violación de Constante en takdir.hard',
      fr: 'Correction de Violation de Constante sur takdir.hard',
      de: 'Behebung der Konstanten-Verletzung bei takdir.hard',
      zh: '修复对不可变常量 takdir.hard 重新赋值触发的 Kiamat',
      ko: '불변 상수 takdir.hard 재할당 Kiamat 오류 수정',
      ar: 'إصلاح مخالفة الثابت عند إعادة تعيين takdir.hard',
      jv: 'Ndandani Kiamat Konstanta nalika Ngubah takdir.hard',
      su: 'Ngoméan Kiamat Konstanta nalika Ngarobah takdir.hard',
      hi: 'अपरिवर्तनीय takdir.hard को पुनः असाइन करने पर Kiamat का सुधार',
    },
    brokenCode: `datang
takdir.hard penghitung = 0
penghitung = penghitung + 1
ketik(penghitung)
pergi`,
    diagnosis: {
      id: '`takdir.hard` menciptakan konstanta mutlak yang dilarang diubah ulang (`enki_interpreter.c` langsung memicu Kiamat). Gunakan `takdir.soft` untuk variabel yang berubah seperti penghitung, dan simpan `takdir.hard` khusus batas tetap.',
      en: '`takdir.hard` declares an immutable constant; reassigning it triggers an immediate Kiamat. Use `takdir.soft` for mutable counters and reserve `takdir.hard` for fixed thresholds.',
      ja: '`takdir.hard` は再代入不可の定数です。変化するカウンタには `takdir.soft` を使い、固定上限にのみ `takdir.hard` を使います。',
      es: '`takdir.hard` es inmutable y reasignarlo dispara Kiamat. Usa `takdir.soft` para contadores mutables.',
      fr: '`takdir.hard` est strictement immuable. Utilisez `takdir.soft` pour les compteurs et gardez `takdir.hard` pour les constantes.',
      de: '`takdir.hard` ist unveränderlich und löst bei Neuzuweisung Kiamat aus. Nutzen Sie `takdir.soft` für Zähler.',
      zh: '`takdir.hard` 声明不可变常量，重新赋值会直接触发 Kiamat；可变计数器应改用 `takdir.soft`。',
      ko: '`takdir.hard`는 불변 상수이므로 재할당 시 즉시 Kiamat이 발생합니다. 변경 가능한 카운터는 `takdir.soft`를 쓰세요.',
      ar: '`takdir.hard` ثابت غير قابل للتغيير وإعادة تعيينه تسبب Kiamat. استخدم `takdir.soft` للعدادات المتغيرة.',
      jv: '`takdir.hard` iku konstanta tetep sing ora kena diowahi. Gunakake `takdir.soft` kanggo penghitung.',
      su: '`takdir.hard` nyaéta konstanta tetep anu teu meunang dirobah. Paké `takdir.soft` pikeun pangitung.',
      hi: '`takdir.hard` अपरिवर्तनीय स्थिरांक है; बदलने वाले काउंटर के लिए `takdir.soft` उपयोग करें।',
    },
    fixedCode: `datang
takdir.hard batas = 5
takdir.soft penghitung = 0
siklus selama penghitung < batas maka
    penghitung = penghitung + 1
putus
ketik("Selesai=" + penghitung + "/" + batas)
pergi`,
    sourceRef: 'wisatamasalalu.kaca.blog/v12/dbg-takdir-hard',
  },
];

const V12_DBG_STR_MAP: Record<string, Record<Exclude<V11AllLang, 'id'>, string>> = {
  '"IZIN_DIBERIKAN"': {
    en: '"ACCESS_GRANTED"',
    ja: '"アクセス許可"',
    es: '"ACCESO_PERMITIDO"',
    fr: '"ACCES_ACCORDE"',
    de: '"ZUGRIFF_ERLAUBT"',
    zh: '"允许访问"',
    ko: '"접근_허용"',
    ar: '"مسموح_بالوصول"',
    jv: '"IDIN_DIWENEHAKE"',
    su: '"IDIN_DIPASIHKEUN"',
    hi: '"प्रवेश_अनुमत"',
  },
  '"DITOLAK"': {
    en: '"ACCESS_DENIED"',
    ja: '"アクセス拒否"',
    es: '"ACCESO_DENEGADO"',
    fr: '"ACCES_REFUSE"',
    de: '"ZUGRIFF_ABGELEHNT"',
    zh: '"拒绝访问"',
    ko: '"접근_거부"',
    ar: '"مرفوض"',
    jv: '"KATOLAK"',
    su: '"DITAMPIK"',
    hi: '"प्रवेश_अस्वीकृत"',
  },
};

function localizeV12Debug(code: string, lang: V11AllLang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [src, map] of Object.entries(V12_DBG_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V12_DEBUGGING_ENTRIES: DatasetEntry[] = (() => {
  const entries: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V12_DEBUG_ARCHETYPES) {
    for (const lang of V12_ALL_LANGS) {
      const brokenLocalized = localizeV12Debug(arch.brokenCode, lang);
      const fixedLocalized = localizeV12Debug(arch.fixedCode, lang);
      entries.push(
        makeV5Entry({
          id: `static-v12-dbg-${String(seq).padStart(3, '0')}`,
          category: 'debugging',
          lang,
          title: `[${V12_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: `${arch.sourceRef}/${lang}`,
          userPrompt: makeV12DebugPrompt(lang, arch.tag, brokenLocalized),
          intro: arch.diagnosis[lang],
          unulCode: fixedLocalized,
          summary: `V12 12-Bahasa (${lang.toUpperCase()}) · ${arch.key}`,
        })
      );
      seq += 1;
    }
  }
  return entries;
})();
