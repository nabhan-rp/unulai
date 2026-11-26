'use client';

import React, { useState } from 'react';
import { Download, Loader2, AlertCircle, Image as ImageIcon, Layers } from 'lucide-react';
import { ASPECT_RATIO_SPECS, type AspectRatioOption } from '@/lib/docs-search';
import { isClientAiEnabled } from '@/lib/deploy-config';

const PRESET_PROMPTS = [
  'Diagram isometrik arsitektur C Enki Engine dengan 5 MB Static Arena dan Heap Dinamis',
  'Ilustrasi editorial minimalis sistem antarmuka OTIM dan stylesheet SNUL untuk desktop Raylib',
  'Visualisasi brankas data terenkripsi Imah (.imah) dan Choe (.choe) dengan nuansa slate dan emerald',
  'Banner sampul dokumentasi bahasa pemrograman UNUL bergaya arsitektural bersih',
];

export function AssetStudioClient() {
  const [aspectRatio, setAspectRatio] = useState<AspectRatioOption>('16:9');
  const [prompt, setPrompt] = useState(PRESET_PROMPTS[0]);
  const [cardTitle, setCardTitle] = useState('UNUL — Enki Engine C');
  const [cardSubtitle, setCardSubtitle] = useState(
    'Dokumentasi Resmi · OTIM & SNUL UI · Database Imah · Kiamat Presisi'
  );

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [generatedCaption, setGeneratedCaption] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const aiEnabled = isClientAiEnabled();
  const activeSpec =
    ASPECT_RATIO_SPECS.find((s) => s.value === aspectRatio) ?? ASPECT_RATIO_SPECS[6];

  const handleGenerateGemini = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;
    if (!aiEnabled) {
      setApiError(
        'Mode Hosting Statis (GitHub Pages) aktif: endpoint AI server tidak tersedia. Anda tetap dapat menggunakan Ekspor Cepat Banner SVG Lokal di bawah untuk 8 rasio aspek.'
      );
      return;
    }

    setApiError(null);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/gemini/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          aspectRatio,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || 'Gagal menghasilkan gambar melalui Gemini API.');
        return;
      }
      setGeneratedUrl(data.imageUrl);
      setGeneratedCaption(data.caption || null);
    } catch {
      setApiError('Gagal menghubungi endpoint /api/gemini/image. Periksa koneksi server.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportVectorBanner = () => {
    const { width, height } = activeSpec;
    const escapedTitle = cardTitle.replace(/[<>&"]/g, '');
    const escapedSub = cardSubtitle.replace(/[<>&"]/g, '');
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0D11" />
      <stop offset="100%" stop-color="#132420" />
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#1E293B" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)" />
  <rect width="${width}" height="${height}" fill="url(#grid)" opacity="0.45" />
  <rect x="48" y="48" width="${width - 96}" height="${height - 96}" rx="20" fill="none" stroke="#10B981" stroke-opacity="0.35" stroke-width="2" />
  <text x="88" y="${Math.round(height * 0.42)}" fill="#10B981" font-family="monospace" font-size="22" font-weight="600">github.com/wisatamasalalu/unul · ${aspectRatio}</text>
  <text x="88" y="${Math.round(height * 0.54)}" fill="#FFFFFF" font-family="sans-serif" font-size="${Math.max(36, Math.round(Math.min(width, height) * 0.075))}" font-weight="700">${escapedTitle}</text>
  <text x="88" y="${Math.round(height * 0.63)}" fill="#CBD5E1" font-family="sans-serif" font-size="24">${escapedSub}</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `unul-docs-${aspectRatio.replace(':', 'x')}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          Studio Aset Dokumentasi UNUL
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
          Generator Ilustrasi &amp; Kontrol Rasio Aspek
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
          Buat ilustrasi teknis, diagram arsitektur, atau banner OpenGraph untuk portal dokumentasi UNUL dengan pilihan lengkap 8 rasio aspek standar menggunakan{' '}
          <code className="font-mono text-sm">gemini-nano-banana-2.1</code>, atau ekspor banner vektor SVG lokal secara instan.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-5">
          {/* Aspect Ratio Selector */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#11151E]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                1. Pilih Rasio Aspek
              </h2>
              <span className="font-mono text-xs text-emerald-700 tabular-nums dark:text-emerald-400">
                {activeSpec.width} × {activeSpec.height} px
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {activeSpec.usage}
            </p>

            <div
              className="mt-4 grid grid-cols-4 gap-2"
              role="radiogroup"
              aria-label="Pilih rasio aspek gambar"
            >
              {ASPECT_RATIO_SPECS.map((spec) => {
                const selected = spec.value === aspectRatio;
                return (
                  <button
                    key={spec.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setAspectRatio(spec.value)}
                    className={`flex h-11 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors tabular-nums ${
                      selected
                        ? 'border-emerald-600 bg-emerald-700 text-white dark:bg-emerald-600'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {spec.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gemini Image Generator Form */}
          <form
            onSubmit={handleGenerateGemini}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-[#11151E]"
          >
            <div>
              <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                2. Prompt Ilustrasi AI (gemini-nano-banana-2.1)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Memerlukan API key berbayar di panel Settings &gt; Secrets.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PRESET_PROMPTS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPrompt(preset)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  Preset {idx + 1}
                </button>
              ))}
            </div>

            <div>
              <label
                htmlFor="studio-prompt"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Deskripsi Visual
              </label>
              <textarea
                id="studio-prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Deskripsikan diagram atau ilustrasi dokumentasi UNUL..."
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating || !prompt.trim()}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Menghasilkan Gambar ({aspectRatio})...</span>
                </>
              ) : (
                <>
                  <ImageIcon className="h-4 w-4" />
                  <span>Generate Ilustrasi ({aspectRatio})</span>
                </>
              )}
            </button>

            {apiError && (
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <span>{apiError}</span>
              </div>
            )}
          </form>

          {/* Local Vector OG / README Banner Exporter */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-3 dark:border-slate-800 dark:bg-[#10141C]">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Ekspor Cepat Banner SVG Lokal ({aspectRatio})
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              <div>
                <label htmlFor="banner-title" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Judul Banner
                </label>
                <input
                  id="banner-title"
                  type="text"
                  value={cardTitle}
                  onChange={(e) => setCardTitle(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="banner-sub" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Subjudul Teknis
                </label>
                <input
                  id="banner-sub"
                  type="text"
                  value={cardSubtitle}
                  onChange={(e) => setCardSubtitle(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleExportVectorBanner}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh Banner SVG ({aspectRatio})</span>
            </button>
          </div>
        </div>

        {/* Right Live Aspect-Ratio Frame & Output Canvas */}
        <div className="lg:col-span-7">
          <div className="sticky top-24 flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#10141C]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Kanvas Pratinjau Rasio {aspectRatio}
                </div>
                <div className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Dimensi target: {activeSpec.width} × {activeSpec.height} · {activeSpec.usage}
                </div>
              </div>
              {generatedUrl && (
                <a
                  href={generatedUrl}
                  download={`unul-ai-${aspectRatio.replace(':', 'x')}.png`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh PNG</span>
                </a>
              )}
            </div>

            <div className="flex items-center justify-center py-6">
              <div
                style={{
                  aspectRatio: aspectRatio.replace(':', ' / '),
                }}
                className="relative flex max-h-[420px] w-full max-w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-[#0B0D11] p-6 text-center shadow-sm dark:border-slate-700"
              >
                {generatedUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={generatedUrl}
                    alt={`Hasil ilustrasi AI UNUL rasio ${aspectRatio}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="space-y-2.5 max-w-md">
                    <div className="font-mono text-xs font-semibold text-emerald-400">
                      github.com/wisatamasalalu/unul · {aspectRatio}
                    </div>
                    <div className="font-display text-xl font-bold text-white sm:text-2xl">
                      {cardTitle}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {cardSubtitle}
                    </p>
                    <p className="pt-2 font-mono text-[11px] text-slate-500">
                      {activeSpec.width} × {activeSpec.height} px · Pratinjau bingkai aktif
                    </p>
                  </div>
                )}
              </div>
            </div>

            {generatedCaption && (
              <p className="border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                {generatedCaption}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
