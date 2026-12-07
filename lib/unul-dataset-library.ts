import { runUnulSnippet, type UnulRunResult } from './unul-engine';
import { buildZipArchive, type ZipInputFile } from './zip-builder';
import type { DatasetCategory, DatasetEntry } from './ai-pipeline';
import { VAULT_CRYPTO_IMAH_DATASET_ENTRIES } from './unul-dataset-vault-pack';

export type DatasetPromptLanguage =
  | 'id'
  | 'en'
  | 'ja'
  | 'es'
  | 'fr'
  | 'de'
  | 'zh'
  | 'ko'
  | 'ar'
  | 'jv'
  | 'su'
  | 'hi';

export function detectDatasetEntryLanguage(
  entry: Pick<DatasetEntry, 'title' | 'userPrompt'>
): DatasetPromptLanguage {
  const title = entry.title.trim();
  // Prefix tags take highest precedence so [ZH] Hanzi never collides with [JA] Kanji
  // and Latin regional languages ([JV], [SU]) never collide with [ID]
  if (title.startsWith('[AR]')) return 'ar';
  if (title.startsWith('[JV]')) return 'jv';
  if (title.startsWith('[SU]')) return 'su';
  if (title.startsWith('[HI]')) return 'hi';
  if (title.startsWith('[FR]')) return 'fr';
  if (title.startsWith('[DE]')) return 'de';
  if (title.startsWith('[ZH]')) return 'zh';
  if (title.startsWith('[KO]')) return 'ko';
  if (title.startsWith('[JA]')) return 'ja';
  if (title.startsWith('[ES]')) return 'es';
  if (title.startsWith('[EN]')) return 'en';

  // Script-based fallback for untagged entries
  if (/[\u0600-\u06ff]/.test(entry.userPrompt)) {
    return 'ar';
  }
  if (/[\u0900-\u097f]/.test(entry.userPrompt)) {
    return 'hi';
  }
  if (/[\u3040-\u30ff]/.test(entry.userPrompt)) {
    return 'ja';
  }
  if (/[\uac00-\ud7af]/.test(entry.userPrompt)) {
    return 'ko';
  }
  if (/[\u3400-\u4dbf\u4e00-\u9faf]/.test(entry.userPrompt)) {
    return 'ja';
  }
  return 'id';
}

export interface UnulReferenceTemplate {
  id: string;
  title: string;
  sourceLabel: string;
  sourcePath: string;
  sourceUrl: string;
  category: DatasetCategory;
  summary: string;
  code: string;
  suggestedPrompt: string;
}

export interface AccuracyCheckItem {
  id: string;
  label: string;
  passed: boolean;
  severity: 'error' | 'warning';
  detail: string;
}

export interface AccuracyAuditReport {
  passedChecks: number;
  totalChecks: number;
  errorCount: number;
  warningCount: number;
  verdict: 'accurate' | 'needs_review' | 'failed';
  summary: string;
  checks: AccuracyCheckItem[];
  enkiRun?: UnulRunResult;
}

export interface JsonlPackageFile {
  path: string;
  label: string;
  description: string;
  rowCount: number;
  sizeBytes: number;
  language: 'json' | 'markdown';
  content: string;
  category?: DatasetCategory;
  entries?: DatasetEntry[];
}

export type SystemPromptVariant =
  | 'minimal_localized'
  | 'generic'
  | 'omitted'
  | 'full_ground_truth';

export type SystemPromptVariantCounts = Record<SystemPromptVariant, number>;

export interface ResolvedTrainingSystemPrompt {
  variant: SystemPromptVariant;
  content: string | null;
}

export interface ChatMlMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatMlDatasetRow {
  messages: ChatMlMessage[];
  metadata: {
    id: string;
    category: DatasetCategory;
    status: DatasetEntry['status'];
    source: DatasetEntry['sourceOrigin'];
    source_ref: string;
    system_prompt_variant: SystemPromptVariant;
    title?: string;
    compiler_summary?: string;
    created_at?: string;
  };
}

export const UNUL_GROUND_TRUTH_SYSTEM_PROMPT =
  'Kamu adalah UNUL-Coder, model AI ahli bahasa pemrograman UNUL (Enki Engine C). Selalu tulis kode valid dengan batas datang...pergi, komentar ^^, array literal 1-indexed [...] (ko(obj)/ku(obj) khusus inspeksi nilai/kunci objek dengan pragma untuk array.dinamis / untuk array.statis), percabangan jika...lain jika...lain maka...putus (kecuali adalah blok unless mandiri), boolean 1/0, logika dan/atau, utas nama_fungsi(), portal buka_portal/lempar/tangkap, ekspor(obj, "file.imah"), sowan khusus .unll, butuh .anu, dan Hukum Tabu (coba...tabu melanggar e maka...tebus...pasrah).';

export const MINIMAL_LOCALIZED_SYSTEM_PROMPTS: Record<DatasetPromptLanguage, string> = {
  id: 'Kamu adalah UNUL-Coder, asisten pemrograman khusus bahasa UNUL (Enki Engine C). Berikan solusi, penjelasan, dan kode UNUL yang akurat serta rapi.',
  en: 'You are UNUL-Coder, a specialized programming assistant for the UNUL language (Enki Engine C). Provide accurate, idiomatic UNUL code and clear technical explanations.',
  ja: 'あなたはUNUL言語（Enki Engine C）専門のプログラミングアシスタント「UNUL-Coder」です。正確で実用的なUNULコードと分かりやすい技術解説を提供してください。',
  es: 'Eres UNUL-Coder, un asistente de programación especializado en el lenguaje UNUL (Enki Engine C). Proporciona código UNUL preciso y explicaciones técnicas claras.',
  fr: 'Vous êtes UNUL-Coder, un assistant de programmation spécialisé dans le langage UNUL (Enki Engine C). Fournissez du code UNUL fiable et des explications techniques précises.',
  de: 'Du bist UNUL-Coder, ein spezialisierter Programmierassistent für die Sprache UNUL (Enki Engine C). Liefere präzisen UNUL-Code und klare technische Erklärungen.',
  zh: '你是 UNUL-Coder，专注于 UNUL 编程语言（Enki Engine C）的编程助手。请提供准确、规范的 UNUL 代码和清晰的技术说明。',
  ko: '당신은 UNUL 프로그래밍 언어(Enki Engine C) 전문 코딩 어시스턴트 UNUL-Coder입니다. 정확하고 깔끔한 UNUL 코드와 명확한 기술 설명을 제공하세요.',
  ar: 'أنت UNUL-Coder، مساعد برمجة متخصص في لغة UNUL (محرك Enki C). قدّم شيفرات UNUL دقيقة وشروحات تقنية واضحة.',
  jv: 'Kowé iku UNUL-Coder, asistèn pamrograman mirunggan kanggo basa UNUL (Enki Engine C). Wènèhna kodhe UNUL sing bener, rapi, lan katrangan tèknis sing cetha.',
  su: 'Anjeun nyaéta UNUL-Coder, asistén pamrograman husus pikeun basa UNUL (Enki Engine C). Pasihan kode UNUL anu akurat, rapih, sarta katerangan téknis anu jelas.',
  hi: 'आप UNUL-Coder हैं, जो UNUL प्रोग्रामिंग भाषा (Enki Engine C) के विशेषज्ञ कोडिंग सहायक हैं। सटीक, स्वच्छ UNUL कोड और स्पष्ट तकनीकी व्याख्या प्रदान करें।',
};

export const GENERIC_SYSTEM_PROMPTS: Record<DatasetPromptLanguage, string> = {
  id: 'Kamu adalah asisten pemrograman yang membantu menulis, menerjemahkan, men-debug, dan menjelaskan kode dengan jelas dan akurat.',
  en: 'You are a helpful programming assistant that writes, translates, debugs, and explains code clearly and accurately.',
  ja: 'あなたは、コードの作成、変換、デバッグ、解説を正確かつ分かりやすく支援するプログラミングアシスタントです。',
  es: 'Eres un asistente de programación útil que escribe, traduce, depura y explica código con claridad y precisión.',
  fr: 'Vous êtes un assistant de programmation utile qui écrit, traduit, débogue et explique du code avec clarté et précision.',
  de: 'Du bist ein hilfreicher Programmierassistent, der Code klar und präzise schreibt, übersetzt, debuggt und erklärt.',
  zh: '你是一位乐于助人的编程助手，能够清晰、准确地编写、转换、调试和解释代码。',
  ko: '당신은 코드를 명확하고 정확하게 작성, 변환, 디버깅 및 설명하는 유능한 프로그래밍 어시스턴트입니다.',
  ar: 'أنت مساعد برمجة مفيد يكتب الشيفرات ويترجمها ويصحح أخطاءها ويشرحها بوضوح ودقة.',
  jv: 'Kowé iku asistèn pamrograman sing mbantu nulis, nerjemahaké, ndandani bug, lan nerangaké kodhe kanthi cetha lan bener.',
  su: 'Anjeun nyaéta asistén pamrograman anu mantuan nulis, narjamahkeun, ngalereskeun bug, sarta ngajelaskeun kode kalayan jelas tur akurat.',
  hi: 'आप एक सहायक प्रोग्रामिंग असिस्टेंट हैं जो कोड को स्पष्ट और सटीक रूप से लिखता, अनुवाद करता, डीबग करता और समझाता है।',
};

function normalizeLegacyUnulDomains(text: string): string {
  return text
    .replace(/ai\.wisatamasalalu\.kaca\.blog/gi, 'ai.unul.dev')
    .replace(/api\.wisatamasalalu\.kaca\.blog/gi, 'api.unul.dev')
    .replace(/wisatamasalalu\.kaca\.blog/gi, 'unul.dev');
}

/**
 * Menormalkan metadata source_ref ke domain produksi baru (ai.unul.dev / unul.dev)
 * sambil tetap mempertahankan rujukan repositori resmi github.com/wisatamasalalu/unul.
 */
export function normalizeDatasetSourceRef(rawRef?: string): string {
  const trimmed = (rawRef ?? '').trim();
  if (!trimmed) return 'github.com/wisatamasalalu/unul';
  return normalizeLegacyUnulDomains(trimmed);
}

/**
 * Hash deterministik FNV-1a 32-bit + finalizer avalanche untuk memetakan entry.id
 * secara seragam ke bucket 0..99 tanpa bergantung pada Math.random().
 */
function hashDatasetEntryId(id: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    hash ^= id.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  hash ^= hash >>> 16;
  return hash >>> 0;
}

/**
 * Memilih varian system prompt QLoRA secara deterministik berdasarkan entry.id:
 * - 0..49  (50%): minimal_localized (1-2 kalimat alami sesuai 12 bahasa entri)
 * - 50..69 (20%): generic (asisten pemrograman umum 12 bahasa tanpa aturan sintaks UNUL)
 * - 70..79 (10%): omitted (tanpa role system; hanya [user, assistant])
 * - 80..99 (20%): full_ground_truth (UNUL_GROUND_TRUTH_SYSTEM_PROMPT lengkap)
 */
export function resolveTrainingSystemPrompt(
  entry: Pick<DatasetEntry, 'id' | 'title' | 'userPrompt'>
): ResolvedTrainingSystemPrompt {
  const bucket = hashDatasetEntryId(entry.id) % 100;
  if (bucket < 50) {
    const lang = detectDatasetEntryLanguage(entry);
    return {
      variant: 'minimal_localized',
      content: MINIMAL_LOCALIZED_SYSTEM_PROMPTS[lang],
    };
  }
  if (bucket < 70) {
    const lang = detectDatasetEntryLanguage(entry);
    return {
      variant: 'generic',
      content: GENERIC_SYSTEM_PROMPTS[lang],
    };
  }
  if (bucket < 80) {
    return {
      variant: 'omitted',
      content: null,
    };
  }
  return {
    variant: 'full_ground_truth',
    content: UNUL_GROUND_TRUTH_SYSTEM_PROMPT,
  };
}

/**
 * Merakit objek baris ChatML JSONL terstandar dengan variasi system prompt deterministik
 * serta normalisasi source_ref & domain warisan di titik pusat seluruh pipa ekspor/UI.
 */
export function buildChatMlDatasetRow(
  entry: DatasetEntry,
  options?: { includeExtendedMetadata?: boolean }
): ChatMlDatasetRow {
  const { variant, content } = resolveTrainingSystemPrompt(entry);
  const messages: ChatMlMessage[] = [];
  if (content !== null) {
    messages.push({ role: 'system', content });
  }
  messages.push(
    { role: 'user', content: normalizeLegacyUnulDomains(entry.userPrompt) },
    { role: 'assistant', content: normalizeLegacyUnulDomains(entry.assistantResponse) }
  );

  const metadata: ChatMlDatasetRow['metadata'] = {
    id: entry.id,
    category: entry.category,
    status: entry.status,
    source: entry.sourceOrigin,
    source_ref: normalizeDatasetSourceRef(entry.sourceRef),
    system_prompt_variant: variant,
  };

  if (options?.includeExtendedMetadata) {
    metadata.title = entry.title;
    metadata.compiler_summary = entry.compilerSummary;
    metadata.created_at = entry.createdAt;
  }

  return { messages, metadata };
}

export function countSystemPromptVariants(
  entries: ReadonlyArray<Pick<DatasetEntry, 'id' | 'title' | 'userPrompt'>>
): SystemPromptVariantCounts {
  const counts: SystemPromptVariantCounts = {
    minimal_localized: 0,
    generic: 0,
    omitted: 0,
    full_ground_truth: 0,
  };
  for (const entry of entries) {
    counts[resolveTrainingSystemPrompt(entry).variant] += 1;
  }
  return counts;
}

/**
 * Katalog referensi otentik dari repositori resmi github.com/wisatamasalalu/unul
 * dan situs dokumentasi produksi unul.dev.
 * Digunakan sebagai konteks few-shot Teacher Model sekaligus template Editor Manual.
 */
export const UNUL_REFERENCE_TEMPLATES: UnulReferenceTemplate[] = [
  {
    id: 'ref-tes-fungsi',
    title: 'Fungsi Native C & Pulang (tes_fungsi.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_fungsi.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_fungsi.unul',
    category: 'code_gen',
    summary: 'Definisi ciptakan fungsi ... maka ... pulang ... putus beserta pemanggilannya.',
    suggestedPrompt:
      'Buatkan fungsi UNUL menggunakan ciptakan fungsi...maka...pulang...putus untuk menghitung luas dan keliling persegi panjang.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_fungsi.unul
ciptakan fungsi kalkulator_sakti(angka1, angka2) maka
    takdir.soft hasil = angka1 * angka2
    ketik("Menghitung di dalam RAM Lokal...")
    pulang hasil
putus

takdir.soft jawaban = kalkulator_sakti(10, 5)
ketik("Hasil perkalian: " + jawaban)
pergi`,
  },
  {
    id: 'ref-tes-imah',
    title: 'Database .imah: Ekspor, Impor & Cari (tes_imah.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_imah.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_imah.unul',
    category: 'code_gen',
    summary: 'Serialisasi objek kompleks ke kapsul .imah, impor kembali, dan akses array 1-indexed.',
    suggestedPrompt:
      'Tulis program UNUL yang menyimpan profil agen AI ke berkas database .imah memakai ekspor() lalu memuatnya kembali memakai impor().',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_imah.unul
takdir.soft dewa = {
    "nama": "Enki",
    "gelar": "Arsitek",
    "kekuatan": ["Air", "Kecerdasan", "Ciptaan"]
}
ekspor(dewa, "kapsul_waktu.imah")
takdir.soft wujud_baru = impor("kapsul_waktu.imah")
ketik("Wujud dicairkan: " + wujud_baru)
^^ Array UNUL menggunakan indeks berbasis 1
ketik(wujud_baru.kekuatan[2])
pergi`,
  },
  {
    id: 'ref-tes-sistem-login',
    title: 'Login Hash + Salt & cari_imah (tes_sistem_login.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_sistem_login.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_sistem_login.unul',
    category: 'code_gen',
    summary: 'Autentikasi aman menggunakan tanya(), hash() + salt, cari_imah(), dan cabang jika/lain.',
    suggestedPrompt:
      'Buatkan sistem verifikasi login CLI di UNUL yang menggabungkan garam (salt), hash(), dan pencarian cari_imah().',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul
takdir.hard GARAM = "BUMBU_RAHASIA_OS_2026"
takdir.soft input_user = tanya("Username: ")
takdir.soft input_sandi = bisik("Password: ")
takdir.soft hash_input = hash(input_sandi + GARAM)
takdir.soft data_db = cari_imah("penduduk.imah", "username", input_user)

jika data_db != kosong maka
    jika data_db.password == hash_input maka
        ketik("AKSES DITERIMA! Selamat datang, " + data_db.username)
    lain maka
        ketik("AKSES DITOLAK! Hash sandi tidak cocok.")
    putus
lain maka
    ketik("Pengguna tidak ditemukan di database Imah.")
putus
pergi`,
  },
  {
    id: 'ref-tes-portal-utas',
    title: 'Konkurensi Utas & Portal Dimensi (tes_portal.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_portal.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_portal.unul',
    category: 'code_gen',
    summary: 'Cross-platform goroutine UNUL memakai utas, buka_portal(), lempar(), dan tangkap().',
    suggestedPrompt:
      'Tulis contoh konkurensi paralel UNUL yang menjalankan pekerja latar belakang dengan utas dan mengirim hasil melalui buka_portal/lempar/tangkap.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_portal.unul
takdir.soft portal_sakti = buka_portal(1)

ciptakan fungsi pekerja_gaib() maka
    takdir.soft data = {}
    data.pesan = "Halo dari dimensi paralel UNUL!"
    data.kode = 200
    lempar(portal_sakti, data)
putus

utas pekerja_gaib()
takdir.soft kiriman = tangkap(portal_sakti)
ketik("Diterima dari portal: " + kiriman)
pergi`,
  },
  {
    id: 'ref-tes-kripto-anu',
    title: 'Brankas .anu & Enkripsi .choe (tes_anu.unul & tes_kripto.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_kripto.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_kripto.unul',
    category: 'code_gen',
    summary: 'Mengakses rahasia environment dengan butuh .anu dan menyegel berkas ke format .choe.',
    suggestedPrompt:
      'Buatkan skrip UNUL yang memuat kunci dari brankas .anu lalu mengenkripsi berkas log menjadi format .choe.',
    code: `datang
butuh .anu
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_anu.unul & tes_kripto.unul
takdir.soft kunci_rahasia = tarik_rahasia("KUNCI_ARSIP")
ketik("Menyegel berkas dataset menjadi kapsul .choe...")
enkripsi_berkas("laporan.csv", kunci_rahasia, "laporan_rahasia")
ketik("Selesai! Berkas laporan_rahasia.choe tersegel aman.")
pergi`,
  },
  {
    id: 'ref-tes-tebus',
    title: 'Hukum Tabu Lengkap: coba / tabu / tebus / pasrah (tes_tebus.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_tebus.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_tebus.unul',
    category: 'debugging',
    summary: 'Menangani galat Kiamat disertai blok tebus (finally) yang selalu dieksekusi.',
    suggestedPrompt:
      'Terjemahkan pola try/except/finally ke UNUL menggunakan blok coba, tabu, tebus, dan pasrah.',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_tebus.unul
ketik("=== MENGUJI HUKUM TABU & TEBUS ===")
coba maka
    ketik("Memasuki zona operasi berisiko...")
    ketik(10 / 0)
tabu melanggar ralat maka
    ketik("Berhasil menangkap Kiamat Hukum Enlil!")
tebus maka
    ketik("Tebus: Pembersihan sumber daya selalu dijalankan.")
pasrah
pergi`,
  },
  {
    id: 'ref-tes-biner',
    title: 'Manipulasi Biner Tingkat Rendah (tes_biner.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_biner.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_biner.unul',
    category: 'code_gen',
    summary: 'Membaca, memotong, menggabung, dan menulis ulang byte biner langsung dari UNUL.',
    suggestedPrompt:
      'Buatkan program UNUL untuk membaca header 16 byte pertama dari sebuah berkas biner lalu menyimpannya ke berkas baru.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_biner.unul
takdir.soft biner_asli = baca_biner("model.gguf")
ketik("Ukuran berkas: " + panjang_biner(biner_asli) + " byte")
takdir.soft header = potong_biner(biner_asli, 0, 16)
tulis_biner("header_16b.bin", header)
ketik("Header biner berhasil diekstrak.")
pergi`,
  },
  {
    id: 'ref-tes-effort-waktu',
    title: 'Perulangan Interval Waktu & Effort (tes_effort_waktu.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_effort_waktu.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_effort_waktu.unul',
    category: 'code_gen',
    summary: 'Menjalankan detak periodik effort "2s" / effort 500 ms secara paralel bersama jeda().',
    suggestedPrompt:
      'Buat monitor heartbeat di UNUL yang berjalan setiap 2 detik memakai effort "2s" dan berhenti setelah 6 detik memakai jeda("6s").',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_effort_waktu.unul
effort "2s" maka
    ketik("[Heartbeat] Worker inference aktif")
putus

effort 500 maka
    ketik("[Ticker] Cek antrean 500ms")
putus

ketik("Monitor selesai, seluruh utas waktu ditutup otomatis.")
pergi`,
  },
  {
    id: 'ref-tes-regex',
    title: 'Validasi Pola Regex dengan cocok() (tes_kecuali_regex.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_kecuali_regex.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_kecuali_regex.unul',
    category: 'translation',
    summary: 'Mencocokkan string terhadap ekspresi reguler POSIX via fungsi cocok().',
    suggestedPrompt:
      'Terjemahkan validasi regex Python re.match untuk format plat nomor Indonesia ke bahasa UNUL menggunakan cocok().',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_kecuali_regex.unul
takdir.soft plat_nomor = "D 1234 ABC"
takdir.soft valid = cocok(plat_nomor, "^[A-Z] [0-9]{4} [A-Z]{3}$")
jika valid == "1" maka
    ketik("Plat nomor sah!")
lain maka
    ketik("Plat nomor tidak sesuai pola.")
putus
pergi`,
  },
  {
    id: 'ref-sowan-unll',
    title: 'Modularitas Pustaka .unll & Sowan (tests/c/app/tes_sowan.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/app/tes_sowan.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/app/tes_sowan.unul',
    category: 'translation',
    summary: 'Memisahkan fungsi ke lib/matematika.unll dan memanggilnya memakai perintah sowan.',
    suggestedPrompt:
      'Buat contoh pemisahan pustaka matematika .unll dan pemanggilannya dari skrip utama UNUL memakai sowan.',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul
sowan "matematika.unll"
takdir.hard NILAI = 5
takdir.soft hasil = NILAI * NILAI
ketik("Hasil fungsi pustaka matematika.unll: " + hasil)
pergi`,
  },
  {
    id: 'ref-otim-snul-ui',
    title: 'UI Deklaratif OTIM + SNUL & DOM Mutation (example/todo-gui)',
    sourceLabel: 'GitHub + Docs',
    sourcePath: 'example/todo-gui/app.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/tree/main/example/todo-gui',
    category: 'code_gen',
    summary: 'Memuat layout .otim & stylesheet .snul lalu meretas teks komponen secara dinamis.',
    suggestedPrompt:
      'Tulis kode UNUL yang memuat halaman login.otim dan tema gaya.snul lalu memperbarui pesan status memakai retas_memori_dom().',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/example/todo-gui/app.unul
sowan "gui"
takdir.soft gaya = muat_snul("gaya.snul")
takdir.soft layar = muat_otim("login.otim")
retas_memori_dom(layar, "id_notif", "Silakan masuk ke Portal UNUL.")
ketik("Antarmuka OTIM + SNUL siap dirender.")
pergi`,
  },
  {
    id: 'ref-game-flappy',
    title: 'Fisika Game Kanvas TUI (example/mini-games/flappy.unul)',
    sourceLabel: 'GitHub + Docs',
    sourcePath: 'example/mini-games/flappy.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/example/mini-games/flappy.unul',
    category: 'code_gen',
    summary: 'Loop fisika gravitasi, posisi pipa, dan array dinamis untuk mini-game terminal UNUL.',
    suggestedPrompt:
      'Buatkan simulasi satu langkah fisika gravitasi dan pergerakan pipa ala Flappy Kotak Sakti dalam bahasa UNUL.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/example/mini-games/flappy.unul
takdir.soft burung_y = 10
takdir.soft kecepatan_y = -3
takdir.soft pipa_x = 40
takdir.soft skor = 0

kecepatan_y = kecepatan_y + 1
burung_y = burung_y + kecepatan_y
pipa_x = pipa_x - 3
skor = skor + 10

ketik("Burung Y=" + burung_y + " | Pipa X=" + pipa_x + " | Skor=" + skor)
pergi`,
  },
  {
    id: 'ref-kalkulator-simple',
    title: 'Kalkulator Ekspresi Interaktif (example/kalkulator/simple.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'example/kalkulator/simple.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/example/kalkulator/simple.unul',
    category: 'translation',
    summary: 'Membaca input pengguna via dengar() dan mengevaluasi ekspresi matematika via evaluasi().',
    suggestedPrompt:
      'Terjemahkan kalkulator CLI sederhana Python input()/eval() ke dialek UNUL menggunakan dengar() dan evaluasi().',
    code: `datang
^^ Sumber: github.com/wisatamasalalu/unul/example/kalkulator/simple.unul
ketik("Masukkan perhitungan yang kamu inginkan:")
takdir.soft ekspresi = dengar()
takdir.soft hasil = evaluasi(ekspresi)
ketik("Hasilnya adalah: " + hasil)
pergi`,
  },
  {
    id: 'ref-docs-kiamat',
    title: 'Katalog Galat Kiamat & Perbaikan (unul.dev/docs/kiamat)',
    sourceLabel: 'Docs Produksi',
    sourcePath: 'unul.dev/docs/kiamat',
    sourceUrl: 'https://unul.dev/docs/kiamat',
    category: 'debugging',
    summary: 'Contoh lengkap Kiamat Sihir Array Tertidur, Hukum Takdir, Hukum Dimensi, dan Hukum Enlil.',
    suggestedPrompt:
      'Jelaskan dan perbaiki galat Kiamat ketika kode UNUL memuat file .unul memakai sowan atau mengubah variabel takdir.hard.',
    code: `datang
untuk array.dinamis
^^ Perbaikan sah: gunakan baca() untuk file .unul dan takdir.soft untuk variabel mutabel
takdir.soft isi_berkas = baca("modul_lama.unul")
takdir.soft percobaan = 1
percobaan = percobaan + 1
ketik("Percobaan #" + percobaan + " membaca " + isi_berkas)
pergi`,
  },
  {
    id: 'ref-snake-tui',
    title: 'Game Snake Kanvas TUI (example/mini-games/snake.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'example/mini-games/snake.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/example/mini-games/snake.unul',
    category: 'code_gen',
    summary: 'Menggambar batas arena, apel, dan tubuh ular 1-indexed memakai layar_piksel() & acak().',
    suggestedPrompt:
      'Buatkan skrip game Snake terminal UNUL yang menggambar dinding arena, apel acak, dan tubuh ular dengan layar_piksel().',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/example/mini-games/snake.unul
takdir.soft ular_x = [10, 9, 8]
takdir.soft ular_y = [5, 5, 5]
takdir.soft makan_x = acak(2, 48)
takdir.soft makan_y = acak(2, 19)
layar_bersih()
layar_piksel(makan_x, makan_y, "titik", "#00FF00")
ketik("Arena Snake siap, panjang awal: " + panjang(ular_x))
pergi`,
  },
  {
    id: 'ref-tictactoe-cli',
    title: 'Game Tic-Tac-Toe Papan 1-Indexed (example/tic-tac-toe/main.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'example/tic-tac-toe/main.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/example/tic-tac-toe/main.unul',
    category: 'code_gen',
    summary: 'Papan 9 sel 1-indexed dan fungsi cek_menang() untuk baris, kolom, dan diagonal.',
    suggestedPrompt:
      'Buat fungsi cek_menang() Tic-Tac-Toe 3x3 di UNUL dengan array papan 1-indexed.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/example/tic-tac-toe/main.unul
takdir.soft papan = ["X", "X", "X", "-", "O", "-", "O", "-", "-"]
ciptakan fungsi cek_baris_atas(s1, s2, s3) maka
    jika s1 != "-" maka
        pulang s1
    putus
    pulang "-"
putus
ketik("Pemenang baris atas: " + cek_baris_atas("X", "X", "X"))
ketik("Total sel papan: " + panjang(papan))
pergi`,
  },
  {
    id: 'ref-monster-cli',
    title: 'Monster Virtual Pet CLI + .imah (example/monster-cli/main-ram-only.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'example/monster-cli/main-ram-only.unul',
    sourceUrl:
      'https://github.com/wisatamasalalu/unul/blob/main/example/monster-cli/main-ram-only.unul',
    category: 'code_gen',
    summary: 'Memuat save file .imah via cari() + impor() aman serta merakit tampilan ASCII pet.',
    suggestedPrompt:
      'Buatkan prototipe virtual pet CLI di UNUL yang memuat data monster.imah dengan coba...tabu dan merakit layar status ASCII.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/example/monster-cli/main-ram-only.unul
takdir.soft nama_pet = "UNULZILLA"
takdir.soft lapar = 12
takdir.soft bahagia = 24
coba maka
    takdir.soft arsip = impor("monster.imah")
    ketik("Save loaded: " + arsip)
tabu melanggar ralat maka
    ketik("Memulai pet baru: " + nama_pet)
pasrah
ketik("Status -> Lapar: " + lapar + " | Bahagia: " + bahagia)
pergi`,
  },
  {
    id: 'ref-todolist-tui',
    title: 'Todolist TUI Padding 48 Karakter (example/todolist-tui/app.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'example/todolist-tui/app.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/example/todolist-tui/app.unul',
    category: 'code_gen',
    summary: 'Memecah daftar tugas dengan pecah_teks() dan menormalkan panjang baris TUI memakai effort.',
    suggestedPrompt:
      'Buat fungsi format_baris_tui() di UNUL yang memecah teks dan mengisi spasi hingga lebar 48 karakter memakai effort.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/example/todolist-tui/app.unul
takdir.soft tugas = "1. Latih QLoRA|2. Ekspor GGUF"
takdir.soft daftar = pecah_teks(tugas, "|")
takdir.soft sisa = 8
takdir.soft spasi = ""
jika sisa > 0 maka
    effort 4 kali maka
        spasi = spasi + " "
    putus
putus
ketik("Daftar TUI siap: " + daftar + spasi)
pergi`,
  },
  {
    id: 'ref-stress-imah',
    title: 'Database .imah Bersarang 5 Tingkat & ku() (tests/c/stress/stress_imah.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/stress/stress_imah.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/stress/stress_imah.unul',
    category: 'code_gen',
    summary: 'Uji stres serialisasi objek multidimensi .imah, kloning, indeks 1-based, dan inspeksi ku().',
    suggestedPrompt:
      'Buatkan contoh ekspor dan impor objek bersarang tingkat 5 ke .imah lalu periksa daftar kuncinya dengan ku().',
    code: `datang
untuk array.dinamis
untuk array.statis
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/stress/stress_imah.unul
takdir.soft orvonton = {
    "ibukota": "Uversa",
    "penguasa": ["Ancient 1", "Ancient 2", "Ancient 3"],
    "nebadon": {
        "pemimpin": "Michael",
        "satania": {
            "sistem_lokal": 24
        }
    }
}
ekspor(orvonton, "orvonton_backup.imah")
takdir.soft kloning = impor("orvonton_backup.imah")
ketik("Penguasa ke-2: " + kloning.penguasa[2])
takdir.soft properti = ku(kloning.nebadon.satania)
ketik("Kunci Satania: " + properti)
pergi`,
  },
  {
    id: 'ref-ritual-imah-biner',
    title: 'Transmutasi Biner Base64 ke .imah (tests/c/ritual_imah_biner.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/ritual_imah_biner.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/ritual_imah_biner.unul',
    category: 'code_gen',
    summary: 'Mengemas file biner ke .imah lewat ke_base64() lalu merestorasinya dengan dari_base64() & tulis_biner().',
    suggestedPrompt:
      'Tulis skrip UNUL yang mengonversi file gambar biner ke Base64, menyimpannya ke .imah, lalu memulihkannya kembali.',
    code: `datang
untuk array.dinamis
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/ritual_imah_biner.unul
takdir.soft foto_asli = baca_biner("logo.jpg")
takdir.soft gambar = ke_base64(foto_asli)
takdir.soft db_aset = {
    "nama_file": "logo_utama",
    "tipe": "image/png",
    "data_base64": gambar
}
ekspor(db_aset, "aset.imah")
takdir.soft db_pulih = impor("aset.imah")
takdir.soft foto_pulih = dari_base64(db_pulih.data_base64)
tulis_biner("logo_restorasi.png", foto_pulih)
ketik("Restorasi biner dari .imah selesai.")
pergi`,
  },
  {
    id: 'ref-tes-anu',
    title: 'Brankas Rahasia .anu & Pragma butuh .anu (tests/c/tes_anu.unul)',
    sourceLabel: 'GitHub Compiler',
    sourcePath: 'tests/c/tes_anu.unul',
    sourceUrl: 'https://github.com/wisatamasalalu/unul/blob/main/tests/c/tes_anu.unul',
    category: 'code_gen',
    summary: 'Membaca konstanta rahasia dari brankas .anu tanpa hardcode kredensial di kode sumber.',
    suggestedPrompt:
      'Tunjukkan cara memuat NAMA_SISTEM dan TOKEN_API dari berkas brankas .anu dengan pragma butuh .anu.',
    code: `datang
butuh .anu
^^ Sumber: github.com/wisatamasalalu/unul/tests/c/tes_anu.unul
ketik("Mengakses brankas rahasia...")
ketik("Nama OS: " + NAMA_SISTEM)
ketik("Token Kunci: " + TOKEN_API)
pergi`,
  },
];

export function findRelevantReferences(
  category: DatasetCategory,
  topic: string,
  referenceId?: string
): UnulReferenceTemplate[] {
  if (referenceId) {
    const exact = UNUL_REFERENCE_TEMPLATES.find((r) => r.id === referenceId);
    if (exact) {
      const others = UNUL_REFERENCE_TEMPLATES.filter(
        (r) => r.id !== exact.id && r.category === category
      ).slice(0, 1);
      return [exact, ...others];
    }
  }

  const q = topic.trim().toLowerCase();
  if (q) {
    const scored = UNUL_REFERENCE_TEMPLATES.map((ref) => {
      const haystack = `${ref.title} ${ref.summary} ${ref.sourcePath} ${ref.code}`.toLowerCase();
      const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
      const hits = tokens.reduce((acc, tok) => acc + (haystack.includes(tok) ? 2 : 0), 0);
      const catBonus = ref.category === category ? 1 : 0;
      return { ref, score: hits + catBonus };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((item) => item.ref);

    if (scored.length > 0) return scored;
  }

  const sameCat = UNUL_REFERENCE_TEMPLATES.filter((r) => r.category === category).slice(0, 2);
  return sameCat.length > 0 ? sameCat : UNUL_REFERENCE_TEMPLATES.slice(0, 2);
}

/**
 * 120 entri kurasi ChatML UNUL berakurasi tinggi (tepat 40% Generasi Kode [48],
 * 25% Translasi C/Python [30], 20% Perbaikan Kiamat [24], 15% Konsep & Arsitektur [18])
 * yang diturunkan langsung dari github.com/wisatamasalalu/unul dan unul.dev,
 * mencakup CLI/TUI/mini-game serta Database .imah, Kripto .choe, dan Brankas .anu
 * dalam 4 bahasa prompt (Indonesia, Inggris, Jepang, Spanyol).
 */
export const EXPANDED_SEED_DATASET_ENTRIES: DatasetEntry[] = [
  // =========================================================
  // 01. GENERASI KODE (48 baris total = 40.0%)
  // =========================================================
  {
    id: 'seed-01',
    category: 'code_gen',
    title: 'Transformasi Teks Berantai dengan Pipa Aliran',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_pipa.unul',
    userPrompt:
      'Buatkan program UNUL yang menerima string teks, mengubahnya menjadi huruf besar, lalu mencetak versi terbalik menggunakan operator pipa.',
    unulCode: `datang
^^ Menerima teks input lalu merangkai pipa huruf_besar() -> udang() -> ketik()
takdir.soft teks = tanya("Masukkan teks: ")
teks |> huruf_besar() |> udang() |> ketik()
pergi`,
    assistantResponse: `Berikut program UNUL yang menerima input teks lewat \`tanya()\`, mengubahnya ke huruf besar memakai \`huruf_besar()\`, membalikkannya memakai \`udang()\`, lalu mencetaknya dalam satu rantai operator pipa \`|>\`:

\`\`\`unul
datang
^^ Menerima teks input lalu merangkai pipa huruf_besar() -> udang() -> ketik()
takdir.soft teks = tanya("Masukkan teks: ")
teks |> huruf_besar() |> udang() |> ketik()
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, pipa berantai huruf_besar -> udang -> ketik).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-02',
    category: 'code_gen',
    title: 'Konversi Bilangan ke Heksadesimal, Oktal, dan Biner',
    sourceRef: 'unul.dev/docs/standar-pustaka',
    userPrompt:
      'Tulis kode UNUL untuk mengonversi angka status 255 dan 42 ke format heksadesimal, oktal, serta biner.',
    unulCode: `datang
^^ Konversi numerik lengkap (hex, oktal, biner) bawaan Enki Engine
takdir.hard KODE_PENUH = 255
takdir.soft nilai_uji = 42

ketik("255 -> Hex: " + ke_hex(KODE_PENUH) + " | Oktal: " + ke_oktal(KODE_PENUH) + " | Biner: " + ke_biner(KODE_PENUH))
ketik("42  -> Hex: " + ke_hex(nilai_uji) + " | Oktal: " + ke_oktal(nilai_uji) + " | Biner: " + ke_biner(nilai_uji))
pergi`,
    assistantResponse: `Gunakan fungsi bawaan \`ke_hex()\`, \`ke_oktal()\`, dan \`ke_biner()\` di dalam blok \`datang ... pergi\` untuk mengonversi kedua bilangan (255 dan 42) secara lengkap:

\`\`\`unul
datang
^^ Konversi numerik lengkap (hex, oktal, biner) bawaan Enki Engine
takdir.hard KODE_PENUH = 255
takdir.soft nilai_uji = 42

ketik("255 -> Hex: " + ke_hex(KODE_PENUH) + " | Oktal: " + ke_oktal(KODE_PENUH) + " | Biner: " + ke_biner(KODE_PENUH))
ketik("42  -> Hex: " + ke_hex(nilai_uji) + " | Oktal: " + ke_oktal(nilai_uji) + " | Biner: " + ke_biner(nilai_uji))
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, konversi lengkap 255 & 42).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-03',
    category: 'code_gen',
    title: 'Alokasi Daftar Dinamis dengan Pragma Memori',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_ko.unul',
    userPrompt:
      'Bagaimana membuat daftar tahapan pipeline AI (Dataset, Training, GGUF, Inference) menggunakan array dinamis di UNUL?',
    unulCode: `datang
untuk array.dinamis
^^ Aktifkan pragma memori dinamis lalu buat array literal [...]
takdir.soft tahapan = ["Dataset", "Training", "GGUF", "Inference"]
ketik("Alur UNUL AI: " + tahapan)
pergi`,
    assistantResponse: `Di Enki Engine C, daftar dinamis dibuat memakai literal array \`[...]\` dengan pragma \`untuk array.dinamis\` di awal skrip (catatan: fungsi \`ko(obj)\` khusus untuk mengekstrak daftar nilai dari objek/array, bukan konstruktor multi-argumen):

\`\`\`unul
datang
untuk array.dinamis
^^ Aktifkan pragma memori dinamis lalu buat array literal [...]
takdir.soft tahapan = ["Dataset", "Training", "GGUF", "Inference"]
ketik("Alur UNUL AI: " + tahapan)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, pragma array.dinamis & literal [...]).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-04',
    category: 'code_gen',
    title: 'Alokasi Buffer Array Statis Arena 5 MB',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/tes_ku.unul',
    userPrompt:
      'Buatkan contoh alokasi vektor bobot statis menggunakan Arena 5 MB di UNUL untuk komputasi rendah latensi.',
    unulCode: `datang
untuk array.statis
^^ Arena statis 5 MB mencegah fragmentasi heap; ku(bobot) memeriksa indeks 1-based
takdir.soft bobot = [1, 2, 4, 8]
takdir.soft indeks = ku(bobot)
ketik("Vektor arena statis: " + bobot)
ketik("Indeks aktif (1-based): " + indeks)
pergi`,
    assistantResponse: `Aktifkan pragma \`untuk array.statis\` agar alokasi array literal \`[...]\` ditempatkan di Arena 5 MB Enki tanpa fragmentasi heap. Anda juga dapat memanggil \`ku(bobot)\` untuk menginspeksi daftar indeks 1-based miliknya:

\`\`\`unul
datang
untuk array.statis
^^ Arena statis 5 MB mencegah fragmentasi heap; ku(bobot) memeriksa indeks 1-based
takdir.soft bobot = [1, 2, 4, 8]
takdir.soft indeks = ku(bobot)
ketik("Vektor arena statis: " + bobot)
ketik("Indeks aktif (1-based): " + indeks)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, pragma array.statis & ku() inspeksi).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-05',
    category: 'code_gen',
    title: 'Perisai Hukum Tabu pada Perhitungan Pembagian',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_tabu.unul',
    userPrompt:
      'Buat program aman di UNUL yang menghitung rasio token per detik dan tidak crash saat pembagi bernilai nol.',
    unulCode: `datang
^^ Melindungi pembagian nol (Hukum Enlil) memakai coba...tabu...pasrah
takdir.soft total_token = 1200
takdir.soft durasi = 0
coba
    ketik("Kecepatan: " + (total_token / durasi))
tabu
    ketik("Peringatan: durasi nol dicegah oleh Perisai Hukum Tabu.")
pasrah
ketik("Eksekusi berlanjut normal.")
pergi`,
    assistantResponse: `Gunakan blok \`coba ... tabu ... pasrah\` untuk menangkap Kiamat Hukum Enlil saat pembagian nol terjadi:

\`\`\`unul
datang
^^ Melindungi pembagian nol (Hukum Enlil) memakai coba...tabu...pasrah
takdir.soft total_token = 1200
takdir.soft durasi = 0
coba
    ketik("Kecepatan: " + (total_token / durasi))
tabu
    ketik("Peringatan: durasi nol dicegah oleh Perisai Hukum Tabu.")
pasrah
ketik("Eksekusi berlanjut normal.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, Perisai Tabu aktif).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-13',
    category: 'code_gen',
    title: 'Fungsi Lokal dengan ciptakan fungsi & pulang',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_fungsi.unul',
    userPrompt:
      'Tulis fungsi UNUL bernama hitung_token_batch(batch_size, seq_len) yang mengembalikan total token memakai kata kunci ciptakan fungsi dan pulang.',
    unulCode: `datang
untuk array.dinamis
^^ Definisi fungsi lokal UNUL memakai ciptakan fungsi ... maka ... pulang ... putus
ciptakan fungsi hitung_token_batch(batch_size, seq_len) maka
    takdir.soft total = batch_size * seq_len
    pulang total
putus

takdir.soft hasil = hitung_token_batch(8, 2048)
ketik("Total token per step: " + hasil)
pergi`,
    assistantResponse: `Di UNUL, fungsi dideklarasikan menggunakan \`ciptakan fungsi nama(param) maka ... pulang nilai putus\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Definisi fungsi lokal UNUL memakai ciptakan fungsi ... maka ... pulang ... putus
ciptakan fungsi hitung_token_batch(batch_size, seq_len) maka
    takdir.soft total = batch_size * seq_len
    pulang total
putus

takdir.soft hasil = hitung_token_batch(8, 2048)
ketik("Total token per step: " + hasil)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, struktur fungsi valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-14',
    category: 'code_gen',
    title: 'Percabangan jika / kecuali / lain & Operator Ternary',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_ternari.unul',
    userPrompt:
      'Buatkan contoh penggunaan percabangan jika...kecuali...lain...putus serta operator ternary satu baris di UNUL untuk memilih tier GPU Colab.',
    unulCode: `datang
^^ Percabangan multi-cabang (lain jika), blok kecuali (unless), & ternary UNUL
takdir.soft vram_gb = 24
takdir.soft mode = jika vram_gb >= 24 maka "QLoRA-7B" lain "QLoRA-3B"

jika vram_gb >= 40 maka
    ketik("Tier A100: siap konteks 4096")
lain jika vram_gb >= 24 maka
    ketik("Tier L4: optimal untuk Qwen2.5-Coder-7B")
lain maka
    ketik("Tier T4: rekomendasikan model 3B")
putus

^^ Blok kecuali adalah 'unless' mandiri (jalan bila syarat salah)
kecuali vram_gb < 16 maka
    ketik("Status memori: VRAM mencukupi untuk pelatihan QLoRA")
putus
ketik("Mode terpilih: " + mode)
pergi`,
    assistantResponse: `Di Enki Engine C, cabang \`else if\` ditulis \`lain jika ... maka\`, sedangkan \`kecuali ... maka ... putus\` adalah blok \`unless\` mandiri (dieksekusi bila kondisinya salah), bukan cabang di dalam \`jika\`. Operator ternary ditulis \`jika kondisi maka nilaiA lain nilaiB\`:

\`\`\`unul
datang
^^ Percabangan multi-cabang (lain jika), blok kecuali (unless), & ternary UNUL
takdir.soft vram_gb = 24
takdir.soft mode = jika vram_gb >= 24 maka "QLoRA-7B" lain "QLoRA-3B"

jika vram_gb >= 40 maka
    ketik("Tier A100: siap konteks 4096")
lain jika vram_gb >= 24 maka
    ketik("Tier L4: optimal untuk Qwen2.5-Coder-7B")
lain maka
    ketik("Tier T4: rekomendasikan model 3B")
putus

^^ Blok kecuali adalah 'unless' mandiri (jalan bila syarat salah)
kecuali vram_gb < 16 maka
    ketik("Status memori: VRAM mencukupi untuk pelatihan QLoRA")
putus
ketik("Mode terpilih: " + mode)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, jika/lain jika, kecuali, & ternary valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-15',
    category: 'code_gen',
    title: 'Perulangan effort N kali & Interval Waktu effort "2s"',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_effort_waktu.unul',
    userPrompt:
      'Tulis program UNUL yang menjalankan 3 kali putaran pemanasan memakai effort N kali dan detak status berkala memakai effort "2s" selama 4 detik.',
    unulCode: `datang
^^ Perulangan berbasis jumlah putaran & interval waktu paralel
takdir.soft batas = 3
effort batas kali maka
    ketik(">> Pemanasan cache Enki...")
putus

effort "2s" maka
    ketik("[Utas Waktu] Detak monitor aktif")
putus

jeda("4s")
ketik("Sesi monitor selesai.")
pergi`,
    assistantResponse: `UNUL menyediakan \`effort N kali maka ... putus\` untuk iterasi tetap dan \`effort "2s" maka ... putus\` untuk utas interval waktu paralel yang dikendalikan oleh \`jeda("4s")\`:

\`\`\`unul
datang
^^ Perulangan berbasis jumlah putaran & interval waktu paralel
takdir.soft batas = 3
effort batas kali maka
    ketik(">> Pemanasan cache Enki...")
putus

effort "2s" maka
    ketik("[Utas Waktu] Detak monitor aktif")
putus

jeda("4s")
ketik("Sesi monitor selesai.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, effort & jeda("4s") sinkron).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-16',
    category: 'code_gen',
    title: 'Persistensi Database .imah (ekspor, impor & cari_imah)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_imah.unul',
    userPrompt:
      'Buatkan kode UNUL untuk menyimpan metadata model ke berkas database kapsul .imah lalu memuat dan mencarinya kembali.',
    unulCode: `datang
untuk array.dinamis
^^ Serialisasi objek ke kapsul .imah dan pemulihan memori
takdir.soft arsip_model = {
    "nama": "unul-coder-7b",
    "kuantisasi": "Q4_K_M",
    "tag": ["unul", "enki", "qlora"]
}
ekspor(arsip_model, "katalog_model.imah")
takdir.soft muatan = impor("katalog_model.imah")
takdir.soft cocok_db = cari_imah("katalog_model.imah", "nama", "unul-coder-7b")
ketik("Data dimuat dari Imah: " + muatan)
ketik("Hasil pencarian Imah: " + cocok_db)
pergi`,
    assistantResponse: `Gunakan \`ekspor(objek, "file.imah")\` untuk membekukan struktur ke disk, \`impor()\` untuk mencairkan seluruh objek, dan \`cari_imah()\` untuk pencarian indeks langsung tanpa memuat seluruh berkas ke RAM:

\`\`\`unul
datang
untuk array.dinamis
^^ Serialisasi objek ke kapsul .imah dan pemulihan memori
takdir.soft arsip_model = {
    "nama": "unul-coder-7b",
    "kuantisasi": "Q4_K_M",
    "tag": ["unul", "enki", "qlora"]
}
ekspor(arsip_model, "katalog_model.imah")
takdir.soft muatan = impor("katalog_model.imah")
takdir.soft cocok_db = cari_imah("katalog_model.imah", "nama", "unul-coder-7b")
ketik("Data dimuat dari Imah: " + muatan)
ketik("Hasil pencarian Imah: " + cocok_db)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, API .imah valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-17',
    category: 'code_gen',
    title: 'Kriptografi .choe, hash() + Salt & Brankas butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Tulis skrip UNUL yang memuat kunci rahasia dari berkas .anu, melakukan hashing sandi dengan garam, dan mengenkripsi arsip dataset menjadi berkas .choe.',
    unulCode: `datang
butuh .anu
^^ Wajib aktifkan pragma butuh .anu sebelum tarik_rahasia()
takdir.hard GARAM = "ENKI_SALT_2026"
takdir.soft kunci_vault = tarik_rahasia("UNUL_ARCHIVE_KEY")
takdir.soft sandi_hash = hash(kunci_vault + GARAM)
enkripsi_berkas("unul_dataset.jsonl", kunci_vault, "unul_dataset_aman")
ketik("Hash verifikasi: " + sandi_hash)
ketik("Arsip tersegel menjadi unul_dataset_aman.choe")
pergi`,
    assistantResponse: `Deklarasikan pragma \`butuh .anu\` agar Enki membuka akses brankas rahasia melalui \`tarik_rahasia()\`, lalu gunakan \`hash()\` dan \`enkripsi_berkas()\` untuk menyegel berkas ke format \`.choe\`:

\`\`\`unul
datang
butuh .anu
^^ Wajib aktifkan pragma butuh .anu sebelum tarik_rahasia()
takdir.hard GARAM = "ENKI_SALT_2026"
takdir.soft kunci_vault = tarik_rahasia("UNUL_ARCHIVE_KEY")
takdir.soft sandi_hash = hash(kunci_vault + GARAM)
enkripsi_berkas("unul_dataset.jsonl", kunci_vault, "unul_dataset_aman")
ketik("Hash verifikasi: " + sandi_hash)
ketik("Arsip tersegel menjadi unul_dataset_aman.choe")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, pragma butuh .anu aktif).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-18',
    category: 'code_gen',
    title: 'Konkurensi Paralel utas & Portal Dimensi (buka_portal)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_portal.unul',
    userPrompt:
      'Buatkan contoh multithreading aman di UNUL yang menjalankan pekerja paralel dengan kata kunci utas dan mengirim payload kembali melalui buka_portal, lempar, dan tangkap.',
    unulCode: `datang
untuk array.dinamis
^^ Konkurensi lintas-platform UNUL (setara goroutine + channel)
takdir.soft portal_hasil = buka_portal(1)

ciptakan fungsi pekerja_validasi() maka
    takdir.soft laporan = {}
    laporan.status = "LOLOS"
    laporan.kode = 200
    lempar(portal_hasil, laporan)
putus

utas pekerja_validasi()
takdir.soft data_masuk = tangkap(portal_hasil)
ketik("Laporan utas diterima: " + data_masuk)
pergi`,
    assistantResponse: `Gunakan \`buka_portal(kapasitas)\` sebagai kanal komunikasi aman antar-utas, jalankan fungsi secara asinkron dengan \`utas nama_fungsi()\`, lalu kirim/terima data memakai \`lempar()\` dan \`tangkap()\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Konkurensi lintas-platform UNUL (setara goroutine + channel)
takdir.soft portal_hasil = buka_portal(1)

ciptakan fungsi pekerja_validasi() maka
    takdir.soft laporan = {}
    laporan.status = "LOLOS"
    laporan.kode = 200
    lempar(portal_hasil, laporan)
putus

utas pekerja_validasi()
takdir.soft data_masuk = tangkap(portal_hasil)
ketik("Laporan utas diterima: " + data_masuk)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, utas & portal valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-19',
    category: 'code_gen',
    title: 'Antarmuka OTIM + SNUL & Mutasi retas_memori_dom()',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui/app.unul',
    userPrompt:
      'Buat skrip UNUL yang memuat pustaka gui, tema gaya.snul, dan tata letak login.otim lalu mengubah teks notifikasi dengan retas_memori_dom().',
    unulCode: `datang
^^ Arsitektur UI deklaratif UNUL: OTIM (struktur) + SNUL (gaya)
sowan "gui"
takdir.soft gaya = muat_snul("gaya.snul")
takdir.soft layar = muat_otim("login.otim")
retas_memori_dom(layar, "id_notif", "Portal Todo Urantia siap digunakan.")
ketik("Layout OTIM & tema SNUL berhasil diinisialisasi.")
pergi`,
    assistantResponse: `Muat modul \`gui\` memakai \`sowan\`, baca berkas gaya \`.snul\` serta struktur \`.otim\`, lalu perbarui elemen berdasarkan \`id\` lewat \`retas_memori_dom()\`:

\`\`\`unul
datang
^^ Arsitektur UI deklaratif UNUL: OTIM (struktur) + SNUL (gaya)
sowan "gui"
takdir.soft gaya = muat_snul("gaya.snul")
takdir.soft layar = muat_otim("login.otim")
retas_memori_dom(layar, "id_notif", "Portal Todo Urantia siap digunakan.")
ketik("Layout OTIM & tema SNUL berhasil diinisialisasi.")
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, modul gui & OTIM/SNUL valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-20',
    category: 'code_gen',
    title: 'Manipulasi Berkas Biner & Jaringan HTTP (baca_biner & ambil)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_biner.unul',
    userPrompt:
      'Buatkan program UNUL untuk membaca berkas biner, memotong 16 byte pertama, menyimpannya ke berkas baru, serta mengambil teks README via ambil().',
    unulCode: `datang
untuk array.dinamis
^^ Manipulasi byte biner & klien HTTP bawaan UNUL
takdir.soft biner_asli = baca_biner("tes_biner.unul")
ketik("Ukuran asli: " + panjang_biner(biner_asli) + " byte")
takdir.soft potongan = potong_biner(biner_asli, 0, 16)
tulis_biner("potongan_16b.bin", potongan)
takdir.soft respon = ambil("https://raw.githubusercontent.com/wisatamasalalu/unul/main/README.MD")
ketik("Isi README: " + respon)
pergi`,
    assistantResponse: `UNUL memiliki fungsi I/O biner langsung (\`baca_biner\`, \`panjang_biner\`, \`potong_biner\`, \`tulis_biner\`) serta klien HTTP bawaan \`ambil()\` untuk mengunduh teks README:

\`\`\`unul
datang
untuk array.dinamis
^^ Manipulasi byte biner & klien HTTP bawaan UNUL
takdir.soft biner_asli = baca_biner("tes_biner.unul")
ketik("Ukuran asli: " + panjang_biner(biner_asli) + " byte")
takdir.soft potongan = potong_biner(biner_asli, 0, 16)
tulis_biner("potongan_16b.bin", potongan)
takdir.soft respon = ambil("https://raw.githubusercontent.com/wisatamasalalu/unul/main/README.MD")
ketik("Isi README: " + respon)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, biner & ambil README valid).',
    createdAt: '2026-11-25',
  },

  // =========================================================
  // 02. TRANSLASI C/PYTHON (8 baris = 25%, target 25%)
  // =========================================================
  {
    id: 'seed-06',
    category: 'translation',
    title: 'Translasi Python Const & List ke UNUL',
    sourceRef: 'unul.dev/docs/variabel',
    userPrompt:
      'Terjemahkan kode Python berikut ke UNUL:\nMODEL = "unul-coder-7b"\ntokens = ["datang", "ketik", "pergi"]\nprint(MODEL.upper())',
    unulCode: `datang
untuk array.dinamis
^^ Hasil translasi Python ke UNUL-lang
takdir.hard MODEL = "unul-coder-7b"
takdir.soft tokens = ["datang", "ketik", "pergi"]
MODEL |> huruf_besar() |> ketik()
pergi`,
    assistantResponse: `Konstanta Python dipetakan ke \`takdir.hard\`, daftar dinamis ke array literal \`[...]\` (dengan pragma \`untuk array.dinamis\`), dan \`.upper()\` ke pipa \`huruf_besar() |> ketik()\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Hasil translasi Python ke UNUL-lang
takdir.hard MODEL = "unul-coder-7b"
takdir.soft tokens = ["datang", "ketik", "pergi"]
MODEL |> huruf_besar() |> ketik()
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki C asli (exit_code = 0, translasi setara 1:1).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-07',
    category: 'translation',
    title: 'Translasi C Const & Printf Aritmetika ke UNUL',
    sourceRef: 'unul.dev/docs/pengantar',
    userPrompt:
      'Terjemahkan pola C ini ke UNUL:\nconst int BATCH = 16;\nint epochs = 3;\nint steps = BATCH * epochs;\nprintf("Total steps: %d\\n", steps);',
    unulCode: `datang
^^ Translasi konstanta & aritmetika C ke UNUL
takdir.hard BATCH = 16
takdir.soft epochs = 3
takdir.soft steps = BATCH * epochs
ketik("Total steps: " + steps)
pergi`,
    assistantResponse: `Di UNUL, \`const\` C menjadi \`takdir.hard\`, variabel biasa menjadi \`takdir.soft\`, dan \`printf\` menjadi \`ketik()\`:

\`\`\`unul
datang
^^ Translasi konstanta & aritmetika C ke UNUL
takdir.hard BATCH = 16
takdir.soft epochs = 3
takdir.soft steps = BATCH * epochs
ketik("Total steps: " + steps)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, output: Total steps: 48).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-08',
    category: 'translation',
    title: 'Translasi Import Pustaka C (#include) ke Sowan .unll',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul',
    userPrompt:
      'Bagaimana padanan #include "matematika.h" dari bahasa C ketika ditulis di UNUL-lang?',
    unulCode: `datang
^^ Perintah sowan khusus memuat pustaka berekstensi .unll atau modul inti
sowan "matematika.unll"
takdir.soft hasil = 12 * 4
ketik("Hasil modul matematika: " + hasil)
pergi`,
    assistantResponse: `Di UNUL, \`#include\` dipetakan ke \`sowan\`. Ingat Hukum Dimensi Enki C: \`sowan\` hanya mengizinkan berkas pustaka \`.unll\` (bila ekstensi dihilangkan, Enki otomatis menambahkan \`.unll\` dan mencarinya lewat 5 jalur Radar UNUL), bukan berkas program \`.unul\`:

\`\`\`unul
datang
^^ Perintah sowan khusus memuat pustaka berekstensi .unll atau modul inti
sowan "matematika.unll"
takdir.soft hasil = 12 * 4
ketik("Hasil modul matematika: " + hasil)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, pustaka .unll dimuat).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-21',
    category: 'translation',
    title: 'Translasi Python try/except/finally ke coba/tabu/tebus/pasrah',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_tebus.unul',
    userPrompt:
      'Terjemahkan blok Python berikut ke UNUL:\ntry:\n    print(100 / 0)\nexcept Exception:\n    print("Galat tertangkap")\nfinally:\n    print("Pembersihan selesai")',
    unulCode: `datang
^^ Translasi try/except/finally Python ke Hukum Tabu & Tebus UNUL
coba maka
    ketik(100 / 0)
tabu melanggar ralat maka
    ketik("Galat tertangkap oleh Hukum Tabu")
tebus maka
    ketik("Pembersihan selesai melalui blok Tebus")
pasrah
pergi`,
    assistantResponse: `Di UNUL, \`try\` menjadi \`coba maka\`, \`except\` menjadi \`tabu melanggar ralat maka\`, \`finally\` menjadi \`tebus maka\`, dan seluruh blok ditutup dengan \`pasrah\`:

\`\`\`unul
datang
^^ Translasi try/except/finally Python ke Hukum Tabu & Tebus UNUL
coba maka
    ketik(100 / 0)
tabu melanggar ralat maka
    ketik("Galat tertangkap oleh Hukum Tabu")
tebus maka
    ketik("Pembersihan selesai melalui blok Tebus")
pasrah
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, blok coba/tabu/tebus/pasrah valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-22',
    category: 'translation',
    title: 'Translasi Python re.match Regex ke fungsi cocok() UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kecuali_regex.unul',
    userPrompt:
      'Terjemahkan kode Python ini ke UNUL:\nimport re\nplat = "D 1234 ABC"\nif re.match(r"^[A-Z] [0-9]{4} [A-Z]{3}$", plat):\n    print("Sah")\nelse:\n    print("Palsu")',
    unulCode: `datang
^^ Translasi re.match Python ke cocok() bawaan Enki Engine
takdir.soft plat = "D 1234 ABC"
takdir.soft valid = cocok(plat, "^[A-Z] [0-9]{4} [A-Z]{3}$")
jika valid == "1" maka
    ketik("Sah")
lain maka
    ketik("Palsu")
putus
pergi`,
    assistantResponse: `UNUL menyertakan mesin regex POSIX bawaan melalui fungsi \`cocok(teks, pola)\` tanpa perlu mengimpor modul tambahan:

\`\`\`unul
datang
^^ Translasi re.match Python ke cocok() bawaan Enki Engine
takdir.soft plat = "D 1234 ABC"
takdir.soft valid = cocok(plat, "^[A-Z] [0-9]{4} [A-Z]{3}$")
jika valid == "1" maka
    ketik("Sah")
lain maka
    ketik("Palsu")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, regex cocok() valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-23',
    category: 'translation',
    title: 'Translasi Python def & for-range ke ciptakan fungsi & effort',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_siklus.unul',
    userPrompt:
      'Terjemahkan kode Python berikut ke UNUL:\ndef kuadrat(x):\n    return x * x\nfor _ in range(3):\n    print(kuadrat(5))',
    unulCode: `datang
^^ Translasi def/return dan for-range Python ke UNUL
ciptakan fungsi kuadrat(x) maka
    pulang x * x
putus

effort 3 kali maka
    ketik("Hasil kuadrat: " + kuadrat(5))
putus
pergi`,
    assistantResponse: `\`def\` dan \`return\` di Python dipetakan ke \`ciptakan fungsi ... maka ... pulang ... putus\`, sedangkan \`for _ in range(3)\` dipetakan ke \`effort 3 kali maka ... putus\`:

\`\`\`unul
datang
^^ Translasi def/return dan for-range Python ke UNUL
ciptakan fungsi kuadrat(x) maka
    pulang x * x
putus

effort 3 kali maka
    ketik("Hasil kuadrat: " + kuadrat(5))
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, fungsi & effort valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-24',
    category: 'translation',
    title: 'Translasi Python input() & eval() Kalkulator ke dengar() & evaluasi()',
    sourceRef: 'github.com/wisatamasalalu/unul/example/kalkulator/simple.unul',
    userPrompt:
      'Terjemahkan skrip kalkulator Python berikut ke UNUL:\nexpr = input("Rumus: ")\nprint("Hasil:", eval(expr))',
    unulCode: `datang
^^ Translasi kalkulator CLI Python ke UNUL (example/kalkulator/simple.unul)
ketik("Masukkan ekspresi matematika:")
takdir.soft rumus = dengar()
takdir.soft hasil = evaluasi(rumus)
ketik("Hasil: " + hasil)
pergi`,
    assistantResponse: `Di UNUL, pembacaan baris stdin memakai \`dengar()\` (atau \`tanya("prompt")\`) dan evaluasi ekspresi aritmetika memakai fungsi bawaan \`evaluasi()\`:

\`\`\`unul
datang
^^ Translasi kalkulator CLI Python ke UNUL (example/kalkulator/simple.unul)
ketik("Masukkan ekspresi matematika:")
takdir.soft rumus = dengar()
takdir.soft hasil = evaluasi(rumus)
ketik("Hasil: " + hasil)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, dengar & evaluasi valid).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-25',
    category: 'translation',
    title: 'Translasi C switch/case ke cocokkan / kasus / lain / putus',
    sourceRef: 'unul.dev/docs/alur-kendali',
    userPrompt:
      'Terjemahkan blok switch-case bahasa C ini ke UNUL:\nswitch (perintah) { case "latih": ... break; case "uji": ... break; default: ... }',
    unulCode: `datang
^^ Translasi switch/case C ke cocokkan/kasus UNUL
takdir.soft perintah = "latih"
cocokkan perintah maka
    kasus "latih" maka
        ketik("Memulai pelatihan QLoRA Unsloth...")
    putus
    kasus "uji" maka
        ketik("Menjalankan benchmark Pass@1 Enki...")
    putus
    lain maka
        ketik("Perintah tidak dikenali.")
    putus
putus
pergi`,
    assistantResponse: `Pola \`switch / case / default\` C dipetakan langsung ke \`cocokkan ... maka\`, \`kasus ... maka ... putus\`, dan \`lain maka\`, lalu ditutup dengan \`putus\`:

\`\`\`unul
datang
^^ Translasi switch/case C ke cocokkan/kasus UNUL
takdir.soft perintah = "latih"
cocokkan perintah maka
    kasus "latih" maka
        ketik("Memulai pelatihan QLoRA Unsloth...")
    putus
    kasus "uji" maka
        ketik("Menjalankan benchmark Pass@1 Enki...")
    putus
    lain maka
        ketik("Perintah tidak dikenali.")
    putus
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Lolos verifikasi Enki (exit_code = 0, struktur cocokkan valid).',
    createdAt: '2026-11-25',
  },

  // =========================================================
  // 03. PERBAIKAN KIAMAT (6 baris = 19%, target 20%)
  // =========================================================
  {
    id: 'seed-09',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Hukum Takdir Dilanggar (takdir.hard)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_hard.unul',
    userPrompt:
      'Kode berikut memicu "Hukum Takdir Dilanggar!":\ndatang\ntakdir.hard LORA_RANK = 16\nLORA_RANK = 32\nketik(LORA_RANK)\npergi\nBagaimana perbaikannya?',
    unulCode: `datang
^^ Ubah takdir.hard menjadi takdir.soft jika nilai perlu dimutasi
takdir.soft lora_rank = 16
lora_rank = 32
ketik("LoRA rank terbaru: " + lora_rank)
pergi`,
    assistantResponse: `\`takdir.hard\` bersifat konstanta abadi (immutable) di Enki Engine. Jika nilai perlu diperbarui saat runtime, deklarasikan dengan \`takdir.soft\`:

\`\`\`unul
datang
^^ Ubah takdir.hard menjadi takdir.soft jika nilai perlu dimutasi
takdir.soft lora_rank = 16
lora_rank = 32
ketik("LoRA rank terbaru: " + lora_rank)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Perbaikan lolos verifikasi Enki (exit_code = 0).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-10',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Sihir Array Tertidur pada ko()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_ko.unul',
    userPrompt:
      'Compiler menolak kode saya dengan pesan "Sihir Array Tertidur!":\ndatang\ntakdir.soft agen = ko("Colab", "Worker")\nketik(agen)\npergi\nTolong perbaiki.',
    unulCode: `datang
untuk array.dinamis
^^ Tambahkan pragma memori dinamis dan gunakan literal array [...] (bukan ko() multi-argumen)
takdir.soft agen = ["Colab", "Worker"]
ketik("Agen aktif: " + agen)
pergi`,
    assistantResponse: `Ada dua penyebab utama di Enki Engine C: (1) alokasi heap array dinamis wajib diaktifkan dengan pragma \`untuk array.dinamis\` di awal skrip agar tidak memicu \`Sihir Array Tertidur!\`, dan (2) \`ko()\` bukan konstruktor array multi-argumen (melainkan pengambil nilai objek/array 1–2 argumen); pembuatan daftar harus memakai literal array \`["Colab", "Worker"]\`:

\`\`\`unul
datang
untuk array.dinamis
^^ Tambahkan pragma memori dinamis dan gunakan literal array [...] (bukan ko() multi-argumen)
takdir.soft agen = ["Colab", "Worker"]
ketik("Agen aktif: " + agen)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Perbaikan lolos verifikasi Enki C asli (exit_code = 0, pragma & literal [...]).',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-26',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Peringatan Dimensi pada sowan .unul',
    sourceRef: 'unul.dev/docs/kiamat',
    userPrompt:
      'Skrip saya gagal dengan "Pustaka \'alat.unul\' DITOLAK! PERINGATAN DIMENSI":\ndatang\nsowan "alat.unul"\nketik("Siap")\npergi\nBagaimana cara memperbaikinya?',
    unulCode: `datang
^^ Hukum Dimensi: sowan hanya untuk .unll; gunakan baca() untuk membaca berkas .unul
sowan "matematika.unll"
takdir.soft isi_arsip = baca("alat.unul")
ketik("Pustaka .unll dimuat dan arsip terbaca: " + isi_arsip)
pergi`,
    assistantResponse: `Perintah \`sowan\` khusus mengimpor berkas pustaka berekstensi \`.unll\` (jika ekstensi dihilangkan, Enki otomatis menambahkan \`.unll\` dan mencarinya di 5 jalur Radar UNUL). Ubah target pustaka ke \`.unll\`; jika ingin membaca isi teks berkas \`.unul\`, gunakan \`baca()\`:

\`\`\`unul
datang
^^ Hukum Dimensi: sowan hanya untuk .unll; gunakan baca() untuk membaca berkas .unul
sowan "matematika.unll"
takdir.soft isi_arsip = baca("alat.unul")
ketik("Pustaka .unll dimuat dan arsip terbaca: " + isi_arsip)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Perbaikan lolos verifikasi Enki (exit_code = 0).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-27',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Hukum Karma Kehilangan Ujung (putus)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_putus.unul',
    userPrompt:
      'Enki menampilkan galat "Hukum Karma kehilangan ujung (\'putus\')!" pada kode berikut:\ndatang\ntakdir.soft skor = 85\njika skor >= 80 maka\n    ketik("Lulus Benchmark")\npergi\nPerbaiki skripnya.',
    unulCode: `datang
^^ Setiap blok jika/siklus/effort/fungsi WAJIB ditutup dengan kata kunci putus
takdir.soft skor = 85
jika skor >= 80 maka
    ketik("Lulus Benchmark")
putus
pergi`,
    assistantResponse: `Parser Enki mewajibkan setiap blok pembuka \`maka\` ditutup secara eksplisit oleh kata kunci \`putus\` sebelum \`pergi\`:

\`\`\`unul
datang
^^ Setiap blok jika/siklus/effort/fungsi WAJIB ditutup dengan kata kunci putus
takdir.soft skor = 85
jika skor >= 80 maka
    ketik("Lulus Benchmark")
putus
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Perbaikan lolos verifikasi Enki (exit_code = 0).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-28',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Typo Variabel (cari_saran_typo)',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_typo.unul',
    userPrompt:
      'Mengapa Enki mengeluarkan pesan "Variabel \'penguna_utama\' tidak ditemukan. Apakah maksud Anda \'pengguna_utama\'?" pada kode:\ndatang\ntakdir.soft pengguna_utama = "Arsitek Enki"\nketik(penguna_utama)\npergi',
    unulCode: `datang
^^ Perbaiki ejaan penguna_utama -> pengguna_utama sesuai deklarasi takdir.soft
takdir.soft pengguna_utama = "Arsitek Enki"
ketik(pengguna_utama)
pergi`,
    assistantResponse: `Mesin Enki memakai fungsi jarak Levenshtein (\`cari_saran_typo\`) dengan ambang jarak <= 2 untuk mendeteksi salah eja variabel. Samakan pemanggilan \`penguna_utama\` menjadi \`pengguna_utama\`:

\`\`\`unul
datang
^^ Perbaiki ejaan penguna_utama -> pengguna_utama sesuai deklarasi takdir.soft
takdir.soft pengguna_utama = "Arsitek Enki"
ketik(pengguna_utama)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Perbaikan lolos verifikasi Enki (exit_code = 0).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-29',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Brankas .anu Terkunci pada tarik_rahasia()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_anu.unul',
    userPrompt:
      'Skrip saya gagal membaca token rahasia karena pesan "Brankas .anu Terkunci!":\ndatang\ntakdir.soft token = tarik_rahasia("HF_TOKEN")\nketik(token)\npergi\nApa yang kurang?',
    unulCode: `datang
butuh .anu
^^ Pragma butuh .anu wajib dideklarasikan sebelum memanggil tarik_rahasia()
takdir.soft token = tarik_rahasia("HF_TOKEN")
ketik("Token terikat: " + token)
pergi`,
    assistantResponse: `Enki mengunci akses berkas rahasia \`.anu\` secara default agar skrip tidak membaca kredensial diam-diam. Tambahkan pragma \`butuh .anu\` di bagian atas blok \`datang\`:

\`\`\`unul
datang
butuh .anu
^^ Pragma butuh .anu wajib dideklarasikan sebelum memanggil tarik_rahasia()
takdir.soft token = tarik_rahasia("HF_TOKEN")
ketik("Token terikat: " + token)
pergi
\`\`\``,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Perbaikan lolos verifikasi Enki (exit_code = 0, butuh .anu aktif).',
    createdAt: '2026-11-25',
  },

  // =========================================================
  // 04. KONSEP & ARSITEKTUR (5 baris = 16%, target 15%)
  // =========================================================
  {
    id: 'seed-11',
    category: 'qa',
    title: 'Perbedaan Memori array.statis (Arena 5 MB) vs array.dinamis',
    sourceRef: 'unul.dev/docs/memori-arena',
    userPrompt:
      'Kapan pengembang UNUL harus memilih pragma "untuk array.statis" dibanding "untuk array.dinamis"?',
    assistantResponse:
      'Pilih `untuk array.statis` saat membutuhkan performa deterministik dan alokasi nol-fragmentasi di dalam Arena 5 MB Enki—ideal untuk buffer game TUI/GUI, loop fisika, atau vektor numerik tetap (pragma ini juga mengaktifkan fungsi inspeksi kunci `ku(obj)`). Pilih `untuk array.dinamis` saat ukuran koleksi literal `[...]` atau objek perlu tumbuh/berubah secara dinamis di heap pada waktu eksekusi (`tambah_array()`, `ambil_array()`, hasil query `.imah`, sekaligus mengaktifkan fungsi inspeksi nilai `ko(obj)`).',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis dokumentasi unul.dev.',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-12',
    category: 'qa',
    title: 'Hukum Dimensi Sowan & 5 Jalur Radar Pustaka UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/app/tes_sowan.unul',
    userPrompt:
      'Mengapa perintah sowan menolak file .unul dan dari mana saja Radar UNUL mencari file .unll?',
    assistantResponse:
      'Berdasarkan Hukum Dimensi Enki Engine, berkas `.unul` adalah program eksekusi mandiri, sedangkan `.unll` adalah pustaka reusable. Menjalankan `sowan "file.unul"` memicu Peringatan Dimensi (gunakan `baca()` untuk membaca isinya sebagai data). Saat memuat `.unll`, Radar UNUL menyisir 5 lokasi secara berurutan: (1) `./`, (2) `./lib/`, (3) `/usr/lib/unul/` atau `/opt/unul/lib/`, (4) `~/.unul/lib/`, dan (5) `~/.local/lib/unul/`.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis enki_interpreter.c.',
    createdAt: '2026-11-24',
  },
  {
    id: 'seed-30',
    category: 'qa',
    title: 'Arsitektur Dual-Target OTIM (.otim) & SNUL (.snul) pada Enki',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todo-gui',
    userPrompt:
      'Bagaimana cara kerja pemisahan berkas .otim dan .snul di UNUL, dan apa peran retas_memori_dom()?',
    assistantResponse:
      'Dalam arsitektur UI UNUL, berkas `.otim` mendefinisikan struktur komponen deklaratif di dalam batas `#!datang ... pergi!#` (seperti `<wadah>`, `<judul>`, `<masukan>`, `<tombol>`), sedangkan berkas `.snul` mendefinisikan gaya visual berbasis selector `@nama` lengkap dengan warna RGBA 8-digit (`#1E1E1EFF`) dan pseudo-state seperti `@tombol:hover`. Satu definisi OTIM+SNUL dapat dirender ke terminal TUI maupun jendela desktop Raylib GUI, sementara `retas_memori_dom(layar, id, nilai)` memutasi konten komponen secara langsung di memori tanpa merender ulang seluruh halaman.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis example/todo-gui & example/todolist-tui.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-31',
    category: 'qa',
    title: 'Ekosistem Ekstensi Berkas UNUL (.unul, .unll, .imah, .choe, .anu)',
    sourceRef: 'github.com/wisatamasalalu/unul',
    userPrompt:
      'Jelaskan fungsi masing-masing ekstensi berkas resmi di ekosistem bahasa pemrograman UNUL dan apa yang terjadi pada kode setelah kata kunci pergi.',
    assistantResponse:
      'Ekosistem UNUL memisahkan peran berkas secara ketat: `.unul` untuk program eksekusi utama, `.unll` untuk pustaka modul yang dimuat lewat `sowan`, `.imah` untuk database kapsul persisten (`ekspor`/`impor`/`cari_imah`), `.choe` untuk arsip terenkripsi (`enkripsi_berkas`), `.anu` untuk brankas variabel rahasia (wajib pragma `butuh .anu`), serta `.otim`/`.snul` untuk tata letak dan gaya UI. Selain itu, kata kunci `pergi` menutup eksekusi secara mutlak—baris apa pun setelah `pergi` diabaikan oleh interpreter Enki sehingga aman dipakai untuk catatan akhir atau uji batas eksekusi.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis spesifikasi repositori github.com/wisatamasalalu/unul.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-32',
    category: 'qa',
    title: 'Indeks Array 1-Based & Kanvas TUI Mini-Games (snake.unul & flappy.unul)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/mini-games',
    userPrompt:
      'Mengapa akses array di UNUL dimulai dari indeks 1, dan API apa yang dipakai contoh game seperti snake.unul atau flappy.unul di terminal?',
    assistantResponse:
      'Seluruh koleksi array di UNUL (termasuk array literal `[...]`, hasil inspeksi nilai/kunci `ko(obj)`/`ku(obj)`, dan hasil `pecah_teks()`) menggunakan pengindeksan berbasis 1 (`elemen[1]` adalah item pertama, sebagaimana terlihat pada `wujud_baru.kekuatan[2]` di `tes_imah.unul` dan loop `i = 1` hingga `jumlah` di `todolist-tui/app.unul`). Untuk membangun game interaktif terminal seperti `snake.unul` dan `flappy.unul`, Enki menyediakan API kanvas TUI non-blocking: `layar_alternatif_buka()`, `layar_bersih()`, `layar_piksel()`, `layar_cetak()`, dan `layar_baca_tombol()`.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis example/mini-games & tests/c/tes_imah.unul.',
    createdAt: '2026-11-25',
  },
  // =========================================================
  // TAMBAHAN 28 BARIS KURASI (TOTAL 60 BARIS: 24 / 15 / 12 / 9)
  // FOKUS: CLI, TUI INTERAKTIF, MINI-GAME TERMINAL & DWIBAHASA ID/EN
  // =========================================================

  // --- GENERASI KODE TAMBAHAN (+11 baris -> total 24 = 40%) ---
  {
    id: 'seed-33',
    category: 'code_gen',
    title: 'Game Snake Terminal: Kanvas TUI layar_piksel & Apel Acak',
    sourceRef: 'github.com/wisatamasalalu/unul/example/mini-games/snake.unul',
    userPrompt:
      'Buatkan program UNUL untuk menginisialisasi arena game Snake di terminal dengan batas dinding biru, posisi apel acak lewat acak(), dan koordinat tubuh ular dinamis.',
    assistantResponse:
      'Contoh ini mengikuti arsitektur kanvas TUI resmi di `example/mini-games/snake.unul` menggunakan `untuk array.dinamis`, `layar_bersih()`, `layar_piksel()`, dan `acak()`:\n\n```unul\ndatang\nuntuk array.dinamis\n^^ Inisialisasi kanvas game Snake TUI (example/mini-games/snake.unul)\ntakdir.hard LEBAR = 50\ntakdir.hard TINGGI = 20\ntakdir.soft ular_x = [10, 9, 8]\ntakdir.soft ular_y = [5, 5, 5]\ntakdir.soft makan_x = acak(2, 48)\ntakdir.soft makan_y = acak(2, 19)\ntakdir.soft skor = 0\n\nlayar_bersih()\nlayar_piksel(1, 1, "garis_h", "#4444FF")\nlayar_piksel(LEBAR, TINGGI, "garis_v", "#4444FF")\nlayar_piksel(makan_x, makan_y, "titik", "#00FF00")\nlayar_piksel(10, 5, "penuh", "#FF0000")\nketik("Snake TUI aktif | Skor: " + skor + " | Tubuh: " + ular_x)\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ Inisialisasi kanvas game Snake TUI (example/mini-games/snake.unul)
takdir.hard LEBAR = 50
takdir.hard TINGGI = 20
takdir.soft ular_x = [10, 9, 8]
takdir.soft ular_y = [5, 5, 5]
takdir.soft makan_x = acak(2, 48)
takdir.soft makan_y = acak(2, 19)
takdir.soft skor = 0

layar_bersih()
layar_piksel(1, 1, "garis_h", "#4444FF")
layar_piksel(LEBAR, TINGGI, "garis_v", "#4444FF")
layar_piksel(makan_x, makan_y, "titik", "#00FF00")
layar_piksel(10, 5, "penuh", "#FF0000")
ketik("Snake TUI aktif | Skor: " + skor + " | Tubuh: " + ular_x)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki lulus (example/mini-games/snake.unul).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-34',
    category: 'code_gen',
    title: 'Game Tic-Tac-Toe CLI: State Papan 1-Indexed & Cek Pemenang',
    sourceRef: 'github.com/wisatamasalalu/unul/example/tic-tac-toe/main.unul',
    userPrompt:
      'Tulis kode UNUL untuk papan game Tic-Tac-Toe 3x3 (9 sel 1-indexed) beserta fungsi pengecekan pemenang baris dan pemuatan gaya SNUL.',
    assistantResponse:
      'Sesuai pola `example/tic-tac-toe/main.unul`, papan disimpan dalam array dinamis 9 elemen 1-indexed dan baris pertama diperiksa dengan mengirimkan `papan[1]`, `papan[2]`, `papan[3]` ke fungsi `cek_baris()`:\n\n```unul\ndatang\nuntuk array.dinamis\n^^ State game Tic-Tac-Toe 1-indexed (example/tic-tac-toe/main.unul)\ntakdir.soft gaya_snul = "@wadah.utama { lebar: 36; warna_teks: cyan; }"\ntulis("gaya_ttt.snul", gaya_snul)\ntakdir.soft kosmetik = muat_snul("gaya_ttt.snul")\ntakdir.soft papan = ["X", "X", "X", "-", "O", "-", "O", "-", "-"]\ntakdir.soft giliran = "X"\n\nciptakan fungsi cek_baris(a, b, c) maka\n    jika a != "-" maka\n        jika a == b maka\n            jika b == c maka\n                pulang a\n            putus\n        putus\n    putus\n    pulang "-"\nputus\n\ntakdir.soft pemenang = cek_baris(papan[1], papan[2], papan[3])\nketik("Giliran: " + giliran + " | Pemenang: " + pemenang)\nketik("Papan aktif: " + papan + " | Gaya: " + kosmetik)\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ State game Tic-Tac-Toe 1-indexed (example/tic-tac-toe/main.unul)
takdir.soft gaya_snul = "@wadah.utama { lebar: 36; warna_teks: cyan; }"
tulis("gaya_ttt.snul", gaya_snul)
takdir.soft kosmetik = muat_snul("gaya_ttt.snul")
takdir.soft papan = ["X", "X", "X", "-", "O", "-", "O", "-", "-"]
takdir.soft giliran = "X"

ciptakan fungsi cek_baris(a, b, c) maka
    jika a != "-" maka
        jika a == b maka
            jika b == c maka
                pulang a
            putus
        putus
    putus
    pulang "-"
putus

takdir.soft pemenang = cek_baris(papan[1], papan[2], papan[3])
ketik("Giliran: " + giliran + " | Pemenang: " + pemenang)
ketik("Papan aktif: " + papan + " | Gaya: " + kosmetik)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (cek_baris menggunakan indeks 1-based papan[1..3]).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-35',
    category: 'code_gen',
    title: 'Monster Virtual Pet CLI: Rakit Layar ASCII & Save .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-ram-only.unul',
    userPrompt:
      'Buatkan skrip virtual pet CLI di UNUL yang mengekstrak status lapar/bahagia ke variabel datar, merakit wajah ASCII monster, dan menyimpan progres ke monster.imah dengan perisai coba...tabu.',
    assistantResponse:
      'Pola di `example/monster-cli/main-ram-only.unul` memisahkan status ke variabel datar agar mutasi layar deterministik serta membungkus `ekspor()` objek progres `.imah` dalam Hukum Tabu:\n\n```unul\ndatang\nuntuk array.dinamis\n^^ Virtual pet CLI dengan tampilan ASCII & save progres lengkap ke .imah\ntakdir.soft nama_monster = "UNULZILLA"\ntakdir.soft stat_lapar = 14\ntakdir.soft stat_bahagia = 26\ntakdir.soft wajah = "( O _ O )"\n\njika stat_bahagia > 20 maka\n    wajah = "( ^ _ ^ )"\nputus\njika stat_lapar > 30 maka\n    wajah = "( x _ x )"\nputus\n\ntakdir.soft progres = {\n    "nama": nama_monster,\n    "lapar": stat_lapar,\n    "bahagia": stat_bahagia\n}\n\ncoba maka\n    takdir.soft jejak = cari("monster.imah")\n    ekspor(progres, "monster.imah")\n    ketik("Progres monster tersimpan ke monster.imah (jejak: " + jejak + ")")\ntabu melanggar ralat maka\n    ketik("Gagal menyimpan progres untuk " + nama_monster)\npasrah\n\nketik("Monster: " + nama_monster + " " + wajah)\nketik("Lapar: " + stat_lapar + " | Bahagia: " + stat_bahagia)\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ Virtual pet CLI dengan tampilan ASCII & save progres lengkap ke .imah
takdir.soft nama_monster = "UNULZILLA"
takdir.soft stat_lapar = 14
takdir.soft stat_bahagia = 26
takdir.soft wajah = "( O _ O )"

jika stat_bahagia > 20 maka
    wajah = "( ^ _ ^ )"
putus
jika stat_lapar > 30 maka
    wajah = "( x _ x )"
putus

takdir.soft progres = {
    "nama": nama_monster,
    "lapar": stat_lapar,
    "bahagia": stat_bahagia
}

coba maka
    takdir.soft jejak = cari("monster.imah")
    ekspor(progres, "monster.imah")
    ketik("Progres monster tersimpan ke monster.imah (jejak: " + jejak + ")")
tabu melanggar ralat maka
    ketik("Gagal menyimpan progres untuk " + nama_monster)
pasrah

ketik("Monster: " + nama_monster + " " + wajah)
ketik("Lapar: " + stat_lapar + " | Bahagia: " + stat_bahagia)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (simpan objek progres lengkap ke monster.imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-36',
    category: 'code_gen',
    title: 'Todolist TUI: Normalisasi Lebar 48 Karakter dengan pecah_teks & effort',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todolist-tui/app.unul',
    userPrompt:
      'Tulis kode UNUL untuk memecah teks daftar tugas menggunakan pecah_teks(), membersihkan karakter baris baru via ganti_teks(), dan mengisi spasi padding TUI dengan pengaman jika sisa > 0 sebelum effort.',
    assistantResponse:
      'Di `example/todolist-tui/app.unul`, setiap baris TUI dibersihkan dari karakter baris baru via `ganti_teks()`, dipecah via `pecah_teks()`, lalu dipadding hingga 48 karakter menggunakan `jika sisa > 0 maka effort sisa kali maka ... putus`:\n\n```unul\ndatang\nuntuk array.dinamis\n^^ Format lebar baris TUI 48 karakter (example/todolist-tui/app.unul)\ntakdir.hard LEBAR_TUI = 48\ntakdir.soft mentah = "1. Validasi Enki|2. Latih QLoRA\\n3. Push GGUF"\ntakdir.soft tanpa_enter = ganti_teks(mentah, "\\n", "|")\ntakdir.soft baris_list = pecah_teks(tanpa_enter, "|")\ntakdir.soft baris_pertama = baris_list[1]\ntakdir.soft len_teks = panjang(baris_pertama)\ntakdir.soft sisa = LEBAR_TUI - len_teks\ntakdir.soft spasi = ""\n\njika sisa > 0 maka\n    effort sisa kali maka\n        spasi = spasi + " "\n    putus\nputus\n\nketik("Daftar terpecah: " + baris_list)\nketik("Baris TUI (48 char): [" + baris_pertama + spasi + "]")\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ Format lebar baris TUI 48 karakter (example/todolist-tui/app.unul)
takdir.hard LEBAR_TUI = 48
takdir.soft mentah = "1. Validasi Enki|2. Latih QLoRA\\n3. Push GGUF"
takdir.soft tanpa_enter = ganti_teks(mentah, "\\n", "|")
takdir.soft baris_list = pecah_teks(tanpa_enter, "|")
takdir.soft baris_pertama = baris_list[1]
takdir.soft len_teks = panjang(baris_pertama)
takdir.soft sisa = LEBAR_TUI - len_teks
takdir.soft spasi = ""

jika sisa > 0 maka
    effort sisa kali maka
        spasi = spasi + " "
    putus
putus

ketik("Daftar terpecah: " + baris_list)
ketik("Baris TUI (48 char): [" + baris_pertama + spasi + "]")
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (ganti_teks newline + effort sisa kali).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-37',
    category: 'code_gen',
    title: 'Formulir Registrasi CLI Interaktif dengan sowan .unll & butuh .anu',
    sourceRef: 'github.com/wisatamasalalu/unul/example/unul-interaktif/main.unul',
    userPrompt:
      'Buatkan program CLI registrasi interaktif di UNUL yang menggabungkan pragma array dinamis, brankas butuh .anu, impor pustaka sowan "pustaka/registrasi.unll", dan evaluasi status pendaftaran bertingkat.',
    assistantResponse:
      'Mengikuti struktur resmi `example/unul-interaktif/main.unul`, pragma dideklarasikan tepat di bawah `datang`, disusul `sowan` ke pustaka `.unll` dan evaluasi status bertingkat `jika ... lain jika ... lain maka`:\n\n```unul\ndatang\nuntuk array.dinamis\nbutuh .anu\n^^ CLI Registrasi Interaktif (example/unul-interaktif/main.unul)\nsowan "pustaka/registrasi.unll"\ntakdir.hard NAMA_PORTAL = "UNUL AI Community"\ntakdir.soft kunci_api = tarik_rahasia("REG_SALT")\ntakdir.soft nama_user = tanya("Masukkan nama kontributor: ")\ntakdir.soft status = "BERHASIL"\n\njika nama_user == "" maka\n    status = "GAGAL_NAMA"\nlain jika status == "BERHASIL" maka\n    ketik("Selamat datang di " + NAMA_PORTAL + ", " + nama_user)\nlain maka\n    ketik("Pendaftaran dibatalkan.")\nputus\n\nketik("Token verifikasi siap: " + hash(nama_user + kunci_api))\npergi\n```',
    unulCode: `datang
untuk array.dinamis
butuh .anu
^^ CLI Registrasi Interaktif (example/unul-interaktif/main.unul)
sowan "pustaka/registrasi.unll"
takdir.hard NAMA_PORTAL = "UNUL AI Community"
takdir.soft kunci_api = tarik_rahasia("REG_SALT")
takdir.soft nama_user = tanya("Masukkan nama kontributor: ")
takdir.soft status = "BERHASIL"

jika nama_user == "" maka
    status = "GAGAL_NAMA"
lain jika status == "BERHASIL" maka
    ketik("Selamat datang di " + NAMA_PORTAL + ", " + nama_user)
lain maka
    ketik("Pendaftaran dibatalkan.")
putus

ketik("Token verifikasi siap: " + hash(nama_user + kunci_api))
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (example/unul-interaktif/main.unul).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-38',
    category: 'code_gen',
    title: 'Kalkulator CLI Multi-Operator dengan dengar() & Perisai Pembagian Nol',
    sourceRef: 'github.com/wisatamasalalu/unul/example/kalkulator/main.unul',
    userPrompt:
      'Buat program kalkulator CLI di UNUL yang menerima dua angka dan operator (+, -, *, /) lewat dengar(), menangani cabang dengan cocokkan/kasus, serta melindungi pembagian nol menggunakan Hukum Tabu.',
    assistantResponse:
      'Contoh ini membaca dua angka dan operator langsung dari stdin menggunakan `dengar()` dan `ke_angka()`, mencabangkannya lewat `cocokkan`, serta melindungi pembagian nol dengan perisai `coba...tabu...pasrah`:\n\n```unul\ndatang\n^^ Kalkulator CLI aman dari Hukum Enlil (example/kalkulator/main.unul)\nketik("Masukkan angka pertama:")\ntakdir.soft a = ke_angka(dengar())\nketik("Masukkan operator (+, -, *, /):")\ntakdir.soft op = dengar()\nketik("Masukkan angka kedua:")\ntakdir.soft b = ke_angka(dengar())\n\ncocokkan op maka\n    kasus "+" maka\n        ketik("Hasil tambah: " + (a + b))\n    putus\n    kasus "-" maka\n        ketik("Hasil kurang: " + (a - b))\n    putus\n    kasus "*" maka\n        ketik("Hasil kali: " + (a * b))\n    putus\n    kasus "/" maka\n        coba maka\n            ketik("Hasil bagi: " + (a / b))\n        tabu melanggar ralat maka\n            ketik("Kiamat dicegah: tidak bisa membagi dengan nol.")\n        pasrah\n    putus\n    lain maka\n        ketik("Operator tidak dikenal.")\n    putus\nputus\npergi\n```',
    unulCode: `datang
^^ Kalkulator CLI aman dari Hukum Enlil (example/kalkulator/main.unul)
ketik("Masukkan angka pertama:")
takdir.soft a = ke_angka(dengar())
ketik("Masukkan operator (+, -, *, /):")
takdir.soft op = dengar()
ketik("Masukkan angka kedua:")
takdir.soft b = ke_angka(dengar())

cocokkan op maka
    kasus "+" maka
        ketik("Hasil tambah: " + (a + b))
    putus
    kasus "-" maka
        ketik("Hasil kurang: " + (a - b))
    putus
    kasus "*" maka
        ketik("Hasil kali: " + (a * b))
    putus
    kasus "/" maka
        coba maka
            ketik("Hasil bagi: " + (a / b))
        tabu melanggar ralat maka
            ketik("Kiamat dicegah: tidak bisa membagi dengan nol.")
        pasrah
    putus
    lain maka
        ketik("Operator tidak dikenal.")
    putus
putus
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (input dinamis dengar() + cocokkan + Hukum Tabu).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-39',
    category: 'code_gen',
    title: '[EN] Interactive Terminal Game Loop (Flappy TUI Frame & Input)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/mini-games/flappy.unul',
    userPrompt:
      'Write a UNUL terminal mini-game frame setup using alternate screen buffer, non-blocking key reading (layar_baca_tombol), pixel drawing, frame pacing with jeda(), and clean screen restoration.',
    assistantResponse:
      'In UNUL Enki Engine (`example/mini-games/flappy.unul`), terminal games open an alternate screen with `layar_alternatif_buka()`, draw via `layar_piksel()` and `layar_cetak()`, read input with `layar_baca_tombol()`, pace frames using `jeda()`, and restore the terminal via `layar_alternatif_tutup()`:\n\n```unul\ndatang\n^^ Non-blocking TUI game frame (example/mini-games/flappy.unul)\nlayar_alternatif_buka()\ntakdir.soft burung_y = 8\ntakdir.soft skor = 0\n\neffort 3 kali maka\n    layar_bersih()\n    takdir.soft tombol = layar_baca_tombol()\n    jika tombol == " " maka\n        burung_y = burung_y - 2\n    lain maka\n        burung_y = burung_y + 1\n    putus\n    layar_piksel(10, burung_y, "penuh", "#FFD700")\n    layar_cetak(2, 1, "SCORE: " + skor, "#FFFFFF")\n    jeda(50)\n    skor = skor + 1\nputus\n\nlayar_alternatif_tutup()\nketik("Game finished with final score: " + skor)\npergi\n```',
    unulCode: `datang
^^ Non-blocking TUI game frame (example/mini-games/flappy.unul)
layar_alternatif_buka()
takdir.soft burung_y = 8
takdir.soft skor = 0

effort 3 kali maka
    layar_bersih()
    takdir.soft tombol = layar_baca_tombol()
    jika tombol == " " maka
        burung_y = burung_y - 2
    lain maka
        burung_y = burung_y + 1
    putus
    layar_piksel(10, burung_y, "penuh", "#FFD700")
    layar_cetak(2, 1, "SCORE: " + skor, "#FFFFFF")
    jeda(50)
    skor = skor + 1
putus

layar_alternatif_tutup()
ketik("Game finished with final score: " + skor)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (jeda frame pacing & EN output).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-40',
    category: 'code_gen',
    title: '[EN] CLI Authentication Prompt with tanya(), bisik() & hash()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'Write a UNUL CLI login script that prompts for a username using tanya(), reads a masked password using bisik(), hashes the credential with a vault salt from butuh .anu, and prints the verification result.',
    assistantResponse:
      'UNUL separates plain CLI prompts (`tanya()`) from masked secret prompts (`bisik()`) and enforces `butuh .anu` whenever reading vault secrets via `tarik_rahasia()`:\n\n```unul\ndatang\nbutuh .anu\n^^ CLI login with masked password input (tests/c/tes_sistem_login.unul)\ntakdir.hard SALT_AUTH = tarik_rahasia("AUTH_SALT")\ntakdir.soft pengguna = tanya("Username: ")\ntakdir.soft sandi = bisik("Password: ")\ntakdir.soft sidik = hash(pengguna + ":" + sandi + ":" + SALT_AUTH)\n\njika panjang(pengguna) > 0 maka\n    ketik("Authentication processed for " + pengguna)\n    ketik("Session hash: " + sidik)\nlain maka\n    ketik("Username cannot be empty.")\nputus\npergi\n```',
    unulCode: `datang
butuh .anu
^^ CLI login with masked password input (tests/c/tes_sistem_login.unul)
takdir.hard SALT_AUTH = tarik_rahasia("AUTH_SALT")
takdir.soft pengguna = tanya("Username: ")
takdir.soft sandi = bisik("Password: ")
takdir.soft sidik = hash(pengguna + ":" + sandi + ":" + SALT_AUTH)

jika panjang(pengguna) > 0 maka
    ketik("Authentication processed for " + pengguna)
    ketik("Session hash: " + sidik)
lain maka
    ketik("Username cannot be empty.")
putus
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (consistent EN prompts & output).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-41',
    category: 'code_gen',
    title: '[EN] Interactive CLI Menu Router with cocokkan & State Loop',
    sourceRef: 'unul.dev/docs/alur-kendali',
    userPrompt:
      'Create a UNUL CLI menu router that displays 3 commands (status, train, exit), dispatches the selected command using cocokkan/kasus, and updates an active state flag cleanly.',
    assistantResponse:
      'Display the available commands, read the user selection via `tanya()`, and dispatch it cleanly with `cocokkan ... kasus ... putus`:\n\n```unul\ndatang\n^^ Interactive CLI command router in UNUL\nketik("=== UNUL CLI Menu ===")\nketik("1. status | 2. train | 3. exit")\ntakdir.soft perintah = tanya("Select command (status/train/exit): ")\ntakdir.soft aktif = 1\n\ncocokkan perintah maka\n    kasus "status" maka\n        ketik("Enki status: ready for local inference.")\n    putus\n    kasus "train" maka\n        ketik("Starting QLoRA Unsloth fine-tuning workflow...")\n    putus\n    kasus "exit" maka\n        aktif = 0\n        ketik("Exiting UNUL AI CLI.")\n    putus\n    lain maka\n        ketik("Unknown command: " + perintah)\n    putus\nputus\nketik("Active flag: " + aktif)\npergi\n```',
    unulCode: `datang
^^ Interactive CLI command router in UNUL
ketik("=== UNUL CLI Menu ===")
ketik("1. status | 2. train | 3. exit")
takdir.soft perintah = tanya("Select command (status/train/exit): ")
takdir.soft aktif = 1

cocokkan perintah maka
    kasus "status" maka
        ketik("Enki status: ready for local inference.")
    putus
    kasus "train" maka
        ketik("Starting QLoRA Unsloth fine-tuning workflow...")
    putus
    kasus "exit" maka
        aktif = 0
        ketik("Exiting UNUL AI CLI.")
    putus
    lain maka
        ketik("Unknown command: " + perintah)
    putus
putus
ketik("Active flag: " + aktif)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (interactive menu + EN output).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-42',
    category: 'code_gen',
    title: '[EN] CLI Dice & Random Loot Simulator with acak() and Dynamic ko()',
    sourceRef: 'github.com/wisatamasalalu/unul/example/mini-games/main.unul',
    userPrompt:
      'Write a UNUL CLI mini-game utility that rolls a 6-sided die 3 times using effort and acak(1, 6), stores loot tiers in a dynamic ko() list, and prints the total roll score.',
    assistantResponse:
      'Declare `untuk array.dinamis` at the top so Enki enables dynamic heap arrays `[...]` and the `ko(obj)` value-extractor, then roll `acak(1, 6)` inside `effort 3 kali maka ... putus` and accumulate `total = total + dadu`:\n\n```unul\ndatang\nuntuk array.dinamis\n^^ CLI Dice & Loot Simulator (example/mini-games/main.unul)\ntakdir.soft hadiah_tabel = {"t1": "Bronze", "t2": "Silver", "t3": "Gold", "t4": "Legendary"}\ntakdir.soft hadiah = ko(hadiah_tabel)\ntakdir.soft total = 0\n\neffort 3 kali maka\n    takdir.soft dadu = acak(1, 6)\n    total = total + dadu\n    ketik("Dice roll: " + dadu)\nputus\n\nketik("Loot tiers: " + hadiah)\nketik("Total roll score: " + total)\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ CLI Dice & Loot Simulator (example/mini-games/main.unul)
takdir.soft hadiah_tabel = {"t1": "Bronze", "t2": "Silver", "t3": "Gold", "t4": "Legendary"}
takdir.soft hadiah = ko(hadiah_tabel)
takdir.soft total = 0

effort 3 kali maka
    takdir.soft dadu = acak(1, 6)
    total = total + dadu
    ketik("Dice roll: " + dadu)
putus

ketik("Loot tiers: " + hadiah)
ketik("Total roll score: " + total)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (total += dadu, valid ko(obj), EN output).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-43',
    category: 'code_gen',
    title: '[EN] CLI Log Analyzer with baca(), cocok() Regex & tulis() Export',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kecuali_regex.unul',
    userPrompt:
      'Write a UNUL CLI tool that reads a log line, checks if it matches a KIAMAT error pattern via POSIX regex cocok(), formats the summary through a pipe, and writes the report with tulis().',
    assistantResponse:
      'UNUL includes native file I/O (`baca()`, `tulis()`), POSIX regex (`cocok()`), and pipe operators (`|>`) out of the box:\n\n```unul\ndatang\n^^ CLI Log Analyzer with regex & file export\ntakdir.soft log_mentah = ""\ncoba maka\n    log_mentah = baca("enki_build.log")\ntabu melanggar ralat maka\n    log_mentah = "INFO: build clean"\npasrah\ntakdir.soft ada_kiamat = cocok(log_mentah, "KIAMAT")\ntakdir.soft laporan = "status: passed enki validation"\n\njika ada_kiamat == "1" maka\n    laporan = "status: syntax kiamat detected"\nputus\n\ntulis("cli_summary.txt", laporan)\nlaporan |> huruf_besar() |> ketik()\npergi\n```',
    unulCode: `datang
^^ CLI Log Analyzer with regex & file export
takdir.soft log_mentah = ""
coba maka
    log_mentah = baca("enki_build.log")
tabu melanggar ralat maka
    log_mentah = "INFO: build clean"
pasrah
takdir.soft ada_kiamat = cocok(log_mentah, "KIAMAT")
takdir.soft laporan = "status: passed enki validation"

jika ada_kiamat == "1" maka
    laporan = "status: syntax kiamat detected"
putus

tulis("cli_summary.txt", laporan)
laporan |> huruf_besar() |> ketik()
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (safe baca() + EN output).',
    createdAt: '2026-11-25',
  },

  // --- TRANSLASI C/PYTHON TAMBAHAN (+7 baris -> total 15 = 25%) ---
  {
    id: 'seed-44',
    category: 'translation',
    title: 'Translasi Game Loop Python (random.randint + time.sleep) ke TUI UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/example/mini-games/snake.unul',
    userPrompt:
      'Terjemahkan loop mini-game Python berikut ke UNUL:\nimport random, time\nfor _ in range(3):\n    x = random.randint(2, 48)\n    print("Apel di X:", x)\n    time.sleep(0.1)',
    assistantResponse:
      'Di UNUL, `for _ in range(3)` menjadi `effort 3 kali maka ... putus`, `random.randint(2, 48)` menjadi `acak(2, 48)`, dan `time.sleep(0.1)` (100 ms) menjadi `jeda(100)` tanpa perlu `import`:\n\n```unul\ndatang\n^^ Translasi game loop Python ke UNUL (acak + jeda + effort)\neffort 3 kali maka\n    takdir.soft x = acak(2, 48)\n    ketik("Apel di X: " + x)\n    jeda(100)\nputus\npergi\n```',
    unulCode: `datang
^^ Translasi game loop Python ke UNUL (acak + jeda + effort)
effort 3 kali maka
    takdir.soft x = acak(2, 48)
    ketik("Apel di X: " + x)
    jeda(100)
putus
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (effort + acak + jeda(100)).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-45',
    category: 'translation',
    title: 'Translasi Papan Tic-Tac-Toe 0-Indexed Python ke 1-Indexed UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/example/tic-tac-toe/main.unul',
    userPrompt:
      'Terjemahkan inisialisasi dan akses tengah papan Tic-Tac-Toe Python ini ke UNUL (ingat UNUL memakai indeks mulai 1):\nboard = ["-"] * 9\nboard[4] = "X"\nprint("Tengah:", board[4])',
    assistantResponse:
      'Karena seluruh array UNUL dimulai dari indeks 1, posisi tengah papan 3x3 (`board[4]` di Python 0-indexed) bergeser menjadi posisi ke-5 (`papan[5]` di UNUL):\n\n```unul\ndatang\nuntuk array.dinamis\n^^ Translasi papan 0-indexed Python -> 1-indexed UNUL (tengah = indeks 5)\ntakdir.soft papan = ["-", "-", "-", "-", "-", "-", "-", "-", "-"]\npapan[5] = "X"\nketik("Tengah: " + papan[5])\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ Translasi papan 0-indexed Python -> 1-indexed UNUL (tengah = indeks 5)
takdir.soft papan = ["-", "-", "-", "-", "-", "-", "-", "-", "-"]
papan[5] = "X"
ketik("Tengah: " + papan[5])
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (mutasi & pembacaan papan[5] 1-indexed).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-46',
    category: 'translation',
    title: 'Translasi getpass.getpass() + hashlib.sha256() Python ke bisik() + hash() UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_kripto.unul',
    userPrompt:
      'Terjemahkan kode CLI login Python berikut ke UNUL:\nimport getpass, hashlib\npwd = getpass.getpass("PIN: ")\ndigest = hashlib.sha256(pwd.encode()).hexdigest()\nprint(digest)',
    assistantResponse:
      'Fungsi bawaan Enki `bisik()` menggantikan `getpass.getpass()`, dan `hash()` menggantikan `hashlib.sha256()` secara langsung:\n\n```unul\ndatang\n^^ Translasi getpass + hashlib Python ke bisik() + hash() UNUL\ntakdir.soft pin = bisik("PIN: ")\ntakdir.soft digest = hash(pin)\nketik("Digest PIN: " + digest)\npergi\n```',
    unulCode: `datang
^^ Translasi getpass + hashlib Python ke bisik() + hash() UNUL
takdir.soft pin = bisik("PIN: ")
takdir.soft digest = hash(pin)
ketik("Digest PIN: " + digest)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki lulus (translasi getpass/hashlib -> bisik/hash).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-47',
    category: 'translation',
    title: 'Translasi CLI Buffer Statis Bahasa C (int grid[64]) ke Pragma ku() UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/tes_ku.unul',
    userPrompt:
      'Terjemahkan alokasi array statis C untuk peta mini-game berikut ke UNUL:\nint grid[4] = {1, 0, 0, 1};\nprintf("Sel batas: %d\\n", grid[0]);',
    assistantResponse:
      'Array statis stack/arena di C dipetakan ke pragma `untuk array.statis` dengan literal `[1, 0, 0, 1]` (dialokasikan pada Arena 5 MB Enki), sedangkan akses `grid[0]` (0-indexed C) bergeser menjadi `grid[1]` (1-indexed UNUL):\n\n```unul\ndatang\nuntuk array.statis\n^^ Translasi array statis C ke Arena 5 MB UNUL (grid[0] -> grid[1])\ntakdir.soft grid = [1, 0, 0, 1]\nketik("Sel batas: " + grid[1])\npergi\n```',
    unulCode: `datang
untuk array.statis
^^ Translasi array statis C ke Arena 5 MB UNUL (grid[0] -> grid[1])
takdir.soft grid = [1, 0, 0, 1]
ketik("Sel batas: " + grid[1])
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (translasi C static array & grid[1]).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-48',
    category: 'translation',
    title: '[EN] Translate Python File Save/Load (os.path.exists + json) to UNUL .imah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/monster-cli/main-ram-only.unul',
    userPrompt:
      'Translate this Python CLI save-game snippet to UNUL:\nimport os, json\nif os.path.exists("save.json"):\n    data = json.load(open("save.json"))\nelse:\n    data = "NEW_SAVE"\n    json.dump(data, open("save.json", "w"))',
    assistantResponse:
      'In UNUL, persistent state capsules use the native `.imah` format with `cari()`, `impor()`, and `ekspor()`, guarded by `coba ... tabu ... pasrah`:\n\n```unul\ndatang\n^^ Translate Python JSON save/load to UNUL .imah persistence\ntakdir.soft ada_save = cari("save.imah")\ntakdir.soft data_game = "NEW_SAVE"\n\ncoba maka\n    jika panjang(ada_save) > 0 maka\n        data_game = impor("save.imah")\n    lain maka\n        ekspor(data_game, "save.imah")\n    putus\ntabu melanggar ralat maka\n    ekspor(data_game, "save.imah")\npasrah\n\nketik("Active session data: " + data_game)\npergi\n```',
    unulCode: `datang
^^ Translate Python JSON save/load to UNUL .imah persistence
takdir.soft ada_save = cari("save.imah")
takdir.soft data_game = "NEW_SAVE"

coba maka
    jika panjang(ada_save) > 0 maka
        data_game = impor("save.imah")
    lain maka
        ekspor(data_game, "save.imah")
    putus
tabu melanggar ralat maka
    ekspor(data_game, "save.imah")
pasrah

ketik("Active session data: " + data_game)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (EN translation Python JSON -> .imah).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-49',
    category: 'translation',
    title: '[EN] Translate Python String Split & Replace to UNUL pecah_teks() & ganti_teks()',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todolist-tui/app.unul',
    userPrompt:
      'Translate this Python TUI text-cleaning snippet into UNUL:\nraw = "task1,task2,task3"\nclean = raw.replace(",", " | ")\nparts = raw.split(",")\nprint(clean, len(clean))',
    assistantResponse:
      'Map Python `.replace()` to `ganti_teks()`, `.split()` to `pecah_teks()`, and `len()` to `panjang()` (with `untuk array.dinamis` enabled for dynamic lists):\n\n```unul\ndatang\nuntuk array.dinamis\n^^ Translate Python string replace/split/len to UNUL\ntakdir.soft raw = "task1,task2,task3"\ntakdir.soft clean = ganti_teks(raw, ",", " | ")\ntakdir.soft parts = pecah_teks(raw, ",")\ntakdir.soft lebar = panjang(clean)\nketik("Clean: " + clean + " (" + lebar + " chars)")\nketik("Parts: " + parts)\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ Translate Python string replace/split/len to UNUL
takdir.soft raw = "task1,task2,task3"
takdir.soft clean = ganti_teks(raw, ",", " | ")
takdir.soft parts = pecah_teks(raw, ",")
takdir.soft lebar = panjang(clean)
ketik("Clean: " + clean + " (" + lebar + " chars)")
ketik("Parts: " + parts)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (EN output consistency).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-50',
    category: 'translation',
    title: '[EN] Translate C CLI Input & Ternary Status Check to UNUL tanya() & Ternary',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_ternari.unul',
    userPrompt:
      'Translate this C snippet into UNUL:\nint hp = 15;\nconst char* state = (hp > 0) ? "ALIVE" : "GAME_OVER";\nprintf("Player: %s\\n", state);',
    assistantResponse:
      'In UNUL (`tests/c/tes_ternari.unul`), C ternary `cond ? a : b` translates to inline `jika cond maka a lain b`:\n\n```unul\ndatang\n^^ Translate C ternary status expression to UNUL\ntakdir.soft hp = 15\ntakdir.soft status = jika hp > 0 maka "ALIVE" lain "GAME_OVER"\nketik("Player: " + status)\npergi\n```',
    unulCode: `datang
^^ Translate C ternary status expression to UNUL
takdir.soft hp = 15
takdir.soft status = jika hp > 0 maka "ALIVE" lain "GAME_OVER"
ketik("Player: " + status)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki lulus (EN translation C ternary -> UNUL).',
    createdAt: '2026-11-25',
  },

  // --- PERBAIKAN KIAMAT & EDGE-CASE ENKI TAMBAHAN (+6 baris -> total 12 = 20%) ---
  {
    id: 'seed-51',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Indeks 0 pada Papan Tic-Tac-Toe (Harus 1-Indexed)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/tic-tac-toe/main.unul',
    userPrompt:
      'Mengapa kode UNUL game Tic-Tac-Toe ini gagal atau keluar batas saat mengakses sel pertama?\ndatang\nuntuk array.dinamis\ntakdir.soft papan = ko("X", "-", "-")\ntakdir.soft sel_awal = papan[0]\nketik(sel_awal)\npergi',
    assistantResponse:
      'Ada dua kesalahan di skrip tersebut: (1) di Enki Engine C, `ko()` bukan konstruktor array multi-argumen—gunakan literal array `["X", "-", "-"]`, dan (2) seluruh indeks array UNUL dimulai dari **1**, bukan 0, sehingga `papan[0]` melanggar batas indeks dan wajib diubah menjadi `papan[1]`:\n\n```unul\ndatang\nuntuk array.dinamis\n^^ Perbaikan: gunakan literal array [...] dan indeks 1-based papan[1]\ntakdir.soft papan = ["X", "-", "-"]\ntakdir.soft sel_awal = papan[1]\nketik("Sel pertama (papan[1]): " + sel_awal)\npergi\n```',
    unulCode: `datang
untuk array.dinamis
^^ Perbaikan: gunakan literal array [...] dan indeks 1-based papan[1]
takdir.soft papan = ["X", "-", "-"]
takdir.soft sel_awal = papan[1]
ketik("Sel pertama (papan[1]): " + sel_awal)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (perbaikan literal [...] & papan[1]).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-52',
    category: 'debugging',
    title: 'Perbaikan Edge-Case TUI: Guard sisa > 0 Sebelum Perulangan effort',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todolist-tui/app.unul',
    userPrompt:
      'Pada aplikasi Todolist TUI, teks tugas kadang lebih panjang dari 48 karakter sehingga variabel sisa bernilai negatif sebelum dipakai di effort. Bagaimana pola pengaman resminya di UNUL?',
    assistantResponse:
      'Sesuai catatan di `example/todolist-tui/app.unul`, bungkus perulangan `effort sisa kali` di dalam kondisi `jika sisa > 0 maka ... putus` agar `effort` tidak pernah dieksekusi dengan jumlah nol atau negatif:\n\n```unul\ndatang\n^^ Pengaman edge-case TUI: hanya jalankan effort sisa kali bila sisa > 0\ntakdir.hard LEBAR = 48\ntakdir.soft panjang_baris = 52\ntakdir.soft sisa = LEBAR - panjang_baris\ntakdir.soft spasi = ""\n\njika sisa > 0 maka\n    effort sisa kali maka\n        spasi = spasi + " "\n    putus\nlain maka\n    ketik("Baris sudah melebihi batas 48 karakter; padding dilewati.")\nputus\npergi\n```',
    unulCode: `datang
^^ Pengaman edge-case TUI: hanya jalankan effort sisa kali bila sisa > 0
takdir.hard LEBAR = 48
takdir.soft panjang_baris = 52
takdir.soft sisa = LEBAR - panjang_baris
takdir.soft spasi = ""

jika sisa > 0 maka
    effort sisa kali maka
        spasi = spasi + " "
    putus
lain maka
    ketik("Baris sudah melebihi batas 48 karakter; padding dilewati.")
putus
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki C asli lulus (pengaman edge-case effort sisa kali).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-53',
    category: 'debugging',
    title: 'Perbaikan Kiamat: Komentar Gaya C/Python (// dan #) di Skrip Game CLI',
    sourceRef: 'unul.dev/docs/pengantar',
    userPrompt:
      'Skrip mini-game saya memicu KIAMAT SINTAKSIS karena menulis komentar dengan // dan # seperti ini:\ndatang\n// skor awal\n# nyawa pemain\ntakdir.soft nyawa = 3\nketik(nyawa)\npergi\nTolong perbaiki ke sintaks UNUL yang benar.',
    assistantResponse:
      'Bahasa UNUL tidak menggunakan `//` maupun `#` untuk komentar; satu-satunya penanda komentar resmi di Enki Engine adalah `^^`. Ganti seluruh komentar ke `^^`:\n\n```unul\ndatang\n^^ Komentar resmi UNUL wajib memakai ^^ (bukan // atau #)\n^^ Inisialisasi nyawa pemain\ntakdir.soft nyawa = 3\nketik("Nyawa pemain: " + nyawa)\npergi\n```',
    unulCode: `datang
^^ Komentar resmi UNUL wajib memakai ^^ (bukan // atau #)
^^ Inisialisasi nyawa pemain
takdir.soft nyawa = 3
ketik("Nyawa pemain: " + nyawa)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Validasi Enki lulus (perbaikan komentar // & # -> ^^).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-54',
    category: 'debugging',
    title: '[EN] Fix Kiamat: Missing untuk array.statis Pragma for ku() Game Buffer',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/stress/tes_ku.unul',
    userPrompt:
      'Why does Enki reject my terminal game framebuffer with "Sihir Array Tertidur!"?\ndatang\ntakdir.soft peta = ku(1, 0, 1, 0)\nketik(peta)\npergi\nFix the code.',
    assistantResponse:
      'There are two Enki C rules here: (1) `untuk array.statis` must be declared at the top of `datang` to activate the 5 MB static Arena allocator (preventing `Sihir Array Tertidur!`), and (2) `ku()` inspects keys/indices of a single object or array rather than constructing a multi-argument list—declare the buffer with an array literal `[1, 0, 1, 0]` and optionally inspect its 1-based indices via `ku(peta)`:\n\n```unul\ndatang\nuntuk array.statis\n^^ Fix: declare untuk array.statis and use array literal [...] (ku() inspects keys/indices)\ntakdir.soft peta = [1, 0, 1, 0]\ntakdir.soft indeks = ku(peta)\nketik("Active arena buffer: " + peta)\nketik("1-based indices: " + indeks)\npergi\n```',
    unulCode: `datang
untuk array.statis
^^ Fix: declare untuk array.statis and use array literal [...] (ku() inspects keys/indices)
takdir.soft peta = [1, 0, 1, 0]
takdir.soft indeks = ku(peta)
ketik("Active arena buffer: " + peta)
ketik("1-based indices: " + indeks)
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (EN fix untuk array.statis & ku() semantics).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-55',
    category: 'debugging',
    title: '[EN] Fix Kiamat: Uncaught Division-by-Zero (Hukum Enlil) in CLI Calculator',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_tabu.unul',
    userPrompt:
      'My UNUL CLI calculator crashes with "Hukum Enlil dilanggar" when the denominator is 0:\ndatang\ntakdir.soft hasil = 50 / 0\nketik(hasil)\npergi\nHow do I catch it cleanly?',
    assistantResponse:
      'Wrap risky division inside a `coba maka ... tabu melanggar ralat maka ... pasrah` shield so Hukum Enlil is intercepted gracefully without crashing the CLI session:\n\n```unul\ndatang\n^^ Fix: shield division by zero with Hukum Tabu (coba...tabu...pasrah)\ncoba maka\n    takdir.soft hasil = 50 / 0\n    ketik("Result: " + hasil)\ntabu melanggar ralat maka\n    ketik("Hukum Enlil caught: division by zero is not allowed.")\npasrah\npergi\n```',
    unulCode: `datang
^^ Fix: shield division by zero with Hukum Tabu (coba...tabu...pasrah)
coba maka
    takdir.soft hasil = 50 / 0
    ketik("Result: " + hasil)
tabu melanggar ralat maka
    ketik("Hukum Enlil caught: division by zero is not allowed.")
pasrah
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (EN fix uncaught Hukum Enlil).',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-56',
    category: 'debugging',
    title: '[EN] Fix Kiamat: Missing pasrah Closing Keyword in .imah Save Loader',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_tebus.unul',
    userPrompt:
      'Enki reports "Hukum Tabu kehilangan ujung (pasrah)" on this save-file loader:\ndatang\ncoba maka\n    takdir.soft save = impor("monster.imah")\ntabu melanggar ralat maka\n    ketik("Save belum ada")\npergi\nPlease fix it.',
    assistantResponse:
      'Every `coba ... tabu` (and optional `tebus`) block MUST end with the explicit closing keyword `pasrah` before `pergi`:\n\n```unul\ndatang\n^^ Fix: close coba...tabu...tebus block with pasrah\ncoba maka\n    takdir.soft save = impor("monster.imah")\n    ketik("Save found: " + save)\ntabu melanggar ralat maka\n    ketik("Save file not found; creating a fresh profile.")\ntebus maka\n    ketik("Finished checking .imah save file.")\npasrah\npergi\n```',
    unulCode: `datang
^^ Fix: close coba...tabu...tebus block with pasrah
coba maka
    takdir.soft save = impor("monster.imah")
    ketik("Save found: " + save)
tabu melanggar ralat maka
    ketik("Save file not found; creating a fresh profile.")
tebus maka
    ketik("Finished checking .imah save file.")
pasrah
pergi`,
    sourceOrigin: 'seed',
    status: 'verified',
    compilerSummary: 'Passed native Enki C verification (EN fix missing pasrah).',
    createdAt: '2026-11-25',
  },

  // --- KONSEP & ARSITEKTUR TAMBAHAN (+4 baris -> total 9 = 15%) ---
  {
    id: 'seed-57',
    category: 'qa',
    title: 'Siklus Render Game TUI di UNUL (Alternate Buffer, Piksel & Frame Pacing)',
    sourceRef: 'github.com/wisatamasalalu/unul/example/mini-games/flappy.unul',
    userPrompt:
      'Bagaimana urutan siklus render yang benar saat membangun mini-game terminal (TUI) seperti Snake atau Flappy di UNUL Enki Engine agar layar terminal pengguna tetap bersih saat game berakhir?',
    assistantResponse:
      'Siklus render TUI resmi di Enki Engine mengikuti 5 tahap deterministik: (1) buka layar alternatif dengan `layar_alternatif_buka()` agar riwayat terminal pengguna tidak tertimpa, (2) di dalam loop game (`siklus selama` atau `effort`), bersihkan frame dengan `layar_bersih()`, (3) baca tombol non-blocking via `layar_baca_tombol()`, (4) gambar elemen pakai `layar_piksel(x, y, bentuk, warna_hex)` dan `layar_cetak()`, lalu atur kecepatan frame dengan `jeda(ms)`, dan (5) selalu panggil `layar_alternatif_tutup()` sebelum `pergi` agar terminal kembali normal.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis example/mini-games/snake.unul & flappy.unul.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-58',
    category: 'qa',
    title: 'Pola Ekstraksi Variabel Datar & Padding 48 Karakter pada Aplikasi TUI UNUL',
    sourceRef: 'github.com/wisatamasalalu/unul/example/todolist-tui/app.unul',
    userPrompt:
      'Mengapa contoh resmi monster-cli dan todolist-tui di repositori UNUL menyarankan ekstraksi properti objek ke variabel datar serta padding baris kelipatan 48 karakter?',
    assistantResponse:
      'Pada backend C TUI Enki, mengekstrak field objek `.imah` ke variabel datar (`takdir.soft stat_lapar = monster.lapar`) sebelum disuntikkan via `retas_memori_dom()` mencegah konflik mutasi referensi ganda saat loop render berjalan cepat. Sementara itu, pada `todolist-tui/app.unul`, teks isi kotak TUI dipadding hingga kelipatan 48 karakter menggunakan `panjang()` dan `jika sisa > 0 maka effort sisa kali` agar sumbu Y kotak terminal rata sempurna tanpa karakter sisa dari frame sebelumnya.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Entri konseptual berbasis example/monster-cli & example/todolist-tui.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-59',
    category: 'qa',
    title: '[EN] Comparing CLI Input Functions: dengar(), tanya(), bisik() & layar_baca_tombol()',
    sourceRef: 'github.com/wisatamasalalu/unul/tests/c/tes_sistem_login.unul',
    userPrompt:
      'In UNUL-lang, when should a developer use dengar(), tanya(), bisik(), versus layar_baca_tombol() when building CLI tools and terminal games?',
    assistantResponse:
      'Enki provides four distinct input primitives tailored to each CLI/TUI scenario: `dengar()` reads a raw blocking line from stdin without printing a prompt (ideal for piped input or multi-step prompts printed separately via `ketik()`); `tanya("Prompt: ")` prints an inline prompt and waits for user text; `bisik("Password: ")` hides typed characters on screen for passwords and secrets (often paired with `hash()` and `butuh .anu`); and `layar_baca_tombol()` performs non-blocking single-key polling inside real-time TUI mini-game loops (`snake.unul`, `flappy.unul`) without pausing frame updates.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Conceptual Q&A grounded in github.com/wisatamasalalu/unul CLI/TUI examples.',
    createdAt: '2026-11-25',
  },
  {
    id: 'seed-60',
    category: 'qa',
    title: '[EN] Critical Enki Compiler Edge Cases: Post-pergi Cutoff, 1-Indexed Arrays & putus/pasrah',
    sourceRef: 'github.com/wisatamasalalu/unul/example/kalkulator/main.unul',
    userPrompt:
      'What are the most important Enki Engine compiler edge cases that an AI model must remember when generating UNUL CLI programs?',
    assistantResponse:
      'Four non-negotiable Enki Engine rules prevent Kiamat errors: (1) every executable script opens with `datang` and terminates strictly at `pergi`—any code after `pergi` is completely ignored as seen in `example/kalkulator/main.unul`; (2) all arrays (array literals `[...]`, `ko(obj)`/`ku(obj)` inspection results, and `pecah_teks()`) are strictly 1-indexed (`papan[1]` is the first element); (3) memory and vault capabilities are opt-in via top-level pragmas (`untuk array.dinamis`, `untuk array.statis`, `butuh .anu`); and (4) every control block opened with `maka` closes with `putus`, while every `coba...tabu/tebus` shield closes with `pasrah`.',
    sourceOrigin: 'seed',
    status: 'conceptual',
    compilerSummary: 'Conceptual Q&A grounded in Enki parser & compiler edge cases.',
    createdAt: '2026-11-25',
  },
  ...VAULT_CRYPTO_IMAH_DATASET_ENTRIES,
];

/**
 * Audit ketelitian deterministik untuk memverifikasi akurasi baris ChatML UNUL
 * (bukan skor halusinasi; murni hasil pemeriksaan Enki Engine + aturan tata bahasa).
 */
export function auditDatasetAccuracy(input: {
  category: DatasetCategory;
  code?: string;
  userPrompt?: string;
  assistantResponse?: string;
}): AccuracyAuditReport {
  const checks: AccuracyCheckItem[] = [];

  const promptLen = (input.userPrompt ?? '').trim().length;
  if (input.userPrompt !== undefined) {
    checks.push({
      id: 'prompt_clarity',
      label: 'Kejelasan Instruksi Pengguna',
      passed: promptLen >= 18,
      severity: 'warning',
      detail:
        promptLen >= 18
          ? `Instruksi jelas (${promptLen} karakter).`
          : 'Instruksi terlalu singkat; tambahkan konteks agar sinyal latih lebih tajam.',
    });
  }

  if (input.category === 'qa') {
    const respText = (input.assistantResponse ?? input.code ?? '').trim();
    const hasSubstance = respText.length >= 60;
    const mentionsUnulTerm =
      /\b(datang|pergi|takdir|enki|kiamat|sowan|unll|imah|choe|anu|otim|snul|arena|tabu|ko\(\)|ku\(\)|utas|portal)\b/i.test(
        respText
      );
    checks.push(
      {
        id: 'qa_depth',
        label: 'Kedalaman Penjelasan Teknis',
        passed: hasSubstance,
        severity: 'error',
        detail: hasSubstance
          ? `Jawaban teknis memadai (${respText.length} karakter).`
          : 'Jawaban konseptual terlalu pendek (minimal 60 karakter).',
      },
      {
        id: 'qa_grounding',
        label: 'Keterikatan Istilah Resmi UNUL',
        passed: mentionsUnulTerm,
        severity: 'warning',
        detail: mentionsUnulTerm
          ? 'Merujuk langsung pada komponen/kata kunci resmi Enki Engine.'
          : 'Disarankan menyertakan nama fungsi, ekstensi, atau kata kunci resmi UNUL.',
      }
    );

    const passedChecks = checks.filter((c) => c.passed).length;
    const errorCount = checks.filter((c) => !c.passed && c.severity === 'error').length;
    const warningCount = checks.filter((c) => !c.passed && c.severity === 'warning').length;
    const verdict = errorCount > 0 ? 'failed' : warningCount > 0 ? 'needs_review' : 'accurate';
    return {
      passedChecks,
      totalChecks: checks.length,
      errorCount,
      warningCount,
      verdict,
      summary: `${passedChecks}/${checks.length} aturan ketelitian konseptual terpenuhi.`,
      checks,
    };
  }

  const code = (input.code ?? '').trim();
  const hasDatang = /(?:^|\n)\s*datang\b/.test(code);
  const hasPergi = /(?:^|\n)\s*pergi\b/.test(code);
  const datangIdx = code.search(/(?:^|\n)\s*datang\b/);
  const pergiIdx = code.search(/(?:^|\n)\s*pergi\b/);

  checks.push({
    id: 'datang_pergi',
    label: 'Gerbang datang ... pergi',
    passed: hasDatang && hasPergi && datangIdx < pergiIdx,
    severity: 'error',
    detail:
      hasDatang && hasPergi && datangIdx < pergiIdx
        ? 'Skrip dibuka dengan datang dan ditutup dengan pergi secara berurutan.'
        : 'Kode UNUL wajib diawali kata kunci datang dan ditutup dengan pergi.',
  });

  // Check pragma compliance
  const usesKo = /\bko\s*\(/.test(code);
  const usesKu = /\bku\s*\(/.test(code);
  const usesRahasia = /\btarik_rahasia\s*\(/.test(code);
  const hasDinamis = /\buntuk\s+array\.dinamis\b/.test(code);
  const hasStatis = /\buntuk\s+array\.statis\b/.test(code);
  const hasAnu = /\bbutuh\s+\.anu\b/.test(code);
  const missingPragmas: string[] = [];
  if (usesKo && !hasDinamis) missingPragmas.push('untuk array.dinamis');
  if (usesKu && !hasStatis) missingPragmas.push('untuk array.statis');
  if (usesRahasia && !hasAnu) missingPragmas.push('butuh .anu');

  checks.push({
    id: 'pragma_compliance',
    label: 'Kepatuhan Pragma Memori & Brankas',
    passed: missingPragmas.length === 0,
    severity: 'error',
    detail:
      missingPragmas.length === 0
        ? 'Seluruh pragma memori/brankas yang dibutuhkan telah dideklarasikan.'
        : `Pragma hilang: tambahkan ${missingPragmas.join(', ')} di awal skrip.`,
  });

  // Check Hukum Dimensi sowan
  const badSowan = /\bsowan\s+["']?[^"'\s]+\.unul["']?/.test(code);
  checks.push({
    id: 'sowan_dimension',
    label: 'Hukum Dimensi Sowan (.unll)',
    passed: !badSowan,
    severity: 'error',
    detail: badSowan
      ? 'Terdeteksi sowan ke berkas .unul! Ganti target ke pustaka .unll atau gunakan baca().'
      : 'Tidak ada pelanggaran Hukum Dimensi pada perintah sowan.',
  });

  // Check foreign language leakage & Enki C hallucinated built-ins (outside strings & comments)
  const strippedCode = code
    .split('\n')
    .map((ln) => {
      const noStr = ln.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
      const idx = noStr.indexOf('^^');
      return idx >= 0 ? noStr.slice(0, idx) : noStr;
    })
    .join('\n');
  const foreignMatches: string[] = [];
  if (/(?:^|\n)\s*def\s+[a-zA-Z_]\w*\s*\(/.test(strippedCode)) foreignMatches.push('def (Python)');
  if (/\bconsole\.log\s*\(/.test(strippedCode)) foreignMatches.push('console.log (JS)');
  if (/\bprint\s*\(/.test(strippedCode)) foreignMatches.push('print() (Python)');
  if (/(?:^|\n)\s*#include\b/.test(strippedCode)) foreignMatches.push('#include (C)');
  if (/(?:^|\n)\s*import\s+[a-zA-Z_]/.test(strippedCode)) foreignMatches.push('import (Python/JS)');
  if (/(?:^|\n)\s*\/\//.test(strippedCode)) foreignMatches.push('komentar // (gunakan ^^)');
  if (/&&|\|\|/.test(strippedCode)) foreignMatches.push('&&/|| (gunakan dan/atau)');
  if (/\bkirim_portal\s*\(|\bterima_portal\s*\(/.test(strippedCode)) foreignMatches.push('kirim_portal/terima_portal (gunakan lempar/tangkap)');
  if (/\bmengandung\s*\(/.test(strippedCode) && !/\bciptakan\s+fungsi\s+mengandung\b/.test(strippedCode)) {
    foreignMatches.push('mengandung() (gunakan cocok() atau ganti_teks())');
  }
  if (/\bpasrah\s*\(/.test(strippedCode)) foreignMatches.push('pasrah() (gunakan tampilkan_gui())');
  if (/\butas\s+maka\b/.test(strippedCode)) foreignMatches.push('utas maka (gunakan utas nama_fungsi())');
  if (/\btidur\s*\(/.test(strippedCode)) foreignMatches.push('tidur() (tidak ada di Enki C, gunakan jeda())');
  if (/\bko\s*\(\s*\)/.test(strippedCode)) foreignMatches.push('ko() 0-argumen (SIGSEGV BUG-ENKI-17, gunakan [])');
  if (/\b(?:tambah|kirim)\s*\(/.test(strippedCode) && !/\bciptakan\s+fungsi\s+(?:tambah|kirim)\b/.test(strippedCode)) {
    foreignMatches.push('tambah()/kirim() (gunakan tambah_array()/setor())');
  }
  if (/\bubah\s*\(\s*""/.test(code.replace(/"https?:[^"]*"/g, '""'))) {
    foreignMatches.push('ubah(url) (HTTP gunakan setor()/ambil(), ubah() khusus objek)');
  }
  if (/\bekspor\s*\(\s*"[^"]+\.imah"/.test(code)) {
    foreignMatches.push('ekspor(file, obj) terbalik (wajib ekspor(obj, "file.imah"))');
  }
  if (/\?\s*[^:\n]+\s*:/.test(strippedCode)) foreignMatches.push('ternari C ? : (gunakan jika ... maka ... lain ...)');
  if (/;/.test(strippedCode)) foreignMatches.push('pemisah ; (Enki C memakai baris baru)');
  if (/\b(benar|salah)\b/.test(strippedCode)) foreignMatches.push('benar/salah (Enki C memakai 1/0)');
  if (/\b(?:rakit_ui|jalan_ui)\s*\(/.test(strippedCode)) {
    foreignMatches.push('rakit_ui()/jalan_ui() (gunakan muat_otim() + muat_snul() + tampilkan_gui())');
  }
  if (/\btutup_portal\s*\(/.test(strippedCode)) {
    foreignMatches.push('tutup_portal() (tidak ada di Enki C)');
  }
  if (/\bambil_web\s*\(/.test(strippedCode)) {
    foreignMatches.push('ambil_web() (gunakan ambil(url))');
  }
  if (/(?<![a-zA-Z0-9_])rahasia\s*\(/.test(strippedCode)) {
    foreignMatches.push('rahasia() (gunakan tarik_rahasia("KUNCI"))');
  }

  checks.push({
    id: 'zero_foreign_leakage',
    label: 'Bebas Bocoran Sintaks Asing & Halusinasi Enki C',
    passed: foreignMatches.length === 0,
    severity: 'error',
    detail:
      foreignMatches.length === 0
        ? 'Murni dialek Enki C (komentar ^^, ketik(), array [...], dan/atau, 1/0, lempar/tangkap, sowan .unll).'
        : `Terdeteksi sintaks non-Enki C: ${foreignMatches.join(', ')}.`,
  });

  // Check Enki Engine execution & structural diagnostics
  const enkiRun = runUnulSnippet(code, 'audit_check.unul');
  checks.push({
    id: 'enki_compiler',
    label: 'Validasi Parser & Runtime Enki',
    passed: enkiRun.success,
    severity: 'error',
    detail: enkiRun.success
      ? `Lolos Enki Engine (exit_code = 0, ${enkiRun.output.length} baris output).`
      : enkiRun.diagnostics[0]
        ? `${enkiRun.diagnostics[0].severity} Baris ${enkiRun.diagnostics[0].line}: ${enkiRun.diagnostics[0].message}`
        : 'Gagal divalidasi oleh Enki Engine.',
  });

  // Check 1-indexed array awareness warning
  const zeroIndexSuspect = /\[\s*0\s*\]/.test(strippedCode);
  checks.push({
    id: 'one_indexed_array',
    label: 'Konvensi Array 1-Indexed UNUL',
    passed: !zeroIndexSuspect,
    severity: 'warning',
    detail: zeroIndexSuspect
      ? 'Ditemukan akses indeks [0]. Ingat bahwa array UNUL menggunakan indeks mulai dari 1 (contoh: daftar[1]).'
      : 'Tidak ada indikasi pelanggaran indeks array berbasis 0.',
  });

  const passedChecks = checks.filter((c) => c.passed).length;
  const errorCount = checks.filter((c) => !c.passed && c.severity === 'error').length;
  const warningCount = checks.filter((c) => !c.passed && c.severity === 'warning').length;
  const verdict = errorCount > 0 ? 'failed' : warningCount > 0 ? 'needs_review' : 'accurate';

  return {
    passedChecks,
    totalChecks: checks.length,
    errorCount,
    warningCount,
    verdict,
    summary:
      verdict === 'accurate'
        ? `${passedChecks}/${checks.length} aturan ketelitian lolos (siap latih JSONL).`
        : `${passedChecks}/${checks.length} aturan lolos (${errorCount} galat kritis, ${warningCount} catatan).`,
    checks,
    enkiRun,
  };
}

function serializeChatMlRow(entry: DatasetEntry): string {
  return JSON.stringify(buildChatMlDatasetRow(entry));
}

function toJsonlText(entries: DatasetEntry[]): string {
  return entries.map(serializeChatMlRow).join('\n');
}

function byteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

/**
 * Membangun paket berkas JSONL siap unduh (bergaya kotak Deploy Mintlify)
 * berisi korpus penuh, pecahan per kategori, pecahan referensi GitHub/Docs,
 * holdout evaluasi Pass@1, Dataset Card Hugging Face, dan manifest.json.
 */
export function buildJsonlDownloadPackage(
  entries: DatasetEntry[],
  options?: { onlyVerified?: boolean; prefix?: string }
): JsonlPackageFile[] {
  const onlyVerified = options?.onlyVerified ?? false;
  const rawPrefix = (options?.prefix ?? 'unul').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const prefix = rawPrefix || 'unul';

  const active = onlyVerified
    ? entries.filter((e) => e.status === 'verified' || e.status === 'conceptual')
    : entries;

  const byCat = {
    code_gen: active.filter((e) => e.category === 'code_gen'),
    translation: active.filter((e) => e.category === 'translation'),
    debugging: active.filter((e) => e.category === 'debugging'),
    qa: active.filter((e) => e.category === 'qa'),
  };

  const allJsonl = toJsonlText(active);
  const codeGenJsonl = toJsonlText(byCat.code_gen);
  const transJsonl = toJsonlText(byCat.translation);
  const debugJsonl = toJsonlText(byCat.debugging);
  const qaJsonl = toJsonlText(byCat.qa);

  const total = active.length;
  const pct = (n: number) => (total === 0 ? 0 : Math.round((n / total) * 100));
  const pctExact = (n: number) => (total === 0 ? '0.0' : ((n / total) * 100).toFixed(1));
  const variantCounts = countSystemPromptVariants(active);

  const datasetCard = `---
license: apache-2.0
task_categories:
  - text-generation
language:
  - id
  - en
  - ja
  - es
  - fr
  - de
  - zh
  - ko
  - ar
  - jv
  - su
  - hi
tags:
  - unul-lang
  - code
  - chatml
  - enki-compiler
  - unsloth
  - multilingual
pretty_name: UNUL-Coder Verified Multilingual ChatML Dataset
---

# UNUL-Coder Verified Multilingual ChatML Dataset

Korpus data latih open-source 12 bahasa (**ID, EN, JA, ES, FR, DE, ZH, KO, AR, JV, SU, HI**) untuk bahasa pemrograman **UNUL (Enki Engine C)** dalam format **ChatML JSONL** siap pakai untuk **Unsloth QLoRA**, **Axolotl**, **TRL SFTTrainer**, maupun evaluasi benchmark komunitas.

## Ringkasan Isi Paket ZIP (${total} Baris Aktif)

| Berkas di Dalam ZIP | Kategori / Peran | Jumlah Baris | Proporsi |
| --- | --- | ---: | ---: |
| \`splits/01_generasi_kode.jsonl\` | Generasi Kode UNUL | ${byCat.code_gen.length} | ${pct(byCat.code_gen.length)}% |
| \`splits/02_translasi_c_python.jsonl\` | Translasi C / Python -> UNUL | ${byCat.translation.length} | ${pct(byCat.translation.length)}% |
| \`splits/03_perbaikan_kiamat.jsonl\` | Debugging & Perbaikan Kiamat | ${byCat.debugging.length} | ${pct(byCat.debugging.length)}% |
| \`splits/04_konsep_arsitektur.jsonl\` | Q&A Konsep & Arsitektur | ${byCat.qa.length} | ${pct(byCat.qa.length)}% |
| \`${prefix}_all_dataset.jsonl\` | Gabungan Seluruh 4 Kategori | ${total} | 100% |
| \`DATASET_CARD.md\` | Dokumentasi & Metadata Hugging Face | — | — |

## Variasi System Prompt QLoRA (Deterministik per \`entry.id\`)

Agar bobot model tidak overfit pada satu *system prompt* panjang saat inferensi produksi, setiap baris dipetakan secara deterministik (hash stabil FNV-1a 32-bit) ke 4 varian berikut (dicatat di \`metadata.system_prompt_variant\`):

| Varian System Prompt | Target | Aktual (${total} baris) | Struktur \`messages\` |
| --- | ---: | ---: | --- |
| \`minimal_localized\` (1–2 kalimat alami, 12 bahasa) | 50% | ${variantCounts.minimal_localized} (${pctExact(variantCounts.minimal_localized)}%) | \`[system, user, assistant]\` |
| \`generic\` (asisten kode umum, 12 bahasa) | 20% | ${variantCounts.generic} (${pctExact(variantCounts.generic)}%) | \`[system, user, assistant]\` |
| \`omitted\` (tanpa pesan system) | 10% | ${variantCounts.omitted} (${pctExact(variantCounts.omitted)}%) | \`[user, assistant]\` |
| \`full_ground_truth\` (spesifikasi Enki lengkap) | 20% | ${variantCounts.full_ground_truth} (${pctExact(variantCounts.full_ground_truth)}%) | \`[system, user, assistant]\` |

## Cara Memuat di Google Colab Pro (Unsloth)

\`\`\`python
from datasets import load_dataset

# Muat file gabungan lengkap atau pilih split kategori tertentu
dataset = load_dataset("json", data_files="${prefix}_all_dataset.jsonl", split="train")
code_only = load_dataset("json", data_files="splits/01_generasi_kode.jsonl", split="train")
# Kompatibel penuh dengan baris 2-pesan ([user, assistant]) maupun 3-pesan ([system, user, assistant])
# saat diformat menggunakan tokenizer.apply_chat_template(msgs, tokenize=False, add_generation_prompt=False)
print(f"Total: {len(dataset)} baris | Generasi Kode: {len(code_only)} baris")
\`\`\`

## Sumber Kebenaran (Ground Truth)
- Compiler & Kode Sumber Resmi: https://github.com/wisatamasalalu/unul
- Dokumentasi Bahasa Produksi: https://unul.dev
- Pabrik Dataset & Docs AI: https://ai.unul.dev/datasets
`;

  const files: Omit<JsonlPackageFile, 'sizeBytes'>[] = [
    {
      path: 'splits/01_generasi_kode.jsonl',
      label: 'Generasi Kode',
      description:
        'Sintaks murni UNUL: pipa |>, pragma ko()/ku(), fungsi, .imah, .choe, utas/portal, OTIM/SNUL, biner.',
      rowCount: byCat.code_gen.length,
      language: 'json',
      content: codeGenJsonl,
      category: 'code_gen',
      entries: byCat.code_gen,
    },
    {
      path: 'splits/02_translasi_c_python.jsonl',
      label: 'Translasi C/Python',
      description:
        'Pemetaan idiom Python & C (try/except, regex, switch, #include, def/for) ke dialek resmi UNUL.',
      rowCount: byCat.translation.length,
      language: 'json',
      content: transJsonl,
      category: 'translation',
      entries: byCat.translation,
    },
    {
      path: 'splits/03_perbaikan_kiamat.jsonl',
      label: 'Perbaikan Kiamat',
      description:
        'Pasangan diagnostik & solusi galat Enki (Hukum Takdir, Sihir Array, Dimensi Sowan, putus, typo, .anu).',
      rowCount: byCat.debugging.length,
      language: 'json',
      content: debugJsonl,
      category: 'debugging',
      entries: byCat.debugging,
    },
    {
      path: 'splits/04_konsep_arsitektur.jsonl',
      label: 'Konsep & Arsitektur',
      description:
        'Q&A mendalam mengenai Arena 5 MB, 5 jalur Radar Sowan, OTIM/SNUL, ekstensi berkas, dan array 1-indexed.',
      rowCount: byCat.qa.length,
      language: 'json',
      content: qaJsonl,
      category: 'qa',
      entries: byCat.qa,
    },
    {
      path: `${prefix}_all_dataset.jsonl`,
      label: 'Gabungan Lengkap (4 Kategori)',
      description:
        '1 berkas gabungan seluruh pasangan latih aktif siap unggah langsung ke Google Colab Pro atau Hugging Face.',
      rowCount: active.length,
      language: 'json',
      content: allJsonl,
      entries: active,
    },
    {
      path: 'DATASET_CARD.md',
      label: 'Hugging Face Dataset Card',
      description: 'README.md resmi siap pakai untuk repositori dataset komunitas di Hugging Face Hub.',
      rowCount: datasetCard.split('\n').length,
      language: 'markdown',
      content: datasetCard,
    },
  ];

  return files.map((file) => ({
    ...file,
    sizeBytes: byteLength(file.content),
  }));
}

export function getCategoryJsonlFiles(files: JsonlPackageFile[]): JsonlPackageFile[] {
  return files.filter((file) => Boolean(file.category));
}

export function buildJsonlPackZip(files: JsonlPackageFile[]): Uint8Array {
  const zipInputs: ZipInputFile[] = files.map((f) => ({
    path: f.path,
    content: f.content,
  }));
  return buildZipArchive(zipInputs);
}
