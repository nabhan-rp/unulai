'use client';

import React, { useState, useMemo } from 'react';
import { Download, Copy, Check, Archive, ExternalLink } from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import {
  N8N_WORKFLOW_TEMPLATES,
  generateCloudflareWorkerCode,
  generateWranglerToml,
  buildInfraAndN8nZip,
  type N8nTemplateId,
} from '@/lib/ai-pipeline';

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

const INFERENCE_OPTIONS = [
  {
    scenario: 'Lokal & Antigravity IDE',
    engine: 'Ollama / LM Studio / llama.cpp',
    format: '.gguf (Q4_K_M dari HF)',
    behavior: 'Gratis 100%, berjalan offline di komputer pengembang setelah unduh bobot.',
  },
  {
    scenario: 'Cloud API On-Trigger (Scale-to-Zero)',
    engine: 'Modal / RunPod Serverless / HF Inference',
    format: 'Merged FP16 / LoRA Adapter',
    behavior:
      'Kontainer GPU menyala otomatis saat Cloudflare Workers mengirim request, lalu mati saat idle (5–30 detik).',
  },
  {
    scenario: 'VPS Sendiri (CPU / RAM Besar)',
    engine: 'Ollama / llama-server',
    format: '.gguf (1.5B atau 3B Q4_K_M)',
    behavior: 'Siap 24/7 tanpa GPU (~5–15 token/detik) untuk endpoint internal & webhook n8n.',
  },
  {
    scenario: 'Colab Pro (Semi On-Trigger Batch)',
    engine: 'Python Queue Poller + R2 / D1',
    format: 'Adapter / GGUF sesi aktif',
    behavior:
      'Menarik antrean tugas selama sesi aktif, lalu memanggil runtime.unassign() saat antrean kosong.',
  },
];

export function InfraStackView() {
  const { trainingConfig } = useDocsApp();
  const [workerTab, setWorkerTab] = useState<'worker_ts' | 'wrangler_toml'>('worker_ts');
  const [selectedN8nId, setSelectedN8nId] = useState<N8nTemplateId>('codegen_verify');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const workerCode = useMemo(() => generateCloudflareWorkerCode(), []);
  const wranglerCode = useMemo(() => generateWranglerToml(), []);
  const activeWorkflow =
    N8N_WORKFLOW_TEMPLATES.find((tpl) => tpl.id === selectedN8nId) ?? N8N_WORKFLOW_TEMPLATES[0];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleDownloadInfraZip = () => {
    const zip = buildInfraAndN8nZip(trainingConfig);
    triggerDownload(zip, 'unul-ai-infra-workers-n8n.zip', 'application/zip');
  };

  return (
    <main className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end dark:border-slate-800">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tahap 03 &amp; 04
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                /
              </span>
              Cloudflare Workers · Inference Matrix · n8n Autonomous Workflows
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Blueprint Infrastruktur, Inference &amp; n8n
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Arsitektur produksi untuk meng-host{' '}
              <code className="font-mono text-xs">ai.wisatamasalalu.kaca.blog</code> di Cloudflare
              Workers, memilih backend inference paling efisien dari Hugging Face, serta
              menggerakkan program UNUL jangka panjang lewat n8n.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadInfraZip}
            className="inline-flex h-10 items-center gap-2 self-start rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap lg:self-auto dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Archive className="h-4 w-4" />
            <span>Unduh Paket Workers &amp; n8n (.zip)</span>
          </button>
        </div>

        {/* Section 1: Inference Engine Matrix */}
        <section className="mt-10">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              01. Matriks Opsi Backend Inference (Pasca-Upload Hugging Face)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Hugging Face Hub bertindak sebagai registri file (git-lfs). Pilih salah satu mesin
              eksekusi berikut untuk melayani panggilan API dari Cloudflare Workers atau Antigravity.
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                  <th className="px-5 py-3.5 w-56">Skenario Penggunaan</th>
                  <th className="px-5 py-3.5 w-60">Platform / Engine</th>
                  <th className="px-5 py-3.5 w-52">Format File</th>
                  <th className="px-5 py-3.5">Karakteristik Operasional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {INFERENCE_OPTIONS.map((row) => (
                  <tr
                    key={row.scenario}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                  >
                    <td className="px-5 py-4 align-top font-semibold text-slate-950 dark:text-white">
                      {row.scenario}
                    </td>
                    <td className="px-5 py-4 align-top text-slate-700 dark:text-slate-300">
                      {row.engine}
                    </td>
                    <td className="px-5 py-4 align-top font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      {row.format}
                    </td>
                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {row.behavior}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2: Cloudflare Workers Gateway */}
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              02. Cloudflare Workers Edge Gateway
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Menyajikan antarmuka <code className="font-mono text-xs">ai.wisatamasalalu.kaca.blog</code>{' '}
              dan endpoint <code className="font-mono text-xs">/api/infer</code> dengan latensi
              milidetik. Workers menarik spesifikasi UNUL dari Cloudflare R2 (zero egress fee) lalu
              merutekan prompt ke Modal/RunPod/VPS atau Gemini Context Cache.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-[#11151C] dark:text-slate-300">
              <p className="font-semibold text-slate-950 dark:text-white">
                Integrasi Migrasi Web Docs
              </p>
              <p className="mt-1.5 leading-relaxed">
                Saat model UNUL-Coder siap di produksi, proyek dokumentasi di{' '}
                <a
                  href="https://wisatamasalalu.kaca.blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-emerald-700 underline underline-offset-4 dark:text-emerald-400"
                >
                  wisatamasalalu.kaca.blog
                  <ExternalLink className="h-3 w-3" />
                </a>{' '}
                cukup mengganti target <code className="font-mono">fetch()</code> asisten AI-nya ke
                endpoint Worker ini tanpa merombak UI dokumentasi.
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-8 dark:border-slate-800 dark:bg-[#11151C]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div
                className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
                role="tablist"
                aria-label="Berkas Cloudflare Workers"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={workerTab === 'worker_ts'}
                  onClick={() => setWorkerTab('worker_ts')}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                    workerTab === 'worker_ts'
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  worker.ts
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={workerTab === 'wrangler_toml'}
                  onClick={() => setWorkerTab('wrangler_toml')}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                    workerTab === 'wrangler_toml'
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  wrangler.toml
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      workerTab,
                      workerTab === 'worker_ts' ? workerCode : wranglerCode
                    )
                  }
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedKey === workerTab ? (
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
                  onClick={() =>
                    triggerDownload(
                      workerTab === 'worker_ts' ? workerCode : wranglerCode,
                      workerTab === 'worker_ts' ? 'worker.ts' : 'wrangler.toml',
                      'text/plain;charset=utf-8'
                    )
                  }
                  className="inline-flex h-8 items-center gap-1.5 rounded-md bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh</span>
                </button>
              </div>
            </div>

            <div className="overflow-auto rounded-b-xl bg-slate-950 p-5">
              <pre className="max-h-96 font-mono text-xs leading-relaxed text-slate-100">
                {workerTab === 'worker_ts' ? workerCode : wranglerCode}
              </pre>
            </div>
          </div>
        </section>

        {/* Section 3: n8n Autonomous Automation Studio */}
        <section className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-800">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-1">
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                03. Otomasi n8n untuk Program UNUL Reguler &amp; Agen Jangka Panjang
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Setelah model UNUL-Coder aktif, impor salah satu cetak biru JSON berikut langsung ke
                instance n8n untuk menjalankan generasi program terverifikasi compiler maupun agen
                otonom berkelanjutan.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
              role="tablist"
              aria-label="Template workflow n8n"
            >
              {N8N_WORKFLOW_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedN8nId === tpl.id}
                  onClick={() => setSelectedN8nId(tpl.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    selectedN8nId === tpl.id
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {tpl.id === 'codegen_verify'
                    ? 'Build & Verify'
                    : tpl.id === 'long_running_agent'
                      ? 'Agen Jangka Panjang'
                      : 'Panen Dataset'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Workflow Description & Ordered Pipeline Steps */}
            <div className="space-y-5 rounded-xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-[#11151C]">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {activeWorkflow.triggerType}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-slate-950 dark:text-white">
                  {activeWorkflow.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {activeWorkflow.description}
                </p>
              </div>

              <ol className="space-y-3 border-t border-slate-200 pt-4 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {activeWorkflow.steps.map((step, i) => (
                  <li key={step} className="flex gap-3 leading-relaxed">
                    <span className="font-mono font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(
                      activeWorkflow.workflowJson,
                      `n8n-${activeWorkflow.id}.workflow.json`,
                      'application/json;charset=utf-8'
                    )
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh Workflow JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(`n8n-${activeWorkflow.id}`, activeWorkflow.workflowJson)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedKey === `n8n-${activeWorkflow.id}` ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin JSON</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Workflow JSON Preview */}
            <div className="overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-5 lg:col-span-7 dark:border-slate-800">
              <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5 text-xs text-slate-400">
                <span className="font-mono">n8n/{activeWorkflow.id}.workflow.json</span>
                <span>Siap impor di n8n &gt; Import from File</span>
              </div>
              <pre className="max-h-96 font-mono text-xs leading-relaxed text-slate-100">
                {activeWorkflow.workflowJson}
              </pre>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
