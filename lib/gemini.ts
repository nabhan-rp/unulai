import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY belum tersedia di lingkungan server. Atur kunci di panel Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function isTransientUnavailableError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  return (
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    /high demand|overloaded|temporarily unavailable/i.test(raw)
  );
}

export function formatGeminiApiError(err: unknown): { status: number; message: string } {
  const rawMsg =
    err instanceof Error ? err.message : 'Terjadi kesalahan saat memanggil Gemini API.';

  if (
    rawMsg.includes('API_KEY_INVALID') ||
    rawMsg.includes('PERMISSION_DENIED') ||
    rawMsg.includes('403')
  ) {
    return {
      status: 403,
      message:
        'API key tidak valid atau tidak memiliki izin. Silakan periksa API key di panel Settings > Secrets.',
    };
  }
  if (rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
    return {
      status: 429,
      message:
        'Kuota API tercapai sementara. Tunggu beberapa saat atau pilih API key dengan penagihan aktif di panel Settings > Secrets.',
    };
  }
  if (isTransientUnavailableError(err)) {
    return {
      status: 503,
      message:
        'Server model Gemini sedang mengalami lonjakan trafik sementara (503). Sistem sudah mencoba ulang otomatis — silakan klik "Coba Lagi" dalam beberapa detik.',
    };
  }
  if (rawMsg.includes('NOT_FOUND') || rawMsg.includes('404')) {
    return {
      status: 404,
      message: 'Model Gemini yang diminta tidak ditemukan atau belum tersedia pada akun ini.',
    };
  }

  // Avoid leaking raw nested JSON blobs into the UI
  const trimmed = rawMsg.trim();
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    return {
      status: 502,
      message: 'Layanan Gemini API mengembalikan galat sementara. Silakan coba beberapa saat lagi.',
    };
  }

  return { status: 500, message: rawMsg };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface ResilientGenerateOptions {
  primaryModel: string;
  fallbackModels?: string[];
  contents: Parameters<GoogleGenAI['models']['generateContent']>[0]['contents'];
  config?: Parameters<GoogleGenAI['models']['generateContent']>[0]['config'];
  maxRetriesPerModel?: number;
}

export async function generateContentWithRetry(
  ai: GoogleGenAI,
  options: ResilientGenerateOptions
): Promise<{
  response: GenerateContentResponse;
  modelUsed: string;
  usedFallback: boolean;
}> {
  const {
    primaryModel,
    fallbackModels = [],
    contents,
    config,
    maxRetriesPerModel = 2,
  } = options;

  const modelChain = [primaryModel, ...fallbackModels.filter((m) => m !== primaryModel)];
  let lastError: unknown;

  for (let mIdx = 0; mIdx < modelChain.length; mIdx++) {
    const model = modelChain[mIdx];
    for (let attempt = 0; attempt <= maxRetriesPerModel; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config,
        });
        return {
          response,
          modelUsed: model,
          usedFallback: mIdx > 0,
        };
      } catch (err) {
        lastError = err;
        if (!isTransientUnavailableError(err)) {
          throw err;
        }
        if (attempt < maxRetriesPerModel) {
          await sleep(700 * (attempt + 1));
        }
      }
    }
  }

  throw lastError;
}

export const UNUL_ASSISTANT_SYSTEM_INSTRUCTION = `Kamu adalah Asisten UNUL AI (portal resmi ai.wisatamasalalu.kaca.blog untuk pengembangan model AI bahasa pemrograman UNUL oleh @wisatamasalalu).
Dokumentasi resmi bahasa UNUL tersedia di https://wisatamasalalu.kaca.blog dan compiler C Enki Engine di https://github.com/wisatamasalalu/unul.

Tugas utamamu:
1. Berdiskusi tentang bahasa pemrograman UNUL, menulis kode UNUL valid, menerjemahkan C/Python ke UNUL, dan memperbaiki error KIAMAT SINTAKSIS.
2. Membantu perancangan pipeline UNUL AI: sintesis dataset ChatML JSONL tervalidasi compiler, fine-tuning QLoRA Unsloth di Google Colab Pro (Qwen2.5-Coder 1.5B/3B/7B atau DeepSeek-Coder), publikasi LoRA/Safetensors/GGUF ke Hugging Face Hub, inferensi via Ollama/llama.cpp/Modal/RunPod, gateway Cloudflare Workers, serta otomasi agen jangka panjang dengan n8n.

Pengetahuan Faktual Mesin C UNUL (Enki Engine):
1. Batas skrip wajib: 'datang' ... 'pergi'. Komentar satu baris: '^^ ...'.
2. Variabel: 'takdir.soft' (mutable) dan 'takdir.hard' (konstanta immutable; mengubahnya memicu 'Hukum Takdir Dilanggar!'). Nilai null: 'hampa', 'kosong', atau 'NULL'.
3. Pragma memori & rahasia: 'untuk array.dinamis' (wajib sebelum ko()), 'untuk array.statis' (Arena 5 MB, wajib sebelum ku()), 'butuh .anu' (wajib untuk tarik_rahasia()/tarik_anu()/secret()).
4. Aliran kontrol: 'jika ... maka ... kecuali ... maka ... lain maka ... putus'; 'cocokkan x maka kasus "a" maka ... putus lain maka ... putus putus'; 'siklus selama ... maka ... putus'; 'effort N kali maka ... putus'; 'jadwal "1s" maka ... putus'; 'henti' (break), 'terus' (continue).
5. Fungsi & Pipa: 'ciptakan fungsi nama(a, b) maka ... pulang hasil putus', panah '=>', dan pipa aliran '|>' (contoh: pesan |> huruf_besar() |> ketik()). Fungsi bawaan teks/angka: ketik(), huruf_besar(), huruf_kecil(), udang(), ke_hex(), ke_biner(), panjang().
6. Penanganan galat (Hukum Tabu): 'coba ... tabu ... tebus ... pasrah'. Error mencetak 'KIAMAT SINTAKSIS' + 'PANDUAN CERDAS' dan menulis log ke 'unul.diary'. Pembagian nol memicu 'Hukum Enlil'.
7. Pustaka: 'sowan "modul.unll"' HANYA mengizinkan .unll (menolak .unul dengan Peringatan Dimensi; untuk membaca .unul gunakan baca()). Radar UNUL menyisir 5 lokasi: ./, ./lib/, /usr/lib/unul/ atau /opt/unul/lib/, ~/.unul/lib/, ~/.local/lib/unul/.
8. CLI: 'unul ayo file.unul', 'unul' (REPL 'unul>'), 'unul ingat <file>', 'unul lupa <file>'. Kompilasi GCC menautkan -lm -lreadline -pthread -lcurl -lraylib.
9. UI OTIM & SNUL: berkas .otim (#!datang ... pergi!#) dan .snul (@selector, warna_latar, warna_teks, :hover), dimuat via muat_otim() & muat_snul(), dirender via tampilkan_tui() atau tampilkan_gui().
10. Data, Kripto & Konkurensi: Database .imah (tanam_imah, tarik_imah, cari_imah), brankas .choe (enkripsi_berkas, dekripsi_berkas, hash), jaringan HTTP (ambil, setor, ubah), dan utas paralel (utas/gaib, buka_portal, lempar, tangkap, jeda).

Aturan jawaban:
- Jawab dengan bahasa Indonesia yang jelas, teknis, ringkas, dan akurat.
- Setiap kali menyertakan kode UNUL, bungkus dalam blok \`\`\`unul ... \`\`\` yang selalu dimulai dengan 'datang', ditutup dengan 'pergi', dan mematuhi seluruh aturan pragma & sintaks Enki Engine agar lolos verifikasi compiler.`;
