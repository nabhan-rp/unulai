'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  Terminal,
  BookOpen,
  MessageSquare,
  ExternalLink,
  Layers,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import heroArchImg from '@/src/assets/images/hero_unul_architecture_1795488771377.jpg';
import bentoOtimImg from '@/src/assets/images/bento_otim_snul_1795488771607.jpg';
import bentoImahImg from '@/src/assets/images/bento_imah_vault_1795488772495.jpg';
import { KiamatSandbox } from './KiamatSandbox';
import { useDocsApp } from './ThemeProvider';
import { NavLink } from './NavLink';

const QUICK_CLONE_CMD = 'git clone https://github.com/wisatamasalalu/unul.git && cd unul/src/cli && make build';

const ARCHITECTURE_METRICS = [
  { value: '19 Modul C', label: 'Enki Engine Native', detail: 'gcc + readline, pthread, libcurl & raylib' },
  { value: '5 MB', label: 'Arena Memori Statis', detail: 'Dual-mode statis (ku) & heap dinamis (ko)' },
  { value: '8 Ekstensi', label: 'Ekosistem Terpadu', detail: '.unul, .unll, .otim, .snul, .imah, .choe, .anu, .diary' },
  { value: '50+ Fungsi', label: 'Pustaka Bawaan C', detail: 'Teks, kripto, HTTP, biner BLOB, TUI & Raylib GUI' },
];

export function LandingShowcase() {
  const { openAssistant } = useDocsApp();
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_CLONE_CMD);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      setCopiedCmd(false);
    }
  };

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B0D11]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                github.com/wisatamasalalu/unul <span aria-hidden="true">·</span> Bahasa Pemrograman Berbasis C
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-950 text-balance dark:text-white"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Dokumentasi Lengkap Bahasa UNUL &amp; Enki Engine
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
                Panduan resmi yang diekstrak langsung dari kode sumber C repositori{' '}
                <span className="font-mono text-sm text-slate-900 dark:text-slate-100">wisatamasalalu/unul</span>{' '}
                — mencakup sintaksis, sistem <span className="font-medium text-slate-900 dark:text-white">Kiamat Presisi</span>{' '}
                (smart hints otomatis), UI deklaratif OTIM &amp; SNUL, database persisten Imah, hingga template siap deploy.
              </p>

              {/* Primary CTA + Quiet Secondary Link */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <NavLink
                  href="/docs/pendahuluan"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Mulai Baca Dokumentasi</span>
                  <ArrowRight className="h-4 w-4" />
                </NavLink>

                <button
                  type="button"
                  onClick={() => openAssistant()}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Tanya Asisten AI</span>
                </button>

                <a
                  href="https://github.com/wisatamasalalu/unul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-slate-950 whitespace-nowrap dark:text-slate-400 dark:decoration-slate-700 dark:hover:text-white"
                >
                  <span>Repositori GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Crisp Copyable Build Command */}
              <div className="mt-8 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#11151E]">
                <div className="flex items-center gap-2.5 overflow-x-auto font-mono text-xs text-slate-700 dark:text-slate-300">
                  <Terminal className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-400" />
                  <code className="whitespace-nowrap">{QUICK_CLONE_CMD}</code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCmd}
                  aria-label="Salin perintah kompilasi UNUL"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Right Dominant Architectural Visual */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#121722]">
                <Image
                  src={heroArchImg}
                  alt="Ilustrasi arsitektur berlapis mesin C Enki Engine pada bahasa pemrograman UNUL"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent px-6 pb-6 pt-16 text-white">
                  <p className="text-xs font-semibold text-emerald-300">
                    Arsitektur Enki Engine C
                  </p>
                  <p className="mt-1 font-display text-base font-semibold">
                    Lexer Character Stepper · AST Parser · Arena Memori 5 MB · Raylib &amp; TUI Renderer
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-Width 4-Column Architectural Facts Strip */}
          <div className="mt-14 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/50 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-slate-800 dark:border-slate-800 dark:bg-[#10141C]">
            {ARCHITECTURE_METRICS.map((item) => (
              <div key={item.label} className="p-6">
                <div className="font-mono text-2xl font-bold tracking-tight text-slate-950 tabular-nums dark:text-white">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC CAPABILITIES BENTO GRID */}
      <section className="border-b border-slate-200 bg-slate-50/40 py-20 dark:border-slate-800 dark:bg-[#0D1016]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              01. Arsitektur &amp; Ekosistem Native
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance dark:text-white">
              Satu Biner C untuk Skrip, Terminal TUI, Desktop GUI, dan Basis Data
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
              Tanpa perlu memasang puluhan paket eksternal, seluruh komponen inti UNUL telah dikompilasi menyatu di dalam <span className="font-mono text-sm">bin/unul</span>.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Wide Card 1: OTIM, SNUL & 5 Game TUI/GUI */}
            <NavLink
              href="/docs/contoh-game-tui-gui"
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-emerald-500/60 md:grid-cols-12 lg:col-span-2 dark:border-slate-800 dark:bg-[#11151E] dark:hover:border-emerald-500/50"
            >
              <div className="flex flex-col justify-between p-7 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>.otim · .snul · Snake, Flappy, Monster CLI &amp; Raylib GUI</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    Game TUI Kanvas Piksel &amp; Aplikasi Desktop Raylib
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Pelajari 5 contoh nyata repositori—mulai dari kanvas piksel <code className="font-mono text-xs">layar_piksel()</code> pada Snake &amp; Flappy, virtual pet UNULZILLA, hingga Todo GUI multi-user dengan <code className="font-mono text-xs">.otim</code> dan <code className="font-mono text-xs">.snul</code>.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>Bedah 5 Contoh Game TUI &amp; GUI</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="relative min-h-[210px] border-t border-slate-200 bg-slate-100 md:col-span-5 md:border-l md:border-t-0 dark:border-slate-800 dark:bg-slate-900">
                <Image
                  src={bentoOtimImg}
                  alt="Visualisasi wireframe modular OTIM dan stylesheet SNUL"
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </NavLink>

            {/* Card 2: Imah DB & Choe Vault */}
            <NavLink
              href="/docs/imah-kripto-anu"
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#11151E] dark:hover:border-emerald-500/50"
            >
              <div className="relative h-44 border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <Image
                  src={bentoImahImg}
                  alt="Ilustrasi brankas data terenkripsi Imah dan Choe"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>.imah · .choe · .anu</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    Database Imah &amp; Brankas Choe
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Bekukan objek bersarang ke <code className="font-mono text-xs">.imah</code>, segel berkas menjadi{' '}
                    <code className="font-mono text-xs">.choe</code>, dan tarik rahasia environment via{' '}
                    <code className="font-mono text-xs">butuh .anu</code>.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>Pelajari Imah &amp; Kripto</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </NavLink>

            {/* Card 3: Radar Sowan & Kenangan */}
            <NavLink
              href="/docs/pustaka-sowan"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:bg-[#11151E] dark:hover:border-emerald-500/50"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  .unll · .ingatan-unul
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                  Radar 5-Jalur sowan &amp; CLI Kenangan
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Impor modul <code className="font-mono text-xs">.unll</code> otomatis dari folder proyek hingga direktori sistem, atau tanam file ke memori permanen lewat{' '}
                  <code className="font-mono text-xs">unul ingat</code>.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <span>Lihat hukum dimensi sowan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </NavLink>

            {/* Wide Card 4: Dual-Mode Memory & Concurrency */}
            <NavLink
              href="/docs/memori-array"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-emerald-500/60 lg:col-span-2 dark:border-slate-800 dark:bg-[#11151E] dark:hover:border-emerald-500/50"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Cpu className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>enki_memory.h · pthread · ENKI_PORTAL</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    Memori Dual-Mode &amp; Konkurensi Utas
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Kendalikan alokasi memori lewat pragma <code className="font-mono text-xs">untuk array.statis</code> (Kolam Arena 5 MB) dan{' '}
                    <code className="font-mono text-xs">untuk array.dinamis</code>, lalu orkestrasi utas paralel dengan{' '}
                    <code className="font-mono text-xs">utas</code> dan saluran <code className="font-mono text-xs">buka_portal()</code>.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#0F131A] p-4 font-mono text-xs leading-relaxed text-slate-200 dark:border-slate-800">
                  <div className="text-slate-400">^^ Paralelisme &amp; Channel Aman</div>
                  <div>takdir.soft portal = buka_portal()</div>
                  <div>utas pekerja_latar(portal)</div>
                  <div>takdir.soft hasil = tangkap(portal)</div>
                  <div className="text-emerald-400">hasil |&gt; huruf_besar() |&gt; ketik()</div>
                </div>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <span>Eksplorasi Memori &amp; Konkurensi</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </NavLink>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE KIAMAT PRESISI SANDBOX (PROOF OF C SMART HINTS) */}
      <section className="border-b border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-[#0B0D11]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                02. Pembuktian Langsung Smart Hints C
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance dark:text-white">
                Uji Kiamat Sintaksis &amp; Panduan Cerdas di Browser
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                Coba pilih kasus uji yang sengaja disalahkan di bawah ini untuk melihat bagaimana Enki Engine mendeteksi kesalahan dimensi, typo variabel, dan pelanggaran hukum secara otomatis—lengkap dengan log{' '}
                <code className="font-mono text-sm">unul.diary</code>.
              </p>
            </div>

            <NavLink
              href="/playground"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span>Buka Kiamat Lab Penuh</span>
              <ArrowRight className="h-4 w-4" />
            </NavLink>
          </div>

          <div className="mt-8">
            <KiamatSandbox compact />
          </div>
        </div>
      </section>

      {/* 4. DEPLOYMENT & MINTLIFY EXPORT CTA */}
      <section className="bg-slate-50/60 py-20 dark:bg-[#0D1016]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-8 lg:flex-row lg:items-center lg:p-12 dark:border-slate-800 dark:bg-[#11151E]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                03. Auto-Deploy Multi-Platform &amp; Paket ZIP Mintlify
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl text-balance dark:text-white">
                Deploy ke GitHub Pages, Netlify, Vercel, atau Cloudflare Pages
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
                Dilengkapi auto-konfigurasi <code className="font-mono text-xs">.env.example</code>, unduhan paket ZIP lengkap{' '}
                <span className="font-medium text-slate-900 dark:text-white">Mintlify MDX + docs.json</span>,{' '}
                <code className="font-mono text-xs">README.md</code> siap commit untuk{' '}
                <code className="font-mono text-xs">wisatamasalalu/unul</code>, serta Studio Aset Visual 8 rasio aspek.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <NavLink
                href="/docs/deploy-mintlify"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <span>Buka Panduan Deploy &amp; Ekspor ZIP</span>
                <ArrowRight className="h-4 w-4" />
              </NavLink>
              <NavLink
                href="/studio"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Buka Studio Aset</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
