import { getServerSecret } from './cloudflare-env';

export interface TurnstileVerificationResult {
  success: boolean;
  mode: 'live' | 'test';
  errorMessage?: string;
}

const CLOUDFLARE_TEST_SECRET_ALWAYS_PASS = '1x0000000000000000000000000000000AA';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export async function getTurnstileRuntimeMode(): Promise<'live' | 'test'> {
  const [secret, siteKey] = await Promise.all([
    getServerSecret('TURNSTILE_SECRET_KEY'),
    getServerSecret('NEXT_PUBLIC_TURNSTILE_SITE_KEY'),
  ]);
  if (secret && siteKey) {
    return 'live';
  }
  return 'test';
}

export async function verifyTurnstileToken(
  token: unknown,
  remoteIp?: string | null
): Promise<TurnstileVerificationResult> {
  const mode = await getTurnstileRuntimeMode();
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
      ? await getServerSecret('TURNSTILE_SECRET_KEY')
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
