'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bug,
  Download,
  Loader2,
  MessageSquare,
  Paperclip,
  Send,
  Upload,
  X,
} from 'lucide-react';
import { getClientBasePath, withBasePath } from '@/lib/deploy-config';
import type { EngineBugSeverity, EngineSubsystem } from '@/lib/engine-bugs-llvm-data';
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  BUG_CATEGORIES,
  formatFileSizeBytes,
  validateAttachmentMeta,
  validateBugCommentInput,
  validateNewBugReportInput,
  type BugAttachmentRecord,
  type BugCategory,
  type BugCommentRecord,
  type BugStatusRecord,
  type BugTrackingStatus,
  type NewBugCommentValidationErrors,
  type NewBugReportInput,
  type NewBugValidationErrors,
} from '@/lib/engine-bug-tracker';
import { BugStatusBadge } from './BugStatusTracker';
import { TurnstileWidget } from './TurnstileWidget';

export type BugModalMode = 'create' | 'discuss';

interface ReportNewBugModalProps {
  isOpen: boolean;
  mode: BugModalMode;
  nextBugId: string;
  activeDiscussionBug: BugStatusRecord | null;
  onClose: () => void;
  onBugCreated: (payload: { bugId: string }) => Promise<void> | void;
  onCommentPosted?: (bugId: string, commentCount: number) => void;
  onStatusUpdated?: (bugId: string, nextStatus: BugTrackingStatus) => Promise<void> | void;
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

const HANDLE_STORAGE_KEY = 'unul_enki_dev_handle';

const INITIAL_FORM: NewBugReportInput = {
  reporterHandle: '',
  title: '',
  errorCode: '',
  category: 'Runtime Crash',
  subsystem: 'Interpreter',
  severity: 'tinggi',
  filePath: 'src/core_c/enki_interpreter.c',
  lineRange: '',
  unulRepro: '',
  observedOutput: '',
  expectedBehavior: '',
  summary: '',
  initialComment: '',
};

function readStoredHandle(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(HANDLE_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function saveStoredHandle(handle: string): void {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = handle.trim();
    if (trimmed) {
      window.localStorage.setItem(HANDLE_STORAGE_KEY, trimmed);
    }
  } catch {
    // Ignore storage restriction
  }
}

export function ReportNewBugModal({
  isOpen,
  mode,
  nextBugId,
  activeDiscussionBug,
  onClose,
  onBugCreated,
  onCommentPosted,
  onStatusUpdated,
}: ReportNewBugModalProps) {
  // Create Bug Form State
  const [form, setForm] = useState<NewBugReportInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<NewBugValidationErrors>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  // Discussion Comments State
  const [comments, setComments] = useState<BugCommentRecord[]>([]);
  const [attachments, setAttachments] = useState<BugAttachmentRecord[]>([]);
  const [loadedCommentsBugId, setLoadedCommentsBugId] = useState<string | null>(null);
  const [commentsLoadError, setCommentsLoadError] = useState<string | null>(null);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [commentErrors, setCommentErrors] = useState<NewBugCommentValidationErrors>({});
  const [commentFile, setCommentFile] = useState<File | null>(null);
  const [commentFileError, setCommentFileError] = useState<string | null>(null);
  const [commentSubmitError, setCommentSubmitError] = useState<string | null>(null);
  const [isPostingComment, setIsPostingComment] = useState(false);

  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const commentBodyRef = useRef<HTMLTextAreaElement | null>(null);
  const activeBugId = activeDiscussionBug?.id ?? null;
  const isLoadingComments =
    isOpen && mode === 'discuss' && Boolean(activeBugId) && loadedCommentsBugId !== activeBugId;

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      const savedHandle = readStoredHandle();
      if (savedHandle) {
        setForm((prev) => (prev.reporterHandle ? prev : { ...prev, reporterHandle: savedHandle }));
        setCommentAuthor((prev) => prev || savedHandle);
      }
      if (mode === 'create') {
        titleInputRef.current?.focus();
      } else {
        commentBodyRef.current?.focus();
      }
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
  }, [isOpen, mode, onClose]);

  // Fetch comments + attachments when opening Discussion Mode for a specific bug
  useEffect(() => {
    if (!isOpen || mode !== 'discuss' || !activeBugId) return;
    const controller = new AbortController();
    let active = true;

    const url = withBasePath(
      `/api/engine/bugs/${encodeURIComponent(activeBugId)}/comments`,
      getClientBasePath()
    );

    fetch(url, { cache: 'no-store', signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Gagal memuat komentar (HTTP ${res.status}).`);
        }
        return (await res.json()) as {
          comments?: BugCommentRecord[];
          attachments?: BugAttachmentRecord[];
        };
      })
      .then((data) => {
        if (!active) return;
        setComments(Array.isArray(data.comments) ? data.comments : []);
        setAttachments(Array.isArray(data.attachments) ? data.attachments : []);
        setCommentsLoadError(null);
      })
      .catch((err) => {
        if (!active || controller.signal.aborted) return;
        setCommentsLoadError(
          err instanceof Error ? err.message : 'Gagal mengambil komentar diskusi bug.'
        );
      })
      .finally(() => {
        if (active) setLoadedCommentsBugId(activeBugId);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [isOpen, mode, activeBugId]);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
    setSubmitError(null);
    setCommentSubmitError(null);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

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

  const handlePickFile = (
    event: React.ChangeEvent<HTMLInputElement>,
    target: 'create' | 'comment'
  ) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      if (target === 'create') {
        setSelectedFile(null);
        setFileError(null);
      } else {
        setCommentFile(null);
        setCommentFileError(null);
      }
      return;
    }

    const validation = validateAttachmentMeta(
      file.name,
      file.type || 'application/octet-stream',
      file.size
    );
    if (validation) {
      if (target === 'create') {
        setSelectedFile(null);
        setFileError(validation);
      } else {
        setCommentFile(null);
        setCommentFileError(validation);
      }
      return;
    }

    if (target === 'create') {
      setSelectedFile(file);
      setFileError(null);
    } else {
      setCommentFile(file);
      setCommentFileError(null);
    }
  };

  const uploadAttachmentToR2 = async (
    file: File,
    bugId: string,
    uploadedBy: string,
    token: string
  ): Promise<BugAttachmentRecord> => {
    const fd = new FormData();
    fd.set('file', file);
    fd.set('bugId', bugId);
    fd.set('uploadedBy', uploadedBy || '@enki-dev');
    fd.set('turnstileToken', token);

    const url = withBasePath('/api/engine/attachments', getClientBasePath());
    const res = await fetch(url, { method: 'POST', body: fd });
    const data = (await res.json()) as { attachment?: BugAttachmentRecord; error?: string };
    if (!res.ok || !data.attachment) {
      throw new Error(data.error ?? `Gagal mengunggah berkas ke R2 (HTTP ${res.status}).`);
    }
    return data.attachment;
  };

  const handleCreateSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateNewBugReportInput(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (!turnstileToken) {
      setSubmitError('Selesaikan verifikasi Cloudflare Turnstile sebelum menyimpan bug.');
      return;
    }

    setIsSubmitting(true);
    try {
      let uploadedAttachmentId: string | null = null;
      if (selectedFile) {
        const uploaded = await uploadAttachmentToR2(
          selectedFile,
          'PENDING-NEW-BUG',
          form.reporterHandle || '@enki-dev',
          turnstileToken
        );
        uploadedAttachmentId = uploaded.id;
      }

      const url = withBasePath('/api/engine/bugs', getClientBasePath());
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          attachmentId: uploadedAttachmentId,
          turnstileToken,
        }),
      });
      const data = (await res.json()) as {
        report?: { id: string };
        error?: string;
        validationErrors?: NewBugValidationErrors;
      };
      if (!res.ok) {
        if (data.validationErrors) setErrors(data.validationErrors);
        throw new Error(data.error ?? `Gagal menyimpan laporan bug (HTTP ${res.status}).`);
      }

      if (form.reporterHandle) saveStoredHandle(form.reporterHandle);
      setForm({ ...INITIAL_FORM, reporterHandle: form.reporterHandle ?? '' });
      setSelectedFile(null);
      setFileError(null);
      setErrors({});
      setTurnstileResetSignal((n) => n + 1);

      await onBugCreated({ bugId: data.report?.id ?? nextBugId });
      onClose();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Gagal mengirim laporan bug.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeBugId) return;
    setCommentSubmitError(null);

    const vErrors = validateBugCommentInput({
      authorHandle: commentAuthor,
      body: commentBody,
    });
    if (Object.keys(vErrors).length > 0) {
      setCommentErrors(vErrors);
      return;
    }
    if (!turnstileToken) {
      setCommentSubmitError('Selesaikan verifikasi Cloudflare Turnstile sebelum mengirim komentar.');
      return;
    }

    setIsPostingComment(true);
    try {
      let uploadedAttachment: BugAttachmentRecord | null = null;
      if (commentFile) {
        uploadedAttachment = await uploadAttachmentToR2(
          commentFile,
          activeBugId,
          commentAuthor,
          turnstileToken
        );
      }

      const url = withBasePath(
        `/api/engine/bugs/${encodeURIComponent(activeBugId)}/comments`,
        getClientBasePath()
      );
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorHandle: commentAuthor,
          body: commentBody,
          attachmentId: uploadedAttachment?.id ?? null,
          turnstileToken,
        }),
      });
      const data = (await res.json()) as {
        comment?: BugCommentRecord;
        commentCount?: number;
        error?: string;
        validationErrors?: NewBugCommentValidationErrors;
      };
      if (!res.ok || !data.comment) {
        if (data.validationErrors) setCommentErrors(data.validationErrors);
        throw new Error(data.error ?? `Gagal mengirim komentar (HTTP ${res.status}).`);
      }

      saveStoredHandle(commentAuthor);
      const createdComment: BugCommentRecord = {
        ...data.comment,
        attachment: data.comment.attachment ?? uploadedAttachment,
      };
      setComments((prev) => [...prev, createdComment]);
      if (uploadedAttachment) {
        setAttachments((prev) => [uploadedAttachment, ...prev]);
      }
      setCommentBody('');
      setCommentFile(null);
      setCommentFileError(null);
      setCommentErrors({});
      setTurnstileResetSignal((n) => n + 1);
      onCommentPosted?.(activeBugId, data.commentCount ?? comments.length + 1);
    } catch (err) {
      setCommentSubmitError(
        err instanceof Error ? err.message : 'Gagal menyimpan komentar diskusi.'
      );
    } finally {
      setIsPostingComment(false);
    }
  };

  const handleClose = () => {
    setErrors({});
    setCommentErrors({});
    setSubmitError(null);
    setCommentSubmitError(null);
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
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#11151C]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              {mode === 'create' ? (
                <div className="space-y-1">
                  <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                    Cloudflare D1 + R2 + Turnstile · ID Otomatis {nextBugId}
                  </p>
                  <h2
                    id="report-bug-modal-title"
                    className="font-display text-lg font-bold text-slate-950 dark:text-white"
                  >
                    Report New Bug
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Laporan tersimpan permanen di database Cloudflare D1, di-cache lewat KV, dan
                    mendukung lampiran file repro/log di R2 serta catatan diskusi awal.
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {activeDiscussionBug?.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeDiscussionBug?.category}</span>
                    <span aria-hidden="true">·</span>
                    <code className="font-mono text-slate-700 dark:text-slate-300">
                      {activeDiscussionBug?.errorCode}
                    </code>
                    {activeDiscussionBug && (
                      <BugStatusBadge status={activeDiscussionBug.status} />
                    )}
                  </div>
                  <h2
                    id="report-bug-modal-title"
                    className="font-display text-lg font-bold leading-snug text-slate-950 dark:text-white"
                  >
                    {activeDiscussionBug?.title ?? 'Diskusi Bug Enki Engine'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Diskusi teknis developer · {activeDiscussionBug?.subsystem} ·{' '}
                    <span className="font-mono">{activeDiscussionBug?.filePath}</span>
                  </p>
                </div>
              )}

              <button
                type="button"
                aria-label="Tutup modal bug"
                onClick={handleClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {mode === 'create' ? (
              /* MODE 1: CREATE NEW BUG FORM */
              <form
                onSubmit={(e) => void handleCreateSubmit(e)}
                noValidate
                className="flex flex-1 flex-col overflow-hidden"
              >
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="bug-report-handle"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Handle Developer (Tanpa Login)
                      </label>
                      <input
                        id="bug-report-handle"
                        type="text"
                        value={form.reporterHandle ?? ''}
                        onChange={(e) => updateField('reporterHandle', e.target.value)}
                        placeholder="@rafli-c"
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                      {errors.reporterHandle && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.reporterHandle}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-7">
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
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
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

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="bug-report-category"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Kategori Bug
                      </label>
                      <select
                        id="bug-report-category"
                        value={form.category ?? 'Runtime Crash'}
                        onChange={(e) => updateField('category', e.target.value as BugCategory)}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        {BUG_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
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
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-5">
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
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        {SEVERITIES.map((sev) => (
                          <option key={sev.value} value={sev.value}>
                            {sev.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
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

                    <div className="sm:col-span-3">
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
                      rows={3}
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
                        placeholder="KIAMAT SINTAKSIS ... atau exit 139 (SIGSEGV)"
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

                  {/* Optional R2 Attachment + Optional Starter Discussion Note */}
                  <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2 dark:border-slate-800">
                    <div>
                      <label
                        htmlFor="bug-report-attachment"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Lampiran File Repro / Log (Cloudflare R2, Opsional)
                      </label>
                      <label
                        htmlFor="bug-report-attachment"
                        className="mt-1.5 flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs text-slate-600 transition-colors hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <Upload className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span className="truncate">
                            {selectedFile
                              ? `${selectedFile.name} (${formatFileSizeBytes(selectedFile.size)})`
                              : 'Pilih .unul, .log, .txt, atau gambar (maks 5 MB)'}
                          </span>
                        </span>
                        <input
                          id="bug-report-attachment"
                          type="file"
                          accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(',')}
                          onChange={(e) => handlePickFile(e, 'create')}
                          className="sr-only"
                        />
                      </label>
                      {fileError && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {fileError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bug-report-initial-comment"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Catatan Diskusi Awal (Opsional)
                      </label>
                      <textarea
                        id="bug-report-initial-comment"
                        rows={2}
                        value={form.initialComment ?? ''}
                        onChange={(e) => updateField('initialComment', e.target.value)}
                        placeholder="Tambahkan hipotesis akar masalah atau referensi commit untuk memancing diskusi..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  {/* Cloudflare Turnstile Verification */}
                  <TurnstileWidget
                    onVerify={handleTurnstileVerify}
                    onExpire={handleTurnstileExpire}
                    resetSignal={turnstileResetSignal}
                  />

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                    >
                      {submitError}
                    </p>
                  )}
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
                    disabled={isSubmitting}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Bug className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isSubmitting ? 'Menyimpan ke D1...' : 'Simpan Laporan Bug'}</span>
                  </button>
                </div>
              </form>
            ) : (
              /* MODE 2: LIGHTWEIGHT COMMENT SECTION & R2 ATTACHMENTS FOR A SPECIFIC BUG */
              <div className="flex flex-1 flex-col overflow-hidden">
                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                  {/* Bug Context & Quick Status Update */}
                  {activeDiscussionBug && (
                    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/50">
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {activeDiscussionBug.note || 'Belum ada ringkasan tambahan.'}
                      </p>
                      {onStatusUpdated && (
                        <label className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                          <span>Status:</span>
                          <select
                            aria-label={`Status diskusi ${activeDiscussionBug.id}`}
                            value={activeDiscussionBug.status}
                            onChange={(e) =>
                              void onStatusUpdated(
                                activeDiscussionBug.id,
                                e.target.value as BugTrackingStatus
                              )
                            }
                            className="h-8 rounded-md border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                          >
                            <option value="Verified">Verified</option>
                            <option value="Fixing">Fixing</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </label>
                      )}
                    </div>
                  )}

                  {/* R2 Attachments List */}
                  {attachments.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Lampiran Cloudflare R2 ({attachments.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {attachments.map((att) => (
                          <a
                            key={att.id}
                            href={withBasePath(
                              `/api/engine/attachments/${encodeURIComponent(att.id)}`,
                              getClientBasePath()
                            )}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                          >
                            <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="max-w-[180px] truncate">{att.filename}</span>
                            <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                              {formatFileSizeBytes(att.sizeBytes)}
                            </span>
                            <Download className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Chronological Comment Thread */}
                  <div className="space-y-3" data-testid="bug-comments-thread">
                    <div className="flex items-center justify-between">
                      <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <MessageSquare className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        <span>Komentar &amp; Temuan Developer ({comments.length})</span>
                      </h3>
                    </div>

                    {isLoadingComments ? (
                      <div className="space-y-3 animate-pulse" aria-busy="true">
                        <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-800/80" />
                        <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
                      </div>
                    ) : commentsLoadError ? (
                      <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                        {commentsLoadError}
                      </p>
                    ) : comments.length === 0 ? (
                      <div className="rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        Belum ada komentar diskusi untuk {activeBugId}. Bagikan hasil trace ASan,
                        hipotesis root cause, atau link PR pertama di bawah ini.
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/40">
                        {comments.map((cmt) => (
                          <li key={cmt.id} className="space-y-1.5 px-4 py-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-mono font-semibold text-slate-950 dark:text-white">
                                {cmt.authorHandle}
                              </span>
                              <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                                {cmt.createdAt.slice(0, 16).replace('T', ' ')} UTC
                              </span>
                            </div>
                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {cmt.body}
                            </p>
                            {cmt.attachment && (
                              <div className="pt-1">
                                <a
                                  href={withBasePath(
                                    `/api/engine/attachments/${encodeURIComponent(cmt.attachment.id)}`,
                                    getClientBasePath()
                                  )}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-400"
                                >
                                  <Paperclip className="h-3 w-3" aria-hidden="true" />
                                  <span>
                                    {cmt.attachment.filename} (
                                    {formatFileSizeBytes(cmt.attachment.sizeBytes)})
                                  </span>
                                </a>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Comment Composer Form */}
                  <form
                    onSubmit={(e) => void handleCommentSubmit(e)}
                    noValidate
                    className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="comment-author-handle"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Handle Developer <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="comment-author-handle"
                          type="text"
                          value={commentAuthor}
                          onChange={(e) => {
                            setCommentAuthor(e.target.value);
                            if (commentErrors.authorHandle) {
                              setCommentErrors((prev) => ({ ...prev, authorHandle: undefined }));
                            }
                          }}
                          placeholder="@nama-developer"
                          className="mt-1.5 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        />
                        {commentErrors.authorHandle && (
                          <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                            {commentErrors.authorHandle}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-7">
                        <label
                          htmlFor="comment-r2-file"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Lampiran R2 (Opsional)
                        </label>
                        <label
                          htmlFor="comment-r2-file"
                          className="mt-1.5 flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-3 text-xs text-slate-600 hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300"
                        >
                          <Paperclip className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span className="truncate">
                            {commentFile
                              ? `${commentFile.name} (${formatFileSizeBytes(commentFile.size)})`
                              : 'Lampirkan log crash / .unul (maks 5 MB)'}
                          </span>
                          <input
                            id="comment-r2-file"
                            type="file"
                            accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(',')}
                            onChange={(e) => handlePickFile(e, 'comment')}
                            className="sr-only"
                          />
                        </label>
                        {commentFileError && (
                          <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                            {commentFileError}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="comment-body-input"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Komentar / Hasil Investigasi <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        ref={commentBodyRef}
                        id="comment-body-input"
                        rows={3}
                        value={commentBody}
                        onChange={(e) => {
                          setCommentBody(e.target.value);
                          if (commentErrors.body) {
                            setCommentErrors((prev) => ({ ...prev, body: undefined }));
                          }
                        }}
                        placeholder="Bagikan trace stack ASan, baris kode C terkait, atau ide patch perbaikan..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                      {commentErrors.body && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {commentErrors.body}
                        </p>
                      )}
                    </div>

                    <TurnstileWidget
                      onVerify={handleTurnstileVerify}
                      onExpire={handleTurnstileExpire}
                      resetSignal={turnstileResetSignal}
                    />

                    {commentSubmitError && (
                      <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                      >
                        {commentSubmitError}
                      </p>
                    )}

                    <div className="flex items-center justify-end gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Tutup
                      </button>
                      <button
                        type="submit"
                        disabled={isPostingComment}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                      >
                        {isPostingComment ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{isPostingComment ? 'Mengirim...' : 'Kirim Komentar'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
