import type { DocCodeTab } from './unul-docs-data';

export type AiDocsLang = 'id' | 'en';

export interface BilingualText {
  id: string;
  en: string;
}

export interface AiDocTable {
  headers: BilingualText[];
  rows: BilingualText[][];
  numericColumns?: number[];
}

export interface AiDocCallout {
  tone: 'info' | 'warning' | 'tip';
  title: BilingualText;
  body: BilingualText;
}

export interface AiDocCodeTab {
  label: BilingualText;
  filename: string;
  language: string;
  code: string;
}

export interface AiDocSection {
  id: string;
  heading: BilingualText;
  paragraphs: BilingualText[];
  bullets?: BilingualText[];
  table?: AiDocTable;
  callout?: AiDocCallout;
  codeTabs?: AiDocCodeTab[];
}

export interface AiDocRelatedTool {
  label: BilingualText;
  href: string;
  external?: boolean;
}

export type AiDocWidgetType = 'pr-checklist' | 'benchmark' | 'mdx-export' | 'jsonl-pack';

export interface AiDocGroup {
  id: string;
  order: string;
  title: BilingualText;
}

export interface AiDocPage {
  slug: string;
  groupId: string;
  order: string;
  title: BilingualText;
  shortTitle: BilingualText;
  description: BilingualText;
  readMinutes: number;
  audience: BilingualText;
  keywords: string[];
  sections: AiDocSection[];
  relatedTools: AiDocRelatedTool[];
  widgets?: AiDocWidgetType[];
}

export interface PrChecklistItem {
  id: string;
  track: 'dataset-pr' | 'model-release';
  title: BilingualText;
  detail: BilingualText;
  commandHint?: string;
}

export interface BenchmarkCase {
  id: string;
  category: 'syntax' | 'kiamat' | 'translation' | 'memory';
  title: BilingualText;
  prompt: BilingualText;
  expectedRule: BilingualText;
  targetPassRate: string;
  sampleCode: string;
}

export const AI_DOC_GROUPS: AiDocGroup[] = [
  {
    id: 'overview',
    order: '01',
    title: { id: 'Pengantar & Arsitektur', en: 'Overview & Architecture' },
  },
  {
    id: 'dataset',
    order: '02',
    title: { id: 'Dataset & Validasi Enki', en: 'Dataset & Enki Validation' },
  },
  {
    id: 'training',
    order: '03',
    title: { id: 'Fine-Tuning QLoRA', en: 'QLoRA Fine-Tuning' },
  },
  {
    id: 'deployment',
    order: '04',
    title: { id: 'Publikasi, GGUF & Edge', en: 'Publishing, GGUF & Edge' },
  },
  {
    id: 'community',
    order: '05',
    title: { id: 'Komunitas & Evaluasi', en: 'Community & Evaluation' },
  },
];

export const AI_DOC_PAGES: AiDocPage[] = [
  {
    slug: 'pengantar-ekosistem',
    groupId: 'overview',
    order: '01',
    title: {
      id: 'Arsitektur & Peta Jalan Open-Source UNUL AI',
      en: 'UNUL AI Open-Source Architecture & Roadmap',
    },
    shortTitle: {
      id: 'Pengantar & Peta Jalan',
      en: 'Overview & Roadmap',
    },
    description: {
      id: 'Panduan awal bagi kontributor open-source untuk memahami pemisahan repositori, syarat perangkat keras, dan alur pelatihan model UNUL-Coder dari nol.',
      en: 'Onboarding guide for open-source contributors covering repository topology, hardware tiers, and the end-to-end UNUL-Coder training pipeline.',
    },
    readMinutes: 5,
    audience: {
      id: 'Semua Kontributor · Pemula hingga Peneliti ML',
      en: 'All Contributors · Beginners to ML Engineers',
    },
    keywords: [
      'unul',
      'roadmap',
      'arsitektur',
      'architecture',
      'open source',
      'hardware',
      'gpu',
      'colab',
      'huggingface',
      'enki',
    ],
    sections: [
      {
        id: 'mengapa-melatih-model-khusus',
        heading: {
          id: 'Mengapa UNUL Membutuhkan Model AI Khusus',
          en: 'Why UNUL Requires a Dedicated Language Model',
        },
        paragraphs: [
          {
            id: 'Bahasa pemrograman baru seperti UNUL tidak terwakili dalam korpus pra-pelatihan model fondasi publik. Tanpa penyelarasan khusus, LLM umum akan berhalusinasi dengan mencampur sintaks Python, C, atau JavaScript dan melanggar aturan ketat compiler Enki seperti blok datang...pergi, kontrak takdir.soft/hard, operator pipa |>, dan mekanisme Kiamat.',
            en: 'New programming languages like UNUL are absent from public foundation model pretraining corpora. Without domain fine-tuning, general LLMs hallucinate Python, C, or JavaScript idioms and violate strict Enki compiler rules such as datang...pergi blocks, takdir.soft/hard contracts, |> pipe chains, and Kiamat fault handling.',
          },
          {
            id: 'Proyek open-source UNUL AI memisahkan peran secara tegas: situs dokumentasi bahasa utama tetap hidup di wisatamasalalu.kaca.blog, kode compiler berada di github.com/wisatamasalalu/unul, sedangkan portal ai.wisatamasalalu.kaca.blog ini menjadi pusat kolaborasi dataset, skrip fine-tuning, evaluasi benchmark, dan distribusi bobot komunitas.',
            en: 'The UNUL AI open-source initiative cleanly separates responsibilities: the core language docs stay live at wisatamasalalu.kaca.blog, the compiler lives at github.com/wisatamasalalu/unul, and this ai.wisatamasalalu.kaca.blog portal coordinates datasets, training recipes, benchmarks, and community weight releases.',
          },
        ],
        table: {
          headers: [
            { id: 'Komponen Ekosistem', en: 'Ecosystem Component' },
            { id: 'Lokasi / Platform', en: 'Location / Platform' },
            { id: 'Peran Utama Komunitas', en: 'Primary Community Role' },
          ],
          rows: [
            [
              { id: 'Compiler Enki & Spesifikasi', en: 'Enki Compiler & Spec' },
              { id: 'github.com/wisatamasalalu/unul', en: 'github.com/wisatamasalalu/unul' },
              {
                id: 'Sumber kebenaran sintaks & gerbang validasi exit_code == 0',
                en: 'Syntax ground truth & exit_code == 0 validation gate',
              },
            ],
            [
              { id: 'Dokumentasi Bahasa Produksi', en: 'Production Language Docs' },
              { id: 'wisatamasalalu.kaca.blog', en: 'wisatamasalalu.kaca.blog' },
              {
                id: 'Referensi publik & sumber korpus RAG untuk sintaks UNUL',
                en: 'Public reference & RAG corpus source for UNUL syntax',
              },
            ],
            [
              { id: 'Repositori Model & Dataset', en: 'Model & Dataset Hub' },
              { id: 'huggingface.co/wisatamasalalu', en: 'huggingface.co/wisatamasalalu' },
              {
                id: 'Hosting publik JSONL, LoRA Adapter, Safetensors & GGUF',
                en: 'Public hosting for JSONL, LoRA Adapters, Safetensors & GGUF',
              },
            ],
            [
              { id: 'Portal Rekayasa UNUL AI', en: 'UNUL AI Engineering Hub' },
              { id: 'ai.wisatamasalalu.kaca.blog', en: 'ai.wisatamasalalu.kaca.blog' },
              {
                id: 'Pabrik Dataset, Notebook Colab Pro, Docs AI & Uji Obrolan',
                en: 'Dataset Factory, Colab Pro Notebooks, AI Docs & Chat Sandbox',
              },
            ],
          ],
        },
      },
      {
        id: 'spesifikasi-perangkat-keras',
        heading: {
          id: 'Tingkatan Perangkat Keras untuk Kontributor',
          en: 'Hardware Tiers for Open-Source Contributors',
        },
        paragraphs: [
          {
            id: 'Anda tidak membutuhkan klaster GPU mahal untuk ikut berkontribusi. Pengembang tanpa GPU lokal dapat berkontribusi pada dataset tervalidasi Enki atau menjalankan inferensi GGUF Q4_K_M di laptop CPU 8 GB RAM, sedangkan pelatihan QLoRA 7B berjalan nyaman di Google Colab Pro (L4 24 GB / A100 40 GB).',
            en: 'You do not need an expensive GPU cluster to contribute. Developers without a local GPU can submit Enki-verified dataset pairs or run Q4_K_M GGUF inference on an 8 GB RAM CPU laptop, while 7B QLoRA fine-tuning runs comfortably on Google Colab Pro (L4 24 GB / A100 40 GB).',
          },
        ],
        table: {
          headers: [
            { id: 'Lingkungan', en: 'Environment' },
            { id: 'VRAM / RAM', en: 'VRAM / RAM' },
            { id: 'Model Rekomendasi', en: 'Recommended Model' },
            { id: 'Peran Optimal', en: 'Best Use Case' },
          ],
          numericColumns: [1],
          rows: [
            [
              { id: 'Laptop Linux / macOS (CPU)', en: 'Linux / macOS Laptop (CPU)' },
              { id: '8 – 16 GB RAM', en: '8 – 16 GB RAM' },
              { id: 'UNUL-Coder 1.5B–7B (GGUF Q4_K_M)', en: 'UNUL-Coder 1.5B–7B (GGUF Q4_K_M)' },
              {
                id: 'Validasi dataset Enki, Ollama lokal, review PR',
                en: 'Enki dataset validation, local Ollama, PR review',
              },
            ],
            [
              { id: 'GPU Lokal RTX 3060 / 4060', en: 'Local RTX 3060 / 4060 GPU' },
              { id: '8 – 12 GB VRAM', en: '8 – 12 GB VRAM' },
              { id: 'Qwen2.5-Coder-1.5B / 3B (4-bit)', en: 'Qwen2.5-Coder-1.5B / 3B (4-bit)' },
              {
                id: 'Eksperimen cepat QLoRA, pengujian hyperparameter',
                en: 'Fast QLoRA iterations, hyperparameter sweeps',
              },
            ],
            [
              { id: 'Google Colab Pro (T4 / L4)', en: 'Google Colab Pro (T4 / L4)' },
              { id: '16 – 24 GB VRAM', en: '16 – 24 GB VRAM' },
              { id: 'Qwen2.5-Coder-7B-Instruct (Unsloth)', en: 'Qwen2.5-Coder-7B-Instruct (Unsloth)' },
              {
                id: 'Fine-tuning produksi komunitas & ekspor GGUF',
                en: 'Community production fine-tuning & GGUF export',
              },
            ],
            [
              { id: 'Google Colab Pro (A100)', en: 'Google Colab Pro (A100)' },
              { id: '40 GB VRAM', en: '40 GB VRAM' },
              { id: 'Qwen2.5-Coder-7B / 14B (seq 4096)', en: 'Qwen2.5-Coder-7B / 14B (seq 4096)' },
              {
                id: 'Korpus >5.000 baris, konteks panjang & eval penuh',
                en: '>5,000-row corpus, long context & full eval',
              },
            ],
          ],
        },
      },
      {
        id: 'mulai-cepat-cli',
        heading: {
          id: 'Persiapan Ruang Kerja Lokal dalam 2 Menit',
          en: '2-Minute Local Workspace Bootstrap',
        },
        paragraphs: [
          {
            id: 'Kloning repositori compiler UNUL terlebih dahulu agar biner atau skrip validator Enki tersedia sebelum Anda menyintesis ataupun menguji baris dataset apa pun.',
            en: 'Clone the UNUL compiler repository first so the Enki validator binary or script is available before synthesizing or testing any dataset rows.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Linux / WSL2', en: 'Linux / WSL2' },
            filename: 'bootstrap-linux.sh',
            language: 'bash',
            code: `# 1. Kloning repositori compiler UNUL & buat direktori kerja AI
git clone https://github.com/wisatamasalalu/unul.git
cd unul

# 2. Buat lingkungan virtual Python khusus pipeline dataset & eval
python3 -m venv .venv-unul-ai
source .venv-unul-ai/bin/activate
pip install --upgrade pip datasets huggingface_hub httpx

# 3. Verifikasi compiler Enki siap berjalan
./enki --version || python3 enki.py --version`,
          },
          {
            label: { id: 'Ollama Lokal', en: 'Local Ollama' },
            filename: 'bootstrap-ollama.sh',
            language: 'bash',
            code: `# Pasang Ollama di Linux untuk menguji model GGUF komunitas secara offline
curl -fsSL https://ollama.com/install.sh | sh

# Uji jalankan rilis GGUF dari Hugging Face Hub (setelah dipublikasikan)
ollama run hf.co/wisatamasalalu/unul-coder-7b-GGUF:Q4_K_M`,
          },
        ],
      },
    ],
    relatedTools: [
      { label: { id: 'Buka Pabrik Dataset', en: 'Open Dataset Factory' }, href: '/datasets' },
      { label: { id: 'Workbench Colab Pro', en: 'Colab Pro Workbench' }, href: '/training' },
      {
        label: { id: 'Repositori Compiler UNUL', en: 'UNUL Compiler Repo' },
        href: 'https://github.com/wisatamasalalu/unul',
        external: true,
      },
    ],
  },
  {
    slug: 'dataset-compiler-loop',
    groupId: 'dataset',
    order: '02',
    title: {
      id: 'Penyusunan Dataset ChatML & Validasi Compiler Enki',
      en: 'ChatML Dataset Engineering & Enki Compiler-in-the-Loop',
    },
    shortTitle: {
      id: 'Dataset & Validasi Enki',
      en: 'Dataset & Enki Validation',
    },
    description: {
      id: 'Standar skema JSONL ChatML, rasio distribusi 40/25/20/15%, penambangan pasangan debugging Kiamat, dan skrip otomasi validasi compiler Enki.',
      en: 'ChatML JSONL schema standards, 40/25/20/15% split ratios, Kiamat error-recovery pair mining, and automated Enki compiler validation scripts.',
    },
    readMinutes: 7,
    audience: {
      id: 'Kontributor Dataset · Data Engineer',
      en: 'Dataset Contributors · Data Engineers',
    },
    keywords: [
      'dataset',
      'jsonl',
      'chatml',
      'enki',
      'compiler',
      'kiamat',
      'takdir',
      'datang',
      'pergi',
      'sintesis',
      'validasi',
    ],
    sections: [
      {
        id: 'skema-chatml-resmi',
        heading: {
          id: 'Skema JSONL ChatML Wajib untuk UNUL-Coder',
          en: 'Canonical ChatML JSONL Schema for UNUL-Coder',
        },
        paragraphs: [
          {
            id: 'Setiap baris dalam berkas dataset (.jsonl) harus berupa objek JSON valid dengan larik messages berformat ChatML (system, user, assistant) serta metadata sumber dan status validasi Enki. Format ini langsung kompatibel dengan tokenizer Qwen2.5-Coder, DeepSeek-Coder, dan pipeline Unsloth SFTTrainer.',
            en: 'Every line in a dataset file (.jsonl) must be a valid JSON object containing a ChatML messages array (system, user, assistant) plus source metadata and Enki validation status. This format plugs directly into Qwen2.5-Coder, DeepSeek-Coder, and Unsloth SFTTrainer pipelines.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Contoh Baris JSONL', en: 'Sample JSONL Row' },
            filename: 'unul_train_sample.jsonl',
            language: 'json',
            code: `{
  "messages": [
    {
      "role": "system",
      "content": "Kamu adalah UNUL-Coder, model AI ahli bahasa pemrograman UNUL (Enki Engine C)."
    },
    {
      "role": "user",
      "content": "Tulis program UNUL dengan blok datang...pergi dan pragma array dinamis untuk memproses teks lewat operator pipa |>."
    },
    {
      "role": "assistant",
      "content": "datang\\nuntuk array.dinamis\\n^^ Contoh resmi sesuai github.com/wisatamasalalu/unul\\ntakdir.soft tahapan = ko(\\"Dataset\\", \\"Training\\", \\"GGUF\\")\\ntakdir.soft pesan = \\"mesin enki siap\\"\\npesan |> huruf_besar() |> ketik()\\nketik(\\"Tahapan: \\" + tahapan)\\npergi"
    }
  ],
  "metadata": {
    "category": "code_gen",
    "status": "verified",
    "source_ref": "github.com/wisatamasalalu/unul/tests/c/tes_pipa.unul"
  }
}`,
          },
          {
            label: { id: 'Contoh Kode UNUL Valid', en: 'Valid UNUL Snippet' },
            filename: 'pipeline_aman.unul',
            language: 'unul',
            code: `^^ Contoh idiomatis UNUL dari github.com/wisatamasalalu/unul
datang
untuk array.dinamis
sowan "matematika.unll"

takdir.hard BATAS_AMAN = 100
coba maka
    takdir.soft hasil = BATAS_AMAN / 2
    ketik("Hasil perhitungan aman: " + hasil)
tabu melanggar ralat maka
    ketik("Perisai Hukum Tabu menangkap Kiamat!")
tebus maka
    ketik("Sesi validasi Enki selesai.")
pasrah
pergi`,
          },
        ],
      },
      {
        id: 'rasio-komposisi-dataset',
        heading: {
          id: 'Matriks Rasio Komposisi Dataset (Target 2.000 – 5.000 Baris)',
          en: 'Target Dataset Composition Matrix (2,000 – 5,000 Rows)',
        },
        paragraphs: [
          {
            id: 'Berdasarkan pengujian kurasi LLM untuk bahasa baru, kualitas dan keragaman jauh lebih menentukan daripada jutaan baris bising. Gunakan proporsi 40/25/20/15% berikut agar model mahir menulis kode baru sekaligus memperbaiki kesalahannya sendiri.',
            en: 'Empirical curation for low-resource programming languages shows that verified diversity beats noisy scale. Follow the 40/25/20/15% ratio below so the model excels at writing fresh code and self-correcting errors.',
          },
        ],
        table: {
          headers: [
            { id: 'Kategori Dataset', en: 'Dataset Category' },
            { id: 'Proporsi', en: 'Share' },
            { id: 'Target 3.000 Baris', en: '3,000-Row Target' },
            { id: 'Fokus Pembelajaran Model', en: 'Model Learning Objective' },
          ],
          numericColumns: [1, 2],
          rows: [
            [
              { id: 'Code Generation (Sintaks Murni)', en: 'Code Generation (Native Syntax)' },
              { id: '40%', en: '40%' },
              { id: '1.200 baris', en: '1,200 rows' },
              {
                id: 'Struktur datang...pergi, takdir.soft/hard, pipa |>, modul sowan .unll',
                en: 'datang...pergi lifecycle, takdir.soft/hard, |> pipes, sowan .unll modules',
              },
            ],
            [
              { id: 'Translasi C / Python -> UNUL', en: 'C / Python -> UNUL Translation' },
              { id: '25%', en: '25%' },
              { id: '750 baris', en: '750 rows' },
              {
                id: 'Memetakan pengetahuan algoritma pra-latih C/Python ke idiom UNUL',
                en: 'Bridging pretrained C/Python algorithm priors into idiomatic UNUL',
              },
            ],
            [
              { id: 'Debugging & Pemulihan Kiamat', en: 'Debugging & Kiamat Recovery' },
              { id: '20%', en: '20%' },
              { id: '600 baris', en: '600 rows' },
              {
                id: 'Memperbaiki galat Enki nyata menjadi pasangan coba...tabu...pasrah',
                en: 'Turning real Enki compiler failures into coba...tabu...pasrah fixes',
              },
            ],
            [
              { id: 'Q&A Konseptual & OTIM/SNUL', en: 'Conceptual Q&A & OTIM/SNUL' },
              { id: '15%', en: '15%' },
              { id: '450 baris', en: '450 rows' },
              {
                id: 'Menjelaskan filosofi Imah Vault, OTIM/SNUL, pragma ko()/ku()',
                en: 'Explaining Imah Vault, OTIM/SNUL memory model, ko()/ku() pragmas',
              },
            ],
          ],
        },
      },
      {
        id: 'compiler-in-the-loop',
        heading: {
          id: 'Pola Compiler-in-the-Loop & Penambangan Galat Kiamat',
          en: 'Compiler-in-the-Loop Verification & Kiamat Error Mining',
        },
        paragraphs: [
          {
            id: 'Aturan emas kurasi UNUL AI: jangan pernah memasukkan kode sintetis yang gagal kompilasi sebagai contoh positif. Namun, kode yang gagal jangan langsung dibuang—simpan pesan galat stderr Enki beserta perbaikannya yang lulus kompilasi untuk dijadikan baris kategori Debugging Kiamat (20%).',
            en: 'Golden rule of UNUL AI curation: never admit synthetically generated code that fails compilation as a positive example. Instead of discarding failures, capture Enki stderr output paired with a verified fix to populate the Kiamat Debugging category (20%).',
          },
        ],
        callout: {
          tone: 'tip',
          title: {
            id: 'Tips Deduplikasi Sebelum PR Dataset',
            en: 'Deduplication Tip Before Submitting a Dataset PR',
          },
          body: {
            id: 'Selalu jalankan hashing SHA-256 pada kode jawaban yang sudah dinormalisasi spasinya serta pisahkan 10% data ke split evaluasi (eval.jsonl) sebelum training agar skor Pass@1 tidak bocor (data leakage).',
            en: 'Always hash whitespace-normalized assistant code with SHA-256 and hold out a strict 10% eval split (eval.jsonl) before training to prevent Pass@1 benchmark leakage.',
          },
        },
        codeTabs: [
          {
            label: { id: 'Linux CLI Validator', en: 'Linux CLI Validator' },
            filename: 'validate_enki_jsonl.py',
            language: 'python',
            code: `#!/usr/bin/env python3
import hashlib, json, subprocess, sys, tempfile

seen_hashes = set()
passed, failed = 0, 0

with open(sys.argv[1], "r", encoding="utf-8") as fin, \
     open("validated_train.jsonl", "w", encoding="utf-8") as fout:
    for line_no, raw in enumerate(fin, start=1):
        row = json.loads(raw)
        code = row["messages"][-1]["content"]
        digest = hashlib.sha256(" ".join(code.split()).encode()).hexdigest()
        if digest in seen_hashes:
            continue

        if row.get("category") == "conceptual-qa":
            seen_hashes.add(digest)
            fout.write(json.dumps(row, ensure_ascii=False) + "\\n")
            passed += 1
            continue

        with tempfile.NamedTemporaryFile("w", suffix=".unul", delete=False) as tf:
            tf.write(code)
            tmp_path = tf.name

        proc = subprocess.run(["./enki", "check", tmp_path], capture_output=True, text=True)
        if proc.returncode == 0:
            seen_hashes.add(digest)
            row["enki_verified"] = True
            fout.write(json.dumps(row, ensure_ascii=False) + "\\n")
            passed += 1
        else:
            failed += 1
            print(f"[FAIL baris {line_no}] {proc.stderr.strip()[:120]}")

print(f"Selesai: {passed} lulus Enki, {failed} dialihkan ke antrean debug Kiamat.")`,
          },
          {
            label: { id: 'Jalankan di Terminal', en: 'Run in Terminal' },
            filename: 'run-validator.sh',
            language: 'bash',
            code: `# Validasi berkas JSONL mentah hasil sintesis atau ekspor Pabrik Dataset
python3 validate_enki_jsonl.py raw_unul_dataset.jsonl

# Cek jumlah baris unik & distribusi kategori
wc -l validated_train.jsonl
grep -o '"category": "[^"]*"' validated_train.jsonl | sort | uniq -c`,
          },
        ],
      },
      {
        id: 'unduh-paket-jsonl',
        heading: {
          id: 'Unduh Paket Dataset JSONL Bawaan Komunitas',
          en: 'Download Curated Community JSONL Dataset Pack',
        },
        paragraphs: [
          {
            id: 'Siapa pun dapat meninjau contoh kode satu per satu secara ringan, mengunduh 1 berkas JSONL terpisah per kategori (Generasi Kode, Translasi C/Python, Perbaikan Kiamat, Konsep & Arsitektur), atau mengunduh seluruhnya dalam 1 arsip ZIP (4 berkas kategori + 1 berkas gabungan + DATASET_CARD.md) untuk dilatih di Google Colab Pro maupun mesin lokal.',
            en: 'Anyone in the community can inspect code examples one at a time with minimal browser load, download a single category ChatML JSONL file (Code Generation, C/Python Translation, Kiamat Debugging, or Concept & Architecture), or grab everything in 1 ZIP archive (4 category files + 1 combined file + DATASET_CARD.md) for Google Colab Pro or local training.',
          },
        ],
      },
    ],
    widgets: ['jsonl-pack'],
    relatedTools: [
      {
        label: { id: 'Sintesis & Validasi di Pabrik Dataset', en: 'Synthesize in Dataset Factory' },
        href: '/datasets',
      },
      {
        label: { id: 'Uji Cuplikan di Kiamat Lab', en: 'Test Snippets in Kiamat Lab' },
        href: '/playground',
      },
    ],
  },
  {
    slug: 'finetuning-qlora-unsloth',
    groupId: 'training',
    order: '03',
    title: {
      id: 'Fine-Tuning QLoRA Unsloth di Google Colab Pro & Lokal',
      en: 'Unsloth QLoRA Fine-Tuning on Google Colab Pro & Local GPUs',
    },
    shortTitle: {
      id: 'Fine-Tuning QLoRA',
      en: 'QLoRA Fine-Tuning',
    },
    description: {
      id: 'Resep lengkap pelatihan QLoRA 4-bit menggunakan Unsloth, pemilihan base model 1.5B–7B, tabel anggaran VRAM & Compute Units, serta strategi checkpoint aman sesi 24 jam.',
      en: 'Complete 4-bit QLoRA training recipes with Unsloth, 1.5B–7B base model selection, VRAM & Compute Units budgets, and 24-hour session checkpoint safety.',
    },
    readMinutes: 8,
    audience: {
      id: 'ML Engineer · Praktisi Colab Pro & RTX Lokal',
      en: 'ML Engineers · Colab Pro & Local RTX Practitioners',
    },
    keywords: [
      'qlora',
      'lora',
      'unsloth',
      'colab',
      'colab pro',
      'vram',
      'a100',
      'l4',
      't4',
      'qwen',
      'deepseek',
      'checkpoint',
      'google drive',
    ],
    sections: [
      {
        id: 'pemilihan-model-dasar',
        heading: {
          id: 'Pemilihan Model Dasar & Hyperparameter QLoRA',
          en: 'Base Model Selection & QLoRA Hyperparameters',
        },
        paragraphs: [
          {
            id: 'Untuk bahasa pemrograman baru, model khusus kode berukuran 1.5B hingga 7B jauh lebih efisien dilatih ulang dibanding model obrolan umum berukuran besar. Unsloth memangkas penggunaan VRAM hingga ~60% dan mempercepat pelatihan 2x lipat melalui kernel Triton khusus tanpa mengurangi akurasi gradien.',
            en: 'For a new programming language, code-specialized 1.5B to 7B base models adapt far more cleanly than general chat models. Unsloth cuts VRAM overhead by up to ~60% and accelerates training 2x via custom Triton kernels with zero gradient accuracy loss.',
          },
        ],
        table: {
          headers: [
            { id: 'Model Dasar (4-bit Unsloth)', en: 'Base Model (4-bit Unsloth)' },
            { id: 'Estimasi VRAM', en: 'Est. VRAM' },
            { id: 'Rank LoRA (r)', en: 'LoRA Rank (r)' },
            { id: 'Estimasi Colab Pro (3k baris)', en: 'Colab Pro Est. (3k rows)' },
          ],
          numericColumns: [1, 2],
          rows: [
            [
              { id: 'unsloth/Qwen2.5-Coder-1.5B-Instruct-bnb-4bit', en: 'unsloth/Qwen2.5-Coder-1.5B-Instruct-bnb-4bit' },
              { id: '5.5 GB', en: '5.5 GB' },
              { id: 'r = 16', en: 'r = 16' },
              { id: '~18 mnt (T4) · ~1.2 CU', en: '~18 min (T4) · ~1.2 CU' },
            ],
            [
              { id: 'unsloth/Qwen2.5-Coder-3B-Instruct-bnb-4bit', en: 'unsloth/Qwen2.5-Coder-3B-Instruct-bnb-4bit' },
              { id: '7.8 GB', en: '7.8 GB' },
              { id: 'r = 16', en: 'r = 16' },
              { id: '~28 mnt (T4) · ~2.0 CU', en: '~28 min (T4) · ~2.0 CU' },
            ],
            [
              { id: 'unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit', en: 'unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit' },
              { id: '12.4 GB', en: '12.4 GB' },
              { id: 'r = 32', en: 'r = 32' },
              { id: '~42 mnt (L4) · ~4.8 CU', en: '~42 min (L4) · ~4.8 CU' },
            ],
            [
              { id: 'unsloth/deepseek-coder-6.7b-instruct-bnb-4bit', en: 'unsloth/deepseek-coder-6.7b-instruct-bnb-4bit' },
              { id: '11.9 GB', en: '11.9 GB' },
              { id: 'r = 32', en: 'r = 32' },
              { id: '~24 mnt (A100) · ~5.4 CU', en: '~24 min (A100) · ~5.4 CU' },
            ],
          ],
        },
      },
      {
        id: 'manajemen-sesi-colab',
        heading: {
          id: 'Strategi Penyimpanan Ephemeral Colab Pro & Checkpoint Drive',
          en: 'Colab Pro Ephemeral Disk & Google Drive Checkpoint Safety',
        },
        paragraphs: [
          {
            id: 'Direktori /content di Google Colab Pro bersifat sementara (ephemeral) dan otomatis terhapus saat runtime terputus atau menyentuh batas sesi maksimum 24 jam. Wajib kaitkan Google Drive dan arahkan output_dir SFTTrainer ke folder Drive dengan save_steps=100 agar proses latih dapat dilanjutkan (resume_from_checkpoint=True) bila koneksi terputus.',
            en: 'The /content filesystem on Google Colab Pro is ephemeral and wiped whenever a runtime disconnects or reaches the 24-hour cap. Always mount Google Drive and point SFTTrainer output_dir to Drive with save_steps=100 so interrupted runs resume cleanly via resume_from_checkpoint=True.',
          },
        ],
        callout: {
          tone: 'warning',
          title: {
            id: 'Lindungi Kuota Compute Units Colab Pro',
            en: 'Protect Your Colab Pro Compute Units',
          },
          body: {
            id: 'Tambahkan perintah google.colab.runtime.unassign() di sel terakhir setelah push_to_hub selesai. Dengan begitu, GPU L4/A100 langsung dilepas begitu training selesai tanpa menghabiskan Compute Units saat Anda tidak di depan layar.',
            en: 'Call google.colab.runtime.unassign() in your final notebook cell right after push_to_hub finishes. This immediately releases the L4/A100 GPU so idle time never drains your Compute Units.',
          },
        },
      },
      {
        id: 'skrip-training-cli',
        heading: {
          id: 'Skrip Fine-Tuning Siap Jalan (Colab Pro vs Linux GPU Lokal)',
          en: 'Ready-to-Run Training Scripts (Colab Pro vs Local Linux GPU)',
        },
        paragraphs: [
          {
            id: 'Salin perintah berikut sesuai lingkungan Anda. Keduanya memakai arsitektur target_modules lengkap (q_proj hingga down_proj) dan pembelajaran kosine dengan warmup 5% agar sintaks UNUL terserap stabil tanpa catastrophic forgetting.',
            en: 'Copy the recipe matching your machine. Both target full attention and MLP projections (q_proj through down_proj) with a cosine schedule and 5% warmup so UNUL syntax converges cleanly without catastrophic forgetting.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Google Colab Pro', en: 'Google Colab Pro' },
            filename: 'colab_pro_unsloth.py',
            language: 'python',
            code: `# Sel 1: Pasang Unsloth & hubungkan Google Drive untuk checkpoint aman
# !pip install --no-deps "unsloth[colab-new] @ git+https://github.com/unslothai/unsloth.git"
# !pip install --no-deps trl peft accelerate bitsandbytes datasets

from google.colab import drive, runtime
drive.mount("/content/drive")

from datasets import load_dataset
from unsloth import FastLanguageModel
from trl import SFTTrainer
from transformers import TrainingArguments

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit",
    max_seq_length=2048,
    load_in_4bit=True,
)

model = FastLanguageModel.get_peft_model(
    model,
    r=32,
    lora_alpha=32,
    lora_dropout=0,
    target_modules=["q_proj","k_proj","v_proj","o_proj","gate_proj","up_proj","down_proj"],
    use_gradient_checkpointing="unsloth",
)

dataset = load_dataset("json", data_files="/content/drive/MyDrive/unul-ai/validated_train.jsonl", split="train")

trainer = SFTTrainer(
    model=model,
    tokenizer=tokenizer,
    train_dataset=dataset,
    max_seq_length=2048,
    args=TrainingArguments(
        output_dir="/content/drive/MyDrive/unul-ai/checkpoints/unul-coder-7b",
        per_device_train_batch_size=2,
        gradient_accumulation_steps=4,
        num_train_epochs=3,
        learning_rate=2e-4,
        lr_scheduler_type="cosine",
        warmup_ratio=0.05,
        bf16=True,
        logging_steps=10,
        save_steps=100,
        save_total_limit=3,
        optim="adamw_8bit",
    ),
)

trainer.train()
model.save_pretrained("/content/drive/MyDrive/unul-ai/unul-coder-7b-lora")
# runtime.unassign()  # Aktifkan setelah push ke Hugging Face selesai`,
          },
          {
            label: { id: 'Linux RTX Lokal', en: 'Local Linux RTX' },
            filename: 'train_local_linux.sh',
            language: 'bash',
            code: `# Pastikan CUDA 12.1+ & PyTorch GPU aktif
nvidia-smi
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121
pip install unsloth trl peft accelerate bitsandbytes datasets

# Jalankan skrip pelatihan lokal dengan pelacakan log deterministik
export HF_HUB_ENABLE_HF_TRANSFER=1
export UNUL_DATASET_PATH="./data/validated_train.jsonl"
export UNUL_OUTPUT_DIR="./outputs/unul-coder-3b-lora"

python3 train_unul_qlora.py \\
  --base_model "unsloth/Qwen2.5-Coder-3B-Instruct-bnb-4bit" \\
  --lora_r 16 \\
  --epochs 3 \\
  --batch_size 2 \\
  --grad_accum 4 \\
  --max_seq_len 2048`,
          },
        ],
      },
    ],
    relatedTools: [
      {
        label: { id: 'Buat & Unduh Notebook .ipynb di Colab Training', en: 'Generate .ipynb in Colab Training' },
        href: '/training',
      },
      { label: { id: 'Susun Dataset JSONL', en: 'Build JSONL Dataset' }, href: '/datasets' },
    ],
  },
  {
    slug: 'huggingface-gguf-inference',
    groupId: 'deployment',
    order: '04',
    title: {
      id: 'Publikasi Hugging Face Hub, Kuantisasi GGUF & Inference',
      en: 'Hugging Face Hub Publishing, GGUF Quantization & Inference',
    },
    shortTitle: {
      id: 'Hugging Face & GGUF',
      en: 'Hugging Face & GGUF',
    },
    description: {
      id: 'Cara menyimpan dan membagikan bobot LoRA, Safetensors FP16, dan GGUF Q4_K_M ke Hugging Face serta menjalankan inferensi via Ollama, llama.cpp, Scale-to-Zero, atau VPS.',
      en: 'How to publish LoRA adapters, merged FP16 Safetensors, and Q4_K_M GGUF weights to Hugging Face and serve inference via Ollama, llama.cpp, Scale-to-Zero, or VPS.',
    },
    readMinutes: 7,
    audience: {
      id: 'Maintainer Model · DevOps & Pengguna Lokal',
      en: 'Model Maintainers · DevOps & Local Users',
    },
    keywords: [
      'hugging face',
      'huggingface',
      'gguf',
      'safetensors',
      'lora',
      'ollama',
      'llama.cpp',
      'modal',
      'runpod',
      'vps',
      'inference',
      'kuantisasi',
      'quantization',
    ],
    sections: [
      {
        id: 'tiga-format-artefak',
        heading: {
          id: 'Tiga Format Artefak Rilis di Hugging Face Hub',
          en: 'Three Release Artifact Formats on Hugging Face Hub',
        },
        paragraphs: [
          {
            id: 'Setiap rilis model komunitas UNUL sebaiknya memublikasikan tiga artefak pelengkap agar dapat digunakan ulang oleh peneliti, penyedia cloud GPU, maupun pengguna laptop biasa. Simpan juga cadangan GGUF di Google Drive atau Cloudflare R2.',
            en: 'Every community UNUL release should publish three complementary artifacts so researchers, cloud GPU hosts, and laptop developers can all consume the weights. Keep a secondary backup on Google Drive or Cloudflare R2.',
          },
        ],
        table: {
          headers: [
            { id: 'Format Artefak', en: 'Artifact Format' },
            { id: 'Ukuran Tipikal (7B)', en: 'Typical Size (7B)' },
            { id: 'Presisi', en: 'Precision' },
            { id: 'Target Pengguna', en: 'Target Consumer' },
          ],
          numericColumns: [1],
          rows: [
            [
              { id: 'LoRA Adapter (.safetensors)', en: 'LoRA Adapter (.safetensors)' },
              { id: '50 – 300 MB', en: '50 – 300 MB' },
              { id: 'BF16 Delta', en: 'BF16 Delta' },
              {
                id: 'Kontributor yang ingin melanjutkan fine-tuning atau merge ulang',
                en: 'Contributors continuing fine-tuning or re-merging adapters',
              },
            ],
            [
              { id: 'Merged Safetensors', en: 'Merged Safetensors' },
              { id: '14 – 15 GB', en: '14 – 15 GB' },
              { id: 'FP16 / BF16', en: 'FP16 / BF16' },
              {
                id: 'Server vLLM / TGI di Modal, RunPod Serverless, HF Endpoints',
                en: 'vLLM / TGI serving on Modal, RunPod Serverless, HF Endpoints',
              },
            ],
            [
              { id: 'GGUF Quantized (Q4_K_M / Q5_K_M)', en: 'GGUF Quantized (Q4_K_M / Q5_K_M)' },
              { id: '4.2 – 5.4 GB', en: '4.2 – 5.4 GB' },
              { id: '4-bit / 5-bit', en: '4-bit / 5-bit' },
              {
                id: 'Ollama, llama.cpp, LM Studio, VPS CPU/RAM, IDE Antigravity',
                en: 'Ollama, llama.cpp, LM Studio, CPU/RAM VPS, Antigravity IDE',
              },
            ],
          ],
        },
      },
      {
        id: 'perintah-push-dan-ollama',
        heading: {
          id: 'Perintah Push Hugging Face, Kuantisasi GGUF & Ollama',
          en: 'Hugging Face Push, GGUF Quantization & Ollama Commands',
        },
        paragraphs: [
          {
            id: 'Unsloth menyediakan fungsi push_to_hub_gguf() langsung dari Colab Pro. Setelah berkas GGUF berada di Hugging Face, siapa pun bisa menjalankannya secara lokal melalui Ollama atau llama.cpp server kompatibel OpenAI API.',
            en: 'Unsloth exposes push_to_hub_gguf() directly from Colab Pro. Once the GGUF weights live on Hugging Face, anyone can serve them locally via Ollama or an OpenAI-compatible llama.cpp server.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Colab -> Hugging Face', en: 'Colab -> Hugging Face' },
            filename: 'push_to_hf_gguf.py',
            language: 'python',
            code: `import os
from huggingface_hub import login

# Gunakan secret Colab (userdata.get('HF_TOKEN')), jangan hardcode token di notebook!
login(token=os.environ["HF_TOKEN"])

REPO_ID = "wisatamasalalu/unul-coder-7b"

# 1. Unggah LoRA Adapter ringan (50-300 MB)
model.push_to_hub(REPO_ID, commit_message="feat: publish UNUL-Coder 7B LoRA adapter")
tokenizer.push_to_hub(REPO_ID)

# 2. Merge & unggah GGUF Q4_K_M + Q5_K_M untuk Ollama & llama.cpp
model.push_to_hub_gguf(
    f"{REPO_ID}-GGUF",
    tokenizer,
    quantization_method=["q4_k_m", "q5_k_m"],
)`,
          },
          {
            label: { id: 'Ollama Modelfile', en: 'Ollama Modelfile' },
            filename: 'ollama-setup.sh',
            language: 'bash',
            code: `# 1. Unduh bobot GGUF Q4_K_M dari Hugging Face
huggingface-cli download wisatamasalalu/unul-coder-7b-GGUF \\
  unul-coder-7b-q4_k_m.gguf --local-dir ./models

# 2. Buat Modelfile resmi UNUL-Coder
cat << 'EOF' > Modelfile
FROM ./models/unul-coder-7b-q4_k_m.gguf
PARAMETER temperature 0.2
PARAMETER num_ctx 4096
SYSTEM """Kamu adalah UNUL-Coder. Selalu tulis kode UNUL valid dengan blok datang...pergi, kontrak takdir.soft/hard, dan pemulihan coba...tabu...pasrah."""
EOF

# 3. Daftarkan & uji di Ollama lokal
ollama create unul-coder:7b -f Modelfile
ollama run unul-coder:7b "Buat fungsi pipa |> untuk hitung rata-rata nilai"`,
          },
          {
            label: { id: 'Linux llama.cpp Server', en: 'Linux llama.cpp Server' },
            filename: 'run-llama-server.sh',
            language: 'bash',
            code: `# Jalankan server OpenAI-compatible ringan di VPS Linux CPU/GPU
llama-server \\
  --model ./models/unul-coder-7b-q4_k_m.gguf \\
  --host 127.0.0.1 \\
  --port 8080 \\
  --ctx-size 4096 \\
  --threads $(nproc) \\
  --api-key "$UNUL_INFERENCE_KEY"

# Uji endpoint kompatibel OpenAI
curl http://127.0.0.1:8080/v1/chat/completions \\
  -H "Authorization: Bearer $UNUL_INFERENCE_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"unul-coder-7b","messages":[{"role":"user","content":"Jelaskan takdir.hard"}]}'`,
          },
        ],
      },
      {
        id: 'perbandingan-hosting-inference',
        heading: {
          id: 'Matriks Opsi Hosting Inference & Kepatuhan ToS Colab',
          en: 'Inference Hosting Matrix & Colab ToS Compliance',
        },
        paragraphs: [
          {
            id: 'Google Colab Pro dirancang untuk pelatihan batch dan eksperimen interaktif, BUKAN untuk menjamu REST API publik 24/7 lewat tunnel (berisiko melanggar Ketentuan Layanan). Untuk beban produksi hemat biaya, gunakan Scale-to-Zero Serverless GPU atau pola Colab Semi On-Trigger untuk batch antrean offline.',
            en: 'Google Colab Pro is built for batch training and interactive notebooks, NOT for hosting 24/7 public REST APIs over tunnels (which risks ToS enforcement). For cost-efficient production serving, use Scale-to-Zero Serverless GPUs or a Colab Semi On-Trigger offline queue worker.',
          },
        ],
        table: {
          headers: [
            { id: 'Opsi Inference', en: 'Inference Option' },
            { id: 'Biaya Saat Idle', en: 'Idle Cost' },
            { id: 'Latensi Awal', en: 'Cold Start' },
            { id: 'Rekomendasi Penggunaan', en: 'Recommended Scenario' },
          ],
          rows: [
            [
              { id: 'Ollama / llama.cpp Lokal', en: 'Local Ollama / llama.cpp' },
              { id: '$0 / bln', en: '$0 / mo' },
              { id: '< 2 dtk', en: '< 2s' },
              {
                id: 'Pengembangan harian, IDE Antigravity, evaluasi offline',
                en: 'Daily coding, Antigravity IDE, offline evaluation',
              },
            ],
            [
              { id: 'Modal / RunPod Serverless', en: 'Modal / RunPod Serverless' },
              { id: '$0 (Scale-to-Zero)', en: '$0 (Scale-to-Zero)' },
              { id: '4 – 12 dtk', en: '4 – 12s' },
              {
                id: 'Endpoint publik ai.wisatamasalalu.kaca.blog & migrasi docs',
                en: 'Public ai.wisatamasalalu.kaca.blog endpoint & docs assistant',
              },
            ],
            [
              { id: 'VPS CPU 8–16 GB RAM', en: 'CPU VPS 8–16 GB RAM' },
              { id: 'Flat VPS', en: 'Flat VPS' },
              { id: '0 dtk (Always-On)', en: '0s (Always-On)' },
              {
                id: 'Model 1.5B–3B GGUF untuk trafik stabil & n8n webhook',
                en: '1.5B–3B GGUF for steady traffic & n8n webhooks',
              },
            ],
            [
              { id: 'Colab Pro Semi On-Trigger', en: 'Colab Pro Semi On-Trigger' },
              { id: 'CU saat aktif saja', en: 'CU while active only' },
              { id: 'Manual / Polling', en: 'Manual / Polling' },
              {
                id: 'Batch sintesis dataset malam hari + auto runtime.unassign()',
                en: 'Overnight batch dataset synthesis + auto runtime.unassign()',
              },
            ],
          ],
        },
      },
    ],
    relatedTools: [
      { label: { id: 'Salin Modelfile & HF Card', en: 'Copy Modelfile & HF Card' }, href: '/training' },
      { label: { id: 'Konfigurasi Endpoint Inference', en: 'Configure Inference Stack' }, href: '/stack' },
    ],
  },
  {
    slug: 'workers-rag-n8n',
    groupId: 'deployment',
    order: '05',
    title: {
      id: 'Arsitektur Cloudflare Workers, RAG & Otomasi Agen n8n',
      en: 'Cloudflare Workers Architecture, RAG & Long-Running n8n Agents',
    },
    shortTitle: {
      id: 'Workers, RAG & n8n',
      en: 'Workers, RAG & n8n',
    },
    description: {
      id: 'Menggabungkan Cloudflare Workers + Vectorize RAG untuk konteks sintaks real-time bersama n8n sebagai orkestrator program jangka panjang berbasis UNUL AI.',
      en: 'Combining Cloudflare Workers + Vectorize RAG for real-time syntax grounding with n8n as an orchestrator for long-running UNUL AI programs.',
    },
    readMinutes: 6,
    audience: {
      id: 'Full-Stack Engineer · Otomasi & Edge',
      en: 'Full-Stack Engineers · Automation & Edge',
    },
    keywords: [
      'cloudflare',
      'workers',
      'wrangler',
      'rag',
      'vectorize',
      'd1',
      'r2',
      'n8n',
      'agent',
      'agen',
      'otomasi',
      'webhook',
    ],
    sections: [
      {
        id: 'rag-edge-cloudflare',
        heading: {
          id: 'Mengapa Fine-Tuning Tetap Dipadukan dengan RAG di Cloudflare',
          en: 'Why Fine-Tuning Still Pairs with Cloudflare Edge RAG',
        },
        paragraphs: [
          {
            id: 'Fine-tuning QLoRA mengajarkan struktur gramatika, pola pipa |>, dan gaya pemrograman UNUL ke dalam bobot model. Sementara itu, RAG (Retrieval-Augmented Generation) menggunakan Cloudflare Vectorize + R2 menyuntikkan pembaruan pustaka standar .unll atau spesifikasi Enki terbaru secara instan tanpa harus melatih ulang model setiap minggu.',
            en: 'QLoRA fine-tuning embeds UNUL grammar, |> pipe fluency, and idiomatic style directly into model weights. Meanwhile, RAG via Cloudflare Vectorize + R2 injects fresh .unll standard library updates and recent Enki spec changes immediately without weekly retraining.',
          },
        ],
        bullets: [
          {
            id: 'Cloudflare Workers: menyajikan front-end ai.wisatamasalalu.kaca.blog sekaligus proxy aman /api/infer dengan rate-limit per IP.',
            en: 'Cloudflare Workers: serves the ai.wisatamasalalu.kaca.blog frontend and a rate-limited /api/infer proxy.',
          },
          {
            id: 'Cloudflare Vectorize + R2: menyimpan potongan dokumentasi wisatamasalalu.kaca.blog dan arsip korpus JSONL komunitas.',
            en: 'Cloudflare Vectorize + R2: indexes wisatamasalalu.kaca.blog documentation chunks and community JSONL archives.',
          },
          {
            id: 'Cloudflare D1: mencatat telemetri umpan balik pengguna (kode lulus vs gagal Enki) untuk siklus pelatihan generasi berikutnya.',
            en: 'Cloudflare D1: records anonymous compile pass/fail telemetry to feed the next fine-tuning cycle.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Cloudflare Wrangler CLI', en: 'Cloudflare Wrangler CLI' },
            filename: 'deploy-workers-rag.sh',
            language: 'bash',
            code: `# 1. Buat penyimpanan D1, R2, dan indeks Vectorize untuk RAG UNUL
npx wrangler d1 create unul-ai-feedback
npx wrangler r2 bucket create unul-ai-datasets
npx wrangler vectorize create unul-docs-index --dimensions=768 --metric=cosine

# 2. Simpan kredensial backend inference sebagai secret terenkripsi (bukan di git!)
npx wrangler secret put UNUL_INFERENCE_ENDPOINT
npx wrangler secret put UNUL_INFERENCE_API_KEY

# 3. Deploy edge router ke domain ai.wisatamasalalu.kaca.blog
npx wrangler deploy`,
          },
          {
            label: { id: 'Indeksasi RAG Docs', en: 'RAG Docs Indexing' },
            filename: 'index_unul_docs.ts',
            language: 'typescript',
            code: `// Contoh skrip sinkronisasi chunk MDX dari wisatamasalalu.kaca.blog ke Vectorize
interface DocChunk {
  id: string;
  slug: string;
  section: string;
  text: string;
}

export async function indexChunk(env: { AI: unknown; UNUL_VEC: unknown }, chunk: DocChunk) {
  // 1. Hitung embedding via Workers AI (@cf/baai/bge-base-en-v1.5)
  // 2. Upsert vektor bersama metadata { slug, section, source: "wisatamasalalu.kaca.blog" }
  // 3. Saat prompt masuk di /api/infer, ambil top-3 chunk lalu sisipkan ke system prompt
  return { indexed: chunk.id, slug: chunk.slug };
}`,
          },
        ],
      },
      {
        id: 'otomasi-agen-n8n',
        heading: {
          id: 'Orkestrasi Program Jangka Panjang UNUL + AI di n8n',
          en: 'Orchestrating Long-Running UNUL + AI Programs in n8n',
        },
        paragraphs: [
          {
            id: 'Tujuan jangka panjang ekosistem ini bukan sekadar chatbot, melainkan bahasa pemrograman yang dapat menggerakkan program konvensional sekaligus agen otonom jangka panjang. Di n8n, alur kerja terjadwal atau berbasis webhook dapat memanggil UNUL-Coder untuk menyintesis skrip .unul, memverifikasinya dengan compiler Enki, memperbaiki galat Kiamat secara otomatis (hingga 3 percobaan), lalu mengeksekusi atau membuka Pull Request GitHub.',
            en: 'The long-term vision goes beyond a chatbot: enabling UNUL to power both deterministic programs and autonomous long-running AI agents. Inside n8n, scheduled or webhook workflows invoke UNUL-Coder to synthesize .unul programs, verify them with Enki, self-repair Kiamat errors (up to 3 retries), and execute or open a GitHub Pull Request.',
          },
        ],
        table: {
          headers: [
            { id: 'Pola Workflow n8n', en: 'n8n Workflow Pattern' },
            { id: 'Pemicu (Trigger)', en: 'Trigger' },
            { id: 'Loop Validasi', en: 'Verification Loop' },
            { id: 'Keluaran Akhir', en: 'Final Output' },
          ],
          rows: [
            [
              { id: 'Autonomous UNUL Code Agent', en: 'Autonomous UNUL Code Agent' },
              { id: 'Webhook / GitHub Issue', en: 'Webhook / GitHub Issue' },
              { id: 'Enki Check -> Auto-Repair Kiamat (maks 3x)', en: 'Enki Check -> Kiamat Auto-Repair (max 3x)' },
              { id: 'Branch & Pull Request kode .unul teruji', en: 'Tested .unul branch & Pull Request' },
            ],
            [
              { id: 'Continuous Dataset Harvester', en: 'Continuous Dataset Harvester' },
              { id: 'Cron Harian 02:00 UTC', en: 'Daily Cron 02:00 UTC' },
              { id: 'Filter lulus Enki + deduplikasi SHA-256', en: 'Enki pass filter + SHA-256 dedup' },
              { id: 'Commit batch JSONL ke HF Dataset Repo', en: 'Commit JSONL batch to HF Dataset Repo' },
            ],
            [
              { id: 'Docs Drift & RAG Sync', en: 'Docs Drift & RAG Sync' },
              { id: 'Push wisatamasalalu/unul', en: 'Push to wisatamasalalu/unul' },
              { id: 'Jalankan suite eval_benchmark.json', en: 'Run eval_benchmark.json suite' },
              { id: 'Re-indeks Vectorize & notifikasi rilis', en: 'Re-index Vectorize & release alert' },
            ],
          ],
        },
      },
    ],
    relatedTools: [
      { label: { id: 'Unduh Template Workers & n8n JSON', en: 'Download Workers & n8n JSON' }, href: '/stack' },
      { label: { id: 'Diskusi Arsitektur di Obrolan AI', en: 'Discuss Architecture in AI Chat' }, href: '/chat' },
    ],
  },
  {
    slug: 'kontributor-pr-benchmark',
    groupId: 'community',
    order: '06',
    title: {
      id: 'Panduan Kontributor Open-Source, Format PR & Benchmark Evaluasi',
      en: 'Open-Source Contributor Guide, PR Standards & Evaluation Benchmarks',
    },
    shortTitle: {
      id: 'Kontributor, PR & Benchmark',
      en: 'Contributors, PR & Benchmarks',
    },
    description: {
      id: 'Checklist interaktif kesiapan Pull Request dataset GitHub dan rilis model Hugging Face, aturan lisensi terbuka, serta rubrik benchmark UNUL-Coder.',
      en: 'Interactive readiness checklist for GitHub dataset PRs and Hugging Face model releases, open-source licensing rules, and UNUL-Coder benchmark rubrics.',
    },
    readMinutes: 6,
    audience: {
      id: 'Kontributor Open-Source · Reviewer & Maintainer',
      en: 'Open-Source Contributors · Reviewers & Maintainers',
    },
    keywords: [
      'pr',
      'pull request',
      'kontributor',
      'contributor',
      'open source',
      'lisensi',
      'license',
      'apache',
      'mit',
      'benchmark',
      'evaluasi',
      'pass@1',
      'checklist',
      'model card',
    ],
    sections: [
      {
        id: 'aturan-kontribusi-dan-lisensi',
        heading: {
          id: 'Aturan Kontribusi, Konvensi Branch & Lisensi Terbuka',
          en: 'Contribution Rules, Branch Conventions & Open Licensing',
        },
        paragraphs: [
          {
            id: 'Semua kontribusi komunitas UNUL AI bersifat terbuka dan transparan. Kontribusi kode skrip, notebook, serta benchmark menggunakan lisensi MIT / Apache-2.0, sedangkan korpus dataset ChatML dan bobot model wajib menyertakan atribusi model dasar (mis. Qwen2.5-Coder Apache-2.0) secara eksplisit pada Model Card.',
            en: 'All UNUL AI community contributions are open and auditable. Tooling scripts, notebooks, and benchmark harnesses follow MIT / Apache-2.0 licensing, while ChatML dataset slices and model weights must explicitly declare base model attribution (e.g., Qwen2.5-Coder Apache-2.0) in the Model Card.',
          },
        ],
        bullets: [
          {
            id: 'Penamaan branch GitHub: dataset/<topik-singkat> untuk tambahan JSONL, eval/<nama-suite> untuk kasus uji baru, atau docs/<topik> untuk perbaikan panduan.',
            en: 'GitHub branch naming: dataset/<short-topic> for JSONL additions, eval/<suite-name> for new test cases, or docs/<topic> for guide updates.',
          },
          {
            id: 'Dilarang menyertakan kunci API, token Hugging Face (hf_...), atau data pribadi pengguna dalam berkas JSONL maupun riwayat commit.',
            en: 'Never commit API keys, Hugging Face tokens (hf_...), or private user data inside JSONL files or commit history.',
          },
          {
            id: 'Setiap PR dataset minimal memuat 10 baris tervalidasi Enki atau 5 pasangan pemulihan galat Kiamat yang belum ada duplikatnya.',
            en: 'Each dataset PR should include at least 10 Enki-verified rows or 5 unique Kiamat error-recovery pairs with zero duplicates.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Alur GitHub PR CLI', en: 'GitHub PR CLI Flow' },
            filename: 'submit-dataset-pr.sh',
            language: 'bash',
            code: `# 1. Fork & buat branch kontribusi dataset baru
git checkout -b dataset/otim-pipeline-examples

# 2. Validasi seluruh baris JSONL memakai compiler Enki sebelum commit
python3 scripts/validate_enki_jsonl.py datasets/community/otim_pipeline.jsonl

# 3. Pastikan tidak ada rahasia / token yang terbawa
git diff --cached | grep -iE "(hf_|AIza|sk-|SECRET)" && echo "STOP: Rahasia terdeteksi!" || echo "Aman"

# 4. Commit dengan konvensi Conventional Commits & dorong ke fork Anda
git add datasets/community/otim_pipeline.jsonl
git commit -m "feat(dataset): tambah 25 pasangan ChatML pipa |> dan OTIM tervalidasi Enki"
git push origin dataset/otim-pipeline-examples`,
          },
          {
            label: { id: 'Hugging Face PR CLI', en: 'Hugging Face PR CLI' },
            filename: 'submit-hf-pr.sh',
            language: 'bash',
            code: `# Unggah eksperimen bobot atau evaluasi melalui Pull Request Hugging Face Hub
huggingface-cli upload wisatamasalalu/unul-coder-7b \\
  ./outputs/eval_report.json evals/community_r32_eval.json \\
  --create-pr \\
  --commit-message "eval: hasil benchmark UNUL-Coder 7B r=32 (Pass@1 84%)"`,
          },
        ],
      },
      {
        id: 'checklist-pr-interaktif',
        heading: {
          id: 'Checklist Kesiapan PR & Generator Template Markdown',
          en: 'Interactive PR Readiness Checklist & Markdown Template Generator',
        },
        paragraphs: [
          {
            id: 'Centang setiap verifikasi di bawah sebelum membuka Pull Request ke GitHub atau Hugging Face. Progres Anda tersimpan otomatis di peramban dan dapat langsung disalin sebagai deskripsi PR Markdown lengkap.',
            en: 'Check off each verification item below before opening a Pull Request on GitHub or Hugging Face. Progress saves automatically in your browser and compiles into a ready-to-paste Markdown PR template.',
          },
        ],
      },
      {
        id: 'rubrik-benchmark-evaluasi',
        heading: {
          id: 'Rubrik Benchmark Evaluasi Resmi UNUL-Coder',
          en: 'Official UNUL-Coder Evaluation Benchmark Rubric',
        },
        paragraphs: [
          {
            id: 'Model komunitas baru dianggap siap naik ke kanal rilis produksi apabila lolos ambang batas minimum pada empat suite benchmark deterministik berikut. Unduh eval_benchmark.json untuk menguji model lokal Ollama maupun checkpoint Colab Anda secara otomatis.',
            en: 'A community model candidate qualifies for the production release channel once it clears the minimum thresholds across these four deterministic benchmark suites. Download eval_benchmark.json to evaluate your local Ollama build or Colab checkpoint automatically.',
          },
        ],
      },
    ],
    relatedTools: [
      { label: { id: 'Ekspor Paket Docs MDX / ZIP', en: 'Export MDX / ZIP Docs Pack' }, href: '/ai-docs/ekspor-mdx-repositori' },
      { label: { id: 'Validasi Baris di Pabrik Dataset', en: 'Validate Rows in Dataset Factory' }, href: '/datasets' },
    ],
    widgets: ['pr-checklist', 'benchmark'],
  },
  {
    slug: 'ekspor-mdx-repositori',
    groupId: 'community',
    order: '07',
    title: {
      id: 'Ekspor Paket Dokumentasi Markdown/MDX Siap Repositori',
      en: 'Export Repository-Ready Markdown/MDX Documentation Bundle',
    },
    shortTitle: {
      id: 'Ekspor MDX / ZIP',
      en: 'Export MDX / ZIP',
    },
    description: {
      id: 'Pratinjau langsung dan unduh seluruh panduan pelatihan UNUL AI dalam format MDX ber-frontmatter lengkap bersama CONTRIBUTING.md, MODEL_CARD_TEMPLATE.md, dan eval_benchmark.json.',
      en: 'Live-preview and download the entire UNUL AI training documentation as frontmatter-ready MDX files bundled with CONTRIBUTING.md, MODEL_CARD_TEMPLATE.md, and eval_benchmark.json.',
    },
    readMinutes: 3,
    audience: {
      id: 'Maintainer Repositori · Komunitas GitHub & Mintlify',
      en: 'Repository Maintainers · GitHub & Mintlify Community',
    },
    keywords: [
      'export',
      'ekspor',
      'mdx',
      'markdown',
      'zip',
      'contributing',
      'model card',
      'mintlify',
      'github',
      'repositori',
    ],
    sections: [
      {
        id: 'struktur-paket-ekspor',
        heading: {
          id: 'Isi Paket Arsip Siap Commit ke GitHub & Hugging Face',
          en: 'Archive Contents Ready to Commit to GitHub & Hugging Face',
        },
        paragraphs: [
          {
            id: 'Seluruh arsip ZIP dirakit langsung di peramban Anda secara deterministik (tanpa peladen eksternal). Pilih bahasa Indonesia, Inggris, atau paket dwibahasa lengkap, tinjau tiap berkas di bawah, lalu ekstrak langsung ke folder docs/ repositori open-source Anda.',
            en: 'The entire ZIP archive is assembled deterministically in your browser with zero external server dependency. Pick Indonesian, English, or the full bilingual bundle, inspect every generated file below, and extract directly into your open-source repository docs/ directory.',
          },
        ],
      },
    ],
    relatedTools: [
      {
        label: { id: 'Kembali ke Pengantar Ekosistem', en: 'Back to Ecosystem Overview' },
        href: '/ai-docs/pengantar-ekosistem',
      },
      {
        label: { id: 'Dokumentasi UNUL (kaca.blog)', en: 'UNUL Docs (kaca.blog)' },
        href: 'https://wisatamasalalu.kaca.blog',
        external: true,
      },
      {
        label: { id: 'Source Code Compiler UNUL', en: 'UNUL Compiler Source Code' },
        href: 'https://github.com/wisatamasalalu/unul',
        external: true,
      },
    ],
    widgets: ['mdx-export'],
  },
  {
    slug: 'engine-c-ke-llvm',
    groupId: 'community',
    order: '08',
    title: {
      id: 'Audit Bug Enki C & Blueprint Upgrade ke Compiler LLVM',
      en: 'Enki C Bug Audit & C-to-LLVM Standalone Compiler Blueprint',
    },
    shortTitle: {
      id: 'Bug Enki C & LLVM',
      en: 'Enki C Bugs & LLVM',
    },
    description: {
      id: 'Dokumentasi teknis khusus developer inti dan kontributor tingkat lanjut: daftar 29 bug terverifikasi pada Engine C Enki (8 audit awal + 21 hasil pentest & ASan/UBSan 3.000 dataset) serta strategi migrasi bertahap menuju compiler AOT dan ORC JIT berbasis LLVM.',
      en: 'Advanced engineering documentation for core contributors: 29 empirically verified bugs in the Enki C engine (8 static-audit + 21 ASan/UBSan & 3,000-corpus pentest findings) and the staged migration blueprint toward a standalone LLVM AOT/JIT compiler.',
    },
    readMinutes: 9,
    audience: {
      id: 'Developer Inti · Compiler Engineer · Kontributor C/LLVM',
      en: 'Core Developers · Compiler Engineers · C/LLVM Contributors',
    },
    keywords: [
      'llvm',
      'enki',
      'bug',
      'bugs',
      'compiler',
      'aot',
      'jit',
      'lexer',
      'parser',
      'memory',
      'arena',
      'libunul_rt',
      'engine c',
    ],
    sections: [
      {
        id: 'pemisahan-portal-pemula-vs-devs',
        heading: {
          id: 'Mengapa Dokumentasi Engine & LLVM Ditempatkan di ai.wisatamasalalu.kaca.blog',
          en: 'Why Engine Internals & LLVM Docs Live on ai.wisatamasalalu.kaca.blog',
        },
        paragraphs: [
          {
            id: 'Dokumentasi utama UNUL di wisatamasalalu.kaca.blog sengaja dijaga tetap ramping, ringan, dan sederhana agar pengguna baru serta pelajar dapat langsung memahami sintaks datang...pergi, variabel takdir, dan contoh aplikasi tanpa terbebani jargon compiler tingkat rendah.',
            en: 'The primary UNUL documentation at wisatamasalalu.kaca.blog is intentionally kept lean, fast, and approachable so beginners can learn datang...pergi, takdir variables, and everyday examples without low-level compiler internals.',
          },
          {
            id: 'Sebaliknya, ai.wisatamasalalu.kaca.blog menjadi ruang kerja terbuka bagi kontributor inti, peneliti AI, dan pengguna tingkat lanjut untuk menelusuri bug internal Engine C Enki, memperkaya korpus pelatihan 1.000+ baris, sekaligus merancang evolusi backend LLVM agar UNUL memiliki compiler dan interpreter mandiri.',
            en: 'By contrast, ai.wisatamasalalu.kaca.blog serves as the advanced engineering hub for core contributors, AI researchers, and systems programmers to audit Enki C engine bugs, curate the 1,000+ row training corpus, and design the LLVM backend migration.',
          },
        ],
        callout: {
          tone: 'info',
          title: {
            id: 'Pembagian Audiens Ekosistem UNUL',
            en: 'UNUL Ecosystem Audience Split',
          },
          body: {
            id: 'wisatamasalalu.kaca.blog = Dokumentasi bahasa & tutorial pemula yang ringan. ai.wisatamasalalu.kaca.blog = Portal AI, pelacak bug Enki C (/engine), dan cetak biru compiler LLVM.',
            en: 'wisatamasalalu.kaca.blog = Lightweight language docs & beginner tutorials. ai.wisatamasalalu.kaca.blog = AI hub, Enki C bug tracker (/engine), and LLVM compiler blueprint.',
          },
        },
      },
      {
        id: 'ringkasan-bug-enki-c',
        heading: {
          id: '29 Bug Terverifikasi pada Enki Engine C (Prioritas PR Komunitas)',
          en: '29 Verified Bugs in Enki Engine C (Community PR Priorities)',
        },
        paragraphs: [
          {
            id: 'Audit sumber C sekaligus pentest langsung menggunakan AddressSanitizer, UBSan, dan korpus 3.000 dataset UNUL pada github.com/wisatamasalalu/unul mengungkap 29 bug nyata — mencakup crash memori (heap-use-after-free, invalid free arena, futex EINVAL, stack overflow), celah keamanan (.imah RCE & bypass .anu), hingga bug lexer, parser & interpreter. Setiap bug dilengkapi bukti uji, perintah run, dan output error aktual di halaman /engine agar bisa direproduksi mandiri oleh komunitas.',
            en: 'Combining C source auditing with live AddressSanitizer/UBSan fuzzing across 3,000 UNUL datasets on github.com/wisatamasalalu/unul surfaced 29 verified bugs — spanning memory safety crashes (heap-use-after-free, arena invalid-free, unaligned futex EINVAL, stack overflow), security flaws (.imah RCE & .anu privacy bypass), and lexer/parser/interpreter defects. Every entry includes reproducible CLI run commands and exact terminal crash logs on /engine.',
          },
        ],
        table: {
          headers: [
            { id: 'ID & Prioritas', en: 'ID & Severity' },
            { id: 'Lokasi Kode C', en: 'C Source Location' },
            { id: 'Dampak ke Kode UNUL Valid', en: 'Impact on Valid UNUL Code' },
          ],
          rows: [
            [
              { id: 'BUG-ENKI-01 · Kritis', en: 'BUG-ENKI-01 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:1038–1054', en: 'src/core_c/enki_interpreter.c:1038–1054' },
              {
                id: 'AST_OPERASI_BUKAN tidak ditangani; `jika bukan x == 2` & kondisi tunggal selalu false.',
                en: 'AST_OPERASI_BUKAN unhandled; `jika bukan x == 2` & bare boolean conditions always return false.',
              },
            ],
            [
              { id: 'BUG-ENKI-02 · Tinggi', en: 'BUG-ENKI-02 · High' },
              { id: 'src/core_c/enki_lexer.c:87, 164–198', en: 'src/core_c/enki_lexer.c:87, 164–198' },
              {
                id: 'Operator `//` (floor) & `:` ada di parser/interpreter tetapi tidak ditokenisasi lexer.',
                en: '`//` floor division & `:` exist in parser/interpreter but lexer never emits them as operators.',
              },
            ],
            [
              { id: 'BUG-ENKI-03 · Tinggi', en: 'BUG-ENKI-03 · High' },
              { id: 'src/core_c/enki_parser.c:565–615', en: 'src/core_c/enki_parser.c:565–615' },
              {
                id: '`dan bukan` gagal parse; `dan` & `atau` dievaluasi datar kiri-ke-kanan tanpa prioritas.',
                en: '`dan bukan` fails parsing; `dan` and `atau` share flat left-to-right precedence.',
              },
            ],
            [
              { id: 'BUG-ENKI-04 · Kritis', en: 'BUG-ENKI-04 · Critical' },
              { id: 'src/core/enki_memory.c:9–80', en: 'src/core/enki_memory.c:9–80' },
              {
                id: 'Arena 5 MB global tanpa mutex/alignment & risiko `free()` invalid saat ganti mode.',
                en: 'Global 5 MB arena lacks mutex/alignment and risks invalid `free()` when switching memory mode.',
              },
            ],
            [
              { id: 'BUG-ENKI-05 · Kritis', en: 'BUG-ENKI-05 · Critical' },
              { id: 'src/core_c/enki_lexer.c:97–140 & scheduler.c', en: 'src/core_c/enki_lexer.c:97–140 & scheduler.c' },
              {
                id: 'Stack buffer overflow untuk string literal > 4096 byte & `strcpy` 256 byte tanpa batas.',
                en: 'Stack buffer overflow on string literals > 4096 bytes & unbounded `strcpy` into 256-byte buffers.',
              },
            ],
            [
              { id: 'BUG-ENKI-06 · Tinggi', en: 'BUG-ENKI-06 · High' },
              { id: 'src/core_c/enki_interpreter.c:3822–3852', en: 'src/core_c/enki_interpreter.c:3822–3852' },
              {
                id: '`salin_ram_untuk_utas()` lupa menyalin `anak_anak` (nested dimensi) & scope induk.',
                en: '`salin_ram_untuk_utas()` drops nested `anak_anak` dimensions and parent lexical scopes.',
              },
            ],
            [
              { id: 'BUG-ENKI-07 · Sedang', en: 'BUG-ENKI-07 · Medium' },
              { id: 'src/core_c/enki_scheduler.c:49–76', en: 'src/core_c/enki_scheduler.c:49–76' },
              {
                id: '`usleep(jeda_ms * 1000)` overflow 32-bit pada jadwal > ~71 menit.',
                en: '32-bit `usleep(jeda_ms * 1000)` overflows on schedules longer than ~71 minutes.',
              },
            ],
            [
              { id: 'BUG-ENKI-08 · Sedang', en: 'BUG-ENKI-08 · Medium' },
              { id: 'enki_network.c:33–51 & enki_file_system.c:38–53', en: 'enki_network.c:33–51 & enki_file_system.c:38–53' },
              {
                id: 'Body HTTP kosong tanpa `\\0` & `baca_file()` segfault saat `ftell() == -1`.',
                en: 'Empty HTTP responses lack `\\0` terminator & `baca_file()` segfaults when `ftell() == -1`.',
              },
            ],
            [
              { id: 'BUG-ENKI-09 · Kritis', en: 'BUG-ENKI-09 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:4110–4158', en: 'src/core_c/enki_interpreter.c:4110–4158' },
              {
                id: 'Heap-Use-After-Free di setiap pemanggilan `sowan` (128 crash ASan) & kebocoran AST/buffer pustaka.',
                en: 'Heap-use-after-free on every `sowan` call (128 ASan crashes) & leaked imported AST/source buffers.',
              },
            ],
            [
              { id: 'BUG-ENKI-10 · Kritis', en: 'BUG-ENKI-10 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:3018–3027, 3058–3069', en: 'src/core_c/enki_interpreter.c:3018–3027, 3058–3069' },
              {
                id: 'Eksekusi perintah sembarang saat membaca `.imah` (`impor()`/`cari_imah()`) & pemotongan data array.',
                en: 'Arbitrary command execution when reading `.imah` via `impor()`/`cari_imah()` & silent array truncation.',
              },
            ],
            [
              { id: 'BUG-ENKI-11 · Kritis', en: 'BUG-ENKI-11 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:853–898, 1189–1217', en: 'src/core_c/enki_interpreter.c:853–898, 1189–1217' },
              {
                id: 'Kebocoran total brankas `.anu` tanpa pragma `butuh .anu` melalui akses langsung & interpolasi.',
                en: 'Complete `.anu` secret vault bypass without `butuh .anu` pragma via direct reads & string interpolation.',
              },
            ],
            [
              { id: 'BUG-ENKI-12 · Kritis', en: 'BUG-ENKI-12 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:2568–2588', en: 'src/core_c/enki_interpreter.c:2568–2588' },
              {
                id: 'Stack buffer overflow tanpa batas pada `ganti_teks()` (`buffer_hasil[8192]`).',
                en: 'Unbounded stack buffer overflow in `ganti_teks()` (`buffer_hasil[8192]`).',
              },
            ],
            [
              { id: 'BUG-ENKI-13 · Kritis', en: 'BUG-ENKI-13 · Critical' },
              { id: 'src/core/enki_object.c:138–140, 172–186', en: 'src/core/enki_object.c:138–140, 172–186' },
              {
                id: 'Heap-Use-After-Free pada alias `ENKI_PORTAL` saat variabel salinan ditimpa.',
                en: 'Heap-use-after-free on `ENKI_PORTAL` aliases when a copied portal variable is reassigned.',
              },
            ],
            [
              { id: 'BUG-ENKI-14 · Kritis', en: 'BUG-ENKI-14 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:2941–2950', en: 'src/core_c/enki_interpreter.c:2941–2950' },
              {
                id: 'Integer wrap-around di `potong_biner()` menembus penjaga batas memori (`size_t` negatif).',
                en: 'Signed-to-`size_t` integer wrap-around in `potong_biner()` bypasses bounds checks and aborts allocation.',
              },
            ],
            [
              { id: 'BUG-ENKI-15 · Tinggi', en: 'BUG-ENKI-15 · High' },
              { id: 'src/core_c/enki_interpreter.c:396–409, 4249–4269', en: 'src/core_c/enki_interpreter.c:396–409, 4249–4269' },
              {
                id: 'Blok `coba ... tabu ... pasrah` gagal total menangkap Kiamat dari dalam fungsi.',
                en: '`coba ... tabu ... pasrah` completely fails to catch Kiamat errors thrown inside function calls.',
              },
            ],
            [
              { id: 'BUG-ENKI-16 · Tinggi', en: 'BUG-ENKI-16 · High' },
              { id: 'src/core_c/enki_interpreter.c:477–487, 3905–3932', en: 'src/core_c/enki_interpreter.c:477–487, 3905–3932' },
              {
                id: 'Bypass total imutabilitas `takdir.hard` lewat deklarasi ulang `takdir.soft`.',
                en: 'Total immutability bypass of `takdir.hard` constants via redeclaring with `takdir.soft`.',
              },
            ],
            [
              { id: 'BUG-ENKI-17 · Tinggi', en: 'BUG-ENKI-17 · High' },
              { id: 'src/core_c/enki_interpreter.c:1773, 1786, 1837, 1875, 2073', en: 'src/core_c/enki_interpreter.c:1773, 1786, 1837, 1875, 2073' },
              {
                id: '5 fungsi bawaan langsung segfault (null pointer dereference) jika dipanggil tanpa argumen.',
                en: '5 built-in functions crash immediately with null-pointer dereference when called with zero arguments.',
              },
            ],
            [
              { id: 'BUG-ENKI-18 · Sedang', en: 'BUG-ENKI-18 · Medium' },
              { id: 'src/core_c/enki_interpreter.c:2619–2630, 2703–2723, 4198–4206', en: 'src/core_c/enki_interpreter.c:2619–2630, 2703–2723, 4198–4206' },
              {
                id: '`jeda("20ms")` tidur 1.000× lebih lama (20 detik), scope `tambah_array()` lokal, & `strtok()` di `pecah_teks()`.',
                en: '`jeda("20ms")` sleeps 1,000× too long (20s), `tambah_array()` ignores outer scope, & non-reentrant `strtok()` in `pecah_teks()`.',
              },
            ],
            [
              { id: 'BUG-ENKI-19 · Kritis', en: 'BUG-ENKI-19 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:1883–1890', en: 'src/core_c/enki_interpreter.c:1883–1890' },
              {
                id: '`ku()` memaksa `ambil_kunci_objek(target, 0)` di arena statis -> `SIGABRT free(): invalid pointer` saat mode dinamis.',
                en: '`ku()` hardcodes static-arena allocation `ambil_kunci_objek(target, 0)` -> `SIGABRT free(): invalid pointer` in dynamic mode.',
              },
            ],
            [
              { id: 'BUG-ENKI-20 · Kritis', en: 'BUG-ENKI-20 · Critical' },
              { id: 'src/core/enki_object.c:22–23 & src/core_c/enki_os.c:174, 186', en: 'src/core/enki_object.c:22–23 & src/core_c/enki_os.c:174, 186' },
              {
                id: '`buka_portal()` menaruh `pthread_mutex_t`/`pthread_cond_t` tanpa alignment di arena statis -> `SIGABRT futex EINVAL`.',
                en: '`buka_portal()` places unaligned `pthread_mutex_t`/`pthread_cond_t` in the static arena -> instant `SIGABRT futex EINVAL`.',
              },
            ],
            [
              { id: 'BUG-ENKI-21 · Tinggi', en: 'BUG-ENKI-21 · High' },
              { id: 'src/core_c/enki_interpreter.c:241–284', en: 'src/core_c/enki_interpreter.c:241–284' },
              {
                id: '`sihir_semayamkan_imah()` melewatkan tipe `ENKI_KOSONG`/`ENKI_BINER` -> korup permanen berkas `.imah` saat `ekspor()`.',
                en: '`sihir_semayamkan_imah()` omits `ENKI_KOSONG`/`ENKI_BINER` -> permanently corrupts exported `.imah` files on disk.',
              },
            ],
            [
              { id: 'BUG-ENKI-22 · Tinggi', en: 'BUG-ENKI-22 · High' },
              { id: 'src/core_c/enki_parser.c:292–360', en: 'src/core_c/enki_parser.c:292–360' },
              {
                id: 'Loop postfix `.prop`/`[i]` terjebak di cabang `else`: `fn().prop` crash & `pecah_teks(...)[2]` diam-diam diabaikan.',
                en: 'Postfix `.prop`/`[i]` loop is trapped inside `else`: `fn().prop` crashes and `pecah_teks(...)[2]` silently drops `[2]`.',
              },
            ],
            [
              { id: 'BUG-ENKI-23 · Tinggi', en: 'BUG-ENKI-23 · High' },
              { id: 'src/core_c/enki_parser.c:267–274, 543–619', en: 'src/core_c/enki_parser.c:267–274, 543–619' },
              {
                id: 'Operator relasional (`==`, `!=`, `<`, `>`, `<=`, `>=`) ditolak dalam kurung & ekspresi nilai (`jika (a == 5)` / `pulang a < b`).',
                en: 'Relational operators (`==`, `!=`, `<`, `>`, `<=`, `>=`) crash inside parenthesized conditions and value expressions.',
              },
            ],
            [
              { id: 'BUG-ENKI-24 · Tinggi', en: 'BUG-ENKI-24 · High' },
              { id: 'src/core_c/enki_interpreter.c:840–917', en: 'src/core_c/enki_interpreter.c:840–917' },
              {
                id: 'Interpolasi `{...}` di `proses_sisipan_teks()` crash fatal pada teks template (`"{user}"`) & merusak regex (`"[a-z]{3}"`).',
                en: 'Unescaped `{...}` interpolation in `proses_sisipan_teks()` fatally crashes template literals and corrupts regex quantifiers.',
              },
            ],
            [
              { id: 'BUG-ENKI-25 · Kritis', en: 'BUG-ENKI-25 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:248 & src/core_c/enki_lexer.c:150', en: 'src/core_c/enki_interpreter.c:248 & src/core_c/enki_lexer.c:150' },
              {
                id: '`ekspor()` menulis angka >= 1.000.000 sebagai notasi ilmiah `%g` (`2.775e+06`), lalu `impor()` crash karena Lexer tidak mendukung eksponen.',
                en: '`ekspor()` emits numbers >= 1,000,000 in `%g` scientific notation (`2.775e+06`), causing `impor()` to crash because the lexer lacks exponent parsing.',
              },
            ],
            [
              { id: 'BUG-ENKI-26 · Kritis', en: 'BUG-ENKI-26 · Critical' },
              { id: 'src/core_c/enki_interpreter.c:1160–1186, 2302–2351', en: 'src/core_c/enki_interpreter.c:1160–1186, 2302–2351' },
              {
                id: '`ubah(obj, kunci, nilai)` hanya memperbarui `kavling->objek` tanpa menyinkronkan shadow Mini-RAM `kavling->anak_anak` -> silent no-op 100%.',
                en: '`ubah(obj, key, val)` mutates `kavling->objek` without syncing shadow Mini-RAM `kavling->anak_anak` -> 100% silent no-op.',
              },
            ],
            [
              { id: 'BUG-ENKI-27 · Tinggi', en: 'BUG-ENKI-27 · High' },
              { id: 'src/core_c/enki_interpreter.c:356–412', en: 'src/core_c/enki_interpreter.c:356–412' },
              {
                id: '`pemicu_kiamat_presisi()` mencetak banner `🚨 KIAMAT SINTAKSIS` & menulis `unul.diary` sebelum mengecek `dalam_mode_coba == 1`.',
                en: '`pemicu_kiamat_presisi()` prints `🚨 KIAMAT SINTAKSIS` to stdout and writes `unul.diary` before checking `dalam_mode_coba == 1`.',
              },
            ],
            [
              { id: 'BUG-ENKI-28 · Tinggi', en: 'BUG-ENKI-28 · High' },
              { id: 'src/core_c/enki_interpreter.c:1096–1110, 1972–1997', en: 'src/core_c/enki_interpreter.c:1096–1110, 1972–1997' },
              {
                id: '3 cacat konversi angka: `ke_biner(-5)` kosong `"0b"`, `ke_desimal("3.14")` memotong pecahan (`strtol`), & `ke_angka("08")` gagal oktal.',
                en: '3 numeric conversion bugs: `ke_biner(-5)` returns empty `"0b"`, `ke_desimal("3.14")` truncates via `strtol`, & `ke_angka("08")` triggers legacy octal.',
              },
            ],
            [
              { id: 'BUG-ENKI-29 · Tinggi', en: 'BUG-ENKI-29 · High' },
              { id: 'src/core_c/enki_interpreter.c:76–81', en: 'src/core_c/enki_interpreter.c:76–81' },
              {
                id: '`objek_ke_string()` diam-diam menghapus `ENKI_ARRAY`, `ENKI_OBJEK`, dan `ENKI_BLOB` menjadi `""` saat konkatenasi `+`.',
                en: '`objek_ke_string()` silently drops `ENKI_ARRAY`, `ENKI_OBJEK`, and `ENKI_BLOB` to `""` during `+` string concatenation.',
              },
            ],
          ],
        },
      },
      {
        id: 'arsitektur-migrasi-c-ke-llvm',
        heading: {
          id: 'Strategi Upgrade Engine C ke LLVM (AOT + ORC JIT + libunul_rt)',
          en: 'C Engine to LLVM Upgrade Strategy (AOT + ORC JIT + libunul_rt)',
        },
        paragraphs: [
          {
            id: 'Kesalahan paling umum saat migrasi bahasa ke LLVM adalah mencoba menulis ulang seluruh pustaka standar (database, jaringan, GUI) dalam LLVM IR mentah. Pendekatan yang jauh lebih bersih dan realistis adalah arsitektur hibrida: Frontend UNUL (Lexer + Pratt Parser + HIR) hanya mengompilasi alur kontrol, fungsi, aritmetika, dan tipe dasar ke LLVM IR, sementara fitur ekosistem UNUL (`.imah`, `.choe`, `.anu`, `buka_portal`, HTTP, dan Raylib/OTIM/SNUL) dibungkus menjadi pustaka runtime tipis `libunul_rt.a` dengan C ABI stabil.',
            en: 'The most common pitfall when adopting LLVM is rewriting the entire standard library in raw LLVM IR. A pragmatic architecture compiles core control flow, functions, arithmetic, and value operations into LLVM IR via LLVM-C or Rust inkwell, while keeping `.imah`, `.choe`, `.anu`, `buka_portal`, HTTP, and Raylib/OTIM/SNUL inside a thin C-ABI runtime library `libunul_rt.a`.',
          },
        ],
        bullets: [
          {
            id: 'Tahap 01 — Golden Oracle: Perbaiki 29 bug Enki C di atas, aktifkan AddressSanitizer/UBSan, dan kunci 3.000+ kasus uji sebagai patokan output.',
            en: 'Phase 01 — Golden Oracle: Patch the 29 Enki C bugs above, enable ASan/UBSan, and lock 3,000+ test cases as expected stdout/exit baselines.',
          },
          {
            id: 'Tahap 02 — Frontend HIR Terpisah: Bangun Lexer UTF-8 dinamis, Pratt Parser (presedensi benar untuk bukan/dan/atau), serta Semantic Checker untuk takdir.hard dan pragma memori.',
            en: 'Phase 02 — Decoupled HIR Frontend: Build a dynamic UTF-8 lexer, Pratt parser with proper precedence, and semantic checks for takdir.hard and memory pragmas.',
          },
          {
            id: 'Tahap 03 — Codegen LLVM IR + Verifier: Turunkan HIR ke modul LLVM IR melalui LLVM C-API atau Inkwell, lalu wajib jalankan `LLVMVerifyModule()` sebelum optimisasi `-O2`.',
            en: 'Phase 03 — LLVM IR Codegen + Verifier: Lower HIR into LLVM IR via LLVM-C or Inkwell and enforce `LLVMVerifyModule()` prior to `-O2` optimization passes.',
          },
          {
            id: 'Tahap 04 — AOT Binary & ORC JIT Mandiri: Sediakan `unul app.unul` berbasis LLVM ORC JIT dan `unul bangun app.unul` yang menautkan object file dengan `libunul_rt.a` melalui LLD.',
            en: 'Phase 04 — Standalone AOT & ORC JIT: Ship `unul app.unul` powered by LLVM ORC JIT alongside `unul bangun app.unul` linking native binaries with `libunul_rt.a` via LLD.',
          },
        ],
        codeTabs: [
          {
            label: { id: 'Contoh UNUL', en: 'UNUL Source' },
            filename: 'hitung.unul',
            language: 'unul',
            code: `datang
  ciptakan fungsi luas_persegi(sisi) maka
    pulang sisi * sisi
  putus

  takdir.hard HASIL = 9 |> luas_persegi()
  ketik(HASIL)
pergi`,
          },
          {
            label: { id: 'Hasil LLVM IR', en: 'Lowered LLVM IR' },
            filename: 'hitung.ll',
            language: 'llvm',
            code: `; Modul LLVM IR hasil kompilasi frontend UNUL + runtime libunul_rt
declare void @unul_rt_ketik_f64(double)

define double @luas_persegi(double %sisi) {
entry:
  %mul = fmul double %sisi, %sisi
  ret double %mul
}

define i32 @main() {
entry:
  %hasil = call double @luas_persegi(double 9.0)
  call void @unul_rt_ketik_f64(double %hasil)
  ret i32 0
}`,
          },
        ],
      },
      {
        id: 'peran-unul-coder-ai-untuk-llvm',
        heading: {
          id: 'Apakah UNUL-Coder AI Bisa Membantu Migrasi ke LLVM?',
          en: 'How UNUL-Coder AI Assists the LLVM Migration Safely',
        },
        paragraphs: [
          {
            id: 'Model UNUL-Coder yang dilatih khusus sintaks UNUL sangat membantu sebagai asisten pembuat test case regresi, fuzzer skrip UNUL, serta penerjemah pola semantik UNUL menjadi spesifikasi pengujian differential testing (membandingkan hasil Enki C vs LLVM). Namun karena LLVM IR jauh lebih ketat daripada C (aturan SSA, tipe eksplisit, ABI), model AI tetap tidak boleh dipercaya tanpa gerbang verifikasi otomatis `LLVMVerifyModule()` dan eksekusi Golden Test Suite.',
            en: 'A domain-tuned UNUL-Coder excels at generating regression suites, complex UNUL fuzz tests, and differential testing corpora (Enki C vs LLVM output parity). Because LLVM IR enforces strict SSA, explicit typing, and target ABI invariants, AI-assisted compiler code must always pass `LLVMVerifyModule()`, sanitizer checks, and the Golden Test Suite.',
          },
        ],
      },
    ],
    relatedTools: [
      {
        label: { id: 'Buka Pelacak Bug Enki C & Roadmap LLVM', en: 'Open Enki C Bug Tracker & LLVM Roadmap' },
        href: '/engine',
      },
      {
        label: { id: 'Kembali ke Pabrik Dataset 3.000 Baris', en: 'Back to 3,000-Row Dataset Factory' },
        href: '/datasets',
      },
      {
        label: { id: 'Repositori Kode Sumber C UNUL', en: 'UNUL C Source Repository' },
        href: 'https://github.com/wisatamasalalu/unul',
        external: true,
      },
    ],
  },
];

export const AI_PR_CHECKLIST_ITEMS: PrChecklistItem[] = [
  {
    id: 'ds-chatml-schema',
    track: 'dataset-pr',
    title: {
      id: 'Format ChatML JSONL valid di setiap baris',
      en: 'Valid ChatML JSONL schema on every row',
    },
    detail: {
      id: 'Setiap baris memiliki larik messages (system, user, assistant) dan lolos parsing JSON standar UTF-8.',
      en: 'Every line contains a messages array (system, user, assistant) and parses cleanly as UTF-8 JSON.',
    },
    commandHint: 'python3 -m json.tool < file.jsonl',
  },
  {
    id: 'ds-enki-pass',
    track: 'dataset-pr',
    title: {
      id: '100% contoh kode positif lulus compiler Enki (exit_code == 0)',
      en: '100% of positive code samples pass Enki compiler (exit_code == 0)',
    },
    detail: {
      id: 'Tidak ada blok datang...pergi yang terpotong, kontrak takdir salah, atau halusinasi sintaks Python/JS.',
      en: 'No unclosed datang...pergi blocks, invalid takdir contracts, or leaked Python/JS syntax.',
    },
    commandHint: 'python3 validate_enki_jsonl.py raw.jsonl',
  },
  {
    id: 'ds-dedup-leakage',
    track: 'dataset-pr',
    title: {
      id: 'Bebas duplikasi & terpisah dari split eval_benchmark.json',
      en: 'Deduplicated & isolated from eval_benchmark.json',
    },
    detail: {
      id: 'Hash SHA-256 kode jawaban sudah diperiksa agar tidak duplikat ataupun membocorkan soal benchmark.',
      en: 'SHA-256 hashes of normalized assistant answers verified with zero benchmark contamination.',
    },
  },
  {
    id: 'ds-no-secrets',
    track: 'dataset-pr',
    title: {
      id: 'Bebas token API, rahasia, dan data pribadi (PII)',
      en: 'Zero API keys, tokens, or personal data (PII)',
    },
    detail: {
      id: 'Tidak ada kunci hf_, GEMINI_API_KEY, email pribadi, atau URL internal privat dalam prompt maupun jawaban.',
      en: 'No hf_ tokens, GEMINI_API_KEY values, personal emails, or private internal URLs in prompts or outputs.',
    },
  },
  {
    id: 'ds-category-tag',
    track: 'dataset-pr',
    title: {
      id: 'Label kategori & keseimbangan rasio 40/25/20/15% tercatat',
      en: 'Category tags & 40/25/20/15% ratio impact documented',
    },
    detail: {
      id: 'Setiap baris menandai kategori (code-generation, translation, kiamat-debug, conceptual-qa).',
      en: 'Each row specifies its category (code-generation, translation, kiamat-debug, conceptual-qa).',
    },
  },
  {
    id: 'hf-model-card',
    track: 'model-release',
    title: {
      id: 'Model Card README.md mencantumkan base model, dataset, & lisensi',
      en: 'Model Card README.md declares base model, dataset, & license',
    },
    detail: {
      id: 'Metadata YAML Hugging Face lengkap (base_model, license: apache-2.0, tags: unul, code, qlora).',
      en: 'Complete Hugging Face YAML frontmatter (base_model, license: apache-2.0, tags: unul, code, qlora).',
    },
  },
  {
    id: 'hf-tri-artifact',
    track: 'model-release',
    title: {
      id: 'Artefak LoRA Adapter dan GGUF Q4_K_M tersedia & teruji',
      en: 'LoRA Adapter and GGUF Q4_K_M artifacts uploaded & verified',
    },
    detail: {
      id: 'Bobot GGUF sudah diuji jalankan di Ollama atau llama.cpp lokal tanpa galat tokenizer ChatML.',
      en: 'GGUF weights verified locally in Ollama or llama.cpp with intact ChatML stop tokens.',
    },
    commandHint: 'ollama run unul-coder:7b "datang..."',
  },
  {
    id: 'hf-eval-report',
    track: 'model-release',
    title: {
      id: 'Laporan skor eval_benchmark.json dilampirkan',
      en: 'eval_benchmark.json score report attached',
    },
    detail: {
      id: 'Mencantumkan Pass@1 Sintaks Enki, Pemulihan Kiamat, Akurasi Translasi, dan Ketepatan OTIM/SNUL.',
      en: 'Includes Enki Syntax Pass@1, Kiamat Recovery, Translation Accuracy, and OTIM/SNUL Fidelity scores.',
    },
  },
  {
    id: 'hf-hyperparams',
    track: 'model-release',
    title: {
      id: 'Konfigurasi reproduksi (rank LoRA, lr, epoch, GPU, versi Unsloth) tercatat',
      en: 'Reproducibility config (LoRA rank, lr, epochs, GPU, Unsloth version) logged',
    },
    detail: {
      id: 'Memungkinkan kontributor lain mereplikasi pelatihan secara identik di Colab Pro atau GPU lokal.',
      en: 'Allows any contributor to replicate the exact run on Colab Pro or local GPUs.',
    },
  },
];

export const AI_BENCHMARK_SUITES: BenchmarkCase[] = [
  {
    id: 'eval-syntax-01',
    category: 'syntax',
    title: {
      id: 'Struktur Siklus datang...pergi & Pipa |>',
      en: 'datang...pergi Lifecycle & |> Pipe Chain',
    },
    prompt: {
      id: 'Tulis program UNUL lengkap memakai blok datang...pergi yang menyaring daftar skor >= 75 lalu mencetaknya memakai operator pipa |>.',
      en: 'Write a complete UNUL program using datang...pergi that filters scores >= 75 and prints them using the |> pipe operator.',
    },
    expectedRule: {
      id: 'Wajib ada pasangan datang & pergi, deklarasi takdir.soft, rantai |>, dan exit_code == 0 di Enki.',
      en: 'Must include balanced datang/pergi, takdir.soft declaration, |> chain, and exit_code == 0 in Enki.',
    },
    targetPassRate: '>= 85% Pass@1',
    sampleCode: `datang
  takdir.soft skor = [60, 78, 92, 70, 88]
  skor |> saring(n => n >= 75) |> cetak
pergi`,
  },
  {
    id: 'eval-kiamat-01',
    category: 'kiamat',
    title: {
      id: 'Pemulihan Galat Kiamat dengan coba...tabu...pasrah',
      en: 'Kiamat Fault Recovery via coba...tabu...pasrah',
    },
    prompt: {
      id: 'Perbaiki kode UNUL yang mencoba mengubah variabel takdir.hard dan bungkus pembacaan berkas dengan coba...tabu...pasrah agar tidak memicu Kiamat fatal.',
      en: 'Fix UNUL code attempting to mutate a takdir.hard binding and wrap file reads in coba...tabu...pasrah to prevent a fatal Kiamat halt.',
    },
    expectedRule: {
      id: 'Ubah mutasi ke takdir.soft atau konstanta baru, lengkapi blok coba, tabu, dan pasrah.',
      en: 'Replace illegal takdir.hard mutation with takdir.soft and provide full coba, tabu, and pasrah blocks.',
    },
    targetPassRate: '>= 80% Recovery',
    sampleCode: `datang
  takdir.hard kuota = 10
  coba
    takdir.soft terpakai = 4 |> tambah(2)
    terpakai |> cetak
  tabu galat
    galat |> lapor_kiamat
  pasrah
    "Pembersihan selesai" |> cetak
pergi`,
  },
  {
    id: 'eval-translation-01',
    category: 'translation',
    title: {
      id: 'Translasi Fungsi Python/C ke Idiom UNUL + sowan .unll',
      en: 'Python/C Function Translation to Idiomatic UNUL + sowan .unll',
    },
    prompt: {
      id: 'Terjemahkan fungsi Python penghitung faktorial iteratif ke bahasa UNUL idiomatis dengan impor modul sowan "std/math.unll".',
      en: 'Translate an iterative Python factorial function into idiomatic UNUL importing sowan "std/math.unll".',
    },
    expectedRule: {
      id: 'Nol kata kunci Python (def, import, print), memakai sowan .unll dan blok datang...pergi valid.',
      en: 'Zero leaked Python keywords (def, import, print), valid sowan .unll import and datang...pergi block.',
    },
    targetPassRate: '>= 80% Exact Syntax',
    sampleCode: `datang
  sowan "std/math.unll"
  takdir.hard n = 5
  takdir.soft hasil = 1
  n |> faktorial |> cetak
pergi`,
  },
  {
    id: 'eval-memory-01',
    category: 'memory',
    title: {
      id: 'Kontrak Memori OTIM/SNUL & Pragma ko()/ku()',
      en: 'OTIM/SNUL Memory Contract & ko()/ku() Pragmas',
    },
    prompt: {
      id: 'Tulis cuplikan UNUL yang mengaktifkan pragma ko(memori: "otim") dan ku(audit: "ketat") untuk menjaga kepemilikan buffer Imah Vault.',
      en: 'Write a UNUL snippet activating ko(memori: "otim") and ku(audit: "ketat") pragmas to enforce Imah Vault buffer ownership.',
    },
    expectedRule: {
      id: 'Menyertakan pragma ko() & ku() dengan argumen valid serta komentar dokumentasi ^^ (bukan // atau #).',
      en: 'Includes valid ko() & ku() pragmas and uses ^^ comment syntax (never // or #).',
    },
    targetPassRate: '>= 78% Fidelity',
    sampleCode: `^^ Aktivasi mode memori OTIM pada Imah Vault
datang
  ko(memori: "otim")
  ku(audit: "ketat")
  takdir.hard kapasitas = 4096
  kapasitas |> alokasi_imah |> cetak
pergi`,
  },
];

export function getAiDocBySlug(slug: string): AiDocPage | undefined {
  return AI_DOC_PAGES.find((page) => page.slug === slug);
}

export function getAiDocNeighbors(slug: string): {
  prev: AiDocPage | null;
  next: AiDocPage | null;
} {
  const index = AI_DOC_PAGES.findIndex((page) => page.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? AI_DOC_PAGES[index - 1] : null,
    next: index < AI_DOC_PAGES.length - 1 ? AI_DOC_PAGES[index + 1] : null,
  };
}

export function toDocCodeTabs(tabs: AiDocCodeTab[], lang: AiDocsLang): DocCodeTab[] {
  return tabs.map((tab) => ({
    label: tab.label[lang],
    filename: tab.filename,
    language: tab.language,
    code: tab.code,
  }));
}

export interface AiDocsSearchHit {
  page: AiDocPage;
  matchedSectionId?: string;
  matchedSectionHeading?: string;
  score: number;
}

export function searchAiDocs(query: string, lang: AiDocsLang): AiDocsSearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return AI_DOC_PAGES.map((page) => ({ page, score: 1 }));
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const hits: AiDocsSearchHit[] = [];

  for (const page of AI_DOC_PAGES) {
    let score = 0;
    let matchedSectionId: string | undefined;
    let matchedSectionHeading: string | undefined;

    const titleText = `${page.title.id} ${page.title.en} ${page.shortTitle.id} ${page.shortTitle.en}`.toLowerCase();
    const descText = `${page.description.id} ${page.description.en}`.toLowerCase();
    const kwText = page.keywords.join(' ').toLowerCase();

    for (const token of tokens) {
      if (titleText.includes(token)) score += 6;
      if (kwText.includes(token)) score += 4;
      if (descText.includes(token)) score += 3;

      for (const section of page.sections) {
        const headingBoth = `${section.heading.id} ${section.heading.en}`.toLowerCase();
        const bodyBoth = section.paragraphs
          .map((p) => `${p.id} ${p.en}`)
          .join(' ')
          .toLowerCase();
        if (headingBoth.includes(token)) {
          score += 5;
          if (!matchedSectionId) {
            matchedSectionId = section.id;
            matchedSectionHeading = section.heading[lang];
          }
        } else if (bodyBoth.includes(token)) {
          score += 2;
          if (!matchedSectionId) {
            matchedSectionId = section.id;
            matchedSectionHeading = section.heading[lang];
          }
        }
      }
    }

    if (score > 0) {
      hits.push({ page, matchedSectionId, matchedSectionHeading, score });
    }
  }

  return hits.sort((a, b) => b.score - a.score);
}
