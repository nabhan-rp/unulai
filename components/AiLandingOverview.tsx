'use client';

import React from 'react';
import {
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Database,
  Cpu,
  Layers,
} from 'lucide-react';
import { NavLink } from './NavLink';
import { useDocsApp } from './ThemeProvider';
import {
  AI_ROADMAP_STAGES,
  INFRASTRUCTURE_STACK,
  estimateTrainingResources,
} from '@/lib/ai-pipeline';

export function AiLandingOverview() {
  const { datasetEntries, trainingConfig } = useDocsApp();
  const estimate = estimateTrainingResources(trainingConfig);
  const verifiedCount = datasetEntries.filter(
    (entry) => entry.status === 'verified' || entry.status === 'conceptual'
  ).length;

  return (
    <main className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      {/* Hero Split — Balanced 2-column with items-stretch */}
      <section className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Left Focal Column */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
                  ai.unul.dev
                  <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                    /
                  </span>
                  Pusat Pengembangan Model Bahasa UNUL
                </p>

                <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white">
                  Melatih AI yang Benar-Benar Mengerti Bahasa UNUL
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Ruang rekayasa dan obrolan komunitas untuk membangun model{' '}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    UNUL-Coder
                  </strong>{' '}
                  dari nol secara terukur: menyintesis dataset ChatML tervalidasi compiler Enki,
                  menjalankan fine-tuning QLoRA di Google Colab Pro, menerbitkan bobot ke Hugging
                  Face, serta menggerakkan inferensi edge dan agen jangka panjang n8n.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <NavLink
                    href="/chat"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Mulai Obrolan UNUL AI</span>
                  </NavLink>
                  <NavLink
                    href="/datasets"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>Kelola Dataset JSONL</span>
                    <ArrowRight className="h-4 w-4" />
                  </NavLink>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Sumber Ground Truth:</span>
                <a
                  href="https://github.com/wisatamasalalu/unul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400"
                >
                  wisatamasalalu/unul
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <a
                  href="https://unul.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400"
                >
                  unul.dev
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Right Focal Anchor: Single Flat Engineering Spec Surface */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-5 lg:p-8 dark:border-slate-800 dark:bg-[#11151C]">
              <div>
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                  <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    Ringkasan Pipeline Aktif
                  </h2>
                  <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    QLoRA · Unsloth
                  </span>
                </div>

                <dl className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
                  <div className="flex items-baseline justify-between py-3.5">
                    <dt className="text-slate-600 dark:text-slate-400">Model Dasar Target</dt>
                    <dd className="font-mono text-xs font-medium text-slate-950 dark:text-slate-100">
                      {trainingConfig.baseModel.replace('unsloth/', '').replace('-bnb-4bit', '')}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3.5">
                    <dt className="text-slate-600 dark:text-slate-400">Korpus Lokal Tervalidasi</dt>
                    <dd className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                      {verifiedCount} / {datasetEntries.length} baris ChatML
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3.5">
                    <dt className="text-slate-600 dark:text-slate-400">Target GPU Colab Pro</dt>
                    <dd className="font-mono text-xs font-medium text-slate-950 tabular-nums dark:text-slate-100">
                      NVIDIA {trainingConfig.gpu} ({estimate.estimatedVramGb} / {estimate.gpuVramGb}{' '}
                      GB)
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3.5">
                    <dt className="text-slate-600 dark:text-slate-400">Estimasi Sesi Latih</dt>
                    <dd className="font-mono text-xs font-medium text-slate-950 tabular-nums dark:text-slate-100">
                      ~{estimate.estimatedMinutes} menit · {estimate.estimatedComputeUnits} CU
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3.5">
                    <dt className="text-slate-600 dark:text-slate-400">Repositori Hugging Face</dt>
                    <dd className="font-mono text-xs font-medium text-slate-950 dark:text-slate-100">
                      {trainingConfig.hfRepoId}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <NavLink
                  href="/training"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Konfigurasi Colab</span>
                </NavLink>
                <NavLink
                  href="/stack"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Workers &amp; n8n</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Quantitative Benchmark Strip Below Hero Split */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4 dark:border-slate-800">
            <div>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
                40 / 25 / 20 / 15%
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Komposisi ideal dataset: Kode, Translasi, Debug Kiamat, Q&amp;A
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
                1.5B – 7B
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Rentang parameter optimal untuk fine-tuning Colab Pro &amp; GGUF
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
                6 Lapisan
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                AI Studio, Colab Pro, HF Hub, Cloudflare Workers, GPU/VPS, n8n
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
                exit_code == 0
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Gerbang validasi Enki Compiler mencegah halusinasi sintaks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 4-Stage Roadmap */}
      <section className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Peta Jalan Pengembangan
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Empat Tahap Menuju UNUL-Coder Mandiri
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Setiap tahap memiliki alat kerja langsung di portal ini sehingga artefak JSONL,
              notebook Colab, konfigurasi Workers, dan workflow n8n dapat diekspor kapan saja.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 border border-slate-200 rounded-xl md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 dark:divide-slate-800 dark:border-slate-800">
            {AI_ROADMAP_STAGES.map((stage, index) => (
              <div
                key={stage.phase}
                className={`flex flex-col justify-between p-6 ${
                  index > 0 ? 'lg:border-l lg:border-slate-200 lg:dark:border-slate-800' : ''
                } ${index % 2 === 1 ? 'md:border-l md:border-slate-200 md:dark:border-slate-800' : ''} ${
                  index >= 2 ? 'md:border-t md:border-slate-200 md:dark:border-slate-800 lg:border-t-0' : ''
                }`}
              >
                <div>
                  <p className="font-mono text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                    {stage.phase}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {stage.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                    {stage.deliverables.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <NavLink
                    href={stage.targetRoute}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <span>{stage.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: 6-Infrastructure Stack Matrix */}
      <section className="border-b border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-[#0D1016]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Topologi Infrastruktur Terpadu
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Pembagian Peran 6 Layanan Tanpa Biaya Server 24/7 Berlebih
              </h2>
            </div>
            <NavLink
              href="/stack"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              <span>Buka Konfigurasi &amp; Unduh Paket</span>
              <ArrowRight className="h-4 w-4" />
            </NavLink>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                  <th className="px-5 py-3.5 w-16">No</th>
                  <th className="px-5 py-3.5 w-60">Platform &amp; Lapisan</th>
                  <th className="px-5 py-3.5">Peran Teknis</th>
                  <th className="px-5 py-3.5 w-64">Artefak Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {INFRASTRUCTURE_STACK.map((node) => (
                  <tr
                    key={node.id}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-4 align-top font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {node.order}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <p className="font-semibold text-slate-950 dark:text-white">
                        {node.platform}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {node.layer}
                      </p>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <p className="text-slate-700 dark:text-slate-300">{node.role}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Mekanisme: {node.keyMechanism}
                      </p>
                    </td>
                    <td className="px-5 py-4 align-top font-mono text-xs text-slate-800 dark:text-slate-200">
                      {node.outputArtifact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Ecosystem Bridge to unul.dev & C-to-LLVM Engineering */}
      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-8 rounded-xl border border-slate-200 bg-white p-8 lg:grid-cols-12 lg:items-center dark:border-slate-800 dark:bg-[#11151C]">
            <div className="space-y-3 lg:col-span-8">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pemisahan Domain Ekosistem
                <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                  ·
                </span>
                Pemula vs Developer Tingkat Lanjut
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Docs Utama Tetap Ringan untuk Pemula, Portal Ini Khusus Devs &amp; Evolusi Engine
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Situs dokumentasi resmi di{' '}
                <a
                  href="https://unul.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-700 underline underline-offset-4 dark:text-emerald-400"
                >
                  unul.dev
                </a>{' '}
                sengaja dijaga tetap ramping dan sederhana agar pemula cepat menguasai UNUL.
                Sebaliknya, <strong className="font-semibold text-slate-900 dark:text-white">ai.unul.dev</strong>{' '}
                menampung area kontributor lanjutan: pelacak 29 bug terverifikasi Engine C Enki,
                blueprint upgrade menuju compiler mandiri LLVM, pelatihan UNUL-Coder, serta endpoint{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                  /api/infer
                </code>
                . Berikutnya,{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">unul.app</strong>{' '}
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  (Coming Soon)
                </span>{' '}
                disiapkan sebagai rumah sandbox pratinjau &amp; publikasi aplikasi UNUL Cloud IDE (
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                  ide.unul.dev
                </code>{' '}
                &amp;{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                  *.unul.app
                </code>
                ).
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <NavLink
                href="/engine"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <span>Bug Enki C &amp; LLVM</span>
                <ArrowRight className="h-4 w-4" />
              </NavLink>
              <NavLink
                href="/ai-docs/engine-c-ke-llvm"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Database className="h-4 w-4" />
                <span>Docs C ke LLVM</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
