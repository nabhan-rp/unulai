'use client';

import React, { useMemo, useState } from 'react';
import { Search, X, ArrowRight, BookOpen, Code2 } from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import { UNUL_BUILTIN_FUNCTIONS, UNUL_DOC_PAGES } from '@/lib/unul-docs-data';
import { filterBuiltinFunctions, searchDocs } from '@/lib/docs-search';

export function SearchModal() {
  const { isSearchOpen, closeSearch, navigate } = useDocsApp();
  const [query, setQuery] = useState('');

  const matchedPages = useMemo(() => searchDocs(UNUL_DOC_PAGES, query).slice(0, 8), [query]);
  const matchedBuiltins = useMemo(
    () => (query.trim().length > 0 ? filterBuiltinFunctions(UNUL_BUILTIN_FUNCTIONS, 'Semua', query).slice(0, 5) : []),
    [query]
  );

  if (!isSearchOpen) return null;

  const navigateTo = (href: string) => {
    closeSearch();
    setQuery('');
    navigate(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-4 pt-20 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian dokumentasi UNUL"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#11151C]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari dokumentasi, fungsi bawaan, atau Kiamat hint (mis. imah, sowan, otim)..."
            aria-label="Kata kunci pencarian dokumentasi"
            className="h-9 w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Tutup pencarian"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {matchedPages.length === 0 && matchedBuiltins.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Tidak ditemukan dokumentasi untuk &ldquo;{query}&rdquo;. Coba kata kunci seperti{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">sowan</span>,{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">imah</span>, atau{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">otim</span>.
            </div>
          ) : (
            <div className="space-y-4">
              {matchedPages.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Halaman Dokumentasi
                  </p>
                  <ul className="space-y-1">
                    {matchedPages.map((page) => (
                      <li key={page.slug}>
                        <button
                          type="button"
                          onClick={() => navigateTo(`/docs/${page.slug}`)}
                          className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/80"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <BookOpen className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-400" />
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900 truncate dark:text-slate-100">
                                {page.title}
                              </div>
                              <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                                {page.group} · {page.description}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {matchedBuiltins.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Fungsi Bawaan C (Enki Engine)
                  </p>
                  <ul className="space-y-1">
                    {matchedBuiltins.map((fn) => (
                      <li key={fn.name}>
                        <button
                          type="button"
                          onClick={() => navigateTo('/docs/referensi-bawaan')}
                          className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2 text-left transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/80"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <Code2 className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" />
                            <div className="min-w-0">
                              <div className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                                {fn.signature}
                              </div>
                              <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                                {fn.category} · {fn.description}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
