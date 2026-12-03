import type { DatasetEntry } from '../lib/ai-pipeline';
import type { DatasetPromptLanguage } from '../lib/unul-dataset-library';
import { makeV5Entry } from './deep-static-v5-codegen';

export type V11AllLang = DatasetPromptLanguage;
export type V11NewLang = 'ar' | 'jv' | 'su' | 'hi';

export const V11_ALL_LANGS: V11AllLang[] = [
  'id',
  'en',
  'ja',
  'es',
  'fr',
  'de',
  'zh',
  'ko',
  'ar',
  'jv',
  'su',
  'hi',
];

export const V11_NEW_LANGS: V11NewLang[] = ['ar', 'jv', 'su', 'hi'];

export const V11_BADGE: Record<V11AllLang, string> = {
  id: 'V11 · 12-Bahasa',
  en: 'V11 · 12-Lang',
  ja: 'V11 · 12言語',
  es: 'V11 · 12 Idiomas',
  fr: 'V11 · 12 Langues',
  de: 'V11 · 12 Sprachen',
  zh: 'V11 · 12语种',
  ko: 'V11 · 12개 언어',
  ar: 'V11 · متعدد اللغات',
  jv: 'V11 · Basa Jawa',
  su: 'V11 · Basa Sunda',
  hi: 'V11 · हिन्दी',
};

interface V11CodeGenAllArchetype {
  key: string;
  title: Record<V11AllLang, string>;
  prompt: Record<V11AllLang, string>;
  intro: Record<V11AllLang, string>;
  sourceRef: string;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

interface V11CodeGenNewArchetype {
  key: string;
  title: Record<V11NewLang, string>;
  prompt: Record<V11NewLang, string>;
  intro: Record<V11NewLang, string>;
  sourceRef: string;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

// ============================================================================
// PART A: 8 ALL-12-LANGUAGE CODEGEN ARCHETYPES (8 x 12 = 96 rows)
// ============================================================================
const V11_CODEGEN_ALL_ARCHETYPES: V11CodeGenAllArchetype[] = [
  {
    key: 'v11_cg_all_01_pipe_telemetry_unll',
    title: {
      id: 'Pipeline Telemetri Sensor IoT Modular dengan .unll dan Pipa |>',
      en: 'Modular IoT Sensor Telemetry Pipeline with .unll and |> Pipe',
      ja: '.unll モジュールと |> パイプによる IoT センサー遠隔計測パイプライン',
      es: 'Pipeline Modular de Telemetría IoT con .unll y Operador |>',
      fr: 'Pipeline Modulaire de Télémétrie IoT avec .unll et Opérateur |>',
      de: 'Modulare IoT-Sensor-Telemetrie-Pipeline mit .unll und |>-Pipe',
      zh: '基于 .unll 模块与 |> 管道的物联网传感器遥测流水线',
      ko: '.unll 모듈과 |> 파이프 기반 IoT 센서 텔레메트리 파이프라인',
      ar: 'خط أنابيب قياس استشعار إنترنت الأشياء المعياري باستخدام .unll و |>',
      jv: 'Pipeline Telemetri Sensor IoT Modular nganggo .unll lan Pipa |>',
      su: 'Pipeline Telemetri Sensor IoT Modular maké .unll jeung Pipa |>',
      hi: '.unll मॉड्यूल और |> पाइप के साथ मॉड्यूलर IoT सेंसर टेलीमेट्री पाइपलाइन',
    },
    prompt: {
      id: 'Buatkan program UNUL modular dengan berkas .unll untuk menormalkan pembacaan sensor suhu, mengklasifikasikan status ambang batas, dan mengekspor laporan ke .imah.',
      en: 'Write a modular UNUL program using a .unll helper to normalize temperature sensor readings, classify threshold alerts, and export the summary to .imah.',
      ja: '.unll ヘルパーを使って温度センサー値を正規化し、しきい値アラートを分類して .imah へ出力する UNUL プログラムを書いてください。',
      es: 'Escribe un programa UNUL modular con biblioteca .unll para normalizar lecturas de temperatura, clasificar alertas y exportar el resumen a .imah.',
      fr: 'Écris un programme UNUL modulaire avec un module .unll pour normaliser des relevés de température, classer les alertes et exporter le bilan en .imah.',
      de: 'Schreibe ein modulares UNUL-Programm mit .unll-Bibliothek zur Normalisierung von Temperaturdaten, Schwellenwert-Klassifizierung und .imah-Export.',
      zh: '请编写一个带 .unll 模块的 UNUL 程序，清洗温度传感器读数、按阈值分级告警并导出至 .imah。',
      ko: '.unll 보조 모듈로 온도 센서 데이터를 정규화하고 임계값 경보를 분류한 뒤 .imah로 저장하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب برنامج UNUL معياريًا باستخدام مكتبة .unll لتنقية قراءات مستشعر الحرارة وتصنيف التنبيهات وتصدير التقرير إلى ملف .imah.',
      jv: 'Gawekna program UNUL modular nganggo pustaka .unll kanggo ngresiki data sensor suhu, mbedakake status bebaya, lan nyimpen laporan menyang .imah.',
      su: 'Jieun program UNUL modular maké pustaka .unll pikeun meresihan bacaan sensor suhu, ngaklasifikasikeun status waspada, sarta ékspor laporan ka .imah.',
      hi: '.unll मॉड्यूल का उपयोग करके एक मॉड्यूलर UNUL प्रोग्राम लिखें जो तापमान सेंसर रीडिंग को सामान्य करे, अलर्ट स्तर वर्गीकृत करे और सारांश को .imah में निर्यात करे।',
    },
    intro: {
      id: 'Fungsi klasifikasi diletakkan di `lib/sensor_suhu.unll` agar murni, lalu `main.unul` memproses setiap sampel memakai pipa `|>` dan menyimpan laporan dengan `ekspor(obj, "berkas.imah")`.',
      en: 'Pure classification lives in `lib/sensor_suhu.unll`, while `main.unul` pipes raw strings through `|>` and persists results via `ekspor(obj, "file.imah")`.',
      ja: '純粋な判定ロジックを `lib/sensor_suhu.unll` に分離し、`main.unul` から `|>` パイプと `ekspor(obj, "file.imah")` で安全に記録します。',
      es: 'La clasificación pura se aísla en `lib/sensor_suhu.unll`, y `main.unul` normaliza con `|>` y guarda usando `ekspor(obj, "archivo.imah")`.',
      fr: 'La classification pure réside dans `lib/sensor_suhu.unll` et `main.unul` utilise `|>` puis `ekspor(obj, "fichier.imah")`.',
      de: 'Die reine Klassifizierung liegt in `lib/sensor_suhu.unll`, während `main.unul` `|>` und `ekspor(obj, "datei.imah")` einsetzt.',
      zh: '纯分类逻辑放在 `lib/sensor_suhu.unll`，主程序使用 `|>` 清洗数据并通过 `ekspor(obj, "file.imah")` 持久化。',
      ko: '순수 분류 함수는 `lib/sensor_suhu.unll`에 분리하고 `main.unul`에서 `|>` 파이프와 `ekspor(obj, "file.imah")`로 저장합니다.',
      ar: 'يتم فصل منطق التصنيف النقي داخل `lib/sensor_suhu.unll`، بينما ينظف `main.unul` البيانات عبر `|>` ويحفظها باستخدام `ekspor(obj, "file.imah")`.',
      jv: 'Fungsi klasifikasi murni dipisah ing `lib/sensor_suhu.unll`, banjur `main.unul` ngolah teks nganggo pipa `|>` lan nyimpen nganggo `ekspor(obj, "berkas.imah")`.',
      su: 'Fungsi klasifikasi murni dipisahkeun dina `lib/sensor_suhu.unll`, tuluy `main.unul` ngolah téks maké pipa `|>` jeung nyimpen maké `ekspor(obj, "berkas.imah")`.',
      hi: 'शुद्ध वर्गीकरण लॉजिक `lib/sensor_suhu.unll` में रखा गया है और `main.unul` डेटा को `|>` से साफ़ कर `ekspor(obj, "file.imah")` से सहेजता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-iot-telemetry',
    extraFiles: [
      {
        filename: 'lib/sensor_suhu.unll',
        lang: 'unul',
        content: `^^ lib/sensor_suhu.unll — Klasifikasi ambang suhu murni
ciptakan fungsi status_suhu(nilai) maka
    jika nilai >= 80 maka
        pulang "KRITIS"
    lain jika nilai >= 60 maka
        pulang "WASPADA"
    lain maka
        pulang "AMAN"
    putus
putus`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/sensor_suhu.unll"

takdir.soft sampel = [" 42 ", " 67 ", " 85 "]
takdir.soft kritis = 0
takdir.soft waspada = 0
takdir.soft idx = 1

siklus selama idx <= panjang(sampel) maka
    takdir.soft bersih = sampel[idx] |> ganti_teks(" ", "")
    coba maka
        takdir.soft angka = ke_angka(bersih)
        takdir.soft st = status_suhu(angka)
        jika st == "KRITIS" maka
            kritis = kritis + 1
        lain jika st == "WASPADA" maka
            waspada = waspada + 1
        putus
        ketik("Sensor#" + idx + ": " + angka + "C -> " + st)
    tabu melanggar e maka
        ketik("Lewati data rusak: " + e)
    pasrah
    idx = idx + 1
putus

ekspor({ "kritis": kritis, "waspada": waspada, "total": panjang(sampel) }, "telemetri_suhu.imah")
pergi`,
  },
  {
    key: 'v11_cg_all_02_vault_choe_sealer',
    title: {
      id: 'Brankas .anu + Penyegelan Arsip Terenkripsi .choe',
      en: '.anu Secret Vault + Encrypted .choe Archive Sealer',
      ja: '.anu 秘密金庫と .choe 暗号化アーカイブ封印ツール',
      es: 'Bóveda .anu + Sellador de Archivos Cifrados .choe',
      fr: 'Coffre .anu + Scelleur d’Archives Chiffrées .choe',
      de: '.anu-Tresor + Verschlüsselter .choe-Archiv-Versiegler',
      zh: '.anu 密钥金库与 .choe 加密归档封存器',
      ko: '.anu 비밀 금고 및 .choe 암호화 아카이브 봉인기',
      ar: 'خزينة الأسرار .anu مع أداة تشفير وختم الأرشيف .choe',
      jv: 'Brankas Rahasia .anu lan Penyegel Arsip Enkripsi .choe',
      su: 'Brankas Rahasia .anu jeung Panyégel Arsip Énkripsi .choe',
      hi: '.anu सीक्रेट वॉल्ट और एन्क्रिप्टेड .choe आर्काइव सीलर',
    },
    prompt: {
      id: 'Buat skrip UNUL yang memuat kunci master lewat butuh .anu dan tarik_rahasia(), mengekspor ringkasan audit ke .imah, lalu menyegelnya menjadi berkas .choe di bawah coba/tabu.',
      en: 'Write a UNUL script that reads a master key via butuh .anu and tarik_rahasia(), exports an audit record to .imah, and seals it into .choe inside coba/tabu.',
      ja: 'butuh .anu と tarik_rahasia() でマスター鍵を取得し、監査データを .imah に書き出して coba/tabu 内で .choe 暗号化する UNUL スクリプトを作成してください。',
      es: 'Crea un script UNUL que cargue la clave maestra con butuh .anu y tarik_rahasia(), exporte un registro a .imah y lo selle en .choe bajo coba/tabu.',
      fr: 'Écris un script UNUL chargeant la clé maître via butuh .anu et tarik_rahasia(), exportant un journal vers .imah puis le scellant en .choe sous coba/tabu.',
      de: 'Erstelle ein UNUL-Skript, das per butuh .anu und tarik_rahasia() einen Masterschlüssel liest, ein Audit nach .imah exportiert und per .choe unter coba/tabu versiegelt.',
      zh: '请编写 UNUL 脚本：使用 butuh .anu 与 tarik_rahasia() 读取主密钥，将审计记录导出为 .imah，并在 coba/tabu 保护下封装为 .choe。',
      ko: 'butuh .anu와 tarik_rahasia()로 마스터 키를 불러와 감사 기록을 .imah로 내보내고 coba/tabu 안에서 .choe로 봉인하는 UNUL 스크립트를 작성하세요.',
      ar: 'اكتب نص UNUL يقرأ المفتاح الرئيسي عبر butuh .anu و tarik_rahasia()، ثم يصدر سجل التدقيق إلى .imah ويختمه مشفرًا بصيغة .choe داخل كتلة coba/tabu.',
      jv: 'Gawekna skrip UNUL kanggo njupuk kunci master nganggo butuh .anu lan tarik_rahasia(), ngekspor data audit menyang .imah, banjur nyegel dadi .choe ing jero coba/tabu.',
      su: 'Jieun skrip UNUL pikeun nyokot konci master maké butuh .anu jeung tarik_rahasia(), ngékspor catetan audit ka .imah, tuluy nyégel jadi .choe di jero coba/tabu.',
      hi: 'एक UNUL स्क्रिप्ट लिखें जो butuh .anu और tarik_rahasia() से मास्टर कुंजी पढ़े, ऑडिट रिकॉर्ड को .imah में निर्यात करे और coba/tabu के भीतर .choe में सील करे।',
    },
    intro: {
      id: 'Menjaga imutabilitas kunci dengan `butuh .anu` + `takdir.hard` serta urutan argumen 3-parameter resmi `enkripsi_berkas(sumber, kunci, tujuan)`.',
      en: 'Enforces immutable secrets via `butuh .anu` + `takdir.hard` and uses the official 3-argument `enkripsi_berkas(src, key, dest)` call.',
      ja: '`butuh .anu` と `takdir.hard` で鍵の不変性を守り、公式 3 引数の `enkripsi_berkas(src, key, dest)` で封印します。',
      es: 'Garantiza inmutabilidad con `butuh .anu` + `takdir.hard` y utiliza la firma oficial de 3 argumentos `enkripsi_berkas(origen, clave, destino)`.',
      fr: 'Protège la clé avec `butuh .anu` + `takdir.hard` et utilise la signature officielle `enkripsi_berkas(source, cle, cible)`.',
      de: 'Sichert den Schlüssel mit `butuh .anu` + `takdir.hard` und nutzt die offizielle 3-Argumente-Signatur `enkripsi_berkas(quelle, schluessel, ziel)`.',
      zh: '通过 `butuh .anu` 与 `takdir.hard` 保证密钥不可变，并调用官方三参数 `enkripsi_berkas(源, 密钥, 目标)`。',
      ko: '`butuh .anu`와 `takdir.hard`로 키 불변성을 보장하고 공식 3인자 `enkripsi_berkas(원본, 키, 대상)`를 호출합니다.',
      ar: 'يضمن عدم قابلية تعديل المفتاح عبر `butuh .anu` و `takdir.hard` مع استدعاء `enkripsi_berkas` الرسمي بثلاثة معاملات.',
      jv: 'Njaga kunci tetep aman nganggo `butuh .anu` + `takdir.hard` lan nganggo 3 argumen resmi `enkripsi_berkas(sumber, kunci, tujuan)`.',
      su: 'Ngajaga konci tetep aman maké `butuh .anu` + `takdir.hard` sarta maké 3 argumén resmi `enkripsi_berkas(sumber, konci, tujuan)`.',
      hi: '`butuh .anu` और `takdir.hard` से कुंजी की अपरिवर्तनीयता सुनिश्चित करता है और आधिकारिक 3-आर्गुमेंट `enkripsi_berkas(src, key, dest)` का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-vault-choe',
    unulCode: `datang
butuh .anu

takdir.hard MASTER_KEY = tarik_rahasia("AUDIT_MASTER_KEY")
takdir.soft sidik = hash("BATCH-2026-11|" + MASTER_KEY)

coba maka
    ekspor({ "batch": "2026-11", "sidik": sidik, "status": "TERSEGEL" }, "audit_harian.imah")
    enkripsi_berkas("audit_harian.imah", MASTER_KEY, "audit_harian.choe")
    ketik("[OK] Arsip tersegel: audit_harian.choe | sidik=" + sidik)
tabu melanggar galat maka
    ketik("[TABU] Gagal menyegel arsip: " + galat)
pasrah
pergi`,
  },
  {
    key: 'v11_cg_all_03_ledger_reconciler',
    title: {
      id: 'Rekonsiliasi Buku Kas & Deteksi Selisih Transaksi',
      en: 'Cash Ledger Reconciler & Transaction Drift Detector',
      ja: '現金出納帳の照合と取引差額検出エンジン',
      es: 'Conciliador de Libro Contable y Detector de Desviaciones',
      fr: 'Réconciliateur de Grand Livre et Détecteur d’Écarts',
      de: 'Kassenbuch-Abgleich und Transaktionsabweichungs-Detektor',
      zh: '账本对账与交易差额检测引擎',
      ko: '현금 원장 대사 및 거래 차액 탐지기',
      ar: 'محرك مطابقة دفتر الحسابات واكتشاف فروقات المعاملات',
      jv: 'Rekonsiliasi Buku Kas lan Deteksi Selisih Transaksi',
      su: 'Rékonsiliasi Buku Kas jeung Détéksi Bédana Transaksi',
      hi: 'कैश लेजर रीकंसिलिएटर और ट्रांज़ैक्शन विसंगति डिटेक्टर',
    },
    prompt: {
      id: 'Tulis program UNUL untuk menghitung saldo masuk/keluar dari daftar transaksi berformat "JENIS:NOMINAL", membandingkan dengan saldo bank, lalu melaporkan status cocok atau selisih.',
      en: 'Write a UNUL program that parses "TYPE:AMOUNT" ledger entries, computes net balance, compares against bank statement balance, and prints matched or drift status.',
      ja: '"種別:金額" 形式の取引一覧から純残高を計算し、銀行残高と照合して一致または差額を報告する UNUL コードを書いてください。',
      es: 'Escribe un programa UNUL que analice registros "TIPO:MONTO", calcule el saldo neto, compare con el banco e informe coincidencia o diferencia.',
      fr: 'Écris un programme UNUL qui analyse des entrées "TYPE:MONTANT", calcule le solde net, le compare au relevé bancaire et signale tout écart.',
      de: 'Schreibe ein UNUL-Programm, das "TYP:BETRAG"-Buchungen parst, den Nettosaldo berechnet und Abweichungen zum Bankauszug meldet.',
      zh: '请编写 UNUL 程序解析 "类型:金额" 流水，计算净余额并与银行对账单核对，输出一致或差额报告。',
      ko: '"유형:금액" 형식의 거래 내역을 파싱해 순잔액을 계산하고 은행 잔액과 대조해 일치/차액을 출력하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب برنامج UNUL يحلل قيود "النوع:المبلغ" ويحسب الرصيد الصافي ويقارنه بكشف البنك مع الإبلاغ عن التطابق أو الفارق.',
      jv: 'Tulisen program UNUL kanggo ngetung mlebu/metu dhuwit saka daftar "JENIS:NOMINAL", mbandhingake karo saldo bank, lan nyithak status cocog utawa selisih.',
      su: 'Tulis program UNUL pikeun ngitung kas asup/kaluar tina daptar "JENIS:NOMINAL", ngabandingkeun jeung saldo bank, tuluy nyitak status cocok atawa béda.',
      hi: 'एक UNUL प्रोग्राम लिखें जो "प्रकार:राशि" प्रविष्टियों को पार्स करे, शुद्ध शेष निकाले, बैंक विवरण से तुलना करे और मिलान या अंतर की रिपोर्ट दे।',
    },
    intro: {
      id: 'Memakai `pecah_teks()` (1-indexed), `ke_angka()`, dan percabangan `jika ... lain jika ... lain maka` tanpa kurung bersarang.',
      en: 'Uses 1-indexed `pecah_teks()`, `ke_angka()`, and flat `jika ... lain jika ... lain maka` branches.',
      ja: '1始まりの `pecah_teks()`、`ke_angka()`、フラットな `jika ... lain jika ... lain maka` で安全に照合します。',
      es: 'Emplea `pecah_teks()` con índice 1, `ke_angka()` y ramificación plana `jika ... lain jika ... lain maka`.',
      fr: 'Utilise `pecah_teks()` (indexé à 1), `ke_angka()` et des branches `jika ... lain jika ... lain maka`.',
      de: 'Nutzt 1-basiertes `pecah_teks()`, `ke_angka()` und flache `jika ... lain jika ... lain maka`-Zweige.',
      zh: '采用 1 索引 `pecah_teks()`、`ke_angka()` 与扁平 `jika ... lain jika ... lain maka` 分支。',
      ko: '1-인덱스 `pecah_teks()`, `ke_angka()`, 평탄한 `jika ... lain jika ... lain maka` 분기를 사용합니다.',
      ar: 'يستخدم `pecah_teks()` بالفهرسة 1 مع `ke_angka()` وتفرعات `jika ... lain jika ... lain maka` السليمة.',
      jv: 'Nganggo `pecah_teks()` kanthi indeks 1, `ke_angka()`, lan cabang `jika ... lain jika ... lain maka`.',
      su: 'Maké `pecah_teks()` indéks 1, `ke_angka()`, jeung cabang `jika ... lain jika ... lain maka`.',
      hi: '1-इंडेक्स `pecah_teks()`, `ke_angka()`, और सरल `jika ... lain jika ... lain maka` शाखाओं का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-ledger-reconciler',
    unulCode: `datang
untuk array.dinamis

takdir.soft baris = ["MASUK:750000", "KELUAR:180000", "MASUK:240000", "KELUAR:110000"]
takdir.soft saldo_buku = 0
takdir.soft saldo_bank = 700000
takdir.soft i = 1

siklus selama i <= panjang(baris) maka
    takdir.soft bagian = pecah_teks(baris[i], ":")
    takdir.soft jenis = bagian[1]
    takdir.soft nominal = ke_angka(bagian[2])
    jika jenis == "MASUK" maka
        saldo_buku = saldo_buku + nominal
    lain jika jenis == "KELUAR" maka
        saldo_buku = saldo_buku - nominal
    putus
    i = i + 1
putus

takdir.soft selisih = saldo_buku - saldo_bank
jika selisih == 0 maka
    ketik("[COCOK] Saldo buku & bank identik: " + saldo_buku)
lain maka
    ketik("[SELISIH] Buku=" + saldo_buku + " | Bank=" + saldo_bank + " | Delta=" + selisih)
putus
pergi`,
  },
  {
    key: 'v11_cg_all_04_cocokkan_router',
    title: {
      id: 'Router Perintah CLI dengan cocokkan/kasus dan Penutup Ganda putus',
      en: 'CLI Command Router with cocokkan/kasus and Double putus Closures',
      ja: 'cocokkan/kasus と二重 putus 終端による CLI コマンドルーター',
      es: 'Enrutador CLI con cocokkan/kasus y Doble Cierre putus',
      fr: 'Routeur de Commandes CLI avec cocokkan/kasus et Double putus',
      de: 'CLI-Befehlsrouter mit cocokkan/kasus und doppeltem putus-Abschluss',
      zh: '使用 cocokkan/kasus 与双 putus 闭合的 CLI 命令路由器',
      ko: 'cocokkan/kasus 및 이중 putus 종결 기반 CLI 명령 라우터',
      ar: 'موجّه أوامر CLI باستخدام cocokkan/kasus والإغلاق المزدوج putus',
      jv: 'Router Printah CLI nganggo cocokkan/kasus lan Panutup Ganda putus',
      su: 'Router Paréntah CLI maké cocokkan/kasus jeung Panutup Ganda putus',
      hi: 'cocokkan/kasus और डबल putus क्लोजर के साथ CLI कमांड राउटर',
    },
    prompt: {
      id: 'Buatkan fungsi router perintah CLI di UNUL memakai blok cocokkan/kasus/lain maka yang sah menurut enki_parser.c untuk menangani perintah "status", "sinkron", dan "cadangan".',
      en: 'Write a UNUL CLI command router function using valid enki_parser.c cocokkan/kasus/lain maka syntax for "status", "sinkron", and "cadangan" commands.',
      ja: 'enki_parser.c に準拠した cocokkan/kasus/lain maka 構文で "status"・"sinkron"・"cadangan" を振り分ける CLI ルーター関数を UNUL で作成してください。',
      es: 'Crea una función enrutadora CLI en UNUL usando sintaxis válida cocokkan/kasus/lain maka para los comandos "status", "sinkron" y "cadangan".',
      fr: 'Écris une fonction routeur CLI en UNUL utilisant la syntaxe valide cocokkan/kasus/lain maka pour "status", "sinkron" et "cadangan".',
      de: 'Schreibe eine UNUL-CLI-Routerfunktion mit gültiger cocokkan/kasus/lain maka-Syntax für "status", "sinkron" und "cadangan".',
      zh: '请使用符合 enki_parser.c 规范的 cocokkan/kasus/lain maka 语法编写 UNUL CLI 路由函数，处理 "status"、"sinkron"、"cadangan"。',
      ko: 'enki_parser.c 표준 cocokkan/kasus/lain maka 문법으로 "status", "sinkron", "cadangan" 명령을 분기하는 UNUL 함수를 작성하세요.',
      ar: 'اكتب دالة توجيه أوامر CLI بلغة UNUL باستخدام صيغة cocokkan/kasus/lain maka الصحيحة لمعالجة الأوامر "status" و "sinkron" و "cadangan".',
      jv: 'Gawekna fungsi router printah CLI ing UNUL nganggo cocokkan/kasus/lain maka sing bener miturut enki_parser.c kanggo printah "status", "sinkron", lan "cadangan".',
      su: 'Jieun fungsi router paréntah CLI dina UNUL maké cocokkan/kasus/lain maka anu sah nurutkeun enki_parser.c pikeun paréntah "status", "sinkron", jeung "cadangan".',
      hi: 'enki_parser.c के अनुरूप cocokkan/kasus/lain maka सिंटैक्स से "status", "sinkron", और "cadangan" कमांड संभालने वाला UNUL CLI राउटर फ़ंक्शन लिखें।',
    },
    intro: {
      id: 'Setiap cabang `kasus ... maka` dan `lain maka` di dalam `cocokkan` ditutup `putus` sendiri, lalu blok induk `cocokkan` ditutup satu `putus` lagi.',
      en: 'Every `kasus ... maka` and `lain maka` arm closes with its own `putus`, followed by the outer `putus` for `cocokkan`.',
      ja: '各 `kasus` および `lain maka` 節に `putus` を置き、外側の `cocokkan` も `putus` で閉じます。',
      es: 'Cada rama `kasus` y `lain maka` cierra con su propio `putus`, más el `putus` externo de `cocokkan`.',
      fr: 'Chaque branche `kasus` et `lain maka` possède son propre `putus`, suivi du `putus` externe de `cocokkan`.',
      de: 'Jeder `kasus`- und `lain maka`-Zweig endet mit eigenem `putus`, gefolgt vom äußeren `putus`.',
      zh: '每个 `kasus` 和 `lain maka` 分支都配有独立 `putus`，外层 `cocokkan` 再补一个 `putus`。',
      ko: '각 `kasus`와 `lain maka` 분기마다 `putus`를 닫고 외부 `cocokkan`에도 `putus`를 붙입니다.',
      ar: 'يُغلق كل فرع `kasus` و `lain maka` بكلمة `putus` مستقلة، يتبعها `putus` خارجية لكتلة `cocokkan`.',
      jv: 'Saben cabang `kasus` lan `lain maka` ditutup `putus` dhewe, banjur blok `cocokkan` ditutup `putus` maneh.',
      su: 'Unggal cabang `kasus` jeung `lain maka` ditutup ku `putus` sorangan, tuluy blok `cocokkan` ditutup ku `putus` hiji deui.',
      hi: 'प्रत्येक `kasus` और `lain maka` शाखा का अपना `putus` होता है, और बाहरी `cocokkan` के लिए एक अतिरिक्त `putus` लगता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-cocokkan-router',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi rute_cli(perintah) maka
    takdir.soft hasil = ""
    cocokkan perintah maka
        kasus "status" maka
            hasil = "OK: Enki runtime sehat"
        putus
        kasus "sinkron" maka
            hasil = "SYNC: Antrean .imah terkirim"
        putus
        kasus "cadangan" maka
            hasil = "BACKUP: Segel .choe siap"
        putus
        lain maka
            hasil = "TIDAK_DIKENAL: " + perintah
        putus
    putus
    pulang hasil
putus

takdir.soft daftar = ["status", "sinkron", "cadangan", "bantu"]
takdir.soft i = 1
siklus selama i <= panjang(daftar) maka
    ketik(rute_cli(daftar[i]))
    i = i + 1
putus
pergi`,
  },
  {
    key: 'v11_cg_all_05_http_setor_dlq',
    title: {
      id: 'Pengirim Webhook HTTP setor() dengan Fallback Antrean .imah',
      en: 'HTTP setor() Webhook Dispatcher with .imah Dead-Letter Fallback',
      ja: 'HTTP setor() Webhook 送信と .imah 失敗キュー退避',
      es: 'Despachador Webhook HTTP setor() con Respaldo .imah',
      fr: 'Diffuseur Webhook HTTP setor() avec File de Secours .imah',
      de: 'HTTP-setor()-Webhook-Dispatcher mit .imah-Ausfallwarteschlange',
      zh: '带 .imah 死信队列降级的 HTTP setor() Webhook 分发器',
      ko: '.imah 데드레터 폴백을 갖춘 HTTP setor() 웹훅 디스패처',
      ar: 'مرسل Webhook عبر HTTP setor() مع قائمة احتياطية بصيغة .imah',
      jv: 'Pangirim Webhook HTTP setor() nganggo Cadangan Antrean .imah',
      su: 'Pangirim Webhook HTTP setor() maké Antrean Cadangan .imah',
      hi: '.imah डेड-लेटर फॉलबैक के साथ HTTP setor() वेबहुक डिस्पैचर',
    },
    prompt: {
      id: 'Buat program UNUL yang mengirim payload webhook memakai setor() di dalam coba/tabu, dan jika jaringan gagal langsung menyimpan payload ke berkas dead_letter.imah.',
      en: 'Create a UNUL program that sends a webhook payload via setor() inside coba/tabu and persists failed payloads to dead_letter.imah when offline.',
      ja: 'coba/tabu 内で setor() により Webhook を送信し、オフライン失敗時は dead_letter.imah に退避する UNUL プログラムを作成してください。',
      es: 'Crea un programa UNUL que envíe un webhook con setor() dentro de coba/tabu y guarde en dead_letter.imah si falla la red.',
      fr: 'Écris un programme UNUL envoyant un webhook via setor() dans coba/tabu et sauvegardant l’échec dans dead_letter.imah.',
      de: 'Erstelle ein UNUL-Programm, das per setor() im coba/tabu-Block einen Webhook sendet und Fehler in dead_letter.imah sichert.',
      zh: '请编写 UNUL 程序：在 coba/tabu 内调用 setor() 发送 Webhook，失败时自动落盘到 dead_letter.imah。',
      ko: 'coba/tabu 안에서 setor()로 웹훅을 전송하고 실패 시 dead_letter.imah에 저장하는 UNUL 프로그램을 작성하세요.',
      ar: 'أنشئ برنامج UNUL يرسل بيانات Webhook عبر setor() داخل coba/tabu ويحفظ الرسالة في dead_letter.imah عند انقطاع الشبكة.',
      jv: 'Gawekna program UNUL sing ngirim payload webhook nganggo setor() ing jero coba/tabu, lan yen jaringan pedhot langsung nyimpen menyang dead_letter.imah.',
      su: 'Jieun program UNUL anu ngirim payload webhook maké setor() di jero coba/tabu, tuluy mun jaringan gagal langsung nyimpen ka dead_letter.imah.',
      hi: 'एक UNUL प्रोग्राम बनाएँ जो coba/tabu के अंदर setor() से वेबहुक भेजे और नेटवर्क विफल होने पर पेलोड को dead_letter.imah में सहेज दे।',
    },
    intro: {
      id: 'Menggunakan `setor(url, body)` resmi Enki C (bukan `ubah(url)`), dibungkus `coba maka ... tabu melanggar e maka ... pasrah`.',
      en: 'Uses Enki C’s real `setor(url, body)` builtin wrapped in `coba maka ... tabu melanggar e maka ... pasrah`.',
      ja: 'Enki C 組み込みの `setor(url, body)` を `coba maka ... tabu melanggar e maka ... pasrah` で保護します。',
      es: 'Usa la función oficial `setor(url, body)` protegida por `coba maka ... tabu melanggar e maka ... pasrah`.',
      fr: 'Utilise la primitive officielle `setor(url, body)` encadrée par `coba maka ... tabu melanggar e maka ... pasrah`.',
      de: 'Verwendet die offizielle Builtin-Funktion `setor(url, body)` in einem `coba/tabu/pasrah`-Schutzblock.',
      zh: '采用 Enki C 原生 `setor(url, body)` 并包裹在 `coba maka ... tabu melanggar e maka ... pasrah` 中。',
      ko: 'Enki C 공식 `setor(url, body)` 내장 함수를 `coba maka ... tabu melanggar e maka ... pasrah`로 감쌉니다.',
      ar: 'يستخدم الدالة الأصلية `setor(url, body)` محمية بكتلة `coba maka ... tabu melanggar e maka ... pasrah`.',
      jv: 'Nganggo fungsi asli `setor(url, body)` sing dibungkus `coba maka ... tabu melanggar e maka ... pasrah`.',
      su: 'Maké fungsi asli `setor(url, body)` anu dibungkus ku `coba maka ... tabu melanggar e maka ... pasrah`.',
      hi: 'आधिकारिक `setor(url, body)` बिल्ट-इन को `coba maka ... tabu melanggar e maka ... pasrah` में सुरक्षित करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-http-setor-dlq',
    unulCode: `datang
takdir.hard ENDPOINT = "https://hooks.unul.local/events"
takdir.soft muatan = "event=order_paid&id=INV-904"
takdir.soft terkirim = 0

coba maka
    takdir.soft balasan = setor(ENDPOINT, muatan)
    terkirim = 1
    ketik("[OK] Terkirim: " + balasan)
tabu melanggar e maka
    ekspor({ "endpoint": ENDPOINT, "muatan": muatan, "alasan": e, "waktu": waktu() }, "dead_letter.imah")
    ketik("[DLQ] Tersimpan ke dead_letter.imah karena: " + e)
pasrah

ketik("Status kirim=" + terkirim)
pergi`,
  },
  {
    key: 'v11_cg_all_06_regex_input_guard',
    title: {
      id: 'Validasi Kode Produk & Email Aman dengan Regex POSIX cocok()',
      en: 'Safe Product SKU & Email Validator with POSIX cocok() Regex',
      ja: 'POSIX 正規表現 cocok() による安全な商品コード・メール検証',
      es: 'Validador Seguro de SKU y Correo con Regex POSIX cocok()',
      fr: 'Validateur Sécurisé de SKU et d’Email avec Regex POSIX cocok()',
      de: 'Sicherer SKU- und E-Mail-Validator mit POSIX-Regex cocok()',
      zh: '基于 POSIX cocok() 正则的安全商品编码与邮箱校验器',
      ko: 'POSIX cocok() 정규식 기반 안전한 상품 SKU 및 이메일 검증기',
      ar: 'مدقّق رمز المنتج والبريد الإلكتروني الآمن عبر POSIX cocok()',
      jv: 'Validasi Kode Produk lan Email Aman nganggo Regex POSIX cocok()',
      su: 'Validasi Kodeu Produk jeung Surélék Aman maké Regex POSIX cocok()',
      hi: 'POSIX cocok() रेगेक्स के साथ सुरक्षित उत्पाद SKU और ईमेल वैलिडेटर',
    },
    prompt: {
      id: 'Buat program UNUL yang memvalidasi format kode SKU (mis. "UNL-2026") dan alamat email sederhana memakai cocok() tanpa sintaks {N} yang bentrok dengan sisipan teks.',
      en: 'Write a UNUL validator using cocok() for SKU codes (e.g., "UNL-2026") and simple emails while avoiding {N} curly-brace string interpolation pitfalls.',
      ja: '文字列補間と衝突する {N} を避けつつ、cocok() で SKU コード（例: "UNL-2026"）とメール形式を検証する UNUL プログラムを書いてください。',
      es: 'Escribe un validador UNUL con cocok() para códigos SKU ("UNL-2026") y correos evitando llaves {N} que chocan con la interpolación.',
      fr: 'Écris un validateur UNUL utilisant cocok() pour des SKU ("UNL-2026") et emails sans accolades {N} en conflit avec l’interpolation.',
      de: 'Schreibe einen UNUL-Validator mit cocok() für SKU-Codes ("UNL-2026") und E-Mails ohne {N}-Interpolationskonflikt.',
      zh: '请用 cocok() 编写 UNUL 商品 SKU（如 "UNL-2026"）与邮箱校验程序，并避开与字符串插值冲突的 {N} 花括号。',
      ko: '문자열 보간과 충돌하는 {N} 중괄호를 피하면서 cocok()로 SKU("UNL-2026")와 이메일을 검증하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب مدقق UNUL باستخدام cocok() لرموز المنتجات مثل "UNL-2026" والبريد الإلكتروني مع تجنب أقواس {N} المتعارضة مع الإدراج النصي.',
      jv: 'Gawekna program validasi UNUL nganggo cocok() kanggo kode SKU ("UNL-2026") lan email tanpa kurung kurawal {N} supaya ora tabrakan karo sisipan teks.',
      su: 'Jieun program validasi UNUL maké cocok() pikeun kodeu SKU ("UNL-2026") jeung surélék tanpa kurung kurawal {N} sangkan teu bentrok jeung sisipan téks.',
      hi: 'cocok() का उपयोग करके SKU ("UNL-2026") और ईमेल सत्यापित करने वाला UNUL प्रोग्राम लिखें जो स्ट्रिंग इंटरपोलेशन टकराव से बचने के लिए {N} से बचता है।',
    },
    intro: {
      id: 'Menghindari `BUG-ENKI-24` (interpolasi `{...}` pada literal string) dengan memakai kuantifier POSIX `+` dan karakter kelas eksplisit.',
      en: 'Avoids `BUG-ENKI-24` (`{...}` interpolation corruption) by using POSIX `+` quantifiers and explicit character classes.',
      ja: '文字列内 `{...}` 補間バグ（`BUG-ENKI-24`）を回避するため、POSIX の `+` 量指定子と文字クラスで記述します。',
      es: 'Evita `BUG-ENKI-24` (corrupción de `{...}` en cadenas) empleando cuantificadores POSIX `+` y clases explícitas.',
      fr: 'Évite `BUG-ENKI-24` (corruption `{...}`) grâce aux quantificateurs POSIX `+` et classes de caractères explicites.',
      de: 'Umgeht `BUG-ENKI-24` (`{...}`-Korruption in Strings) durch POSIX-`+`-Quantoren und explizite Zeichenklassen.',
      zh: '通过使用 POSIX `+` 量词与显式字符类规避 `BUG-ENKI-24`（字符串 `{...}` 插值破坏）。',
      ko: '문자열 `{...}` 보간 버그(`BUG-ENKI-24`)를 피하기 위해 POSIX `+` 수량자와 명시적 문자 클래스를 사용합니다.',
      ar: 'يتجنب خطأ `BUG-ENKI-24` (تلف أقواس `{...}` في النصوص) عبر استخدام محددات POSIX `+` وفئات الأحرف الصريحة.',
      jv: 'Ngindhari `BUG-ENKI-24` (rusake `{...}` ing teks) kanthi nganggo kuantifier POSIX `+` lan kelas karakter eksplisit.',
      su: 'Ngahindarkeun `BUG-ENKI-24` (karusakan `{...}` dina téks) ku maké kuantifier POSIX `+` jeung kelas karakter éksplisit.',
      hi: 'स्ट्रिंग में `{...}` इंटरपोलेशन बग (`BUG-ENKI-24`) से बचने के लिए POSIX `+` क्वांटिफायर का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-regex-guard',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi cek_sku(kode) maka
    jika cocok(kode, "^[A-Z]+-[0-9]+$") == 1 maka
        pulang 1
    putus
    pulang 0
putus

ciptakan fungsi cek_email(alamat) maka
    jika cocok(alamat, "^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]+$") == 1 maka
        pulang 1
    putus
    pulang 0
putus

ketik("SKU UNL-2026 valid=" + cek_sku("UNL-2026"))
ketik("SKU salah_1 valid=" + cek_sku("salah_1"))
ketik("Email dev@unul.id valid=" + cek_email("dev@unul.id"))
pergi`,
  },
  {
    key: 'v11_cg_all_07_utas_worker_jeda',
    title: {
      id: 'Pekerja Latar utas dengan Penjadwalan jeda() Aman (Anti-Overflow)',
      en: 'Background utas Worker with Safe Chunked jeda() Scheduling',
      ja: '安全な分割 jeda() スケジューリング付き utas バックグラウンドワーカー',
      es: 'Trabajador en Segundo Plano utas con jeda() Seguro por Lotes',
      fr: 'Travailleur d’Arrière-Plan utas avec Planification jeda() Sûre',
      de: 'Hintergrund-utas-Worker mit sicherer gestückelter jeda()-Steuerung',
      zh: '结合安全分段 jeda() 调度的 utas 后台工作线程',
      ko: '안전한 분할 jeda() 스케줄링을 적용한 utas 백그라운드 워커',
      ar: 'عامل خلفي utas مع جدولة jeda() آمنة ومجزّأة',
      jv: 'Pegawe Latar utas nganggo Jadwal jeda() sing Aman',
      su: 'Pagawé Latar utas maké Jadwal jeda() anu Aman',
      hi: 'सुरक्षित चंक्ड jeda() शेड्यूलिंग के साथ utas बैकग्राउंड वर्कर',
    },
    prompt: {
      id: 'Tulis contoh UNUL yang meluncurkan fungsi pekerja latar menggunakan sintaks resmi `utas nama_fungsi()` dan memakai `jeda(1)` (integer detik) agar aman dari BUG-ENKI-07/18.',
      en: 'Write a UNUL example launching a background worker with official `utas fn_name()` syntax and safe integer-second `jeda(1)` calls avoiding BUG-ENKI-07/18.',
      ja: '公式構文 `utas 関数名()` でバックグラウンドワーカーを起動し、BUG-ENKI-07/18 を避けて整数秒 `jeda(1)` を使う UNUL コードを書いてください。',
      es: 'Escribe un ejemplo UNUL que inicie un hilo con la sintaxis oficial `utas funcion()` y use `jeda(1)` en segundos enteros para evitar BUG-ENKI-07/18.',
      fr: 'Écris un exemple UNUL lançant un thread avec la syntaxe officielle `utas fonction()` et `jeda(1)` en secondes entières pour éviter BUG-ENKI-07/18.',
      de: 'Schreibe ein UNUL-Beispiel, das mit `utas funktion()` einen Worker startet und ganzzahliges `jeda(1)` gegen BUG-ENKI-07/18 verwendet.',
      zh: '请用官方 `utas 函数名()` 语法编写 UNUL 后台线程示例，并使用整数秒 `jeda(1)` 规避 BUG-ENKI-07/18。',
      ko: '공식 `utas 함수명()` 문법으로 백그라운드 워커를 실행하고 BUG-ENKI-07/18을 피하는 정수 초 `jeda(1)` 예제를 작성하세요.',
      ar: 'اكتب مثال UNUL يطلق خيطًا خلفيًا بالصيغة الرسمية `utas fn()` مع استخدام `jeda(1)` بالثواني الصحيحة لتجنب BUG-ENKI-07/18.',
      jv: 'Tulisen conto UNUL sing ngluncurake utas latar nganggo sintaks resmi `utas jeneng_fungsi()` lan `jeda(1)` detik wutuh supaya aman saka BUG-ENKI-07/18.',
      su: 'Tulis conto UNUL anu ngajalankeun utas latar maké sintaks resmi `utas ngaran_fungsi()` jeung `jeda(1)` detik gembleng sangkan aman tina BUG-ENKI-07/18.',
      hi: 'आधिकारिक `utas fn()` सिंटैक्स से बैकग्राउंड वर्कर चलाने और BUG-ENKI-07/18 से बचने के लिए पूर्णांक सेकंड `jeda(1)` का UNUL उदाहरण लिखें।',
    },
    intro: {
      id: 'Di Enki C, `utas` hanya menerima pemanggilan fungsi (`utas pekerja()`), bukan blok `utas maka`, dan `jeda(1)` tidur 1 detik aman tanpa overflow `usleep`.',
      en: 'In Enki C, `utas` takes a function call (`utas worker()`) rather than `utas maka`, and integer `jeda(1)` avoids `usleep` overflow.',
      ja: 'Enki C の `utas` は `utas 関数()` 形式のみ有効で、整数 `jeda(1)` により `usleep` オーバーフローを防ぎます。',
      es: 'En Enki C, `utas` solo acepta llamadas de función (`utas tarea()`), y `jeda(1)` evita el desbordamiento de `usleep`.',
      fr: 'Sous Enki C, `utas` attend un appel de fonction (`utas tache()`), et `jeda(1)` évite tout débordement `usleep`.',
      de: 'In Enki C erwartet `utas` einen Funktionsaufruf (`utas arbeiter()`), und ganzzahliges `jeda(1)` verhindert `usleep`-Überlauf.',
      zh: 'Enki C 中 `utas` 只接受函数调用形式（`utas 函数()`），整数 `jeda(1)` 可避免 `usleep` 溢出。',
      ko: 'Enki C에서 `utas`는 함수 호출(`utas worker()`) 형식만 지원하며 정수 `jeda(1)`로 `usleep` 오버플로를 방지합니다.',
      ar: 'في Enki C تقبل `utas` استدعاء دالة فقط (`utas worker()`)، وتمنع `jeda(1)` الصحيحة فيضان `usleep`.',
      jv: 'Ing Enki C, `utas` mung nampa celukan fungsi (`utas pagawe()`), lan `jeda(1)` aman saka overflow `usleep`.',
      su: 'Dina Enki C, `utas` ngan narima panggero fungsi (`utas pagawé()`), sarta `jeda(1)` aman tina overflow `usleep`.',
      hi: 'Enki C में `utas` केवल फ़ंक्शन कॉल (`utas worker()`) स्वीकार करता है और पूर्णांक `jeda(1)` `usleep` ओवरफ़्लो रोकता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-utas-worker',
    unulCode: `datang
ciptakan fungsi pekerja_detak() maka
    takdir.soft putaran = 1
    siklus selama putaran <= 3 maka
        ketik("[UTAS] Detak jantung #" + putaran)
        jeda(1)
        putaran = putaran + 1
    putus
putus

utas pekerja_detak()
ketik("[UTAMA] Utas pekerja diluncurkan.")
jeda(2)
ketik("[UTAMA] Selesai memantau.")
pergi`,
  },
  {
    key: 'v11_cg_all_08_tui_dashboard_statis',
    title: {
      id: 'Dasbor TUI Ringan & Inspeksi Kunci Objek ku() di Mode Statis Aman',
      en: 'Lightweight TUI Dashboard & Safe Static-Mode ku() Object Key Inspector',
      ja: '軽量 TUI ダッシュボードと安全静的モード ku() キー検査ツール',
      es: 'Panel TUI Ligero e Inspector Seguro de Claves ku() en Modo Estático',
      fr: 'Tableau de Bord TUI Léger et Inspecteur de Clés ku() en Mode Statique',
      de: 'Leichtes TUI-Dashboard und sicherer ku()-Schlüsselinspektor im Statikmodus',
      zh: '轻量级 TUI 仪表盘与安全静态模式 ku() 键名检查器',
      ko: '경량 TUI 대시보드 및 안전한 정적 모드 ku() 키 검사기',
      ar: 'لوحة TUI خفيفة وفاحص مفاتيح ku() الآمن في الوضع الساكن',
      jv: 'Dasbor TUI Entheng lan Inspeksi Kunci ku() ing Mode Statis Aman',
      su: 'Dasbor TUI Hampang jeung Inspéksi Konci ku() dina Modeu Statis Aman',
      hi: 'हल्का TUI डैशबोर्ड और सुरक्षित स्टैटिक-मोड ku() ऑब्जेक्ट कुंजी इंस्पेक्टर',
    },
    prompt: {
      id: 'Buat program UNUL yang menggambar bingkai status TUI dengan layar_bersih() dan layar_kursor(), lalu menginspeksi daftar kunci konfigurasi memakai ku() pada mode `untuk array.statis` agar bebas BUG-ENKI-19.',
      en: 'Write a UNUL program that draws a TUI status header with layar_bersih() and layar_kursor(), then inspects config keys using ku() under `untuk array.statis` to avoid BUG-ENKI-19.',
      ja: 'layar_bersih() と layar_kursor() で TUI ヘッダーを描画し、BUG-ENKI-19 を避けて `untuk array.statis` モードで ku() により設定キー一覧を表示する UNUL コードを書いてください。',
      es: 'Crea un programa UNUL que dibuje un encabezado TUI con layar_bersih() y layar_kursor(), e inspeccione claves con ku() bajo `untuk array.statis` para evitar BUG-ENKI-19.',
      fr: 'Écris un programme UNUL affichant un en-tête TUI avec layar_bersih() et layar_kursor(), puis inspectant les clés via ku() en mode `untuk array.statis` (évitant BUG-ENKI-19).',
      de: 'Schreibe ein UNUL-Programm mit layar_bersih() und layar_kursor() für ein TUI-Banner, das Konfigurationsschlüssel per ku() im Modus `untuk array.statis` sicher ausliest.',
      zh: '请编写 UNUL 程序，使用 layar_bersih() 与 layar_kursor() 绘制 TUI 面板，并在 `untuk array.statis` 模式下安全调用 ku() 检查配置键。',
      ko: 'layar_bersih()와 layar_kursor()로 TUI 헤더를 그리고 BUG-ENKI-19를 피해 `untuk array.statis` 모드에서 ku()로 설정 키를 검사하는 UNUL 코드를 작성하세요.',
      ar: 'اكتب برنامج UNUL يرسم واجهة TUI عبر layar_bersih() و layar_kursor() ويفحص مفاتيح الإعداد باستخدام ku() تحت `untuk array.statis` لتفادي BUG-ENKI-19.',
      jv: 'Gawekna program UNUL sing nggambar header TUI nganggo layar_bersih() lan layar_kursor(), banjur mriksa kunci konfigurasi nganggo ku() ing mode `untuk array.statis` supaya bebas BUG-ENKI-19.',
      su: 'Jieun program UNUL anu ngagambar tampilan TUI maké layar_bersih() jeung layar_kursor(), tuluy mariksa konci konfigurasi maké ku() dina modeu `untuk array.statis` sangkan aman tina BUG-ENKI-19.',
      hi: 'layar_bersih() और layar_kursor() से TUI हेडर बनाने और BUG-ENKI-19 से बचते हुए `untuk array.statis` में ku() से कॉन्फ़िग कुंजियाँ दिखाने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Karena `ku()` mengalokasikan array hasil di Arena Statis (BUG-ENKI-19), menjalankan `ku()` hanya dengan `untuk array.statis` (tanpa `untuk array.dinamis`) mencegah crash `free(): invalid pointer`.',
      en: 'Because `ku()` allocates in the Static Arena (BUG-ENKI-19), running it strictly under `untuk array.statis` (without `untuk array.dinamis`) avoids the invalid-free crash.',
      ja: '`ku()` は静的アリーナに確保する仕様（BUG-ENKI-19）のため、`untuk array.statis` のみを有効にすることでクラッシュを回避します。',
      es: 'Como `ku()` reserva memoria en la arena estática (BUG-ENKI-19), ejecutarlo solo con `untuk array.statis` evita el fallo de liberación inválida.',
      fr: 'Comme `ku()` alloue dans l’arène statique (BUG-ENKI-19), l’utiliser uniquement sous `untuk array.statis` évite tout crash `free()`.',
      de: 'Da `ku()` in der statischen Arena allokiert (BUG-ENKI-19), verhindert reines `untuk array.statis` den `invalid pointer`-Absturz.',
      zh: '由于 `ku()` 在静态内存池分配（BUG-ENKI-19），仅启用 `untuk array.statis` 即可避免非法释放崩溃。',
      ko: '`ku()`는 정적 아레나에 할당되므로(BUG-ENKI-19) `untuk array.statis`만 활성화하면 잘못된 free 크래시를 방지할 수 있습니다.',
      ar: 'لأن `ku()` تحجز في الساحة الساكنة (BUG-ENKI-19)، فإن تشغيلها مع `untuk array.statis` فقط يمنع انهيار تحرير الذاكرة.',
      jv: 'Amarga `ku()` ngalokasi ing Arena Statis (BUG-ENKI-19), nganggo `untuk array.statis` tanpa mode dinamis nyegah crash `free(): invalid pointer`.',
      su: 'Kusabab `ku()` ngalokasikeun dina Arena Statis (BUG-ENKI-19), maké `untuk array.statis` hungkul nyegah crash `free(): invalid pointer`.',
      hi: 'चूँकि `ku()` स्टैटिक एरीना में आवंटन करता है (BUG-ENKI-19), केवल `untuk array.statis` का उपयोग करने से क्रैश से बचा जाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/cg-tui-ku-statis',
    unulCode: `datang
untuk array.statis

takdir.soft cfg = { "host": "127.0.0.1", "port": 8080, "mode": "produksi" }
takdir.soft kunci = ku(cfg)

layar_bersih()
layar_kursor(1, 1)
ketik("=== MONITOR KONFIGURASI ENKI ===")
layar_kursor(2, 1)
ketik("Total parameter aktif: " + panjang(kunci))
ketik("Daftar kunci:")
ketik(kunci)
pergi`,
  },
];

// ============================================================================
// PART B: 16 DEDICATED 4-NEW-LANGUAGE ARCHETYPES (16 x 4 [AR, JV, SU, HI] = 64 rows)
// ============================================================================
const V11_CODEGEN_NEW_ARCHETYPES: V11CodeGenNewArchetype[] = [
  {
    key: 'v11_cg_new_01_greeting_pipe',
    title: {
      ar: 'تنسيق تحية نصية باستخدام أنبوب |> وعكس السلسلة udang()',
      jv: 'Format Salam Teks nganggo Pipa |> lan Walik Teks udang()',
      su: 'Format Salam Téks maké Pipa |> jeung Balik Téks udang()',
      hi: '|> पाइप और udang() स्ट्रिंग रिवर्सल के साथ अभिवादन फ़ॉर्मैटर',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL بسيطًا يحول اسم المستخدم إلى أحرف كبيرة ثم يعكس النص عبر عامل الأنبوب |>.',
      jv: 'Gawekna program UNUL prasaja kanggo ngowahi jeneng dadi aksara gedhe lan malik teks nganggo operator pipa |>.',
      su: 'Jieun program UNUL basajan pikeun ngarobah ngaran jadi aksara gedé tuluy malikkeun téks maké operator pipa |>.',
      hi: 'एक सरल UNUL प्रोग्राम लिखें जो उपयोगकर्ता के नाम को बड़े अक्षरों में बदले और |> पाइप से टेक्स्ट उल्टा करे।',
    },
    intro: {
      ar: 'يوضح البرنامج تدفق البيانات المتسلسل في UNUL عبر `|>` دون متغيرات وسيطة.',
      jv: 'Program iki nuduhake aliran data pipa `|>` ing UNUL tanpa variabel tambahan.',
      su: 'Program ieu nunjukkeun aliran data pipa `|>` dina UNUL tanpa variabel panengah.',
      hi: 'यह प्रोग्राम बिना अतिरिक्त वेरिएबल के UNUL में `|>` पाइपलाइन प्रवाह दिखाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-greeting-pipe',
    unulCode: `datang
takdir.hard SALAM = "UNUL Nusantara"
takdir.soft nama = "enki engine"
ketik("Halo: " + SALAM)
nama |> huruf_besar() |> ketik()
nama |> udang() |> ketik()
pergi`,
  },
  {
    key: 'v11_cg_new_02_radix_converter',
    title: {
      ar: 'محوّل الأعداد إلى الست عشري والثماني والثنائي',
      jv: 'Konversi Wilangan menyang Heksadesimal, Oktal, lan Biner',
      su: 'Konvérsi Bilangan kana Héksadésimal, Oktal, jeung Binér',
      hi: 'संख्याओं का हेक्साडेसिमल, ऑक्टल और बाइनरी कन्वर्टर',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يحوّل العدد الصحيح 255 إلى التمثيل الست عشري والثماني والثنائي باستخدام الدوال المدمجة.',
      jv: 'Tulisen program UNUL kanggo ngowahi angka 255 dadi heksadesimal, oktal, lan biner nganggo fungsi bawaan Enki.',
      su: 'Tulis program UNUL pikeun ngarobah angka 255 kana héksadésimal, oktal, jeung binér maké fungsi bawaan Enki.',
      hi: 'एक UNUL प्रोग्राम लिखें जो पूर्णांक 255 को बिल्ट-इन फ़ंक्शन से हेक्साडेसिमल, ऑक्टल और बाइनरी में बदले।',
    },
    intro: {
      ar: 'يستخدم الدوال الأصلية `ke_hex()`, `ke_oktal()`, و `ke_biner()` المدمجة في Enki C.',
      jv: 'Nganggo fungsi asli `ke_hex()`, `ke_oktal()`, lan `ke_biner()` saka Enki C.',
      su: 'Maké fungsi asli `ke_hex()`, `ke_oktal()`, jeung `ke_biner()` ti Enki C.',
      hi: 'Enki C के अंतर्निहित `ke_hex()`, `ke_oktal()`, और `ke_biner()` फ़ंक्शन का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-radix',
    unulCode: `datang
takdir.hard ANGKA = 255
ketik("DEC: " + ANGKA)
ketik("HEX: " + ke_hex(ANGKA))
ketik("OCT: " + ke_oktal(ANGKA))
ketik("BIN: " + ke_biner(ANGKA))
pergi`,
  },
  {
    key: 'v11_cg_new_03_safe_division_tabu',
    title: {
      ar: 'قسمة آمنة محمية بقانون Tabu ضد القسمة على صفر',
      jv: 'Pembagian Aman nganggo Perisai Hukum Tabu anti Bagi Nol',
      su: 'Babagian Aman maké Taméng Hukum Tabu anti Bagi Nol',
      hi: 'शून्य से विभाजन रोकने के लिए Hukum Tabu सुरक्षित भाग फ़ंक्शन',
    },
    prompt: {
      ar: 'اكتب دالة UNUL آمنة للقسمة تلتقط خطأ القسمة على صفر باستخدام coba/tabu/pasrah وتعيد 0 عند الخطأ.',
      jv: 'Gawekna fungsi pembagian aman ing UNUL sing nyekel error bagi nol nganggo coba/tabu/pasrah lan mbalekake 0.',
      su: 'Jieun fungsi babagian aman dina UNUL anu nangkep galat bagi nol maké coba/tabu/pasrah sarta mulangkeun 0.',
      hi: 'UNUL में एक सुरक्षित विभाजन फ़ंक्शन लिखें जो coba/tabu/pasrah से शून्य-विभाजन त्रुटि पकड़े और 0 लौटाए।',
    },
    intro: {
      ar: 'يمنع انهيار البرنامج (`Hukum Enlil`) عند القسمة على صفر عبر `coba maka ... tabu melanggar e maka ... pasrah`.',
      jv: 'Nyegah Kiamat (`Hukum Enlil`) nalika mbagi nol nganggo blok `coba maka ... tabu melanggar e maka ... pasrah`.',
      su: 'Nyegah Kiamat (`Hukum Enlil`) nalika ngabagi nol maké blok `coba maka ... tabu melanggar e maka ... pasrah`.',
      hi: 'शून्य से भाग देने पर `Hukum Enlil` क्रैश को `coba maka ... tabu melanggar e maka ... pasrah` से रोकता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-safe-div',
    unulCode: `datang
^^ Catatan BUG-ENKI-15: coba/tabu efektif di top-level; di dalam fungsi gunakan guard eksplisit
ciptakan fungsi bagi_aman(a, b) maka
    jika b == 0 maka
        pulang 0
    putus
    pulang a / b
putus

ketik("100 / 4 = " + bagi_aman(100, 4))
ketik("100 / 0 = " + bagi_aman(100, 0))
pergi`,
  },
  {
    key: 'v11_cg_new_04_umkm_discount_unll',
    title: {
      ar: 'حاسبة خصم وضريبة متجر باستخدام وحدة .unll',
      jv: 'Kalkulator Diskon lan Pajak Warung nganggo Modul .unll',
      su: 'Kalkulator Diskon jeung Pajak Toko maké Modul .unll',
      hi: '.unll मॉड्यूल के साथ दुकान छूट और कर कैलकुलेटर',
    },
    prompt: {
      ar: 'أنشئ وحدة .unll لحساب الخصم والضريبة لإجمالي فاتورة، ثم استوردها عبر sowan في main.unul.',
      jv: 'Gawekna modul .unll kanggo ngetung diskon lan pajak blanja, banjur impor nganggo sowan ing main.unul.',
      su: 'Jieun modul .unll pikeun ngitung diskon jeung pajak balanja, tuluy impor maké sowan dina main.unul.',
      hi: 'बिल पर छूट और कर की गणना के लिए एक .unll मॉड्यूल बनाएँ और इसे main.unul में sowan से आयात करें।',
    },
    intro: {
      ar: 'يفصل منطق التسعير في `lib/kasir.unll` ليظل قابلاً لإعادة الاستخدام عبر المشاريع.',
      jv: 'Logika itungan kasir dipisah ing `lib/kasir.unll` supaya gampang dienggo maneh.',
      su: 'Logika itungan kasir dipisahkeun dina `lib/kasir.unll` sangkan gampang dipaké deui.',
      hi: 'पुन: उपयोग के लिए मूल्य निर्धारण लॉजिक को `lib/kasir.unll` में अलग किया गया है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-umkm-kasir',
    extraFiles: [
      {
        filename: 'lib/kasir.unll',
        lang: 'unul',
        content: `^^ lib/kasir.unll — Rumus diskon dan pajak
ciptakan fungsi total_bayar(subtotal, diskon_persen, pajak_persen) maka
    takdir.soft potongan = (subtotal * diskon_persen) / 100
    takdir.soft kena_pajak = subtotal - potongan
    takdir.soft pajak = (kena_pajak * pajak_persen) / 100
    pulang bulatkan(kena_pajak + pajak)
putus`,
      },
    ],
    unulCode: `datang
sowan "lib/kasir.unll"

takdir.soft nota = total_bayar(250000, 10, 11)
ketik("Total akhir bayar: Rp" + nota)
pergi`,
  },
  {
    key: 'v11_cg_new_05_ascii_shift_cipher',
    title: {
      ar: 'تشفير إزاحة ASCII باستخدام ke_ascii() و dari_ascii()',
      jv: 'Sandi Geser ASCII nganggo ke_ascii() lan dari_ascii()',
      su: 'Sandi Gésér ASCII maké ke_ascii() jeung dari_ascii()',
      hi: 'ke_ascii() और dari_ascii() से ASCII शिफ्ट सिफर',
    },
    prompt: {
      ar: 'اكتب دالة UNUL تحوّل كل حرف في كلمة إلى رمز ASCII عبر ke_ascii() وتزيحه بمقدار ثابت ثم تعيده بـ dari_ascii().',
      jv: 'Gawekna fungsi UNUL kanggo ngowahi karakter dadi kode ASCII nganggo ke_ascii(), digeser 3 angka, banjur dibalekake nganggo dari_ascii().',
      su: 'Jieun fungsi UNUL pikeun ngarobah aksara jadi kodeu ASCII maké ke_ascii(), digésér 3 angka, tuluy dibalikkeun maké dari_ascii().',
      hi: 'एक UNUL फ़ंक्शन लिखें जो अक्षरों को ke_ascii() से बदलकर शिफ्ट करे और dari_ascii() से वापस टेक्स्ट बनाए।',
    },
    intro: {
      ar: 'يطبق التشفير الكلاسيكي على مصفوفة أحرف باستعمال `untuk array.dinamis` و `ke_ascii()` و `dari_ascii()`.',
      jv: 'Nganggo `untuk array.dinamis`, `ke_ascii()`, lan `dari_ascii()` kanggo ngolah array karakter siji-siji.',
      su: 'Maké `untuk array.dinamis`, `ke_ascii()`, jeung `dari_ascii()` pikeun ngolah array aksara hiji-hiji.',
      hi: 'अक्षर-दर-अक्षर प्रोसेसिंग के लिए `untuk array.dinamis`, `ke_ascii()`, और `dari_ascii()` का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-ascii-cipher',
    unulCode: `datang
untuk array.dinamis
ciptakan fungsi geser_ascii(daftar, langkah) maka
    takdir.soft keluar = ""
    takdir.soft i = 1
    siklus selama i <= panjang(daftar) maka
        takdir.soft kode = ke_ascii(daftar[i]) + langkah
        keluar = keluar + dari_ascii(kode)
        i = i + 1
    putus
    pulang keluar
putus

takdir.soft huruf = ["E", "N", "K", "I"]
takdir.soft sandi = geser_ascii(huruf, 3)
ketik("Sandi: " + sandi)
pergi`,
  },
  {
    key: 'v11_cg_new_06_hash_salt_login',
    title: {
      ar: 'توثيق كلمة المرور بالتمليح hash() مع قاعدة .imah',
      jv: 'Verifikasi Sandi nganggo hash() + Salt lan Database .imah',
      su: 'Vérifikasi Sandi maké hash() + Salt jeung Database .imah',
      hi: 'hash() + सॉल्ट और .imah डेटाबेस के साथ पासवर्ड सत्यापन',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL ينشئ بصمة كلمة مرور مملّحة باستخدام hash()، يحفظ الحساب في akun.imah، ثم يتحقق من مطابقة تسجيل الدخول.',
      jv: 'Tulisen program UNUL kanggo nggawe hash sandi nganggo salt, nyimpen akun ing akun.imah, lan mriksa login pangguna.',
      su: 'Tulis program UNUL pikeun nyieun hash sandi maké salt, nyimpen akun dina akun.imah, tuluy mariksa login pamaké.',
      hi: 'एक UNUL प्रोग्राम लिखें जो सॉल्ट के साथ पासवर्ड का hash() बनाकर akun.imah में सहेजे और लॉगिन सत्यापित करे।',
    },
    intro: {
      ar: 'يحمي كلمات المرور بالتمليح قبل التصدير عبر `ekspor(obj, "akun.imah")`.',
      jv: 'Nglindhungi sandi nganggo salt sadurunge diekspor menyang `akun.imah`.',
      su: 'Ngajaga sandi maké salt saméméh diékspor kana `akun.imah`.',
      hi: '`akun.imah` में निर्यात से पहले पासवर्ड को सॉल्ट और `hash()` से सुरक्षित करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-hash-login',
    unulCode: `datang
takdir.hard SALT = "unul_v11_salt"
takdir.soft user = "sinta"
takdir.soft sandi_asli = "Rahasia#2026"
takdir.soft sidik_simpan = hash(SALT + ":" + sandi_asli)

ekspor({ "user": user, "hash": sidik_simpan }, "akun_v11.imah")

takdir.soft input_uji = "Rahasia#2026"
takdir.soft sidik_uji = hash(SALT + ":" + input_uji)
jika sidik_uji == sidik_simpan maka
    ketik("[LOGIN OK] Selamat datang " + user)
lain maka
    ketik("[DITOLAK] Sandi tidak cocok")
putus
pergi`,
  },
  {
    key: 'v11_cg_new_07_array_stats_1idx',
    title: {
      ar: 'حساب المتوسط والحد الأقصى والأدنى لمصفوفة بفهرسة 1',
      jv: 'Ngetung Rata-Rata, Nilai Maksimum, lan Minimum Array Indeks-1',
      su: 'Ngitung Rata-Rata, Nilai Maksimum, jeung Minimum Array Indéks-1',
      hi: '1-इंडेक्स सरणी के लिए औसत, अधिकतम और न्यूनतम गणना',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يحسب المجموع والمتوسط وأعلى وأدنى قيمة في مصفوفة أرقام مع الالتزام بالفهرسة التي تبدأ من 1.',
      jv: 'Gawekna program UNUL kanggo ngetung gunggung, rata-rata, nilai paling gedhe lan cilik saka array angka kanthi indeks diwiwiti 1.',
      su: 'Jieun program UNUL pikeun ngitung jumlah, rata-rata, nilai panggedéna jeung pangleutikna tina array angka maké indéks mimiti 1.',
      hi: '1 से शुरू होने वाले इंडेक्स का पालन करते हुए संख्या सरणी का योग, औसत, अधिकतम और न्यूनतम निकालने का UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يوضح قاعدة الفهرسة 1 في UNUL (`data[1]` إلى `panjang(data)`).',
      jv: 'Nerapake aturan indeks-1 UNUL wiwit `data[1]` nganti `panjang(data)`.',
      su: 'Nerapkeun aturan indéks-1 UNUL mimiti `data[1]` nepi ka `panjang(data)`.',
      hi: 'UNUL के 1-आधारित इंडेक्स नियम (`data[1]` से `panjang(data)`) को दर्शाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-array-stats',
    unulCode: `datang
untuk array.dinamis

takdir.soft nilai = [78, 92, 65, 88, 95]
takdir.soft total = 0
takdir.soft maks = nilai[1]
takdir.soft mins = nilai[1]
takdir.soft i = 1

siklus selama i <= panjang(nilai) maka
    takdir.soft v = nilai[i]
    total = total + v
    jika v > maks maka
        maks = v
    putus
    jika v < mins maka
        mins = v
    putus
    i = i + 1
putus

takdir.soft rata = bulatkan(total / panjang(nilai))
ketik("Total=" + total + " | Rata=" + rata + " | Maks=" + maks + " | Min=" + mins)
pergi`,
  },
  {
    key: 'v11_cg_new_08_effort_batch_runner',
    title: {
      ar: 'معالج دفعات تكراري باستخدام حلقة effort N kali',
      jv: 'Pangolah Batch Balen nganggo Loop effort N kali',
      su: 'Pangolah Batch Balikan maké Loop effort N kali',
      hi: 'effort N kali लूप के साथ बैच प्रोसेसर',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يستخدم حلقة effort 5 kali لمعالجة 5 دفعات بيانات وحساب الإجمالي التراكمي.',
      jv: 'Tulisen program UNUL sing nganggo loop effort 5 kali kanggo ngolah 5 batch data lan nyithak total kumulatif.',
      su: 'Tulis program UNUL anu maké loop effort 5 kali pikeun ngolah 5 batch data sarta nyitak total akumulatif.',
      hi: '5 डेटा बैच प्रोसेस करने और संचयी योग प्रिंट करने के लिए effort 5 kali लूप का UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يستخدم بناء التكرار المدمج `effort 5 kali maka ... putus` في UNUL.',
      jv: 'Nganggo struktur balen asli UNUL `effort 5 kali maka ... putus`.',
      su: 'Maké struktur balikan asli UNUL `effort 5 kali maka ... putus`.',
      hi: 'UNUL की मूल `effort 5 kali maka ... putus` पुनरावृत्ति संरचना का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-effort-batch',
    unulCode: `datang
takdir.soft nomor = 0
takdir.soft akumulasi = 0

effort 5 kali maka
    nomor = nomor + 1
    takdir.soft muatan = nomor * 25
    akumulasi = akumulasi + muatan
    ketik("Batch#" + nomor + " diproses (" + muatan + " item)")
putus

ketik("Total item seluruh batch: " + akumulasi)
pergi`,
  },
  {
    key: 'v11_cg_new_09_inventory_reorder',
    title: {
      ar: 'نظام تنبيه إعادة طلب المخزون وتحديث .imah',
      jv: 'Sistem Pènget Stok Gudhang lan Update .imah',
      su: 'Sistem Pépéling Stok Gudang jeung Update .imah',
      hi: 'इन्वेंटरी रीऑर्डर अलर्ट और .imah अपडेट सिस्टम',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يفحص مخزون العناصر بصيغة "اسم:كمية:حد_أدنى" ويصدر تنبيه إعادة شراء للمنتجات المنخفضة ثم يخزن العد في .imah.',
      jv: 'Gawekna program UNUL kanggo mriksa stok barang format "NAMA:STOK:MIN", menehi tandha pesen maneh yen kurang, lan nyimpen ringkesan ing .imah.',
      su: 'Jieun program UNUL pikeun mariksa stok barang format "NGARAN:STOK:MIN", méré tanda pesen deui mun kurang, tuluy nyimpen ringkesan dina .imah.',
      hi: '"नाम:स्टॉक:न्यूनतम" प्रारूप में इन्वेंटरी जाँचने, कम स्टॉक पर रीऑर्डर अलर्ट देने और सारांश को .imah में सहेजने का UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يجمع بين تفكيك النصوص `pecah_teks()` والتخزين الدائم عبر `ekspor(obj, "stok_alert.imah")`.',
      jv: 'Nggabungake `pecah_teks()` lan panyimpenan permanen `ekspor(obj, "stok_alert.imah")`.',
      su: 'Ngagabungkeun `pecah_teks()` jeung panyimpenan permanén `ekspor(obj, "stok_alert.imah")`.',
      hi: '`pecah_teks()` पार्सिंग और `ekspor(obj, "stok_alert.imah")` स्थायी संग्रहण को जोड़ता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-inventory-reorder',
    unulCode: `datang
untuk array.dinamis

takdir.soft gudang = ["Beras:12:20", "Gula:45:15", "Kopi:6:10"]
takdir.soft perlu_pesan = 0
takdir.soft i = 1

siklus selama i <= panjang(gudang) maka
    takdir.soft d = pecah_teks(gudang[i], ":")
    takdir.soft nama = d[1]
    takdir.soft stok = ke_angka(d[2])
    takdir.soft batas = ke_angka(d[3])
    jika stok < batas maka
        perlu_pesan = perlu_pesan + 1
        ketik("[PESAN ULANG] " + nama + " sisa=" + stok + " (min=" + batas + ")")
    lain maka
        ketik("[AMAN] " + nama + " sisa=" + stok)
    putus
    i = i + 1
putus

ekspor({ "total_barang": panjang(gudang), "perlu_pesan": perlu_pesan }, "stok_alert.imah")
pergi`,
  },
  {
    key: 'v11_cg_new_10_token_bucket',
    title: {
      ar: 'محدّد معدل الطلبات (Token Bucket) بالوقت الحقيقي',
      jv: 'Pembatas Laju Request (Token Bucket) nganggo waktu()',
      su: 'Pangwates Laju Request (Token Bucket) maké waktu()',
      hi: 'waktu() आधारित टोकन बकेट रेट लिमिटर',
    },
    prompt: {
      ar: 'اكتب محاكي Token Bucket بلغة UNUL يستهلك رموزًا لكل طلب ويرفض الطلبات الزائدة عن السعة مع تسجيل وقت التنفيذ عبر waktu().',
      jv: 'Tulisen simulator Token Bucket ing UNUL sing ngurangi token saben request lan nolak yen token entek nganggo stempel waktu().',
      su: 'Tulis simulator Token Bucket dina UNUL anu ngurangan token unggal request jeung nolak mun token béak maké cap waktu().',
      hi: 'UNUL में टोकन बकेट रेट लिमिटर लिखें जो प्रत्येक अनुरोध पर टोकन घटाए, खाली होने पर अस्वीकार करे और waktu() से समय दर्ज करे।',
    },
    intro: {
      ar: 'يوضح التحكم بالموارد المحدودة عبر `takdir.soft` ودالة التوقيت `waktu()`.',
      jv: 'Nuduhake kontrol kapasitas request nganggo `takdir.soft` lan `waktu()`.',
      su: 'Nunjukkeun kontrol kapasitas request maké `takdir.soft` jeung `waktu()`.',
      hi: '`takdir.soft` अवस्था और `waktu()` टाइमस्टैम्प से दर नियंत्रण दिखाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-token-bucket',
    unulCode: `datang
takdir.soft token = 3
takdir.soft req = 1

siklus selama req <= 5 maka
    jika token > 0 maka
        token = token - 1
        ketik("[200 OK] Req#" + req + " sisa_token=" + token + " t=" + waktu())
    lain maka
        ketik("[429 LIMIT] Req#" + req + " ditolak t=" + waktu())
    putus
    req = req + 1
putus
pergi`,
  },
  {
    key: 'v11_cg_new_11_log_anomaly',
    title: {
      ar: 'كاشف شذوذ سجلات الخادم وتلخيص الأخطاء',
      jv: 'Detektor Anomali Log Server lan Ringkesan Galat',
      su: 'Détéktor Anomali Log Server jeung Ringkesan Galat',
      hi: 'सर्वर लॉग विसंगति डिटेक्टर और त्रुटि सारांश',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يفحص قائمة سجلات خادم باستخدام cocok() لعد أخطاء ERROR و WARN وتحديد ما إذا كان النظام في حالة طوارئ.',
      jv: 'Gawekna program UNUL sing mriksa daftar log server nganggo cocok() kanggo ngetung ERROR lan WARN sarta nemtokake status darurat.',
      su: 'Jieun program UNUL anu mariksa daptar log server maké cocok() pikeun ngitung ERROR jeung WARN sarta nangtukeun status darurat.',
      hi: 'सर्वर लॉग सूची में cocok() से ERROR और WARN गिनने और आपातकालीन स्थिति तय करने का UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يعتمد على `cocok()` الرسمي لمطابقة الأنماط دون أي دالة غير موجودة.',
      jv: 'Nganggo `cocok()` resmi Enki C kanggo cocogake pola log.',
      su: 'Maké `cocok()` resmi Enki C pikeun nyocogkeun pola log.',
      hi: 'पैटर्न मिलान के लिए Enki C के आधिकारिक `cocok()` फ़ंक्शन का उपयोग करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-log-anomaly',
    unulCode: `datang
untuk array.dinamis

takdir.soft logs = ["INFO boot ok", "WARN disk 82%", "ERROR db timeout", "ERROR auth fail", "INFO retry ok"]
takdir.soft jml_err = 0
takdir.soft jml_warn = 0
takdir.soft i = 1

siklus selama i <= panjang(logs) maka
    takdir.soft baris = logs[i]
    jika cocok(baris, "^ERROR") == 1 maka
        jml_err = jml_err + 1
    lain jika cocok(baris, "^WARN") == 1 maka
        jml_warn = jml_warn + 1
    putus
    i = i + 1
putus

jika jml_err >= 2 maka
    ketik("[SIAGA] Terdeteksi " + jml_err + " ERROR dan " + jml_warn + " WARN")
lain maka
    ketik("[NORMAL] ERROR=" + jml_err + " WARN=" + jml_warn)
putus
pergi`,
  },
  {
    key: 'v11_cg_new_12_kecuali_unless_guard',
    title: {
      ar: 'حارس الصلاحيات باستخدام كتلة kecuali المستقلة (unless)',
      jv: 'Pengawal Akses nganggo Blok Mandiri kecuali (unless)',
      su: 'Pangawal Aksés maké Blok Mandiri kecuali (unless)',
      hi: 'स्वतंत्र kecuali (unless) ब्लॉक के साथ अनुमति गार्ड',
    },
    prompt: {
      ar: 'اكتب مثالاً صحيحًا لاستخدام كتلة `kecuali kondisi maka ... putus` المستقلة في UNUL للتحقق من تفعيل وضع الصيانة قبل تنفيذ العملية.',
      jv: 'Tulisen conto bener panganggone blok mandiri `kecuali kondisi maka ... putus` ing UNUL kanggo mriksa mode perawatan sadurunge mlaku.',
      su: 'Tulis conto bener pamakéan blok mandiri `kecuali kondisi maka ... putus` dina UNUL pikeun mariksa modeu pangropéa saméméh jalan.',
      hi: 'UNUL में स्वतंत्र `kecuali kondisi maka ... putus` (unless) ब्लॉक का सही उपयोग दिखाते हुए मेंटेनेंस मोड गार्ड लिखें।',
    },
    intro: {
      ar: 'في Enki C، `kecuali` هي كتلة مستقلة تعني "ما لم يتحقق الشرط" (unless) وليست `else if` (التي تُكتب `lain jika`).',
      jv: 'Ing Enki C, `kecuali` kuwi blok mandiri tegese "kajaba yen" (unless), dudu `else if` (sing bener `lain jika`).',
      su: 'Dina Enki C, `kecuali` téh blok mandiri hartina "iwal lamun" (unless), lain `else if` (anu bener `lain jika`).',
      hi: 'Enki C में `kecuali` एक स्वतंत्र `unless` ब्लॉक है, `else if` नहीं (जिसके लिए `lain jika` उपयोग होता है)।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-kecuali-unless',
    unulCode: `datang
takdir.soft mode_perawatan = 0
takdir.soft akun_aktif = 1

kecuali mode_perawatan == 1 maka
    ketik("[LAYANAN] Server aktif menerima permintaan.")
putus

jika akun_aktif == 1 maka
    ketik("[AKSES] Pengguna diizinkan masuk.")
lain maka
    ketik("[AKSES] Akun nonaktif.")
putus
pergi`,
  },
  {
    key: 'v11_cg_new_13_os_hostname_probe',
    title: {
      ar: 'فحص بيئة النظام عبر eksekusi() مع حماية coba/tabu',
      jv: 'Priksa Lingkungan Sistem nganggo eksekusi() lan Perisai coba/tabu',
      su: 'Mariksa Lingkungan Sistem maké eksekusi() jeung Taméng coba/tabu',
      hi: 'coba/tabu सुरक्षा के साथ eksekusi() सिस्टम प्रोब',
    },
    prompt: {
      ar: 'اكتب أداة فحص خفيفة في UNUL تنفّذ الأمر `uname -s` عبر eksekusi() داخل coba/tabu وتسجل النتيجة في profil_os.imah.',
      jv: 'Gawekna alat priksa entheng ing UNUL sing nglakokake `uname -s` nganggo eksekusi() ing jero coba/tabu lan nyimpen asile ing profil_os.imah.',
      su: 'Jieun alat pamariksa hampang dina UNUL anu ngajalankeun `uname -s` maké eksekusi() di jero coba/tabu tuluy nyimpen hasilna dina profil_os.imah.',
      hi: 'coba/tabu के भीतर eksekusi() से `uname -s` चलाने और परिणाम को profil_os.imah में सहेजने वाला UNUL सिस्टम प्रोब लिखें।',
    },
    intro: {
      ar: 'يغلّف استدعاء النظام `eksekusi()` بكتلة `coba/tabu/pasrah` لمنع توقف البرنامج في البيئات المقيدة.',
      jv: 'Mbungkus `eksekusi()` nganggo `coba/tabu/pasrah` supaya tetep aman ing lingkungan terbatas.',
      su: 'Mungkus `eksekusi()` maké `coba/tabu/pasrah` sangkan tetep aman dina lingkungan kawates.',
      hi: 'प्रतिबंधित वातावरण में सुरक्षित निष्पादन के लिए `eksekusi()` को `coba/tabu/pasrah` से सुरक्षित करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-os-probe',
    unulCode: `datang
takdir.soft kernel = "TIDAK_DIKETAHUI"

coba maka
    takdir.soft mentah = eksekusi("uname -s")
    kernel = mentah |> ganti_teks(" ", "") |> huruf_besar()
tabu melanggar e maka
    ketik("[TABU] Tidak dapat membaca kernel: " + e)
pasrah

ekspor({ "kernel": kernel, "epoch": waktu() }, "profil_os.imah")
ketik("Kernel terdeteksi: " + kernel)
pergi`,
  },
  {
    key: 'v11_cg_new_14_imah_kv_store',
    title: {
      ar: 'تخزين واسترجاع مفاتيح الإعداد عبر tanam_imah() و tarik_imah()',
      jv: 'Nyimpen lan Njupuk Konfigurasi nganggo tanam_imah() lan tarik_imah()',
      su: 'Nyimpen jeung Nyokot Konfigurasi maké tanam_imah() jeung tarik_imah()',
      hi: 'tanam_imah() और tarik_imah() से कुंजी-मान कॉन्फ़िग स्टोर',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يخزن إعدادات التطبيق عبر tanam_imah() ثم يقرؤها مرة أخرى باستخدام tarik_imah() مع قيمة غير فارغة.',
      jv: 'Tulisen program UNUL kanggo nyimpen setelan aplikasi nganggo tanam_imah() banjur maca maneh nganggo tarik_imah().',
      su: 'Tulis program UNUL pikeun nyimpen setélan aplikasi maké tanam_imah() tuluy maca deui maké tarik_imah().',
      hi: 'tanam_imah() से ऐप सेटिंग्स लिखने और tarik_imah() से वापस पढ़ने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يضمن تخزين قيم غير فارغة لتفادي `BUG-ENKI-21` عند الكتابة على ملف `.imah`.',
      jv: 'Nganggo nilai isi (dudu kosong) supaya aman saka `BUG-ENKI-21` ing berkas `.imah`.',
      su: 'Maké nilai eusi (lain kosong) sangkan aman tina `BUG-ENKI-21` dina berkas `.imah`.',
      hi: '`.imah` फ़ाइल में `BUG-ENKI-21` से बचने के लिए गैर-रिक्त मान सुनिश्चित करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-imah-kv',
    unulCode: `datang
takdir.hard BERKAS = "app_cfg_v11.imah"

tanam_imah(BERKAS, "app.nama", "UNUL Studio")
tanam_imah(BERKAS, "app.versi", "2.6")
tanam_imah(BERKAS, "app.port", 3000)

takdir.soft nama = tarik_imah(BERKAS, "app.nama")
takdir.soft port = tarik_imah(BERKAS, "app.port")
ketik("Aplikasi: " + nama + " berjalan di port " + port)
pergi`,
  },
  {
    key: 'v11_cg_new_15_matrix_row_sum',
    title: {
      ar: 'جمع صفوف جدول درجات الطلاب وحساب التقدير',
      jv: 'Ngetung Jumlah Nilai Siswa lan Nemtokake Peringkat Huruf',
      su: 'Ngitung Jumlah Nilai Murid jeung Nangtukeun Peringkat Aksara',
      hi: 'छात्र अंक तालिका योग और ग्रेड निर्धारण इंजन',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يحلل سجلات درجات الطلاب "اسم,رياضيات,علوم" ويحسب المتوسط ويصنف التقدير A/B/C باستخدام lain jika.',
      jv: 'Gawekna program UNUL sing maca data nilai "JENENG,MAT,IPA", ngetung rata-rata, lan nemtokake biji A/B/C nganggo lain jika.',
      su: 'Jieun program UNUL anu maca data nilai "NGARAN,MAT,IPA", ngitung rata-rata, jeung nangtukeun peunteun A/B/C maké lain jika.',
      hi: '"नाम,गणित,विज्ञान" रिकॉर्ड पार्स करके औसत निकालने और lain jika से A/B/C ग्रेड देने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يطبق التفرع المتدرج `jika ... lain jika ... lain maka` مع تحويل الأرقام بـ `ke_angka()`.',
      jv: 'Nganggo percabangan `jika ... lain jika ... lain maka` lan konversi `ke_angka()`.',
      su: 'Maké percabangan `jika ... lain jika ... lain maka` jeung konvérsi `ke_angka()`.',
      hi: '`jika ... lain jika ... lain maka` और `ke_angka()` का स्वच्छ उपयोग दिखाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-grade-calc',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi huruf_nilai(rata) maka
    jika rata >= 85 maka
        pulang "A"
    lain jika rata >= 70 maka
        pulang "B"
    lain maka
        pulang "C"
    putus
putus

takdir.soft siswa = ["Budi,90,84", "Ayu,76,72", "Dedi,60,64"]
takdir.soft i = 1
siklus selama i <= panjang(siswa) maka
    takdir.soft k = pecah_teks(siswa[i], ",")
    takdir.soft rata = bulatkan((ke_angka(k[2]) + ke_angka(k[3])) / 2)
    ketik(k[1] + " -> rata=" + rata + " predikat=" + huruf_nilai(rata))
    i = i + 1
putus
pergi`,
  },
  {
    key: 'v11_cg_new_16_arena_budget_guard',
    title: {
      ar: 'حاسبة ميزانية ذاكرة الساحة الساكنة 5 ميجابايت في Enki C',
      jv: 'Kalkulator Anggaran Memori Arena Statis 5 MB ing Enki C',
      su: 'Kalkulator Anggaran Mémori Aréna Statis 5 MB dina Enki C',
      hi: 'Enki C 5 MB स्टैटिक एरीना मेमोरी बजट कैलकुलेटर',
    },
    prompt: {
      ar: 'اكتب برنامج UNUL يحسب عدد الكتل بحجم 4 كيلوبايت التي تتسع داخل ساحة Enki الثابتة (5 ميجابايت) ويحذّر عند تجاوز 80%.',
      jv: 'Tulisen program UNUL kanggo ngetung pira blok 4 KB sing muat ing Arena Statis Enki 5 MB lan menehi pènget yen luwih saka 80%.',
      su: 'Tulis program UNUL pikeun ngitung sabaraha blok 4 KB anu muat dina Aréna Statis Enki 5 MB sarta méré pépéling mun leuwih ti 80%.',
      hi: 'Enki के 5 MB स्टैटिक एरीना में कितने 4 KB ब्लॉक समा सकते हैं इसकी गणना करने और 80% पार होने पर चेतावनी देने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      ar: 'يساعد مطوري UNUL على تقدير حدود ساحة الذاكرة الثابتة (`5242880` بايت) قبل تفعيل `untuk array.dinamis`.',
      jv: 'Mbantu developer ngira-ira wates memori Arena Statis (`5242880` byte) sadurunge ngaktifake `untuk array.dinamis`.',
      su: 'Ngabantuan developer ngira-ngira wates mémori Aréna Statis (`5242880` byte) saméméh ngaktipkeun `untuk array.dinamis`.',
      hi: 'डेवलपर्स को `untuk array.dinamis` सक्षम करने से पहले 5 MB (`5242880` बाइट) सीमा का अनुमान लगाने में मदद करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v11/new-arena-budget',
    unulCode: `datang
takdir.hard ARENA_BYTE = 5242880
takdir.hard BLOK_BYTE = 4096

ciptakan fungsi cek_anggaran(terpakai_blok) maka
    takdir.soft maks_blok = bulatkan(ARENA_BYTE / BLOK_BYTE)
    takdir.soft persen = bulatkan((terpakai_blok * 100) / maks_blok)
    jika persen >= 80 maka
        pulang "PERINGATAN (" + persen + "%): Aktifkan untuk array.dinamis"
    putus
    pulang "AMAN (" + persen + "% dari " + maks_blok + " blok 4KB)"
putus

ketik(cek_anggaran(400))
ketik(cek_anggaran(1100))
pergi`,
  },
];

const V11_CG_ALL_STR_MAP: Record<string, Record<Exclude<V11AllLang, 'id'>, string>> = {
  'Lewati data rusak: ': {
    en: 'Skipping malformed reading: ',
    ja: '破損データをスキップ: ',
    es: 'Omitiendo lectura corrupta: ',
    fr: 'Donnee corrompue ignoree: ',
    de: 'Fehlerhaften Messwert uebersprungen: ',
    zh: '跳过损坏数据: ',
    ko: '손상된 데이터 건너뜀: ',
    ar: 'تجاوز قراءة تالفة: ',
    jv: 'Liwati data bubar: ',
    su: 'Liwat data ruksak: ',
    hi: 'खराब डेटा छोड़ा गया: ',
  },
  '[OK] Arsip tersegel: audit_harian.choe | sidik=': {
    en: '[OK] Archive sealed: audit_harian.choe | digest=',
    ja: '[OK] アーカイブ封印完了: audit_harian.choe | 要約=',
    es: '[OK] Archivo sellado: audit_harian.choe | huella=',
    fr: '[OK] Archive scellee: audit_harian.choe | empreinte=',
    de: '[OK] Archiv versiegelt: audit_harian.choe | pruefsumme=',
    zh: '[OK] 归档已密封: audit_harian.choe | 摘要=',
    ko: '[OK] 아카이브 봉인 완료: audit_harian.choe | 다이제스트=',
    ar: '[OK] تم ختم الأرشيف: audit_harian.choe | البصمة=',
    jv: '[OK] Arsip kasegel: audit_harian.choe | sidik=',
    su: '[OK] Arsip kaségel: audit_harian.choe | sidik=',
    hi: '[OK] आर्काइव सील हुआ: audit_harian.choe | डाइजेस्ट=',
  },
  '[TABU] Gagal menyegel arsip: ': {
    en: '[TABU] Failed to seal archive: ',
    ja: '[TABU] アーカイブ封印に失敗: ',
    es: '[TABU] Error al sellar archivo: ',
    fr: '[TABU] Echec du scellement de l archive: ',
    de: '[TABU] Archivversiegelung fehlgeschlagen: ',
    zh: '[TABU] 归档密封失败: ',
    ko: '[TABU] 아카이브 봉인 실패: ',
    ar: '[TABU] تعذر ختم الأرشيف: ',
    jv: '[TABU] Wurung nyegel arsip: ',
    su: '[TABU] Teu hasil nyégel arsip: ',
    hi: '[TABU] आर्काइव सील करने में विफल: ',
  },
  '[OK] Terkirim: ': {
    en: '[OK] Sent: ',
    ja: '[OK] 送信完了: ',
    es: '[OK] Enviado: ',
    fr: '[OK] Envoye: ',
    de: '[OK] Gesendet: ',
    zh: '[OK] 已发送: ',
    ko: '[OK] 전송 완료: ',
    ar: '[OK] تم الإرسال: ',
    jv: '[OK] Kakirim: ',
    su: '[OK] Kakirim: ',
    hi: '[OK] भेजा गया: ',
  },
  '[DLQ] Tersimpan ke dead_letter.imah karena: ': {
    en: '[DLQ] Saved to dead_letter.imah due to: ',
    ja: '[DLQ] 失敗により dead_letter.imah に保存: ',
    es: '[DLQ] Guardado en dead_letter.imah por: ',
    fr: '[DLQ] Enregistre dans dead_letter.imah suite a: ',
    de: '[DLQ] In dead_letter.imah gesichert wegen: ',
    zh: '[DLQ] 已转存至 dead_letter.imah，原因: ',
    ko: '[DLQ] 다음 오류로 dead_letter.imah에 저장: ',
    ar: '[DLQ] تم الحفظ في dead_letter.imah بسبب: ',
    jv: '[DLQ] Kasimpen ing dead_letter.imah jalaran: ',
    su: '[DLQ] Disimpen kana dead_letter.imah sabab: ',
    hi: '[DLQ] इस कारण dead_letter.imah में सहेजा गया: ',
  },
  'Status kirim=': {
    en: 'Send status=',
    ja: '送信状態=',
    es: 'Estado envio=',
    fr: 'Statut envoi=',
    de: 'Sendestatus=',
    zh: '发送状态=',
    ko: '전송 상태=',
    ar: 'حالة الإرسال=',
    jv: 'Status kirim=',
    su: 'Status kirim=',
    hi: 'प्रेषण स्थिति=',
  },
  '=== MONITOR KONFIGURASI ENKI ===': {
    en: '=== ENKI CONFIG MONITOR ===',
    ja: '=== ENKI 設定モニター ===',
    es: '=== MONITOR CONFIG ENKI ===',
    fr: '=== MONITEUR CONFIG ENKI ===',
    de: '=== ENKI KONFIG-MONITOR ===',
    zh: '=== ENKI 配置监控 ===',
    ko: '=== ENKI 설정 모니터 ===',
    ar: '=== مراقب إعدادات ENKI ===',
    jv: '=== MONITOR SETELAN ENKI ===',
    su: '=== MONITOR SETÉLAN ENKI ===',
    hi: '=== ENKI कॉन्फ़िग मॉनिटर ===',
  },
  'Total parameter aktif: ': {
    en: 'Active parameters: ',
    ja: '有効パラメータ数: ',
    es: 'Parametros activos: ',
    fr: 'Parametres actifs: ',
    de: 'Aktive Parameter: ',
    zh: '生效参数数: ',
    ko: '활성 파라미터 수: ',
    ar: 'عدد الإعدادات النشطة: ',
    jv: 'Cacahe parameter urip: ',
    su: 'Jumlah paraméter aktip: ',
    hi: 'सक्रिय पैरामीटर: ',
  },
  'Daftar kunci:': {
    en: 'Key list:',
    ja: 'キー一覧:',
    es: 'Lista de claves:',
    fr: 'Liste des cles:',
    de: 'Schluesselliste:',
    zh: '键名列表:',
    ko: '키 목록:',
    ar: 'قائمة المفاتيح:',
    jv: 'Dhaptar kunci:',
    su: 'Daptar konci:',
    hi: 'कुंजी सूची:',
  },
};

const V11_CG_NEW_STR_MAP: Record<string, Record<V11NewLang, string>> = {
  '[LOGIN OK] Selamat datang ': {
    ar: '[LOGIN OK] أهلاً بك ',
    jv: '[LOGIN OK] Sugeng rawuh ',
    su: '[LOGIN OK] Wilujeng sumping ',
    hi: '[LOGIN OK] स्वागत है ',
  },
  '[DITOLAK] Sandi tidak cocok': {
    ar: '[مرفوض] كلمة المرور غير متطابقة',
    jv: '[KATOLAK] Sandi ora cocog',
    su: '[DITAMPIK] Sandi teu cocog',
    hi: '[अस्वीकृत] पासवर्ड मेल नहीं खाता',
  },
  ' sisa_token=': {
    ar: ' المتبقي=',
    jv: ' turah_token=',
    su: ' sésa_token=',
    hi: ' शेष_टोकन=',
  },
  ' ditolak t=': {
    ar: ' مرفوض t=',
    jv: ' katolak t=',
    su: ' ditampik t=',
    hi: ' अवरुद्ध t=',
  },
  '[LAYANAN] Server aktif menerima permintaan.': {
    ar: '[خدمة] الخادم نشط ويستقبل الطلبات.',
    jv: '[LAYANAN] Server urip nampa panjaluk.',
    su: '[LAYANAN] Server aktip narima paménta.',
    hi: '[सेवा] सर्वर अनुरोध स्वीकार करने के लिए सक्रिय है।',
  },
  '[AKSES] Pengguna diizinkan masuk.': {
    ar: '[وصول] يُسمح للمستخدم بالدخول.',
    jv: '[AKSES] Pangguna oleh mlebu.',
    su: '[AKSÉS] Pamaké diidinan asup.',
    hi: '[प्रवेश] उपयोगकर्ता को अनुमति दी गई।',
  },
  '[AKSES] Akun nonaktif.': {
    ar: '[وصول] الحساب غير نشط.',
    jv: '[AKSES] Akun ora urip.',
    su: '[AKSÉS] Akun teu aktip.',
    hi: '[प्रवेश] खाता निष्क्रिय है।',
  },
  '[TABU] Tidak dapat membaca kernel: ': {
    ar: '[TABU] تعذرت قراءة النواة: ',
    jv: '[TABU] Ora bisa maca kernel: ',
    su: '[TABU] Teu bisa maca kernel: ',
    hi: '[TABU] कर्नेल पढ़ने में असमर्थ: ',
  },
  'Kernel terdeteksi: ': {
    ar: 'النواة المكتشفة: ',
    jv: 'Kernel kapanggih: ',
    su: 'Kernel kapanggih: ',
    hi: 'पहचाना गया कर्नेल: ',
  },
};

function localizeV11CodeGen(code: string, lang: V11AllLang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [src, map] of Object.entries(V11_CG_ALL_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  if (lang === 'ar' || lang === 'jv' || lang === 'su' || lang === 'hi') {
    for (const [src, map] of Object.entries(V11_CG_NEW_STR_MAP)) {
      if (out.includes(src)) {
        out = out.split(src).join(map[lang]);
      }
    }
  }
  return out;
}

export const DEEP_STATIC_V11_CODEGEN_ENTRIES: DatasetEntry[] = (() => {
  const out: DatasetEntry[] = [];
  let seq = 1;

  // Part A: 8 archetypes x 12 languages = 96 rows
  for (const arch of V11_CODEGEN_ALL_ARCHETYPES) {
    for (const lang of V11_ALL_LANGS) {
      const id = `static-v11-cg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'code_gen',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: arch.prompt[lang],
          intro: arch.intro[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV11CodeGen(arch.unulCode, lang),
          summary: `V11 12-language Enki C verified code_gen (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  // Part B: 16 archetypes x 4 new languages (AR, JV, SU, HI) = 64 rows
  for (const arch of V11_CODEGEN_NEW_ARCHETYPES) {
    for (const lang of V11_NEW_LANGS) {
      const id = `static-v11-cg-${String(seq).padStart(3, '0')}-${lang}`;
      seq += 1;
      out.push(
        makeV5Entry({
          id,
          category: 'code_gen',
          lang,
          title: `[${V11_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: arch.sourceRef,
          userPrompt: arch.prompt[lang],
          intro: arch.intro[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV11CodeGen(arch.unulCode, lang),
          summary: `V11 4-new-language Enki C verified code_gen (${lang.toUpperCase()}).`,
        })
      );
    }
  }

  return out;
})();
