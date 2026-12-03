import { getCloudflareContext } from '@opennextjs/cloudflare';

export interface CloudflareD1PreparedStatement {
  bind: (...values: Array<string | number | null>) => CloudflareD1PreparedStatement;
  all: <T = Record<string, unknown>>() => Promise<{
    success: boolean;
    results?: T[];
    error?: string;
  }>;
}

export interface CloudflareD1Database {
  prepare: (sql: string) => CloudflareD1PreparedStatement;
}

export interface CloudflareKVNamespace {
  get: {
    (key: string, type: 'text'): Promise<string | null>;
    <T = unknown>(key: string, type: 'json'): Promise<T | null>;
    (key: string): Promise<string | null>;
  };
  put: (
    key: string,
    value: string,
    options?: { expirationTtl?: number }
  ) => Promise<void>;
  delete: (key: string) => Promise<void>;
}

export interface CloudflareR2ObjectBody {
  arrayBuffer: () => Promise<ArrayBuffer>;
}

export interface CloudflareR2Bucket {
  put: (
    key: string,
    value: ArrayBuffer | ArrayBufferView | Uint8Array | string,
    options?: {
      httpMetadata?: {
        contentType?: string;
      };
    }
  ) => Promise<unknown>;
  get: (key: string) => Promise<CloudflareR2ObjectBody | null>;
}

export interface EnkiCloudflareEnv {
  ENKI_DB?: CloudflareD1Database;
  ENKI_KV?: CloudflareKVNamespace;
  ENKI_R2?: CloudflareR2Bucket;
  NEXT_INC_CACHE_R2_BUCKET?: CloudflareR2Bucket;
  TURNSTILE_SECRET_KEY?: string;
  NEXT_PUBLIC_TURNSTILE_SITE_KEY?: string;
  CLOUDFLARE_ACCOUNT_ID?: string;
  CLOUDFLARE_API_TOKEN?: string;
  CLOUDFLARE_D1_DATABASE_ID?: string;
  CLOUDFLARE_KV_NAMESPACE_ID?: string;
  CLOUDFLARE_R2_BUCKET_NAME?: string;
  CLOUDFLARE_R2_ENDPOINT?: string;
  CLOUDFLARE_R2_ACCESS_KEY_ID?: string;
  CLOUDFLARE_R2_SECRET_ACCESS_KEY?: string;
  [key: string]: unknown;
}

/**
 * Safely resolves the Cloudflare Workers runtime environment via OpenNext.
 * Returns null cleanly when running outside Cloudflare Workers (e.g. AI Studio, local Node.js).
 */
export async function getRuntimeCloudflareEnv(): Promise<EnkiCloudflareEnv | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    if (ctx && ctx.env && typeof ctx.env === 'object') {
      return ctx.env as unknown as EnkiCloudflareEnv;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getServerSecret(key: string): Promise<string> {
  const cfEnv = await getRuntimeCloudflareEnv();
  const fromCf = cfEnv && typeof cfEnv[key] === 'string' ? (cfEnv[key] as string).trim() : '';
  if (fromCf) return fromCf;
  return (process.env[key] ?? '').trim();
}
