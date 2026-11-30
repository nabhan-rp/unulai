export interface TurnstileVerificationResult {
  success: boolean;
  mode: 'live' | 'test';
  errorMessage?: string;
}

const CLOUDFLARE_TEST_SECRET_ALWAYS_PASS = '1x0000000000000000000000000000000AA';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export function getTurnstileRuntimeMode(): 'live' | 'test' {
  const secret = (process.env.TURNSTILE_SECRET_KEY ?? '').trim();
  const siteKey = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '').trim();
  if (secret && siteKey) {
    return 'live';
  }
  return 'test';
}

export async function verifyTurnstileToken(
  token: unknown,
  remoteIp?: string | null
): Promise<TurnstileVerificationResult> {
  const mode = getTurnstileRuntimeMode();
  const cleanToken = typeof token === 'string' ? token.trim() : '';

  if (!cleanToken) {
    return {
      success: false,
      mode,
      errorMessage: 'Verifikasi Cloudflare Turnstile wajib diselesaikan sebelum mengirim data.',
    };
  }

  const secretKey =
    mode === 'live'
      ? (process.env.TURNSTILE_SECRET_KEY ?? '').trim()
      : CLOUDFLARE_TEST_SECRET_ALWAYS_PASS;

  try {
    const formData = new URLSearchParams();
    formData.set('secret', secretKey);
    formData.set('response', cleanToken);
    if (remoteIp && remoteIp.trim()) {
      formData.set('remoteip', remoteIp.trim());
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeout));

    if (!response.ok) {
      throw new Error(`Turnstile HTTP ${response.status}`);
    }

    const data = (await response.json()) as {
      success?: boolean;
      'error-codes'?: string[];
    };

    if (data.success) {
      return { success: true, mode };
    }

    // In test/sandbox mode, allow Cloudflare's documented dummy token or local sandbox token
    // if the client could not load the external Turnstile script (e.g. restricted sandbox).
    if (
      mode === 'test' &&
      (cleanToken === 'XXXX.DUMMY.TOKEN.XXXX' || cleanToken === 'sandbox-turnstile-verified')
    ) {
      return { success: true, mode };
    }

    const codes = Array.isArray(data['error-codes']) ? data['error-codes'].join(', ') : 'invalid-token';
    return {
      success: false,
      mode,
      errorMessage: `Verifikasi Cloudflare Turnstile gagal (${codes}). Silakan ulangi verifikasi.`,
    };
  } catch {
    // Only allow graceful fallback when running in test mode without production keys
    // AND the client explicitly passed a non-empty test/sandbox token.
    if (
      mode === 'test' &&
      (cleanToken === 'XXXX.DUMMY.TOKEN.XXXX' || cleanToken === 'sandbox-turnstile-verified')
    ) {
      return { success: true, mode };
    }
    return {
      success: false,
      mode,
      errorMessage:
        'Tidak dapat menghubungi layanan verifikasi Cloudflare Turnstile. Coba lagi beberapa saat.',
    };
  }
}
