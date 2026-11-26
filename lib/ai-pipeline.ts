import { runUnulSnippet, type UnulRunResult } from './unul-engine';
import { buildZipArchive, type ZipInputFile } from './zip-builder';
import {
  EXPANDED_SEED_DATASET_ENTRIES,
  UNUL_GROUND_TRUTH_SYSTEM_PROMPT,
} from './unul-dataset-library';

export type DatasetCategory = 'code_gen' | 'translation' | 'debugging' | 'qa';

export type ValidationStatus = 'verified' | 'kiamat_caught' | 'conceptual';

export interface DatasetEntry {
  id: string;
  category: DatasetCategory;
  title: string;
  userPrompt: string;
  assistantResponse: string;
  unulCode?: string;
  sourceOrigin: 'seed' | 'synthetic_gemini' | 'manual';
  sourceRef?: string;
  status: ValidationStatus;
  compilerSummary: string;
  createdAt: string;
}

export interface CategoryMeta {
  id: DatasetCategory;
  label: string;
  targetPercent: number;
  description: string;
}

export const DATASET_CATEGORIES: CategoryMeta[] = [
  {
    id: 'code_gen',
    label: 'Generasi Kode',
    targetPercent: 40,
    description: 'Membuat fungsi atau program UNUL utuh dari deskripsi masalah.',
  },
  {
    id: 'translation',
    label: 'Translasi C/Python',
    targetPercent: 25,
    description: 'Menerjemahkan pola algoritma C atau Python ke dialek UNUL-lang.',
  },
  {
    id: 'debugging',
    label: 'Perbaikan Kiamat',
    targetPercent: 20,
    description: 'Memperbaiki kode error berdasarkan pesan KIAMAT SINTAKSIS & Hukum Tabu.',
  },
  {
    id: 'qa',
    label: 'Konsep & Arsitektur',
    targetPercent: 15,
    description: 'Penjelasan manajemen memori, pragma, OTIM/SNUL, dan Imah dari dokumentasi.',
  },
];

export const UNUL_SYSTEM_PROMPT_DATASET = UNUL_GROUND_TRUTH_SYSTEM_PROMPT;

export const SEED_DATASET_ENTRIES: DatasetEntry[] = EXPANDED_SEED_DATASET_ENTRIES;

export interface DatasetCompositionStat {
  category: DatasetCategory;
  label: string;
  count: number;
  actualPercent: number;
  targetPercent: number;
  deltaPercent: number;
}

export function computeDatasetComposition(entries: DatasetEntry[]): DatasetCompositionStat[] {
  const total = entries.length;
  return DATASET_CATEGORIES.map((meta) => {
    const count = entries.filter((e) => e.category === meta.id).length;
    const actualPercent = total === 0 ? 0 : Math.round((count / total) * 100);
    return {
      category: meta.id,
      label: meta.label,
      count,
      actualPercent,
      targetPercent: meta.targetPercent,
      deltaPercent: actualPercent - meta.targetPercent,
    };
  });
}

export function extractUnulCodeBlock(markdown: string): string | null {
  const match = markdown.match(/```(?:unul)?\s*\n([\s\S]*?)```/i);
  if (match && match[1].trim().length > 0) {
    return match[1].trim();
  }
  if (/\bdatang\b/.test(markdown) && /\bpergi\b/.test(markdown)) {
    return markdown.trim();
  }
  return null;
}

export interface CandidateValidationResult {
  passed: boolean;
  status: ValidationStatus;
  compilerSummary: string;
  runResult: UnulRunResult;
}

export function validateDatasetCandidate(
  code: string,
  fileName = 'dataset_sample.unul'
): CandidateValidationResult {
  const trimmed = code.trim();
  if (!trimmed) {
    const emptyRes = runUnulSnippet('');
    return {
      passed: false,
      status: 'kiamat_caught',
      compilerSummary: 'Kode kosong tidak dapat divalidasi oleh Enki.',
      runResult: {
        ...emptyRes,
        success: false,
        diagnostics: [
          {
            severity: 'KIAMAT SINTAKSIS',
            file: fileName,
            line: 1,
            column: 1,
            message: 'Kode UNUL kosong.',
            hint: 'Mulai skrip UNUL dengan kata kunci datang dan tutup dengan pergi.',
            diaryEntry: `[${fileName}: Baris 1:1] KIAMAT SINTAKSIS: Kode UNUL kosong.`,
          },
        ],
      },
    };
  }

  const runResult = runUnulSnippet(trimmed, fileName);
  if (runResult.success) {
    return {
      passed: true,
      status: 'verified',
      compilerSummary: `Lolos verifikasi Enki (exit_code = 0, ${runResult.output.length} baris output).`,
      runResult,
    };
  }

  const firstDiag = runResult.diagnostics[0];
  return {
    passed: false,
    status: 'kiamat_caught',
    compilerSummary: firstDiag
      ? `${firstDiag.severity} Baris ${firstDiag.line}: ${firstDiag.message}`
      : 'Gagal kompilasi di Enki Engine.',
    runResult,
  };
}

export function formatEntryToChatML(entry: DatasetEntry): string {
  const payload = {
    messages: [
      { role: 'system', content: UNUL_SYSTEM_PROMPT_DATASET },
      { role: 'user', content: entry.userPrompt },
      { role: 'assistant', content: entry.assistantResponse },
    ],
    metadata: {
      id: entry.id,
      category: entry.category,
      status: entry.status,
      source: entry.sourceOrigin,
      source_ref: entry.sourceRef ?? 'ai.wisatamasalalu.kaca.blog',
    },
  };
  return JSON.stringify(payload);
}

export function serializeDatasetToJsonl(entries: DatasetEntry[]): string {
  return entries.map((e) => formatEntryToChatML(e)).join('\n');
}

// --- Colab Pro QLoRA Training Estimator & Artifact Generators ---

export type BaseModelId =
  | 'unsloth/Qwen2.5-Coder-1.5B-Instruct-bnb-4bit'
  | 'unsloth/Qwen2.5-Coder-3B-Instruct-bnb-4bit'
  | 'unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit'
  | 'unsloth/deepseek-coder-6.7b-instruct-bnb-4bit';

export type ColabGpuId = 'T4' | 'L4' | 'A100';

export type ExportFormatId = 'gguf_q4_k_m' | 'gguf_q8_0' | 'lora_adapter' | 'merged_16bit';

export interface TrainingConfig {
  baseModel: BaseModelId;
  gpu: ColabGpuId;
  exportFormat: ExportFormatId;
  datasetRows: number;
  epochs: number;
  loraRank: number;
  learningRate: string;
  maxSeqLength: number;
  hfRepoId: string;
  autoUnassign: boolean;
  backupToDrive: boolean;
}

export interface TrainingEstimate {
  modelParamsB: number;
  estimatedVramGb: number;
  gpuVramGb: number;
  fitsInGpu: boolean;
  estimatedMinutes: number;
  estimatedComputeUnits: number;
  estimatedArtifactSizeGb: number;
  recommendedBatchSize: number;
  recommendationNote: string;
}

export const BASE_MODEL_OPTIONS: {
  id: BaseModelId;
  label: string;
  paramsB: number;
  note: string;
}[] = [
  {
    id: 'unsloth/Qwen2.5-Coder-1.5B-Instruct-bnb-4bit',
    label: 'Qwen2.5-Coder 1.5B (Ringan / VPS CPU)',
    paramsB: 1.5,
    note: 'Sangat cepat di CPU VPS maupun laptop lokal; cocok untuk autocomplete ringan.',
  },
  {
    id: 'unsloth/Qwen2.5-Coder-3B-Instruct-bnb-4bit',
    label: 'Qwen2.5-Coder 3B (Seimbang)',
    paramsB: 3.0,
    note: 'Keseimbangan terbaik untuk inferensi Ollama lokal & Colab T4/L4.',
  },
  {
    id: 'unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit',
    label: 'Qwen2.5-Coder 7B (Akurasi Tinggi)',
    paramsB: 7.0,
    note: 'Paham logika bahasa C secara mendalam; paling akurat untuk dialek Enki UNUL.',
  },
  {
    id: 'unsloth/deepseek-coder-6.7b-instruct-bnb-4bit',
    label: 'DeepSeek-Coder 6.7B (Alternatif C/Systems)',
    paramsB: 6.7,
    note: 'Kuat pada pemrograman sistem dan translasi C ke UNUL.',
  },
];

export const GPU_SPECS: Record<
  ColabGpuId,
  { label: string; vramGb: number; cuPerHour: number; speedMultiplier: number }
> = {
  T4: { label: 'NVIDIA T4 (16 GB VRAM)', vramGb: 16, cuPerHour: 1.96, speedMultiplier: 1.0 },
  L4: { label: 'NVIDIA L4 (24 GB VRAM)', vramGb: 24, cuPerHour: 4.82, speedMultiplier: 2.3 },
  A100: { label: 'NVIDIA A100 (40 GB VRAM)', vramGb: 40, cuPerHour: 13.08, speedMultiplier: 5.2 },
};

export const EXPORT_FORMAT_OPTIONS: {
  id: ExportFormatId;
  label: string;
  extension: string;
  targetUse: string;
}[] = [
  {
    id: 'gguf_q4_k_m',
    label: 'GGUF Q4_K_M (Terkompresi 4-bit)',
    extension: '.gguf',
    targetUse: 'Ollama lokal, Antigravity IDE, llama.cpp, dan VPS CPU.',
  },
  {
    id: 'gguf_q8_0',
    label: 'GGUF Q8_0 (Presisi 8-bit)',
    extension: '.gguf',
    targetUse: 'Server lokal/VPS dengan RAM besar dan kualitas token mendekati FP16.',
  },
  {
    id: 'lora_adapter',
    label: 'LoRA Adapter (.safetensors)',
    extension: 'adapter_model.safetensors',
    targetUse: 'Unggah super ringan (~50-300 MB) ke Hugging Face & RunPod/Modal.',
  },
  {
    id: 'merged_16bit',
    label: 'Merged Safetensors (FP16)',
    extension: '.safetensors',
    targetUse: 'Server produksi GPU vLLM / TGI / Hugging Face Inference Endpoints.',
  },
];

export const DEFAULT_TRAINING_CONFIG: TrainingConfig = {
  baseModel: 'unsloth/Qwen2.5-Coder-7B-Instruct-bnb-4bit',
  gpu: 'L4',
  exportFormat: 'gguf_q4_k_m',
  datasetRows: 2500,
  epochs: 3,
  loraRank: 16,
  learningRate: '2e-4',
  maxSeqLength: 2048,
  hfRepoId: 'wisatamasalalu/unul-coder-7b',
  autoUnassign: true,
  backupToDrive: true,
};

export function estimateTrainingResources(config: TrainingConfig): TrainingEstimate {
  const modelMeta =
    BASE_MODEL_OPTIONS.find((m) => m.id === config.baseModel) ?? BASE_MODEL_OPTIONS[2];
  const gpuSpec = GPU_SPECS[config.gpu];
  const paramsB = modelMeta.paramsB;

  // 4-bit QLoRA Unsloth VRAM heuristic: base 4-bit weights + KV/activations + LoRA states
  const seqFactor = config.maxSeqLength / 2048;
  const rankOverhead = (config.loraRank / 16) * 0.65;
  const estimatedVramGb = Number(
    (paramsB * 0.78 + 2.4 * seqFactor + rankOverhead + 1.2).toFixed(1)
  );
  const fitsInGpu = estimatedVramGb <= gpuSpec.vramGb - 1.2;

  // Training duration estimate in minutes based on rows, epochs, params, and GPU throughput
  const baseSecondsPerRow = (paramsB / 3.0) * 0.42 * seqFactor;
  const totalSeconds =
    (config.datasetRows * config.epochs * baseSecondsPerRow) / gpuSpec.speedMultiplier;
  const estimatedMinutes = Math.max(4, Math.round(totalSeconds / 60) + 5); // +5 min setup/export
  const estimatedComputeUnits = Number(((estimatedMinutes / 60) * gpuSpec.cuPerHour).toFixed(2));

  let estimatedArtifactSizeGb = 0;
  if (config.exportFormat === 'gguf_q4_k_m') {
    estimatedArtifactSizeGb = Number((paramsB * 0.63).toFixed(2));
  } else if (config.exportFormat === 'gguf_q8_0') {
    estimatedArtifactSizeGb = Number((paramsB * 1.07).toFixed(2));
  } else if (config.exportFormat === 'lora_adapter') {
    estimatedArtifactSizeGb = Number(((paramsB * 0.018 * config.loraRank) / 16 + 0.04).toFixed(2));
  } else {
    estimatedArtifactSizeGb = Number((paramsB * 2.02).toFixed(2));
  }

  const recommendedBatchSize =
    gpuSpec.vramGb >= 40 ? 8 : gpuSpec.vramGb >= 24 ? 4 : paramsB >= 6.5 ? 2 : 4;

  const recommendationNote = !fitsInGpu
    ? `VRAM (${estimatedVramGb} GB) terlalu mepet untuk ${config.gpu}. Pilih GPU L4/A100 atau turunkan ukuran model.`
    : config.autoUnassign
      ? 'Konfigurasi aman. runtime.unassign() otomatis menghentikan pemakaian Compute Units setelah push ke Hugging Face.'
      : 'Konfigurasi aman. Aktifkan auto runtime.unassign() agar kuota Colab Pro tidak terpotong saat idle.';

  return {
    modelParamsB: paramsB,
    estimatedVramGb,
    gpuVramGb: gpuSpec.vramGb,
    fitsInGpu,
    estimatedMinutes,
    estimatedComputeUnits,
    estimatedArtifactSizeGb,
    recommendedBatchSize,
    recommendationNote,
  };
}

export function generateColabNotebookJson(config: TrainingConfig): string {
  const est = estimateTrainingResources(config);
  const safeRepo = config.hfRepoId.trim() || 'wisatamasalalu/unul-coder-7b';

  let exportCodeLines: string[];
  if (config.exportFormat === 'gguf_q4_k_m') {
    exportCodeLines = [
      `# Ekspor & unggah GGUF Q4_K_M langsung ke Hugging Face Hub\n`,
      `model.push_to_hub_gguf("${safeRepo}", tokenizer, quantization_method="q4_k_m", token=HF_TOKEN)\n`,
    ];
  } else if (config.exportFormat === 'gguf_q8_0') {
    exportCodeLines = [
      `# Ekspor & unggah GGUF Q8_0 ke Hugging Face Hub\n`,
      `model.push_to_hub_gguf("${safeRepo}", tokenizer, quantization_method="q8_0", token=HF_TOKEN)\n`,
    ];
  } else if (config.exportFormat === 'lora_adapter') {
    exportCodeLines = [
      `# Unggah LoRA Adapter ringan ke Hugging Face Hub\n`,
      `model.push_to_hub("${safeRepo}", token=HF_TOKEN)\n`,
      `tokenizer.push_to_hub("${safeRepo}", token=HF_TOKEN)\n`,
    ];
  } else {
    exportCodeLines = [
      `# Unggah Merged FP16 Safetensors untuk vLLM / Modal / RunPod\n`,
      `model.push_to_hub_merged("${safeRepo}", tokenizer, save_method="merged_16bit", token=HF_TOKEN)\n`,
    ];
  }

  const driveBackupLines = config.backupToDrive
    ? [
        `from google.colab import drive\n`,
        `drive.mount('/content/drive')\n`,
        `model.save_pretrained('/content/drive/MyDrive/unul-ai-checkpoints/latest_lora')\n`,
        `tokenizer.save_pretrained('/content/drive/MyDrive/unul-ai-checkpoints/latest_lora')\n`,
      ]
    : [`print("Backup Google Drive dinonaktifkan oleh konfigurasi.")\n`];

  const unassignLines = config.autoUnassign
    ? [
        `# Matikan VM Colab Pro otomatis agar kuota Compute Units langsung berhenti\n`,
        `from google.colab import runtime\n`,
        `print("Training & push Hugging Face selesai. Mematikan runtime...")\n`,
        `runtime.unassign()\n`,
      ]
    : [`print("Selesai! Matikan runtime Colab secara manual jika sudah selesai inspeksi.")\n`];

  const notebook = {
    nbformat: 4,
    nbformat_minor: 0,
    metadata: {
      colab: {
        name: 'unul_unsloth_colab.ipynb',
        provenance: [],
        gpuType: config.gpu,
      },
      kernelspec: {
        name: 'python3',
        display_name: 'Python 3',
      },
      accelerator: 'GPU',
    },
    cells: [
      {
        cell_type: 'markdown',
        metadata: {},
        source: [
          `# UNUL-Coder Fine-Tuning Pipeline (Google Colab Pro + Unsloth)\n`,
          `- **Base Model**: \`${config.baseModel}\`\n`,
          `- **Target GPU**: \`${config.gpu}\` (Estimasi VRAM: ${est.estimatedVramGb} GB)\n`,
          `- **Hugging Face Target**: \`${safeRepo}\`\n`,
          `- **Dataset**: \`unul_dataset.jsonl\` (${config.datasetRows} baris, ${config.epochs} epoch)\n`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          `%%capture\n`,
          `!pip install "unsloth[colab-new] @ git+https://github.com/unslothai/unsloth.git"\n`,
          `!pip install --no-deps trl peft accelerate bitsandbytes datasets huggingface_hub\n`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          `import os\n`,
          `from google.colab import userdata\n`,
          `from unsloth import FastLanguageModel\n`,
          `from datasets import load_dataset\n`,
          `from trl import SFTTrainer\n`,
          `from transformers import TrainingArguments\n\n`,
          `HF_TOKEN = userdata.get('HF_TOKEN')  # Simpan token write Hugging Face di Colab Secrets\n`,
          `max_seq_length = ${config.maxSeqLength}\n\n`,
          `model, tokenizer = FastLanguageModel.from_pretrained(\n`,
          `    model_name="${config.baseModel}",\n`,
          `    max_seq_length=max_seq_length,\n`,
          `    dtype=None,\n`,
          `    load_in_4bit=True,\n`,
          `)\n\n`,
          `model = FastLanguageModel.get_peft_model(\n`,
          `    model,\n`,
          `    r=${config.loraRank},\n`,
          `    target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],\n`,
          `    lora_alpha=${config.loraRank},\n`,
          `    lora_dropout=0,\n`,
          `    bias="none",\n`,
          `    use_gradient_checkpointing="unsloth",\n`,
          `    random_state=3407,\n`,
          `)\n`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [
          `# Muat dataset ChatML JSONL hasil Compiler-in-the-Loop validator\n`,
          `dataset = load_dataset("json", data_files="unul_dataset.jsonl", split="train")\n\n`,
          `def format_chatml(batch):\n`,
          `    texts = [\n`,
          `        tokenizer.apply_chat_template(msgs, tokenize=False, add_generation_prompt=False)\n`,
          `        for msgs in batch["messages"]\n`,
          `    ]\n`,
          `    return {"text": texts}\n\n`,
          `dataset = dataset.map(format_chatml, batched=True)\n\n`,
          `trainer = SFTTrainer(\n`,
          `    model=model,\n`,
          `    tokenizer=tokenizer,\n`,
          `    train_dataset=dataset,\n`,
          `    dataset_text_field="text",\n`,
          `    max_seq_length=max_seq_length,\n`,
          `    args=TrainingArguments(\n`,
          `        per_device_train_batch_size=${est.recommendedBatchSize},\n`,
          `        gradient_accumulation_steps=4,\n`,
          `        warmup_steps=10,\n`,
          `        num_train_epochs=${config.epochs},\n`,
          `        learning_rate=${config.learningRate},\n`,
          `        fp16=False,\n`,
          `        bf16=True,\n`,
          `        logging_steps=10,\n`,
          `        optim="adamw_8bit",\n`,
          `        output_dir="outputs_unul",\n`,
          `    ),\n`,
          `)\n`,
          `trainer.train()\n`,
        ],
      },
      {
        cell_type: 'code',
        execution_count: null,
        metadata: {},
        outputs: [],
        source: [...driveBackupLines, `\n`, ...exportCodeLines, `\n`, ...unassignLines],
      },
    ],
  };

  return JSON.stringify(notebook, null, 2);
}

export function generateDatasetPipelineScript(): string {
  return `#!/usr/bin/env python3
"""
UNUL Synthetic Dataset Generator + Compiler-in-the-Loop Validator
Sumber ground-truth:
  1. https://github.com/wisatamasalalu/unul (binary compiler & contoh kode sumber)
  2. https://wisatamasalalu.kaca.blog (dokumentasi resmi UNUL)
"""

import json
import os
import re
import subprocess
import tempfile
from pathlib import Path
from google import genai

UNUL_BIN = os.environ.get("UNUL_BIN", "./unul")
SPEC_PATH = Path("unul_spec_full.txt")
OUTPUT_JSONL = Path("unul_dataset.jsonl")

SYSTEM_PROMPT = (
    "Kamu adalah UNUL-Coder, asisten pemrograman ahli bahasa UNUL (Enki Engine C). "
    "Tulis kode valid dengan batas datang...pergi, komentar ^^, pragma memori eksplisit, "
    "dan perisai Hukum Tabu bila relevan."
)

def compile_unul_code(code: str) -> tuple[int, str]:
    with tempfile.NamedTemporaryFile("w", suffix=".unul", delete=False, encoding="utf-8") as tmp:
        tmp.write(code)
        tmp_path = tmp.name
    try:
        proc = subprocess.run(
            [UNUL_BIN, "ayo", tmp_path],
            capture_output=True,
            text=True,
            timeout=10,
        )
        return proc.returncode, (proc.stdout + "\n" + proc.stderr).strip()
    finally:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)

def extract_unul_block(text: str) -> str:
    m = re.search(r"\`\`\`(?:unul)?\\s*\\n([\\s\\S]*?)\`\`\`", text)
    return m.group(1).strip() if m else text.strip()

def generate_and_verify(client: genai.Client, spec_text: str, user_prompt: str, category: str):
    resp = client.models.generate_content(
        model="gemini-4-hydrogen",
        contents=f"Spesifikasi UNUL:\\n{spec_text[:18000]}\\n\\nTugas ({category}): {user_prompt}",
    )
    answer = resp.text or ""
    code = extract_unul_block(answer)
    exit_code, compiler_out = compile_unul_code(code)

    if exit_code == 0:
        return {
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt},
                {"role": "assistant", "content": answer},
            ],
            "metadata": {"category": category, "verified": True},
        }

    # Jika gagal kompilasi, minta Gemini memperbaiki lalu jadikan pasangan debugging
    fix_resp = client.models.generate_content(
        model="gemini-4-hydrogen",
        contents=(
            f"Kode UNUL berikut gagal dikompilasi:\\n\`\`\`unul\\n{code}\\n\`\`\`\\n"
            f"Pesan Enki Compiler:\\n{compiler_out}\\nPerbaiki agar lolos kompilasi."
        ),
    )
    fixed_answer = fix_resp.text or ""
    fixed_code = extract_unul_block(fixed_answer)
    fix_exit, _ = compile_unul_code(fixed_code)
    if fix_exit == 0:
        return {
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": f"Perbaiki error KIAMAT pada kode UNUL berikut:\\n{code}\\nError:\\n{compiler_out}",
                },
                {"role": "assistant", "content": fixed_answer},
            ],
            "metadata": {"category": "debugging", "verified": True},
        }
    return None

if __name__ == "__main__":
    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
    spec_text = SPEC_PATH.read_text(encoding="utf-8") if SPEC_PATH.exists() else "UNUL Enki Engine Spec"
    seeds = [
        ("code_gen", "Buat program UNUL untuk membalik teks input menggunakan operator pipa |>"),
        ("translation", "Terjemahkan fungsi faktorial sederhana dari C ke UNUL-lang"),
    ]
    with OUTPUT_JSONL.open("a", encoding="utf-8") as fh:
        for cat, prompt in seeds:
            row = generate_and_verify(client, spec_text, prompt, cat)
            if row:
                fh.write(json.dumps(row, ensure_ascii=False) + "\\n")
                print(f"[OK] Tersimpan ({row['metadata']['category']})")
`;
}

export function generateOllamaModelfile(config: TrainingConfig): string {
  const repoLeaf = (config.hfRepoId.split('/')[1] || 'unul-coder-7b').trim();
  const quantTag = config.exportFormat === 'gguf_q8_0' ? 'q8_0' : 'q4_k_m';
  return `# Modelfile untuk Ollama & Integrasi Lokal Antigravity IDE
# Unduh bobot dari Hugging Face:
#   huggingface-cli download ${config.hfRepoId} ${repoLeaf}-${quantTag}.gguf --local-dir ./models
# Jalankan:
#   ollama create unul-coder -f Modelfile
#   ollama run unul-coder

FROM ./models/${repoLeaf}-${quantTag}.gguf

PARAMETER temperature 0.2
PARAMETER num_ctx ${config.maxSeqLength}
PARAMETER stop "<|im_end|>"

SYSTEM """
${UNUL_SYSTEM_PROMPT_DATASET}
"""
`;
}

export function generateCloudflareWorkerCode(): string {
  return `// Cloudflare Workers API Gateway + RAG + Hybrid Inference Router
// Domain target: https://ai.wisatamasalalu.kaca.blog/api/infer
export interface Env {
  UNUL_DOCS_R2: R2Bucket;
  UNUL_JOBS_KV: KVNamespace;
  INFERENCE_ENDPOINT_URL: string; // Modal / RunPod Serverless / VPS Ollama / HF Endpoint
  INFERENCE_API_TOKEN: string;
  GEMINI_API_KEY: string;
  N8N_WEBHOOK_URL: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "unul-ai-gateway", domain: "ai.wisatamasalalu.kaca.blog" });
    }

    if (url.pathname === "/api/infer" && request.method === "POST") {
      const payload = (await request.json()) as {
        prompt?: string;
        backend?: "unul_gpu" | "gemini_rag";
        triggerN8n?: boolean;
      };
      const prompt = (payload.prompt ?? "").trim();
      if (!prompt) {
        return Response.json({ error: "Prompt tidak boleh kosong." }, { status: 400 });
      }

      // 1. Ambil spesifikasi inti UNUL dari R2 sebagai konteks RAG
      const specObj = await env.UNUL_DOCS_R2.get("unul_spec_summary.txt");
      const ragContext = specObj ? await specObj.text() : "UNUL Enki Engine: datang...pergi, takdir.soft/hard, |>, coba...tabu...pasrah.";

      // 2. Rutekan ke Inference GPU Scale-to-Zero (Modal/RunPod/HF) atau Gemini Teacher
      if (payload.backend === "unul_gpu" && env.INFERENCE_ENDPOINT_URL) {
        const upstream = await fetch(env.INFERENCE_ENDPOINT_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: \`Bearer \${env.INFERENCE_API_TOKEN}\`,
          },
          body: JSON.stringify({
            model: "wisatamasalalu/unul-coder-7b",
            messages: [
              { role: "system", content: \`Konteks UNUL:\\n\${ragContext}\` },
              { role: "user", content: prompt },
            ],
          }),
        });
        const data = await upstream.json();
        return Response.json({ route: "unul_gpu", data });
      }

      return Response.json({
        route: "gemini_rag",
        ragBytes: ragContext.length,
        hint: "Teruskan ke Gemini API Context Cache atau aktifkan INFERENCE_ENDPOINT_URL.",
      });
    }

    return new Response("UNUL AI Gateway Active", { status: 200 });
  },
};
`;
}

export function generateWranglerToml(): string {
  return `name = "unul-ai-portal"
main = "worker.ts"
compatibility_date = "2026-11-01"

routes = [
  { pattern = "ai.wisatamasalalu.kaca.blog/*", zone_name = "kaca.blog" }
]

[[r2_buckets]]
binding = "UNUL_DOCS_R2"
bucket_name = "unul-ai-specs-and-backups"

[[kv_namespaces]]
binding = "UNUL_JOBS_KV"
id = "REPLACE_WITH_KV_NAMESPACE_ID"

[vars]
PUBLIC_DOCS_URL = "https://wisatamasalalu.kaca.blog"
HF_MODEL_REPO = "wisatamasalalu/unul-coder-7b"
`;
}

export function generateHuggingFaceModelCard(config: TrainingConfig): string {
  const est = estimateTrainingResources(config);
  return `---
license: apache-2.0
base_model: ${config.baseModel}
tags:
  - unul-lang
  - code-generation
  - unsloth
  - qlora
  - gguf
language:
  - id
  - en
---

# ${config.hfRepoId}

Model AI khusus bahasa pemrograman **UNUL** (Enki Engine C) yang dilatih menggunakan pipeline **Google AI Studio (Synthetic Teacher) + Enki Compiler-in-the-Loop + Google Colab Pro (Unsloth QLoRA)**.

## Ringkasan Pelatihan
- **Base Model**: \`${config.baseModel}\`
- **Dataset Tervalidasi**: ${config.datasetRows} pasangan ChatML JSONL (40% Generasi Kode, 25% Translasi C/Python, 20% Perbaikan Kiamat, 15% Q&A Konsep)
- **GPU Pelatihan**: Google Colab Pro \`${config.gpu}\` (~${est.estimatedMinutes} menit / ${est.estimatedComputeUnits} Compute Units)
- **Format Ekspor**: \`${config.exportFormat}\` (~${est.estimatedArtifactSizeGb} GB)

## Sumber Kebenaran (Ground Truth)
- Compiler & Runtime C: https://github.com/wisatamasalalu/unul
- Dokumentasi Resmi: https://wisatamasalalu.kaca.blog
- Portal UNUL AI: https://ai.wisatamasalalu.kaca.blog
`;
}

export type N8nTemplateId = 'codegen_verify' | 'long_running_agent' | 'dataset_harvest';

export interface N8nWorkflowTemplate {
  id: N8nTemplateId;
  title: string;
  subtitle: string;
  triggerType: string;
  description: string;
  steps: string[];
  workflowJson: string;
}

export const N8N_WORKFLOW_TEMPLATES: N8nWorkflowTemplate[] = [
  {
    id: 'codegen_verify',
    title: 'Auto-Generate & Compile UNUL Program',
    subtitle: 'Webhook -> UNUL AI -> Enki Compiler Verify -> Retry Kiamat',
    triggerType: 'Webhook HTTP POST',
    description:
      'Menerima permintaan pembuatan program UNUL dari Cloudflare Workers, membangkitkan kode lewat model UNUL-Coder, memverifikasinya di compiler Enki, dan mengulang otomatis jika terjadi KIAMAT SINTAKSIS.',
    steps: [
      'Webhook Trigger (/unul-build) menerima deskripsi fitur dari ai.wisatamasalalu.kaca.blog',
      'HTTP Request memanggil Cloudflare Workers /api/infer (UNUL-Coder GPU / Ollama)',
      'Execute Command / Sandbox API menguji blok .unul dengan binary unul ayo',
      'IF Node mengecek exit_code == 0; jika gagal, umpan balik pesan KIAMAT kembali ke UNUL AI',
      'Simpan berkas .unul tervalidasi ke Cloudflare R2 & kembalikan respon ke pengguna',
    ],
    workflowJson: JSON.stringify(
      {
        name: 'UNUL AI - Auto-Generate & Compile Verify',
        nodes: [
          {
            id: '1',
            name: 'Webhook UNUL Build',
            type: 'n8n-nodes-base.webhook',
            typeVersion: 2,
            position: [200, 300],
            parameters: { httpMethod: 'POST', path: 'unul-build', responseMode: 'responseNode' },
          },
          {
            id: '2',
            name: 'Call UNUL AI Gateway',
            type: 'n8n-nodes-base.httpRequest',
            typeVersion: 4.2,
            position: [460, 300],
            parameters: {
              method: 'POST',
              url: 'https://ai.wisatamasalalu.kaca.blog/api/infer',
              sendBody: true,
              bodyParameters: {
                parameters: [
                  { name: 'prompt', value: '={{ $json.body.prompt }}' },
                  { name: 'backend', value: 'unul_gpu' },
                ],
              },
            },
          },
          {
            id: '3',
            name: 'Verify via Enki Compiler',
            type: 'n8n-nodes-base.executeCommand',
            typeVersion: 1,
            position: [720, 300],
            parameters: { command: 'unul ayo /tmp/generated_task.unul' },
          },
          {
            id: '4',
            name: 'Check Exit Code == 0',
            type: 'n8n-nodes-base.if',
            typeVersion: 2,
            position: [980, 300],
            parameters: {
              conditions: {
                number: [{ value1: '={{ $json.exitCode }}', operation: 'equal', value2: 0 }],
              },
            },
          },
        ],
        connections: {
          'Webhook UNUL Build': { main: [[{ node: 'Call UNUL AI Gateway', type: 'main', index: 0 }]] },
          'Call UNUL AI Gateway': { main: [[{ node: 'Verify via Enki Compiler', type: 'main', index: 0 }]] },
          'Verify via Enki Compiler': { main: [[{ node: 'Check Exit Code == 0', type: 'main', index: 0 }]] },
        },
      },
      null,
      2
    ),
  },
  {
    id: 'long_running_agent',
    title: 'Program UNUL Jangka Panjang Ditenagai AI',
    subtitle: 'Schedule Cron -> Imah Vault State -> UNUL AI Reasoning -> Aksi Otomatis',
    triggerType: 'Schedule Trigger (Setiap 15 Menit)',
    description:
      'Menjadikan UNUL sebagai runtime program otonom jangka panjang: membaca state memori dari database .imah, meminta keputusan ke UNUL-Coder, lalu mengeksekusi skrip UNUL terjadwal.',
    steps: [
      'Schedule Trigger berjalan berkala tanpa memerlukan server Colab menyala 24/7',
      'Membaca catatan state terakhir dari database lokal .imah / Cloudflare D1',
      'Memanggil UNUL-Coder untuk menyusun atau menyesuaikan skrip tindakan .unul',
      'Menjalankan skrip UNUL yang terproteksi blok coba...tabu...pasrah',
      'Mencatat audit log ke unul.diary & mengirim ringkasan notifikasi',
    ],
    workflowJson: JSON.stringify(
      {
        name: 'UNUL AI - Autonomous Long-Running Agent',
        nodes: [
          {
            id: '1',
            name: 'Schedule 15m',
            type: 'n8n-nodes-base.scheduleTrigger',
            typeVersion: 1.2,
            position: [200, 300],
            parameters: { rule: { interval: [{ field: 'minutes', minutesInterval: 15 }] } },
          },
          {
            id: '2',
            name: 'Fetch Imah State',
            type: 'n8n-nodes-base.httpRequest',
            typeVersion: 4.2,
            position: [460, 300],
            parameters: { method: 'GET', url: 'https://ai.wisatamasalalu.kaca.blog/api/state/imah' },
          },
          {
            id: '3',
            name: 'UNUL AI Planner',
            type: 'n8n-nodes-base.httpRequest',
            typeVersion: 4.2,
            position: [720, 300],
            parameters: { method: 'POST', url: 'https://ai.wisatamasalalu.kaca.blog/api/infer' },
          },
          {
            id: '4',
            name: 'Run Guarded UNUL Script',
            type: 'n8n-nodes-base.executeCommand',
            typeVersion: 1,
            position: [980, 300],
            parameters: { command: 'unul ayo /opt/unul-agents/autonomous_step.unul' },
          },
        ],
        connections: {
          'Schedule 15m': { main: [[{ node: 'Fetch Imah State', type: 'main', index: 0 }]] },
          'Fetch Imah State': { main: [[{ node: 'UNUL AI Planner', type: 'main', index: 0 }]] },
          'UNUL AI Planner': { main: [[{ node: 'Run Guarded UNUL Script', type: 'main', index: 0 }]] },
        },
      },
      null,
      2
    ),
  },
  {
    id: 'dataset_harvest',
    title: 'Pipeline Panen Dataset Berkelanjutan',
    subtitle: 'GitHub Push (wisatamasalalu/unul) -> Sintesis Gemini -> Push Hugging Face',
    triggerType: 'GitHub Push Webhook',
    description:
      'Setiap kali sintaks atau contoh kode baru masuk ke repo wisatamasalalu/unul maupun pembaruan di wisatamasalalu.kaca.blog, n8n otomatis mengekstrak contoh baru, memvalidasinya, dan mendorong JSONL ke Hugging Face Dataset.',
    steps: [
      'GitHub Trigger mendeteksi commit baru pada repositori compiler wisatamasalalu/unul',
      'Ekstraksi perubahan sintaks & contoh file .unul menjadi pembaruan unul_spec_full.txt',
      'Sintesis variasi prompt-ke-kode melalui Gemini Teacher API',
      'Validasi otomatis via binary Enki compiler (exit_code == 0 masuk dataset utama)',
      'Unggah pembaruan unul_dataset.jsonl ke Hugging Face Datasets siap dilatih ulang di Colab Pro',
    ],
    workflowJson: JSON.stringify(
      {
        name: 'UNUL AI - Continuous Dataset Harvest',
        nodes: [
          {
            id: '1',
            name: 'GitHub Commit Trigger',
            type: 'n8n-nodes-base.githubTrigger',
            typeVersion: 1,
            position: [200, 300],
            parameters: { owner: 'wisatamasalalu', repository: 'unul', events: ['push'] },
          },
          {
            id: '2',
            name: 'Run Synthetic Loop',
            type: 'n8n-nodes-base.executeCommand',
            typeVersion: 1,
            position: [500, 300],
            parameters: { command: 'python3 generate_dataset_loop.py' },
          },
          {
            id: '3',
            name: 'Push to Hugging Face Hub',
            type: 'n8n-nodes-base.executeCommand',
            typeVersion: 1,
            position: [800, 300],
            parameters: { command: 'huggingface-cli upload wisatamasalalu/unul-dataset unul_dataset.jsonl' },
          },
        ],
        connections: {
          'GitHub Commit Trigger': { main: [[{ node: 'Run Synthetic Loop', type: 'main', index: 0 }]] },
          'Run Synthetic Loop': { main: [[{ node: 'Push to Hugging Face Hub', type: 'main', index: 0 }]] },
        },
      },
      null,
      2
    ),
  },
];

export interface InfrastructureNode {
  id: string;
  order: string;
  layer: string;
  platform: string;
  role: string;
  keyMechanism: string;
  outputArtifact: string;
  linkUrl?: string;
}

export const INFRASTRUCTURE_STACK: InfrastructureNode[] = [
  {
    id: 'ai-studio-antigravity',
    order: '01',
    layer: 'Agentic Engineering & Teacher',
    platform: 'Google AI Studio & Antigravity',
    role: 'Menyusun ribuan data latih sintetis (Teacher Model), mengotomatiskan loop kompilasi Enki, dan mengintegrasikan model ke editor lokal.',
    keyMechanism: 'Context Caching spesifikasi UNUL + compile-and-verify loop otomatis.',
    outputArtifact: 'unul_dataset.jsonl tervalidasi',
  },
  {
    id: 'colab-pro',
    order: '02',
    layer: 'GPU Training Worker (On-Demand)',
    platform: 'Google Colab Pro (L4 / A100)',
    role: 'Fine-tuning QLoRA/LoRA berbasis Unsloth di atas Qwen2.5-Coder / DeepSeek-Coder selama 1–3 jam lalu mati otomatis.',
    keyMechanism: 'Unsloth 4-bit + polling antrean + runtime.unassign() hemat Compute Units.',
    outputArtifact: 'LoRA Adapter, FP16 Safetensors, GGUF',
  },
  {
    id: 'huggingface',
    order: '03',
    layer: 'Model & Dataset Registry',
    platform: 'Hugging Face Hub',
    role: 'Pusat penyimpanan komunitas publik/privat berversi (git-lfs) untuk dataset JSONL dan bobot hasil training, dengan backup Cloudflare R2/Drive.',
    keyMechanism: 'push_to_hub_gguf() + Model Card dokumentasi resmi UNUL-Coder.',
    outputArtifact: 'wisatamasalalu/unul-coder-7b',
  },
  {
    id: 'cloudflare-workers',
    order: '04',
    layer: 'Edge Portal, Gateway & RAG',
    platform: 'Cloudflare Workers (ai.wisatamasalalu.kaca.blog)',
    role: 'Menghadirkan antarmuka informasi & obrolan UNUL AI always-on dengan latensi milidetik serta injeksi konteks RAG dari R2/D1.',
    keyMechanism: 'Hybrid routing: Gemini Context Cache untuk dokumen besar, GPU endpoint untuk UNUL-Coder.',
    outputArtifact: 'API /api/infer + Frontend Edge',
  },
  {
    id: 'inference-compute',
    order: '05',
    layer: 'LLM Inference Engine',
    platform: 'Modal / RunPod Serverless / VPS Ollama',
    role: 'Menjalankan model hasil training dari Hugging Face secara Scale-to-Zero (bayar per detik) atau self-hosted GGUF via Ollama/llama.cpp.',
    keyMechanism: 'Cold-start otomatis dari Workers atau inferensi lokal 100% gratis di laptop/VPS.',
    outputArtifact: 'Endpoint OpenAI-compatible & GGUF lokal',
  },
  {
    id: 'n8n-automation',
    order: '06',
    layer: 'Post-Training Autonomous Workflows',
    platform: 'n8n Automation',
    role: 'Mengubah UNUL dari sekadar bahasa skrip menjadi motor program reguler maupun agen otonom jangka panjang berbasis AI.',
    keyMechanism: 'Webhook/Cron -> UNUL AI -> Verifikasi Enki -> Eksekusi & persistensi .imah.',
    outputArtifact: 'Workflow JSON siap impor ke n8n',
  },
];

export interface RoadmapStage {
  phase: string;
  title: string;
  summary: string;
  deliverables: string[];
  targetRoute: string;
  actionLabel: string;
}

export const AI_ROADMAP_STAGES: RoadmapStage[] = [
  {
    phase: 'Tahap 01',
    title: 'Kurasi & Sintesis Dataset',
    summary:
      'Mengubah ground truth dari repo compiler wisatamasalalu/unul dan wisatamasalalu.kaca.blog menjadi 2.000+ pasangan ChatML JSONL yang terverifikasi compiler.',
    deliverables: [
      '40% Generasi Kode + 25% Translasi C/Python',
      '20% Perbaikan Error KIAMAT + 15% Q&A Konsep',
      'Filter Compiler-in-the-Loop mencegah halusinasi sintaks',
    ],
    targetRoute: '/datasets',
    actionLabel: 'Buka Pabrik Dataset',
  },
  {
    phase: 'Tahap 02',
    title: 'QLoRA Fine-Tuning di Colab Pro',
    summary:
      'Melatih bobot di atas Qwen2.5-Coder 3B/7B memakai Unsloth pada GPU L4/A100 secara on-demand tanpa pemborosan Compute Units.',
    deliverables: [
      'Notebook .ipynb siap jalankan di Google Colab Pro',
      'Ekspor otomatis ke GGUF Q4_K_M & LoRA Adapter',
      'Auto-shutdown runtime.unassign() selesai push',
    ],
    targetRoute: '/training',
    actionLabel: 'Konfigurasi Colab Pro',
  },
  {
    phase: 'Tahap 03',
    title: 'Publikasi Hugging Face & Inference',
    summary:
      'Menerbitkan model komunitas ke Hugging Face Hub lalu menghubungkannya ke Cloudflare Workers, Modal/RunPod Scale-to-Zero, atau Ollama lokal.',
    deliverables: [
      'Model Card & Modelfile siap untuk Antigravity IDE',
      'Cloudflare Worker Gateway untuk ai.wisatamasalalu.kaca.blog',
      'Jalur migrasi asisten web docs dari Gemini ke UNUL-Coder',
    ],
    targetRoute: '/stack',
    actionLabel: 'Lihat Blueprint Stack',
  },
  {
    phase: 'Tahap 04',
    title: 'Otomasi Agen Jangka Panjang (n8n)',
    summary:
      'Menghubungkan UNUL AI dengan n8n agar bahasa UNUL mampu membangkitkan program standar sekaligus menggerakkan agen otonom jangka panjang.',
    deliverables: [
      '3 template workflow n8n siap impor (.json)',
      'Loop kompilasi & perbaikan otomatis tanpa campur tangan manual',
      'Panen dataset berkelanjutan setiap ada commit bahasa baru',
    ],
    targetRoute: '/stack',
    actionLabel: 'Ekspor Workflow n8n',
  },
];

export function buildTrainingKitZip(
  config: TrainingConfig,
  entries: DatasetEntry[]
): Uint8Array {
  const files: ZipInputFile[] = [
    { path: 'unul_dataset.jsonl', content: serializeDatasetToJsonl(entries) },
    { path: 'unul_unsloth_colab.ipynb', content: generateColabNotebookJson(config) },
    { path: 'generate_dataset_loop.py', content: generateDatasetPipelineScript() },
    { path: 'Modelfile', content: generateOllamaModelfile(config) },
    { path: 'README_HF_MODEL_CARD.md', content: generateHuggingFaceModelCard(config) },
  ];
  return buildZipArchive(files);
}

export function buildInfraAndN8nZip(config: TrainingConfig): Uint8Array {
  const files: ZipInputFile[] = [
    { path: 'cloudflare-worker/worker.ts', content: generateCloudflareWorkerCode() },
    { path: 'cloudflare-worker/wrangler.toml', content: generateWranglerToml() },
    { path: 'huggingface/README.md', content: generateHuggingFaceModelCard(config) },
    { path: 'ollama/Modelfile', content: generateOllamaModelfile(config) },
    ...N8N_WORKFLOW_TEMPLATES.map((tpl) => ({
      path: `n8n/${tpl.id}.workflow.json`,
      content: tpl.workflowJson,
    })),
  ];
  return buildZipArchive(files);
}
