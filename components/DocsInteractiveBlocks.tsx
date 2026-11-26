'use client';

import React, { useMemo, useState } from 'react';
import { Search, Download, Check, Copy, ArrowRight, FileCode2, FolderArchive } from 'lucide-react';
import {
  DEPLOY_CONFIG_SNIPPETS,
  DOC_GROUPS,
  ENV_AUTO_CONFIG_TEMPLATE,
  GENERATED_UNUL_README,
  KIAMAT_HINT_CATALOG,
  UNUL_BUILTIN_FUNCTIONS,
  UNUL_DOC_PAGES,
} from '@/lib/unul-docs-data';
import { filterBuiltinFunctions } from '@/lib/docs-search';
import { buildMintlifyPackage, createMintlifyZipBytes } from '@/lib/mintlify-export';
import { CodeBlockTabs } from './CodeBlockTabs';
import { NavLink } from './NavLink';

const BUILTIN_CATEGORIES = [
  'Semua',
  'I/O & Interaktif',
  'Teks & Konversi',
  'Array & Memori',
  'Kripto & Rahasia',
  'Berkas & Biner',
  'Database Imah',
  'Jaringan & OS',
  'UI: OTIM, SNUL & Layar',
  'Konkurensi & Portal',
];

export function BuiltinFunctionExplorer() {
  const [category, setCategory] = useState('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterBuiltinFunctions(UNUL_BUILTIN_FUNCTIONS, category, query),
    [category, query]
  );

  return (
    <div className="my-6 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari fungsi (mis. tanam_imah, retas_memori_dom, udang)..."
            aria-label="Filter fungsi bawaan UNUL"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <div className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
          Menampilkan {filtered.length} dari {UNUL_BUILTIN_FUNCTIONS.length} fungsi bawaan
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Kategori fungsi bawaan">
        {BUILTIN_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              category === cat
                ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-[#131822] dark:text-slate-300">
              <th className="px-4 py-3">Tanda Tangan</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Deskripsi &amp; Contoh</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Tidak ada fungsi bawaan yang cocok dengan pencarian &ldquo;{query}&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((fn) => (
                <tr key={fn.name} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {fn.signature}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">{fn.sourceFile}</div>
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs text-slate-600 whitespace-nowrap dark:text-slate-400">
                    {fn.category}
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <p className="text-sm text-slate-700 dark:text-slate-300">{fn.description}</p>
                    <pre className="mt-2 overflow-x-auto rounded-md bg-slate-100 px-2.5 py-1.5 font-mono text-xs text-slate-800 dark:bg-[#0F131A] dark:text-slate-200">
                      {fn.example}
                    </pre>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function KiamatCatalogViewer() {
  const [filterText, setFilterText] = useState('');

  const items = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return KIAMAT_HINT_CATALOG;
    return KIAMAT_HINT_CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.compilerMessage.toLowerCase().includes(q) ||
        item.smartHint.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [filterText]);

  return (
    <div className="my-6 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Saring pesan Kiamat (mis. sowan, Enlil, typo, putus)..."
            aria-label="Saring katalog Kiamat"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <NavLink
          href="/playground"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-900 hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <span>Coba Picu di Kiamat Lab</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </NavLink>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.code}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#11151E]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                {item.code}
              </span>
              <span className="font-mono">{item.origin}</span>
            </div>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-950 dark:text-white">
              {item.title}
            </h4>
            <p className="mt-2 font-mono text-xs text-red-700 dark:text-red-400">
              {item.compilerMessage}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {item.smartHint}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-red-200/80 bg-red-50/50 p-3 dark:border-red-900/50 dark:bg-red-950/20">
                <div className="mb-1 text-[11px] font-semibold text-red-700 dark:text-red-300">
                  Kode Pemicu Kiamat
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
                  {item.triggerExample}
                </pre>
              </div>
              <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/50 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                <div className="mb-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  Solusi yang Benar
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
                  {item.solutionCode}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DeployMintlifyPanel() {
  const [siteName, setSiteName] = useState('UNUL Docs');
  const [accentHex, setAccentHex] = useState('#0D9373');
  const [selectedFilePath, setSelectedFilePath] = useState('docs.json');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [zipDownloaded, setZipDownloaded] = useState(false);

  const packageFiles = useMemo(
    () =>
      buildMintlifyPackage({
        name: siteName || 'UNUL Docs',
        primaryColor: accentHex || '#0D9373',
        githubRepo: 'https://github.com/wisatamasalalu/unul',
        pages: UNUL_DOC_PAGES,
        groups: DOC_GROUPS,
        readmeContent: GENERATED_UNUL_README,
        githubWorkflowYaml: DEPLOY_CONFIG_SNIPPETS.github.code,
        envExampleContent: ENV_AUTO_CONFIG_TEMPLATE,
      }),
    [siteName, accentHex]
  );

  const activeFile =
    packageFiles.find((f) => f.path === selectedFilePath) ?? packageFiles[0];

  const totalBytes = useMemo(
    () => packageFiles.reduce((acc, f) => acc + f.sizeBytes, 0),
    [packageFiles]
  );

  const downloadBlob = (filename: string, blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const downloadSingleFile = (filename: string, content: string, mime = 'text/plain') => {
    const safeName = filename.split('/').pop() || filename;
    downloadBlob(safeName, new Blob([content], { type: mime }));
  };

  const handleDownloadMintlifyZip = () => {
    const zipBytes = createMintlifyZipBytes(packageFiles);
    const copyBytes = new Uint8Array(zipBytes.byteLength);
    copyBytes.set(zipBytes);
    downloadBlob('unul-mintlify-docs.zip', new Blob([copyBytes], { type: 'application/zip' }));
    setZipDownloaded(true);
    window.setTimeout(() => setZipDownloaded(false), 2200);
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="my-6 space-y-8">
      {/* Platform config tabs */}
      <div>
        <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
          Konfigurasi Auto-Deploy per Platform Hosting
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Gunakan <code className="font-mono text-xs">.env.example</code> untuk deteksi otomatis lintas platform atau salin konfigurasi spesifik penyedia hosting berikut.
        </p>
        <CodeBlockTabs
          tabs={Object.values(DEPLOY_CONFIG_SNIPPETS).map((cfg) => ({
            label: cfg.label,
            filename: cfg.filename,
            language: cfg.language,
            code: cfg.code,
          }))}
        />
      </div>

      {/* Full Mintlify MDX Package Exporter & Live Preview */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#11151E]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Unduh Paket MDX Mintlify Siap Pakai ({packageFiles.length} Berkas)
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Berisi <span className="font-mono text-slate-800 dark:text-slate-200">docs.json</span>,{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">README.md</span>,{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">.env.example</span>, alur kerja GitHub Pages, dan seluruh{' '}
              <span className="tabular-nums font-medium">{UNUL_DOC_PAGES.length} berkas .mdx</span> dengan frontmatter &amp; tag komponen Mintlify (<span className="font-mono">&lt;CodeGroup&gt;</span>, <span className="font-mono">&lt;Tip&gt;</span>, <span className="font-mono">&lt;Note&gt;</span>).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadMintlifyZip}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {zipDownloaded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>ZIP Terunduh ({Math.round(totalBytes / 1024)} KB)</span>
                </>
              ) : (
                <>
                  <FolderArchive className="h-4 w-4" />
                  <span>Unduh Paket ZIP Mintlify</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => downloadSingleFile('README.md', GENERATED_UNUL_README, 'text/markdown')}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>README.md</span>
            </button>
          </div>
        </div>

        {/* Brand Customization Controls */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="mintlify-site-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Nama Portal Dokumentasi
            </label>
            <input
              id="mintlify-site-name"
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="mintlify-accent-hex"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Warna Aksen Utama (Hex)
            </label>
            <input
              id="mintlify-accent-hex"
              type="text"
              value={accentHex}
              onChange={(e) => setAccentHex(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Split File Browser & MDX Source Preview */}
        <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12 dark:border-slate-800 dark:bg-[#0F131A]">
          <div className="max-h-80 overflow-y-auto border-b border-slate-200 bg-slate-50/80 p-2 lg:col-span-4 lg:border-b-0 lg:border-r dark:border-slate-800 dark:bg-[#131822]">
            <div className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Isi Arsip ({packageFiles.length} berkas)
            </div>
            <ul className="space-y-0.5">
              {packageFiles.map((file) => {
                const isSelected = file.path === activeFile.path;
                return (
                  <li key={file.path}>
                    <button
                      type="button"
                      onClick={() => setSelectedFilePath(file.path)}
                      className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                        isSelected
                          ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        <span className="truncate">{file.path}</span>
                      </span>
                      <span className="text-[10px] opacity-70 tabular-nums shrink-0">
                        {(file.sizeBytes / 1024).toFixed(1)}K
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col bg-[#0F131A] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
              <span className="font-mono text-slate-200 truncate">{activeFile.path}</span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => copyText(activeFile.path, activeFile.content)}
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  {copiedKey === activeFile.path ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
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
                    downloadSingleFile(
                      activeFile.path,
                      activeFile.content,
                      activeFile.path.endsWith('.json') ? 'application/json' : 'text/markdown'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh Berkas</span>
                </button>
              </div>
            </div>
            <pre className="max-h-80 flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
              {activeFile.content}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
