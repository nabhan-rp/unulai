'use client';

import React, { useState, useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import {
  Send,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Play,
  Database,
  Code2,
  Loader2,
  Terminal,
} from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import {
  extractUnulCodeBlock,
  validateDatasetCandidate,
  type CandidateValidationResult,
  type DatasetCategory,
} from '@/lib/ai-pipeline';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  mode?: ChatModeId;
  verification?: CandidateValidationResult;
  savedToDataset?: boolean;
}

type ChatModeId = 'diskusi' | 'kode' | 'debug' | 'arsitektur';
type InferenceRouteId = 'teacher_gemini' | 'unul_edge_preview';

const CHAT_MODES: { id: ChatModeId; label: string; prefix: string; datasetCategory: DatasetCategory }[] = [
  {
    id: 'diskusi',
    label: 'Diskusi Bahasa',
    prefix: '',
    datasetCategory: 'qa',
  },
  {
    id: 'kode',
    label: 'Bangkitkan Kode',
    prefix:
      '[Mode Generasi Kode UNUL — wajib sertakan blok ```unul yang valid mulai datang hingga pergi]\n',
    datasetCategory: 'code_gen',
  },
  {
    id: 'debug',
    label: 'Debug Kiamat',
    prefix: '[Mode Perbaikan Error KIAMAT SINTAKSIS — jelaskan penyebab dan berikan kode perbaikan]\n',
    datasetCategory: 'debugging',
  },
  {
    id: 'arsitektur',
    label: 'Pipeline AI',
    prefix:
      '[Mode Arsitektur UNUL AI — fokus pada dataset JSONL, Colab Pro Unsloth, Hugging Face, Cloudflare Workers, atau n8n]\n',
    datasetCategory: 'qa',
  },
];

const QUICK_PROMPTS: { label: string; mode: ChatModeId; prompt: string }[] = [
  {
    label: 'Program pipa aliran teks (|>)',
    mode: 'kode',
    prompt:
      'Buatkan contoh program UNUL valid yang memakai takdir.hard, takdir.soft, dan operator pipa |> untuk memproses teks lalu mencetak hasil heksadesimal.',
  },
  {
    label: 'Perisai Hukum Tabu anti bagi nol',
    mode: 'kode',
    prompt:
      'Tulis kode UNUL yang memakai blok coba ... tabu ... pasrah untuk menangkap Kiamat pembagian nol (Hukum Enlil) secara aman.',
  },
  {
    label: 'Translasi C array ke Arena 5 MB',
    mode: 'kode',
    prompt:
      'Bagaimana menerjemahkan array statis C ke UNUL menggunakan pragma untuk array.statis dan fungsi ku()?',
  },
  {
    label: 'Kenapa sowan menolak file .unul?',
    mode: 'debug',
    prompt:
      'Kenapa perintah sowan "modul.unul" menghasilkan Peringatan Dimensi di Enki Engine, dan bagaimana cara yang benar?',
  },
  {
    label: 'Alur Colab Pro ke Hugging Face & n8n',
    mode: 'arsitektur',
    prompt:
      'Jelaskan alur paling hemat Compute Units untuk fine-tuning Qwen2.5-Coder 7B di Colab Pro, push GGUF ke Hugging Face, lalu otomasi agen di n8n.',
  },
];

const INITIAL_WELCOME_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    role: 'model',
    mode: 'diskusi',
    text: `Selamat datang di ruang obrolan **UNUL AI** (\`ai.wisatamasalalu.kaca.blog\`).

Anda dapat berdiskusi tentang sintaks bahasa UNUL, meminta contoh program Enki Engine, men-debug galat \`KIAMAT SINTAKSIS\`, atau merancang pipeline fine-tuning Colab Pro dan workflow n8n. Setiap blok kode \`unul\` di bawah dapat langsung diuji melalui **Compiler-in-the-Loop Validator** dan disimpan menjadi baris dataset ChatML.

\`\`\`unul
datang
untuk array.dinamis
^^ Contoh cepat UNUL yang siap diverifikasi compiler Enki
takdir.hard PORTAL = "ai.wisatamasalalu.kaca.blog"
takdir.soft pesan = "halo komunitas unul"
takdir.soft stack = ko("Colab Pro", "Hugging Face", "Workers", "n8n")

ketik("Portal: " + PORTAL)
pesan |> huruf_besar() |> ketik()
ketik("Infrastruktur: " + stack)
pergi
\`\`\``,
  },
];

export function UnulAiChatView() {
  const { addDatasetEntries, openPlaygroundWithCode, trainingConfig } = useDocsApp();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_WELCOME_MESSAGES);
  const [input, setInput] = useState('');
  const [activeMode, setActiveMode] = useState<ChatModeId>('diskusi');
  const [inferenceRoute, setInferenceRoute] = useState<InferenceRouteId>('teacher_gemini');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const idSeqRef = useRef(1);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isLoading]);

  const handleSend = async (overrideText?: string, overrideMode?: ChatModeId) => {
    const cleanText = (overrideText ?? input).trim();
    const effectiveMode = overrideMode ?? activeMode;
    if (!cleanText || isLoading) return;

    setErrorMsg(null);
    const modeObj = CHAT_MODES.find((m) => m.id === effectiveMode) ?? CHAT_MODES[0];

    const nextUserId = `usr-${idSeqRef.current++}`;
    const userMsg: ChatMessage = {
      id: nextUserId,
      role: 'user',
      text: cleanText,
      mode: effectiveMode,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `${modeObj.prefix}${cleanText}`,
          model: 'gemini-4-hydrogen',
          history: messages
            .filter((m) => m.id !== 'welcome-1')
            .slice(-10)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Gagal mendapatkan balasan dari server AI.');
      }

      const replyText = String(data.text ?? '').trim();
      const extracted = extractUnulCodeBlock(replyText);
      const autoVerification = extracted
        ? validateDatasetCandidate(extracted, 'chat_output.unul')
        : undefined;

      const nextModelId = `mdl-${idSeqRef.current++}`;
      setMessages((prev) => [
        ...prev,
        {
          id: nextModelId,
          role: 'model',
          text: replyText || 'Tidak ada teks jawaban yang dikembalikan.',
          mode: effectiveMode,
          verification: autoVerification,
        },
      ]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menghubungi endpoint obrolan AI.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyMessage = (msgId: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== msgId) return msg;
        const code = extractUnulCodeBlock(msg.text);
        if (!code) return msg;
        return {
          ...msg,
          verification: validateDatasetCandidate(code, 'verified_chat.unul'),
        };
      })
    );
  };

  const handleSaveToDataset = (msgIndex: number) => {
    const target = messages[msgIndex];
    if (!target || target.role !== 'model') return;

    // Find preceding user message or fallback question
    let userPrompt = 'Berikan contoh program UNUL yang valid dengan array dinamis dan pipa aliran.';
    for (let i = msgIndex - 1; i >= 0; i--) {
      if (messages[i].role === 'user') {
        userPrompt = messages[i].text;
        break;
      }
    }

    const code = extractUnulCodeBlock(target.text) ?? undefined;
    const validation =
      target.verification ?? (code ? validateDatasetCandidate(code, 'chat_saved.unul') : undefined);
    const modeMeta = CHAT_MODES.find((m) => m.id === target.mode) ?? CHAT_MODES[0];

    const nextDatasetId = `chat-${idSeqRef.current++}`;
    addDatasetEntries([
      {
        id: nextDatasetId,
        category: code ? modeMeta.datasetCategory : 'qa',
        title: userPrompt.slice(0, 72) + (userPrompt.length > 72 ? '...' : ''),
        userPrompt,
        assistantResponse: target.text,
        unulCode: code,
        sourceOrigin: 'synthetic_gemini',
        status: validation ? validation.status : 'conceptual',
        compilerSummary: validation
          ? validation.compilerSummary
          : 'Disimpan dari obrolan UNUL AI (konseptual).',
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ]);

    setMessages((prev) =>
      prev.map((m) => (m.id === target.id ? { ...m, savedToDataset: true } : m))
    );
  };

  const handleResetChat = () => {
    setMessages(INITIAL_WELCOME_MESSAGES);
    setErrorMsg(null);
  };

  return (
    <main className="bg-white text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100">
      <div className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              ai.wisatamasalalu.kaca.blog
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
                /
              </span>
              Obrolan Komunitas &amp; Verifikasi Compiler
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Ruang Obrolan UNUL AI
            </h1>
          </div>

          <button
            type="button"
            onClick={handleResetChat}
            className="inline-flex h-10 items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap md:self-auto dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Mulai Sesi Baru</span>
          </button>
        </div>

        {/* 2-Column Workspace Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Controls Rail */}
          <aside className="space-y-6 lg:col-span-4 xl:col-span-3">
            {/* Mode Selector */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#11151C]">
              <h2 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                Mode Percakapan
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Arahkan konteks respon asisten sesuai kebutuhan pengembangan.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Mode percakapan">
                {CHAT_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMode(m.id)}
                    className={`h-9 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap truncate ${
                      activeMode === m.id
                        ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inference Routing Preview */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#11151C]">
              <h2 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                Jalur Inferensi Model
              </h2>
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setInferenceRoute('teacher_gemini')}
                  className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                    inferenceRoute === 'teacher_gemini'
                      ? 'border-emerald-600 bg-white text-slate-950 dark:border-emerald-500 dark:bg-slate-900 dark:text-white'
                      : 'border-slate-200 bg-transparent text-slate-600 hover:bg-white dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900'
                  }`}
                >
                  <span className="block font-semibold">Teacher Model (Aktif)</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Server API · gemini-4-hydrogen
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setInferenceRoute('unul_edge_preview')}
                  className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                    inferenceRoute === 'unul_edge_preview'
                      ? 'border-emerald-600 bg-white text-slate-950 dark:border-emerald-500 dark:bg-slate-900 dark:text-white'
                      : 'border-slate-200 bg-transparent text-slate-600 hover:bg-white dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900'
                  }`}
                >
                  <span className="block font-semibold">UNUL-Coder Fine-Tuned (Target)</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {trainingConfig.hfRepoId}
                  </span>
                </button>
              </div>
              {inferenceRoute === 'unul_edge_preview' && (
                <p className="mt-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                  Jalur inferensi mandiri aktif setelah bobot GGUF/Safetensors diunggah ke Hugging
                  Face dan dihubungkan ke Cloudflare Workers. Sesi obrolan saat ini tetap dilayani
                  oleh Teacher Model server.
                </p>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#11151C]">
              <h2 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                Topik Cepat Bahasa UNUL
              </h2>
              <div className="mt-3 flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveMode(item.mode);
                      handleSend(item.prompt, item.mode);
                    }}
                    disabled={isLoading}
                    className="py-2.5 text-left text-xs font-medium text-slate-700 transition-colors hover:text-emerald-700 disabled:opacity-50 dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Main Chat Column */}
          <section className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-8 xl:col-span-9 dark:border-slate-800 dark:bg-[#11151C]">
            {/* Thread Area */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6 max-h-[640px] min-h-[460px]">
              {messages.map((msg, idx) => {
                const extractedCode = msg.role === 'model' ? extractUnulCodeBlock(msg.text) : null;
                return (
                  <article
                    key={msg.id}
                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className="mb-1.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {msg.role === 'user' ? 'Anda' : 'UNUL AI'}
                      </span>
                      {msg.mode && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{CHAT_MODES.find((m) => m.id === msg.mode)?.label}</span>
                        </>
                      )}
                    </div>

                    <div
                      className={`max-w-3xl rounded-xl px-5 py-4 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-slate-900 text-white dark:bg-emerald-700 dark:text-white'
                          : 'w-full border border-slate-200 bg-slate-50/70 text-slate-800 dark:border-slate-800 dark:bg-[#0B0D11] dark:text-slate-200'
                      }`}
                    >
                      <div className="space-y-3 text-sm leading-relaxed">
                        <Markdown
                          components={{
                            p: ({ children }) => <p className="leading-relaxed">{children}</p>,
                            strong: ({ children }) => (
                              <strong className="font-semibold text-slate-950 dark:text-white">
                                {children}
                              </strong>
                            ),
                            ul: ({ children }) => (
                              <ul className="list-disc space-y-1 pl-5">{children}</ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="list-decimal space-y-1 pl-5">{children}</ol>
                            ),
                            pre: ({ children }) => (
                              <pre className="my-2 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
                                {children}
                              </pre>
                            ),
                            code: ({ className, children }) => {
                              const isBlock = Boolean(className) || String(children).includes('\n');
                              if (isBlock) {
                                return (
                                  <code className="font-mono text-xs text-slate-100">
                                    {children}
                                  </code>
                                );
                              }
                              return (
                                <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[12px] text-slate-900 dark:bg-slate-800 dark:text-emerald-300">
                                  {children}
                                </code>
                              );
                            },
                          }}
                        >
                          {msg.text}
                        </Markdown>
                      </div>

                      {/* Compiler-in-the-Loop Action Strip for UNUL code blocks */}
                      {msg.role === 'model' && extractedCode && (
                        <div className="mt-4 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleVerifyMessage(msg.id)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                            >
                              <Play className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span>Verifikasi di Enki Compiler</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                openPlaygroundWithCode({
                                  id: msg.id,
                                  title: 'Kode dari Obrolan UNUL AI',
                                  code: extractedCode,
                                })
                              }
                              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                              <Code2 className="h-3.5 w-3.5" />
                              <span>Buka di Kiamat Lab</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleSaveToDataset(idx)}
                              disabled={msg.savedToDataset}
                              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-emerald-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                            >
                              <Database className="h-3.5 w-3.5" />
                              <span>
                                {msg.savedToDataset
                                  ? 'Tersimpan di Dataset'
                                  : 'Simpan ke Dataset JSONL'}
                              </span>
                            </button>
                          </div>

                          {/* Compiler Output Readout */}
                          {msg.verification && (
                            <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-slate-950">
                              <div className="flex items-center gap-2 font-semibold">
                                {msg.verification.passed ? (
                                  <>
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                    <span className="text-emerald-700 dark:text-emerald-400">
                                      {msg.verification.compilerSummary}
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                                    <span className="text-rose-700 dark:text-rose-400">
                                      {msg.verification.compilerSummary}
                                    </span>
                                  </>
                                )}
                              </div>
                              {msg.verification.runResult.output.length > 0 && (
                                <pre className="mt-2 overflow-x-auto rounded bg-slate-950 p-2.5 font-mono text-[11px] text-emerald-300">
                                  {msg.verification.runResult.output.join('\n')}
                                </pre>
                              )}
                              {msg.verification.runResult.diagnostics.length > 0 && (
                                <p className="mt-1.5 text-slate-600 dark:text-slate-400">
                                  Saran Enki: {msg.verification.runResult.diagnostics[0].hint}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                  <span>Menyusun jawaban dan memeriksa struktur sintaks UNUL...</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                >
                  {errorMsg}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="border-t border-slate-200 p-4 dark:border-slate-800"
            >
              <label htmlFor="unul-chat-input" className="sr-only">
                Tulis pertanyaan atau perintah kode bahasa UNUL
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <textarea
                  id="unul-chat-input"
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Tanyakan sintaks UNUL, minta contoh program datang...pergi, atau tempel error KIAMAT SINTAKSIS..."
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim</span>
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" />
                  Tekan Enter untuk kirim, Shift+Enter untuk baris baru
                </span>
                <span>Verifikasi otomatis tersedia pada setiap blok kode UNUL</span>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
