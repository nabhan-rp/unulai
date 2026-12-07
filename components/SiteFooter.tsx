'use client';

import React from 'react';
import { Moon, Sun, ExternalLink } from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import { NavLink } from './NavLink';

export function SiteFooter() {
  const { theme, toggleTheme } = useDocsApp();

  return (
    <footer className="border-t border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-[#0D1016]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-bold tracking-tight text-slate-950 dark:text-white">
              UNUL AI
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              /
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              ai.unul.dev
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Hub pengembangan model AI bahasa pemrograman UNUL. Dokumentasi resmi tersedia di{' '}
            <a
              href="https://unul.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 hover:text-emerald-700 dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-emerald-400"
            >
              unul.dev
            </a>{' '}
            dan kode compiler di{' '}
            <a
              href="https://github.com/wisatamasalalu/unul"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 hover:text-emerald-700 dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-emerald-400"
            >
              github.com/wisatamasalalu/unul
            </a>
            {' · '}
            <span className="font-medium text-slate-700 dark:text-slate-300">unul.app</span>{' '}
            <span>(Cloud IDE &amp; App Sandbox — Coming Soon)</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <NavLink href="/ai-docs" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap">
            Docs Training AI
          </NavLink>
          <NavLink href="/engine" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap">
            Bug Enki &amp; LLVM
          </NavLink>
          <NavLink href="/playground" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap">
            Kiamat Lab
          </NavLink>
          <NavLink href="/docs/pendahuluan" className="hover:text-slate-950 dark:hover:text-white whitespace-nowrap">
            Referensi Lokal
          </NavLink>
          <a
            href="https://unul.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
          >
            Docs Produksi
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://github.com/wisatamasalalu/unul"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
          >
            GitHub Compiler
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span>Mode Gelap</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5" />
                <span>Mode Terang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
