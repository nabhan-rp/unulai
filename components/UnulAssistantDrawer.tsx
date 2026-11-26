'use client';

import React, { useEffect, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import {
  X,
  Send,
  Globe,
  RotateCcw,
  Loader2,
  ExternalLink,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { useDocsApp } from './ThemeProvider';
import { isClientAiEnabled } from '@/lib/deploy-config';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  model?: string;
  grounded?: boolean;
  sources?: { uri: string; title: string }[];
}

const STARTER_PROMPTS = [
  'Kenapa perintah sowan menolak berkas .unul?',
  'Buatkan contoh aplikasi login OTIM + SNUL + Imah DB',
  'Bagaimana cara men-deploy docs ini ke Cloudflare Pages?',
  'Jelaskan perbedaan takdir.soft, takdir.hard, dan ko()/ku()',
];

export function UnulAssistantDrawer() {
  const { isAssistantOpen, closeAssistant, assistantDraft, setAssistantDraft } = useDocsApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Halo Arsitek! Saya Asisten Dokumentasi **UNUL** yang terlatih langsung dari kode sumber C **Enki Engine** (`wisatamasalalu/unul`). Tanyakan sintaksis, error `KIAMAT SINTAKSIS`, OTIM/SNUL, Imah DB, atau panduan deployment.',
    },
  ]);
  const [model, setModel] = useState<'gemini-4-hydrogen' | 'gemini-3.1-flash-lite'>('gemini-4-hydrogen');
  const [useSearchGrounding, setUseSearchGrounding] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const aiEnabled = isClientAiEnabled();
  const threadEndRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(1);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isAssistantOpen) return null;

  const sendMessage = async (overrideText?: string) => {
    const trimmed = (overrideText ?? assistantDraft).trim();
    if (!trimmed || isLoading) return;
    if (!aiEnabled) {
      setErrorMsg(
        'Mode Dokumentasi Statis (GitHub Pages) sedang aktif — endpoint AI server tidak tersedia pada hosting statis. Deploy ke Vercel, Netlify, atau Cloudflare Pages dengan GEMINI_API_KEY untuk mengaktifkan Asisten AI.'
      );
      return;
    }

    setErrorMsg(null);
    const userId = `user-${idCounterRef.current++}`;
    const userMsg: ChatMessage = {
      id: userId,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setAssistantDraft('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: historyPayload,
          message: trimmed,
          model,
          useSearchGrounding,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Gagal mendapatkan respons dari Gemini API.');
        return;
      }

      const modelId = `model-${idCounterRef.current++}`;
      setMessages((prev) => [
        ...prev,
        {
          id: modelId,
          role: 'model',
          text: data.text || '(Respons kosong)',
          model: data.model,
          grounded: data.grounded,
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch {
      setErrorMsg('Koneksi ke server terputus. Silakan coba beberapa saat lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setErrorMsg(null);
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: 'Percakapan dimulai ulang. Apa yang ingin Anda tanyakan seputar bahasa **UNUL** atau **Enki Engine**?',
      },
    ]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Asisten Dokumentasi UNUL"
      onClick={closeAssistant}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0D1016]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <MessageSquare className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-400" />
            <div className="min-w-0">
              <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white truncate">
                Asisten Dokumentasi UNUL
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Multi-turn Gemini · Konteks Enki C &amp; Search Grounding
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={resetChat}
              aria-label="Reset percakapan"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Tutup asisten AI"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Controls Bar: Model & Google Search Grounding */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-2.5 dark:border-slate-800 dark:bg-[#11151E]">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setModel('gemini-4-hydrogen')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                model === 'gemini-4-hydrogen'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Hydrogen (Standar)
            </button>
            <button
              type="button"
              onClick={() => {
                setModel('gemini-3.1-flash-lite');
                setUseSearchGrounding(false);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                model === 'gemini-3.1-flash-lite'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Flash Lite (Cepat)
            </button>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={useSearchGrounding}
            onClick={() => {
              const next = !useSearchGrounding;
              setUseSearchGrounding(next);
              if (next) setModel('gemini-4-hydrogen');
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              useSearchGrounding
                ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Google Search: {useSearchGrounding ? 'Aktif' : 'Mati'}</span>
          </button>
        </div>

        {/* Scrollable Message Thread */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {!aiEnabled && (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <span>
                Portal sedang berjalan pada <strong>Mode Hosting Statis</strong>. Asisten AI membutuhkan backend server (Vercel, Netlify, Cloudflare Pages, atau AI Studio), sedangkan Kiamat Lab, Pencarian ⌘K, dan Unduh Paket ZIP tetap berjalan penuh secara luring.
              </span>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-slate-900 text-white dark:bg-emerald-700'
                    : 'border border-slate-200 bg-slate-50/70 text-slate-800 dark:border-slate-800 dark:bg-[#131822] dark:text-slate-200'
                }`}
              >
                {msg.role === 'model' ? (
                  <div className="prose prose-sm max-w-none prose-pre:bg-[#0F131A] prose-pre:text-slate-100 prose-code:text-emerald-700 dark:prose-invert dark:prose-code:text-emerald-300">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                )}

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 border-t border-slate-200 pt-2.5 dark:border-slate-700/80">
                    <p className="mb-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Sumber Google Search Grounding
                    </p>
                    <ul className="space-y-1">
                      {msg.sources.slice(0, 4).map((src, i) => (
                        <li key={`${src.uri}-${i}`}>
                          <a
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-emerald-700 hover:underline dark:text-emerald-400"
                          >
                            <ExternalLink className="h-3 w-3 shrink-0" />
                            <span className="truncate max-w-[340px]">{src.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {msg.model && (
                <span className="mt-1 text-[11px] text-slate-400 font-mono">
                  {msg.model}
                  {msg.grounded ? ' · Web Grounded' : ''}
                </span>
              )}
            </div>
          ))}

          {messages.length === 1 && (
            <div className="space-y-2 pt-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pertanyaan cepat untuk memulai
              </p>
              <div className="grid grid-cols-1 gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/60 hover:text-emerald-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
              <span>Menyusun jawaban dari Enki Engine &amp; Gemini...</span>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
          <div ref={threadEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1016]"
        >
          <div className="flex items-end gap-2">
            <textarea
              rows={2}
              value={assistantDraft}
              onChange={(e) => setAssistantDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Tanyakan sintaksis UNUL, error KIAMAT, atau cara deploy..."
              aria-label="Tulis pertanyaan untuk Asisten UNUL"
              className="flex-1 resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading || !assistantDraft.trim()}
              aria-label="Kirim pertanyaan"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-700 text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 shrink-0 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
