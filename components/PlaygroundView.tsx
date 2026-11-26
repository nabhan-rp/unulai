'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { KiamatSandbox } from './KiamatSandbox';
import { NavLink } from './NavLink';

export function PlaygroundView() {
  return (
    <main className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Kiamat Presisi &amp; Evaluator Enki
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
            Kiamat Lab: Sandbox Interaktif UNUL
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
            Eksperimen langsung dengan sintaksis UNUL, operator pipa{' '}
            <code className="font-mono text-sm">|&gt;</code>, perisai{' '}
            <code className="font-mono text-sm">coba / tabu / pasrah</code>, serta pemicu{' '}
            <span className="font-medium text-slate-900 dark:text-white">PANDUAN CERDAS</span> yang
            direproduksi dari kode sumber C{' '}
            <code className="font-mono text-sm">enki_parser.c</code> dan{' '}
            <code className="font-mono text-sm">enki_interpreter.c</code>.
          </p>
        </div>

        <NavLink
          href="/docs/hukum-tabu"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <span>Baca Katalog Lengkap Kiamat</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </NavLink>
      </div>

      <div className="mt-8">
        <KiamatSandbox />
      </div>
    </main>
  );
}
