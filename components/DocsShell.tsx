'use client';

import React, { useState } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Info,
  AlertTriangle,
  Lightbulb,
  AlertCircle,
  MessageSquare,
  List,
  X,
  Sun,
  Moon,
  Image as ImageIcon,
} from 'lucide-react';
import {
  DOC_GROUPS,
  getAdjacentDocs,
  getDocBySlug,
  type DocCallout,
  type DocPage,
} from '@/lib/unul-docs-data';
import { useDocsApp } from './ThemeProvider';
import { NavLink } from './NavLink';
import { CodeBlockTabs } from './CodeBlockTabs';
import {
  BuiltinFunctionExplorer,
  DeployMintlifyPanel,
  KiamatCatalogViewer,
} from './DocsInteractiveBlocks';
import { GameExamplesShowcase } from './GameExamplesShowcase';

interface DocsShellProps {
  page: DocPage;
}

function CalloutBox({ callout }: { callout: DocCallout }) {
  const styles = {
    info: {
      box: 'border-slate-200 bg-slate-50/90 text-slate-800 dark:border-slate-800 dark:bg-[#121722] dark:text-slate-200',
      icon: <Info className="h-4 w-4 text-slate-600 dark:text-slate-300 shrink-0 mt-0.5" />,
    },
    tip: {
      box: 'border-emerald-200 bg-emerald-50/60 text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-emerald-100',
      icon: <Lightbulb className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />,
    },
    warning: {
      box: 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100',
      icon: <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />,
    },
    danger: {
      box: 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100',
      icon: <AlertCircle className="h-4 w-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />,
    },
  }[callout.variant];

  return (
    <div className={`my-5 flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${styles.box}`}>
      {styles.icon}
      <div className="space-y-1">
        <div className="font-semibold">{callout.title}</div>
        <p className="text-[13.5px] opacity-90">{callout.body}</p>
      </div>
    </div>
  );
}

export function DocsShell({ page }: DocsShellProps) {
  const { openSearch, openAssistant, theme, toggleTheme } = useDocsApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { prev, next } = getAdjacentDocs(page.slug);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="pb-4">
        <button
          type="button"
          onClick={() => {
            setSidebarOpen(false);
            openSearch();
          }}
          className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span>Cari dokumentasi...</span>
          </span>
          <kbd className="font-mono text-[11px] text-slate-400">⌘K</kbd>
        </button>
      </div>

      <nav aria-label="Navigasi dokumentasi" className="flex-1 space-y-6 overflow-y-auto pr-2">
        {DOC_GROUPS.map((group) => (
          <div key={group.title}>
            <div className="mb-2 px-2.5 text-xs font-semibold text-slate-950 dark:text-slate-200">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {group.slugs.map((slug) => {
                const item = getDocBySlug(slug);
                if (!item) return null;
                const isActive = item.slug === page.slug;
                return (
                  <li key={slug}>
                    <NavLink
                      href={`/docs/${slug}`}
                      onClick={() => setSidebarOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-lg px-2.5 py-2 text-[13.5px] leading-snug transition-colors ${
                        isActive
                          ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {item.title}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-9 w-full items-center justify-between rounded-lg px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
        >
          <span>Tampilan Tema</span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            {theme === 'light' ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                Terang
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                Gelap
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
      {/* Mobile Sidebar Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 py-3 lg:hidden dark:border-slate-800">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <List className="h-4 w-4" />
          <span>Daftar Isi ({page.group})</span>
        </button>

        <button
          type="button"
          onClick={openSearch}
          aria-label="Cari dokumentasi"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Cari</span>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi dokumentasi seluler"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="flex h-full w-80 max-w-[85vw] flex-col bg-white p-5 shadow-xl dark:bg-[#0B0D11]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Dokumentasi UNUL
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup daftar isi"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </div>
        </div>
      )}

      {/* 3-Column Mintlify Grid */}
      <div className="grid grid-cols-1 gap-10 py-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_220px]">
        {/* Left Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 flex h-[calc(100vh-7rem)] flex-col">
            {sidebarContent}
          </div>
        </aside>

        {/* Center Article */}
        <main className="min-w-0 max-w-3xl">
          {/* Breadcrumb & Quiet Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">{page.group}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{page.readingMinutes} menit baca</span>
            {page.sourceFiles.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono truncate">{page.sourceFiles[0]}</span>
              </>
            )}
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
            {page.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {page.lead}
          </p>

          <hr className="my-8 border-slate-200 dark:border-slate-800" />

          {/* Sections */}
          <div className="space-y-10">
            {page.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                  {section.heading}
                </h2>

                <div className="mt-3.5 space-y-3.5 text-[15.5px] leading-7 text-slate-700 dark:text-slate-300">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2 pl-5 text-[15px] leading-7 text-slate-700 list-disc dark:text-slate-300">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.callout && <CalloutBox callout={section.callout} />}

                {section.table && (
                  <div className="my-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-[#131822] dark:text-slate-300">
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3 whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-slate-50/60 dark:hover:bg-slate-900/40">
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 align-top ${
                                  cellIdx === 0
                                    ? 'font-mono text-xs font-semibold text-emerald-700 whitespace-nowrap dark:text-emerald-400'
                                    : 'text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.codeTabs && section.codeTabs.length > 0 && (
                  <CodeBlockTabs tabs={section.codeTabs} />
                )}
              </section>
            ))}
          </div>

          {/* Interactive Page Modules */}
          {page.showBuiltinExplorer && <BuiltinFunctionExplorer />}
          {page.showKiamatCatalog && <KiamatCatalogViewer />}
          {page.showGameShowcase && <GameExamplesShowcase />}
          {page.showDeployExport && <DeployMintlifyPanel />}

          {/* Source Reference Footnote */}
          {page.sourceFiles.length > 0 && (
            <div className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Referensi kode sumber di{' '}
              <a
                href="https://github.com/wisatamasalalu/unul"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400"
              >
                wisatamasalalu/unul
              </a>
              : <span className="font-mono">{page.sourceFiles.join(', ')}</span>
            </div>
          )}

          {/* Mintlify Prev / Next Pagination */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800">
            {prev ? (
              <NavLink
                href={`/docs/${prev.slug}`}
                className="group flex flex-col items-start rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:hover:border-emerald-500/50"
              >
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Sebelumnya
                </span>
                <span className="mt-1 font-display text-sm font-semibold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                  {prev.title}
                </span>
              </NavLink>
            ) : (
              <div />
            )}

            {next && (
              <NavLink
                href={`/docs/${next.slug}`}
                className="group flex flex-col items-end rounded-xl border border-slate-200 p-4 text-right transition-colors hover:border-emerald-500/60 dark:border-slate-800 dark:hover:border-emerald-500/50"
              >
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  Berikutnya
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 font-display text-sm font-semibold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                  {next.title}
                </span>
              </NavLink>
            )}
          </div>
        </main>

        {/* Right Sticky TOC */}
        <aside className="hidden xl:block">
          <div className="sticky top-24 space-y-6">
            <div>
              <div className="text-xs font-semibold text-slate-950 dark:text-slate-200">
                Di Halaman Ini
              </div>
              <ul className="mt-3 space-y-2 border-l border-slate-200 pl-3.5 text-xs dark:border-slate-800">
                {page.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block leading-relaxed text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() =>
                  openAssistant(
                    `Jelaskan lebih lanjut materi "${page.title}" pada bahasa pemrograman UNUL dan berikan contoh praktisnya.`
                  )
                }
                className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-emerald-300"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="truncate">Tanya AI halaman ini</span>
              </button>

              <NavLink
                href="/studio"
                className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                <ImageIcon className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                <span className="truncate">Buat Aset Visual Docs</span>
              </NavLink>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
