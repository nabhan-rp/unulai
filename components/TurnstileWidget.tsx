'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'compact' | 'flexible';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  resetSignal?: number;
}

const CLOUDFLARE_TEST_SITEKEY = '1x00000000000000000000AA';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT_SRC}"]`
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Script load failed')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Gagal memuat skrip Cloudflare Turnstile'));
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

export function TurnstileWidget({
  onVerify,
  onExpire,
  resetSignal = 0,
}: TurnstileWidgetProps) {
  const configuredSiteKey = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '').trim();
  const siteKey = configuredSiteKey || CLOUDFLARE_TEST_SITEKEY;
  const isTestMode = !configuredSiteKey;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);

  const [status, setStatus] = useState<'loading' | 'ready' | 'verified' | 'fallback' | 'error'>(
    'loading'
  );
  const checkboxId = useId();

  useEffect(() => {
    onVerifyRef.current = onVerify;
    onExpireRef.current = onExpire;
  }, [onVerify, onExpire]);

  useEffect(() => {
    let cancelled = false;
    let fallbackTimeout: number | null = null;

    const mountWidget = async () => {
      try {
        if (isTestMode) {
          fallbackTimeout = window.setTimeout(() => {
            if (!cancelled && !window.turnstile) {
              setStatus('fallback');
            }
          }, 3500);
        }

        await loadTurnstileScript();
        if (cancelled || !containerRef.current || !window.turnstile) {
          if (!cancelled && isTestMode) setStatus('fallback');
          return;
        }

        if (fallbackTimeout) {
          window.clearTimeout(fallbackTimeout);
          fallbackTimeout = null;
        }

        const isDark = document.documentElement.classList.contains('dark');
        setStatus('ready');

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: isDark ? 'dark' : 'light',
          size: 'flexible',
          callback: (token: string) => {
            if (cancelled) return;
            setStatus('verified');
            onVerifyRef.current(token);
          },
          'expired-callback': () => {
            if (cancelled) return;
            setStatus('ready');
            onExpireRef.current?.();
          },
          'error-callback': () => {
            if (cancelled) return;
            if (isTestMode) {
              setStatus('fallback');
            } else {
              setStatus('error');
            }
            onExpireRef.current?.();
          },
        });
      } catch {
        if (cancelled) return;
        setStatus(isTestMode ? 'fallback' : 'error');
      }
    };

    void mountWidget();

    return () => {
      cancelled = true;
      if (fallbackTimeout) window.clearTimeout(fallbackTimeout);
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore unmount race
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, isTestMode]);

  useEffect(() => {
    if (resetSignal <= 0) return;
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset race
      }
    }
    onExpireRef.current?.();
  }, [resetSignal]);

  const handleSandboxVerify = (checked: boolean) => {
    if (checked) {
      setStatus('verified');
      onVerifyRef.current('sandbox-turnstile-verified');
    } else {
      setStatus('fallback');
      onExpireRef.current?.();
    }
  };

  return (
    <div
      data-testid="turnstile-widget-box"
      className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>Verifikasi Cloudflare Turnstile</span>
        </span>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          {isTestMode ? 'Mode Uji Turnstile · Tanpa Login' : 'Proteksi Anti-Bot Aktif'}
        </span>
      </div>

      {/* Real Cloudflare Turnstile container */}
      <div
        ref={containerRef}
        className={status === 'fallback' ? 'hidden' : 'min-h-[65px] flex items-center'}
      />

      {status === 'loading' && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Memuat widget verifikasi Cloudflare Turnstile...
        </p>
      )}

      {status === 'verified' && (
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verifikasi Turnstile lolos.</span>
        </p>
      )}

      {status === 'fallback' && (
        <label
          htmlFor={checkboxId}
          className="flex cursor-pointer items-center justify-between gap-3 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
        >
          <span className="flex items-center gap-2.5">
            <input
              id={checkboxId}
              data-testid="turnstile-sandbox-checkbox"
              type="checkbox"
              onChange={(e) => handleSandboxVerify(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-emerald-700"
            />
            <span className="font-medium">Konfirmasi verifikasi manusia (Sandbox Turnstile)</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            CF-TEST
          </span>
        </label>
      )}

      {status === 'error' && (
        <div className="flex items-center justify-between gap-2 text-xs text-rose-700 dark:text-rose-400">
          <span>Gagal memuat widget Turnstile. Periksa koneksi jaringan Anda.</span>
          <button
            type="button"
            onClick={() => {
              if (widgetIdRef.current && window.turnstile) {
                window.turnstile.reset(widgetIdRef.current);
              }
            }}
            className="inline-flex items-center gap-1 font-semibold underline"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        </div>
      )}
    </div>
  );
}
