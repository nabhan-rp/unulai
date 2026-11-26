'use client';

import React, { useState, useMemo } from 'react';
import {
  Download,
  Copy,
  Check,
  Archive,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import {
  BASE_MODEL_OPTIONS,
  GPU_SPECS,
  EXPORT_FORMAT_OPTIONS,
  estimateTrainingResources,
  generateColabNotebookJson,
  generateDatasetPipelineScript,
  generateOllamaModelfile,
  generateHuggingFaceModelCard,
  buildTrainingKitZip,
  type BaseModelId,
  type ColabGpuId,
  type ExportFormatId,
} from '@/lib/ai-pipeline';

type ArtifactTabId = 'colab_ipynb' | 'dataset_py' | 'modelfile' | 'hf_card';

function triggerDownload(content: string | Uint8Array, filename: string, mimeType: string) {
  const blobPart =
    typeof content === 'string'
      ? content
      : new Uint8Array(content.buffer as ArrayBuffer, content.byteOffset, content.byteLength);
  const blob = new Blob([blobPart], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ColabTrainingView() {
  const { trainingConfig, setTrainingConfig, datasetEntries } = useDocsApp();
  const [activeTab, setActiveTab] = useState<ArtifactTabId>('colab_ipynb');
  const [copied, setCopied] = useState(false);

  const estimate = useMemo(
    () => estimateTrainingResources(trainingConfig),
    [trainingConfig]
  );

  const artifacts = useMemo(
    () => ({
      colab_ipynb: {
        filename: 'unul_unsloth_colab.ipynb',
        mime: 'application/x-ipynb+json;charset=utf-8',
        label: 'Colab .ipynb',
        content: generateColabNotebookJson(trainingConfig),
      },
      dataset_py: {
        filename: 'generate_dataset_loop.py',
        mime: 'text/x-python;charset=utf-8',
        label: 'Sintesis .py',
        content: generateDatasetPipelineScript(),
      },
      modelfile: {
        filename: 'Modelfile',
        mime: 'text/plain;charset=utf-8',
        label: 'Modelfile',
        content: generateOllamaModelfile(trainingConfig),
      },
      hf_card: {
        filename: 'README.md',
        mime: 'text/markdown;charset=utf-8',
        label: 'HF Card',
        content: generateHuggingFaceModelCard(trainingConfig),
      },
    }),
    [trainingConfig]
  );

  const currentArtifact = artifacts[activeTab];

  const handleCopyArtifact = async () => {
    try {
      await navigator.clipboard.writeText(currentArtifact.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadBundle = () => {
    const zipBytes = buildTrainingKitZip(trainingConfig, datasetEntries);
    triggerDownload(zipBytes, 'unul-colab-pro-training-bundle.zip', 'application/zip');
  };

  return (
    <main className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end dark:border-slate-800">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tahap 02
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                /
              </span>
              Google Colab Pro · Unsloth QLoRA · Hugging Face Hub
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Konfigurator Fine-Tuning Colab Pro
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Susun parameter QLoRA untuk melatih model 1.5B–7B di atas base model kode open-weights,
              pantau estimasi VRAM serta kuota Compute Units, lalu unduh notebook{' '}
              <code className="font-mono text-xs">.ipynb</code> siap pakai.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadBundle}
            className="inline-flex h-10 items-center gap-2 self-start rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap lg:self-auto dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Archive className="h-4 w-4" />
            <span>Unduh Bundle Training Lengkap (.zip)</span>
          </button>
        </div>

        {/* Live Resource Telemetry Strip (Tabular Numerals) */}
        <section
          aria-label="Estimasi sumber daya pelatihan"
          className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#11151C]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Estimasi VRAM QLoRA</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
              {estimate.estimatedVramGb} / {estimate.gpuVramGb} GB
            </p>
            <p
              className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${
                estimate.fitsInGpu
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {estimate.fitsInGpu ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Muat aman di {trainingConfig.gpu}</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>VRAM terlalu mepet</span>
                </>
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#11151C]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Estimasi Durasi Sesi</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
              ~{estimate.estimatedMinutes} mnt
            </p>
            <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              Batch optimal: {estimate.recommendedBatchSize} · {trainingConfig.epochs} epoch
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#11151C]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Pemakaian Colab Pro</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
              {estimate.estimatedComputeUnits} CU
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {trainingConfig.autoUnassign ? 'Auto runtime.unassign() aktif' : 'Matikan manual'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#11151C]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Ukuran Output Model</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
              ~{estimate.estimatedArtifactSizeGb} GB
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Target: {trainingConfig.exportFormat.toUpperCase()}
            </p>
          </div>
        </section>

        {/* Main 2-Column Configurator + Live Generated Artifacts */}
        <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-xl border border-slate-200 bg-slate-50/60 p-6 dark:border-slate-800 dark:bg-[#11151C]">
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Parameter Fine-Tuning
              </h2>

              {/* Base Model */}
              <div>
                <label
                  htmlFor="base-model-select"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Model Dasar (Open-Weights)
                </label>
                <select
                  id="base-model-select"
                  value={trainingConfig.baseModel}
                  onChange={(e) =>
                    setTrainingConfig((prev) => ({
                      ...prev,
                      baseModel: e.target.value as BaseModelId,
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {BASE_MODEL_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {BASE_MODEL_OPTIONS.find((m) => m.id === trainingConfig.baseModel)?.note}
                </p>
              </div>

              {/* GPU Selector */}
              <div>
                <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Akselerator GPU Google Colab Pro
                </span>
                <div
                  className="mt-1.5 grid grid-cols-3 gap-2"
                  role="group"
                  aria-label="Pilihan GPU Colab Pro"
                >
                  {(['T4', 'L4', 'A100'] as ColabGpuId[]).map((gpuId) => (
                    <button
                      key={gpuId}
                      type="button"
                      onClick={() => setTrainingConfig((prev) => ({ ...prev, gpu: gpuId }))}
                      className={`h-10 rounded-lg border px-2 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                        trainingConfig.gpu === gpuId
                          ? 'border-emerald-600 bg-emerald-700 text-white dark:bg-emerald-600'
                          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900'
                      }`}
                    >
                      {gpuId} · {GPU_SPECS[gpuId].vramGb}GB
                    </button>
                  ))}
                </div>
              </div>

              {/* Export Format */}
              <div>
                <label
                  htmlFor="export-format-select"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Format Output ke Hugging Face
                </label>
                <select
                  id="export-format-select"
                  value={trainingConfig.exportFormat}
                  onChange={(e) =>
                    setTrainingConfig((prev) => ({
                      ...prev,
                      exportFormat: e.target.value as ExportFormatId,
                    }))
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {EXPORT_FORMAT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {EXPORT_FORMAT_OPTIONS.find((f) => f.id === trainingConfig.exportFormat)?.targetUse}
                </p>
              </div>

              {/* Numeric Hyperparameters */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="dataset-rows"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Baris JSONL
                  </label>
                  <input
                    id="dataset-rows"
                    type="number"
                    min={200}
                    max={20000}
                    step={250}
                    value={trainingConfig.datasetRows}
                    onChange={(e) =>
                      setTrainingConfig((prev) => ({
                        ...prev,
                        datasetRows: Math.max(200, Number(e.target.value) || 2000),
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="epochs-input"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Epochs
                  </label>
                  <input
                    id="epochs-input"
                    type="number"
                    min={1}
                    max={8}
                    value={trainingConfig.epochs}
                    onChange={(e) =>
                      setTrainingConfig((prev) => ({
                        ...prev,
                        epochs: Math.min(8, Math.max(1, Number(e.target.value) || 3)),
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lora-rank"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    LoRA Rank (r)
                  </label>
                  <select
                    id="lora-rank"
                    value={trainingConfig.loraRank}
                    onChange={(e) =>
                      setTrainingConfig((prev) => ({
                        ...prev,
                        loraRank: Number(e.target.value),
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value={8}>8</option>
                    <option value={16}>16</option>
                    <option value={32}>32</option>
                    <option value={64}>64</option>
                  </select>
                </div>
              </div>

              {/* Hugging Face Repo */}
              <div>
                <label
                  htmlFor="hf-repo-id"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  ID Repositori Hugging Face Hub
                </label>
                <input
                  id="hf-repo-id"
                  type="text"
                  value={trainingConfig.hfRepoId}
                  onChange={(e) =>
                    setTrainingConfig((prev) => ({ ...prev, hfRepoId: e.target.value }))
                  }
                  placeholder="wisatamasalalu/unul-coder-7b"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              {/* Guardrail Checkboxes */}
              <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <label className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={trainingConfig.autoUnassign}
                    onChange={(e) =>
                      setTrainingConfig((prev) => ({ ...prev, autoUnassign: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>
                    Panggil <code className="font-mono">google.colab.runtime.unassign()</code>{' '}
                    otomatis selesai push agar kuota Compute Units berhenti terpotong.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={trainingConfig.backupToDrive}
                    onChange={(e) =>
                      setTrainingConfig((prev) => ({ ...prev, backupToDrive: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>
                    Simpan salinan checkpoint ke Google Drive (melindungi dari sifat ephemeral{' '}
                    <code className="font-mono">/content</code> Colab).
                  </span>
                </label>
              </div>
            </div>

            {/* Colab Operational Note */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#11151C] dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-white">
                Catatan Arsitektur Google Colab Pro
              </p>
              <p className="mt-1.5">{estimate.recommendationNote}</p>
              <p className="mt-2">
                Sesuai batasan layanan Colab, gunakan Colab Pro khusus untuk pabrik pelatihan
                on-demand (1–3 jam) atau worker antrean semi on-trigger—jangan mengekspos server
                REST API publik 24/7 secara permanen di dalam notebook.
              </p>
            </div>
          </div>

          {/* Right: Live Artifact Viewer */}
          <div className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-[#11151C]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div
                className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
                role="tablist"
                aria-label="Artefak pelatihan yang dihasilkan"
              >
                {(Object.keys(artifacts) as ArtifactTabId[]).map((tabId) => (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tabId}
                    onClick={() => setActiveTab(tabId)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      activeTab === tabId
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {artifacts[tabId].label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyArtifact}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  aria-label={`Unduh ${currentArtifact.filename}`}
                  onClick={() =>
                    triggerDownload(
                      currentArtifact.content,
                      currentArtifact.filename,
                      currentArtifact.mime
                    )
                  }
                  className="inline-flex h-8 items-center gap-1.5 rounded-md bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh File</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-slate-950 p-5 rounded-b-xl">
              <pre className="max-h-[620px] font-mono text-xs leading-relaxed text-slate-100">
                {currentArtifact.content}
              </pre>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
