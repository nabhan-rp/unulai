'use client';

import React, { useState } from 'react';
import { Check, Copy, Gamepad2, Monitor, Play, Terminal, Database } from 'lucide-react';
import { UNUL_GAME_EXAMPLES } from '@/lib/unul-docs-data';
import { useDocsApp } from './ThemeProvider';

export function GameExamplesShowcase() {
  const { openPlaygroundWithCode } = useDocsApp();
  const [selectedId, setSelectedId] = useState(UNUL_GAME_EXAMPLES[0].id);
  const [copied, setCopied] = useState(false);

  const activeGame =
    UNUL_GAME_EXAMPLES.find((item) => item.id === selectedId) ?? UNUL_GAME_EXAMPLES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeGame.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6 space-y-5">
      {/* Selector Tabs for 5 Real UNUL Games / Apps */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Pilih studi kasus game TUI dan GUI UNUL"
      >
        {UNUL_GAME_EXAMPLES.map((game) => {
          const isSelected = game.id === activeGame.id;
          return (
            <button
              key={game.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedId(game.id);
                setCopied(false);
              }}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-700 text-white dark:bg-emerald-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {game.mode.includes('GUI') ? (
                <Monitor className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{game.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Game Architectural Card */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11151E]">
        <div className="border-b border-slate-200 p-6 dark:border-slate-800">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {activeGame.mode}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeGame.repoPath}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                {activeGame.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeGame.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openPlaygroundWithCode({
                  id: `game-${activeGame.id}`,
                  title: `Simulasi ${activeGame.title}`,
                  code: activeGame.sandboxCode,
                })
              }
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Simulasikan di Kiamat Lab</span>
            </button>
          </div>

          {/* Control & Persistence Metadata Grid */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-[#0D1016]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Kontrol &amp; Interaksi</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeGame.controls}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-[#0D1016]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Database className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Persistensi &amp; State</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeGame.persistence}
              </p>
            </div>
          </div>

          {/* Architecture Bullet Breakdown */}
          <div className="mt-5">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-200">
              Pola Arsitektur Kunci
            </div>
            <ul className="mt-2 space-y-1.5 pl-4 text-sm leading-relaxed text-slate-600 list-disc dark:text-slate-300">
              {activeGame.architectureNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>

          {/* Key APIs List (plain inline mono strip, no decorative pills) */}
          <div className="mt-4 border-t border-slate-200 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Fungsi Enki Utama:{' '}
            </span>
            <span className="font-mono text-emerald-700 dark:text-emerald-400">
              {activeGame.keyApis.join(' · ')}
            </span>
          </div>
        </div>

        {/* Authentic UNUL Source Code Viewer */}
        <div className="bg-[#0F131A]">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-400">
            <span className="font-mono">{activeGame.repoPath}</span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Salin kode ${activeGame.title}`}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Kode</span>
                </>
              )}
            </button>
          </div>
          <pre className="max-h-[420px] overflow-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100">
            <code>{activeGame.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
