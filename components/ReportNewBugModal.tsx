'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bug, X } from 'lucide-react';
import type { EngineBugSeverity, EngineSubsystem } from '@/lib/engine-bugs-llvm-data';
import {
  validateNewBugReportInput,
  type NewBugReportInput,
  type NewBugValidationErrors,
} from '@/lib/engine-bug-tracker';

interface ReportNewBugModalProps {
  isOpen: boolean;
  nextBugId: string;
  onClose: () => void;
  onSubmit: (input: NewBugReportInput) => void;
}

const SUBSYSTEMS: EngineSubsystem[] = [
  'Lexer',
  'Parser',
  'Interpreter',
  'Memori',
  'Concurrency',
  'Jaringan & FS',
  'Keamanan',
];

const SEVERITIES: Array<{ value: EngineBugSeverity; label: string }> = [
  { value: 'kritis', label: 'Kritis (Crash / Keamanan / Silent Corruption)' },
  { value: 'tinggi', label: 'Tinggi (Parser / Runtime / Scope Error)' },
  { value: 'sedang', label: 'Sedang (Edge Case / Timer / I/O)' },
];

const INITIAL_FORM: NewBugReportInput = {
  title: '',
  errorCode: '',
  subsystem: 'Interpreter',
  severity: 'tinggi',
  filePath: 'src/core_c/enki_interpreter.c',
  lineRange: '',
  unulRepro: '',
  observedOutput: '',
  expectedBehavior: '',
  summary: '',
};

export function ReportNewBugModal({
  isOpen,
  nextBugId,
  onClose,
  onSubmit,
}: ReportNewBugModalProps) {
  const [form, setForm] = useState<NewBugReportInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<NewBugValidationErrors>({});
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const updateField = <K extends keyof NewBugReportInput>(
    field: K,
    value: NewBugReportInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateNewBugReportInput(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-bug-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#11151C]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  Pelacakan Lokal Developer · ID Otomatis {nextBugId}
                </p>
                <h2
                  id="report-bug-modal-title"
                  className="font-display text-lg font-bold text-slate-950 dark:text-white"
                >
                  Report New Bug
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tambahkan temuan bug Enki Engine C baru ke daftar pelacakan lokal sesi ini agar
                  langsung terindeks di pencarian, status tracker, dan panel inspeksi.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup modal Report New Bug"
                onClick={handleClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col overflow-hidden">
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="bug-report-title"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Judul Bug <span className="text-rose-600">*</span>
                    </label>
                    <input
                      ref={titleInputRef}
                      id="bug-report-title"
                      type="text"
                      value={form.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      aria-invalid={Boolean(errors.title)}
                      placeholder="Contoh: Lexer gagal memproses komentar UTF-8 multibyte"
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    {errors.title && (
                      <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="bug-report-error-code"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Kode Error / Sinyal <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="bug-report-error-code"
                      type="text"
                      value={form.errorCode}
                      onChange={(e) => updateField('errorCode', e.target.value)}
                      aria-invalid={Boolean(errors.errorCode)}
                      placeholder="SIGSEGV / KIAMAT_LEX"
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    {errors.errorCode && (
                      <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.errorCode}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bug-report-subsystem"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Subsistem Engine C
                    </label>
                    <select
                      id="bug-report-subsystem"
                      value={form.subsystem}
                      onChange={(e) =>
                        updateField('subsystem', e.target.value as EngineSubsystem)
                      }
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {SUBSYSTEMS.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bug-report-severity"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Tingkat Keparahan
                    </label>
                    <select
                      id="bug-report-severity"
                      value={form.severity}
                      onChange={(e) =>
                        updateField('severity', e.target.value as EngineBugSeverity)
                      }
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {SEVERITIES.map((sev) => (
                        <option key={sev.value} value={sev.value}>
                          {sev.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="bug-report-filepath"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Berkas Sumber C
                    </label>
                    <input
                      id="bug-report-filepath"
                      type="text"
                      value={form.filePath}
                      onChange={(e) => updateField('filePath', e.target.value)}
                      placeholder="src/core_c/enki_lexer.c"
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="bug-report-linerange"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Rentang Baris
                    </label>
                    <input
                      id="bug-report-linerange"
                      type="text"
                      value={form.lineRange}
                      onChange={(e) => updateField('lineRange', e.target.value)}
                      placeholder="L140–L165"
                      className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bug-report-summary"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Ringkasan Masalah <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="bug-report-summary"
                    rows={2}
                    value={form.summary}
                    onChange={(e) => updateField('summary', e.target.value)}
                    aria-invalid={Boolean(errors.summary)}
                    placeholder="Jelaskan singkat pemicu bug dan dampaknya terhadap eksekusi program UNUL..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  {errors.summary && (
                    <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.summary}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bug-report-repro"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Reproduksi Kode UNUL Minimal <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="bug-report-repro"
                    rows={4}
                    value={form.unulRepro}
                    onChange={(e) => updateField('unulRepro', e.target.value)}
                    aria-invalid={Boolean(errors.unulRepro)}
                    placeholder={'datang\n  takdir.soft x = ...\n  ketik(x)\npergi'}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-950 px-3 py-2.5 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none dark:border-slate-700"
                  />
                  {errors.unulRepro && (
                    <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.unulRepro}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bug-report-observed"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Output Error / Crash Aktual <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="bug-report-observed"
                      rows={2}
                      value={form.observedOutput}
                      onChange={(e) => updateField('observedOutput', e.target.value)}
                      aria-invalid={Boolean(errors.observedOutput)}
                      placeholder="🚨 KIAMAT SINTAKSIS ... atau exit 139 (SIGSEGV)"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    {errors.observedOutput && (
                      <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.observedOutput}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="bug-report-expected"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Perilaku yang Seharusnya
                    </label>
                    <textarea
                      id="bug-report-expected"
                      rows={2}
                      value={form.expectedBehavior}
                      onChange={(e) => updateField('expectedBehavior', e.target.value)}
                      placeholder="Program harus keluar dengan exit code 0 dan output benar."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/40">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Bug className="h-4 w-4" aria-hidden="true" />
                  <span>Simpan Laporan Bug</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
