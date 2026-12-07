import type { DatasetEntry } from '../lib/ai-pipeline';
import { makeV5Entry } from './deep-static-v5-codegen';
import { V11_ALL_LANGS, type V11AllLang } from './deep-static-v11-codegen';

export const V12_ALL_LANGS: V11AllLang[] = V11_ALL_LANGS;

export const V12_GROUP_A_LANGS: V11AllLang[] = ['id', 'en', 'ja', 'es', 'fr', 'de'];
export const V12_GROUP_B_LANGS: V11AllLang[] = ['zh', 'ko', 'ar', 'jv', 'su', 'hi'];

export const V12_BADGE: Record<V11AllLang, string> = {
  id: 'V12 · 50/Bahasa',
  en: 'V12 · 50/Lang',
  ja: 'V12 · 各言語50件',
  es: 'V12 · 50/Idioma',
  fr: 'V12 · 50/Langue',
  de: 'V12 · 50/Sprache',
  zh: 'V12 · 每语50条',
  ko: 'V12 · 언어별 50건',
  ar: 'V12 · 50 لكل لغة',
  jv: 'V12 · 50/Basa Jawa',
  su: 'V12 · 50/Basa Sunda',
  hi: 'V12 · 50/हिन्दी',
};

interface V12CodeGenArchetype {
  key: string;
  title: Record<V11AllLang, string>;
  prompt: Record<V11AllLang, string>;
  intro: Record<V11AllLang, string>;
  sourceRef: string;
  unulCode: string;
  extraFiles?: Array<{ filename: string; lang: string; content: string }>;
}

// ============================================================================
// 20 ALL-12-LANGUAGE CODEGEN ARCHETYPES (20 x 12 = 240 rows, 20 per language)
// ============================================================================
const V12_CODEGEN_ARCHETYPES: V12CodeGenArchetype[] = [
  {
    key: 'v12_cg_01_ring_buffer_moving_avg',
    title: {
      id: 'Jendela Geser & Rata-Rata Bergerak dengan tambah_array dan bulatkan',
      en: 'Sliding Window Moving Average with Dynamic Arrays & bulatkan',
      ja: '動的配列によるスライディングウィンドウ移動平均計算器',
      es: 'Ventana Deslizante y Media Móvil con Arreglos Dinámicos',
      fr: 'Fenêtre Glissante et Moyenne Mobile en Tableaux Dynamiques',
      de: 'Sliding Window & Gleitender Durchschnitt mit Dynamischen Arrays',
      zh: '基于动态数组的滑动窗口与移动平均计算器',
      ko: '동적 배열 기반 슬라이딩 윈도우 이동 평균 계산기',
      ar: 'نافذة منزلقة ومتوسط متحرك باستخدام المصفوفات الديناميكية',
      jv: 'Jendela Geser lan Rata-Rata Bergerak nganggo Array Dinamis',
      su: 'Jandéla Gésér jeung Rata-Rata Bergerak maké Array Dinamis',
      hi: 'डायनामिक ऐरे के साथ स्लाइडिंग विंडो और मूविंग एवरेज कैलकुलेटर',
    },
    prompt: {
      id: 'Tulis program UNUL yang menampung aliran sensor dengan tambah_array() lalu menghitung rata-rata bergerak 3 sampel terakhir secara 1-indexed dan dibulatkan dengan bulatkan().',
      en: 'Write a UNUL program collecting sensor samples via tambah_array() and computing a 3-sample trailing moving average (1-indexed) rounded via bulatkan().',
      ja: 'tambah_array() でセンサー値を蓄積し、直近3件の移動平均を1始まりインデックスと bulatkan() で計算する UNUL プログラムを書いてください。',
      es: 'Escribe un programa UNUL que acumule lecturas con tambah_array() y calcule la media móvil de las últimas 3 muestras usando bulatkan().',
      fr: 'Écris un programme UNUL accumulant des mesures via tambah_array() puis calculant la moyenne mobile sur les 3 derniers points avec bulatkan().',
      de: 'Schreibe ein UNUL-Programm, das Messwerte per tambah_array() sammelt und den gleitenden 3er-Durchschnitt mit bulatkan() berechnet.',
      zh: '编写 UNUL 程序，用 tambah_array() 收集传感样本，按 1 索引计算最近 3 个点的移动平均并用 bulatkan() 取整。',
      ko: 'tambah_array()로 센서 샘플을 수집하고 최근 3개 항목의 이동 평균을 bulatkan()으로 계산하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب برنامج UNUL يجمع قراءات المستشعر عبر tambah_array() ويحسب المتوسط المتحرك لآخر 3 عينات مقربًا بـ bulatkan().',
      jv: 'Gawekna program UNUL sing ngumpulake sampel sensor nganggo tambah_array() banjur ngitung rata-rata 3 data pungkasan nganggo bulatkan().',
      su: 'Jieun program UNUL anu ngumpulkeun sampel sénsor maké tambah_array() tuluy ngitung rata-rata 3 data panungtung maké bulatkan().',
      hi: 'एक UNUL प्रोग्राम लिखें जो tambah_array() से सैंपल इकट्ठा करे और अंतिम 3 मानों का मूविंग एवरेज bulatkan() से निकाले।',
    },
    intro: {
      id: 'Program memakai `untuk array.dinamis`, `tambah_array()`, dan `siklus selama` untuk menggeser indeks awal jendela 3 sampel secara bersih tanpa fungsi hapus eksternal.',
      en: 'Uses `untuk array.dinamis`, `tambah_array()`, and `siklus selama` to maintain a trailing 3-sample moving window cleanly on Enki C.',
      ja: '`untuk array.dinamis`・`tambah_array()`・`siklus selama` で直近3サンプルの移動平均を安全に算出します。',
      es: 'Usa `untuk array.dinamis`, `tambah_array()` y `siklus selama` para calcular la media móvil de 3 muestras.',
      fr: 'Active `untuk array.dinamis`, `tambah_array()` et `siklus selama` pour calculer la moyenne glissante sur 3 échantillons.',
      de: 'Nutzt `untuk array.dinamis`, `tambah_array()` und `siklus selama` für das 3-Elemente-Fenster.',
      zh: '结合 `untuk array.dinamis`、`tambah_array()` 与 `siklus selama` 实现 3 点滑动窗口移动平均。',
      ko: '`untuk array.dinamis`, `tambah_array()`, `siklus selama`로 최근 3개 샘플의 이동 평균을 계산합니다.',
      ar: 'يفعّل `untuk array.dinamis` و `tambah_array()` و `siklus selama` لحساب المتوسط المتحرك لثلاث عينات.',
      jv: 'Nganggo `untuk array.dinamis`, `tambah_array()`, lan `siklus selama` kanggo ngitung rata-rata jendela 3 data.',
      su: 'Maké `untuk array.dinamis`, `tambah_array()`, jeung `siklus selama` pikeun ngitung rata-rata jandéla 3 data.',
      hi: '`untuk array.dinamis`, `tambah_array()` और `siklus selama` से 3-सैंपल स्लाइडिंग विंडो औसत निकालता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-ring-buffer',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi rata_terakhir(arr, lebar) maka
    takdir.soft n = panjang(arr)
    takdir.soft mulai = n - lebar + 1
    jika mulai < 1 maka
        mulai = 1
    putus
    takdir.soft total = 0
    takdir.soft cacah = 0
    takdir.soft idx = mulai
    siklus selama idx <= n maka
        total = total + arr[idx]
        cacah = cacah + 1
        idx = idx + 1
    putus
    pulang bulatkan(total / cacah)
putus

takdir.soft aliran = [12, 18, 24, 30, 27, 36]
takdir.soft riwayat = []
takdir.soft i = 1

siklus selama i <= panjang(aliran) maka
    tambah_array(riwayat, aliran[i])
    takdir.soft avg = rata_terakhir(riwayat, 3)
    ketik("Step " + i + " total=" + panjang(riwayat) + " avg=" + avg)
    i = i + 1
putus
pergi`,
  },
  {
    key: 'v12_cg_02_tax_invoice_ledger_unll_imah',
    title: {
      id: 'Buku Besar Faktur & Pajak Progresif Modular (.unll + .imah)',
      en: 'Modular Progressive Tax & Invoice Ledger (.unll + .imah)',
      ja: '.unll モジュールと .imah 永続化による累進課税請求台帳',
      es: 'Libro Mayor Modular de Facturas e Impuestos (.unll + .imah)',
      fr: 'Grand Livre Modulaire de Factures et Taxes (.unll + .imah)',
      de: 'Modulares Rechnungs- & Steuerbuch (.unll + .imah)',
      zh: '基于 .unll 模块与 .imah 的阶梯税率发票总账',
      ko: '.unll 모듈과 .imah 기반 누진세 송장 원장 시스템',
      ar: 'دفتر فواتير وضرائب تصاعدية معياري بملفات .unll و .imah',
      jv: 'Buku Besar Faktur lan Pajak Progresif Modular (.unll + .imah)',
      su: 'Buku Besar Faktur jeung Pajak Progrésif Modular (.unll + .imah)',
      hi: '.unll और .imah के साथ मॉड्यूलर प्रगतिशील कर व चालान बहीखाता',
    },
    prompt: {
      id: 'Buat program UNUL modular dengan pustaka lib/faktur_pajak.unll untuk menghitung PPN berjenjang atas 3 faktur, lalu ekspor ringkasannya ke berkas .imah dan baca ulang nilainya.',
      en: 'Build a modular UNUL program with lib/faktur_pajak.unll to calculate tiered tax across 3 invoices, export the summary to .imah, and read it back.',
      ja: 'lib/faktur_pajak.unll で3件の請求書に段階税率を適用し、集計を .imah にエクスポートして再読込する UNUL コードを作成してください。',
      es: 'Crea un programa UNUL modular con lib/faktur_pajak.unll para calcular impuestos por tramos de 3 facturas, exportar a .imah y releer el resultado.',
      fr: 'Crée un programme UNUL modulaire avec lib/faktur_pajak.unll calculant la taxe par tranches sur 3 factures, puis exportant et relisant le fichier .imah.',
      de: 'Erstelle ein modulares UNUL-Programm mit lib/faktur_pajak.unll für gestaffelte Steuern auf 3 Rechnungen samt .imah-Export und Rücklesung.',
      zh: '用 lib/faktur_pajak.unll 编写模块化 UNUL 程序，计算 3 张发票的分级税额，导出为 .imah 后重新导入核验。',
      ko: 'lib/faktur_pajak.unll로 3건의 송장에 구간별 세금을 계산하고 .imah로 내보낸 뒤 다시 읽어 검증하는 UNUL 프로그램을 작성하세요.',
      ar: 'أنشئ برنامج UNUL معياريًا مع lib/faktur_pajak.unll لحساب الضريبة المتدرجة لثلاث فواتير وتصدير الملخص إلى .imah ثم إعادة قراءته.',
      jv: 'Gawekna program UNUL modular nganggo lib/faktur_pajak.unll kanggo ngitung pajak 3 faktur, ekspor menyang .imah, banjur waca maneh.',
      su: 'Jieun program UNUL modular maké lib/faktur_pajak.unll pikeun ngitung pajak 3 faktur, ékspor ka .imah, tuluy baca deui.',
      hi: 'lib/faktur_pajak.unll के साथ 3 चालानों पर स्तरीय कर की गणना करने, .imah में निर्यात करने और वापस पढ़ने वाला UNUL प्रोग्राम बनाएँ।',
    },
    intro: {
      id: 'Logika tarif dipisahkan di `lib/faktur_pajak.unll` dan dipanggil via `sowan`, lalu hasilnya diekspor menggunakan `ekspor(obj, "faktur_v12.imah")` dan diverifikasi lewat `impor()`.',
      en: 'Tax tiers are isolated in `lib/faktur_pajak.unll` loaded via `sowan`, exported with `ekspor(obj, "faktur_v12.imah")`, and verified via `impor()`.',
      ja: '税率計算を `lib/faktur_pajak.unll` に分離し、`sowan` で読み込んだ後に `ekspor()` と `impor()` で往復検証します。',
      es: 'La tarifa vive en `lib/faktur_pajak.unll` cargada con `sowan`, y el resumen se persiste con `ekspor()` y valida con `impor()`.',
      fr: 'Les tranches fiscales résident dans `lib/faktur_pajak.unll` via `sowan`, puis `ekspor()` et `impor()` vérifient la persistance.',
      de: 'Steuersätze liegen in `lib/faktur_pajak.unll` per `sowan`, und `ekspor()`/`impor()` prüfen den Roundtrip.',
      zh: '税率函数分离在 `lib/faktur_pajak.unll` 中通过 `sowan` 加载，使用 `ekspor()` 与 `impor()` 验证持久化。',
      ko: '세율 로직을 `lib/faktur_pajak.unll`에 분리하고 `sowan`으로 불러온 뒤 `ekspor()`와 `impor()`로 검증합니다.',
      ar: 'يُفصل منطق الضرائب في `lib/faktur_pajak.unll` عبر `sowan` ثم يُحفظ بـ `ekspor()` ويُتحقق منه بـ `impor()`.',
      jv: 'Aturan pajak dipisah ing `lib/faktur_pajak.unll` liwat `sowan`, banjur disimpen nganggo `ekspor()` lan dicocogake nganggo `impor()`.',
      su: 'Aturan pajak dipisah dina `lib/faktur_pajak.unll` ngaliwatan `sowan`, tuluy disimpen maké `ekspor()` jeung dipariksa ku `impor()`.',
      hi: 'कर गणना `lib/faktur_pajak.unll` में अलग की गई है जिसे `sowan` से लोड कर `ekspor()` और `impor()` से सत्यापित किया जाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-tax-ledger',
    extraFiles: [
      {
        filename: 'lib/faktur_pajak.unll',
        lang: 'unul',
        content: `^^ lib/faktur_pajak.unll — Tarif pajak berjenjang murni
ciptakan fungsi hitung_ppn(subtotal) maka
    jika subtotal >= 1000000 maka
        pulang bulatkan(subtotal * 0.12)
    lain jika subtotal >= 500000 maka
        pulang bulatkan(subtotal * 0.11)
    lain maka
        pulang bulatkan(subtotal * 0.05)
    putus
putus`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/faktur_pajak.unll"

^^ Workaround BUG-ENKI-25: jaga total numerik < 1.000.000 agar ekspor() tidak menulis notasi ilmiah (%g)
takdir.soft daftar = [120000, 240000, 360000]
takdir.soft grand_total = 0
takdir.soft total_pajak = 0
takdir.soft i = 1

siklus selama i <= panjang(daftar) maka
    takdir.soft sub = daftar[i]
    takdir.soft pajak = hitung_ppn(sub)
    total_pajak = total_pajak + pajak
    grand_total = grand_total + sub + pajak
    i = i + 1
putus

takdir.soft ringkasan = { "jumlah_faktur": panjang(daftar), "total_pajak": total_pajak, "grand_total": grand_total }
ekspor(ringkasan, "faktur_v12.imah")
takdir.soft muat = impor("faktur_v12.imah")
ketik("Faktur=" + muat.jumlah_faktur + " Pajak=" + muat.total_pajak + " Total=" + muat.grand_total)
pergi`,
  },
  {
    key: 'v12_cg_03_state_machine_cocokkan_kecuali',
    title: {
      id: 'Mesin Status Transaksi Menggunakan cocokkan dan Guard kecuali',
      en: 'Transaction State Machine with cocokkan and kecuali Guard',
      ja: 'cocokkan と kecuali ガードによるトランザクション状態機械',
      es: 'Máquina de Estados Transaccional con cocokkan y kecuali',
      fr: 'Machine à États Transactionnelle avec cocokkan et kecuali',
      de: 'Transaktions-Zustandsautomat mit cocokkan und kecuali',
      zh: '使用 cocokkan 与 kecuali 守卫的交易状态机',
      ko: 'cocokkan과 kecuali 가드 기반 트랜잭션 상태 머신',
      ar: 'آلة حالات للمعاملات باستخدام cocokkan وحارس kecuali',
      jv: 'Mesin Status Transaksi nganggo cocokkan lan Guard kecuali',
      su: 'Mesin Status Transaksi maké cocokkan jeung Guard kecuali',
      hi: 'cocokkan और kecuali गार्ड के साथ लेन-देन स्टेट मशीन',
    },
    prompt: {
      id: 'Implementasikan mesin status pesanan (BARU -> DIBAYAR -> DIKIRIM -> SELESAI) di UNUL memakai blok cocokkan berpenutup putus ganda serta blok kecuali mandiri untuk menolak nilai tidak sah.',
      en: 'Implement an order state machine (BARU -> DIBAYAR -> DIKIRIM -> SELESAI) in UNUL using cocokkan with proper double putus and a standalone kecuali guard.',
      ja: 'cocokkan（各分岐と外側の putus）および独立した kecuali ガードを使って注文状態遷移（BARU→DIBAYAR→DIKIRIM→SELESAI）を UNUL で実装してください。',
      es: 'Implementa una máquina de estados de pedidos en UNUL usando cocokkan con doble putus y un bloque kecuali independiente para rechazar entradas inválidas.',
      fr: 'Implémente une machine à états de commande en UNUL avec cocokkan (double putus) et un bloc kecuali autonome pour rejeter les entrées invalides.',
      de: 'Implementiere einen Bestell-Zustandsautomaten in UNUL mit cocokkan (doppeltes putus) und eigenständigem kecuali-Block.',
      zh: '用 UNUL 的 cocokkan（分支与外层双 putus）及独立 kecuali 守卫块实现订单状态机。',
      ko: 'UNUL의 cocokkan(내부/외부 putus)과 독립 kecuali 가드로 주문 상태 머신을 구현하세요.',
      ar: 'نفّذ آلة حالات للطلبات في UNUL باستخدام cocokkan (مع إغلاق putus مزدوج) وكتلة kecuali المستقلة للتحقق.',
      jv: 'Gawekna mesin status pesenan nganggo cocokkan (putus rangkep) lan blok kecuali mandiri ing UNUL.',
      su: 'Jieun mesin status pesenan maké cocokkan (putus ganda) jeung blok kecuali mandiri dina UNUL.',
      hi: 'UNUL में दोहरे putus वाले cocokkan और स्वतंत्र kecuali गार्ड से ऑर्डर स्टेट मशीन बनाएँ।',
    },
    intro: {
      id: 'Setiap `kasus` dan `lain maka` di dalam `cocokkan` ditutup `putus` sendiri, ditambah `putus` luar, sementara `kecuali` bertindak sebagai blok `unless` mandiri.',
      en: 'Every `kasus` and `lain maka` inside `cocokkan` closes with its own `putus` plus an outer `putus`, while `kecuali` acts as a standalone `unless` guard.',
      ja: '`cocokkan` 内の各 `kasus` と `lain maka` に `putus` を付け、独立ブロック `kecuali` で不正な金額を弾きます。',
      es: 'Cada `kasus` y `lain maka` cierra con `putus` más el cierre externo, mientras `kecuali` actúa como guardia `unless`.',
      fr: 'Chaque `kasus` et `lain maka` se clôt par `putus` avant le `putus` externe, et `kecuali` sert de garde `unless`.',
      de: 'Jedes `kasus` und `lain maka` endet mit `putus` plus äußerem `putus`, während `kecuali` als `unless`-Wächter dient.',
      zh: '`cocokkan` 内每个分支和外层都配齐 `putus`，`kecuali` 作为独立 `unless` 守卫拦截非法状态。',
      ko: '`cocokkan`의 각 분기와 외부를 `putus`로 닫고, `kecuali`를 독립 `unless` 가드로 사용합니다.',
      ar: 'يُغلق كل فرع في `cocokkan` بـ `putus` خاص وإغلاق خارجي، وتعمل `kecuali` كحارس `unless` مستقل.',
      jv: 'Saben `kasus` lan `lain maka` ing `cocokkan` ditutup `putus` dhewe ditambah `putus` njaba, lan `kecuali` dadi penjaga `unless`.',
      su: 'Unggal `kasus` jeung `lain maka` dina `cocokkan` ditutup `putus` masing-masing ditambah `putus` luar, ari `kecuali` jadi guard `unless`.',
      hi: '`cocokkan` के हर `kasus` और `lain maka` में अपना `putus` है और `kecuali` स्वतंत्र `unless` गार्ड के रूप में काम करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-state-machine',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi transisi_status(status_kini, nominal) maka
    kecuali nominal > 0 maka
        pulang "DITOLAK"
    putus
    takdir.soft berikut = "TIDAK_SAH"
    cocokkan status_kini maka
        kasus "BARU" maka
            berikut = "DIBAYAR"
        putus
        kasus "DIBAYAR" maka
            berikut = "DIKIRIM"
        putus
        kasus "DIKIRIM" maka
            berikut = "SELESAI"
        putus
        lain maka
            berikut = "ARSIP"
        putus
    putus
    pulang berikut
putus

takdir.soft st = "BARU"
st = transisi_status(st, 50000)
ketik("Tahap 1: " + st)
st = transisi_status(st, 50000)
ketik("Tahap 2: " + st)
st = transisi_status(st, 50000)
ketik("Tahap 3: " + st)
ketik("Uji Nol: " + transisi_status("BARU", 0))
pergi`,
  },
  {
    key: 'v12_cg_04_portal_utas_worker_pool',
    title: {
      id: 'Pipeline Produsen-Konsumen Paralel dengan buka_portal dan utas',
      en: 'Parallel Producer-Consumer Pipeline with buka_portal and utas',
      ja: 'buka_portal と utas による並列プロデューサー・コンシューマー基盤',
      es: 'Pipeline Paralelo Productor-Consumidor con buka_portal y utas',
      fr: 'Pipeline Parallèle Producteur-Consommateur avec buka_portal et utas',
      de: 'Parallele Producer-Consumer-Pipeline mit buka_portal und utas',
      zh: '使用 buka_portal 与 utas 构建并行生产者-消费者通道',
      ko: 'buka_portal과 utas 기반 병렬 생산자-소비자 파이프라인',
      ar: 'خط إنتاج واستهلاك متوازٍ عبر buka_portal و utas',
      jv: 'Pipeline Produsen-Konsumen Paralel nganggo buka_portal lan utas',
      su: 'Pipeline Produsén-Konsumén Paralél maké buka_portal jeung utas',
      hi: 'buka_portal और utas के साथ समानांतर प्रोड्यूसर-कंज्यूमर पाइपलाइन',
    },
    prompt: {
      id: 'Buat program UNUL konkuren yang menjalankan 2 fungsi worker lewat utas untuk mengirim hasil kalkulasi ke saluran buka_portal(8), lalu kumpulkan hasilnya memakai tangkap() dengan aman dari BUG-ENKI-20.',
      en: 'Write a concurrent UNUL program spawning 2 workers via utas that push computed jobs into buka_portal(8) and gather results via tangkap(), safely avoiding BUG-ENKI-20.',
      ja: 'BUG-ENKI-20 を回避しつつ、2つの utas ワーカーから buka_portal(8) へ計算結果を lempar し tangkap() で集計する UNUL プログラムを書いてください。',
      es: 'Escribe un programa concurrente UNUL que lance 2 workers con utas enviando resultados a buka_portal(8) y recogiéndolos con tangkap(), evitando BUG-ENKI-20.',
      fr: 'Écris un programme UNUL concurrent lançant 2 workers via utas vers buka_portal(8) et collectant via tangkap() en évitant BUG-ENKI-20.',
      de: 'Schreibe ein nebenläufiges UNUL-Programm mit 2 utas-Workern, buka_portal(8) und tangkap() unter Vermeidung von BUG-ENKI-20.',
      zh: '编写并发 UNUL 程序，通过 utas 启动两个工作线程向 buka_portal(8) 推送结果并用 tangkap() 汇总，规避 BUG-ENKI-20。',
      ko: 'BUG-ENKI-20을 회피하면서 utas 워커 2개가 buka_portal(8)에 결과를 lempar하고 tangkap()으로 수집하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب برنامج UNUL متزامنًا يشغّل عاملَين عبر utas لإرسال النتائج إلى buka_portal(8) وجمعها عبر tangkap() مع تفادي BUG-ENKI-20.',
      jv: 'Gawekna program UNUL konkuren sing nglakokake 2 worker utas menyang buka_portal(8) banjur ditampa nganggo tangkap(), aman saka BUG-ENKI-20.',
      su: 'Jieun program UNUL konkurén anu ngajalankeun 2 worker utas kana buka_portal(8) tuluy dikumpulkeun ku tangkap(), aman tina BUG-ENKI-20.',
      hi: 'BUG-ENKI-20 से बचते हुए 2 utas वर्कर से buka_portal(8) में परिणाम भेजने और tangkap() से एकत्र करने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Pragma `untuk array.dinamis` diletakkan tepat di bawah `datang` agar mutex/condvar `buka_portal()` selalu ter-align di heap (mitigasi `BUG-ENKI-20`), dan portal tidak di-alias (mitigasi `BUG-ENKI-13`).',
      en: 'Declares `untuk array.dinamis` directly under `datang` so `buka_portal()` mutexes stay heap-aligned (`BUG-ENKI-20`), and avoids portal aliasing (`BUG-ENKI-13`).',
      ja: '`datang` 直下に `untuk array.dinamis` を置いて `BUG-ENKI-20` を防ぎ、ポータル変数を別名コピーせずに `BUG-ENKI-13` も回避します。',
      es: 'Activa `untuk array.dinamis` bajo `datang` para alinear el mutex (`BUG-ENKI-20`) y evita alias del portal (`BUG-ENKI-13`).',
      fr: 'Place `untuk array.dinamis` sous `datang` pour l’alignement mutex (`BUG-ENKI-20`) sans aliasser le portail (`BUG-ENKI-13`).',
      de: 'Aktiviert `untuk array.dinamis` für korrekt ausgerichtete Mutexe (`BUG-ENKI-20`) und vermeidet Portal-Aliasing (`BUG-ENKI-13`).',
      zh: '在 `datang` 下启用 `untuk array.dinamis` 确保互斥锁对齐（规避 `BUG-ENKI-20`），且不对通道变量做别名赋值。',
      ko: '`datang` 바로 아래 `untuk array.dinamis`를 선언해 `BUG-ENKI-20`을 방지하고 포털 별칭 복사를 피합니다.',
      ar: 'يضع `untuk array.dinamis` أسفل `datang` لمحاذاة الأقفال (`BUG-ENKI-20`) ويتجنب نسخ مرجع البوابة (`BUG-ENKI-13`).',
      jv: 'Nganggo `untuk array.dinamis` ing ngisor `datang` supaya mutex ter-align (`BUG-ENKI-20`) lan ora nggawe alias portal.',
      su: 'Ngalarapkeun `untuk array.dinamis` handapeun `datang` sangkan mutex align (`BUG-ENKI-20`) sarta henteu nyieun alias portal.',
      hi: '`datang` के नीचे `untuk array.dinamis` रखकर `BUG-ENKI-20` और पोर्टल अलियासिंग (`BUG-ENKI-13`) दोनों से बचा जाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-portal-utas',
    unulCode: `datang
untuk array.dinamis

takdir.soft saluran = buka_portal(8)

ciptakan fungsi pekerja_alfa() maka
    lempar(saluran, 120)
    lempar(saluran, 80)
putus

ciptakan fungsi pekerja_beta() maka
    lempar(saluran, 300)
    lempar(saluran, 50)
putus

utas pekerja_alfa()
utas pekerja_beta()

takdir.soft total = 0
takdir.soft diterima = 0
siklus selama diterima < 4 maka
    takdir.soft nilai = tangkap(saluran)
    total = total + nilai
    diterima = diterima + 1
putus

ketik("Total dari 2 utas: " + total)
pergi`,
  },
  {
    key: 'v12_cg_05_tabu_tebus_pasrah_parser',
    title: {
      id: 'Parser Batch Tahan Gagal dengan Hukum Tabu (coba/tabu/tebus/pasrah)',
      en: 'Fault-Tolerant Batch Parser with coba / tabu / tebus / pasrah',
      ja: 'Hukum Tabu（coba/tabu/tebus/pasrah）による耐障害バッチパーサー',
      es: 'Analizador por Lotes Tolerante a Fallos con coba/tabu/tebus/pasrah',
      fr: 'Parseur par Lots Résilient avec coba/tabu/tebus/pasrah',
      de: 'Fehlertoleranter Batch-Parser mit coba/tabu/tebus/pasrah',
      zh: '使用 coba/tabu/tebus/pasrah 的容错批处理解析器',
      ko: 'coba/tabu/tebus/pasrah 기반 장애 허용 배치 파서',
      ar: 'محلل دفعات مقاوم للأخطاء باستخدام coba و tabu و tebus و pasrah',
      jv: 'Parser Batch Tahan Error nganggo coba/tabu/tebus/pasrah',
      su: 'Parser Batch Tahan Kasalahan maké coba/tabu/tebus/pasrah',
      hi: 'coba/tabu/tebus/pasrah के साथ त्रुटि-सहिष्णु बैच पार्सर',
    },
    prompt: {
      id: 'Tulis program UNUL yang memproses array string campuran angka dan teks korup memakai coba maka ... tabu melanggar e maka ... tebus ... pasrah sehingga proses tetap tuntas dan mencatat jumlah sukses serta gagal.',
      en: 'Write a UNUL program parsing a mixed array of numeric strings and invalid tokens using coba maka ... tabu melanggar e maka ... tebus ... pasrah, reporting success and error counts.',
      ja: '数値と不正文字列が混在した配列を coba maka ... tabu melanggar e maka ... tebus ... pasrah で安全に処理し、成功数と失敗数を集計する UNUL コードを書いてください。',
      es: 'Escribe un programa UNUL que procese un arreglo mixto con coba maka ... tabu melanggar e maka ... tebus ... pasrah, contando éxitos y fallos.',
      fr: 'Écris un programme UNUL traitant un tableau mixte avec coba maka ... tabu melanggar e maka ... tebus ... pasrah et comptant succès et erreurs.',
      de: 'Schreibe ein UNUL-Programm, das gemischte Einträge per coba maka ... tabu melanggar e maka ... tebus ... pasrah verarbeitet und Erfolge/Fehler zählt.',
      zh: '编写 UNUL 程序，使用 coba maka ... tabu melanggar e maka ... tebus ... pasrah 安全解析混合数组并统计成功与失败数。',
      ko: '혼합 문자열 배열을 coba maka ... tabu melanggar e maka ... tebus ... pasrah로 안전하게 파싱하고 성공/실패 횟수를 출력하는 UNUL 코드를 작성하세요.',
      ar: 'اكتب برنامج UNUL يعالج مصفوفة نصوص مختلطة باستخدام coba و tabu melanggar و tebus و pasrah مع إحصاء النجاح والأخطاء.',
      jv: 'Tulis program UNUL kanggo ngolah array angka lan teks rusak nganggo coba maka ... tabu melanggar e maka ... tebus ... pasrah.',
      su: 'Tulis program UNUL pikeun ngolah array campuran angka jeung téks ruksak maké coba maka ... tabu melanggar e maka ... tebus ... pasrah.',
      hi: 'coba maka ... tabu melanggar e maka ... tebus ... pasrah से मिश्रित ऐरे को सुरक्षित पार्स करने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Blok `tebus` dieksekusi baik saat `coba` berhasil maupun ketika `tabu melanggar e` menangkap Kiamat, dan seluruh struktur ditutup dengan kata kunci `pasrah`.',
      en: 'The `tebus` (finally) block runs regardless of whether `coba` succeeds or `tabu melanggar e` intercepts an error, closing cleanly with `pasrah`.',
      ja: '`tebus` ブロックは成功・失敗問わず実行され、`pasrah` で例外処理ブロック全体を閉じます。',
      es: 'El bloque `tebus` se ejecuta siempre tras `coba` o `tabu melanggar e`, cerrando todo con `pasrah`.',
      fr: 'Le bloc `tebus` s’exécute toujours après `coba` ou `tabu melanggar e`, et `pasrah` ferme le tout.',
      de: 'Der `tebus`-Block läuft stets nach `coba` oder `tabu melanggar e` und wird mit `pasrah` abgeschlossen.',
      zh: '`tebus` 块无论是否触发 `tabu melanggar e` 都会执行，并以 `pasrah` 完整收尾。',
      ko: '`tebus` 블록은 성공/예외 여부와 무관하게 실행되며 `pasrah`로 블록을 닫습니다.',
      ar: 'تعمل كتلة `tebus` في حالتي النجاح والخطأ بعد `tabu melanggar e` وتُغلق بالكلمة `pasrah`.',
      jv: 'Blok `tebus` mesthi mlaku senajan sukses utawa kena `tabu melanggar e`, banjur ditutup nganggo `pasrah`.',
      su: 'Blok `tebus` salawasna jalan boh nalika suksés boh kacekel `tabu melanggar e`, tuluy ditutup ku `pasrah`.',
      hi: '`tebus` ब्लॉक हर हाल में चलता है और पूरी त्रुटि-नियंत्रण संरचना `pasrah` से बंद होती है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-tabu-tebus-pasrah',
    unulCode: `datang
untuk array.dinamis

takdir.soft sampel = ["100", "45", "0", "25"]
takdir.soft sukses = 0
takdir.soft gagal = 0
takdir.soft diproses = 0
takdir.soft i = 1

siklus selama i <= panjang(sampel) maka
    coba maka
        takdir.soft pembagi = ke_angka(sampel[i])
        jika pembagi == 0 maka
            takdir.soft ledak = 1000 / pembagi
            ketik(ledak)
        putus
        takdir.soft hasil = bulatkan(1000 / pembagi)
        ketik("OK #" + i + " -> " + hasil)
        sukses = sukses + 1
    tabu melanggar err maka
        ketik("GAGAL #" + i + " -> " + err)
        gagal = gagal + 1
    tebus maka
        diproses = diproses + 1
    pasrah
    i = i + 1
putus

ketik("Ringkasan: diproses=" + diproses + " sukses=" + sukses + " gagal=" + gagal)
pergi`,
  },
  {
    key: 'v12_cg_06_imah_nosql_crud_vault',
    title: {
      id: 'Database NoSQL Lokal .imah dengan tanam_imah, tarik_imah, dan cari_imah',
      en: 'Local .imah NoSQL Store with tanam_imah, tarik_imah, and cari_imah',
      ja: 'tanam_imah・tarik_imah・cari_imah によるローカル .imah NoSQL ストア',
      es: 'Almacén NoSQL Local .imah con tanam_imah, tarik_imah y cari_imah',
      fr: 'Base NoSQL Locale .imah avec tanam_imah, tarik_imah et cari_imah',
      de: 'Lokaler .imah-NoSQL-Speicher mit tanam_imah, tarik_imah & cari_imah',
      zh: '使用 tanam_imah / tarik_imah / cari_imah 构建本地 .imah NoSQL 存储',
      ko: 'tanam_imah·tarik_imah·cari_imah 기반 로컬 .imah NoSQL 저장소',
      ar: 'مخزن NoSQL محلي .imah باستخدام tanam_imah و tarik_imah و cari_imah',
      jv: 'Database NoSQL Lokal .imah nganggo tanam_imah, tarik_imah, lan cari_imah',
      su: 'Database NoSQL Lokal .imah maké tanam_imah, tarik_imah, jeung cari_imah',
      hi: 'tanam_imah, tarik_imah और cari_imah के साथ स्थानीय .imah NoSQL स्टोर',
    },
    prompt: {
      id: 'Buat program UNUL yang menanam beberapa kunci konfigurasi ke berkas .imah memakai tanam_imah() tanpa nilai kosong (hindari BUG-ENKI-21), lalu membacanya kembali dengan tarik_imah() dan memperbarui nilainya.',
      en: 'Create a UNUL script that writes nested configuration keys into a .imah file via tanam_imah() with non-null values (avoiding BUG-ENKI-21), reads them via tarik_imah(), and updates a field.',
      ja: 'BUG-ENKI-21 を避けて非空値を tanam_imah() で .imah へ書き込み、tarik_imah() で読み出して更新する UNUL スクリプトを書いてください。',
      es: 'Crea un script UNUL que guarde claves anidadas en .imah con tanam_imah() evitando valores vacíos (BUG-ENKI-21) y las lea con tarik_imah().',
      fr: 'Crée un script UNUL écrivant des clés imbriquées dans .imah via tanam_imah() sans valeur nulle (BUG-ENKI-21) puis les relisant avec tarik_imah().',
      de: 'Erstelle ein UNUL-Skript, das verschachtelte Schlüssel via tanam_imah() (ohne kosong wegen BUG-ENKI-21) speichert und per tarik_imah() liest.',
      zh: '编写 UNUL 脚本，使用 tanam_imah() 写入非空配置键（规避 BUG-ENKI-21），再用 tarik_imah() 读取并更新字段。',
      ko: 'BUG-ENKI-21을 피해 비어있지 않은 값을 tanam_imah()로 저장하고 tarik_imah()로 읽어 갱신하는 UNUL 스크립트를 작성하세요.',
      ar: 'أنشئ سكربت UNUL يخزّن مفاتيح إعدادات في .imah عبر tanam_imah() دون قيم فارغة (تجنبًا لـ BUG-ENKI-21) ثم يقرأها عبر tarik_imah().',
      jv: 'Gawekna skrip UNUL sing nyimpen konfigurasi menyang .imah nganggo tanam_imah() tanpa nilai kosong (hindari BUG-ENKI-21) lan diwaca maneh nganggo tarik_imah().',
      su: 'Jieun skrip UNUL pikeun neundeun konfigurasi kana .imah maké tanam_imah() tanpa nilai kosong (hindarkeun BUG-ENKI-21) tuluy dibaca deui ku tarik_imah().',
      hi: 'BUG-ENKI-21 से बचते हुए गैर-खाली मानों को tanam_imah() से .imah में लिखने और tarik_imah() से पढ़ने वाला UNUL स्क्रिप्ट लिखें।',
    },
    intro: {
      id: 'Setiap field selalu diberi nilai string atau angka konkret (tidak pernah `kosong`) agar berkas `.imah` terhindar dari korupsi serializer `BUG-ENKI-21` dan lolos pembacaan ulang.',
      en: 'Every field stores a concrete string or number (never `kosong`), keeping the `.imah` file safe from `BUG-ENKI-21` serializer corruption.',
      ja: 'すべてのフィールドに具体的な文字列または数値を設定し、`BUG-ENKI-21` による `.imah` 破損を防ぎます。',
      es: 'Cada clave almacena un texto o número concreto (nunca `kosong`) para evitar la corrupción de `BUG-ENKI-21`.',
      fr: 'Chaque clé reçoit une chaîne ou un nombre explicite (jamais `kosong`) afin d’éviter `BUG-ENKI-21`.',
      de: 'Jedes Feld erhält eine konkrete Zeichenkette oder Zahl (nie `kosong`), um `BUG-ENKI-21` sicher zu umgehen.',
      zh: '所有字段均写入明确的字符串或数字（避免 `kosong`），确保 `.imah` 不触发 `BUG-ENKI-21`。',
      ko: '모든 필드에 `kosong` 대신 명시적 문자열/숫자를 저장해 `BUG-ENKI-21` 파일 손상을 방지합니다.',
      ar: 'يتم تزويد كل حقل بقيمة نصية أو رقمية صريحة (دون `kosong`) لتجنب فساد ملف `.imah` في `BUG-ENKI-21`.',
      jv: 'Saben field diisi teks utawa angka nyata (ora tau `kosong`) supaya berkas `.imah` aman saka `BUG-ENKI-21`.',
      su: 'Unggal field dieusi téks atawa angka pasti (taya `kosong`) sangkan berkas `.imah` aman tina `BUG-ENKI-21`.',
      hi: 'हर फ़ील्ड को स्पष्ट स्ट्रिंग या संख्या दी जाती है (`kosong` नहीं) ताकि `.imah` फ़ाइल `BUG-ENKI-21` से सुरक्षित रहे।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-imah-nosql',
    unulCode: `datang
untuk array.dinamis

takdir.soft db = "konfig_v12.imah"
ekspor({ "app": { "nama": "UNUL-Node", "port": 8080, "mode": "stabil" } }, db)

tanam_imah(db, "app.port", 9090)
tanam_imah(db, "app.versi", "2.7")

takdir.soft nama = tarik_imah(db, "app.nama")
takdir.soft port = tarik_imah(db, "app.port")
takdir.soft versi = tarik_imah(db, "app.versi")
ketik("App=" + nama + " Port=" + port + " Versi=" + versi)
pergi`,
  },
  {
    key: 'v12_cg_07_crypto_choe_backup',
    title: {
      id: 'Pengemas Cadangan Terenkripsi .choe dengan enkripsi_berkas() dan dekripsi_berkas()',
      en: 'Encrypted .choe Backup Packager with enkripsi_berkas() & dekripsi_berkas()',
      ja: 'enkripsi_berkas()・dekripsi_berkas() による .choe 暗号化バックアップ',
      es: 'Respaldo Cifrado .choe con enkripsi_berkas() y dekripsi_berkas()',
      fr: 'Sauvegarde Chiffrée .choe avec enkripsi_berkas() et dekripsi_berkas()',
      de: 'Verschlüsseltes .choe-Backup mit enkripsi_berkas() & dekripsi_berkas()',
      zh: '使用 enkripsi_berkas() 与 dekripsi_berkas() 实现 .choe 加密备份',
      ko: 'enkripsi_berkas()·dekripsi_berkas() 기반 .choe 암호화 백업',
      ar: 'النسخ الاحتياطي المشفر .choe باستخدام enkripsi_berkas() و dekripsi_berkas()',
      jv: 'Pengemas Cadangan .choe nganggo enkripsi_berkas() lan dekripsi_berkas()',
      su: 'Pangbungkus Cadangan .choe maké enkripsi_berkas() jeung dekripsi_berkas()',
      hi: 'enkripsi_berkas() और dekripsi_berkas() के साथ .choe एन्क्रिप्टेड बैकअप',
    },
    prompt: {
      id: 'Buat skrip UNUL yang menguji enkripsi teks via enkripsi()/dekripsi() sekaligus menyegel berkas ke format .choe memakai enkripsi_berkas(sumber, kunci, target) dan memulihkannya dengan dekripsi_berkas().',
      en: 'Write a UNUL script testing string crypto via enkripsi()/dekripsi() and sealing a file into .choe via enkripsi_berkas(src, key, target) plus round-trip restore via dekripsi_berkas().',
      ja: 'enkripsi()/dekripsi() による文字列検証に加え、enkripsi_berkas() で .choe 暗号化ファイルを作成し dekripsi_berkas() で復号検証する UNUL コードを書いてください。',
      es: 'Escribe un script UNUL que verifique enkripsi()/dekripsi() y cifre un archivo a .choe con enkripsi_berkas(), restaurándolo con dekripsi_berkas().',
      fr: 'Écris un script UNUL combinant enkripsi()/dekripsi() avec le chiffrement de fichier .choe via enkripsi_berkas() et dekripsi_berkas().',
      de: 'Schreibe ein UNUL-Skript mit enkripsi()/dekripsi() sowie Dateiverschlüsselung in .choe per enkripsi_berkas() und dekripsi_berkas().',
      zh: '编写 UNUL 脚本：使用 enkripsi()/dekripsi() 校验文本，并用 enkripsi_berkas() 生成 .choe 加密文件，再由 dekripsi_berkas() 解密还原校验。',
      ko: 'enkripsi()/dekripsi() 검증과 함께 enkripsi_berkas()로 .choe 파일을 생성하고 dekripsi_berkas()로 복구 검증하는 UNUL 스크립트를 작성하세요.',
      ar: 'اكتب سكربت UNUL يشفّر النص عبر enkripsi()/dekripsi() ويحفظ ملفًا بصيغة .choe عبر enkripsi_berkas() ثم يستعيده عبر dekripsi_berkas().',
      jv: 'Gawekna skrip UNUL kanggo nyoba enkripsi()/dekripsi() lan nyegel berkas dadi .choe nganggo enkripsi_berkas() banjur dibukak nganggo dekripsi_berkas().',
      su: 'Jieun skrip UNUL pikeun nguji enkripsi()/dekripsi() sarta ngaénkripsi berkas jadi .choe maké enkripsi_berkas() tuluy dipulihkeun ku dekripsi_berkas().',
      hi: 'एक UNUL स्क्रिप्ट लिखें जो enkripsi()/dekripsi() के साथ enkripsi_berkas() से .choe फ़ाइल बनाए और dekripsi_berkas() से वापस सत्यापित करे।',
    },
    intro: {
      id: 'Menggunakan kriptografi bawaan Enki C (`enkripsi`/`dekripsi` dan `enkripsi_berkas`/`dekripsi_berkas` untuk format `.choe`) secara deterministik.',
      en: 'Combines Enki C native crypto (`enkripsi`/`dekripsi` and `.choe` file helpers `enkripsi_berkas`/`dekripsi_berkas`) for round-trip verification.',
      ja: 'Enki C 標準の `enkripsi`/`dekripsi` と `.choe` 向け `enkripsi_berkas`/`dekripsi_berkas` を組み合わせて検証します。',
      es: 'Combina `enkripsi`/`dekripsi` con las primitivas de archivo `.choe` `enkripsi_berkas`/`dekripsi_berkas`.',
      fr: 'Associe `enkripsi`/`dekripsi` aux primitives de fichiers `.choe` `enkripsi_berkas`/`dekripsi_berkas`.',
      de: 'Kombiniert natives `enkripsi`/`dekripsi` mit `.choe`-Dateiverschlüsselung (`enkripsi_berkas`/`dekripsi_berkas`).',
      zh: '结合 Enki C 原生加解密 `enkripsi`/`dekripsi` 与 `.choe` 文件加解密 `enkripsi_berkas`/`dekripsi_berkas`。',
      ko: 'Enki C 내장 `enkripsi`/`dekripsi`와 `.choe` 전용 `enkripsi_berkas`/`dekripsi_berkas`를 결합합니다.',
      ar: 'يجمع بين `enkripsi`/`dekripsi` وتشفير ملفات `.choe` عبر `enkripsi_berkas`/`dekripsi_berkas`.',
      jv: 'Nggabungake `enkripsi`/`dekripsi` asli Enki C karo `enkripsi_berkas`/`dekripsi_berkas` kanggo berkas `.choe`.',
      su: 'Ngagabungkeun `enkripsi`/`dekripsi` asli Enki C jeung `enkripsi_berkas`/`dekripsi_berkas` pikeun berkas `.choe`.',
      hi: 'यह Enki C के मूल `enkripsi`/`dekripsi` को `.choe` फ़ाइल के लिए `enkripsi_berkas`/`dekripsi_berkas` के साथ जोड़ता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-crypto-choe',
    unulCode: `datang
untuk array.dinamis

takdir.soft pesan_asli = "LAPORAN_RAHASIA_KUARTAL_4"
takdir.soft kunci = "KunciEnki2026"

takdir.soft sandi = enkripsi(pesan_asli, kunci)
takdir.soft pulih_teks = dekripsi(sandi, kunci)

tulis("payload_v12.txt", pesan_asli)
enkripsi_berkas("payload_v12.txt", kunci, "arsip_v12.choe")
dekripsi_berkas("arsip_v12.choe", kunci, "pulih_v12.txt")

takdir.soft pulih_berkas = baca("pulih_v12.txt")
jika pulih_teks == pesan_asli dan pulih_berkas == pesan_asli maka
    ketik("VERIFIKASI_KRIPTO=COCOK")
lain maka
    ketik("VERIFIKASI_KRIPTO=GAGAL")
putus
pergi`,
  },
  {
    key: 'v12_cg_08_anu_secret_vault_loader',
    title: {
      id: 'Pemuat Konfigurasi Brankas .anu dengan Pragma butuh .anu',
      en: 'Secret Vault Configuration Loader with butuh .anu Pragma',
      ja: 'butuh .anu プラグマによる秘密金庫設定ローダー',
      es: 'Cargador Seguro de Bóveda .anu con Pragma butuh .anu',
      fr: 'Chargeur de Coffre-Fort .anu avec Pragma butuh .anu',
      de: 'Sicherer .anu-Tresor-Konfigurationslader mit butuh .anu',
      zh: '使用 butuh .anu 指令的安全密钥库配置加载器',
      ko: 'butuh .anu 프라그마 기반 비밀 금고 설정 로더',
      ar: 'مُحمّل إعدادات خزينة .anu باستخدام تعليمة butuh .anu',
      jv: 'Pemuat Konfigurasi Brankas .anu nganggo Pragma butuh .anu',
      su: 'Pangmuat Konfigurasi Brankas .anu maké Pragma butuh .anu',
      hi: 'butuh .anu प्राग्मा के साथ सीक्रेट वॉल्ट कॉन्फ़िगरेशन लोडर',
    },
    prompt: {
      id: 'Buat program UNUL yang mendeklarasikan butuh .anu untuk menarik kredensial API secara resmi memakai tarik_rahasia(), menyamarkan token sebelum dicetak ke log, dan menyediakan fallback aman jika kunci belum ada.',
      en: 'Write a UNUL program declaring butuh .anu to load API credentials via tarik_rahasia(), mask the token before logging, and provide a safe fallback if unset.',
      ja: 'butuh .anu を宣言して tarik_rahasia() で認証情報を取得し、ログ出力前にマスクし、未設定時の安全なフォールバックを備えた UNUL コードを書いてください。',
      es: 'Escribe un programa UNUL con butuh .anu que lea credenciales vía tarik_rahasia(), oculte el token al imprimir y aplique un valor de respaldo seguro.',
      fr: 'Écris un programme UNUL déclarant butuh .anu, lisant les secrets via tarik_rahasia(), masquant le jeton dans les logs et gérant un repli sûr.',
      de: 'Schreibe ein UNUL-Programm mit butuh .anu, tarik_rahasia(), Token-Maskierung im Log und sicherem Fallback.',
      zh: '编写声明 butuh .anu 的 UNUL 程序，通过 tarik_rahasia() 读取密钥、在日志中脱敏显示并在缺失时提供安全回退。',
      ko: 'butuh .anu를 선언하고 tarik_rahasia()로 자격 증명을 읽어 로그 마스킹과 안전한 기본값을 처리하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب برنامج UNUL يعلن butuh .anu لجلب المفاتيح عبر tarik_rahasia() وإخفاء الرمز قبل الطباعة مع قيمة بديلة آمنة.',
      jv: 'Gawekna program UNUL nganggo butuh .anu lan tarik_rahasia() kanggo njupuk token API kanthi aman lan nyamarake sadurunge dicetak.',
      su: 'Jieun program UNUL maké butuh .anu jeung tarik_rahasia() pikeun nyokot token API kalawan aman tur disamarkeun saméméh dicitak.',
      hi: 'butuh .anu और tarik_rahasia() का उपयोग कर सुरक्षित API कुंजी लोड करने व लॉग में मास्क करने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Menyertakan pragma resmi `butuh .anu` dan memeriksa hasil `tarik_rahasia()` sebelum membangun header ter-masking agar rahasia tidak pernah tercetak polos.',
      en: 'Declares the official `butuh .anu` pragma and validates `tarik_rahasia()` results before printing only the masked token status.',
      ja: '公式プラグマ `butuh .anu` を宣言し、`tarik_rahasia()` の戻り値を検証して平文漏洩を防ぎます。',
      es: 'Declara el pragma oficial `butuh .anu` y valida `tarik_rahasia()` evitando exponer el secreto en texto plano.',
      fr: 'Déclare le pragma `butuh .anu` et vérifie `tarik_rahasia()` sans jamais afficher le secret en clair.',
      de: 'Nutzt das offizielle Pragma `butuh .anu` und prüft `tarik_rahasia()`, ohne Klartext-Secrets zu loggen.',
      zh: '声明官方 `butuh .anu` 指令并校验 `tarik_rahasia()` 结果，避免在日志中输出明文凭据。',
      ko: '공식 `butuh .anu` 프라그마를 선언하고 `tarik_rahasia()` 결과를 검증해 평문 유출을 차단합니다.',
      ar: 'يعلن تعليمة `butuh .anu` الرسمية ويتحقق من ناتج `tarik_rahasia()` دون طباعة السر بنص واضح.',
      jv: 'Nganggo pragma resmi `butuh .anu` lan mriksa `tarik_rahasia()` supaya rahasia ora tau dicetak terang-terangan.',
      su: 'Maké pragma resmi `butuh .anu` sarta mariksa `tarik_rahasia()` sangkan rusiah teu kungsi dicitak polos.',
      hi: 'आधिकारिक `butuh .anu` प्राग्मा का उपयोग करके `tarik_rahasia()` की जांच करता है ताकि गुप्त कुंजी सादे टेक्स्ट में न छपे।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-anu-vault',
    extraFiles: [
      {
        filename: '.anu',
        lang: 'ini',
        content: `GATEWAY_TOKEN=tok_enki_prod_9921
GATEWAY_ENV=produksi`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
butuh .anu

takdir.soft token = tarik_rahasia("GATEWAY_TOKEN")
takdir.soft env = tarik_rahasia("GATEWAY_ENV")

jika env == kosong maka
    env = "lokal"
putus

jika token == kosong maka
    ketik("Status Brankas: TOKEN_BELUM_DIATUR env=" + env)
lain maka
    takdir.soft len_tok = panjang(token)
    ketik("Status Brankas: AKTIF env=" + env + " panjang_token=" + len_tok)
putus
pergi`,
  },
  {
    key: 'v12_cg_09_ascii_caesar_codec',
    title: {
      id: 'Encoder & Decoder Geser Karakter Memakai ke_ascii() dan dari_ascii()',
      en: 'Character Shift Encoder & Decoder Using ke_ascii() and dari_ascii()',
      ja: 'ke_ascii() と dari_ascii() による文字シフト変換エンコーダー',
      es: 'Codificador de Desplazamiento con ke_ascii() y dari_ascii()',
      fr: 'Encodeur-Décodeur par Décalage avec ke_ascii() et dari_ascii()',
      de: 'Zeichenverschiebungs-Codec mit ke_ascii() und dari_ascii()',
      zh: '使用 ke_ascii() 与 dari_ascii() 的字符移位编解码器',
      ko: 'ke_ascii()와 dari_ascii() 기반 문자 시프트 코덱',
      ar: 'مُشفّر وفك تشفير إزاحة الأحرف باستخدام ke_ascii() و dari_ascii()',
      jv: 'Encoder lan Decoder Geser Huruf nganggo ke_ascii() lan dari_ascii()',
      su: 'Encoder jeung Decoder Gésér Hurup maké ke_ascii() jeung dari_ascii()',
      hi: 'ke_ascii() और dari_ascii() के साथ कैरेक्टर शिफ्ट कोडेक',
    },
    prompt: {
      id: 'Buat program UNUL untuk menggeser kode ASCII setiap karakter dalam array huruf sebesar +3 memakai ke_ascii() dan dari_ascii(), lalu kembalikan ke teks asli untuk membuktikan simetri.',
      en: 'Write a UNUL program shifting each letter in an array by +3 ASCII positions using ke_ascii() and dari_ascii(), then decode it back to prove round-trip symmetry.',
      ja: '配列内の各文字を ke_ascii() と dari_ascii() で +3 シフトし、再び -3 で元に戻して一致確認する UNUL コードを書いてください。',
      es: 'Escribe un programa UNUL que desplace +3 en ASCII cada letra de un arreglo con ke_ascii() y dari_ascii(), y luego la decodifique para verificar simetría.',
      fr: 'Écris un programme UNUL décalant chaque lettre de +3 via ke_ascii() et dari_ascii(), puis décodant pour vérifier la symétrie.',
      de: 'Schreibe ein UNUL-Programm, das Zeichen per ke_ascii() und dari_ascii() um +3 verschiebt und anschließend wieder zurückwandelt.',
      zh: '编写 UNUL 程序，使用 ke_ascii() 与 dari_ascii() 对字符数组执行 +3 移位编码，再反向解码验证一致性。',
      ko: 'ke_ascii()와 dari_ascii()로 문자 배열을 +3 시프트 인코딩한 뒤 다시 복원해 대칭성을 검증하는 UNUL 코드를 작성하세요.',
      ar: 'اكتب برنامج UNUL يزيح كل حرف في مصفوفة بمقدار +3 باستخدام ke_ascii() و dari_ascii() ثم يعيد فك التشفير للتحقق.',
      jv: 'Gawekna program UNUL sing nggeser kode ASCII saben huruf +3 nganggo ke_ascii() lan dari_ascii(), banjur dibalekake maneh.',
      su: 'Jieun program UNUL pikeun ngagésér kodeu ASCII unggal hurup +3 maké ke_ascii() jeung dari_ascii(), tuluy dibalikkeun deui.',
      hi: 'ke_ascii() और dari_ascii() से प्रत्येक अक्षर को +3 शिफ्ट कर वापस डिकोड करने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Fungsi `geser_daftar()` memanfaatkan `ke_ascii()` untuk konversi huruf ke angka ASCII dan `dari_ascii()` untuk membentuk kembali karakter hasil geseran.',
      en: '`geser_daftar()` converts characters to numeric codes with `ke_ascii()` and rebuilds shifted letters with `dari_ascii()`.',
      ja: '`ke_ascii()` で文字を数値化し、`dari_ascii()` でシフト後の文字列を再構築します。',
      es: '`geser_daftar()` convierte cada carácter con `ke_ascii()` y reconstruye el texto desplazado con `dari_ascii()`.',
      fr: '`geser_daftar()` convertit chaque caractère via `ke_ascii()` puis reconstruit la chaîne via `dari_ascii()`.',
      de: '`geser_daftar()` wandelt Zeichen per `ke_ascii()` in Zahlen und per `dari_ascii()` zurück.',
      zh: '`geser_daftar()` 使用 `ke_ascii()` 获取编码值，并用 `dari_ascii()` 还原移位后的字符。',
      ko: '`geser_daftar()`가 `ke_ascii()`로 코드 값을 구하고 `dari_ascii()`로 이동된 문자를 조합합니다.',
      ar: 'تحوّل `geser_daftar()` الأحرف عبر `ke_ascii()` وتعيد بناءها بعد الإزاحة عبر `dari_ascii()`.',
      jv: '`geser_daftar()` ngowahi aksara dadi angka ASCII nganggo `ke_ascii()` banjur dibalekake nganggo `dari_ascii()`.',
      su: '`geser_daftar()` ngarobah hurup jadi angka ASCII maké `ke_ascii()` tuluy diwangun deui ku `dari_ascii()`.',
      hi: '`geser_daftar()` अक्षरों को `ke_ascii()` से कोड में बदलता है और `dari_ascii()` से पुनः स्ट्रिंग बनाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-ascii-codec',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi geser_daftar(daftar, langkah) maka
    takdir.soft hasil = ""
    takdir.soft i = 1
    siklus selama i <= panjang(daftar) maka
        takdir.soft kode = ke_ascii(daftar[i]) + langkah
        hasil = hasil + dari_ascii(kode)
        i = i + 1
    putus
    pulang hasil
putus

takdir.soft huruf = ["U", "N", "U", "L"]
takdir.soft tersandi = geser_daftar(huruf, 3)
takdir.soft balik_arr = pecah_teks("X,Q,X,O", ",")
takdir.soft pulih = geser_daftar(balik_arr, -3)
ketik("Tersandi=" + tersandi + " Pulih=" + pulih)
pergi`,
  },
  {
    key: 'v12_cg_10_recursive_fibonacci_memo',
    title: {
      id: 'Tabel Fibonacci & Faktorial Rekursif dengan ambil_array()',
      en: 'Recursive Factorial & Iterative Fibonacci Table with ambil_array()',
      ja: '再帰階乗と ambil_array() によるフィボナッチ数表',
      es: 'Factorial Recursivo y Tabla de Fibonacci con ambil_array()',
      fr: 'Factorielle Récursive et Table de Fibonacci avec ambil_array()',
      de: 'Rekursive Fakultät & Fibonacci-Tabelle mit ambil_array()',
      zh: '递归阶乘与使用 ambil_array() 的斐波那契数列缓存表',
      ko: '재귀 팩토리얼 및 ambil_array() 기반 피보나치 테이블',
      ar: 'المضروب العودي وجدول فيبوناتشي باستخدام ambil_array()',
      jv: 'Faktorial Rekursif lan Tabel Fibonacci nganggo ambil_array()',
      su: 'Faktorial Rékursif jeung Tabél Fibonacci maké ambil_array()',
      hi: 'रिकर्सिव फैक्टोरियल और ambil_array() के साथ फिबोनाची तालिका',
    },
    prompt: {
      id: 'Buat program UNUL yang menggabungkan fungsi rekursif faktorial(n) dan pembangkit deret Fibonacci 10 suku memakai tambah_array() serta ambil_array() berbasis indeks 1.',
      en: 'Write a UNUL program combining a recursive faktorial(n) function with a 10-term Fibonacci table built via tambah_array() and 1-indexed ambil_array().',
      ja: '再帰関数 faktorial(n) と、tambah_array()・1始まりの ambil_array() によるフィボナッチ10項テーブルを実装してください。',
      es: 'Escribe un programa UNUL con faktorial(n) recursivo y una tabla de 10 términos de Fibonacci usando tambah_array() y ambil_array() indexado desde 1.',
      fr: 'Écris un programme UNUL combinant faktorial(n) récursive et une table Fibonacci de 10 termes avec tambah_array() et ambil_array() (index 1).',
      de: 'Schreibe ein UNUL-Programm mit rekursiver faktorial(n) und einer 10-stelligen Fibonacci-Tabelle via tambah_array() und 1-basiertem ambil_array().',
      zh: '编写 UNUL 程序，结合递归函数 faktorial(n) 与基于 1 索引 tambah_array() / ambil_array() 的 10 项斐波那契表。',
      ko: '재귀 함수 faktorial(n)과 1-인덱스 tambah_array()/ambil_array() 기반 10항 피보나치 테이블을 UNUL로 작성하세요.',
      ar: 'اكتب برنامج UNUL يجمع بين دالة المضروب العودية faktorial(n) وجدول فيبوناتشي من 10 حدود عبر tambah_array() و ambil_array().',
      jv: 'Gawekna program UNUL sing nggabungake fungsi rekursif faktorial(n) karo deret Fibonacci 10 angka nganggo tambah_array() lan ambil_array().',
      su: 'Jieun program UNUL anu ngagabungkeun fungsi rékursif faktorial(n) jeung dérét Fibonacci 10 suku maké tambah_array() jeung ambil_array().',
      hi: 'रिकर्सिव faktorial(n) और 1-इंडेक्स tambah_array()/ambil_array() से 10 पदों की फिबोनाची तालिका वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Mendemonstrasikan rekursi aman dengan base case eksplisit (`n <= 1`) dan pembacaan indeks 1-based via `ambil_array(fib, idx)`.',
      en: 'Demonstrates clean recursion with an explicit base case (`n <= 1`) alongside 1-indexed lookups via `ambil_array(fib, idx)`.',
      ja: '明示的な基底条件 `n <= 1` を持つ再帰と、1始まりの `ambil_array()` による動的テーブル参照を示します。',
      es: 'Demuestra recursión segura con caso base `n <= 1` y acceso 1-indexed mediante `ambil_array(fib, idx)`.',
      fr: 'Illustre une récursion sûre avec cas de base `n <= 1` et lecture indexée à 1 par `ambil_array(fib, idx)`.',
      de: 'Zeigt sichere Rekursion mit Basisfall `n <= 1` sowie 1-basierte Zugriffe über `ambil_array(fib, idx)`.',
      zh: '演示带显式基准条件 `n <= 1` 的安全递归，以及 1 索引的 `ambil_array(fib, idx)` 查询。',
      ko: '명시적 기저 조건 `n <= 1` 재귀와 1-인덱스 `ambil_array(fib, idx)` 조회를 함께 보여줍니다.',
      ar: 'يوضّح العودية الآمنة بشرط الأساس `n <= 1` مع القراءة بفهرسة 1 عبر `ambil_array(fib, idx)`.',
      jv: 'Nuduhake rekursi aman nganggo syarat dasar `n <= 1` lan maca indeks-1 nganggo `ambil_array(fib, idx)`.',
      su: 'Némbongkeun rékursi aman kalawan kasus dasar `n <= 1` jeung maca indéks-1 maké `ambil_array(fib, idx)`.',
      hi: 'यह स्पष्ट बेस केस `n <= 1` के साथ सुरक्षित रिकर्शन और 1-इंडेक्स `ambil_array(fib, idx)` दिखाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-recursive-fib',
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi faktorial(n) maka
    jika n <= 1 maka
        pulang 1
    putus
    pulang n * faktorial(n - 1)
putus

takdir.soft fib = [1, 1]
takdir.soft k = 3
siklus selama k <= 10 maka
    takdir.soft a = ambil_array(fib, k - 1)
    takdir.soft b = ambil_array(fib, k - 2)
    tambah_array(fib, a + b)
    k = k + 1
putus

ketik("Faktorial(6)=" + faktorial(6))
ketik("Fib(10)=" + ambil_array(fib, 10))
pergi`,
  },
  {
    key: 'v12_cg_11_regex_log_anomaly_pipe',
    title: {
      id: 'Detektor Anomali Log dengan Pipa |> dan Regex cocok() Aman dari BUG-ENKI-24',
      en: 'Log Anomaly Detector with |> Pipe and BUG-ENKI-24-Safe Regex cocok()',
      ja: '|> パイプと BUG-ENKI-24 回避正規表現 cocok() によるログ異常検知',
      es: 'Detector de Anomalías en Logs con |> y Regex cocok() Seguro',
      fr: 'Détecteur d’Anomalies de Journaux avec |> et Regex cocok() Sûre',
      de: 'Log-Anomalie-Detektor mit |>-Pipe und BUG-ENKI-24-sicherem cocok()',
      zh: '结合 |> 管道与规避 BUG-ENKI-24 的 cocok() 正则日志异常检测器',
      ko: '|> 파이프와 BUG-ENKI-24 안전 정규식 cocok() 기반 로그 이상 탐지기',
      ar: 'كاشف شذوذ السجلات باستخدام أنبوب |> و cocok() الآمن من BUG-ENKI-24',
      jv: 'Detektor Anomali Log nganggo Pipa |> lan Regex cocok() Aman',
      su: 'Détéktor Anomali Log maké Pipa |> jeung Regex cocok() Aman',
      hi: '|> पाइप और BUG-ENKI-24-सुरक्षित cocok() रेगेक्स के साथ लॉग विसंगति संसूचक',
    },
    prompt: {
      id: 'Buat detektor baris log UNUL yang menormalkan setiap baris memakai pipa |> (huruf_kecil, ganti_teks) dan mencocokkan kode error memakai regex cocok() tanpa kuantifier {N} agar aman dari BUG-ENKI-24.',
      en: 'Build a UNUL log detector normalizing lines via |> (huruf_kecil, ganti_teks) and matching error patterns with cocok() without {N} quantifiers to avoid BUG-ENKI-24.',
      ja: '|>（huruf_kecil・ganti_teks）でログを正規化し、BUG-ENKI-24 を避けて {N} を使わない cocok() 正規表現で異常行を検出する UNUL コードを書いてください。',
      es: 'Crea un detector de logs en UNUL que normalice líneas con |> y detecte errores con cocok() sin cuantificadores {N} (BUG-ENKI-24).',
      fr: 'Crée un détecteur de journaux UNUL normalisant via |> et filtrant les erreurs via cocok() sans quantificateur {N} (BUG-ENKI-24).',
      de: 'Baue einen UNUL-Log-Detektor mit |>-Normalisierung und cocok()-Regex ohne {N}-Quantifizierer (BUG-ENKI-24).',
      zh: '编写 UNUL 日志检测器，用 |> 规范化日志并用不含 {N} 量词的 cocok() 正则匹配错误码，规避 BUG-ENKI-24。',
      ko: '|> 파이프로 로그를 정규화하고 BUG-ENKI-24를 피하기 위해 {N} 없는 cocok() 정규식으로 오류를 탐지하는 UNUL 코드를 작성하세요.',
      ar: 'أنشئ كاشف سجلات UNUL ينظف السطور عبر |> ويطابق الأخطاء بـ cocok() دون محددات {N} لتجنب BUG-ENKI-24.',
      jv: 'Gawekna detektor log UNUL nganggo pipa |> lan regex cocok() tanpa kuantifier {N} supaya aman saka BUG-ENKI-24.',
      su: 'Jieun détéktor log UNUL maké pipa |> jeung regex cocok() tanpa kuantifier {N} sangkan aman tina BUG-ENKI-24.',
      hi: '|> से लॉग सामान्य करने और {N} के बिना cocok() से त्रुटि पहचानने वाला UNUL प्रोग्राम लिखें (BUG-ENKI-24 से सुरक्षित)।',
    },
    intro: {
      id: 'Pola regex memakai `[0-9][0-9][0-9]` alih-alih `[0-9]{3}` karena interpolasi Enki C (`BUG-ENKI-24`) akan merusak `{3}` menjadi digit `3`.',
      en: 'Uses explicit `[0-9][0-9][0-9]` instead of `[0-9]{3}` so Enki C string interpolation (`BUG-ENKI-24`) never corrupts the quantifier.',
      ja: '`BUG-ENKI-24` による `{3}` の誤変換を防ぐため、明示的な `[0-9][0-9][0-9]` を使用しています。',
      es: 'Emplea `[0-9][0-9][0-9]` en lugar de `{3}` para impedir que `BUG-ENKI-24` corrompa el patrón.',
      fr: 'Utilise `[0-9][0-9][0-9]` au lieu de `{3}` afin d’éviter la corruption par `BUG-ENKI-24`.',
      de: 'Verwendet `[0-9][0-9][0-9]` statt `{3}`, sodass `BUG-ENKI-24` das Regex-Muster nicht beschädigt.',
      zh: '使用 `[0-9][0-9][0-9]` 替代 `{3}`，避免 Enki C 字符串插值（`BUG-ENKI-24`）破坏正则量词。',
      ko: '`BUG-ENKI-24`로 `{3}`이 변형되는 문제를 피하기 위해 `[0-9][0-9][0-9]`을 명시합니다.',
      ar: 'يستخدم `[0-9][0-9][0-9]` بدلًا من `{3}` لمنع إفساد التعبير النمطي بسبب `BUG-ENKI-24`.',
      jv: 'Nganggo `[0-9][0-9][0-9]` dudu `{3}` supaya pola regex ora dirusak interpolasi Enki C (`BUG-ENKI-24`).',
      su: 'Maké `[0-9][0-9][0-9]` lain `{3}` sangkan pola regex teu ruksak ku interpolasi Enki C (`BUG-ENKI-24`).',
      hi: '`BUG-ENKI-24` से बचने के लिए `{3}` के बजाय `[0-9][0-9][0-9]` का उपयोग किया गया है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-regex-log',
    unulCode: `datang
untuk array.dinamis

takdir.soft log_list = ["[INFO] 200 ok", "[ERR] 503 timeout", "[WARN] 429 limit", "[ERR] 500 crash"]
takdir.soft pola_err = "err.*5[0-9][0-9]"
takdir.soft anomali = 0
takdir.soft i = 1

siklus selama i <= panjang(log_list) maka
    takdir.soft bersih = log_list[i] |> huruf_kecil() |> ganti_teks("[", "") |> ganti_teks("]", "")
    jika cocok(bersih, pola_err) == 1 maka
        anomali = anomali + 1
        ketik("ANOMALI: " + bersih)
    putus
    i = i + 1
putus

ketik("Total anomali 5xx: " + anomali)
pergi`,
  },
  {
    key: 'v12_cg_12_matrix_2d_diagonal_sum',
    title: {
      id: 'Evaluator Matriks 2D (3x3) Berbasis Indeks 1 (Diagonal & Trace)',
      en: '1-Indexed 2D Matrix (3x3) Diagonal & Trace Evaluator',
      ja: '1始まり 2次元行列（3x3）の対角和・トレース計算器',
      es: 'Evaluador de Matriz 2D (3x3) 1-Indexed (Diagonal y Traza)',
      fr: 'Évaluateur de Matrice 2D (3x3) Indexée à 1 (Diagonale & Trace)',
      de: '1-basierter 2D-Matrix-Evaluator (3x3 Diagonalen & Spur)',
      zh: '1 索引 3x3 二维矩阵对角线与迹计算器',
      ko: '1-인덱스 3x3 2차원 행렬 대각합 및 트레이스 계산기',
      ar: 'حاسبة أثر المصفوفة ثنائية الأبعاد (3x3) بفهرسة تبدأ من 1',
      jv: 'Evaluator Matriks 2D (3x3) Indeks-1 (Diagonal lan Trace)',
      su: 'Evaluator Matriks 2D (3x3) Indéks-1 (Diagonal jeung Trace)',
      hi: '1-इंडेक्स 2D मैट्रिक्स (3x3) विकर्ण और ट्रेस मूल्यांकक',
    },
    prompt: {
      id: 'Buat program UNUL untuk menghitung trace (diagonal utama), diagonal sekunder, dan jumlah seluruh sel matriks 3x3 yang disimpan sebagai array bersarang 1-indexed.',
      en: 'Write a UNUL program computing the main diagonal trace, anti-diagonal sum, and total sum of a 1-indexed 3x3 nested array matrix.',
      ja: '1始まりのネスト配列で表した 3x3 行列の主対角和・副対角和・全要素和を求める UNUL プログラムを書いてください。',
      es: 'Escribe un programa UNUL que calcule la traza principal, la antidiagonal y la suma total de una matriz 3x3 anidada con índice base 1.',
      fr: 'Écris un programme UNUL calculant la trace principale, l’anti-diagonale et la somme totale d’une matrice 3x3 indexée à 1.',
      de: 'Schreibe ein UNUL-Programm für Hauptdiagonale, Nebendiagonale und Gesamtsumme einer 1-basierten 3x3-Matrix.',
      zh: '编写 UNUL 程序，计算 1 索引 3x3 嵌套矩阵的主对角线之和、副对角线之和及全部元素总和。',
      ko: '1-인덱스 3x3 중첩 배열 행렬의 주대각합, 부대각합, 전체 합을 계산하는 UNUL 프로그램을 작성하세요.',
      ar: 'اكتب برنامج UNUL يحسب مجموع القطر الرئيسي والقطر الثانوي والمجموع الكلي لمصفوفة 3x3 بفهرسة تبدأ من 1.',
      jv: 'Gawekna program UNUL kanggo ngitung diagonal utama, diagonal sekunder, lan gunggung total matriks 3x3 indeks-1.',
      su: 'Jieun program UNUL pikeun ngitung diagonal utama, diagonal sekundér, jeung jumlah total matriks 3x3 indéks-1.',
      hi: '1-इंडेक्स 3x3 नेस्टेड ऐरे मैट्रिक्स का मुख्य विकर्ण, प्रति-विकर्ण और कुल योग निकालने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Setiap baris diambil terlebih dahulu ke variabel sementara (`takdir.soft baris = matriks[r]`) lalu diakses via `baris[k]` agar pengindeksan 2D jelas dan aman di Enki C.',
      en: 'Binds each row (`takdir.soft baris = matriks[r]`) before indexing `baris[k]` so 2D 1-indexed access stays crisp and Enki-C safe.',
      ja: '行を一旦 `takdir.soft baris = matriks[r]` へ受けてから `baris[k]` を参照し、1始まり2次元アクセスを安全に行います。',
      es: 'Extrae cada fila en `takdir.soft baris = matriks[r]` antes de indexar `baris[k]` de forma segura en Enki C.',
      fr: 'Extrait chaque ligne dans `baris = matriks[r]` avant d’indexer `baris[k]` proprement.',
      de: 'Liest erst `baris = matriks[r]` und dann `baris[k]` für sicheren 1-basierten 2D-Zugriff.',
      zh: '先绑定行变量 `baris = matriks[r]` 再访问 `baris[k]`，确保 Enki C 下二维索引清晰安全。',
      ko: '행을 `baris = matriks[r]`에 먼저 담은 뒤 `baris[k]`로 접근해 2차원 인덱싱을 안전하게 처리합니다.',
      ar: 'يخزن كل صف في `baris = matriks[r]` قبل قراءة `baris[k]` لضمان فهرسة ثنائية الأبعاد آمنة.',
      jv: 'Saben larik disimpen dhisik ing `baris = matriks[r]` sadurunge njupuk `baris[k]` supaya aman ing Enki C.',
      su: 'Unggal baris dicokot heula kana `baris = matriks[r]` saméméh ngaksés `baris[k]` sangkan aman.',
      hi: 'पहले पंक्ति को `baris = matriks[r]` में लेकर फिर `baris[k]` पढ़ा जाता है ताकि 2D एक्सेस सुरक्षित रहे।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-matrix-2d',
    unulCode: `datang
untuk array.dinamis

takdir.soft matriks = [
    [4, 2, 1],
    [3, 5, 6],
    [7, 8, 9]
]

takdir.soft n = panjang(matriks)
takdir.soft trace = 0
takdir.soft anti = 0
takdir.soft total = 0
takdir.soft r = 1

siklus selama r <= n maka
    takdir.soft baris = matriks[r]
    trace = trace + baris[r]
    anti = anti + baris[n - r + 1]
    takdir.soft c = 1
    siklus selama c <= panjang(baris) maka
        total = total + baris[c]
        c = c + 1
    putus
    r = r + 1
putus

ketik("Trace=" + trace + " Anti=" + anti + " Total=" + total)
pergi`,
  },
  {
    key: 'v12_cg_13_csv_to_imah_etl',
    title: {
      id: 'Pipeline ETL CSV ke .imah dengan Pembersihan Kolom',
      en: 'CSV-to-IMAH ETL Pipeline with Field Sanitization',
      ja: 'カラム正規化付き CSV から .imah への ETL パイプライン',
      es: 'Pipeline ETL de CSV a .imah con Saneamiento de Campos',
      fr: 'Pipeline ETL CSV vers .imah avec Nettoyage des Colonnes',
      de: 'CSV-zu-IMAH-ETL-Pipeline mit Spaltenbereinigung',
      zh: '带字段清洗的 CSV 转 .imah ETL 流水线',
      ko: '필드 정제를 포함한 CSV-to-IMAH ETL 파이프라인',
      ar: 'خط أنابيب ETL لتحويل CSV إلى .imah مع تنظيف الحقول',
      jv: 'Pipeline ETL CSV menyang .imah nganggo Pembersih Kolom',
      su: 'Pipeline ETL CSV ka .imah maké Pembersih Kolom',
      hi: 'फ़ील्ड स्वच्छता के साथ CSV से .imah ETL पाइपलाइन',
    },
    prompt: {
      id: 'Buat skrip ETL UNUL yang menulis file CSV sampel dengan tulis(), membacanya dengan baca(), memisahkan baris dan kolom memakai pecah_teks(), menghitung total stok, dan menyimpan hasil agregasi ke berkas .imah.',
      en: 'Build a UNUL ETL script that writes a sample CSV via tulis(), reads it back via baca(), parses rows and columns with pecah_teks(), sums inventory, and exports the aggregate to .imah.',
      ja: 'tulis() でサンプル CSV を生成し、baca() と pecah_teks() で解析して在庫合計を .imah へ出力する UNUL ETL スクリプトを書いてください。',
      es: 'Crea un script ETL en UNUL que escriba un CSV con tulis(), lo lea con baca(), divida filas/columnas con pecah_teks() y exporte el total a .imah.',
      fr: 'Crée un script ETL UNUL écrivant un CSV via tulis(), le relisant avec baca(), découpant par pecah_teks() et exportant le total en .imah.',
      de: 'Erstelle ein UNUL-ETL-Skript mit tulis(), baca(), pecah_teks() und abschließendem .imah-Export.',
      zh: '编写 UNUL ETL 脚本：用 tulis() 生成样例 CSV，用 baca() 读取并用 pecah_teks() 拆分统计库存，最后导出为 .imah。',
      ko: 'tulis()로 샘플 CSV를 쓰고 baca()와 pecah_teks()로 파싱해 총 재고를 .imah로 내보내는 UNUL ETL 스크립트를 작성하세요.',
      ar: 'أنشئ سكربت ETL بلغة UNUL يكتب ملف CSV عبر tulis() ويقرأه بـ baca() ويقسّمه عبر pecah_teks() ثم يصدّر المجموع إلى .imah.',
      jv: 'Gawekna skrip ETL UNUL sing nulis CSV nganggo tulis(), maca nganggo baca(), mecah kolom nganggo pecah_teks(), lan nyimpen menyang .imah.',
      su: 'Jieun skrip ETL UNUL anu nulis CSV maké tulis(), maca ku baca(), misahkeun kolom maké pecah_teks(), tuluy ékspor ka .imah.',
      hi: 'tulis(), baca(), pecah_teks() से CSV प्रोसेस कर कुल स्टॉक को .imah में निर्यात करने वाला UNUL ETL स्क्रिप्ट लिखें।',
    },
    intro: {
      id: 'Menggunakan pemisah catatan `;` dan kolom `,` agar aman di semua OS, lalu menampung hasil `pecah_teks()` ke variabel sebelum diindeks (`BUG-ENKI-22`).',
      en: 'Uses `;` record separators and `,` column separators for clean cross-platform splitting, always binding `pecah_teks()` results before indexing (`BUG-ENKI-22`).',
      ja: 'レコード区切り `;` と列区切り `,` を使い、`pecah_teks()` の戻り値を一旦変数へ代入して `BUG-ENKI-22` を回避します。',
      es: 'Usa `;` entre registros y `,` entre columnas, guardando el resultado de `pecah_teks()` antes de indexar (`BUG-ENKI-22`).',
      fr: 'Utilise `;` par ligne et `,` par colonne en stockant le retour de `pecah_teks()` avant l’indexation (`BUG-ENKI-22`).',
      de: 'Trennt Datensätze mit `;` und Spalten mit `,` und bindet `pecah_teks()` vor dem Indexzugriff (`BUG-ENKI-22`).',
      zh: '采用 `;` 分隔记录、`,` 分隔字段，并先保存 `pecah_teks()` 返回数组再按 1 索引读取（规避 `BUG-ENKI-22`）。',
      ko: '`;`와 `,` 구분자로 분리하며 `BUG-ENKI-22` 회피를 위해 `pecah_teks()` 결과를 변수에 먼저 저장합니다.',
      ar: 'يفصل السجلات بـ `;` والأعمدة بـ `,` مع حفظ ناتج `pecah_teks()` في متغير قبل الفهرسة (`BUG-ENKI-22`).',
      jv: 'Nganggo pamisah `;` lan `,`, lan mesthi nyimpen asil `pecah_teks()` ing variabel dhisik (`BUG-ENKI-22`).',
      su: 'Maké pamisah `;` jeung `,`, sarta salawasna neundeun hasil `pecah_teks()` kana variabel heula (`BUG-ENKI-22`).',
      hi: 'रिकॉर्ड `;` और कॉलम `,` से अलग किए जाते हैं और `BUG-ENKI-22` से बचने के लिए `pecah_teks()` को पहले वेरिएबल में सहेजा जाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-csv-etl',
    unulCode: `datang
untuk array.dinamis

tulis("gudang_v12.csv", "kabel,14;sensor,22;modul,9")
takdir.soft mentah = baca("gudang_v12.csv")
takdir.soft catatan = pecah_teks(mentah, ";")

takdir.soft total_stok = 0
takdir.soft i = 1
siklus selama i <= panjang(catatan) maka
    takdir.soft kolom = pecah_teks(catatan[i], ",")
    takdir.soft nama = kolom[1] |> huruf_besar()
    takdir.soft qty = ke_angka(kolom[2])
    total_stok = total_stok + qty
    ketik("Item=" + nama + " Stok=" + qty)
    i = i + 1
putus

ekspor({ "jumlah_sku": panjang(catatan), "total_stok": total_stok }, "gudang_v12.imah")
ketik("ETL Selesai total_stok=" + total_stok)
pergi`,
  },
  {
    key: 'v12_cg_14_http_webhook_retry',
    title: {
      id: 'Pengirim Webhook HTTP dengan ambil(), setor(), dan Pencatat waktu()',
      en: 'HTTP Webhook Dispatcher with ambil(), setor(), and waktu() Telemetry',
      ja: 'ambil()・setor()・waktu() による HTTP Webhook 送信クライアント',
      es: 'Despachador HTTP Webhook con ambil(), setor() y Telemetría waktu()',
      fr: 'Client Webhook HTTP avec ambil(), setor() et Mesure waktu()',
      de: 'HTTP-Webhook-Client mit ambil(), setor() und waktu()-Messung',
      zh: '结合 ambil()、setor() 与 waktu() 的 HTTP Webhook 发送器',
      ko: 'ambil()·setor()·waktu() 기반 HTTP 웹훅 발송기',
      ar: 'مُرسل Webhook عبر HTTP باستخدام ambil() و setor() و waktu()',
      jv: 'Pengirim Webhook HTTP nganggo ambil(), setor(), lan waktu()',
      su: 'Pangirim Webhook HTTP maké ambil(), setor(), jeung waktu()',
      hi: 'ambil(), setor() और waktu() टेलीमेट्री के साथ HTTP वेबहुक डिस्पैचर',
    },
    prompt: {
      id: 'Buat program UNUL yang memanggil endpoint health-check lewat ambil(), mengirim payload JSON memakai setor(), dan mengukur cap waktu memakai waktu() dengan penanganan kesalahan Hukum Tabu.',
      en: 'Write a UNUL program checking health via ambil(), posting a JSON payload via setor(), and timestamping execution via waktu() wrapped in coba/tabu/pasrah.',
      ja: 'ambil() でヘルスチェックを行い、setor() で JSON 送信し、waktu() でタイムスタンプを記録する耐障害 UNUL コードを書いてください。',
      es: 'Escribe un programa UNUL que consulte salud con ambil(), envíe JSON con setor() y registre el tiempo con waktu() dentro de coba/tabu/pasrah.',
      fr: 'Écris un programme UNUL testant la santé via ambil(), envoyant un JSON via setor() et horodatant via waktu() sous coba/tabu/pasrah.',
      de: 'Schreibe ein UNUL-Programm mit ambil() Health-Check, setor() JSON-POST und waktu()-Zeitstempel in coba/tabu/pasrah.',
      zh: '编写 UNUL 程序：用 ambil() 检查健康状态，用 setor() 发送 JSON 负载，并用 waktu() 记录时间戳，外层包裹 coba/tabu/pasrah。',
      ko: 'ambil()로 헬스 체크하고 setor()로 JSON을 전송하며 waktu()로 시각을 기록하는 UNUL 코드를 coba/tabu/pasrah로 감싸 작성하세요.',
      ar: 'اكتب برنامج UNUL يفحص الجاهزية عبر ambil() ويرسل JSON عبر setor() ويسجل الوقت عبر waktu() داخل coba/tabu/pasrah.',
      jv: 'Gawekna program UNUL sing ngecek API nganggo ambil(), ngirim JSON nganggo setor(), lan nyathet waktu() ing njero coba/tabu/pasrah.',
      su: 'Jieun program UNUL anu mariksa API maké ambil(), ngirim JSON maké setor(), jeung nyatet waktu() dina jero coba/tabu/pasrah.',
      hi: 'ambil() से हेल्थ चेक, setor() से JSON भेजने और waktu() रिकॉर्ड करने वाला coba/tabu/pasrah सुरक्षित UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Enki C menggunakan kata kunci bawaan `ambil(url)` untuk HTTP GET dan `setor(url, payload)` untuk HTTP POST (bukan `kirim()`), dibungkus `coba ... tabu melanggar e maka ... pasrah`.',
      en: 'Uses real Enki C built-ins `ambil(url)` (GET) and `setor(url, payload)` (POST) wrapped inside `coba ... tabu melanggar e maka ... pasrah`.',
      ja: 'Enki C の実関数 `ambil(url)`（GET）と `setor(url, payload)`（POST）を `coba/tabu/pasrah` で保護しています。',
      es: 'Usa las funciones reales de Enki C `ambil(url)` y `setor(url, payload)` protegidas con `coba/tabu/pasrah`.',
      fr: 'Utilise les primitives réelles `ambil(url)` et `setor(url, payload)` encadrées par `coba/tabu/pasrah`.',
      de: 'Verwendet die echten Enki-C-Funktionen `ambil(url)` und `setor(url, payload)` im `coba/tabu/pasrah`-Block.',
      zh: '使用 Enki C 真实的 `ambil(url)`（GET）与 `setor(url, payload)`（POST），并由 `coba/tabu/pasrah` 兜底。',
      ko: '실제 Enki C 내장 함수 `ambil(url)`과 `setor(url, payload)`를 `coba/tabu/pasrah`로 감쌉니다.',
      ar: 'يستخدم الدوال الحقيقية `ambil(url)` و `setor(url, payload)` داخل حماية `coba/tabu/pasrah`.',
      jv: 'Nganggo fungsi asli Enki C `ambil(url)` lan `setor(url, payload)` sing dijaga `coba/tabu/pasrah`.',
      su: 'Maké fungsi asli Enki C `ambil(url)` jeung `setor(url, payload)` anu ditangtayungan `coba/tabu/pasrah`.',
      hi: 'यह असली Enki C बिल्ट-इन `ambil(url)` और `setor(url, payload)` को `coba/tabu/pasrah` में सुरक्षित करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-http-webhook',
    unulCode: `datang
untuk array.dinamis

takdir.soft mulai = waktu()
coba maka
    takdir.soft cek = ambil("https://api.contoh.local/health")
    takdir.soft muatan = "{\\"event\\":\\"deploy_ok\\",\\"ts\\":" + mulai + "}"
    takdir.soft respon = setor("https://api.contoh.local/webhook", muatan)
    ketik("Health=" + cek)
    ketik("Webhook=" + respon)
tabu melanggar e maka
    ketik("Jaringan tertahan: " + e)
pasrah
ketik("Timestamp=" + mulai)
pergi`,
  },
  {
    key: 'v12_cg_15_tui_ansi_dashboard',
    title: {
      id: 'Dasbor Terminal TUI Berwarna dengan layar_kursor dan layar_cetak',
      en: 'Colored TUI Terminal Dashboard with layar_kursor and layar_cetak',
      ja: 'layar_kursor と layar_cetak によるカラー TUI 端末ダッシュボード',
      es: 'Panel TUI en Terminal con layar_kursor y layar_cetak',
      fr: 'Tableau de Bord TUI Coloré avec layar_kursor et layar_cetak',
      de: 'Farbiges TUI-Terminal-Dashboard mit layar_kursor und layar_cetak',
      zh: '使用 layar_kursor 与 layar_cetak 的彩色 TUI 终端仪表盘',
      ko: 'layar_kursor와 layar_cetak 기반 컬러 TUI 터미널 대시보드',
      ar: 'لوحة تحكم طرفية TUI ملونة باستخدام layar_kursor و layar_cetak',
      jv: 'Dasbor Terminal TUI nganggo layar_kursor lan layar_cetak',
      su: 'Dasbor Términal TUI maké layar_kursor jeung layar_cetak',
      hi: 'layar_kursor और layar_cetak के साथ रंगीन TUI टर्मिनल डैशबोर्ड',
    },
    prompt: {
      id: 'Buat program UNUL TUI yang merender header dan 3 metrik sistem ke terminal menggunakan layar_bersih(), layar_kursor(x, y), dan layar_cetak(x, y, teks, warna) lalu mencetak ringkasan bersih.',
      en: 'Write a UNUL TUI script rendering a header and 3 system metrics using layar_bersih(), layar_kursor(x, y), and layar_cetak(x, y, text, color).',
      ja: 'layar_bersih()・layar_kursor(x, y)・layar_cetak(x, y, 文字列, 色) を使って3つのシステム指標を表示する UNUL TUI スクリプトを書いてください。',
      es: 'Escribe un script TUI en UNUL que dibuje un encabezado y 3 métricas con layar_bersih(), layar_kursor() y layar_cetak(x, y, texto, color).',
      fr: 'Écris un script TUI UNUL affichant un en-tête et 3 métriques avec layar_bersih(), layar_kursor() et layar_cetak(x, y, texte, couleur).',
      de: 'Schreibe ein UNUL-TUI-Skript mit layar_bersih(), layar_kursor() und layar_cetak(x, y, text, farbe) für 3 Systemmetriken.',
      zh: '编写 UNUL TUI 脚本，使用 layar_bersih()、layar_kursor() 和 layar_cetak(x, y, 文本, 颜色) 渲染标题与 3 项系统指标。',
      ko: 'layar_bersih(), layar_kursor(), layar_cetak(x, y, 텍스트, 색상)으로 헤더와 3개 시스템 지표를 출력하는 UNUL TUI 스크립트를 작성하세요.',
      ar: 'اكتب سكربت TUI بلغة UNUL يعرض عنوانًا و3 مقاييس للنظام عبر layar_bersih() و layar_kursor() و layar_cetak(x, y, teks, warna).',
      jv: 'Gawekna program TUI UNUL sing nampilake header lan 3 metrik nganggo layar_bersih(), layar_kursor(), lan layar_cetak(x, y, teks, warna).',
      su: 'Jieun program TUI UNUL pikeun nampilkeun header jeung 3 métrik maké layar_bersih(), layar_kursor(), jeung layar_cetak(x, y, teks, warna).',
      hi: 'layar_bersih(), layar_kursor() और layar_cetak(x, y, teks, warna) से 3 सिस्टम मीट्रिक दिखाने वाला UNUL TUI स्क्रिप्ट लिखें।',
    },
    intro: {
      id: 'Memanfaatkan fungsi TUI native `layar_bersih()`, `layar_kursor()`, dan `layar_cetak(x, y, teks, warna)` dari `tui_renderer.c` yang aman dijalankan baik di TTY maupun terminal non-interaktif.',
      en: 'Uses native `tui_renderer.c` helpers `layar_bersih()`, `layar_kursor()`, and `layar_cetak(x, y, text, color)` safely across terminals.',
      ja: '`tui_renderer.c` のネイティブ TUI 関数 `layar_bersih()`・`layar_kursor()`・`layar_cetak()` でカラー付きステータス盤を描画します。',
      es: 'Emplea `layar_bersih()`, `layar_kursor()` y `layar_cetak()` nativos de `tui_renderer.c` para dibujar un panel ANSI limpio.',
      fr: 'S’appuie sur `layar_bersih()`, `layar_kursor()` et `layar_cetak()` de `tui_renderer.c` pour afficher un panneau ANSI structuré.',
      de: 'Nutzt `layar_bersih()`, `layar_kursor()` und `layar_cetak()` aus `tui_renderer.c` für ein sauberes ANSI-Dashboard.',
      zh: '调用 `tui_renderer.c` 原生 TUI 函数 `layar_bersih()`、`layar_kursor()` 与 `layar_cetak()` 渲染彩色终端面板。',
      ko: '`tui_renderer.c` 내장 TUI 함수 `layar_bersih()`, `layar_kursor()`, `layar_cetak()`으로 컬러 대시보드를 렌더링합니다.',
      ar: 'يستخدم دوال TUI الأصلية `layar_bersih()` و `layar_kursor()` و `layar_cetak()` من `tui_renderer.c`.',
      jv: 'Nganggo fungsi TUI asli `layar_bersih()`, `layar_kursor()`, lan `layar_cetak()` saka `tui_renderer.c`.',
      su: 'Maké fungsi TUI asli `layar_bersih()`, `layar_kursor()`, jeung `layar_cetak()` tina `tui_renderer.c`.',
      hi: '`tui_renderer.c` के मूल `layar_bersih()`, `layar_kursor()` और `layar_cetak()` फ़ंक्शनों से रंगीन डैशबोर्ड बनाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-tui-dashboard',
    unulCode: `datang
untuk array.dinamis

takdir.soft metrik = ["CPU: 18%", "RAM: 42%", "DISK: 61%"]
layar_bersih()
layar_cetak(1, 1, "=== MONITOR ENKI TUI ===", "hijau")

takdir.soft i = 1
siklus selama i <= panjang(metrik) maka
    layar_cetak(2, i + 2, "- " + metrik[i], "putih")
    i = i + 1
putus

layar_kursor(1, 7)
ketik("Status: OK")
pergi`,
  },
  {
    key: 'v12_cg_16_tri_interface_otim_snul',
    title: {
      id: 'Blueprint Formulir Tri-Interface (main.unul + form.otim + tema.snul)',
      en: 'Tri-Interface Form Blueprint (main.unul + form.otim + tema.snul)',
      ja: 'トライインターフェース設計（main.unul + form.otim + tema.snul）',
      es: 'Plano Tri-Interfaz de Formulario (main.unul + form.otim + tema.snul)',
      fr: 'Plan Tri-Interface Formulaire (main.unul + form.otim + tema.snul)',
      de: 'Tri-Interface-Formular-Blueprint (main.unul + form.otim + tema.snul)',
      zh: '三端合一表单蓝图（main.unul + form.otim + tema.snul）',
      ko: '트리-인터페이스 폼 블루프린트 (main.unul + form.otim + tema.snul)',
      ar: 'مخطط نموذج ثلاثي الواجهات (main.unul + form.otim + tema.snul)',
      jv: 'Blueprint Formulir Tri-Interface (main.unul + form.otim + tema.snul)',
      su: 'Blueprint Formulir Tri-Interface (main.unul + form.otim + tema.snul)',
      hi: 'त्रि-इंटरफ़ेस फ़ॉर्म ब्लूप्रिंट (main.unul + form.otim + tema.snul)',
    },
    prompt: {
      id: 'Buat paket proyek UNUL lengkap berisi form.otim (batas #!datang...pergi!#), tema.snul (selector @id), dan main.unul yang memvalidasi data formulir serta mengekspornya ke .imah.',
      en: 'Create a complete UNUL tri-interface bundle containing form.otim (#!datang...pergi!#), tema.snul (@id selectors), and main.unul validating form fields and exporting to .imah.',
      ja: 'form.otim（#!datang...pergi!#）、tema.snul（@id セレクタ）、および入力検証と .imah 保存を行う main.unul の一式を作成してください。',
      es: 'Crea un paquete UNUL con form.otim (#!datang...pergi!#), tema.snul (selectores @id) y main.unul validando campos y exportando a .imah.',
      fr: 'Crée un projet UNUL complet avec form.otim (#!datang...pergi!#), tema.snul (sélecteurs @id) et main.unul validant et exportant en .imah.',
      de: 'Erstelle ein vollständiges UNUL-Paket aus form.otim (#!datang...pergi!#), tema.snul (@id-Selektoren) und main.unul mit Validierung und .imah-Export.',
      zh: '创建完整的 UNUL 三端项目包，包含 form.otim（#!datang...pergi!#）、tema.snul（@id 选择器）和校验导出 .imah 的 main.unul。',
      ko: 'form.otim(#!datang...pergi!#), tema.snul(@id 선택자), 입력 검증 및 .imah 저장을 수행하는 main.unul 패키지를 작성하세요.',
      ar: 'أنشئ حزمة UNUL كاملة تضم form.otim و tema.snul و main.unul للتحقق من الحقول وتصديرها إلى .imah.',
      jv: 'Gawekna paket proyek UNUL isi form.otim, tema.snul, lan main.unul kanggo validasi formulir lan ekspor menyang .imah.',
      su: 'Jieun pakét proyék UNUL eusi form.otim, tema.snul, jeung main.unul pikeun validasi formulir sarta ékspor ka .imah.',
      hi: 'form.otim (#!datang...pergi!#), tema.snul (@id चयनकर्ता) और .imah निर्यात करने वाले main.unul का पूर्ण UNUL पैकेज बनाएँ।',
    },
    intro: {
      id: 'Struktur UI memakai `#!datang ... pergi!#` di `form.otim`, gaya memakai selector `@id` di `tema.snul`, dan logika CLI/headless di `main.unul` dapat langsung dijalankan tanpa jendela GUI.',
      en: 'Declares layout inside `#!datang ... pergi!#` in `form.otim`, styles via `@id` in `tema.snul`, and headless-safe validation + `.imah` export in `main.unul`.',
      ja: '`form.otim` の `#!datang ... pergi!#` と `tema.snul` の `@id` スタイルに合わせ、`main.unul` で検証と `.imah` 出力を行います。',
      es: 'Define la vista en `form.otim`, los estilos `@id` en `tema.snul` y la validación + exportación `.imah` en `main.unul`.',
      fr: 'Définit la mise en page dans `form.otim`, les styles `@id` dans `tema.snul` et la validation `.imah` dans `main.unul`.',
      de: 'Definiert das Layout in `form.otim`, `@id`-Stile in `tema.snul` und die Validierung plus `.imah`-Export in `main.unul`.',
      zh: '在 `form.otim` 声明布局、在 `tema.snul` 编写 `@id` 样式，并由 `main.unul` 执行校验与 `.imah` 导出。',
      ko: '`form.otim` 레이아웃, `tema.snul` `@id` 스타일, `main.unul` 검증 및 `.imah` 저장을 하나로 구성합니다.',
      ar: 'يفصل الهيكل في `form.otim` والأنماط في `tema.snul` ومنطق التحقق والتصدير في `main.unul`.',
      jv: 'Struktur UI ing `form.otim`, gaya `@id` ing `tema.snul`, lan logika validasi ing `main.unul`.',
      su: 'Struktur UI dina `form.otim`, gaya `@id` dina `tema.snul`, jeung logika validasi dina `main.unul`.',
      hi: '`form.otim` में लेआउट, `tema.snul` में `@id` स्टाइल और `main.unul` में वैलिडेशन व `.imah` निर्यात रखा गया है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-otim-snul-form',
    extraFiles: [
      {
        filename: 'form.otim',
        lang: 'xml',
        content: `#!datang
<wadah id="akar_form" arah="kolom">
    <judul id="judul_form">PENDAFTARAN NODE UNUL</judul>
    <masukan id="inp_nama" placeholder="Nama operator" />
    <masukan id="inp_wilayah" placeholder="Kode wilayah" />
    <tombol id="btn_simpan">SIMPAN KE .IMAH</tombol>
</wadah>
pergi!#`,
      },
      {
        filename: 'tema.snul',
        lang: 'css',
        content: `@akar_form { latar: #0F172AFF; susunan: kolom; jarak: 12; ruang_dalam: 16; }
@judul_form { warna: #34D399FF; ukuran_huruf: 20; }
@btn_simpan { latar: #059669FF; warna: #FFFFFFFF; ruang_dalam: 10; }`,
      },
    ],
    unulCode: `datang
untuk array.dinamis

ciptakan fungsi validasi_form(nama, wilayah) maka
    jika panjang(nama) < 3 maka
        pulang "NAMA_TERLALU_PENDEK"
    putus
    jika panjang(wilayah) < 2 maka
        pulang "WILAYAH_KOSONG"
    putus
    pulang "SAH"
putus

takdir.soft nama = "Bima"
takdir.soft wilayah = "ID-JKT"
takdir.soft status = validasi_form(nama, wilayah)

jika status == "SAH" maka
    ekspor({ "nama": nama, "wilayah": wilayah, "status": status }, "registrasi_v12.imah")
putus
ketik("Validasi=" + status)
pergi`,
  },
  {
    key: 'v12_cg_17_static_arena_ku_ko_inspector',
    title: {
      id: 'Inspektor Kunci & Nilai Objek Aman di Arena Statis (ku() + ko())',
      en: 'Static-Arena Object Key & Value Inspector (ku() + ko())',
      ja: '静的アリーナ安全なオブジェクト検査器（ku() + ko()）',
      es: 'Inspector Seguro de Claves y Valores en Arena Estática (ku() + ko())',
      fr: 'Inspecteur d’Objets en Arène Statique Sûre (ku() + ko())',
      de: 'Statischer Arena-Objektinspektor mit ku() und ko()',
      zh: '静态内存池安全对象键值检查器（ku() + ko()）',
      ko: '정적 아레나 안전 객체 키·값 검사기 (ku() + ko())',
      ar: 'فاحص مفاتيح وقيم الكائنات بأمان في الساحة الساكنة (ku() + ko())',
      jv: 'Inspektor Kunci lan Nilai Objek Aman ing Arena Statis (ku() + ko())',
      su: 'Inspéktor Konci jeung Nilai Objék Aman dina Aréna Statis (ku() + ko())',
      hi: 'स्टैटिक एरीना में सुरक्षित ऑब्जेक्ट कुंजी-मान निरीक्षक (ku() + ko())',
    },
    prompt: {
      id: 'Buat program UNUL yang menginspeksi seluruh kunci dan nilai sebuah objek konfigurasi menggunakan ku(obj) dan ko(obj) secara aman pada mode untuk array.statis (hindari BUG-ENKI-19).',
      en: 'Write a UNUL script inspecting all keys and values of a config object via ku(obj) and ko(obj) safely under untuk array.statis (avoiding BUG-ENKI-19).',
      ja: 'BUG-ENKI-19 を回避するため untuk array.statis 単独モードで ku(obj) と ko(obj) を使いオブジェクトを検査する UNUL コードを書いてください。',
      es: 'Escribe un script UNUL que inspeccione claves y valores con ku(obj) y ko(obj) bajo untuk array.statis (evitando BUG-ENKI-19).',
      fr: 'Écris un script UNUL inspectant clés et valeurs via ku(obj) et ko(obj) sous untuk array.statis seul (évitant BUG-ENKI-19).',
      de: 'Schreibe ein UNUL-Skript, das ku(obj) und ko(obj) sicher unter untuk array.statis einsetzt (ohne BUG-ENKI-19).',
      zh: '编写 UNUL 脚本，在 untuk array.statis 模式下安全使用 ku(obj) 与 ko(obj) 遍历配置对象键值，规避 BUG-ENKI-19。',
      ko: 'BUG-ENKI-19를 피하기 위해 untuk array.statis 모드에서 ku(obj)와 ko(obj)로 객체의 키와 값을 검사하는 UNUL 코드를 작성하세요.',
      ar: 'اكتب سكربت UNUL يفحص مفاتيح وقيم كائن عبر ku(obj) و ko(obj) تحت وضع untuk array.statis بأمان (تجنبًا لـ BUG-ENKI-19).',
      jv: 'Gawekna skrip UNUL sing mriksa kunci lan isi objek nganggo ku(obj) lan ko(obj) ing mode untuk array.statis (hindari BUG-ENKI-19).',
      su: 'Jieun skrip UNUL anu mariksa konci jeung eusi objék maké ku(obj) jeung ko(obj) dina modeu untuk array.statis (hindarkeun BUG-ENKI-19).',
      hi: 'BUG-ENKI-19 से बचते हुए untuk array.statis मोड में ku(obj) और ko(obj) से ऑब्जेक्ट की जांच करने वाला UNUL प्रोग्राम लिखें।',
    },
    intro: {
      id: 'Skrip hanya mengaktifkan `untuk array.statis` (tanpa `untuk array.dinamis`) sehingga pointer hasil `ku(cfg)` dan `ko(cfg)` tetap selaras dengan Arena Statis 5 MB dan tidak memicu `BUG-ENKI-19`.',
      en: 'Enables strictly `untuk array.statis` (never mixed with `untuk array.dinamis`), keeping `ku(cfg)` and `ko(cfg)` 100% crash-free against `BUG-ENKI-19`.',
      ja: '`untuk array.statis` のみを指定し、`ku(cfg)` と `ko(cfg)` が `BUG-ENKI-19` の不正解放を起こさないようにします。',
      es: 'Activa exclusivamente `untuk array.statis` para que `ku(cfg)` y `ko(cfg)` nunca disparen `BUG-ENKI-19`.',
      fr: 'Active exclusivement `untuk array.statis`, évitant tout crash `BUG-ENKI-19` sur `ku(cfg)` et `ko(cfg)`.',
      de: 'Verwendet ausschließlich `untuk array.statis`, sodass `ku(cfg)` und `ko(cfg)` kein `BUG-ENKI-19` auslösen.',
      zh: '仅启用 `untuk array.statis`，确保 `ku(cfg)` 与 `ko(cfg)` 不会触发 `BUG-ENKI-19` 异常释放。',
      ko: '`untuk array.statis`만 활성화해 `ku(cfg)`와 `ko(cfg)`에서 `BUG-ENKI-19`가 발생하지 않게 합니다.',
      ar: 'يفعّل `untuk array.statis` وحده لتفادي خطأ `BUG-ENKI-19` عند استدعاء `ku(cfg)` و `ko(cfg)`.',
      jv: 'Mung ngaktifake `untuk array.statis` supaya `ku(cfg)` lan `ko(cfg)` aman saka `BUG-ENKI-19`.',
      su: 'Ngan ngaktipkeun `untuk array.statis` sangkan `ku(cfg)` jeung `ko(cfg)` aman tina `BUG-ENKI-19`.',
      hi: 'केवल `untuk array.statis` सक्रिय रखा गया है ताकि `ku(cfg)` और `ko(cfg)` `BUG-ENKI-19` से सुरक्षित रहें।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-static-ku-ko',
    unulCode: `datang
untuk array.statis

takdir.soft cfg = { "host": "127.0.0.1", "port": 3000, "tls": "aktif" }
takdir.soft daftar_kunci = ku(cfg)

takdir.soft i = 1
siklus selama i <= panjang(daftar_kunci) maka
    ketik("Kunci#" + i + " => " + daftar_kunci[i])
    i = i + 1
putus
ketik("Endpoint=" + cfg.host + ":" + cfg.port + " tls=" + cfg.tls)
pergi`,
  },
  {
    key: 'v12_cg_18_multi_module_pricing_engine',
    title: {
      id: 'Mesin Harga Multi-Modul (.unll Diskon + .unll Ongkir)',
      en: 'Multi-Module Order Pricing Engine (Discount + Shipping .unll)',
      ja: '複数 .unll モジュール連携による注文価格計算エンジン',
      es: 'Motor Multimódulo de Precios (Descuento + Envío .unll)',
      fr: 'Moteur de Tarification Multi-Modules (.unll Remise + Livraison)',
      de: 'Multi-Modul-Preis-Engine (Rabatt- & Versand-.unll)',
      zh: '多模块订单计价引擎（折扣与运费 .unll 模块组合）',
      ko: '다중 .unll 모듈 주문 가격 계산 엔진 (할인 + 배송비)',
      ar: 'محرك تسعير طلبات متعدد الوحدات (.unll للخصم والشحن)',
      jv: 'Mesin Rega Multi-Modul (.unll Diskon + .unll Ongkir)',
      su: 'Mesin Harga Multi-Modul (.unll Diskon + .unll Ongkir)',
      hi: 'मल्टी-मॉड्यूल ऑर्डर प्राइसिंग इंजन (छूट + शिपिंग .unll)',
    },
    prompt: {
      id: 'Buat sistem perhitungan harga keranjang di UNUL yang mengimpor dua modul pustaka terpisah (lib/diskon_v12.unll dan lib/ongkir_v12.unll) memakai sowan dan menghitung total bayar bersih.',
      en: 'Build a UNUL cart pricing engine importing two separate library modules (lib/diskon_v12.unll and lib/ongkir_v12.unll) via sowan to compute net payable total.',
      ja: '2つの別モジュール（lib/diskon_v12.unll・lib/ongkir_v12.unll）を sowan で読み込み最終支払額を算出する UNUL コードを作成してください。',
      es: 'Crea un motor de precios en UNUL que importe lib/diskon_v12.unll y lib/ongkir_v12.unll vía sowan para calcular el total neto.',
      fr: 'Crée un moteur de prix UNUL important lib/diskon_v12.unll et lib/ongkir_v12.unll via sowan pour calculer le net à payer.',
      de: 'Erstelle eine UNUL-Preis-Engine, die lib/diskon_v12.unll und lib/ongkir_v12.unll per sowan einbindet.',
      zh: '编写 UNUL 购物车计价程序，通过 sowan 引入 lib/diskon_v12.unll 和 lib/ongkir_v12.unll 两个独立模块计算净应付额。',
      ko: 'lib/diskon_v12.unll과 lib/ongkir_v12.unll 두 모듈을 sowan으로 불러와 최종 결제액을 계산하는 UNUL 프로그램을 작성하세요.',
      ar: 'أنشئ محرك تسعير بلغة UNUL يستورد وحدتين مستقلتين (lib/diskon_v12.unll و lib/ongkir_v12.unll) عبر sowan لحساب الإجمالي الصافي.',
      jv: 'Gawekna sistem rega keranjang ing UNUL sing nganggo rong modul lib/diskon_v12.unll lan lib/ongkir_v12.unll liwat sowan.',
      su: 'Jieun sistem itungan harga karanjang dina UNUL anu ngimpor lib/diskon_v12.unll jeung lib/ongkir_v12.unll maké sowan.',
      hi: 'दो अलग मॉड्यूल (lib/diskon_v12.unll और lib/ongkir_v12.unll) को sowan से जोड़कर शुद्ध देय राशि निकालने वाला UNUL इंजन बनाएँ।',
    },
    intro: {
      id: 'Menunjukkan arsitektur modular bersih: setiap berkas `.unll` hanya berisi fungsi murni (tanpa `datang...pergi`), lalu digabung di `main.unul`.',
      en: 'Follows clean UNUL modularity: `.unll` library files declare pure functions only (never `datang...pergi`) and are composed in `main.unul`.',
      ja: '各 `.unll` には `datang...pergi` を書かず純粋関数のみ定義し、`main.unul` から `sowan` で合成します。',
      es: 'Cada `.unll` contiene solo funciones puras sin `datang...pergi`, integrándose luego en `main.unul`.',
      fr: 'Chaque `.unll` ne contient que des fonctions pures (sans `datang...pergi`), composées dans `main.unul`.',
      de: 'Jede `.unll`-Datei enthält nur reine Funktionen (ohne `datang...pergi`), die in `main.unul` kombiniert werden.',
      zh: '每个 `.unll` 仅定义纯函数（不含 `datang...pergi`），由 `main.unul` 通过 `sowan` 组合调用。',
      ko: '각 `.unll` 파일은 `datang...pergi` 없이 순수 함수만 선언하고 `main.unul`에서 조합합니다.',
      ar: 'يحتوي كل ملف `.unll` على دوال نقية فقط دون `datang...pergi` ثم تُركّب داخل `main.unul`.',
      jv: 'Saben berkas `.unll` mung isi fungsi murni tanpa `datang...pergi`, banjur digabung ing `main.unul`.',
      su: 'Unggal berkas `.unll` ngan eusi fungsi murni tanpa `datang...pergi`, tuluy dihijikeun dina `main.unul`.',
      hi: 'हर `.unll` फ़ाइल में केवल शुद्ध फ़ंक्शन (`datang...pergi` के बिना) होते हैं जिन्हें `main.unul` में जोड़ा जाता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-multi-unll-pricing',
    extraFiles: [
      {
        filename: 'lib/diskon_v12.unll',
        lang: 'unul',
        content: `^^ lib/diskon_v12.unll — Hitung potongan belanja
ciptakan fungsi potong_harga(total, member) maka
    jika member == 1 dan total >= 500000 maka
        pulang bulatkan(total * 0.15)
    lain jika total >= 300000 maka
        pulang bulatkan(total * 0.08)
    lain maka
        pulang 0
    putus
putus`,
      },
      {
        filename: 'lib/ongkir_v12.unll',
        lang: 'unul',
        content: `^^ lib/ongkir_v12.unll — Hitung ongkos kirim per kilogram
ciptakan fungsi hitung_ongkir(berat_kg, zona) maka
    takdir.soft tarif = 12000
    jika zona == "LUAR" maka
        tarif = 22000
    putus
    pulang berat_kg * tarif
putus`,
      },
    ],
    unulCode: `datang
untuk array.dinamis
sowan "lib/diskon_v12.unll"
sowan "lib/ongkir_v12.unll"

takdir.soft subtotal = 640000
takdir.soft diskon = potong_harga(subtotal, 1)
takdir.soft ongkir = hitung_ongkir(2, "DALAM")
takdir.soft bersih = subtotal - diskon + ongkir

ketik("Subtotal=" + subtotal + " Diskon=" + diskon + " Ongkir=" + ongkir + " Bayar=" + bersih)
pergi`,
  },
  {
    key: 'v12_cg_19_token_bucket_rate_limiter',
    title: {
      id: 'Simulasi Token Bucket Rate Limiter & Pelacak Kuota API',
      en: 'Token Bucket Rate Limiter & API Quota Tracker',
      ja: 'トークンバケット方式レートリミッターと API クォータ管理',
      es: 'Limitador de Tasa Token Bucket y Rastreador de Cuota API',
      fr: 'Limiteur de Débit Token Bucket et Suivi de Quota API',
      de: 'Token-Bucket-Rate-Limiter & API-Kontingent-Tracker',
      zh: '令牌桶限流器与 API 配额追踪模拟',
      ko: '토큰 버킷 속도 제한기 및 API 할당량 추적기',
      ar: 'مُحدّد معدل الطلبات (Token Bucket) ومتتبع حصة API',
      jv: 'Simulasi Token Bucket Rate Limiter lan Pelacak Kuota API',
      su: 'Simulasi Token Bucket Rate Limiter jeung Panglacak Kuota API',
      hi: 'टोकन बकेट रेट लिमिटर और API कोटा ट्रैकर',
    },
    prompt: {
      id: 'Tulis simulasi rate limiter token-bucket di UNUL yang memproses 6 permintaan dengan biaya token berbeda, mengisi ulang token per siklus, dan menghitung permintaan yang lolos vs ditolak.',
      en: 'Write a token-bucket rate limiter simulation in UNUL processing 6 requests of varying token costs, refilling tokens per tick, and counting allowed vs throttled calls.',
      ja: 'コストの異なる6件のリクエストをトークンバケット方式で処理し、補充しながら許可数と制限数を集計する UNUL コードを書いてください。',
      es: 'Escribe una simulación de rate limiter token-bucket en UNUL para 6 solicitudes con costos variables, recarga periódica y conteo de aceptadas vs limitadas.',
      fr: 'Écris une simulation de limiteur token-bucket en UNUL traitant 6 requêtes de coûts variés avec recharge et comptage acceptées/refusées.',
      de: 'Schreibe eine Token-Bucket-Rate-Limiter-Simulation in UNUL für 6 Anfragen mit Nachfüllung und Zählung.',
      zh: '编写 UNUL 令牌桶限流模拟程序，处理 6 个不同开销的请求并按周期补充令牌，统计放行与限流次数。',
      ko: '비용이 다른 6개 요청을 토큰 버킷으로 처리하고 주기적 리필과 허용/차단 횟수를 집계하는 UNUL 코드를 작성하세요.',
      ar: 'اكتب محاكاة محدد معدل الطلبات Token Bucket في UNUL لستة طلبات بتكاليف متغيرة مع إعادة تعبئة وحساب المقبول والمرفوض.',
      jv: 'Tulis simulasi rate limiter token-bucket ing UNUL kanggo 6 panyuwunan kanthi isi ulang token lan ngitung sing lolos utawa ditolak.',
      su: 'Tulis simulasi rate limiter token-bucket dina UNUL pikeun 6 paménta kalawan ngeusian ulang token sarta ngitung anu lolos jeung ditolak.',
      hi: 'UNUL में 6 अनुरोधों के लिए टोकन-बकेट रेट लिमिटर सिमुलेशन लिखें जो रीफिल करे और अनुमत बनाम अवरुद्ध अनुरोध गिने।',
    },
    intro: {
      id: 'Memakai kondisi datar tanpa tanda kurung luar (`BUG-ENKI-23`) dan objek status kuota yang diperbarui secara deterministik.',
      en: 'Uses flat comparisons without outer parentheses (`BUG-ENKI-23`) and deterministic token replenishment up to bucket capacity.',
      ja: '括弧なし比較式（`BUG-ENKI-23` 対策）と上限キャップ付きトークン補充で決定的に動作します。',
      es: 'Usa comparaciones planas sin paréntesis (`BUG-ENKI-23`) y recarga acotada al tope del cubo.',
      fr: 'Utilise des comparaisons sans parenthèses (`BUG-ENKI-23`) et un rechargement plafonné à la capacité.',
      de: 'Nutzt flache Vergleiche ohne Klammern (`BUG-ENKI-23`) und kapazitätsbegrenztes Nachfüllen.',
      zh: '采用无外层括号的扁平比较（规避 `BUG-ENKI-23`），并限制令牌不超过桶容量上限。',
      ko: '괄호 없는 비교식(`BUG-ENKI-23` 회피)과 최대 용량 상한을 둔 토큰 리필을 구현합니다.',
      ar: 'يستخدم مقارنات مسطحة دون أقواس (`BUG-ENKI-23`) وإعادة تعبئة محصورة بسعة الدلو.',
      jv: 'Nganggo bandhingan datar tanpa kurung (`BUG-ENKI-23`) lan ngisi ulang token nganti wates kapasitas.',
      su: 'Maké babandingan datar tanpa kurung (`BUG-ENKI-23`) jeung ngeusian token tepi ka wates kapasitas.',
      hi: 'यह कोष्ठक-रहित तुलना (`BUG-ENKI-23` बचाव) और अधिकतम क्षमता तक टोकन रीफिल लागू करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-token-bucket',
    unulCode: `datang
untuk array.dinamis

takdir.soft kapasitas = 10
takdir.soft token = 6
takdir.soft biaya = [3, 4, 2, 5, 2, 3]
takdir.soft lolos = 0
takdir.soft ditolak = 0
takdir.soft i = 1

siklus selama i <= panjang(biaya) maka
    takdir.soft perlu = biaya[i]
    jika token >= perlu maka
        token = token - perlu
        lolos = lolos + 1
        ketik("Req#" + i + " LOLOS sisa=" + token)
    lain maka
        ditolak = ditolak + 1
        ketik("Req#" + i + " DITOLAK sisa=" + token)
    putus
    token = token + 2
    jika token > kapasitas maka
        token = kapasitas
    putus
    i = i + 1
putus

ketik("Ringkasan: lolos=" + lolos + " ditolak=" + ditolak)
pergi`,
  },
  {
    key: 'v12_cg_20_diagnostic_eval_ubah_audit',
    title: {
      id: 'Utilitas Diagnostik Lingkungan dengan eksekusi(), evaluasi(), Mutasi Properti Objek, dan debug()',
      en: 'Environment Diagnostics Utility with eksekusi(), evaluasi(), Direct Object Property Update, and debug()',
      ja: 'eksekusi()・evaluasi()・直接オブジェクトプロパティ更新・debug() による環境診断ユーティリティ',
      es: 'Utilidad de Diagnóstico con eksekusi(), evaluasi(), Actualización Directa de Propiedades y debug()',
      fr: 'Utilitaire de Diagnostic avec eksekusi(), evaluasi(), Mise à Jour Directe d’Objet et debug()',
      de: 'Diagnose-Werkzeug mit eksekusi(), evaluasi(), Direkter Objektaktualisierung und debug()',
      zh: '使用 eksekusi()、evaluasi()、对象属性直接更新与 debug() 的环境诊断工具',
      ko: 'eksekusi()·evaluasi()·객체 속성 직접 갱신·debug() 기반 환경 진단 유틸리티',
      ar: 'أداة تشخيص البيئة باستخدام eksekusi() و evaluasi() وتحديث خصائص الكائن مباشرة و debug()',
      jv: 'Utilitas Diagnostik Lingkungan nganggo eksekusi(), evaluasi(), Mutasi Properti Objek Langsung, lan debug()',
      su: 'Utilitas Diagnostik Lingkungan maké eksekusi(), evaluasi(), Mutasi Properti Objék Langsung, jeung debug()',
      hi: 'eksekusi(), evaluasi(), प्रत्यक्ष ऑब्जेक्ट प्रॉपर्टी अपडेट और debug() के साथ पर्यावरण निदान उपयोगिता',
    },
    prompt: {
      id: 'Buat alat diagnostik UNUL yang memeriksa jenis OS lewat eksekusi("uname -s"), mengevaluasi rumus string dinamis lewat evaluasi(), memperbarui properti status objek laporan secara langsung agar aman dari BUG-ENKI-26, dan menampilkan inspeksi struktur lewat debug().',
      en: 'Write a UNUL diagnostics tool probing OS via eksekusi("uname -s"), evaluating a dynamic arithmetic string via evaluasi(), updating the report object status property directly (safe from BUG-ENKI-26), and inspecting the summary with debug().',
      ja: 'eksekusi("uname -s") で OS を取得し、evaluasi() で数式評価、BUG-ENKI-26 を回避してレポートオブジェクトのステータスプロパティを直接更新し、debug() で構造体検査する UNUL 診断ツールを書いてください。',
      es: 'Escribe una herramienta diagnóstica en UNUL que consulte el SO con eksekusi("uname -s"), evalúe una expresión con evaluasi(), actualice directamente la propiedad de estado del objeto informe (a salvo de BUG-ENKI-26) e inspeccione con debug().',
      fr: 'Écris un outil de diagnostic UNUL interrogeant l’OS via eksekusi("uname -s"), évaluant une formule via evaluasi(), mettant à jour directement la propriété d’état de l’objet rapport (protégé contre BUG-ENKI-26) et inspectant via debug().',
      de: 'Schreibe ein UNUL-Diagnosetool mit eksekusi("uname -s"), evaluasi(), direkter Aktualisierung der Status-Eigenschaft des Berichtsobjekts (sicher vor BUG-ENKI-26) und debug().',
      zh: '编写 UNUL 诊断工具：用 eksekusi("uname -s") 探测系统，用 evaluasi() 计算表达式，直接更新报告对象属性（规避 BUG-ENKI-26），并用 debug() 检查结构。',
      ko: 'eksekusi("uname -s"), evaluasi(), BUG-ENKI-26을 회피하는 보고서 객체 속성 직접 갱신, debug()를 조합해 환경 진단 보고서를 출력하는 UNUL 도구를 작성하세요.',
      ar: 'اكتب أداة تشخيص بلغة UNUL تفحص النظام عبر eksekusi("uname -s") وتقيّم معادلة عبر evaluasi() وتحدّث خاصية حالة كائن التقرير مباشرة لتفادي BUG-ENKI-26 وتفحصه بـ debug().',
      jv: 'Gawekna alat diagnostik UNUL sing mriksa OS nganggo eksekusi("uname -s"), ngitung rumus nganggo evaluasi(), nganyari properti status objek laporan kanthi langsung supaya aman saka BUG-ENKI-26, lan mriksa nganggo debug().',
      su: 'Jieun pakakas diagnostik UNUL anu mariksa OS maké eksekusi("uname -s"), ngitung rumus maké evaluasi(), ngamutahirkeun properti status objék laporan sacara langsung sangkan aman tina BUG-ENKI-26, jeung mariksa ku debug().',
      hi: 'eksekusi("uname -s"), evaluasi(), BUG-ENKI-26 से सुरक्षित प्रत्यक्ष ऑब्जेक्ट प्रॉपर्टी अपडेट और debug() से सिस्टम जांचने वाला UNUL डायग्नोस्टिक टूल लिखें।',
    },
    intro: {
      id: 'Memanfaatkan utilitas sistem bawaan Enki C (`eksekusi`, `evaluasi`, `debug`) serta pembaruan langsung objek laporan (membangun ulang literal agar sinkron terhadap BUG-ENKI-26) untuk inspeksi runtime cepat.',
      en: 'Combines Enki C runtime utilities (`eksekusi`, `evaluasi`, `debug`) with direct object property updates (rebuilding the object literal cleanly to stay safe from BUG-ENKI-26) for zero-dependency inspection.',
      ja: 'Enki C 標準の診断関数（`eksekusi`・`evaluasi`・`debug`）と、BUG-ENKI-26 を回避する安全なオブジェクト再構築による直接プロパティ更新を組み合わせて実行環境を検査します。',
      es: 'Reúne utilidades nativas (`eksekusi`, `evaluasi`, `debug`) con actualización directa del objeto informe (reconstruyendo el literal para evitar BUG-ENKI-26) para inspección sin dependencias.',
      fr: 'Combine les utilitaires natifs (`eksekusi`, `evaluasi`, `debug`) avec une mise à jour directe des propriétés de l’objet (reconstruction du littéral sans risque face à BUG-ENKI-26) pour diagnostiquer l’environnement.',
      de: 'Kombiniert native Hilfsfunktionen (`eksekusi`, `evaluasi`, `debug`) mit direkter Objektaktualisierung (sichere Literal-Neuzuweisung gegen BUG-ENKI-26) zur Laufzeitdiagnose.',
      zh: '组合 `eksekusi`、`evaluasi`、`debug` 三个 Enki C 内置诊断能力，并通过直接重建对象字面量安全更新属性（规避 BUG-ENKI-26），进行无依赖巡检。',
      ko: '외부 의존성 없이 `eksekusi`, `evaluasi`, `debug` 내장 유틸리티와 BUG-ENKI-26에 안전한 객체 리터럴 직접 갱신 패턴으로 런타임을 점검합니다.',
      ar: 'يجمع بين الأدوات المدمجة (`eksekusi` و `evaluasi` و `debug`) وتحديث خصائص الكائن مباشرة عبر إعادة بناء الكائن بأمان ضد BUG-ENKI-26 لفحص بيئة التشغيل فورًا.',
      jv: 'Nggabungake alat bawaan Enki C (`eksekusi`, `evaluasi`, `debug`) lan mutasi properti objek langsung (mbangun ulang literal supaya aman saka BUG-ENKI-26) kanggo mriksa lingkungan runtime.',
      su: 'Ngagabungkeun pakakas bawaan Enki C (`eksekusi`, `evaluasi`, `debug`) jeung mutasi properti objék langsung (ngawangun deui literal sangkan aman tina BUG-ENKI-26) pikeun mariksa lingkungan runtime.',
      hi: 'यह अंतर्निहित Enki C यूटिलिटी (`eksekusi`, `evaluasi`, `debug`) और BUG-ENKI-26 से सुरक्षित प्रत्यक्ष ऑब्जेक्ट प्रॉपर्टी अपडेट से त्वरित रनटाइम जांच करता है।',
    },
    sourceRef: 'wisatamasalalu.kaca.blog/v12/cg-diag-eval-ubah',
    unulCode: `datang
untuk array.dinamis

takdir.soft os_mentah = eksekusi("uname -s")
takdir.soft os_bersih = os_mentah |> ganti_teks(" ", "") |> huruf_besar()
takdir.soft hitung = evaluasi("15 * 4 + 12")

takdir.soft laporan = { "os": os_bersih, "skor": hitung, "status": "AWAL" }
^^ Workaround BUG-ENKI-26: bangun ulang objek agar Mini-RAM anak_anak tersinkronisasi penuh
laporan = { "os": laporan.os, "skor": laporan.skor, "status": "TERVERIFIKASI" }
debug(laporan)
ketik("Diagnostik OK skor=" + laporan.skor + " status=" + laporan.status)
pergi`,
  },
];

const V12_CG_STR_MAP: Record<string, Record<Exclude<V11AllLang, 'id'>, string>> = {
  'GAGAL #': {
    en: 'FAILED #',
    ja: '失敗 #',
    es: 'FALLO #',
    fr: 'ECHEC #',
    de: 'FEHLER #',
    zh: '失败 #',
    ko: '실패 #',
    ar: 'فشل #',
    jv: 'WURUNG #',
    su: 'TEU_HASIL #',
    hi: 'विफल #',
  },
  'Ringkasan: diproses=': {
    en: 'Summary: processed=',
    ja: '集計: 処理=',
    es: 'Resumen: procesados=',
    fr: 'Resume: traites=',
    de: 'Zusammenfassung: verarbeitet=',
    zh: '汇总: 已处理=',
    ko: '요약: 처리=',
    ar: 'الملخص: المعالج=',
    jv: 'Ringkesan: diolah=',
    su: 'Ringkesan: diolah=',
    hi: 'सारांश: संसाधित=',
  },
  ' sukses=': {
    en: ' ok=',
    ja: ' 成功=',
    es: ' exitos=',
    fr: ' reussis=',
    de: ' erfolg=',
    zh: ' 成功=',
    ko: ' 성공=',
    ar: ' نجاح=',
    jv: ' kasil=',
    su: ' suksés=',
    hi: ' सफल=',
  },
  ' gagal=': {
    en: ' failed=',
    ja: ' 失敗=',
    es: ' fallos=',
    fr: ' echecs=',
    de: ' fehler=',
    zh: ' 失败=',
    ko: ' 실패=',
    ar: ' فشل=',
    jv: ' wurung=',
    su: ' teu_hasil=',
    hi: ' विफल=',
  },
  'VERIFIKASI_KRIPTO=COCOK': {
    en: 'CRYPTO_VERIFY=MATCH',
    ja: '暗号検証=一致',
    es: 'VERIF_CRIPTO=COINCIDE',
    fr: 'VERIF_CRYPTO=VALIDE',
    de: 'KRYPTO_PRUEFUNG=OK',
    zh: '加密校验=匹配',
    ko: '암호_검증=일치',
    ar: 'تحقق_التشفير=مطابق',
    jv: 'VERIFIKASI_KRIPTO=COCOG',
    su: 'VÉRIFIKASI_KRIPTO=COCOG',
    hi: 'क्रिप्टो_सत्यापन=सफल',
  },
  'VERIFIKASI_KRIPTO=GAGAL': {
    en: 'CRYPTO_VERIFY=MISMATCH',
    ja: '暗号検証=不一致',
    es: 'VERIF_CRIPTO=ERROR',
    fr: 'VERIF_CRYPTO=ECHEC',
    de: 'KRYPTO_PRUEFUNG=FEHLER',
    zh: '加密校验=失败',
    ko: '암호_검증=불일치',
    ar: 'تحقق_التشفير=فشل',
    jv: 'VERIFIKASI_KRIPTO=WURUNG',
    su: 'VÉRIFIKASI_KRIPTO=TEU_COCOG',
    hi: 'क्रिप्टो_सत्यापन=विफल',
  },
  ' LOLOS sisa=': {
    en: ' ALLOWED left=',
    ja: ' 許可 残=',
    es: ' PERMITIDA resto=',
    fr: ' AUTORISEE reste=',
    de: ' ERLAUBT rest=',
    zh: ' 放行 剩余=',
    ko: ' 허용 잔여=',
    ar: ' مسموح متبقي=',
    jv: ' LOLOS turah=',
    su: ' LOLOS sésa=',
    hi: ' अनुमत शेष=',
  },
  ' DITOLAK sisa=': {
    en: ' THROTTLED left=',
    ja: ' 制限 残=',
    es: ' LIMITADA resto=',
    fr: ' REFUSEE reste=',
    de: ' GEDROSSELT rest=',
    zh: ' 限流 剩余=',
    ko: ' 차단 잔여=',
    ar: ' مرفوض متبقي=',
    jv: ' KATOLAK turah=',
    su: ' DITAMPIK sésa=',
    hi: ' अवरुद्ध शेष=',
  },
  'Ringkasan: lolos=': {
    en: 'Summary: allowed=',
    ja: '集計: 許可=',
    es: 'Resumen: permitidas=',
    fr: 'Resume: autorisees=',
    de: 'Zusammenfassung: erlaubt=',
    zh: '汇总: 放行=',
    ko: '요약: 허용=',
    ar: 'الملخص: المقبول=',
    jv: 'Ringkesan: lolos=',
    su: 'Ringkesan: lolos=',
    hi: 'सारांश: अनुमत=',
  },
  ' ditolak=': {
    en: ' throttled=',
    ja: ' 制限=',
    es: ' limitadas=',
    fr: ' refusees=',
    de: ' gedrosselt=',
    zh: ' 限流=',
    ko: ' 차단=',
    ar: ' المرفوض=',
    jv: ' katolak=',
    su: ' ditampik=',
    hi: ' अवरुद्ध=',
  },
};

function localizeV12CodeGen(code: string, lang: V11AllLang): string {
  if (lang === 'id') return code;
  let out = code;
  for (const [src, map] of Object.entries(V12_CG_STR_MAP)) {
    if (out.includes(src)) {
      out = out.split(src).join(map[lang]);
    }
  }
  return out;
}

export const DEEP_STATIC_V12_CODEGEN_ENTRIES: DatasetEntry[] = (() => {
  const entries: DatasetEntry[] = [];
  let seq = 1;
  for (const arch of V12_CODEGEN_ARCHETYPES) {
    for (const lang of V12_ALL_LANGS) {
      entries.push(
        makeV5Entry({
          id: `static-v12-cg-${String(seq).padStart(3, '0')}`,
          category: 'code_gen',
          lang,
          title: `[${V12_BADGE[lang]}] ${arch.title[lang]}`,
          sourceRef: `${arch.sourceRef}/${lang}`,
          userPrompt: arch.prompt[lang],
          intro: arch.intro[lang],
          extraFiles: arch.extraFiles,
          unulCode: localizeV12CodeGen(arch.unulCode, lang),
          summary: `V12 12-Bahasa (${lang.toUpperCase()}) · ${arch.key}`,
        })
      );
      seq += 1;
    }
  }
  return entries;
})();
