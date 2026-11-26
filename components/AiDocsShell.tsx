'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Search,
  X,
  Download,
  AlertTriangle,
  Info,
  Lightbulb,
} from 'lucide-react';
import {
  AI_DOC_GROUPS,
  AI_DOC_PAGES,
  getAiDocBySlug,
  getAiDocNeighbors,
  searchAiDocs,
  toDocCodeTabs,
  type AiDocsLang,
} from '@/lib/ai-docs-data';
import { NavLink } from './NavLink';
import { CodeBlockTabs } from './CodeBlockTabs';
import {
  AiDocsMdxExporter,
  BenchmarkRubricPanel,
  OpenSourcePrChecklist,
} from './AiDocsWidgets';
import { DatasetDownloadBox } from './DatasetDownloadBox';
import { useDocsApp } from './ThemeProvider';

// --- SyncExternalStore for Bilingual Docs AI Language Preference ---
const LANG_STORAGE_KEY = 'unul-ai-docs-lang-v1';
const langListeners = new Set<() => void>();

function subscribeLang(callback: () => void) {
  langListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === LANG_STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    langListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getLangSnapshot(): AiDocsLang {
  if (typeof window === 'undefined') return 'id';
  return window.localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'id';
}

function getLangServerSnapshot(): AiDocsLang {
  return 'id';
}

function setStoredLang(next: AiDocsLang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  langListeners.forEach((cb) => cb());
}

interface AiDocsShellProps {
  slug: string;
}

export function AiDocsShell({ slug }: AiDocsShellProps) {
  const { datasetEntries } = useDocsApp();
  const lang = useSyncExternalStore(subscribeLang, getLangSnapshot, getLangServerSnapshot);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState('');

  const page = getAiDocBySlug(slug) ?? AI_DOC_PAGES[0];
  const group = AI_DOC_GROUPS.find((g) => g.id === page.groupId);
  const { prev, next } = getAiDocNeighbors(page.slug);

  const searchHits = useMemo(() => searchAiDocs(searchQuery, lang), [searchQuery, lang]);
  const matchedSlugs = useMemo(
    () => new Set(searchHits.map((hit) => hit.page.slug)),
    [searchHits]
  );

  // Track active section heading in Right TOC
  const sectionIdsKey = page.sections.map((s) => s.id).join(',');
  useEffect(() => {
    const ids = sectionIdsKey ? sectionIdsKey.split(',') : [];
    if (ids.length === 0) return;

    const handleScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveHeadingId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIdsKey]);

  const currentHeading = activeHeadingId || page.sections[0]?.id || '';

  const renderSidebarInner = (onItemSelect?: () => void) => (
    <div className="flex flex-col gap-5">
      {/* Workspace Bilingual Switcher (lives inside Docs AI sidebar, never in global Top Bar) */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          {lang === 'id' ? 'Bahasa Panduan' : 'Guide Language'}
        </span>
        <div
          role="group"
          aria-label={lang === 'id' ? 'Pilih bahasa dokumentasi' : 'Select documentation language'}
          className="inline-flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800"
        >
          <button
            type="button"
            aria-pressed={lang === 'id'}
            onClick={() => setStoredLang('id')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              lang === 'id'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            aria-pressed={lang === 'en'}
            onClick={() => setStoredLang('en')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              lang === 'en'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* Instant Quick Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={lang === 'id' ? 'Cari dataset, GGUF, PR...' : 'Search dataset, GGUF, PR...'}
          aria-label={lang === 'id' ? 'Cari dokumentasi training AI' : 'Search AI training docs'}
          className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label={lang === 'id' ? 'Hapus kata kunci' : 'Clear search'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Filtered Chapter Navigation */}
      {searchHits.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          <p>
            {lang === 'id'
              ? `Tidak ada bab yang cocok dengan "${searchQuery}".`
              : `No chapters matched "${searchQuery}".`}
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-2.5 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            {lang === 'id' ? 'Reset Pencarian' : 'Reset Search'}
          </button>
        </div>
      ) : (
        <nav aria-label={lang === 'id' ? 'Daftar bab Docs AI' : 'AI Docs chapters'} className="space-y-5">
          {AI_DOC_GROUPS.map((grp) => {
            const pagesInGroup = AI_DOC_PAGES.filter(
              (p) => p.groupId === grp.id && matchedSlugs.has(p.slug)
            );
            if (pagesInGroup.length === 0) return null;

            return (
              <div key={grp.id}>
                <p className="mb-2 px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {grp.order}. {grp.title[lang]}
                </p>
                <ul className="space-y-1">
                  {pagesInGroup.map((item) => {
                    const isActive = item.slug === page.slug;
                    const hit = searchQuery.trim()
                      ? searchHits.find((h) => h.page.slug === item.slug)
                      : undefined;
                    return (
                      <li key={item.slug}>
                        <NavLink
                          href={
                            hit?.matchedSectionId
                              ? `/ai-docs/${item.slug}#${hit.matchedSectionId}`
                              : `/ai-docs/${item.slug}`
                          }
                          onClick={onItemSelect}
                          className={`block rounded-lg px-2.5 py-2 text-sm transition-colors ${
                            isActive
                              ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
                          }`}
                        >
                          <span className="block leading-snug">{item.shortTitle[lang]}</span>
                          {hit?.matchedSectionHeading && (
                            <span className="mt-0.5 block truncate text-[11px] font-normal text-slate-500 dark:text-slate-400">
                              {hit.matchedSectionHeading}
                            </span>
                          )}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
      )}

      {/* Cross-links to Live Engineering Workspaces */}
      <div className="border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
        <p className="mb-2 px-2 font-semibold text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Alat Kerja Portal' : 'Portal Workspaces'}
        </p>
        <div className="space-y-1">
          <NavLink
            href="/datasets"
            onClick={onItemSelect}
            className="block rounded-md px-2 py-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
          >
            {lang === 'id' ? 'Pabrik Dataset ChatML' : 'ChatML Dataset Factory'}
          </NavLink>
          <NavLink
            href="/training"
            onClick={onItemSelect}
            className="block rounded-md px-2 py-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
          >
            {lang === 'id' ? 'Workbench Colab Pro' : 'Colab Pro Workbench'}
          </NavLink>
          <NavLink
            href="/stack"
            onClick={onItemSelect}
            className="block rounded-md px-2 py-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
          >
            {lang === 'id' ? 'Workers, RAG & n8n' : 'Workers, RAG & n8n'}
          </NavLink>
          <a
            href="https://wisatamasalalu.kaca.blog"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-md px-2 py-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
          >
            <span>{lang === 'id' ? 'Docs Bahasa UNUL' : 'UNUL Language Docs'}</span>
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      <div className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10 lg:py-10">
        {/* Mobile Chapter Drawer Bar (non-sticky so mobile sticky cap stays <=15%) */}
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-200 pb-4 lg:hidden dark:border-slate-800">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <BookOpen className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            <span>{lang === 'id' ? 'Daftar Bab & Cari' : 'Chapters & Search'}</span>
          </button>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
            className="inline-flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800"
          >
            <button
              type="button"
              aria-pressed={lang === 'id'}
              onClick={() => setStoredLang('id')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                lang === 'id'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setStoredLang('en')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Drawer Overlay */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              onClick={() => setMobileNavOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto border-r border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1016]">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  {lang === 'id' ? 'Dokumentasi UNUL AI' : 'UNUL AI Documentation'}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label={lang === 'id' ? 'Tutup daftar bab' : 'Close chapter drawer'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderSidebarInner(() => setMobileNavOpen(false))}
            </aside>
          </div>
        )}

        {/* 3-Column Documentation Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_220px]">
          {/* Column 1: Left Sticky Sidebar (Desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
              {renderSidebarInner()}
            </div>
          </aside>

          {/* Column 2: Main Article Canvas */}
          <main className="min-w-0 max-w-3xl">
            {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                {group ? `${group.order}. ${group.title[lang]}` : 'UNUL AI Docs'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {page.readMinutes} {lang === 'id' ? 'menit baca' : 'min read'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{page.audience[lang]}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              {page.title[lang]}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {page.description[lang]}
            </p>

            {/* Quick Related Tools Row */}
            {page.relatedTools.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-slate-200 py-3.5 text-xs dark:border-slate-800">
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Tautan cepat:' : 'Quick links:'}
                </span>
                {page.relatedTools.map((tool) =>
                  tool.external ? (
                    <a
                      key={tool.href}
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      <span>{tool.label[lang]}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <NavLink
                      key={tool.href}
                      href={tool.href}
                      className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      {tool.label[lang]}
                    </NavLink>
                  )
                )}
              </div>
            )}

            {/* Structured Chapter Sections */}
            <div className="mt-8 space-y-10">
              {page.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                    {section.heading[lang]}
                  </h2>

                  <div className="mt-3 space-y-3.5 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p[lang]}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet[lang]}</li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div
                      className={`mt-5 rounded-xl border p-4 text-sm ${
                        section.callout.tone === 'warning'
                          ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100'
                          : section.callout.tone === 'tip'
                            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/25 dark:text-emerald-100'
                            : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 shrink-0">
                          {section.callout.tone === 'warning' ? (
                            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          ) : section.callout.tone === 'tip' ? (
                            <Lightbulb className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                          ) : (
                            <Info className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                          )}
                        </span>
                        <div className="space-y-1">
                          <p className="font-semibold">{section.callout.title[lang]}</p>
                          <p className="text-xs leading-relaxed opacity-90">
                            {section.callout.body[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {section.table && (
                    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151C]">
                      <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                            {section.table.headers.map((header, hIdx) => (
                              <th key={hIdx} className="px-4 py-3">
                                {header[lang]}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/30"
                            >
                              {row.map((cell, cIdx) => {
                                const isNumeric = section.table?.numericColumns?.includes(cIdx);
                                return (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-3 align-top ${
                                      cIdx === 0
                                        ? 'font-medium text-slate-950 dark:text-white'
                                        : 'text-slate-700 dark:text-slate-300'
                                    } ${isNumeric ? 'font-mono text-xs tabular-nums whitespace-nowrap' : ''}`}
                                  >
                                    {cell[lang]}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.codeTabs && section.codeTabs.length > 0 && (
                    <CodeBlockTabs tabs={toDocCodeTabs(section.codeTabs, lang)} />
                  )}

                  {/* Place chapter-specific interactive widgets inline right beneath their heading */}
                  {section.id === 'checklist-pr-interaktif' &&
                    page.widgets?.includes('pr-checklist') && <OpenSourcePrChecklist lang={lang} />}

                  {section.id === 'rubrik-benchmark-evaluasi' &&
                    page.widgets?.includes('benchmark') && <BenchmarkRubricPanel lang={lang} />}

                  {section.id === 'struktur-paket-ekspor' &&
                    page.widgets?.includes('mdx-export') && <AiDocsMdxExporter lang={lang} />}

                  {section.id === 'unduh-paket-jsonl' &&
                    page.widgets?.includes('jsonl-pack') && (
                      <div className="mt-5">
                        <DatasetDownloadBox entries={datasetEntries} lang={lang} compact />
                      </div>
                    )}
                </section>
              ))}
            </div>

            {/* Previous / Next Chapter Pagination */}
            <nav
              aria-label={lang === 'id' ? 'Navigasi antar bab' : 'Chapter pagination'}
              className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800"
            >
              {prev ? (
                <NavLink
                  href={`/ai-docs/${prev.slug}`}
                  className="group flex flex-col gap-1 rounded-xl border border-slate-200 p-4 transition-colors hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-900/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Bab Sebelumnya' : 'Previous Chapter'}</span>
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {prev.order}. {prev.shortTitle[lang]}
                  </span>
                </NavLink>
              ) : (
                <div />
              )}

              {next ? (
                <NavLink
                  href={`/ai-docs/${next.slug}`}
                  className="group flex flex-col items-end gap-1 rounded-xl border border-slate-200 p-4 text-right transition-colors hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-900/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span>{lang === 'id' ? 'Bab Berikutnya' : 'Next Chapter'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-950 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {next.order}. {next.shortTitle[lang]}
                  </span>
                </NavLink>
              ) : (
                <div />
              )}
            </nav>
          </main>

          {/* Column 3: Right Sticky Table of Contents (xl+) */}
          <aside className="hidden xl:block">
            <div className="sticky top-24 space-y-6">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Daftar Isi Halaman' : 'On This Page'}
                </p>
                <ul className="mt-3 space-y-2 border-l border-slate-200 pl-3.5 text-xs dark:border-slate-800">
                  {page.sections.map((section) => {
                    const isCurrent = currentHeading === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={`block leading-snug transition-colors ${
                            isCurrent
                              ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                          }`}
                        >
                          {section.heading[lang]}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-5 text-xs dark:border-slate-800">
                <p className="font-semibold text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Aksi Kontributor' : 'Contributor Actions'}
                </p>
                <div className="mt-3 space-y-2">
                  <NavLink
                    href="/ai-docs/ekspor-mdx-repositori"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Unduh Paket MDX ZIP' : 'Download MDX ZIP'}</span>
                  </NavLink>
                  <NavLink
                    href="/ai-docs/kontributor-pr-benchmark"
                    className="block font-medium text-slate-700 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    {lang === 'id' ? 'Checklist PR & Benchmark' : 'PR Checklist & Benchmark'}
                  </NavLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
